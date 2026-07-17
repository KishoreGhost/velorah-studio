/// <reference types="vite/client" />

declare module '*.css'

interface String {
  replaceAll(searchValue: string | RegExp, replaceValue: string): string
}
