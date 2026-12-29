import {store,hashKey,json,makeKey,isAdmin,durations,allRecords} from "./_shared.js";
export default async req=>{
 if(req.method!=="POST")return json({error:"Método não permitido."},405);
 if(!isAdmin(req))return json({error:"Senha administrativa incorreta."},401);
 let b;try{b=await req.json()}catch{return json({error:"Pedido inválido."},400)}
 try{
  if(b.action==="list")return json({keys:await allRecords()});
  if(b.action==="create"){
   const quantity=Number(b.quantity),deviceLimit=Number(b.deviceLimit),duration=b.duration;
   if(!Number.isInteger(quantity)||quantity<1||quantity>1000)return json({error:"Gere entre 1 e 1000 keys por lote."},400);
   if(!(duration in durations))return json({error:"Validade inválida."},400);
   if(!Number.isInteger(deviceLimit)||deviceLimit<0||deviceLimit>1000)return json({error:"Limite inválido. Use 0 para ilimitado."},400);
   const generated=[],createdAt=Date.now();
   for(let i=0;i<quantity;i++){const key=makeKey();await store.setJSON(hashKey(key),{key,duration,createdAt,activatedAt:null,expiresAt:null,deviceLimit,devices:[],revoked:false});generated.push(key)}
   return json({generated,count:generated.length});
  }
  if(b.action==="deleteAll"){const records=await allRecords();for(const r of records)await store.delete(hashKey(r.key));return json({success:true,deleted:records.length})}
  const key=String(b.key||"").trim();if(!key)return json({error:"Informe a KEY."},400);
  const id=hashKey(key),record=await store.get(id,{type:"json"});if(!record)return json({error:"KEY não encontrada."},404);
  if(b.action==="delete"){await store.delete(id);return json({success:true})}
  if(b.action==="setRevoked"){record.revoked=Boolean(b.revoked);await store.setJSON(id,record);return json({success:true})}
  if(b.action==="removeDevice"){record.devices=(record.devices||[]).filter(d=>d.id!==String(b.deviceId||""));await store.setJSON(id,record);return json({success:true})}
  return json({error:"Ação desconhecida."},400);
 }catch(e){console.error(e);return json({error:"Falha no armazenamento online. Tente novamente."},500)}
};
