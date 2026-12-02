import { openDB } from 'idb'
import type { DBSchema, IDBPDatabase } from 'idb'
import type { SaveDocument } from './saveDocument'

export type SlotKind = 'manual' | 'auto'
export interface SaveSlot { kind: SlotKind; index: number; document: SaveDocument }
interface Meta { next: number; protectedIndex: number | null }
interface SaveDB extends DBSchema {
  slots: { key: string; value: SaveSlot }
  meta: { key: string; value: Meta }
}

export class SaveRepository {
  private connection?: Promise<IDBPDatabase<SaveDB>>
  constructor(readonly contentId: string, private name = 'highschoolagain-saves') {}
  private db() {
    return this.connection ??= openDB<SaveDB>(this.name, 1, {
      upgrade(db) { db.createObjectStore('slots'); db.createObjectStore('meta') },
      blocking: () => { void this.close() },
      terminated: () => { this.connection = undefined },
    }).catch(error => { this.connection = undefined; throw error })
  }
  private key(kind: SlotKind, index: number) {
    if (!['manual', 'auto'].includes(kind) || !Number.isInteger(index) || index < 1 || index > (kind === 'manual' ? 10 : 3)) throw new Error('Ô lưu không hợp lệ.')
    return JSON.stringify([this.contentId, kind, index])
  }
  async list(): Promise<SaveSlot[]> {
    const db = await this.db()
    const slots = await db.getAll('slots')
    return slots.filter(slot => slot.document.contentId === this.contentId).sort((a, b) => a.kind.localeCompare(b.kind) || a.index - b.index)
  }
  async read(kind: SlotKind, index: number) {
    const key = this.key(kind, index), db = await this.db()
    const slot = await db.get('slots', key)
    if (!slot) throw new Error('Ô lưu đang trống.')
    return slot.document
  }
  async writeManual(index: number, document: SaveDocument) {
    const key = this.key('manual', index), db = await this.db()
    if (document.contentId !== this.contentId) throw new Error('Bộ nội dung không khớp.')
    const tx = db.transaction('slots', 'readwrite')
    await Promise.all([tx.store.put({ kind: 'manual', index, document }, key), tx.done])
  }
  async writeAuto(document: SaveDocument, mode: 'normal' | 'protect' | 'finish' = 'normal'): Promise<number> {
    if (document.contentId !== this.contentId) throw new Error('Bộ nội dung không khớp.')
    const db = await this.db(), tx = db.transaction(['slots', 'meta'], 'readwrite')
    // Handle transaction rejection even when a request or validation fails first.
    void tx.done.catch(() => {})
    try {
      const meta = await tx.objectStore('meta').get(this.contentId) ?? { next: 1, protectedIndex: null }
      if (mode === 'protect' && meta.protectedIndex !== null) throw new Error('Đang có bản lưu minigame được bảo vệ.')
      if (mode === 'finish' && meta.protectedIndex === null) throw new Error('Không có minigame đang chạy.')
      const protectedIndex = mode === 'finish' ? null : meta.protectedIndex
      let index = meta.next
      if (index === protectedIndex) index = index % 3 + 1
      await tx.objectStore('slots').put({ kind: 'auto', index, document }, this.key('auto', index))
      await tx.objectStore('meta').put({ next: index % 3 + 1, protectedIndex: mode === 'protect' ? index : protectedIndex }, this.contentId)
      await tx.done
      return index
    } catch (error) { try { tx.abort() } catch {} throw error }
  }
  async protectedSlot(): Promise<number | null> {
    const db = await this.db()
    return (await db.get('meta', this.contentId))?.protectedIndex ?? null
  }
  async releaseProtection() {
    const db = await this.db(), tx = db.transaction('meta', 'readwrite')
    void tx.done.catch(() => {})
    const meta = await tx.store.get(this.contentId)
    if (meta) await tx.store.put({ ...meta, protectedIndex: null }, this.contentId)
    await tx.done
  }
  async close() {
    const connection = this.connection
    this.connection = undefined
    if (connection) (await connection).close()
  }
}
