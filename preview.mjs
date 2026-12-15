// Local-only preview of the same Worker with an in-memory SQLite classroom.
import {DatabaseSync} from 'node:sqlite';
import {readFileSync} from 'node:fs';
import {createServer} from 'node:http';
import worker from './build/worker.mjs';
const local=new DatabaseSync(':memory:');
local.exec(readFileSync(new URL('./0001_rooms.sql',import.meta.url),'utf8'));
local.exec(readFileSync(new URL('./0002_prix.sql',import.meta.url),'utf8'));
local.exec(readFileSync(new URL('./0003_hourly.sql',import.meta.url),'utf8'));
local.exec(readFileSync(new URL('./0004_pilot_tomorrow.sql',import.meta.url),'utf8'));
local.exec(readFileSync(new URL('./0005_pilot_vote.sql',import.meta.url),'utf8'));
local.exec(readFileSync(new URL('./0006_pilot_returned.sql',import.meta.url),'utf8'));
local.exec(readFileSync(new URL('./0007_market.sql',import.meta.url),'utf8'));
local.exec(readFileSync(new URL('./0008_zone.sql',import.meta.url),'utf8'));
local.exec(readFileSync(new URL('./0009_expiry.sql',import.meta.url),'utf8'));
const DB={prepare:q=>({bind:(...args)=>{const s=local.prepare(q);return {run:()=>({meta:s.run(...args)}),first:()=>s.get(...args),all:()=>({results:s.all(...args)})}}})};
const port=Number(process.env.PORT||4873);
createServer(async(req,res)=>{
 try{
 const u=new URL(req.url,'http://127.0.0.1:'+port);
 const data=[];for await(const chunk of req)data.push(chunk);
 const r=await worker.fetch(new Request(u,{method:req.method,headers:req.headers,body:data.length?Buffer.concat(data):undefined}),{DB});
 res.writeHead(r.status,Object.fromEntries(r.headers));res.end(Buffer.from(await r.arrayBuffer()))
 }catch(e){console.error(e);res.writeHead(500);res.end('Local error')}
}).listen(port,'127.0.0.1',()=>console.log('Local http://127.0.0.1:'+port));
