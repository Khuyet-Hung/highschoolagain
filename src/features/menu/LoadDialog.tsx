import { MenuDialog } from './MenuDialog'

export function LoadDialog({ onClose }: { onClose: () => void }) {
  return <MenuDialog title="Tải game" onClose={onClose}><p>Chưa có bản lưu cho phần truyện này.</p></MenuDialog>
}
