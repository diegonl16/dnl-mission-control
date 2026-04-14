import { calls } from "@/data/mockData";
import { Phone, PhoneOff, Voicemail, Clock, PhoneCall } from "lucide-react";
import { motion } from "framer-motion";

const resultConfig = {
  answered: { icon: Phone, label: "Contestada", color: "text-neon-green" },
  voicemail: { icon: Voicemail, label: "Voicemail", color: "text-neon-orange" },
  no_answer: { icon: PhoneOff, label: "Sin respuesta", color: "text-neon-red" },
  scheduled: { icon: Clock, label: "Programada", color: "text-neon-cyan" },
};

export default function CallsPage() {
  const scheduled = calls.filter(c => c.result === "scheduled");
  const history = calls.filter(c => c.result !== "scheduled");

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold tracking-tight">📞 Centro de Llamadas</h1>

      {/* Start Call Button */}
      <motion.button
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        className="w-full glass-panel neon-border-green p-6 flex items-center justify-center gap-3 text-lg font-semibold hover:bg-primary/5 transition-colors"
      >
        <PhoneCall className="h-6 w-6 text-neon-green" />
        <span className="text-neon-green">Iniciar Llamada</span>
      </motion.button>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Scheduled */}
        <div className="glass-panel p-5">
          <h2 className="font-semibold mb-4 flex items-center gap-2">
            <Clock className="h-4 w-4 text-neon-cyan" />
            Próximas Llamadas
          </h2>
          <div className="space-y-3">
            {scheduled.map(call => (
              <div key={call.id} className="bg-muted/30 rounded-md p-3 border border-border">
                <div className="flex justify-between">
                  <p className="font-medium">{call.leadName}</p>
                  <span className="text-xs text-neon-cyan font-mono">{call.date}</span>
                </div>
                <p className="text-xs text-muted-foreground font-mono">{call.phone}</p>
                <p className="text-xs text-muted-foreground mt-1">{call.notes}</p>
              </div>
            ))}
            {scheduled.length === 0 && (
              <p className="text-sm text-muted-foreground">No hay llamadas programadas</p>
            )}
          </div>
        </div>

        {/* History */}
        <div className="glass-panel p-5">
          <h2 className="font-semibold mb-4 flex items-center gap-2">
            <Phone className="h-4 w-4 text-neon-green" />
            Historial de Llamadas
          </h2>
          <div className="space-y-3">
            {history.map(call => {
              const cfg = resultConfig[call.result];
              const Icon = cfg.icon;
              return (
                <div key={call.id} className="bg-muted/30 rounded-md p-3 border border-border">
                  <div className="flex justify-between items-start">
                    <div>
                      <p className="font-medium">{call.leadName}</p>
                      <p className="text-xs text-muted-foreground font-mono">{call.phone}</p>
                    </div>
                    <div className="flex items-center gap-2">
                      <Icon className={`h-3.5 w-3.5 ${cfg.color}`} />
                      <span className={`text-xs ${cfg.color}`}>{cfg.label}</span>
                    </div>
                  </div>
                  <div className="flex justify-between mt-2">
                    <span className="text-xs text-muted-foreground">{call.notes}</span>
                    {call.duration && (
                      <span className="text-xs font-mono text-muted-foreground">{call.duration}</span>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
