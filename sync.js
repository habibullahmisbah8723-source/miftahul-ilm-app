(()=>{
const c=window.CFG||{};
if(!c.url||!c.key||!window.supabase)return;
const sb=window.supabase.createClient(c.url,c.key);
const session=async()=>(await sb.auth.getSession()).data.session;
function box(){
 return new Promise(done=>{
  const d=document.createElement('div');d.style.cssText='position:fixed;inset:0;z-index:99;background:#000a;display:grid;place-items:center;padding:20px';
  d.innerHTML='<div class="box" style="width:100%;max-width:360px"><b>অনলাইন সিঙ্কের জন্য লগইন</b><label>ইমেইল<input id="le" type="email"></label><label>পাসওয়ার্ড<input id="lp" type="password"></label><button id="li">লগইন</button> <button id="lu">নতুন অ্যাকাউন্ট</button> <button id="lx" class="del">পরে</button><p id="lm"></p></div>';
  document.body.append(d);const q=s=>d.querySelector(s),close=v=>{d.remove();done(v)};
  const go=async up=>{const a={email:q('#le').value.trim(),password:q('#lp').value};const {data,error}=up?await sb.auth.signUp(a):await sb.auth.signInWithPassword(a);if(error)q('#lm').textContent=error.message;else if(data.session)close(data.session);else q('#lm').textContent='ইমেইলে পাঠানো লিংকে চাপ দিয়ে লগইন করুন।'};
  d.addEventListener('click',e=>{e.stopPropagation();if(e.target.id==='li')go(false);if(e.target.id==='lu')go(true);if(e.target.id==='lx')close(null)});
 });
}
let ready;const login=()=>ready||(ready=session().then(s=>s||(navigator.onLine?box():null)));
const need=async()=>{const s=await session();if(!s||!navigator.onLine)throw new Error('offline');return s};
const collection=()=>({
 doc:id=>({
  set:async o=>{const s=await need();const {error}=await sb.from('items').upsert({user_id:s.user.id,id,v:o.v});if(error)throw error},
  delete:async()=>{await need();const {error}=await sb.from('items').delete().eq('id',id);if(error)throw error}
 }),
 onSnapshot(next,fail){
  const pull=async()=>{try{
   await need();const rows=[];
   for(let from=0;;from+=500){const {data,error}=await sb.from('items').select('id,v').order('id').range(from,from+499);if(error)throw error;rows.push(...data);if(data.length<500)break}
   next({metadata:{fromCache:false},docs:rows.map(r=>({id:r.id,data:()=>({v:r.v})}))});
  }catch(e){fail?.(e)}};
  pull();addEventListener('online',pull);document.addEventListener('visibilitychange',()=>{if(!document.hidden)pull()});
 }
});
const assets={
 upload:async f=>{const s=await need();const path=s.user.id+'/'+Date.now()+'.'+(f.name.split('.').pop()||'bin').replace(/[^a-z0-9]/gi,'');const {error}=await sb.storage.from('files').upload(path,f);if(error)throw error;return{id:path,sizeBytes:f.size}},
 delete:async path=>{await need();const {error}=await sb.storage.from('files').remove([path]);if(error)throw error}
};
document.addEventListener('click',async e=>{const l=e.target.closest('a[data-asset]');if(!l||!l.dataset.asset)return;e.preventDefault();const {data,error}=await sb.storage.from('files').createSignedUrl(l.dataset.asset,300);if(error)alert('ফাইল খোলা যায়নি। ইন্টারনেট ও লগইন দেখুন।');else location.assign(data.signedUrl)});
const prev=window.ai.use;
window.ai.use=async n=>{
 if(n!=='db'&&n!=='user'&&n!=='assets')return prev(n);
 const s=await login();if(!s)return null;
 return n==='assets'?assets:n==='db'?{collection}:{id:async()=>s.user.id};
};
})();
