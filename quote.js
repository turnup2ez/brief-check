const get = id => document.getElementById(id)
const form = get('editor'), draft = get('draft'), copy = get('copy'), note = get('status')
const dollars = new Intl.NumberFormat('en-US',{style:'currency',currency:'USD',minimumFractionDigits:0})
function update(){
  const included = get('included').value.trim(), extra = get('extra').value.trim()
  const price = dollars.format(get('fee').valueAsNumber)
  copy.disabled = !form.checkValidity() || !included || !extra || included.toLowerCase() === extra.toLowerCase()
  note.textContent = copy.disabled ? 'Check the fields.' : 'Review before sending.'
  draft.textContent = copy.disabled ? 'Enter two different tasks and a positive fee in dollars and cents.' :
    'Thanks for sending these over. Here’s how they fit into our agreement.\n\nIncluded in the current fee\n'+included+'\n\nAdditional work ('+price+')\n'+extra+'\n\nPlease reply to confirm the additional '+price+' before I start that part.'
}
form.oninput = update
form.onsubmit = event => event.preventDefault()
form.onreset = () => setTimeout(update,0)
copy.onclick = async () => {
  try {
    await navigator.clipboard.writeText(draft.textContent)
    note.textContent = 'Copied. Paste into your email.'
  } catch {
    window.getSelection().selectAllChildren(draft)
    note.textContent = 'Use your device’s Copy command.'
  }
}
update()
