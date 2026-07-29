import { useState } from 'react'
import './App.css'

export default function App() {
  return (
    <div className="min-h-screen bg-zinc-950 flex flex-col items-center justify-center p-4">
      <div className="bg-zinc-900 p-8 rounded-xl border border-zinc-700 text-center max-w-md w-full">
        <h1 className="text-3xl font-bold text-cyan-400 mb-4">
          Hello World
        </h1>
      </div>
    </div>
  );
}