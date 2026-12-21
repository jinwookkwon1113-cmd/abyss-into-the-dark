const express=require("express");
const http=require("http");
const {Server}=require("socket.io");
const crypto=require("crypto");
const app=express(),server=http.createServer(app),io=new Server(server);
app.use(express.static("public"));
const PORT=process.env.PORT||3000,GAME_MS=30*60*1000,TICK_MS=2500,START_CASH=100000,rooms=new Map();
const BASE=[
{id:"NBL",name:"네뷸라 테크",type:"기술주",price:1250,vol:.018},
{id:"ORB",name:"오르빗 에너지",type:"에너지",price:840,vol:.014},
{id:"BLU",name:"블루코인",type:"가상자산",price:520,vol:.045},
{id:"GLD",name:"골드스타",type:"금",price:2100,vol:.008},
{id:"MED",name:"메디웰",type:"바이오",price:970,vol:.025},
{id:"AER",name:"에어로모션",type:"운송",price:680,vol:.021}
];
const roomCode=()=>crypto.randomBytes(3).toString("hex").toUpperCase();
const worth=(p,assets)=>p.cash+assets.reduce((v,a)=>v+(p.holdings[a.id]||0)*a.price,0);
function snapshot(r){return {id:r.id,status:r.status,startedAt:r.startedAt,endsAt:r.endsAt,assets:r.assets.map(a=>({...a,history:a.history.slice(-48)})),players:[...r.players.values()].map(p=>({...p,total:Math.round(worth(p,r.assets))})).sort((a,b)=>b.total-a.total),lastEvent:r.lastEvent};}
function publish(r){io.to(r.id).emit("room:update",snapshot(r));}

io.on("connection",socket=>{
 socket.on("room:create",({name},cb)=>{const id=roomCode(),r={id,status:"lobby",hostId:socket.id,players:new Map(),assets:BASE.map(a=>({...a,history:[a.price]})),lastEvent:null};r.players.set(socket.id,{id:socket.id,name:String(name||"플레이어").trim().slice(0,14),cash:START_CASH,holdings:{},connected:true});rooms.set(id,r);socket.join(id);cb({ok:true,roomId:id,state:snapshot(r)});});
 socket.on("room:join",({roomId,name},cb)=>{const r=rooms.get(String(roomId||"").toUpperCase());if(!r)return cb({ok:false,error:"방 코드를 찾을 수 없습니다."});if(r.status!=="lobby")return cb({ok:false,error:"이미 시작된 방입니다."});if(r.players.size>=8)return cb({ok:false,error:"방이 가득 찼습니다."});r.players.set(socket.id,{id:socket.id,name:String(name||"플레이어").trim().slice(0,14),cash:START_CASH,holdings:{},connected:true});socket.join(r.id);publish(r);cb({ok:true,roomId:r.id,state:snapshot(r)});});
 socket.on("game:start",({roomId},cb)=>{const r=rooms.get(roomId);if(!r)return cb({ok:false,error:"방을 찾을 수 없습니다."});if(r.hostId!==socket.id)return cb({ok:false,error:"방장만 시작할 수 있습니다."});if(r.players.size<2)return cb({ok:false,error:"최소 2명이 필요합니다."});r.status="playing";r.startedAt=Date.now();r.endsAt=r.startedAt+GAME_MS;r.lastEvent={title:"시장이 열렸습니다!",detail:"30분 투자 경쟁 시작",asset:"전체 시장"};publish(r);cb({ok:true});});
 socket.on("trade",({roomId,assetId,side,quantity},cb)=>{const r=rooms.get(roomId),p=r?.players.get(socket.id),a=r?.assets.find(x=>x.id===assetId),q=Math.floor(Number(quantity));if(!r||r.status!=="playing"||!p||!a||!Number.isFinite(q)||q<1)return cb({ok:false,error:"거래 정보를 확인해 주세요."});const cost=a.price*q;if(side==="buy"){if(cost>p.cash)return cb({ok:false,error:"현금이 부족합니다."});p.cash-=cost;p.holdings[a.id]=(p.holdings[a.id]||0)+q;}else if(side==="sell"){if((p.holdings[a.id]||0)<q)return cb({ok:false,error:"보유 수량이 부족합니다."});p.holdings[a.id]-=q;p.cash+=cost;}else return cb({ok:false,error:"거래 종류 오류"});publish(r);cb({ok:true});});
 socket.on("disconnect",()=>{for(const r of rooms.values()){const p=r.players.get(socket.id);if(p){p.connected=false;publish(r);}}});
});
setInterval(()=>{for(const r of rooms.values()){if(r.status!=="playing")continue;const events=[["호황 소식","시장에 낙관론이 퍼졌습니다.",1.35],["경기 둔화 우려","투자자들이 신중해졌습니다.",-1.25],["신기술 발표","기술 분야에 관심이 집중됩니다.",1.8],["공급망 문제","생산 비용 상승 우려가 있습니다.",-1.6]];r.lastEvent=null;if(Math.random()<.11){const e=events[Math.floor(Math.random()*events.length)],a=r.assets[Math.floor(Math.random()*r.assets.length)];a.price=Math.max(10,a.price*(1+e[2]/100));r.lastEvent={title:e[0],detail:e[1],asset:a.name};}for(const a of r.assets){a.price=Math.max(10,a.price*(1+(Math.random()-.5)*a.vol*2));a.history.push(a.price);if(a.history.length>60)a.history.shift();}if(Date.now()>=r.endsAt)r.status="finished";publish(r);}},TICK_MS);
server.listen(PORT,()=>console.log("MONEY WARS on "+PORT));
