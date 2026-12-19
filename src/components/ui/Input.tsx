import type { ComponentPropsWithRef } from 'react'
export interface InputProps extends ComponentPropsWithRef<'input'> {}
export default function Input(props: InputProps) {
 return <input {...props}/>
}
