import type { RefObject } from 'react'
import Button from './Button'

export default function Modal({dialog}: {dialog:RefObject<HTMLDialogElement|null>}) {
 return <dialog ref={dialog} className="m-auto w-[calc(100%-2rem)] max-w-[460px] rounded-[20px] bg-[#F5F1EB] p-8 text-[#292420] backdrop:bg-[#292420]/70" onClick={e=>{if(e.target===dialog.current)dialog.current.close()}}>
   <form method="dialog"><button aria-label="Close" className="absolute right-5 top-4 text-2xl"><span aria-hidden="true">×</span></button></form>
   <h2 className="font-display text-4xl font-medium leading-tight">Join the Meetup</h2>
   <p className="mt-4 text-[17px] leading-relaxed">Registration will be available once the event details are confirmed.</p>
   <form method="dialog"><Button className="meetup-button mt-6">Back to the experience</Button></form>
  </dialog>
}
