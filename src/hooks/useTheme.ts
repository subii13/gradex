import { useLocalStorage } from './useLocalStorage'

export function useTheme() {
  const [isDark, setIsDark] = useLocalStorage<boolean>('gradex-dark-mode', true)

  function toggleTheme() {
    setIsDark(!isDark)
  }

  return { isDark, toggleTheme }
}