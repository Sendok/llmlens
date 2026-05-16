import OpenAI from "openai"
import { observe } from "llmlens"

observe({
  project: "opencode"
})

const client = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY
})

const res =
  await client.chat.completions.create({
    model: "gpt-4.1-mini",
    messages: [
      {
        role: "user",
        content: "hello"
      }
    ]
  })

console.log(res)