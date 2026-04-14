export interface Agent {
  id: string;
  name: string;
  role: string;
  status: "active" | "processing" | "idle" | "error" | "offline";
  emoji: string;
  tasksCompleted: number;
  tasksActive: number;
  currentTask?: string;
  accuracy: number;
  uptime: string;
}

export interface Lead {
  id: string;
  name: string;
  phone: string;
  city: string;
  arv: string;
  equity: string;
  type: string;
  stars: 1 | 2 | 3;
  stage: "new" | "contacted" | "interested" | "contract_sent" | "closed";
}

export interface CronTask {
  id: string;
  name: string;
  schedule: string;
  status: "active" | "paused" | "error";
  lastRun: string;
  nextRun: string;
  agent: string;
}

export interface Call {
  id: string;
  leadName: string;
  phone: string;
  date: string;
  duration: string;
  result: "answered" | "voicemail" | "no_answer" | "scheduled";
  notes: string;
}

export interface ChatMessage {
  id: string;
  role: "user" | "agent" | "system";
  content: string;
  timestamp: string;
  agentId?: string;
}

export const agents: Agent[] = [
  { id: "central", name: "Diego IA", role: "Central Agent - Task Delegator", status: "active", emoji: "🧠", tasksCompleted: 47, tasksActive: 3, currentTask: "Coordinando búsqueda de leads en Dallas", accuracy: 98, uptime: "14:02:11" },
  { id: "hunter", name: "Hunter Agent", role: "Lead Research", status: "processing", emoji: "🔍", tasksCompleted: 23, tasksActive: 2, currentTask: "Buscando propiedades en Zillow...", accuracy: 94, uptime: "12:30:45" },
  { id: "caller", name: "Caller Agent", role: "Outbound Calls", status: "active", emoji: "📞", tasksCompleted: 15, tasksActive: 1, currentTask: "Llamando a Erin Peavey", accuracy: 91, uptime: "08:15:22" },
  { id: "analyzer", name: "Analyzer Agent", role: "Deal Analysis", status: "idle", emoji: "📊", tasksCompleted: 8, tasksActive: 0, accuracy: 97, uptime: "06:45:10" },
];

export const leads: Lead[] = [
  { id: "001", name: "Erin Peavey", phone: "+15124709466", city: "Dallas", arv: "$776,000", equity: "$250,000+", type: "Probate", stars: 3, stage: "new" },
  { id: "002", name: "Marcus Johnson", phone: "+14697823456", city: "Fort Worth", arv: "$320,000", equity: "$120,000", type: "Pre-Foreclosure", stars: 3, stage: "contacted" },
  { id: "003", name: "Linda Garcia", phone: "+12145559012", city: "Austin", arv: "$450,000", equity: "$180,000", type: "Absentee Owner", stars: 2, stage: "interested" },
  { id: "004", name: "Robert Chen", phone: "+18325551234", city: "Houston", arv: "$285,000", equity: "$95,000", type: "Tax Lien", stars: 2, stage: "new" },
  { id: "005", name: "Sarah Williams", phone: "+12105557890", city: "San Antonio", arv: "$195,000", equity: "$75,000", type: "Vacant", stars: 1, stage: "contacted" },
  { id: "006", name: "James Brown", phone: "+19725553456", city: "Dallas", arv: "$520,000", equity: "$200,000", type: "Divorce", stars: 3, stage: "contract_sent" },
  { id: "007", name: "Maria Rodriguez", phone: "+18175559876", city: "Arlington", arv: "$380,000", equity: "$150,000", type: "Probate", stars: 2, stage: "new" },
  { id: "008", name: "David Kim", phone: "+14695551111", city: "Plano", arv: "$610,000", equity: "$280,000", type: "Pre-Foreclosure", stars: 3, stage: "interested" },
  { id: "009", name: "Jennifer Lopez", phone: "+12145552222", city: "Irving", arv: "$245,000", equity: "$85,000", type: "Absentee Owner", stars: 1, stage: "closed" },
  { id: "010", name: "Michael Davis", phone: "+18325553333", city: "Houston", arv: "$340,000", equity: "$130,000", type: "Tax Lien", stars: 2, stage: "contacted" },
];

