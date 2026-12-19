import { useEffect, useRef, type ReactNode } from 'react'

export default function ClosingSections({motion,children}: {motion:boolean;children:ReactNode}) {
 const revealRoot=useRef<HTMLDivElement>(null)
 useEffect(()=>{
  const root=revealRoot.current
  if(!root||!motion||!('IntersectionObserver' in window))return
  const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{
   if(entry.isIntersecting){entry.target.classList.add('closing-visible');observer.unobserve(entry.target)}
  }),{threshold:.08})
  root.querySelectorAll('.closing-reveal').forEach(el=>observer.observe(el))
  return ()=>observer.disconnect()
 },[motion])
 return <div ref={revealRoot} data-motion={motion}>{children}</div>
}
