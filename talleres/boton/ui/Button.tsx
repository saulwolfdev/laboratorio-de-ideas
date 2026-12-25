import type { ComponentPropsWithoutRef, ReactElement } from 'react'
import { cva, type VariantProps } from 'class-variance-authority'
import './tokens.generated.css'
import './button.css'

const button = cva('kit-btn', {
  variants: {
    tone: { primary: 'primary', secondary: 'secondary', cancel: 'cancel' },
    size: { sm: 'sm', md: 'md', lg: 'lg', xl: 'xl' },
    full: { true: 'full' },
    flush: { true: 'flush' },
  },
  defaultVariants: { tone: 'primary', size: 'md' },
})

type Content =
  | { children: string; icon?: ReactElement; side?: 'left' | 'right' }
  | { children?: never; icon: ReactElement; 'aria-label': string; side?: never }

export type ButtonProps = Omit<ComponentPropsWithoutRef<'button'>, 'children'> &
  VariantProps<typeof button> & Content

export function Button({
  tone, size, full, flush, icon, side = 'left', children, className, ...props
}: ButtonProps) {
  const glyph = icon && <span aria-hidden="true">{icon}</span>
  return (
    <button type="button" {...props}
      className={button({ tone, size, full, flush, className })}>
      {side === 'left' && glyph}
      {children}
      {side === 'right' && glyph}
    </button>
  )
}
