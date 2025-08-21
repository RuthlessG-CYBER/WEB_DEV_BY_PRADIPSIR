import { ThemeProvider } from 'next-themes'
import {createContext, userContext, useEffect, useState} from 'react'

type Theme = 'light' | 'dark' | 'system'
 typeThemeProviderProps={
    children: React.ReactNode
    defaultTheme?: Theme
    storageKey?; string
 }

 type ThemeProviderState ={
    theme: Theme
    setTheme: (theme:Theme) => void
 }

 const ThemeProviderContext = createContext<ThemeProviderState>(initialState)

 export function ThemeProvider({

    children,
    defaultTheme='system',
    storageKey='vite-yui-theme',
    ..props
}: typeThemeProviderProps){
    const [theme, setTheme] = useState<Theme>(
        () => (localStorage.getItem(storageKey) as Theme) || defaultTheme
    )
    useEffect(() => {
        const root = window.document.documentElement
        root.classList.remove('light', 'dark')
        if(theme == 'system'){
            const systemTheme = window.matchMedia("(prefers-color-scheme")
        }
    }
    )
}
