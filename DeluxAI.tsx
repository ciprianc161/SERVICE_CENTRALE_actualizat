import { useMemo, useState, type CSSProperties } from "react";

type Message = { role: "user" | "assistant"; content: string };
type Props = {
  initialContext?: string;
  onClose?: () => void;
  compact?: boolean;
};

const API_URL = (import.meta as ImportMeta & { env: Record<string, string | undefined> }).env.VITE_DELUX_AI_API_URL || "/api/chat";

export default function DeluxAI({ initialContext = "", onClose, compact = false }: Props) {
  const [messages, setMessages] = useState<Message[]>([
    {
      role: "assistant",
      content: "Salut! Sunt DELUX AI, asistentul tehnic SERVICE CENTRALE. Te pot ajuta să structurezi diagnosticul, să interpretezi documentația și să identifici verificările potrivite. Spune-mi marca, modelul și simptomul. Pentru lucrări la gaz și 230 V, respectă procedurile autorizate și nu efectua măsurători sub tensiune fără calificarea și echipamentul necesar.",
    },
  ]);
  const [input, setInput] = useState("");
  const [brand, setBrand] = useState("");
  const [model, setModel] = useState("");
  const [errorCode, setErrorCode] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  const context = useMemo(() => [
    initialContext,
    brand && `Marcă: ${brand}`,
    model && `Model: ${model}`,
    errorCode && `Cod eroare: ${errorCode}`,
  ].filter(Boolean).join("\n"), [initialContext, brand, model, errorCode]);

  async function sendMessage(text = input) {
    const prompt = text.trim();
    if (!prompt || busy) return;
    const next = [...messages, { role: "user" as const, content: prompt }];
    setMessages(next);
    setInput("");
    setBusy(true);
    setError("");
    try {
      const response = await fetch(API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: next.slice(-12),
          context,
        }),
      });
      const data = await response.json().catch(() => ({}));
      if (!response.ok) throw new Error(data.error || `Serverul AI a răspuns cu ${response.status}.`);
      if (!data.reply) throw new Error("Nu am primit un răspuns valid de la DELUX AI.");
      setMessages((current) => [...current, { role: "assistant", content: data.reply }]);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Conexiunea cu DELUX AI a eșuat.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <section style={{ background: "#111d30", color: "#edf3fb", border: "1px solid #344963", borderRadius: 16, padding: compact ? 12 : 16, width: "100%", boxSizing: "border-box" }}>
      <header style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 8, marginBottom: 12 }}>
        <div>
          <div style={{ color: "#f5ad35", fontWeight: 900, letterSpacing: 1 }}>✦ DELUX AI</div>
          <small style={{ color: "#91a5bd" }}>Asistent tehnic online</small>
        </div>
        {onClose && <button onClick={onClose} aria-label="Închide DELUX AI" style={smallButton}>✕</button>}
      </header>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8, marginBottom: 10 }}>
        <label style={fieldLabel}>Marcă
          <select value={brand} onChange={(e) => setBrand(e.target.value)} style={field}>
            <option value="">Nespecificată</option>
            {["Motan", "Ariston", "Baxi", "Vaillant", "Immergas", "Ferroli", "Bosch", "Viessmann", "Beretta", "Saunier Duval"].map((item) => <option key={item}>{item}</option>)}
          </select>
        </label>
        <label style={fieldLabel}>Model
          <input value={model} onChange={(e) => setModel(e.target.value)} placeholder="Ex.: Victrix Tera 28" style={field}/>
        </label>
      </div>
      <label style={{ ...fieldLabel, display: "block", marginBottom: 10 }}>Cod de eroare (opțional)
        <input value={errorCode} onChange={(e) => setErrorCode(e.target.value)} placeholder="Ex.: 501, E10, F2..." style={field}/>
      </label>

      <div aria-live="polite" style={{ background: "#0b1524", border: "1px solid #293d55", borderRadius: 12, padding: 10, minHeight: 180, maxHeight: compact ? 260 : 420, overflowY: "auto", display: "flex", flexDirection: "column", gap: 9 }}>
        {messages.map((message, index) => (
          <div key={index} style={{ alignSelf: message.role === "user" ? "flex-end" : "stretch", maxWidth: "94%", background: message.role === "user" ? "#24486a" : "#1a2b41", borderRadius: 10, padding: "9px 11px", whiteSpace: "pre-wrap", fontSize: 13, lineHeight: 1.5 }}>
            <strong style={{ display: "block", color: message.role === "user" ? "#c4e5ff" : "#f5bd5c", fontSize: 11, marginBottom: 3 }}>{message.role === "user" ? "TU" : "DELUX AI"}</strong>
            {message.content}
          </div>
        ))}
        {busy && <div style={{ color: "#9db1c8", fontSize: 12 }}>DELUX AI analizează...</div>}
      </div>

      {error && <p role="alert" style={{ color: "#ffaaaa", fontSize: 12, margin: "9px 0" }}>{error} Verifică dacă serverul AI este configurat.</p>}
      <div style={{ display: "flex", gap: 8, marginTop: 10 }}>
        <textarea value={input} onChange={(e) => setInput(e.target.value)} onKeyDown={(e) => { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); void sendMessage(); } }} placeholder="Descrie simptomul, verificările efectuate sau întrebarea..." rows={2} style={{ ...field, flex: 1, resize: "vertical" }}/>
        <button disabled={busy || !input.trim()} onClick={() => void sendMessage()} style={{ ...sendButton, opacity: busy || !input.trim() ? .55 : 1 }}>Trimite</button>
      </div>
      <div style={{ color: "#8296ad", fontSize: 10, lineHeight: 1.4, marginTop: 9 }}>
        Răspunsurile AI pot conține erori. Confirmă codurile, valorile și procedurile în manualul exact al modelului. DELUX AI nu înlocuiește personalul autorizat.
      </div>
    </section>
  );
}

const fieldLabel: CSSProperties = { color: "#b9c9da", fontSize: 11, display: "flex", flexDirection: "column", gap: 5 };
const field: CSSProperties = { width: "100%", minWidth: 0, boxSizing: "border-box", padding: 10, borderRadius: 8, border: "1px solid #40536c", background: "#0d1929", color: "#fff", fontSize: 13 };
const smallButton: CSSProperties = { background: "#263951", color: "white", border: "1px solid #40536c", borderRadius: 8, padding: "7px 10px" };
const sendButton: CSSProperties = { background: "#176b50", color: "white", border: 0, borderRadius: 9, padding: "0 14px", fontWeight: 700 };
