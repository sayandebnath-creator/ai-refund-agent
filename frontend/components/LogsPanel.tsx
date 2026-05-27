export default function LogsPanel({ logs }: any) {
  return (
    <div className="h-screen bg-[#020617] text-white flex flex-col">
      {/* HEADER */}
      <div className="border-b border-white/10 bg-[#0F172A]/80 backdrop-blur-xl px-6 py-5">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-bold tracking-tight">
              Agent Reasoning Logs
            </h2>

            <p className="text-sm text-gray-400 mt-1">
              Internal workflow execution and policy validation
            </p>
          </div>

          <div className="px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 text-sm">
            Live Trace
          </div>
        </div>
      </div>

      {/* LOG CONTENT */}
      <div className="flex-1 overflow-y-auto px-6 py-6 space-y-5">
        {logs.length === 0 && (
          <div className="rounded-2xl border border-dashed border-white/10 bg-white/5 p-8 text-center">
            <div className="text-lg font-medium text-gray-300">
              No Logs Available
            </div>

            <p className="text-sm text-gray-500 mt-2">
              Submit a refund request to inspect the agent workflow.
            </p>
          </div>
        )}

        {logs.map((log: any, idx: number) => (
          <div
            key={idx}
            className="relative overflow-hidden rounded-2xl border border-white/10 bg-[#111827] shadow-xl"
          >
            {/* LEFT ACCENT */}
            <div className="absolute left-0 top-0 bottom-0 w-1 bg-gradient-to-b from-cyan-400 to-blue-600" />

            <div className="p-5 pl-7">
              {/* TOP */}
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-xs uppercase tracking-widest text-cyan-400">
                    Step {idx + 1}
                  </div>

                  <h3 className="text-lg font-semibold mt-1 capitalize">
                    {log.step.replaceAll('_', ' ')}
                  </h3>
                </div>

                <div className="px-3 py-1 rounded-full bg-white/5 border border-white/10 text-xs text-gray-400">
                  Executed
                </div>
              </div>

              {/* RESULT */}
              <div className="mt-4 rounded-xl bg-black/20 border border-white/5 p-4">
                <div className="text-sm leading-7 text-gray-300 whitespace-pre-wrap">
                  <div
                    className={`text-sm leading-7 whitespace-pre-wrap ${
                      log.result.includes('APPROVED')
                        ? 'text-green-400'
                        : log.result.includes('DENIED')
                        ? 'text-red-400'
                        : log.result.includes('ESCALATE')
                        ? 'text-yellow-400'
                        : 'text-gray-300'
                    }`}
                  >
                    {log.result}
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}

        {/* FOOTER */}
        {logs.length > 0 && (
          <div className="text-center text-xs text-gray-500 pt-2">
            End of execution trace
          </div>
        )}
      </div>
    </div>
  )
}