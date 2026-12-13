import { Archivo, Inter, JetBrains_Mono } from 'next/font/google'

export const archivo = Archivo({
  subsets: ['latin'],
  weight: '700',
  variable: '--font-archivo',
  display: 'swap',
})

export const inter = Inter({
  subsets: ['latin'],
  weight: ['400','500'],
  variable: '--font-inter'
})

export const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['400'],
  variable: '--font-jetbrains-mono'
})
