import background from '../../assets/images/backgrounds/san-truong/panorama.webp'
import huy from '../../../art/characters/huy/sprites/huy-sprite-neutral-v001.png'
import type { SceneDefinition } from '../../runtime/scene/sceneTypes'

// Explicit fixture, not EVT-003 or official character dialogue.
export const testScene: SceneDefinition = {
  id: 'DEV-SYS-001',
  initialCamera: { x: 0, y: 0, scale: 1 },
  layers: [
    { id: 'background', src: background, style: { left: '0%', top: '0%', width: '100%', height: '100%', objectFit: 'cover' } },
    { id: 'huy', src: huy, style: { left: '15%', top: '4%', width: '70%', height: '108%', objectFit: 'contain' } },
  ],
  steps: [
    { kind: 'thought', text: 'Câu kiểm tra hiển thị tiếng Việt: sân trường, nắng sớm, những ngày đi học.' },
    { kind: 'camera', target: { x: -3, y: 0, scale: 1.08 } },
    { kind: 'speech', speaker: 'Huy', text: 'Đây là văn bản thử kỹ thuật, chưa phải lời thoại chính thức của Huy.' },
    { kind: 'thought', text: 'Khung nhìn đã dừng. Bảng tên được ẩn khi hiển thị nội tâm.' },
  ],
}
