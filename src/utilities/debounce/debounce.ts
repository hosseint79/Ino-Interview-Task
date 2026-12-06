export const debounce = <T,>(callback: (value: T) => void, delay: number) => {
  let timer: ReturnType<typeof setTimeout> | undefined

  const clear = () => clearTimeout(timer)
  const run = (value: T) => {
    clear()
    timer = setTimeout(() => callback(value), delay)
  }

  return { run, clear }
}
