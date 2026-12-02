export interface Camera { x: number; y: number; scale: number }

export type DialogueStep =
  | { kind: 'speech'; speaker: string; text: string }
  | { kind: 'thought'; text: string }

export interface ChoiceOption { index: number; text: string }
export type SceneStep = DialogueStep
  | { kind: 'camera'; target: Camera }
  | { kind: 'choices'; options: readonly ChoiceOption[] }

export interface SceneLayer {
  id: string
  src: string
  style: { left: string; top: string; width: string; height: string; objectFit?: 'cover' | 'contain' }
}

export interface SceneDefinition {
  id: string
  label?: string
  completionText?: string
  initialCamera: Camera
  layers: readonly SceneLayer[]
  steps: readonly SceneStep[]
}

export interface PlaybackConfig {
  characterMs: number
  cameraMs: number
}
