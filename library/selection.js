// A shared shortlist is a snapshot of IDs. It never writes to the recipient's saved set.
function designSelection(rows, query, onChange) {
  const byId=new Map(rows.map(row=>[row.id,row]))
  const known=list=>new Set(list.filter(id=>byId.has(id)))
  const storageKey='no-more-slop.saved.v1'
  let saved=new Set(),local=true
  try {
    const raw=JSON.parse(localStorage.getItem(storageKey)||'[]')
    if(Array.isArray(raw))saved=known(raw)
  } catch {local=false}
  const shared=known((query.get('ids')||'').split(','))
  const feedback=document.getElementById('save-feedback')
  const hint=document.getElementById('selection-hint')
  let timer
  function update(group) {
    const savedFilter=document.querySelector('[data-group="Saved"]')
    savedFilter.textContent='Saved · '+saved.size
    hint.hidden=group!=='Saved' && group!=='Shared'
    hint.textContent=group==='Shared'?'A shared selection. Bookmark a design to keep it in your own list.':
      local?'Saved in this browser. Copy the link to share the visible designs.':'Available for this visit. Copy the link to keep your selection.'
  }
  function mount(entry,row) {
    const mark=document.createElement('label')
    mark.className='save-design'
    mark.innerHTML='<input type="checkbox"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 4h12v16l-6-4-6 4z"/></svg>'
    const input=mark.querySelector('input')
    input.checked=saved.has(row.id)
    input.setAttribute('aria-label','Save '+row.title)
    mark.title=input.checked?'Remove from Saved':'Save this design'
    input.onchange=()=>{
      const keep=input.checked
      if(keep)saved.add(row.id)
      else saved.delete(row.id)
      try{
        // The reference picker also stores visuals which are outside this collection.
        const all=JSON.parse(localStorage.getItem(storageKey)||'[]')
        const extra=Array.isArray(all)?all.filter(id=>typeof id==='string'&&!byId.has(id)):[]
        localStorage.setItem(storageKey,JSON.stringify([...saved,...extra]))
      }catch{local=false}
      mark.title=keep?'Remove from Saved':'Save this design'
      clearTimeout(timer)
      feedback.textContent=keep?(local?'Design saved':'Saved for this visit'):'Removed from Saved'
      timer=setTimeout(()=>feedback.textContent='',1800)
      onChange(row)
    }
    entry.append(mark)
  }
  return {
    mount,update,shared,
    get mine(){return Array.from(saved,id=>byId.get(id))},
    get theirs(){return Array.from(shared,id=>byId.get(id))}
  }
}
