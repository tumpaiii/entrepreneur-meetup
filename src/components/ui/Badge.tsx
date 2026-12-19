import type { ComponentPropsWithRef } from 'react'
export interface BadgeProps extends ComponentPropsWithRef<'span'> {}
// Available for future use; no badges are added to the existing page.
export default function Badge({className='',...props}: BadgeProps) {
 return <span className={['inline-flex items-center rounded-lg px-3 py-1 text-sm font-medium',className].filter(Boolean).join(' ')} {...props}/>
}
