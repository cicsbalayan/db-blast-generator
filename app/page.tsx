import { GeneratorApp } from "@/components/generator/generator-app"
import { getPublicConfig } from "@/lib/config/repository"

export default async function Page() {
  const config = await getPublicConfig()
  return <GeneratorApp config={config} />
}
