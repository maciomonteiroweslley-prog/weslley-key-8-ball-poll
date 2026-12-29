import { getStore } from "@netlify/blobs";
import { createHash, randomBytes } from "node:crypto";
export const store = getStore("weslley-key-8-ball-poll");
export const hashKey = key => createHash("sha256").update(String(key).trim().toUpperCase()).digest("hex");
export const json = (data,status=200) => new Response(JSON.stringify(data),{status,headers:{"content-type":"application/json; charset=utf-8","cache-control":"no-store"}});
export const makeKey = () => `WES8-${randomBytes(10).toString("hex").toUpperCase()}`;
export const isAdmin = req => { const expected=process.env.ADMIN_TOKEN; const supplied=req.headers.get("authorization")?.replace(/^Bearer\s+/i,""); return Boolean(expected && supplied && supplied===expected); };
export const durations={"1d":86400000,"7d":604800000,"30d":2592000000,permanent:null};
export async function allRecords(){const {blobs}=await store.list();const out=[];for(const b of blobs){const r=await store.get(b.key,{type:"json"});if(r)out.push(r)}return out.sort((a,b)=>b.createdAt-a.createdAt)}
