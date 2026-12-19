import type { ComponentPropsWithRef } from 'react'
export interface ButtonProps extends ComponentPropsWithRef<'button'> {}
export default function Button({className='meetup-button',...props}: ButtonProps) {
 return <button className={className} {...props}/>
}
