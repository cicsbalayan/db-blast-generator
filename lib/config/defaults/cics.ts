import type { Department } from "@/lib/config/schema"
import { CICS_PROGRAMS } from "@/lib/config/defaults/programs"

export const CICS: Department = {
  id: "cics",
  label: "CICS",
  name: "College of Informatics and Computing Sciences",
  title: "Git Started Together",
  description:
    "The College of Informatics and Computing Sciences invites you into the tech community — commit to a brand-new display picture.",
  colors: ["#00c0f5", "#193cb8", "#7f67ff"],
  logo: null,
  frameIds: ["cics", "cics2"],
  campus: "Batangas State University - TNEU Balayan Campus",
  event: "ElevatED 3.0: Freshmen Orientation & Old Student Reorientation 2026",
  programs: CICS_PROGRAMS,
  caption: {
    title: "Git Started Together",
    body: "Hello, I am {name}, a {year} {program} student at the {department}. Excited to keep building, keep learning, and keep shipping — here's to another year of turning ideas into reality. Let's make it a great one!",
    hashtags: ["#CICS", "#BSUBalayan", "#CodeLife", "#TechProud"],
  },
  yearly: {
    "1": {
      title: "Git Started: Initializing Future Innovators",
      body: "Hello, I am [Full Name], a 1st Year {program} student of the {department} at {campus}.\n\nPart of {event} - This is where my journey as a future innovator begins. I am here to be nurtured, learn the fundamentals of technology, and develop the skills to design, build, and manage digital solutions. Excited to grow with my fellow technologists, embrace every lesson, and take my first confident steps toward shaping the future.",
      hashtags: [
        "#GitStarted",
        "#cicsbalayan",
        "#BatStateUTNEUBalayan",
        "#BSIT",
        "#ElevatED3.0",
        "#FutureInnovators",
      ],
    },
    "2": {
      title: "Git Started: Building Foundation",
      body: "Hello, I am [Full Name], a 2nd Year {program} student of the {department} at {campus}.\n\nPart of {event} - Now that I have settled into our community, I am building on what I have learned, turning fundamentals into practical skills, and ideas into meaningful purpose. This year is about leveling up, refining my ability to design, build, and manage digital solutions. Ready to take on more projects, embrace new challenges, and grow not just as a student, but as a future innovator and technologist.",
      hashtags: [
        "#GitStarted",
        "#cicsbalayan",
        "#BatStateUTNEUBalayan",
        "#BSIT",
        "#ElevatED3.0",
        "#FutureInnovators",
        "#BuildingTheFuture",
      ],
    },
    "3": {
      title: "Git Started: Innovating With Purpose",
      body: "Hello, I am [Full Name], a 3rd Year {program} student of the {department} at {campus}.\n\nPart of {event} -\nFrom learning the fundamentals to creating solutions that matter. This year is about deepening my craft and serving the community through technology. I am proud to be part of this journey, turning knowledge into action and ideas into impact. Committed to building tech that serves and makes a difference!",
      hashtags: [
        "#GitStarted",
        "#cicsbalayan",
        "#BatStateUTNEUBalayan",
        "#BSIT",
        "#ElevatED3.0",
        "#FutureInnovators",
        "#BuildingTheFuture",
      ],
    },
    "4": {
      title: "Git Started: Launching Into Impact",
      body: "Hello, I am [Full Name], a 4th Year {program} student of the {department} at {campus}.\n\nPart of {event} -\nThis program has welcomed me, guided me, and equipped me to turn potential into reality. Now standing at the edge of the industry, ready to apply everything I’ve learned and keep creating, keep innovating, and keep moving forward. Ready to deliver sustainable digital services and shape the future I was initialized to build, and serve our community and beyond.",
      hashtags: [
        "#GitStarted",
        "#cicsbalayan",
        "#BatStateUTNEUBalayan",
        "#BSIT",
        "#ElevatED3.0",
        "#FutureReady",
      ],
    },
  },
  tagProgram: true,
}
