import { create } from 'zustand'

type Locale = 'ru' | 'en'

interface State {
    locale: Locale
    toggleLocale: () => void
}

export const useStore = create<State>((set) => ({
    locale: 'ru',
    toggleLocale: () => set((s) => ({ locale: s.locale === 'ru' ? 'en' : 'ru' })),
}))
