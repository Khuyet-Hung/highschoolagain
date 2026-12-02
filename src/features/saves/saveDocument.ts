import type { GameSnapshot } from '../../game/gameSnapshot'

export interface SaveDocument {
  readonly format: 'highschoolagain-save'
  readonly version: 1
  readonly contentId: string
  readonly savedAt: string
  readonly snapshot: GameSnapshot
}

export function readSaveDocument(input: unknown, contentId: string, validate: (input: unknown) => GameSnapshot): SaveDocument {
  if (!input || typeof input !== 'object') throw new Error('Tệp lưu không hợp lệ.')
  const doc = input as Partial<SaveDocument>
  if (doc.format !== 'highschoolagain-save' || doc.version !== 1) throw new Error('Định dạng hoặc phiên bản bản lưu chưa được hỗ trợ.')
  if (doc.contentId !== contentId) throw new Error('Bản lưu thuộc bộ nội dung khác.')
  if (typeof doc.savedAt !== 'string' || !Number.isFinite(Date.parse(doc.savedAt))) throw new Error('Ngày ghi bản lưu không hợp lệ.')
  return { format: doc.format, version: doc.version, contentId, savedAt: doc.savedAt, snapshot: validate(doc.snapshot) }
}

export function makeSaveDocument(snapshot: GameSnapshot, contentId: string): SaveDocument {
  return { format: 'highschoolagain-save', version: 1, contentId, savedAt: new Date().toISOString(), snapshot }
}
