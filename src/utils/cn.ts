import { type ClassValue, clsx } from 'clsx'
import { twMerge } from 'tailwind-merge'

/** Joins class names and lets the last conflicting Tailwind class win. */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}
