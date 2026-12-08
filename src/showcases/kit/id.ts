/** Anchor id for a component's showcase section: "IconButton" becomes "iconbutton". */
export function showcaseId(name: string): string {
  return name.toLowerCase().replace(/[^a-z0-9]+/g, '-')
}
