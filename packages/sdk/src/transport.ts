export async function sendTrace(data: any) {

  await fetch("http://localhost:2026/v1/traces", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(data)
  })
}