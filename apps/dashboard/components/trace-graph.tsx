"use client"

import ReactFlow from "reactflow"

export function TraceGraph() {

  return (

    <div className="h-[700px]">

      <ReactFlow
        nodes={[
          {
            id: "1",
            position: { x: 0, y: 0 },
            data: { label: "Prompt" }
          }
        ]}
        edges={[]}
      />

    </div>
  )
}