import Redis from "ioredis"

const redis = new Redis()

async function run() {

  while(true) {

    const res = await redis.xread(
      "BLOCK",
      0,
      "STREAMS",
      "traces",
      "$"
    )

    console.log(res)
  }
}

run()