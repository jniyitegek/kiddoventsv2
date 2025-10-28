import { Inter, Fredoka } from 'next/font/google'
import { AppProvider } from '@/lib/context/AppContext'
import './globals.css'
import '../firebaseConfig.js';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
})

const fredoka = Fredoka({
  subsets: ['latin'],
  weight: ['400', '700'],
  variable: '--font-fredoka',
})

export const metadata = {
  title: 'Kiddovents - Fun Events for Kids!',
  description:
    'Creating magical moments and unforgettable experiences for kids and families',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={`${inter.variable} ${fredoka.variable}`}>
        <AppProvider>{children}</AppProvider>
      </body>
    </html>
  )
}
