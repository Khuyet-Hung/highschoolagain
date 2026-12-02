import { describe, expect, it } from 'vitest'
import { Compiler } from 'inkjs/full'
import fixture from '../../dev/fixtures/ink-test.ink'
import { InkSession } from './InkSession'
import { reducePlayback, startScene } from '../scene/scenePlayback'

const initial = { x: 0, y: 0, scale: 1 }
const cameras = { closer: { x: -3, y: 0, scale: 1.08 } }
function fromSource(source: string) {
  return new InkSession(JSON.parse(new Compiler(source).Compile().ToJson()!), initial, cameras)
}

describe('Ink scene integration', () => {
  it('compiles the real fixture and maps tags into dialogue, camera and choices', () => {
    const session = new InkSession(fixture, initial, cameras)
    const segment = session.readSegment()
    expect(segment.steps.map(step => step.kind)).toEqual(['thought', 'camera', 'speech', 'choices'])
    expect(segment.steps[0]).toMatchObject({ text: expect.stringContaining('những ngày đi học.') })
    expect(segment.steps[1]).toEqual({ kind: 'camera', target: cameras.closer })
    expect(segment.steps[2]).toMatchObject({ speaker: 'Huy' })
    expect(segment.steps[3]).toMatchObject({ options: [{ index: 0, text: 'Kiểm tra nhánh A' }, { index: 1, text: 'Kiểm tra nhánh B' }] })
    expect(() => session.readSegment()).toThrow('Phải chọn nhánh')
  })

  it.each([[0, 'A'], [1, 'B']])('runs only choice %i and retains the camera', (index, branch) => {
    const session = new InkSession(fixture, initial, cameras)
    session.readSegment()
    const next = session.choose(index)
    expect(next.initialCamera).toEqual(cameras.closer)
    expect(next.steps).toEqual([{ kind: 'thought', text: `Bạn đã chọn nhánh ${branch} trong kịch bản thử.` }])
    expect(() => session.choose(index)).toThrow('Lựa chọn Ink không hợp lệ')
  })

  it('rejects invalid choices without consuming the valid branch', () => {
    const session = new InkSession(fixture, initial, cameras)
    expect(() => session.choose(0)).toThrow()
    session.readSegment()
    expect(() => session.choose(99)).toThrow()
    expect(session.choose(0).steps[0]).toMatchObject({ text: expect.stringContaining('nhánh A') })
  })

  it('starts fresh Ink variables and camera for a new scene session', () => {
    const first = new InkSession(fixture, initial, cameras)
    first.readSegment()
    first.choose(1)
    const fresh = new InkSession(fixture, initial, cameras)
    expect(fresh.readSegment().initialCamera).toEqual(initial)
    expect(fresh.choose(0).steps[0]).toMatchObject({ text: expect.stringContaining('nhánh A') })
  })

  it.each([
    'Nội dung thiếu tag.\n-> END',
    'Nội dung. # unknown\n-> END',
    'Nội dung. # thought # speaker: Huy\n-> END',
    '@camera # camera: missing\n-> END',
    'Không hiển thị lệnh camera. # camera: closer\n-> END',
    'Thiếu tên. # speaker:\n-> END',
  ])('rejects malformed directives: %s', source => {
    expect(() => fromSource(source).readSegment()).toThrow()
  })

  it('does not let advance or ticks bypass a choice', () => {
    const scene = { id: 'choice', layers: [], initialCamera: initial, steps: [{ kind: 'choices' as const, options: [{ index: 0, text: 'Chọn' }] }] }
    const choosing = startScene(scene)
    expect(choosing.phase).toBe('choosing')
    expect(reducePlayback(scene, choosing, { type: 'advance' })).toBe(choosing)
    expect(reducePlayback(scene, choosing, { type: 'tick' })).toBe(choosing)
  })
})
