"use client";

import {useEffect,useState} from "react";
import { Database,BracketsCurly,ArrowRight,ArrowDown,ArrowLeft } from "@phosphor-icons/react";
import {orders,products,trace} from "../api/lab/sample";
import s from "./Workbench.module.css";

const example=JSON.stringify({product_id:11,quantity:2},null,2);
const schema=[
  {name:"customers",fields:["id","name","city"],info:"One customer can place many orders. Match customers.id to orders.customer_id."},
  {name:"orders",fields:["id","customer_id","status"],info:"Each order belongs to one customer. Its ID connects it to every line in order_items."},
  {name:"order_items",fields:["order_id","product_id","quantity"],info:"Each line connects an order and a product. Together their IDs identify one line in this example."},
  {name:"products",fields:["id","name","price"],info:"The same product can appear in many orders. Each line uses its product’s unit price in rupees."}
];
type Result={code:number;body:string;time:number;url:string;order?:number};
export default function Workbench(){
  const [db,setDb]=useState(false);
  const [id,setId]=useState("101");
  const [method,setMethod]=useState("GET");
  const [body,setBody]=useState(example);
  const [result,setResult]=useState<Result|null>(null);
  const [pending,setPending]=useState(false);
  const [table,setTable]=useState(1);
  const [selected,setSelected]=useState(101);
  const [headers,setHeaders]=useState(false);
  const url=method==="GET"?"/api/lab/orders"+(id?"?id="+encodeURIComponent(id):""):"/api/lab/quote";
  const data=trace(selected)!;
  const records=[[data.customer],[data.order],data.items,data.products];
  useEffect(()=>{
    const sync=()=>setDb(location.hash==="#database");
    sync();
    window.addEventListener("hashchange",sync);
    return ()=>window.removeEventListener("hashchange",sync);
  },[]);
  function switchTo(showDb:boolean){
    setDb(showDb);
    window.location.hash=showDb?"database":"api";
  }
  async function send(){
    setPending(true);
    setHeaders(false);
    const start=performance.now();
    try{
      const res=await fetch(url,{method,cache:"no-store",signal:AbortSignal.timeout(8000),
        ...(method==="POST"?{headers:{"Content-Type":"application/json"},body}:{})});
      const json=await res.json();
      setResult({code:res.status,body:JSON.stringify(json,null,2),url:method+" "+url,
        time:Math.round(performance.now()-start),order:json.order?.id});
    }catch{
      setResult({code:0,body:"No response. Check the connection and try again.",url:method+" "+url,time:Math.round(performance.now()-start)});
    }finally{setPending(false)}
  }
  return <div className={s.lab}>
    <div className={s.kicker}>QuickEats · Sample data</div>
    <h1>Engineering <em>Lab</em></h1>
    <p>Fetch an order, calculate a price or trace the tables behind a response. These requests use sample data and never place an order.</p>
    <div className={s.tabs}>
      <button id="api" aria-pressed={!db} onClick={()=>switchTo(false)}><BracketsCurly size={20}/> API Playground</button>
      <button id="database" aria-pressed={db} onClick={()=>switchTo(true)}><Database size={20}/> Database Visualizer</button>
    </div>
    {!db?<div className={s.console}>
      <form onSubmit={e=>{e.preventDefault();void send()}}>
        <div className={s.line}><h2>Request</h2><button type="button" onClick={()=>{setResult(null);setId("101");setBody(example);setMethod("GET");setHeaders(false)}} disabled={pending}>Reset</button></div>
        <label>Endpoint<select disabled={pending} value={method} onChange={e=>{setMethod(e.target.value);setResult(null);setHeaders(false)}}>
          <option value="GET">GET　/ orders</option><option value="POST">POST　/ quote</option>
        </select></label>
        {method==="GET"?<><label>Order ID<input value={id} disabled={pending} maxLength={8} onChange={e=>setId(e.target.value)} placeholder="Blank for all orders"/></label>
        <div className={s.examples}>{["101","102","103","999",""].map(x=><button type="button" disabled={pending} key={x} onClick={()=>setId(x)} aria-pressed={x===id}>{x==="999"?"999 · missing":x||"All"}</button>)}</div></>:
        <><label>JSON body<textarea disabled={pending} rows={5} spellCheck={false} maxLength={1024} value={body} onChange={e=>setBody(e.target.value)}/></label>
        <div className={s.examples}>{products.map(x=><button type="button" key={x.id} disabled={pending} onClick={()=>setBody(JSON.stringify({product_id:x.id,quantity:2},null,2))}>{x.name} · ₹{x.price}</button>)}</div></>}
        <code>{url}</code><button className={s.send} disabled={pending}>{pending?"Sending…":"Send request"} <ArrowRight/></button>
      </form>
      <div className={s.output}>
        <div className={s.line}><h2>Response</h2><span role="status">{pending?"Sending…":result? (result.code||"Offline")+" · "+result.time+" ms":"Ready"}</span></div>
        {result?<><code>{result.url}</code>
        {result.code>0&&<button className={s.meta} onClick={()=>setHeaders(!headers)}>{headers?"Show JSON":"Show status"}</button>}
        <pre tabIndex={0}>{headers?"HTTP "+result.code+"\nContent-Type: application/json":result.body}</pre>
        {result.order&&<button className={s.trace} onClick={()=>{setSelected(result.order!);setTable(1);switchTo(true)}}>Trace order #{result.order} <ArrowRight/></button>}</>:
        <div className={s.ready}><BracketsCurly size={54} weight="light"/><p>{method==="GET"?"Send a request for order 101, then trace its relationships. Try 999 to see a 404 response.":"Change the quantity to see the server calculate a total. Try zero to see a validation error."}</p></div>}
      </div>
    </div>:<div className={s.db}>
      <div className={s.line}><label>Trace order <select value={selected} onChange={e=>setSelected(Number(e.target.value))}>{orders.map(x=><option key={x.id} value={x.id}>#{x.id}</option>)}</select></label>
        <strong>{data.customer.name} · ₹{data.total}</strong>
        <button onClick={()=>{setId(String(selected));setMethod("GET");setResult(null);switchTo(false)}}>Load in API ↗</button></div>
      <div className={s.diagram}>
        {schema.map((t,i)=><button key={t.name} onClick={()=>setTable(i)} aria-pressed={table===i}>
          <b><Database/>{t.name}</b>
          {t.fields.map(f=><span key={f}>{f}<small>{f==="id"?"PK":f.endsWith("_id")?i===2?"PK · FK":"FK":""}</small></span>)}
        </button>)}
        <div className={s.one}>1 <ArrowRight/> many</div>
        <div className={s.two}>1 <ArrowDown/> many</div>
        <div className={s.three}>many <ArrowLeft/> 1</div>
      </div>
      <p>PK = primary key · FK = foreign key. Select a table to inspect its rows for this order.</p>
      <div className={s.inspect} aria-live="polite"><h2>{schema[table].name}</h2><p>{schema[table].info}</p>
      <div className={s.scroll}><table><thead><tr>{schema[table].fields.map(f=><th key={f}>{f}</th>)}</tr></thead>
      <tbody>{records[table].map((row,i)=><tr key={i}>{Object.values(row).map((v,j)=><td key={j}>{String(v)}</td>)}</tr>)}</tbody></table></div></div>
    </div>}
  </div>
}