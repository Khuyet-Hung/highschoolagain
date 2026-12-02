import { describe, expect, it } from 'vitest'
import { characters, reducePlayback, startScene } from './scenePlayback'
import type { SceneDefinition } from './sceneTypes'

const scene: SceneDefinition = {
  id: 'test', layers: [], initialCamera: { x: 0, y: 0, scale: 1 },
  steps: [
    { kind: 'thought', text: 'Trường mới' },
    { kind: 'camera', target: { x: -3, y: 0, scale: 1.08 } },
    { kind: 'speech', speaker: 'Huy', text: 'Chào Hưng!' },
  ],
}
const advance = (state: ReturnType<typeof startScene>) => reducePlayback(scene, state, { type: 'advance' })

describe('SYS-001 playback', () => {
  it('reveals a full sentence before advancing, including the last opening sentence', () => {
    const full = advance(startScene(scene))
    expect(full).toMatchObject({ index: 0, phase: 'waiting', visible: characters('Trường mới').length })
    expect(advance(full)).toMatchObject({ index: 1, phase: 'moving' })
  })

  it('discards repeated input and text ticks during camera movement', () => {
    const moving = advance(advance(startScene(scene)))
    let current = moving
    for (let i = 0; i < 20; i++) {
      current = advance(current)
      current = reducePlayback(scene, current, { type: 'tick' })
    }
    expect(current).toBe(moving)
    const next = reducePlayback(scene, current, { type: 'camera-finished' })
    expect(next).toMatchObject({ index: 2, phase: 'typing', visible: 0, camera: scene.steps[1].kind === 'camera' ? scene.steps[1].target : {} })
  })

  it('keeps decomposed Vietnamese marks and emoji together', () => {
    expect(characters('a\u0306\u0301👨‍👩‍👧')).toEqual(['a\u0306\u0301', '👨‍👩‍👧'])
    let state = startScene(scene)
    for (let i = 0; i < characters('Trường mới').length; i++) state = reducePlayback(scene, state, { type: 'tick' })
    expect(state.phase).toBe('waiting')
    expect(reducePlayback(scene, state, { type: 'tick' })).toEqual(state)
  })

  it('restarts from the opening camera with no leftover text or movement', () => {
    const moving = advance(advance(startScene(scene)))
    expect(reducePlayback(scene, moving, { type: 'restart' })).toEqual(startScene(scene))
  })

  it('finishes only after the last sentence is fully shown and advanced', () => {
    const moving = advance(advance(startScene(scene)))
    const last = reducePlayback(scene, moving, { type: 'camera-finished' })
    expect(advance(last).phase).toBe('waiting')
    const complete = advance(advance(last))
    expect(complete.phase).toBe('complete')
    expect(advance(complete)).toBe(complete)
  })

  it('supports empty scenes, empty lines and consecutive camera steps', () => {
    expect(startScene({ ...scene, steps: [] }).phase).toBe('complete')
    const cameras: SceneDefinition = { ...scene, steps: [
      { kind: 'thought', text: '' },
      { kind: 'camera', target: scene.initialCamera },
      { kind: 'camera', target: scene.initialCamera },
    ] }
    let state = startScene(cameras)
    expect(state.phase).toBe('waiting')
    state = reducePlayback(cameras, state, { type: 'advance' })
    state = reducePlayback(cameras, state, { type: 'camera-finished' })
    expect(state).toMatchObject({ phase: 'moving', index: 2 })
    expect(reducePlayback(cameras, state, { type: 'camera-finished' }).phase).toBe('complete')
  })
})
