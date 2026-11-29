import { useMDXComponents as getDocsMDXComponents } from 'nextra-theme-docs'
import { MediaSlot } from './app/components/MediaSlot'

const docsComponents = getDocsMDXComponents()

export function useMDXComponents(components) {
  return {
    ...docsComponents,
    MediaSlot,
    ...components,
  }
}
