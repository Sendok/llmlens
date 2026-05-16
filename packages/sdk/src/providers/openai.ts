import OpenAI from "openai"
import { createSpan } from "../tracing"

export function patchOpenAI() {

  const original =
    OpenAI.prototype.chat.completions.create

  OpenAI.prototype.chat.completions.create =
    async function (...args: any[]) {

      const span = createSpan({
        type: "llm",
        provider: "openai",
        input: args[0]
      })

      try {

        const result =
          await original.apply(this, args)

        span.finish({
          output: result,
          usage: result.usage
        })

        return result

      } catch (err) {

        span.error(err)

        throw err
      }
    }
}