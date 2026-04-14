import { agents } from "@/data/mockData";
import { useNavigate } from "react-router-dom";
import { MessageSquare, ListTodo, Power } from "lucide-react";
import { motion } from "framer-motion";

const statusConfig = {
  active: { label: "Activo", color: "neon-border-green", dot: "bg-neon-green", ping: true },
  processing: { label: "Procesando", color: "neon-border-cyan", dot: "bg-neon-cyan", ping: true },
  idle: { label: "Idle", color: "", dot: "bg-muted-foreground", ping: false },
  error: { label: "Error", color: "neon-border-red", dot: "bg-neon-red", ping: false },
  offline: { label: "Offline", color: "", dot: "bg-muted-foreground", ping: false },
};

export default function AgentsPage() {
  const navigate = useNavigate();

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold tracking-tight">👥 Agentes</h1>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {agents.map((agent, i) => {
          const cfg = statusConfig[agent.status];
          return (
            <motion.div
              key={agent.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.08 }}
              className={`glass-panel p-5 ${cfg.color} ${agent.status === "offline" ? "opacity-50" : ""}`}
            >
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-center gap-3">
                  <span className="text-2xl">{agent.emoji}</span>
                  <div>
                    <h3 className="font-bold">{agent.name}</h3>
                    <p className="text-xs text-muted-foreground">{agent.role}</p>
                  </div>
                </div>
                <div className="flex items-center gap-1.5">
                  <span className="relative flex h-2.5 w-2.5">
                    {cfg.ping && <span className={`animate-ping absolute inline-flex h-full w-full rounded-full ${cfg.dot} opacity-75`} />}
                    <span className={`relative inline-flex rounded-full h-2.5 w-2.5 ${cfg.dot}`} />
                  </span>
                  <span className="text-xs text-muted-foreground">{cfg.label}</span>
                </div>
              </div>

              {agent.currentTask && (
                <p className="text-sm text-muted-foreground mb-3 font-mono">
                  <span className="text-neon-cyan">$</span> {agent.currentTask}
                </p>
              )}

              <div className="flex gap-4 text-xs text-muted-foreground mb-4">
                <span>Completadas: <span className="text-foreground font-medium">{agent.tasksCompleted}</span></span>
                <span>Activas: <span className="text-neon-orange font-medium">{agent.tasksActive}</span></span>
                <span>Accuracy: <span className="text-neon-green font-medium">{agent.accuracy}%</span></span>
              </div>

              <div className="flex gap-2">
                <button
                  onClick={() => navigate("/chat")}
                  className="flex-1 glass-panel px-3 py-2 text-xs flex items-center justify-center gap-1.5 hover:bg-muted/50 transition-colors text-neon-cyan"
                >
                  <MessageSquare className="h-3.5 w-3.5" />
                  Hablar
                </button>
                <button className="flex-1 glass-panel px-3 py-2 text-xs flex items-center justify-center gap-1.5 hover:bg-muted/50 transition-colors">
                  <ListTodo className="h-3.5 w-3.5" />
                  Tareas
                </button>
                <button className="glass-panel px-3 py-2 text-xs flex items-center justify-center gap-1.5 hover:bg-muted/50 transition-colors">
                  <Power className="h-3.5 w-3.5" />
                </button>
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
