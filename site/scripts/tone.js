const root = document.documentElement
const button = document.querySelector('#tone')
const preference = matchMedia('(prefers-color-scheme: dark)')
const current = () => root.dataset.theme ?? (preference.matches ? 'dark' : 'light')
function update() {
  button.textContent = current() === 'dark' ? 'Use Paper' : 'Use Ink'
}
button.addEventListener('click', () => {
  root.dataset.theme = current() === 'dark' ? 'light' : 'dark'
  try {
    localStorage.setItem('theme', root.dataset.theme)
  } catch {
    // The choice still works on this page when storage is disabled.
  }
  update()
})
preference.addEventListener('change', update)
update()
