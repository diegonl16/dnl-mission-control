import { agents, leads, activityLog } from "@/data/mockData";
import { Star, Phone, Users, BrainCircuit, Activity } from "lucide-react";
import { motion } from "framer-motion";

const fadeIn = { initial: { opacity: 0, y: 10 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.3 } };

export default function DashboardPage() {
  const star3 = leads.filter(l => l.stars === 3).length;
  const star2 = leads.filter(l => l.stars === 2).length;
  const central = agents.find(a => a.id === "central")!;

  const stats = [
    { label: "⭐⭐⭐ Priority Leads", value: star3, color: "neon-border-cyan", textColor: "text-neon-cyan" },
    { label: "⭐⭐ Medium Leads", value: star2, color: "neon-border-magenta", textColor: "text-neon-orange" },
    { label: "Llamadas Hoy", value: 5, color: "neon-border-green", textColor: "text-neon-green" },
    { label: "Total Leads", value: leads.length, color: "", textColor: "text-foreground" },
  ];

  return (
    <div className="space-y-6">
      <motion.h1 {...fadeIn} className="text-2xl font-bold tracking-tight">
        📊 Mission Control
      </motion.h1>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((s, i) => (
          <motion.div key={i} {...fadeIn} transition={{ delay: i * 0.05 }} className={`stat-card ${s.color}`}>
            <p className="text-xs text-muted-foreground mb-1">{s.label}</p>
            <p className={`text-3xl font-bold ${s.textColor}`}>{s.value}</p>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Central Agent Card */}
        <motion.div {...fadeIn} transition={{ delay: 0.2 }} className="glass-panel neon-border-green p-5">
          <div className="flex items-center gap-3 mb-4">
            <BrainCircuit className="h-5 w-5 text-neon-green" />
            <h2 className="font-semibold">Agente Central — Diego IA</h2>
            <span className="ml-auto flex items-center gap-1.5 text-xs text-neon-green">
              <span className="h-2 w-2 rounded-full bg-neon-green animate-pulse" />
              Activo
            </span>
          </div>
          <div className="space-y-2 font-mono text-sm">
            <p className="text-muted-foreground">
              <span className="text-neon-cyan">$ Estado:</span> Delegando tareas
            </p>
            <p className="text-muted-foreground">
              <span className="text-neon-cyan">$ Tarea:</span> {central.currentTask}
            </p>
            <p className="text-muted-foreground">
              <span className="text-neon-cyan">$ Completadas:</span> {central.tasksCompleted} | <span className="text-neon-cyan">Activas:</span> {central.tasksActive}
            </p>
            <p className="text-muted-foreground">
              <span className="text-neon-cyan">$ Accuracy:</span> {central.accuracy}% | <span className="text-neon-cyan">Uptime:</span> {central.uptime}
            </p>
          </div>
        </motion.div>

        {/* Activity */}
        <motion.div {...fadeIn} transition={{ delay: 0.25 }} className="glass-panel p-5">
          <div className="flex items-center gap-3 mb-4">
            <Activity className="h-5 w-5 text-neon-cyan" />
            <h2 className="font-semibold">Actividad Reciente</h2>
          </div>
          <div className="space-y-3">
            {activityLog.map((log, i) => (
              <div key={i} className="flex items-start gap-3 text-sm">
                <span className="font-mono text-xs text-muted-foreground whitespace-nowrap">{log.time}</span>
                <span className={
                  log.type === "success" ? "text-neon-green" :
                  log.type === "error" ? "text-neon-red" :
                  log.type === "info" ? "text-neon-cyan" : "text-muted-foreground"
                }>{log.action}</span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Quick Metrics */}
      <motion.div {...fadeIn} transition={{ delay: 0.3 }} className="glass-panel p-5">
        <h2 className="font-semibold mb-4">Métricas Rápidas</h2>
        <div className="grid grid-cols-3 gap-6 text-center">
          <div>
            <Users className="h-5 w-5 mx-auto mb-2 text-neon-cyan" />
            <p className="text-2xl font-bold">{leads.filter(l => l.stage !== "new").length}</p>
            <p className="text-xs text-muted-foreground">Leads Contactados</p>
          </div>
          <div>
            <Phone className="h-5 w-5 mx-auto mb-2 text-neon-green" />
            <p className="text-2xl font-bold">5</p>
            <p className="text-xs text-muted-foreground">Calls Completados</p>
          </div>
          <div>
            <Star className="h-5 w-5 mx-auto mb-2 text-neon-yellow" />
            <p className="text-2xl font-bold">1</p>
            <p className="text-xs text-muted-foreground">Deals Cerrados</p>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
