import type { Department } from "@/lib/config/schema"
import { SSC_PROGRAMS } from "@/lib/config/defaults/programs"

export const SSC: Department = {
  id: "ssc",
  visible: true,
  label: "SSC",
  name: "Supreme Student Council",
  title: "Mental Health Awareness Month",
  description:
    "The Supreme Student Council, in partnership with the Office of Guidance and Counseling, stands with you for Mental Health Awareness Month.",
  colors: ["#193cb8", "#7f67ff", "#00c0f5"],
  logo: null,
  frameIds: ["ssc"],
  campus: "",
  event: "",
  programs: SSC_PROGRAMS,
  yearLevels: ["1", "2", "3", "4"],
  ask: { name: true, year: true, program: true },
  caption: {
    title: "Mental Health Awareness Month",
    body: "🌸 𝗘𝗩𝗘𝗥𝗬 𝗠𝗜𝗡𝗗 𝗛𝗔𝗦 𝗜𝗧𝗦 𝗢𝗪𝗡 𝗠𝗔𝗚𝗜𝗖! ✨\n\nJust like the Madrigals, we all have our own stories and struggles. This Mental Health Awareness Month, remember that you don’t need a special gift to be special, and you don’t have to be strong all the time to be enough. 💚\n\nLet’s break the stigma, spread kindness, and remind everyone that *you are more than your struggles—you are enough, just as you are.* 🦋🌿",
    hashtags: [
      "#MentalHealthAwarenessMonth",
      "#MentalHealthMatters",
      "#YouAreEnough",
      "#SSCBalayan",
      "#BatStateUBalayan",
    ],
  },
  yearly: {},
  tagProgram: true,
}
