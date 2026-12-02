import background from '../../game/assets/images/backgrounds/san-truong/panorama.webp'
import phuongAnh from '../../game/assets/images/characters/phuong-anh/courtyard-fullbody.webp'
import group01 from '../../game/assets/images/characters/hoc-sinh-nen/nhom-01.webp'
import group02 from '../../game/assets/images/characters/hoc-sinh-nen/nhom-02.webp'
import group03 from '../../game/assets/images/characters/hoc-sinh-nen/nhom-03.webp'
import group04 from '../../game/assets/images/characters/hoc-sinh-nen/nhom-04.webp'
import group05 from '../../game/assets/images/characters/hoc-sinh-nen/nhom-05.webp'
import group06 from '../../game/assets/images/characters/hoc-sinh-nen/nhom-06.webp'
import group07 from '../../game/assets/images/characters/hoc-sinh-nen/nhom-07.webp'
import group08 from '../../game/assets/images/characters/hoc-sinh-nen/nhom-08.webp'
import type { Camera, SceneDefinition, SceneLayer } from '../scene/types'

// Trial coordinates, not event scheduling or approved final art placement.
// All x/y/height values use the 16:9 VIEWPORT, including the offscreen world.
// x = canvas centre; feet = visible soles; height = full source canvas height.
export interface Placement { id: string; x: number; feet: number; height: number; visible: boolean }
export const EVT003_WORLD_WIDTH = (1920 / 768) / (16 / 9) * 100
export const evt003Cameras: Record<'opening' | 'reveal', Camera> = {
  opening: { x: 100 - EVT003_WORLD_WIDTH, y: 0, scale: 1 },
  reveal: { x: 0, y: 0, scale: 1 },
}
export const evt003Actors = [
  { id: 'phuong-anh', name: 'Phương Anh', src: phuongAnh, width: 1024, height: 1536, sole: 1530 / 1536 },
  { id: 'group-01', name: 'Nhóm 01 · 3 học sinh', src: group01, width: 750, height: 793, sole: 758 / 793 },
  { id: 'group-02', name: 'Nhóm 02 · 2 học sinh', src: group02, width: 600, height: 793, sole: 756 / 793 },
  { id: 'group-03', name: 'Nhóm 03 · 2 học sinh', src: group03, width: 633, height: 793, sole: 761 / 793 },
  { id: 'group-04', name: 'Nhóm 04 · 3 học sinh', src: group04, width: 1339, height: 1174, sole: 0.98 },
  { id: 'group-05', name: 'Nhóm 05 · 4 học sinh', src: group05, width: 1312, height: 1199, sole: 0.98 },
  { id: 'group-06', name: 'Nhóm 06 · 2 học sinh', src: group06, width: 1536, height: 1024, sole: 0.98 },
  { id: 'group-07', name: 'Nhóm 07 · 3 học sinh', src: group07, width: 1262, height: 1246, sole: 0.98 },
  { id: 'group-08', name: 'Nhóm 08 · 4 học sinh', src: group08, width: 1312, height: 1199, sole: 0.98 },
] as const

export const evt003Placements: readonly Placement[] = [
  { id: 'phuong-anh', x: 24, feet: 61, height: 16.5, visible: true },
  { id: 'group-01', x: 9, feet: 65, height: 21, visible: true },
  { id: 'group-02', x: 41, feet: 59, height: 15, visible: true },
  { id: 'group-03', x: 82, feet: 65, height: 21, visible: true },
  { id: 'group-04', x: 106, feet: 72, height: 28, visible: true },
  { id: 'group-05', x: 115, feet: 59, height: 15, visible: true },
  { id: 'group-06', x: 65, feet: 60, height: 16, visible: true },
  { id: 'group-07', x: 98, feet: 59, height: 15, visible: true },
  { id: 'group-08', x: 130, feet: 76, height: 30, visible: true },
]

export function buildEvt003Scene(placements: readonly Placement[]): Omit<SceneDefinition, 'steps'> {
  const layers: SceneLayer[] = [{ id: 'background', src: background, style: {
    left: '0%', top: '0%', width: `${EVT003_WORLD_WIDTH}%`, height: '100%', objectFit: 'contain',
  } }]
  // Paint distant actors first. Editing feet also updates occlusion order.
  for (const placement of [...placements].filter(p => p.visible).sort((a, b) => a.feet - b.feet)) {
    const actor = evt003Actors.find(a => a.id === placement.id)!
    const width = placement.height * (actor.width / actor.height) * 9 / 16
    layers.push({ id: actor.id, src: actor.src, style: {
      left: `${placement.x - width / 2}%`, top: `${placement.feet - placement.height * actor.sole}%`,
      width: `${width}%`, height: `${placement.height}%`, objectFit: 'contain',
    } })
  }
  return {
    id: 'EVT-003', label: 'EVT-003 · Sân trường',
    completionText: 'Kết thúc bản thử EVT-003.',
    initialCamera: evt003Cameras.opening, layers,
  }
}
