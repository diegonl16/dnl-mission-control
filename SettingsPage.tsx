import { Settings, Radio, Palette, Zap, Server, BrainCircuit, Bug, ScrollText } from "lucide-react";
import { useLocation } from "react-router-dom";

const sections: Record<string, { icon: any; title: string; content: JSX.Element }> = {
  "/settings": {
    icon: Settings,
    title: "Configuración General",
    content: (
      <div className="space-y-4">
        <Field label="Nombre del Sistema" value="DNL Land Mission Control" />
        <Field label="Timezone" value="America/Chicago (CST)" />
        <Field label="Idioma" value="Español" />
        <Field label="Propietario" value="Diego Navarro" />
      </div>
    ),
  },
  "/settings/comms": {
    icon: Radio,
    title: "Communications",
    content: (
      <div className="space-y-4">
        <Channel name="Telegram" status="connected" />
        <Channel name="WhatsApp" status="pending" />
        <Channel name="Discord" status="disconnected" />
        <Field label="Webhook URL" value="https://api.dnlland.com/webhook" />
      </div>
    ),
  },
  "/settings/appearance": {
    icon: Palette,
    title: "Appearance",
    content: (
      <div className="space-y-4">
        <Field label="Theme" value="Dark (Cyberpunk)" />
        <div>
          <p className="text-sm text-muted-foreground mb-2">Accent Color</p>
          <div className="flex gap-2">
            {["bg-neon-green", "bg-neon-cyan", "bg-neon-magenta", "bg-neon-orange"].map(c => (
              <div key={c} className={`h-8 w-8 rounded-md ${c} cursor-pointer border-2 ${c === "bg-neon-green" ? "border-foreground" : "border-transparent"}`} />
            ))}
          </div>
        </div>
        <Field label="Font Size" value="14px" />
      </div>
    ),
  },
  "/settings/automation": {
    icon: Zap,
    title: "Automation",
    content: (
      <div className="space-y-3">
        <AutoRule name="Nuevo lead ⭐⭐⭐ → Auto-llamada" enabled />
        <AutoRule name="Sin respuesta → Re-llamar en 24h" enabled />
        <AutoRule name="Deal score > 8 → Notificar Diego" enabled />
        <AutoRule name="Lead inactivo 7d → Archivar" enabled={false} />
      </div>
    ),
  },
  "/settings/infra": {
    icon: Server,
    title: "Infrastructure",
    content: (
      <div className="space-y-3">
        <StatusRow name="API Server" status="Online" healthy />
        <StatusRow name="Database" status="Connected" healthy />
        <StatusRow name="Cloudflare" status="Active" healthy />
        <StatusRow name="WebSocket" status="Connected" healthy />
        <StatusRow name="Cron Worker" status="1 Error" healthy={false} />
      </div>
    ),
  },
  "/settings/ai": {
    icon: BrainCircuit,
    title: "AI & Agents",
    content: (
      <div className="space-y-4">
        <Field label="Modelo Central" value="GPT-4o" />
        <Field label="Modelo Análisis" value="GPT-4o-mini" />
        <Field label="Temperature" value="0.7" />
        <div>
          <p className="text-sm text-muted-foreground mb-1">System Prompt (Central)</p>
          <div className="bg-muted/30 border border-border rounded-md p-3 font-mono text-xs text-muted-foreground">
            Eres Diego IA, el agente central de DNL Land Holdings. Tu rol es coordinar y delegar tareas entre sub-agentes...
          </div>
        </div>
      </div>
    ),
  },
  "/settings/debug": {
    icon: Bug,
    title: "Depuración",
    content: (
      <div className="space-y-2 font-mono text-xs">
        <LogLine level="error" time="08:30:00" msg="CronWorker: Timeout en tarea 'Limpiar logs antiguos'" />
        <LogLine level="warn" time="08:25:00" msg="Rate limit approaching: 85/100 requests" />
        <LogLine level="info" time="08:20:00" msg="Agent 'hunter' reconectado exitosamente" />
        <LogLine level="info" time="08:15:00" msg="Database backup completado: 2.3 GB" />
        <LogLine level="error" time="07:45:00" msg="WebSocket: Connection reset by peer" />
      </div>
    ),
  },
  "/settings/logs": {
    icon: ScrollText,
    title: "Registros",
    content: (
      <div className="space-y-2 font-mono text-xs">
        {[
          "[2024-01-15 09:15:22] AGENT hunter: Found 3 new leads in Dallas",
          "[2024-01-15 09:12:45] AGENT caller: Completed call with Erin Peavey",
          "[2024-01-15 09:10:00] AGENT analyzer: Processing deal #006",
          "[2024-01-15 09:05:33] AGENT central: Delegated search task to hunter",
          "[2024-01-15 09:01:12] SYSTEM: All agents initialized",
          "[2024-01-15 08:55:00] SYSTEM: Automatic backup completed",
          "[2024-01-15 08:30:00] ERROR: Cron task 'Limpiar logs' failed - timeout",
        ].map((log, i) => (
          <p key={i} className={`${log.includes("ERROR") ? "text-neon-red" : "text-muted-foreground"}`}>{log}</p>
        ))}
      </div>
    ),
  },
};

