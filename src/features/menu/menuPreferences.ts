export interface Preferences { muted: boolean; characterMs: number }
export const preferencesKey = 'highschoolagain-preferences-v1'
export function readPreferences(): Preferences {
  try {
    const value = JSON.parse(localStorage.getItem(preferencesKey) ?? 'null') as Partial<Preferences> | null
    return { muted: value?.muted === true, characterMs: [15, 35, 60].includes(value?.characterMs ?? 0) ? value!.characterMs! : 35 }
  } catch { return { muted: false, characterMs: 35 } }
}

