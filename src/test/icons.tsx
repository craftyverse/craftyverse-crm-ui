import { IconNames, type IconName } from '@/IconName'
import { IconContext, type IconMap } from '@/providers/Icon/IconContext'
import type { PropsWithChildren } from 'react'

const stubSymbol = (name: IconName) =>
  `<symbol id="${name}" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10" /></symbol>`

export const testIcons = Object.fromEntries(IconNames.map((name) => [name, stubSymbol(name)])) as IconMap

export const TestIconProvider = ({ children }: PropsWithChildren) => (
  <IconContext value={{ icons: testIcons, isLoaded: true }}>{children}</IconContext>
)
