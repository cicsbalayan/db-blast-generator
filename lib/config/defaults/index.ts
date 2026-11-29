import type { AppConfig } from "@/lib/config/schema"
import { CET } from "@/lib/config/defaults/cet"
import { CICS } from "@/lib/config/defaults/cics"
import { SSC } from "@/lib/config/defaults/ssc"

/**
 * The starting content, used until an admin saves changes (and as the
 * fallback when no storage is configured). Migrated from the original
 * hard-coded SSC, CICS and CET blasts with their captions unchanged.
 */
export const DEFAULT_CONFIG: AppConfig = {
  site: {
    name: "DP Blast Generator",
    tagline: "Frame your photo, grab your caption, and post it with your org.",
    campus: "Batangas State University – TNEU Balayan Campus",
    event: "ElevatED 3.0: Freshmen Orientation & Old Student Reorientation",
    logo: null,
    footer: "Made for the student organizations of BatStateU TNEU Balayan.",
  },
  departments: [SSC, CICS, CET],
  frames: [
    {
      id: "ssc",
      name: "SSC ElevatED",
      src: "/SSC-Frame.png",
      area: {
        x: 0.23056,
        y: 0.23148,
        w: 0.53333,
        h: 0.53056,
      },
    },
    {
      id: "cics",
      name: "CICS Git Ready",
      src: "/CICS-Frame.png",
      area: {
        x: 0.15694,
        y: 0.07685,
        w: 0.68333,
        h: 0.65556,
      },
    },
    {
      id: "cics2",
      name: "CICS Circuit",
      src: "/CICS-Frame-2.png",
      area: {
        x: 0.21759,
        y: 0.18796,
        w: 0.56111,
        h: 0.56111,
      },
    },
    {
      id: "cet",
      name: "CET Elevation",
      src: "/CET-Frame.png",
      area: {
        x: 0.23056,
        y: 0.23148,
        w: 0.53333,
        h: 0.53056,
      },
    },
  ],
}
