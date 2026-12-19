import { useState } from 'react'
import Card from './Card'

interface AccordionProps { items: {q:string;a:string}[] }
export default function Accordion({items}:AccordionProps) {
 const [active,setActive]=useState<number|null>(null)
 return <div className="closing-reveal flex flex-col gap-4" style={{transitionDelay:'100ms'}}>
     {items.map(({q,a},i)=><Card key={q} className={'faq-item overflow-hidden rounded-lg transition-colors '+(active===i?'bg-[#FFFFFF]/15':'bg-[#FFFFFF]/7 hover:bg-[#FFFFFF]/12')}>
      <h3><button type="button" id={'faq-trigger-'+i} aria-expanded={active===i} aria-controls={'faq-answer-'+i} onClick={()=>setActive(active===i?null:i)} className="flex min-h-[65px] w-full items-center justify-between gap-6 px-5 py-5 text-left text-base font-medium leading-snug sm:px-6">
       <span>{q}</span><span aria-hidden="true" className={'faq-indicator relative grid size-5 shrink-0 place-items-center text-[#F5F1EB]/80 '+(active===i?'faq-expanded':'')}><span/></span>
      </button></h3>
      <div id={'faq-answer-'+i} role="region" aria-labelledby={'faq-trigger-'+i} aria-hidden={active!==i} className={'faq-answer '+(active===i?'faq-answer-open':'')}><div className="overflow-hidden"><p className="max-w-[680px] px-5 pb-6 text-base leading-[1.55] text-[#F5F1EB]/80 sm:px-6">{a}</p></div></div>
     </Card>)}
    </div>
}
