'use client'

import { useState } from 'react'
import ChatBox from '../components/ChatBox'
import LogsPanel from '../components/LogsPanel'

export default function Home() {
  const [logs, setLogs] = useState([])

  return (
    <main className="h-screen grid grid-cols-2">
      <div className="border-r border-gray-700">
        <ChatBox setLogs={setLogs} />
      </div>

      <div>
        <LogsPanel logs={logs} />
      </div>
    </main>
  )
}