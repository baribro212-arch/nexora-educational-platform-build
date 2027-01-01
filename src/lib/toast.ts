import { useSyncExternalStore } from 'react'

interface Toast {
  id: number
  text: string
  undo?: () => void
}

let current: Toast | null = null
let timer: ReturnType<typeof setTimeout> | undefined
const listeners = new Set<() => void>()
const emit = () => listeners.forEach((l) => l())

export function dismissToast() {
  current = null
  emit()
}

export function toast(text: string, undo?: () => void) {
  clearTimeout(timer)
  current = { id: (current?.id ?? 0) + 1, text, undo }
  timer = setTimeout(dismissToast, undo ? 7000 : 4000)
  emit()
}

export const useToast = () =>
  useSyncExternalStore(
    (l) => (listeners.add(l), () => listeners.delete(l)),
    () => current,
  )
