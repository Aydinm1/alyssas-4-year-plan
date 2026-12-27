// Deploy only behind Sites' trusted identity gateway.
export default {
 async fetch(req,env){
  const url=new URL(req.url)
  const reply=(data,status=200)=>Response.json(data,{status,headers:{'Cache-Control':'private, no-store'}})
  if(url.pathname==='/')return new Response(HTML,{headers:{'Content-Type':'text/html; charset=utf-8','Cache-Control':'no-store'}})
  if(url.pathname!=='/api/plan')return reply({},404)
  const owner=req.headers.get('oai-authenticated-user-id')
  if(!owner)return reply({},401)
  const scope=Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(owner))),b=>b.toString(16).padStart(2,'0')).join('')
  const db=env.DB
  if(req.method==='GET'){
   const row=await db.prepare('SELECT revision,data FROM planner WHERE owner=?').bind(owner).first()
   return reply({scope,revision:row?.revision||0,data:row?JSON.parse(row.data):null})
  }
  if(req.method!=='PUT')return reply({},405)
  if(req.headers.get('Origin')!==url.origin||req.headers.get('X-Plan-Scope')!==scope)return reply({},403)
  const raw=await req.text()
  if(new TextEncoder().encode(raw).length>1500000)return reply({},413)
  const {revision,data}=JSON.parse(raw)
  if(!Number.isSafeInteger(revision)||revision<0||!data?.plans?.[data.index]?.slots||!Array.isArray(data.plans)||!data.catalog||!data.done)return reply({},400)
  const body=JSON.stringify(data)
  const result=revision===0
   ?await db.prepare('INSERT INTO planner(owner,revision,data) VALUES (?,1,?) ON CONFLICT(owner) DO NOTHING').bind(owner,body).run()
   :await db.prepare('UPDATE planner SET data=?,revision=revision+1 WHERE owner=? AND revision=?').bind(body,owner,revision).run()
  return result.meta.changes?reply({revision:revision+1}):reply({},409)
 }
}
