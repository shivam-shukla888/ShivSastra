"use client";
import { useState } from "react";
import { WhatsappLogo, Waveform, BracketsCurly, Database, ListChecks, ArrowRight } from "@phosphor-icons/react";
import { YOJNA_SETU_DATA } from "@/data/projects/yojna-setu-data";
import s from "./Setu.module.css";

const stages = [
  [WhatsappLogo, "Intake", "Twilio", "The webhook checks the provider signature and filters duplicate events before processing a WhatsApp message."],
  [Waveform, "Language", "Groq AI", "Voice notes go through Whisper for transcription. Text skips that step. The language model identifies profile details in the message."],
  [BracketsCurly, "Profile", "Spring Boot", "The conversation keeps track of known fields and can ask for missing details. Only values stated in this sample appear below."],
  [Database, "Rules", "Java + PostgreSQL", "Java loads active schemes from PostgreSQL and evaluates each profile against typed criteria. Try one illustrative age rule below."],
  [ListChecks, "Reply", "Shortlist", "The assistant returns possible schemes for review. A match is a starting point for someone to check official requirements."]
] as const;
const samples = YOJNA_SETU_DATA.demoScenarios;
export function YojnaSetuArchitectureDiagram() {
  const [index,select] = useState(0);
  const [step, go] = useState(0);
  const [age, setAge] = useState(60);
  const sample = samples[index];
  const {demographics:d} = sample;
  const [Icon,title,tech,description] = stages[step];
  return <section className={s.system} id="interactive-demo">
    <div className={s.wrap}>
      <small>01 / System architecture</small>
      <h2 id="architecture-heading">Trace a <em>message.</em></h2>
      <p>Choose a sample profile and follow the data through five stages. This simulation runs locally using example results.</p>
      <div className={s.profiles} role="group" aria-label="Sample profile">
        {["Farmer","Student","Senior citizen"].map((label,i)=><button key={label} aria-pressed={index===i} onClick={()=>select(i)}>{label}</button>)}
      </div>
      <div className={s.path} role="group" aria-label="Architecture stage">
        {stages.map(([Symbol,name,stack],i)=><button key={name} aria-label={name} aria-pressed={step===i} onClick={()=>go(i)}>
          <Symbol size={29} weight="duotone" aria-hidden/><strong>{name}</strong><span>{stack}</span>
        </button>)}
      </div>
      <div className={s.panel}>
        <div><small><Icon size={20}/> 0{step+1} / {tech}</small><h3>{title}</h3><p>{description}</p>
          <button onClick={()=>go((step+1)%stages.length)}>{step===4?"Start again":"Next stage"} <ArrowRight/></button>
        </div>
        <div className={s.output} key={sample.id+step}>
          {step===0 && <><small>Incoming message</small><blockquote>{sample.samplePrompt}</blockquote></>}
          {step===1 && <><small>Extracted values</small><blockquote>{index===0?"“UP” → Uttar Pradesh":index===1?"“1.8 Lakh” → ₹1,80,000":"“68 saal” → 68 years"}</blockquote><p>{sample.samplePrompt}</p></>}
          {step===2 && <><small>Profile preview</small><pre>{JSON.stringify({age:d.age,state:d.state,...(index===2?{bpl:true}:{occupation:d.occupation,annual_income:sample.extractedSlots.annual_income})},null,2)}</pre></>}
          {step===3 && <><label htmlFor="minimum-age">Example minimum age · {age}</label>
            <input type="range" id="minimum-age" min="18" max="80" value={age} onChange={e=>setAge(+e.target.value)}/>
            <p>Profile age · {d.age}</p><strong role="status">{d.age>=age?"Passes":"Fails"} this age check</strong>
            <p>This isolated test leaves the sample shortlist unchanged.</p></>}
          {step===4 && <><small>Example schemes</small>{sample.matchedSchemes.map(m=><details key={m.name}><summary>{m.name}</summary><p>Sample documents · {m.documentsRequired.join(", ")}</p></details>)}</>}
        </div>
      </div>
      <span role="status" className="sr-only">{sample.title}, stage {step+1}, {title}</span>
    </div>
  </section>;
}
