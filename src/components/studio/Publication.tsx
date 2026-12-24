import type { ProductDisplayData } from "@/lib/products";
import s from "./Studio.module.css";

export const groups: Record<string,string> = {
  agent_templates:"Templates", agent_kits:"Agent kits", prompt_packs:"Prompt packs",
  ai_agents:"AI agents", digital_products:"Developer tools", design:"Design"
};
export function Print({index}:{index:number}){
  return <svg className={s.print} viewBox="0 0 300 210" aria-hidden="true">
    {Array.from({length:32},(_,j)=><ellipse key={j} cx="150" cy="105" rx={112-j*.65} ry={35+j*.7} transform={"rotate("+(j*(index%3+2)-46)+" 150 105)"}/>)}
  </svg>
}
const editions = ["n8n-lead-qualifier-agent-pack","whatsapp-support-agent-kit","sales-followup-agent-pack","small-business-agent-bundle","agent-system-prompt-library","n8n-production-reliability-kit"];
export function Book({item}:{item:ProductDisplayData}){
  const edition = editions.indexOf(item.slug);
  const index = edition >= 0 ? edition : Array.from(item.slug).reduce((v,c)=>(v*31+c.charCodeAt(0))%900,0)+10;
  return <div className={s.book} data-tone={index%3} aria-hidden="true">
    <small>SHIVSASTRA　/　{String(index+1).padStart(2,"0")}</small>
    <b>{item.title}</b><Print index={index}/><small>{groups[item.category]||"Software"}</small>
  </div>
}

export function ProductArtwork({item}:{item:ProductDisplayData}){
  return <div className={s.artwork}><Book item={item}/></div>;
}
