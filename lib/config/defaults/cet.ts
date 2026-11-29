import type { Department } from "@/lib/config/schema"
import { CET_PROGRAMS } from "@/lib/config/defaults/programs"

export const CET: Department = {
  id: "cet",
  label: "CET",
  name: "College of Engineering and Technology",
  title: "⚙️ ELEVATION 3.0 ⚙️",
  description:
    "The College of Engineering and Technology is proud to welcome its new students — claim your spot with the CET display picture.",
  colors: ["#cd86fe", "#9b52ea", "#6527d7"],
  logo: null,
  frameIds: ["cet"],
  campus: "",
  event: "",
  programs: CET_PROGRAMS,
  caption: {
    title: "⚙️ ELEVATION 3.0 ⚙️",
    body: 'Every new beginning is another chance to rise, innovate, and lead. With great pride, we usher in another academic year as members of the College of Engineering Technology of Batangas State University The National Engineering University, Balayan Campus, BatStateU, where dreams take shape and ideas lead to innovation. BatStateU\'s "Leading Innovations, Transforming Lives, Building the Nation" continues to inspire members of the university community to be at the vanguard of change and nation-building.\n\nI am {name}, a proud {year} student taking up {program}.\n\nTogether let us make this another year of overcoming challenges, celebrating victories, and soaring to new heights. This is more than a new chapter, this is our Elevation 3.0.\n\nRise with purpose. Engineer the future. Elevate beyond limits.💜🤍',
    hashtags: [
      "#CET",
      "#BSUBalayan",
      "#EngineeringLife",
      "#EngineersOfTomorrow",
    ],
  },
  yearly: {},
  tagProgram: true,
}
