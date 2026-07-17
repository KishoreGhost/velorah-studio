import type { ButtonHTMLAttributes } from 'react'
import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from '../../lib/utils'

const buttonVariants = cva(
  'inline-flex items-center justify-center whitespace-nowrap rounded-full text-sm font-medium text-foreground transition duration-300 ease-out hover:scale-[1.03] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/80 disabled:pointer-events-none disabled:opacity-50',
  { variants: { size: { nav: 'px-6 py-2.5', hero: 'px-14 py-5 text-base' } }, defaultVariants: { size: 'nav' } },
)

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement>, VariantProps<typeof buttonVariants> {}

export function Button({ className, size, type = 'button', ...props }: ButtonProps) {
  return <button type={type} className={cn(buttonVariants({ size }), className)} {...props} />
}
