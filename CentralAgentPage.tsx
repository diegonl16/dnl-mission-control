import { agents } from "@/data/mockData";
import { useState } from "react";
import { BrainCircuit, Loader2, Send } from "lucide-react";
import { motion } from "framer-motion";

export default function CentralAgentPage() {
  const central = agents.find(a => a.id === "central")!;
  const [taskInput, setTaskInput] = useState("");
  const [logs] = useState([
    "$ Procesando: Coordinando búsqueda de leads...",
    "$ Identificando: 3 nuevas oportunidades",
    "$ Delegando: Hunter Agent → búsqueda Dallas",
    "$ _AWAITING_INPUT",
  ]);

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold tracking-tight">🤖 Agente Central</h1>

      {/* Sci-Fi Agent Module */}
      <motion.div
        initial={{ opacity: 0, scale: 0.98 }}
        animate={{ opacity: 1, scale: 1 }}
        className="glass-panel neon-border-green overflow-hidden"
      >
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-border">
          <div className="flex items-center gap-3">
            <span className="text-lg">🧠</span>
            <div>
              <h2 className="font-bold">Operations Unit [D]</h2>
              <p className="text-xs text-muted-foreground">{central.role}</p>
            </div>
          </div>
          <span className="flex items-center gap-2 text-sm text-neon-green">
            <span className="h-2.5 w-2.5 rounded-full bg-neon-green animate-pulse" />
            ACTIVE
          </span>
        </div>

        {/* Agent Visual */}
        <div className="p-8 flex justify-center">
          <div className="relative">
            <div className="w-32 h-32 rounded-full border-2 border-neon-green/30 flex items-center justify-center relative">
              <div className="w-24 h-24 rounded-full border border-neon-cyan/20 flex items-center justify-center">
                <BrainCircuit className="h-12 w-12 text-neon-green animate-pulse" />
              </div>
              <div className="absolute inset-0 rounded-full border border-neon-green/10 animate-spin" style={{ animationDuration: "8s" }}>
                <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 h-2 w-2 rounded-full bg-neon-cyan" />
              </div>
            </div>
          </div>
        </div>

        {/* Terminal Logs */}
        <div className="bg-background/80 p-4 font-mono text-sm space-y-1 border-t border-border">
          {logs.map((log, i) => (
            <p key={i} className={`${log.includes("AWAITING") ? "text-neon-yellow animate-pulse" : "text-neon-green"}`}>
              {log}
            </p>
          ))}
        </div>

        {/* Stats */}
        <div className="flex border-t border-border text-center text-xs">
          <div className="flex-1 p-3 border-r border-border">
            <p className="text-muted-foreground">Uptime</p>
            <p className="font-mono text-neon-cyan">{central.uptime}</p>
          </div>
          <div className="flex-1 p-3 border-r border-border">
            <p className="text-muted-foreground">Accuracy</p>
            <p className="font-mono text-neon-green">{central.accuracy}%</p>
          </div>
          <div className="flex-1 p-3 border-r border-border">
            <p className="text-muted-foreground">Completadas</p>
            <p className="font-mono">{central.tasksCompleted}</p>
          </div>
          <div className="flex-1 p-3">
            <p className="text-muted-foreground">Activas</p>
            <p className="font-mono text-neon-orange">{central.tasksActive}</p>
          </div>
        </div>
      </motion.div>

      {/* Control Panel */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="glass-panel p-5">
          <h3 className="font-semibold mb-3">Iniciar Nueva Tarea</h3>
          <div className="flex gap-2">
            <input
              value={taskInput}
              onChange={e => setTaskInput(e.target.value)}
              placeholder="Describe la tarea..."
              className="flex-1 bg-muted/30 border border-border rounded-md px-3 py-2 text-sm outline-none focus:border-primary transition-colors"
            />
            <button className="px-4 py-2 bg-primary text-primary-foreground rounded-md text-sm font-medium hover:bg-primary/90 transition-colors">
              <Send className="h-4 w-4" />
            </button>
          </div>
        </div>

        <div className="glass-panel p-5">
          <h3 className="font-semibold mb-3">Delegar a Agente</h3>
          <select className="w-full bg-muted/30 border border-border rounded-md px-3 py-2 text-sm outline-none focus:border-primary transition-colors text-foreground">
            {agents.filter(a => a.id !== "central").map(a => (
              <option key={a.id} value={a.id}>{a.emoji} {a.name} — {a.role}</option>
            ))}
          </select>
          <label className="flex items-center gap-2 mt-3 text-sm text-muted-foreground">
            <input type="checkbox" className="rounded border-border" />
            El agente decide qué hacer solo
          </label>
        </div>
      </div>
    </div>
  );
}