export const cronTasks: CronTask[] = [
  { id: "c1", name: "Buscar leads en Zillow", schedule: "Cada 30 min", status: "active", lastRun: "Hace 12 min", nextRun: "En 18 min", agent: "hunter" },
  { id: "c2", name: "Sync leads con CRM", schedule: "Cada 1 hora", status: "active", lastRun: "Hace 34 min", nextRun: "En 26 min", agent: "central" },
  { id: "c3", name: "Analizar nuevos deals", schedule: "Cada 2 horas", status: "active", lastRun: "Hace 1h 15min", nextRun: "En 45 min", agent: "analyzer" },
  { id: "c4", name: "Enviar reportes diarios", schedule: "Diario 9:00 AM", status: "active", lastRun: "Ayer 9:00 AM", nextRun: "Mañana 9:00 AM", agent: "central" },
  { id: "c5", name: "Backup base de datos", schedule: "Cada 6 horas", status: "paused", lastRun: "Hace 3 horas", nextRun: "Pausado", agent: "central" },
  { id: "c6", name: "Limpiar logs antiguos", schedule: "Semanal", status: "error", lastRun: "Error: Timeout", nextRun: "Pendiente", agent: "central" },
];

export const calls: Call[] = [
  { id: "call1", leadName: "Erin Peavey", phone: "+15124709466", date: "2024-01-15 10:30", duration: "4:23", result: "answered", notes: "Interesada en vender. Seguimiento en 2 días." },
  { id: "call2", leadName: "Marcus Johnson", phone: "+14697823456", date: "2024-01-15 11:15", duration: "1:02", result: "voicemail", notes: "Dejé mensaje de voz." },
  { id: "call3", leadName: "Linda Garcia", phone: "+12145559012", date: "2024-01-15 14:00", duration: "6:45", result: "answered", notes: "Quiere oferta. Enviar contrato." },
  { id: "call4", leadName: "Robert Chen", phone: "+18325551234", date: "2024-01-15 15:30", duration: "0:00", result: "no_answer", notes: "No contestó. Intentar mañana." },
  { id: "call5", leadName: "Sarah Williams", phone: "+12105557890", date: "2024-01-16 09:00", duration: "", result: "scheduled", notes: "Llamada programada." },
];

export const chatMessages: ChatMessage[] = [
  { id: "m1", role: "system", content: "Sistema iniciado. Diego IA conectado.", timestamp: "09:00:00" },
  { id: "m2", role: "user", content: "Busca leads de probate en Dallas con equity mayor a $200k", timestamp: "09:01:23" },
  { id: "m3", role: "agent", content: "Entendido. Delegando tarea al Hunter Agent para búsqueda específica en Dallas. Parámetros: tipo=Probate, equity>$200k. Iniciando...", timestamp: "09:01:25", agentId: "central" },
  { id: "m4", role: "agent", content: "Hunter Agent reporta: Encontrados 3 leads que coinciden con los criterios. Procesando datos...", timestamp: "09:05:12", agentId: "central" },
  { id: "m5", role: "user", content: "Perfecto, llama a los de mayor prioridad primero", timestamp: "09:06:00" },
  { id: "m6", role: "agent", content: "Delegando al Caller Agent. Priorizando por equity y ARV. Primera llamada: Erin Peavey ($776k ARV, $250k+ equity). Iniciando secuencia de llamadas...", timestamp: "09:06:02", agentId: "central" },
];

export const activityLog = [
  { time: "09:15:22", action: "Hunter Agent encontró 3 nuevos leads en Dallas", type: "success" as const },
  { time: "09:12:45", action: "Caller Agent completó llamada con Erin Peavey", type: "success" as const },
  { time: "09:10:00", action: "Analyzer Agent procesando deal #006", type: "info" as const },
  { time: "09:05:33", action: "Diego IA delegó tarea de búsqueda", type: "info" as const },
  { time: "09:01:12", action: "Sistema iniciado - Todos los agentes online", type: "system" as const },
  { time: "08:55:00", action: "Backup automático completado", type: "success" as const },
  { time: "08:30:00", action: "Error en tarea cron: Limpiar logs", type: "error" as const },
];
