import { useState } from "react";
import { cronTasks } from "@/data/mockData";
import { Clock, Play, Pause, Pencil, Trash2, Plus, AlertCircle, CheckCircle2 } from "lucide-react";
import { motion } from "framer-motion";

export default function CronPage() {
  const [tasks, setTasks] = useState(cronTasks);

  const toggleTask = (id: string) => {
    setTasks(prev => prev.map(t =>
      t.id === id ? { ...t, status: t.status === "active" ? "paused" as const : "active" as const } : t
    ));
  };

  const statusConfig = {
    active: { color: "text-neon-green", bg: "bg-neon-green/10", icon: CheckCircle2, label: "Activa" },
    paused: { color: "text-neon-orange", bg: "bg-neon-orange/10", icon: Pause, label: "Pausada" },
    error: { color: "text-neon-red", bg: "bg-neon-red/10", icon: AlertCircle, label: "Error" },
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold tracking-tight">⏰ Tareas Cron</h1>
        <button className="glass-panel px-4 py-2 text-sm flex items-center gap-2 hover:bg-muted/50 transition-colors text-neon-cyan">
          <Plus className="h-4 w-4" />
          Nueva Tarea
        </button>
      </div>

      <div className="space-y-3">
        {tasks.map((task, i) => {
          const cfg = statusConfig[task.status];
          const Icon = cfg.icon;
          return (
            <motion.div
              key={task.id}
              initial={{ opacity: 0, y: 5 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
              className="glass-panel p-4 flex items-center gap-4"
            >
              <button
                onClick={() => toggleTask(task.id)}
                className={`h-8 w-8 rounded-md flex items-center justify-center transition-colors ${cfg.bg}`}
              >
                <Icon className={`h-4 w-4 ${cfg.color}`} />
              </button>

              <div className="flex-1 min-w-0">
                <p className="font-medium text-sm">{task.name}</p>
                <p className="text-xs text-muted-foreground">{task.schedule} · Agente: {task.agent}</p>
              </div>

              <div className="hidden md:flex flex-col items-end text-xs text-muted-foreground">
                <span>Última: {task.lastRun}</span>
                <span>Próxima: {task.nextRun}</span>
              </div>

              <span className={`text-xs px-2 py-1 rounded ${cfg.bg} ${cfg.color}`}>
                {cfg.label}
              </span>

              <div className="flex gap-1">
                <button className="p-1.5 hover:bg-muted/50 rounded transition-colors">
                  <Play className="h-3.5 w-3.5 text-neon-green" />
                </button>
                <button className="p-1.5 hover:bg-muted/50 rounded transition-colors">
                  <Pencil className="h-3.5 w-3.5 text-muted-foreground" />
                </button>
                <button className="p-1.5 hover:bg-muted/50 rounded transition-colors">
                  <Trash2 className="h-3.5 w-3.5 text-neon-red" />
                </button>
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
