import type { AppConfig } from "@/lib/config/schema"
import { SSC } from "@/lib/config/defaults/ssc"

/**
 * The starting content, used until an admin saves changes (and as the
 * fallback when no storage is configured): the SSC's Mental Health Awareness
 * Month blast, as it was before the admin existed.
 */
export const DEFAULT_CONFIG: AppConfig = {
  site: {
    name: "DP Blast Generator",
    tagline:
      "Put your photo inside a stylish frame and download your new display picture.",
    campus: "Batangas State University – TNEU Balayan Campus",
    event: "Mental Health Awareness Month",
    logo: null,
    footer: "AllianCICS - Balayan Innovation Hub",
  },
  departments: [SSC],
  frames: [
    {
      id: "ssc",
      name: "Mental Health Awareness",
      src: "/SSC-Frame.png",
      area: {
        x: 0.23056,
        y: 0.23148,
        w: 0.53333,
        h: 0.53056,
      },
    },
  ],
}
