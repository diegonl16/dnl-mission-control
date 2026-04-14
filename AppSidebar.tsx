import { NavLink, useLocation } from "react-router-dom";
import {
  LayoutDashboard, MessageSquare, Users, Phone, Clock, Bot, Settings,
  ChevronDown, ChevronRight, X, Cpu, Bug, ScrollText, Palette, Zap,
  Server, BrainCircuit, Radio
} from "lucide-react";
import { useState } from "react";

const mainNav = [
  { label: "Resumen", icon: LayoutDashboard, path: "/" },
  { label: "Chat", icon: MessageSquare, path: "/chat" },
  { label: "Leads", icon: Users, path: "/leads" },
  { label: "Llamadas", icon: Phone, path: "/calls" },
];

const agentNav = [
  { label: "Tareas Cron", icon: Clock, path: "/cron" },
  { label: "Agente Central", icon: BrainCircuit, path: "/agent" },
  { label: "Agentes", icon: Bot, path: "/agents" },
];

const settingsNav = [
  { label: "Configuración", icon: Settings, path: "/settings" },
  { label: "Communications", icon: Radio, path: "/settings/comms" },
  { label: "Appearance", icon: Palette, path: "/settings/appearance" },
  { label: "Automation", icon: Zap, path: "/settings/automation" },
  { label: "Infrastructure", icon: Server, path: "/settings/infra" },
  { label: "AI & Agents", icon: BrainCircuit, path: "/settings/ai" },
  { label: "Depuración", icon: Bug, path: "/settings/debug" },
  { label: "Registros", icon: ScrollText, path: "/settings/logs" },
];

interface Props {
  open: boolean;
  onToggle: () => void;
}

export function AppSidebar({ open, onToggle }: Props) {
  const [settingsOpen, setSettingsOpen] = useState(false);
  const location = useLocation();

  if (!open) return null;

  const linkClass = (path: string) => {
    const active = location.pathname === path;
    return `flex items-center gap-3 px-3 py-2 rounded-md text-sm transition-colors ${
      active
        ? "bg-primary/10 text-primary neon-glow-green font-medium"
        : "text-muted-foreground hover:text-foreground hover:bg-muted/50"
    }`;
  };

  return (
    <aside className="fixed left-0 top-0 bottom-0 w-60 bg-sidebar border-r border-sidebar-border z-40 flex flex-col">
      {/* Header */}
      <div className="p-4 flex items-center justify-between border-b border-sidebar-border">
        <div className="flex items-center gap-2">
          <Cpu className="h-6 w-6 text-neon-cyan" />
          <span className="font-bold text-foreground tracking-tight">DNL Land</span>
        </div>
        <button onClick={onToggle} className="text-muted-foreground hover:text-foreground">
          <X className="h-4 w-4" />
        </button>
      </div>

      {/* Navigation */}
      <nav className="flex-1 overflow-y-auto p-3 space-y-1">
        {mainNav.map((item) => (
          <NavLink key={item.path} to={item.path} end className={linkClass(item.path)}>
            <item.icon className="h-4 w-4" />
            {item.label}
          </NavLink>
        ))}

        <div className="border-t border-sidebar-border my-3" />

        {agentNav.map((item) => (
          <NavLink key={item.path} to={item.path} className={linkClass(item.path)}>
            <item.icon className="h-4 w-4" />
            {item.label}
          </NavLink>
        ))}

        <div className="border-t border-sidebar-border my-3" />

        <button
          onClick={() => setSettingsOpen(!settingsOpen)}
          className="flex items-center gap-3 px-3 py-2 rounded-md text-sm w-full text-muted-foreground hover:text-foreground hover:bg-muted/50 transition-colors"
        >
          <Settings className="h-4 w-4" />
          Ajustes
          {settingsOpen ? <ChevronDown className="h-3 w-3 ml-auto" /> : <ChevronRight className="h-3 w-3 ml-auto" />}
        </button>

        {settingsOpen && (
          <div className="pl-4 space-y-1">
            {settingsNav.map((item) => (
              <NavLink key={item.path} to={item.path} className={linkClass(item.path)}>
                <item.icon className="h-4 w-4" />
                {item.label}
              </NavLink>
            ))}
          </div>
        )}
      </nav>

      {/* Footer */}
      <div className="p-3 border-t border-sidebar-border">
        <div className="flex items-center gap-2 px-3 py-2">
          <div className="h-2 w-2 rounded-full bg-neon-green animate-pulse" />
          <span className="text-xs text-muted-foreground">Sistema Online</span>
        </div>
      </div>
    </aside>
  );
}
