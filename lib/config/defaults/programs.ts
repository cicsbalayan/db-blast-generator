import type { Program } from "@/lib/config/schema"

const ALL_YEARS: Program["years"] = ["1", "2", "3", "4"]

export const CICS_PROGRAMS: Program[] = [
  {
    name: "BS in Information Technology",
    abbr: "BSIT",
    years: ["1", "2", "3", "4"],
  },
]

/** CET offers different programs to each year level. */
export const CET_PROGRAMS: Program[] = [
  {
    name: "Bachelor of Automotive Engineering Technology",
    abbr: "BAET",
    years: ["1", "2", "3", "4"],
  },
  {
    name: "Bachelor of Instrumentation and Control Engineering Technology",
    abbr: "BICET",
    years: ["1", "3", "4"],
  },
  {
    name: "Bachelor of Mechanical Engineering Technology",
    abbr: "BMET",
    years: ["1", "2", "3"],
  },
  {
    name: "Bachelor of Architectural Engineering Technology",
    abbr: "BARET",
    years: ["1"],
  },
  {
    name: "Bachelor of Construction Engineering Technology",
    abbr: "BCET",
    years: ["1"],
  },
  {
    name: "Bachelor of Civil Engineering Technology",
    abbr: "BCVET",
    years: ["2", "3"],
  },
  {
    name: "Bachelor of Electrical Engineering Technology",
    abbr: "BEET",
    years: ["2", "3", "4"],
  },
  {
    name: "Bachelor of Computer Engineering Technology",
    abbr: "BCPET",
    years: ["2", "3", "4"],
  },
  {
    name: "Bachelor of Drafting Engineering Technology",
    abbr: "BDET",
    years: ["3"],
  },
  {
    name: "Bachelor of Electronics Engineering Technology",
    abbr: "BECET",
    years: ["3"],
  },
]

/** The SSC serves everyone, so every program is open to every year. */
export const ALL_PROGRAMS: Program[] = [...CICS_PROGRAMS, ...CET_PROGRAMS].map(
  (p) => ({ ...p, years: ALL_YEARS })
)
