import {store,hashKey,json,durations} from "./_shared.js";
export default async req=>{
 if(req.method!=="POST")return json({valid:false,message:"Método não permitido."},405);
 let b;try{b=await req.json()}catch{return json({valid:false,message:"Pedido inválido."},400)}
 const key=typeof b.key==="string"?b.key.trim():"",deviceId=typeof b.deviceId==="string"?b.deviceId.trim():"";
 if(!key||key.length>100)return json({valid:false,message:"Digite uma KEY válida."},400);
 if(!deviceId||deviceId.length>160)return json({valid:false,message:"Identificador do aparelho inválido."},400);
 try{
  const id=hashKey(key),r=await store.get(id,{type:"json"});if(!r)return json({valid:false,message:"KEY não encontrada."});
  if(r.revoked)return json({valid:false,message:"Esta KEY foi bloqueada."});
  const now=Date.now();if(!r.activatedAt){r.activatedAt=now;r.expiresAt=r.duration==="permanent"?null:now+durations[r.duration]}
  if(r.expiresAt&&now>=r.expiresAt)return json({valid:false,message:"Esta KEY expirou."});
  r.devices=r.devices||[];if(!r.devices.some(d=>d.id===deviceId)){if(r.deviceLimit!==0&&r.devices.length>=r.deviceLimit)return json({valid:false,message:"Esta KEY já atingiu o limite de celulares."});r.devices.push({id:deviceId,firstSeenAt:now,lastSeenAt:now})}else r.devices=r.devices.map(d=>d.id===deviceId?{...d,lastSeenAt:now}:d);
  await store.setJSON(id,r);return json({valid:true,message:"KEY válida! Acesso autorizado.",expiresAt:r.expiresAt,devicesUsed:r.devices.length,deviceLimit:r.deviceLimit});
 }catch(e){console.error(e);return json({valid:false,message:"Não foi possível verificar online. Tente novamente."},500)}
};
