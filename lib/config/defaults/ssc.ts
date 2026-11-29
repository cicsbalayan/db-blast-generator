import type { Department } from "@/lib/config/schema"
import { ALL_PROGRAMS } from "@/lib/config/defaults/programs"

export const SSC: Department = {
  id: "ssc",
  label: "SSC",
  name: "Supreme Student Council",
  title: "Its time to be ElevatEd",
  description:
    "The Supreme Student Council welcomes you to a new academic year — shine on your socials with the official SSC display picture.",
  colors: ["#f6d653", "#eb9c00", "#cd6600"],
  logo: null,
  frameIds: ["ssc"],
  campus: "",
  event: "ElevatEd 3.0: Freshmen Orientation & Old Student Reorientation",
  programs: ALL_PROGRAMS,
  caption: {
    title: "Its time to be ElevatEd",
    body: "Hello, I am {name}, a {year} {program} student at {campus}.\n\nTo be elevated is to rise beyond the ordinary—to learn, grow, discover, and transform. Through {event}, we are invited to broaden our perspectives, strengthen our aspirations, deepen our knowledge, and find purpose as we begin a new chapter of our academic journey. \n\nMay this encourage us to embrace growth, pursue excellence, and elevate our potential, carrying the values and experiences as we move forward with purpose.\n\n𝗚𝗲𝘁 𝗶𝗻𝗳𝗼𝗿𝗺𝗲𝗱. 𝗚𝗲𝘁 𝗰𝗼𝗻𝗻𝗲𝗰𝘁𝗲𝗱. 𝗚𝗲𝘁 𝗘𝗟𝗘𝗩𝗔𝗧𝗘𝗗.",
    hashtags: ["#Elevated3.0", "#SSCBalayan", "#BatStateUBalayan"],
  },
  yearly: {},
  tagProgram: true,
}
