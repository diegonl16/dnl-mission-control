import { useState } from "react";
import { leads, type Lead } from "@/data/mockData";
import { Star, Phone, Filter } from "lucide-react";
import { motion } from "framer-motion";

const stages = [
  { key: "new", label: "New", color: "border-neon-cyan" },
  { key: "contacted", label: "Contacted", color: "border-neon-orange" },
  { key: "interested", label: "Interested", color: "border-neon-green" },
  { key: "contract_sent", label: "Contract Sent", color: "border-neon-magenta" },
  { key: "closed", label: "Closed", color: "border-neon-yellow" },
];

const StarRating = ({ stars }: { stars: number }) => (
  <span className="text-neon-yellow">{"⭐".repeat(stars)}</span>
);

export default function LeadsPage() {
  const [tab, setTab] = useState<"pipeline" | "all" | "analytics">("pipeline");
  const [filter, setFilter] = useState<number | null>(null);

  const filteredLeads = filter ? leads.filter(l => l.stars === filter) : leads;

  const tabs = [
    { key: "pipeline" as const, label: "Pipeline" },
    { key: "all" as const, label: "Todos" },
    { key: "analytics" as const, label: "Analytics" },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold tracking-tight">📋 Leads</h1>
        <div className="flex gap-1 glass-panel p-1">
          {tabs.map(t => (
            <button
              key={t.key}
              onClick={() => setTab(t.key)}
              className={`px-3 py-1.5 rounded text-sm transition-colors ${
                tab === t.key ? "bg-primary/10 text-primary" : "text-muted-foreground hover:text-foreground"
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>
      </div>

      {tab === "pipeline" && (
        <div className="grid grid-cols-5 gap-3">
          {stages.map(stage => {
            const stageLeads = leads.filter(l => l.stage === stage.key);
            return (
              <div key={stage.key} className={`glass-panel p-3 border-t-2 ${stage.color}`}>
                <h3 className="text-xs font-semibold text-muted-foreground mb-3 uppercase tracking-wider">
                  {stage.label} ({stageLeads.length})
                </h3>
                <div className="space-y-2">
                  {stageLeads.map(lead => (
                    <motion.div
                      key={lead.id}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="bg-muted/30 rounded-md p-2.5 border border-border hover:border-primary/30 transition-colors cursor-pointer"
                    >
                      <p className="text-sm font-medium">{lead.name}</p>
                      <p className="text-xs text-muted-foreground">{lead.city} · {lead.type}</p>
                      <div className="flex justify-between items-center mt-1">
                        <StarRating stars={lead.stars} />
                        <span className="text-xs text-neon-green font-mono">{lead.equity}</span>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      )}

      {tab === "all" && (
        <>
          <div className="flex gap-2">
            <button onClick={() => setFilter(null)} className={`glass-panel px-3 py-1.5 text-xs ${!filter ? "border-primary text-primary" : "text-muted-foreground"}`}>
              Todos
            </button>
            {[3, 2, 1].map(s => (
              <button key={s} onClick={() => setFilter(s)} className={`glass-panel px-3 py-1.5 text-xs ${filter === s ? "border-primary text-primary" : "text-muted-foreground"}`}>
                {"⭐".repeat(s)}
              </button>
            ))}
          </div>
          <div className="glass-panel overflow-hidden">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border text-left text-muted-foreground">
                  <th className="p-3">Nombre</th>
                  <th className="p-3">Teléfono</th>
                  <th className="p-3">Ciudad</th>
                  <th className="p-3">ARV</th>
                  <th className="p-3">Equity</th>
                  <th className="p-3">Tipo</th>
                  <th className="p-3">Prioridad</th>
                  <th className="p-3">Acción</th>
                </tr>
              </thead>
              <tbody>
                {filteredLeads.map(lead => (
                  <tr key={lead.id} className="border-b border-border/50 hover:bg-muted/30 transition-colors">
                    <td className="p-3 font-medium">{lead.name}</td>
                    <td className="p-3 font-mono text-xs text-muted-foreground">{lead.phone}</td>
                    <td className="p-3">{lead.city}</td>
                    <td className="p-3 text-neon-cyan font-mono">{lead.arv}</td>
                    <td className="p-3 text-neon-green font-mono">{lead.equity}</td>
                    <td className="p-3"><span className="glass-panel px-2 py-0.5 text-xs">{lead.type}</span></td>
                    <td className="p-3"><StarRating stars={lead.stars} /></td>
                    <td className="p-3">
                      <button className="p-1.5 hover:bg-primary/10 rounded transition-colors">
                        <Phone className="h-3.5 w-3.5 text-neon-green" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </>
      )}

      {tab === "analytics" && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="glass-panel p-5">
            <h3 className="text-sm text-muted-foreground mb-3">Leads por Ciudad</h3>
            {["Dallas", "Houston", "Fort Worth", "Austin", "San Antonio", "Arlington", "Plano", "Irving"].map(city => {
              const count = leads.filter(l => l.city === city).length;
              if (!count) return null;
              return (
                <div key={city} className="flex items-center gap-2 mb-2">
                  <span className="text-sm w-24">{city}</span>
                  <div className="flex-1 h-2 bg-muted rounded-full overflow-hidden">
                    <div className="h-full bg-neon-cyan rounded-full" style={{ width: `${(count / leads.length) * 100}%` }} />
                  </div>
                  <span className="text-xs font-mono text-muted-foreground">{count}</span>
                </div>
              );
            })}
          </div>
          <div className="glass-panel p-5">
            <h3 className="text-sm text-muted-foreground mb-3">Distribución por Tipo</h3>
            {["Probate", "Pre-Foreclosure", "Absentee Owner", "Tax Lien", "Vacant", "Divorce"].map(type => {
              const count = leads.filter(l => l.type === type).length;
              if (!count) return null;
              return (
                <div key={type} className="flex justify-between text-sm mb-2">
                  <span>{type}</span>
                  <span className="text-neon-magenta font-mono">{count}</span>
                </div>
              );
            })}
          </div>
          <div className="glass-panel p-5">
            <h3 className="text-sm text-muted-foreground mb-3">Resumen</h3>
            <div className="space-y-4">
              <div>
                <p className="text-xs text-muted-foreground">Equity Promedio</p>
                <p className="text-xl font-bold text-neon-green">$156,500</p>
              </div>
              <div>
                <p className="text-xs text-muted-foreground">ARV Promedio</p>
                <p className="text-xl font-bold text-neon-cyan">$412,100</p>
              </div>
              <div>
                <p className="text-xs text-muted-foreground">Tasa de Conversión</p>
                <p className="text-xl font-bold text-neon-yellow">10%</p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
