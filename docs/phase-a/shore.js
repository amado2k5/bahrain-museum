const search = document.querySelector('input')
const stops = document.querySelectorAll('article')
const status = document.querySelector('[role=status]')
search.parentElement.hidden = false

function filter() {
  const query = search.value.trim().toLowerCase()
  let visible = 0
  for (const stop of stops) {
    stop.hidden = !stop.textContent.toLowerCase().includes(query)
    if (!stop.hidden) visible++
  }
  status.textContent = query ? (visible ? visible + (visible === 1 ? ' stop' : ' stops') : 'No matches. Try another word.') : ''
}

search.addEventListener('input', filter)
document.querySelector('main').addEventListener('click', event => {
  if (event.target.closest('a[href^="#"]')) {
    search.value = ''
    filter()
  }
})

const tone = document.querySelector('#tone')
const root = document.documentElement
const preference = matchMedia('(prefers-color-scheme: dark)')
const current = () => root.dataset.theme ?? (preference.matches ? 'dark' : 'light')

function setLabel() {
  tone.textContent = current() === 'dark' ? 'Use Paper' : 'Use Ink'
}

try {
  const stored = localStorage.getItem('bahrain-preview-theme')
  if (stored === 'dark' || stored === 'light') root.dataset.theme = stored
} catch {
  // The system preference remains available when storage is disabled.
}
tone.hidden = false
setLabel()
preference.addEventListener('change', setLabel)
tone.addEventListener('click', () => {
  root.dataset.theme = current() === 'dark' ? 'light' : 'dark'
  setLabel()
  try {
    localStorage.setItem('bahrain-preview-theme', root.dataset.theme)
  } catch {
    // The current page still uses the selected theme.
  }
})
