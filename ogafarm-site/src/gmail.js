// Opens a message in Gmail, in a new tab. A plain mailto: link does nothing on a computer without an email app.
// App.jsx uses this for every mailto: link, and Contact.jsx for the form.
const e = encodeURIComponent

export function gmailLink(mailto) {
  const url = new URL(mailto), get = (k) => e(url.searchParams.get(k) || '')
  return `https://mail.google.com/mail/?view=cm&fs=1&to=${e(decodeURIComponent(url.pathname))}&cc=${get('cc')}&su=${get('subject')}&body=${get('body')}`
}

export function openEmail(mailto) {
  // Phones have an email app, usually Gmail. The Gmail website does not reliably fill in the message there.
  if (window.matchMedia('(pointer: coarse)').matches) window.location.href = mailto
  else window.open(gmailLink(mailto), '_blank', 'noopener')
}
