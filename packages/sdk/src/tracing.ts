import { randomUUID } from "crypto"
import { sendTrace } from "./transport"

export function createSpan(data: any) {

  const span = {
    id: randomUUID(),
    start: Date.now(),
    ...data
  }

  return {

    finish(meta: any) {

      const payload = {
        ...span,
        end: Date.now(),
        meta
      }

      sendTrace(payload)
    },

    error(err: any) {

      sendTrace({
        ...span,
        error: String(err)
      })
    }
  }
}