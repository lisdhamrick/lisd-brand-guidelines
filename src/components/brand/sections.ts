const sections = [
  { id: "intro", label: "Introduction" },
  { id: "story", label: "Our Story" },
  { id: "color", label: "Color" },
  { id: "logo", label: "District Logos" },
  { id: "typography", label: "Typography" },
  { id: "photography", label: "Photography" },
  { id: "checklist", label: "Checklist & Resources" },
] as const

export const sectionNumber = (index: number) => String(index + 1).padStart(2, "0")

export const SECTIONS = sections.map((section, index) => ({ ...section, number: sectionNumber(index) }))
