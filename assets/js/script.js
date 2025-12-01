// Retro-modern small helpers: visit counter and guestbook using localStorage
(function(){
  'use strict'

  // Visit counter
  const KEY_COUNT = 'pv_count_v1'
  let count = parseInt(localStorage.getItem(KEY_COUNT) || '0', 10)
  count = isNaN(count) ? 1 : count + 1
  localStorage.setItem(KEY_COUNT, String(count))
  // simple toast for UX feedback
  function toast(msg, ms=1800){
    let t = document.createElement('div');
    t.textContent = msg;
    t.style.position='fixed'; t.style.right='16px'; t.style.bottom='16px'; t.style.background='#111'; t.style.color='#fff'; t.style.padding='8px 12px'; t.style.borderRadius='6px'; t.style.boxShadow='0 6px 18px rgba(0,0,0,.4)'; t.style.zIndex=9999;
    document.body.appendChild(t);
    setTimeout(()=> t.style.opacity='0.1', ms-300);
    setTimeout(()=>t.remove(), ms);
  }

  document.addEventListener('DOMContentLoaded', ()=>{
    const el = document.getElementById('hitcount')
    if(el) el.textContent = count.toLocaleString()
  })

  // Guestbook
  const KEY_GUESTBOOK = 'guestbook_v1'
  function loadGuestbook(){
    try{
      return JSON.parse(localStorage.getItem(KEY_GUESTBOOK) || '[]')
    }catch(e){
      return []
    }
  }

  function saveGuestbook(entries){
    localStorage.setItem(KEY_GUESTBOOK, JSON.stringify(entries.slice(0,100)))
  }

  function renderEntries(){
    const container = document.getElementById('guestbook-entries')
    if(!container) return
    const entries = loadGuestbook()
    if(entries.length === 0){ container.innerHTML = '<p><em>Nadie ha firmado todavía — ¡sé el primero!</em></p>'; return }
    container.innerHTML = entries.reverse().map(e => {
      const time = new Date(e.ts).toLocaleString()
      return `<div class="entry"><strong>${escapeHtml(e.name)}</strong> <span class="muted">— ${time}</span><div>${escapeHtml(e.message)}</div></div>`
    }).join('')
  }

  function escapeHtml(s){
    return String(s).replace(/[&<>"']/g, function(c){ return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":"&#39;"}[c] })
  }

  document.addEventListener('DOMContentLoaded', ()=>{
    const form = document.getElementById('guestbook-form')
    const clearBtn = document.getElementById('clear-guestbook')
    renderEntries()

    if(form){
      form.addEventListener('submit', (ev)=>{
        ev.preventDefault()
        const name = form.name.value.trim() || 'Anónimo'
        const message = form.message.value.trim()
        if(!message) return

        const entries = loadGuestbook()
        entries.push({name, message, ts: Date.now()})
        saveGuestbook(entries)
        form.reset()
        renderEntries()
        toast('¡Gracias! firmaste el guestbook ✔️')
      })
    }

    if(clearBtn){
      clearBtn.addEventListener('click', ()=>{
        if(!confirm('Borrar el guestbook local en este navegador?')) return
        localStorage.removeItem(KEY_GUESTBOOK)
        renderEntries()
        toast('Guestbook borrado localmente')
      })
    }

  })

  // small easter: clicking the Y2K banner toggles a short color blink
  document.addEventListener('click', (ev)=>{
    const el = ev.target.closest && ev.target.closest('img')
    if(!el) return
    if(el.src && el.src.includes('y2k')){
      document.body.animate([
        {filter:'hue-rotate(0deg) saturate(1)'},
        {filter:'hue-rotate(160deg) saturate(1.6)'},
        {filter:'hue-rotate(0deg) saturate(1)'}
      ], {duration:800})
    }
  })

})();
