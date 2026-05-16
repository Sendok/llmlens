import { patchOpenAI } from "./providers/openai"

export function observe(config: any) {

  globalThis.LLMLENS_CONFIG = config

  patchOpenAI()

  console.log("LLMLens active")
}