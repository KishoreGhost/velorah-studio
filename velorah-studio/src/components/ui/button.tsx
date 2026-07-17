import type { ButtonHTMLAttributes } from 'react'
import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from '../../lib/utils'

const variants = cva('relative inline-flex items-center justify-center overflow-hidden rounded-full font-medium transition duration-300 hover:scale-[1.02] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/80 disabled:pointer-events-none', { variants: { size: { nav: 'px-6 py-2.5 text-sm', hero: 'px-10 py-4 text-base sm:px-14 sm:py-5' } }, defaultVariants: { size: 'nav' } })
interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement>, VariantProps<typeof variants> {}
export function Button({ className, size, type = 'button', ...props }: ButtonProps) { return <button type={type} className={cn(variants({ size }), className)} {...props} /> }
