import type { ComponentPropsWithRef } from 'react'
export interface CardProps extends ComponentPropsWithRef<'article'> {}
export default function Card(props: CardProps) {
 return <article {...props}/>
}
