import { cn } from '@/shared/lib/utils'
import { Spinner } from './Spinner'
import type { IconDefinition } from '@fortawesome/fontawesome-svg-core'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'ghost' | 'danger'
  size?: 'sm' | 'md' | 'lg'
  isLoading?: boolean
  leftIcon?: IconDefinition
  rightIcon?: IconDefinition
}

const variantClass = {
  primary: 'bg-brand-600 text-white hover:bg-brand-700 border-brand-600 hover:border-brand-700',
  secondary: 'bg-white text-slate-700 hover:bg-slate-50 border-slate-300',
  ghost: 'bg-transparent text-slate-600 hover:bg-slate-100 border-transparent',
  danger: 'bg-red-600 text-white hover:bg-red-700 border-red-600 hover:border-red-700',
}

const sizeClass = {
  sm: 'text-xs px-3 py-1.5 gap-1.5',
  md: 'text-sm px-4 py-2 gap-2',
  lg: 'text-base px-5 py-2.5 gap-2',
}

export function Button({
  variant = 'primary',
  size = 'md',
  isLoading = false,
  leftIcon,
  rightIcon,
  children,
  className,
  disabled,
  ...props
}: ButtonProps) {
  return (
    <button
      disabled={disabled || isLoading}
      className={cn(
        'inline-flex items-center justify-center font-medium rounded-lg border transition-colors',
        'disabled:opacity-50 disabled:cursor-not-allowed',
        variantClass[variant],
        sizeClass[size],
        className
      )}
      {...props}
    >
      {isLoading ? (
        <Spinner size="sm" />
      ) : leftIcon ? (
        <FontAwesomeIcon icon={leftIcon} className="w-3.5 h-3.5" />
      ) : null}
      {children}
      {!isLoading && rightIcon && (
        <FontAwesomeIcon icon={rightIcon} className="w-3.5 h-3.5" />
      )}
    </button>
  )
}