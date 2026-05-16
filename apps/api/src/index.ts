import Fastify from "fastify"
import Redis from "ioredis"

const app = Fastify()

const redis = new Redis()

app.post("/v1/traces", async (req) => {

  await redis.xadd(
    "traces",
    "*",
    "data",
    JSON.stringify(req.body)
  )

  return {
    success: true
  }
})

app.get("/health", async () => {
  return {
    status: "ok"
  }
})

app.listen({
  port: 2026
})