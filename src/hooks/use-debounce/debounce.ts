export const debounce = <T,>(callback: (value: T) => void, delay: number) => {
  let timer: ReturnType<typeof setTimeout> | undefined

  const cancel = () => clearTimeout(timer)
  const run = (value: T) => {
    cancel()
    timer = setTimeout(() => callback(value), delay)
  }

  return { run, cancel }
}
