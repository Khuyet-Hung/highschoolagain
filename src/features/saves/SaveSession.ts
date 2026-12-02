import type { ActionResult, EventOutcome, GameStore } from '../../game/gameStore'
import type { GameSnapshot } from '../../game/gameSnapshot'
import { makeSaveDocument, readSaveDocument } from './saveDocument'
import type { SaveDocument } from './saveDocument'
import { SaveRepository } from './SaveRepository'
import type { SlotKind } from './SaveRepository'

// Serialize all user commands. Required disk writes finish before publishing a scene.
export class SaveSession {
  private busy = false
  private initialization?: Promise<void>
  private playingMinigame = false
  revision = 0
  constructor(readonly store: GameStore, readonly repository: SaveRepository) {}
  get minigameActive() { return this.playingMinigame }
  private async command<T>(work: () => Promise<T>): Promise<T> {
    if (this.busy) throw new Error('Đang xử lý lưu/tải, hãy chờ hoàn tất.')
    this.busy = true
    try { return await work() } finally { this.busy = false }
  }
  private free() {
    if (this.playingMinigame || this.store.getState().eventProgress.activeId) throw new Error('Chỉ lưu thủ công hoặc bắt đầu hành động khi đang tự do tại địa điểm.')
  }
  private document(snapshot: GameSnapshot) { return makeSaveDocument(this.store.validate(snapshot), this.repository.contentId) }
  private read(input: unknown) { return readSaveDocument(input, this.repository.contentId, this.store.validate) }
  initialize() {
    return this.initialization ??= this.command(async () => {
      const protectedIndex = await this.repository.protectedSlot()
      if (protectedIndex !== null) {
        const doc = this.read(await this.repository.read('auto', protectedIndex))
        this.store.restore(doc.snapshot)
        await this.repository.releaseProtection()
        this.revision++
      } else if (this.store.getState().eventProgress.activeId) {
        await this.repository.writeAuto(this.document(this.store.checkpoint()))
      }
    }).catch(error => { this.initialization = undefined; throw error })
  }
  applyResult(result: ActionResult) {
    return this.command(async () => {
      this.free()
      const next = this.store.planResult(result)
      await this.repository.writeAuto(this.document(next))
      this.store.restore(next)
    })
  }
  completeEvent(id: string, outcome?: EventOutcome) {
    return this.command(async () => {
      if (this.playingMinigame) throw new Error('Đang chơi minigame.')
      const next = this.store.planCompletion(id, outcome)
      if (!this.store.willOpenEvent(next)) await this.repository.writeAuto(this.document(next))
      this.store.restore(next)
    })
  }
  saveManual(index: number) {
    return this.command(async () => { this.free(); await this.repository.writeManual(index, this.document(this.store.checkpoint())) })
  }
  load(kind: SlotKind, index: number) {
    return this.command(async () => {
      if (this.playingMinigame) throw new Error('Hãy hoàn tất hoặc thoát minigame trước khi tải ô khác.')
      const doc = this.read(await this.repository.read(kind, index))
      this.store.restore(doc.snapshot)
      this.revision++
    })
  }
  exportSlot(kind: SlotKind, index: number): Promise<string> {
    return this.command(async () => JSON.stringify(this.read(await this.repository.read(kind, index)), null, 2))
  }
  importManual(index: number, json: string) {
    return this.command(async () => {
      this.free()
      if (json.length > 2_000_000 || new TextEncoder().encode(json).byteLength > 2_000_000) throw new Error('Tệp lưu vượt giới hạn 2 MB.')
      const doc = this.read(JSON.parse(json))
      await this.repository.writeManual(index, doc)
    })
  }
  beginMinigame() {
    return this.command(async () => {
      this.free()
      await this.repository.writeAuto(this.document(this.store.checkpoint()), 'protect')
      this.playingMinigame = true
    })
  }
  finishMinigame(result: ActionResult) {
    return this.command(async () => {
      if (!this.playingMinigame) throw new Error('Không có minigame đang chạy.')
      const next = this.store.planResult(result)
      await this.repository.writeAuto(this.document(next), 'finish')
      this.store.restore(next)
      this.playingMinigame = false
    })
  }
  abortMinigame() {
    return this.command(async () => {
      const index = await this.repository.protectedSlot()
      if (!this.playingMinigame || index === null) throw new Error('Không có minigame đang chạy.')
      const doc: SaveDocument = this.read(await this.repository.read('auto', index))
      this.store.restore(doc.snapshot)
      await this.repository.releaseProtection()
      this.playingMinigame = false
      this.revision++
    })
  }
  startNew() {
    return this.command(async () => {
      if (this.playingMinigame) throw new Error('Hãy thoát minigame trước khi bắt đầu phiên mới.')
      const initial = this.store.getInitialState()
      const snapshot = { world: initial.world, eventProgress: { ...initial.eventProgress, activeId: null } }
      if (initial.eventProgress.activeId) await this.repository.writeAuto(this.document(snapshot))
      this.store.restore(snapshot)
      this.revision++
    })
  }
}
