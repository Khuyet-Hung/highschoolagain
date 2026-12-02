import { MenuDialog } from './MenuDialog'

export function AboutDialog({ onClose }: { onClose: () => void }) {
  return <MenuDialog title="High School Again" onClose={onClose}><p>Một visual novel lấy bối cảnh trường cấp ba vùng quê Đông Nam Bộ.</p></MenuDialog>
}
