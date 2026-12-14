const doc=document.documentElement,menu=document.querySelector('.menu'),nav=document.querySelector('#nav');
const preferredTheme = window.matchMedia('(prefers-color-scheme: dark)');
function applyTheme() {
  let saved;
  try { saved = localStorage.getItem('theme'); } catch {}
  doc.dataset.theme = saved || (preferredTheme.matches ? 'dark' : 'light');
}
applyTheme();
preferredTheme.addEventListener('change', applyTheme);
document.querySelector('.theme').onclick=()=>{doc.dataset.theme=doc.dataset.theme==='light'?'dark':'light';try{localStorage.setItem('theme',doc.dataset.theme)}catch{}};
function toggle(open){nav.classList.toggle('open',open);menu.setAttribute('aria-expanded',String(open));menu.textContent=open?'Close':'Menu'}
menu.onclick=()=>toggle(!nav.classList.contains('open'));
nav.onclick=()=>toggle(false);
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('open')){toggle(false);menu.focus()}});
const form=document.querySelector('#compose');
if(form){const email='mdraihanali757@gmail.com';function compose(){if(form.reportValidity())location.href='mailto:'+email+'?subject='+encodeURIComponent(form.elements.subject.value)+'&body='+encodeURIComponent(form.elements.message.value)} form.onsubmit=e=>{e.preventDefault();compose()};document.querySelector('#draft').onclick=compose;}

const copyEmail = document.querySelector('#copy-email');
if (copyEmail) {
  copyEmail.addEventListener('click', async () => {
    const status = document.querySelector('#copy-status');
    try {
      await navigator.clipboard.writeText('mdraihanali757@gmail.com');
      status.textContent = 'Email address copied.';
    } catch {
      status.textContent = 'Select the email address above to copy it.';
    }
  });
}
const sections = [...document.querySelectorAll('main section[id]')];
if (sections.length && nav) {
  const links = [...nav.querySelectorAll('a[href*="#"]')];
  function highlightSection() {
    const current = sections.filter(section => section.getBoundingClientRect().top <= 150).pop();
    for (const link of links) {
      if (current && link.hash === '#' + current.id) link.setAttribute('aria-current','location');
      else link.removeAttribute('aria-current');
    }
  }
  window.addEventListener('scroll', highlightSection, { passive:true });
  highlightSection();
}
