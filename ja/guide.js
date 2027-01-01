(() => {
  const reader = document.getElementById('reader')
  const sheet = document.querySelector('.sheet')
  const buttons = reader.querySelectorAll('button[data-section]')
  const answer = document.getElementById('answer')
  function show(selected) {
    for (const button of buttons) {
      const active = selected === button
      const row = document.getElementById(button.dataset.section)
      button.setAttribute('aria-pressed', String(active))
      row.classList.toggle('chosen', active)
      if (active) {
        const values = Array.from(row.querySelectorAll('mark'), item => item.textContent)
        answer.textContent = values.join('　/　')
      }
    }
  }
  for (const button of buttons) button.addEventListener('click', () => show(button))
  show(buttons[0])
  sheet.classList.add('is-active')
  reader.hidden = false
})()
