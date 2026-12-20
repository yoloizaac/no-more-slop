// Keep the existing JSON format for small drafts. If that store fills up, put
// the snapshot in IndexedDB and switch the pointer only after it has committed.
const draftStore=(()=>{
  const key='no-more-slop.draft.v1'
  let last=null, previousId=null, generation=0
  function database(){
    return new Promise((resolve,reject)=>{
      const request=indexedDB.open('no-more-slop.projects',1)
      request.onupgradeneeded=()=>request.result.createObjectStore('drafts')
      request.onsuccess=()=>resolve(request.result)
      request.onerror=request.onblocked=()=>reject(Error('Local database unavailable'))
    })
  }
  async function row(action,id,body){
    const db=await database()
    try{
      return await new Promise((resolve,reject)=>{
        const tx=db.transaction('drafts',action==='get'?'readonly':'readwrite')
        const store=tx.objectStore('drafts')
        const request=action==='put'?store.put(body,id):store[action](id)
        tx.oncomplete=()=>resolve(request.result)
        tx.onabort=()=>reject(tx.error||Error('Draft transaction cancelled'))
      })
    }finally{db.close()}
  }
  function discard(id){
    if(id)row('delete',id).catch(()=>{})
  }
  async function load(){
    try{last=localStorage.getItem(key)}catch{return null}
    if(!last)return null
    const value=JSON.parse(last)
    if(typeof value.record!=='string')return value
    previousId=value.record
    const json=await row('get',previousId)
    if(!json)throw Error('Missing local draft')
    return JSON.parse(json)
  }
  async function save(draft){
    const ticket=++generation
    const text=JSON.stringify(draft)
    const commit=(value,id)=>{
      if(ticket!==generation){discard(id);return 'stale'}
      if(localStorage.getItem(key)!==last){discard(id);return 'conflict'}
      localStorage.setItem(key,value)
      last=value
      discard(previousId)
      previousId=id
      return 'saved'
    }
    try{return commit(text,null)}catch{
      // A failed or superseded transaction must leave the previous draft usable.
      const id=Date.now().toString(36)+'-'+Math.random().toString(36).slice(2)
      try{
        await row('put',id,text)
        return commit(JSON.stringify({record:id}),id)
      }catch{
        discard(id)
        return ticket===generation?'failed':'stale'
      }
    }
  }
  return {load,save}
})()
