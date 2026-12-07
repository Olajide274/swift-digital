export const VILLA_URL = 'https://www.villaengraciasuites.com.ng'
export const TOOL_URL = process.env.NEXT_PUBLIC_TOOL_URL ?? 'https://swiftdigital.vercel.app'
export const browserAddress = (url: string) => url.replace(/^https?:\/\//, '').replace(/^www\./, '')
