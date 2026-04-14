import { useState } from "react";
import { agents, chatMessages, type ChatMessage } from "@/data/mockData";
import { Send, ChevronDown } from "lucide-react";
import { motion } from "framer-motion";

const agentResponses: Record<string, string[]> = {
  central: [
    "Analizando tu solicitud... Delegaré esta tarea al agente más apropiado.",
    "He identificado 3 posibles acciones. Procesando la más eficiente primero.",
    "Tarea completada. El Hunter Agent encontró 2 leads adicionales que coinciden con tus criterios.",
  ],
  hunter: [
    "Escaneando Zillow, Redfin y FSBO... Encontré 4 propiedades que coinciden.",
    "Analizando datos de propiedad. Equity estimado: $180k-$320k.",
    "Búsqueda completada. 2 leads de alta prioridad agregados al pipeline.",
  ],
  caller: [
    "Preparando script de llamada basado en el perfil del lead...",
    "Llamada completada. El propietario está interesado en recibir una oferta.",
    "Dejé un voicemail. Programando re-llamada para mañana a las 10 AM.",
  ],
  analyzer: [
    "Ejecutando análisis comparativo de mercado (CMA)...",
    "ARV calculado: $450,000. MAO recomendado: $292,500 (65% ARV - reparaciones).",
    "Deal score: 8.5/10. Recomiendo proceder con la oferta.",
  ],
};

export default function ChatPage() {
  const [messages, setMessages] = useState<ChatMessage[]>(chatMessages);
  const [input, setInput] = useState("");
  const [selectedAgent, setSelectedAgent] = useState("central");
  const [dropdownOpen, setDropdownOpen] = useState(false);

  const agent = agents.find(a => a.id === selectedAgent)!;

  const handleSend = () => {
    if (!input.trim()) return;
    const now = new Date();
    const ts = now.toTimeString().slice(0, 8);

    const userMsg: ChatMessage = { id: `u-${Date.now()}`, role: "user", content: input, timestamp: ts };
    const responses = agentResponses[selectedAgent] || agentResponses.central;
    const response = responses[Math.floor(Math.random() * responses.length)];
    const agentMsg: ChatMessage = { id: `a-${Date.now()}`, role: "agent", content: response, timestamp: ts, agentId: selectedAgent };

    setMessages(prev => [...prev, userMsg, agentMsg]);
    setInput("");
  };

  const statusColor = (s: string) =>
    s === "active" ? "bg-neon-green" : s === "processing" ? "bg-neon-cyan" : "bg-muted-foreground";

  return (
    <div className="flex flex-col h-[calc(100vh-3rem)]">
      <div className="flex items-center justify-between mb-4">
        <h1 className="text-2xl font-bold tracking-tight">💬 Chat — Agente Central</h1>

        {/* Agent selector */}
        <div className="relative">
          <button
            onClick={() => setDropdownOpen(!dropdownOpen)}
            className="glass-panel flex items-center gap-2 px-3 py-2 text-sm hover:bg-muted/50 transition-colors"
          >
            <span>{agent.emoji}</span>
            <span>{agent.name}</span>
            <span className={`h-2 w-2 rounded-full ${statusColor(agent.status)}`} />
            <ChevronDown className="h-3 w-3 text-muted-foreground" />
          </button>
          {dropdownOpen && (
            <div className="absolute right-0 top-full mt-1 glass-panel py-1 w-56 z-50">
              {agents.map(a => (
                <button
                  key={a.id}
                  onClick={() => { setSelectedAgent(a.id); setDropdownOpen(false); }}
                  className="flex items-center gap-2 px-3 py-2 text-sm w-full hover:bg-muted/50 transition-colors"
                >
                  <span>{a.emoji}</span>
                  <span className="flex-1 text-left">{a.name}</span>
                  <span className={`h-2 w-2 rounded-full ${statusColor(a.status)}`} />
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto glass-panel p-4 space-y-3 mb-4">
        {messages.map((msg) => (
          <motion.div
            key={msg.id}
            initial={{ opacity: 0, y: 5 }}
            animate={{ opacity: 1, y: 0 }}
            className={`flex ${msg.role === "user" ? "justify-end" : msg.role === "system" ? "justify-center" : "justify-start"}`}
          >
            {msg.role === "system" ? (
              <p className="text-xs text-muted-foreground italic">{msg.content}</p>
            ) : (
              <div className={`max-w-[70%] rounded-lg px-4 py-2 ${
                msg.role === "user"
                  ? "bg-secondary/10 border border-secondary/20"
                  : "bg-muted/50 border border-border"
              }`}>
                {msg.role === "agent" && (
                  <p className="text-xs text-neon-cyan font-medium mb-1">
                    {agents.find(a => a.id === (msg.agentId || selectedAgent))?.name || "Agent"}
                  </p>
                )}
                <p className="text-sm">{msg.content}</p>
                <p className="text-xs text-muted-foreground mt-1 text-right font-mono">{msg.timestamp}</p>
              </div>
            )}
          </motion.div>
        ))}
      </div>

      {/* Input */}
      <div className="glass-panel p-3 flex gap-2">
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && handleSend()}
          placeholder={`Mensaje para ${agent.name}...`}
          className="flex-1 bg-transparent border-none outline-none text-sm text-foreground placeholder:text-muted-foreground"
        />
        <button
          onClick={handleSend}
          className="px-4 py-2 bg-primary text-primary-foreground rounded-md text-sm font-medium hover:bg-primary/90 transition-colors flex items-center gap-2"
        >
          <Send className="h-4 w-4" />
          Enviar
        </button>
      </div>
    </div>
  );
}
