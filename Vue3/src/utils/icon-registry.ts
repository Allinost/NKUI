const iconRegistry = new Map<string, string>()

export function addIcon(name: string, svg: string) {
  iconRegistry.set(name, svg)
}

export function getIcon(name: string): string | undefined {
  return iconRegistry.get(name)
}

export function hasIcon(name: string): boolean {
  return iconRegistry.has(name)
}

export function listIcons(): string[] {
  return Array.from(iconRegistry.keys()).sort()
}

export function removeIcon(name: string): boolean {
  return iconRegistry.delete(name)
}
