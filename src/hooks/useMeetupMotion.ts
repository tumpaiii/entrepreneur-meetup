import { useEffect, useRef, useState } from 'react'

export default function useMeetupMotion() {
 const section=useRef<HTMLElement>(null)
 const video=useRef<HTMLVideoElement>(null)
 const why=useRef<HTMLElement>(null)
 const wave=useRef<HTMLDivElement>(null)
 const scene=useRef<HTMLDivElement>(null)
 const benefitCards=useRef<(HTMLElement|null)[]>([])
 const experienceCards=useRef<(HTMLElement|null)[]>([])
 const audienceSection=useRef<HTMLElement>(null)
 const audienceVideo=useRef<HTMLVideoElement>(null)
 const [activeBenefit,setActiveBenefit]=useState(0)
 const [motion,setMotion]=useState(true)
 useEffect(()=>{
  const media=window.matchMedia('(prefers-reduced-motion: reduce)')
  const sync=()=>setMotion(!media.matches)
  sync()
  media.addEventListener('change',sync)
  return()=>media.removeEventListener('change',sync)
 },[])
 useEffect(()=>{
  let raf=0
  const media=window.matchMedia('(prefers-reduced-motion: reduce)')
  const update=()=>{
   if(!section.current)return
   const max=section.current.offsetHeight-window.innerHeight
   const p=Math.min(1,Math.max(0,-section.current.getBoundingClientRect().top/Math.max(1,max)))
   section.current.style.setProperty('--p',String(p))
   section.current.style.setProperty('--cover',String(Math.max(0,Math.min(1,(p-.20)/.18))))
   section.current.style.setProperty('--wash',String(Math.max(0,Math.min(1,(p-.36)/.19))))
   section.current.style.setProperty('--idea',String(Math.max(0,Math.min(1,(p-.38)/.62))))
   section.current.style.setProperty('--idea-in',String(Math.max(0,Math.min(1,(p-.34)/.10))))
   // Stagger the three impacts across the full video reveal, then settle.
   const beats=[.47,.60,.73]
   beats.forEach((start,i)=>{
    const t=motion&&!media.matches?Math.max(0,Math.min(1,(p-start)/.19)):1
    const eased=1+2.15*Math.pow(t-1,3)+1.15*Math.pow(t-1,2)
    section.current!.style.setProperty('--impact-'+i,String(eased))
    section.current!.style.setProperty('--visible-'+i,String(Math.min(1,t*3.5)))
   })
   if(why.current){
    const y=why.current.getBoundingClientRect().top
    const flow=motion&&!media.matches?Math.max(0,Math.min(1,(window.innerHeight-y)/(window.innerHeight*.86))):0
    let crest=100
    const points=Array.from({length:81},(_,i)=>{
     const x=i/80
     const h=48+27*Math.sin(x*Math.PI*2+.55)+12*Math.sin(x*Math.PI*4-1.4)+flow*11*Math.sin(x*Math.PI*2-1.1)
     crest=Math.min(crest,h)
     return (x*100).toFixed(2)+'% '+h.toFixed(2)+'%'
    })
    why.current.style.setProperty('--curve','polygon('+points.join(',')+',100% 100%,0% 100%)')
    if(scene.current && wave.current){
     const frame=scene.current.getBoundingClientRect()
     const boundary=y-wave.current.offsetHeight*(1-crest/100)-18
     const top=Math.max(0,-frame.top)
     const bottom=Math.min(frame.height,window.innerHeight-frame.top,boundary-frame.top)
     const available=Math.max(0,bottom-top)
     section.current.style.setProperty('--safe-top',top+'px')
     section.current.style.setProperty('--safe-height',available+'px')
     section.current.style.setProperty('--safe-opacity',String(Math.max(0,Math.min(1,(available-200)/120))))
    }
    let closest=0
    let distance=Infinity
    benefitCards.current.forEach((card,index)=>{
      if(!card)return
      const rect=card.getBoundingClientRect()
      const d=Math.abs(rect.top+rect.height/2-window.innerHeight*.39)
      if(d<distance){distance=d;closest=index}
    })
    setActiveBenefit(prev=>prev===closest?prev:closest)
   }
   experienceCards.current.forEach((card,index)=>{
    if(!card)return
    const vh=window.innerHeight
    const top=card.getBoundingClientRect().top
    const next=experienceCards.current[index+1]?.getBoundingClientRect().top
    const animated=motion&&!media.matches
    const clamp=(v:number)=>Math.max(0,Math.min(1,v))
    const entry=animated?clamp((vh*.94-top)/(vh*.94)):1
    const exit=animated&&window.innerWidth>=768&&next!==undefined?clamp((vh-next)/vh):0
    const ease=(v:number)=>1-Math.pow(1-clamp(v),2)
    card.style.setProperty('--scene-entry',String(entry))
    card.style.setProperty('--scene-exit',String(exit))
    card.style.setProperty('--scene-line-a',String(ease((entry-.08)/.68)))
    card.style.setProperty('--scene-line-b',String(ease((entry-.22)/.68)))
    card.style.setProperty('--scene-photo',String(ease((entry-.12)/.88)))
    card.style.setProperty('--scene-copy',String(ease((entry-.38)/.60)))
   })
   if(audienceSection.current){
    const el=audienceSection.current
    const rect=el.getBoundingClientRect()
    const enabled=motion&&!media.matches&&window.innerWidth>=1024&&window.innerHeight>=650
    const progress=enabled?Math.max(0,Math.min(1,-rect.top/Math.max(1,rect.height-window.innerHeight))):1
    const clamp=(v:number)=>Math.max(0,Math.min(1,v))
    const ease=(v:number)=>{const t=clamp(v);return t*t*(3-2*t)}
    el.style.setProperty('--audience-header',String(enabled?1-ease((progress-.17)/.22):1))
    ;[.58,.38,.18].forEach((start,index)=>{
     el.style.setProperty('--audience-card-'+index,String(enabled?ease((progress-start)/.22):1))
    })
    el.style.setProperty('--audience-cta',String(enabled?ease((progress-.80)/.19):1))
    if(audienceVideo.current){
     if(motion&&!media.matches&&rect.top<window.innerHeight&&rect.bottom>0&&document.visibilityState==='visible'){
      if(audienceVideo.current.paused)void audienceVideo.current.play().catch(()=>{})
     }else if(!audienceVideo.current.paused)audienceVideo.current.pause()
    }
   }
   if(video.current){
    if(p>.27 && section.current.getBoundingClientRect().bottom>0 && motion && !media.matches && document.visibilityState==='visible'){
      if(video.current.paused)void video.current.play().catch(()=>{})
    }else if(!video.current.paused)video.current.pause()
   }
  }
  const onScroll=()=>{cancelAnimationFrame(raf);raf=requestAnimationFrame(update)}
  window.addEventListener('scroll',onScroll,{passive:true});window.addEventListener('resize',onScroll);document.addEventListener('visibilitychange',onScroll);update()
  return()=>{cancelAnimationFrame(raf);window.removeEventListener('scroll',onScroll);window.removeEventListener('resize',onScroll);document.removeEventListener('visibilitychange',onScroll)}
 },[motion])
 useEffect(()=>{
   const target=why.current
   if(!target)return
   const observer=new IntersectionObserver(entries=>{
     entries.forEach(entry=>{
       if(entry.isIntersecting){entry.target.classList.add('benefit-visible');observer.unobserve(entry.target)}
     })
   },{threshold:.12})
   target.querySelectorAll('.benefit-reveal').forEach(el=>observer.observe(el))
   return()=>observer.disconnect()
 },[])
 useEffect(()=>{
  if(['#what-to-expect','#who-should-attend'].includes(window.location.hash)){
   const frame=requestAnimationFrame(()=>document.getElementById(window.location.hash.slice(1))?.scrollIntoView({behavior:'instant'}))
   return()=>cancelAnimationFrame(frame)
  }
 },[])
 return {section,video,why,wave,scene,benefitCards,experienceCards,audienceSection,audienceVideo,activeBenefit,motion}
}
