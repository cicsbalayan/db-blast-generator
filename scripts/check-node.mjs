// Tailwind CSS 4 loads ES-module-only packages with require(), which needs
// Node.js 20.19+ or 22.12+. Fail early with a clear message instead.
const [major, minor] = process.versions.node.split(".").map(Number)
const ok =
  major > 22 || (major === 22 && minor >= 12) || (major === 20 && minor >= 19)

if (!ok) {
  console.error(
    `\nThis project needs Node.js 22.12 or newer (you have ${process.versions.node}).\n` +
      `Run "nvm use" in this folder (it reads .nvmrc) and try again.\n`
  )
  process.exit(1)
}