function Field({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <p className="text-sm text-muted-foreground mb-1">{label}</p>
      <div className="bg-muted/30 border border-border rounded-md px-3 py-2 text-sm">{value}</div>
    </div>
  );
}

function Channel({ name, status }: { name: string; status: string }) {
  const colors = { connected: "text-neon-green", pending: "text-neon-orange", disconnected: "text-neon-red" };
  return (
    <div className="flex justify-between items-center bg-muted/30 border border-border rounded-md px-3 py-2">
      <span className="text-sm">{name}</span>
      <span className={`text-xs ${colors[status as keyof typeof colors]}`}>{status}</span>
    </div>
  );
}

function AutoRule({ name, enabled }: { name: string; enabled: boolean }) {
  return (
    <div className="flex justify-between items-center bg-muted/30 border border-border rounded-md px-3 py-2">
      <span className="text-sm">{name}</span>
      <div className={`h-5 w-9 rounded-full flex items-center px-0.5 transition-colors ${enabled ? "bg-neon-green/30 justify-end" : "bg-muted justify-start"}`}>
        <div className={`h-4 w-4 rounded-full ${enabled ? "bg-neon-green" : "bg-muted-foreground"}`} />
      </div>
    </div>
  );
}

function StatusRow({ name, status, healthy }: { name: string; status: string; healthy: boolean }) {
  return (
    <div className="flex justify-between items-center bg-muted/30 border border-border rounded-md px-3 py-2">
      <span className="text-sm">{name}</span>
      <div className="flex items-center gap-2">
        <span className={`h-2 w-2 rounded-full ${healthy ? "bg-neon-green" : "bg-neon-red"}`} />
        <span className={`text-xs ${healthy ? "text-neon-green" : "text-neon-red"}`}>{status}</span>
      </div>
    </div>
  );
}

function LogLine({ level, time, msg }: { level: string; time: string; msg: string }) {
  const color = level === "error" ? "text-neon-red" : level === "warn" ? "text-neon-orange" : "text-muted-foreground";
  return (
    <p className={color}>
      <span className="text-muted-foreground">[{time}]</span> <span className="uppercase">[{level}]</span> {msg}
    </p>
  );
}

export default function SettingsPage() {
  const location = useLocation();
  const section = sections[location.pathname] || sections["/settings"];
  const Icon = section.icon;

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold tracking-tight flex items-center gap-3">
        <Icon className="h-6 w-6 text-neon-cyan" />
        {section.title}
      </h1>
      <div className="glass-panel p-6">
        {section.content}
      </div>
    </div>
  );
}
