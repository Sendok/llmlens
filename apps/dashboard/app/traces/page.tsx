async function getTraces() {

  const res =
    await fetch("http://localhost:2026/traces")

  return res.json()
}

export default async function TracesPage() {

  const traces = await getTraces()

  return (

    <div className="p-8">

      {traces.map((trace: any) => (

        <div
          key={trace.id}
          className="border p-4 rounded-xl"
        >
          {trace.type}
        </div>

      ))}

    </div>
  )
}