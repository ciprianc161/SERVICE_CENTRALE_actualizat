
import React, { useMemo, useState } from "react";

type Model = {
  name: string;
  family: string;
  type: string;
  variants: string;
  description: string;
  acm: string;
  status: string;
  manual?: string;
};

type Fault = {
  code: string;
  title: string;
  causes: string;
  checks: string;
  applicability: string;
};

const models: Model[] = [
  { name: "VICTRIX TERA", family: "VICTRIX", type: "Condensare", variants: "24 / 28 / 32 kW, în funcție de generație", description: "Centrală murală în condensare pentru încălzire și ACM.", acm: "Preparare instant, la variantele combi.", status: "Verifică generația și codul de produs." },
  { name: "VICTRIX TERA V2", family: "VICTRIX", type: "Condensare", variants: "24 / 28 / 32 / 35 kW, după versiune", description: "Familie de centrale murale în condensare. Sunt disponibile versiuni pentru încălzire și ACM.", acm: "Instant sau configurație numai încălzire, după variantă.", status: "Documentație oficială disponibilă.", manual: "https://www.immergas.com/" },
  { name: "VICTRIX TERA V3", family: "VICTRIX", type: "Condensare", variants: "Variante în funcție de piață", description: "Generație nouă din familia TERA.", acm: "În funcție de model.", status: "Identificare după codul complet de produs." },
  { name: "VICTRIX OMNIA", family: "VICTRIX", type: "Condensare", variants: "24 / 28 / 35 kW, după versiune", description: "Centrală murală în condensare cu preparare instant ACM.", acm: "Instant.", status: "Documentație oficială disponibilă.", manual: "https://www.immergas.com/prodotto/3.028358/VICTRIX_OMNIA/" },
  { name: "VICTRIX OMNIA V2", family: "VICTRIX", type: "Condensare", variants: "20 kW încălzire / 26 kW ACM – versiunea documentată", description: "Centrală murală compactă în condensare, cu racorduri de tip DIN.", acm: "Instant; debit declarat 12,4 l/min la ΔT 30°C pentru varianta documentată.", status: "Documentație oficială disponibilă.", manual: "https://www.immergas.com/en/product/6798dfea1ed121567392ad16/VICTRIX_OMNIA_V2/" },
  { name: "VICTRIX EXTRA", family: "VICTRIX", type: "Condensare", variants: "Modele în funcție de generație", description: "Familie de centrale murale în condensare.", acm: "În funcție de versiune.", status: "Identificare după codul produsului." },
  { name: "VICTRIX EXTRA PLUS", family: "VICTRIX", type: "Condensare", variants: "Modele pentru încălzire și configurații cu boiler separat", description: "Centrală pentru încălzire, posibilitate de preparare ACM prin boiler extern.", acm: "Boiler separat, în configurația prevăzută.", status: "Identificare după codul produsului." },
  { name: "VICTRIX ZEUS", family: "VICTRIX", type: "Condensare cu acumulare", variants: "25 / 26 kW și alte generații", description: "Centrală cu rezervor de acumulare integrat.", acm: "Boiler integrat.", status: "Identificare după generație." },
  { name: "VICTRIX ZEUS SUPERIOR", family: "VICTRIX", type: "Condensare cu acumulare", variants: "25 / 30 / 35 kW, după generație", description: "Centrală în condensare cu acumulare ACM.", acm: "Boiler integrat.", status: "Identificare după generație." },
  { name: "VICTRIX MAIOR", family: "VICTRIX", type: "Condensare", variants: "TT / TT ErP / alte versiuni", description: "Familie de centrale murale în condensare.", acm: "În funcție de versiune.", status: "Identificare după codul produsului." },
  { name: "VICTRIX SUPERIOR", family: "VICTRIX", type: "Condensare", variants: "Modele și generații multiple", description: "Familie de centrale în condensare, cu variante constructive diferite.", acm: "În funcție de model.", status: "Identificare după codul produsului." },
  { name: "VICTRIX PRO", family: "VICTRIX", type: "Condensare", variants: "Modele pentru puteri mari și cascade", description: "Centrală pentru aplicații de putere mai mare și instalații complexe.", acm: "De regulă prin sistem extern.", status: "Identificare după codul produsului." },
  { name: "HERCULES", family: "HERCULES", type: "Condensare cu acumulare", variants: "Mai multe versiuni", description: "Sistem de încălzire cu acumulare ACM integrată sau configurații speciale.", acm: "În funcție de versiune.", status: "Identificare după codul produsului." },
  { name: "HERCULES SOLAR", family: "HERCULES", type: "Condensare și solar", variants: "25 și alte generații", description: "Sistem cu integrare solară termică.", acm: "Preparare ACM cu aport solar.", status: "Identificare după codul produsului." },
  { name: "NIKE", family: "NIKE", type: "Convențională", variants: "24 și alte versiuni", description: "Familie de centrale convenționale.", acm: "În funcție de model.", status: "Identificare după generație." },
  { name: "EOLO", family: "EOLO", type: "Convențională cu cameră etanșă", variants: "24 și alte versiuni", description: "Familie de centrale convenționale cu cameră etanșă și ventilator.", acm: "În funcție de model.", status: "Identificare după generație." },
  { name: "NIKE ECO", family: "NIKE", type: "Convențională", variants: "24 și alte versiuni", description: "Familie de centrale convenționale cu variante constructive diferite.", acm: "În funcție de model.", status: "Identificare după codul produsului." },
  { name: "AVIO", family: "AVIO", type: "Convențională", variants: "24 și alte versiuni", description: "Familie de centrale cu acumulare, în funcție de generație.", acm: "În funcție de versiune.", status: "Identificare după generație." },
  { name: "VICTRIX EXA", family: "VICTRIX", type: "Condensare", variants: "Modele în funcție de generație", description: "Familie de centrale murale în condensare.", acm: "În funcție de model.", status: "Identificare după codul produsului." },
  { name: "VICTRIX TERA PLUS V2", family: "VICTRIX", type: "Condensare", variants: "Versiuni numai încălzire și configurații cu boiler separat", description: "Centrală pentru încălzire, destinată și configurațiilor cu acumulare externă.", acm: "Boiler extern, unde este prevăzut.", status: "Identificare după codul produsului." }
];

const faults: Fault[] = [
  { code: "01", title: "Blocare aprindere", causes: "Lipsă alimentare gaz, aprindere nereușită, electrod, ionizare sau evacuare condens.", checks: "Verifică alimentarea, electrozii, evacuarea condensului și condițiile de aprindere conform manualului.", applicability: "Mai multe generații Immergas; confirmă semnificația în manualul modelului." },
  { code: "02", title: "Intervenție termostat de siguranță", causes: "Supraîncălzire, circulație insuficientă, pompă blocată sau aer în circuit.", checks: "Verifică debitul, pompa, aerisirea, filtrele și senzorii.", applicability: "Cod dependent de model și generație." },
  { code: "03", title: "Intervenție termostat gaze arse / evacuare", causes: "Temperatură gaze arse, evacuare necorespunzătoare sau protecție activată.", checks: "Verifică traseul de evacuare și elementele de protecție conform manualului.", applicability: "Mai ales la anumite generații convenționale; nu este universal." },
  { code: "04", title: "Contacte / protecție de siguranță", causes: "Contact de siguranță deschis sau componentă de protecție activată.", checks: "Verifică circuitul de siguranță conform schemei modelului.", applicability: "Cod dependent de generație." },
  { code: "05", title: "Senzor NTC tur", causes: "Senzor întrerupt, scurtcircuitat sau cablaj defect.", checks: "Măsoară senzorul conform tabelului producătorului și verifică mufa.", applicability: "Unele familii și generații." },
  { code: "06", title: "Senzor NTC ACM", causes: "Senzor ACM sau conexiune electrică defectă.", checks: "Verifică senzorul și cablajul, dacă modelul îl utilizează.", applicability: "Modele cu preparare ACM și senzor dedicat." },
  { code: "10", title: "Presiune insuficientă în instalație", causes: "Presiune scăzută, pierderi, vas de expansiune sau senzor.", checks: "Verifică manometrul, pierderile și senzorul de presiune.", applicability: "Cod prezent la anumite generații Immergas." },
  { code: "11", title: "Presostat fum / evacuare", causes: "Presostat, ventilator, tuburi de presiune sau evacuare.", checks: "Verifică traseul de evacuare și componentele conform manualului.", applicability: "Unele centrale convenționale cu cameră etanșă." },
  { code: "12", title: "Senzor boiler / acumulare", causes: "Senzor de temperatură sau cablaj, dacă există boiler.", checks: "Verifică senzorul și conexiunile.", applicability: "Numai la configurațiile care folosesc acest senzor." },
  { code: "15", title: "Eroare configurație / electronică", causes: "Parametri, conexiuni sau placă electronică.", checks: "Verifică identificarea aparatului și documentația plăcii.", applicability: "Cod dependent de model." },
  { code: "16", title: "Ventilator", causes: "Ventilator blocat, cablaj, semnal de turație sau placă.", checks: "Verifică ventilatorul și conexiunile conform procedurii de service.", applicability: "Unele modele cu ventilator." },
  { code: "20", title: "Flacără parazită", causes: "Semnal de ionizare prezent când nu este comandată arderea.", checks: "Verificare de service autorizat a detecției flăcării și vanei de gaz.", applicability: "Unele generații." },
  { code: "27", title: "Circulație insuficientă", causes: "Aer în instalație, pompă, filtru înfundat sau debit insuficient.", checks: "Verifică pompa, filtrele, aerisirea și robinetele instalației.", applicability: "Unele familii și generații." },
  { code: "31", title: "Comunicație regulator / telecomandă", causes: "Cablu, conexiune sau dispozitiv de comandă.", checks: "Verifică magistrala și compatibilitatea regulatorului.", applicability: "Modele cu regulator compatibil." },
  { code: "37", title: "Tensiune de alimentare necorespunzătoare", causes: "Alimentare electrică instabilă sau în afara limitelor.", checks: "Verifică tensiunea și conexiunile de alimentare.", applicability: "Unele generații." },
  { code: "38", title: "Pierdere semnal flacără", causes: "Alimentare gaz, ionizare, împământare sau evacuare.", checks: "Verifică sistemul de ardere conform manualului.", applicability: "Unele generații." },
  { code: "43", title: "Blocare după pierderi repetate de flacără", causes: "Alimentare gaz instabilă, ionizare sau evacuare.", checks: "Verifică alimentarea, evacuarea și sistemul de detecție.", applicability: "Unele generații." },
  { code: "45", title: "Diferență temperatură / circulație", causes: "Debit redus, pompă sau schimbător cu depuneri.", checks: "Verifică circulația și starea circuitului hidraulic.", applicability: "Unele modele; confirmă în manual." }
];

const parts = [
  ["Schimbător primar", "Transferă căldura către agentul termic."],
  ["Arzător", "Asigură arderea amestecului gaz-aer."],
  ["Ventilator", "Asigură aerul de combustie și evacuarea gazelor arse."],
  ["Vană de gaz", "Controlează alimentarea cu gaz."],
  ["Pompă circulație", "Asigură circulația agentului termic."],
  ["Vas expansiune", "Preia dilatarea agentului termic."],
  ["Senzor NTC tur", "Măsoară temperatura agentului termic pe tur."],
  ["Senzor NTC retur", "Măsoară temperatura agentului termic pe retur."],
  ["Senzor presiune", "Monitorizează presiunea instalației."],
  ["Electrod aprindere", "Produce scânteia de aprindere."],
  ["Electrod ionizare", "Detectează prezența flăcării."],
  ["Placă electronică", "Controlează funcționarea centralei."],
  ["Sifon condens", "Colectează și evacuează condensul."],
  ["Schimbător ACM", "Prepară apa caldă la modelele cu schimbător în plăci."],
  ["Supapă cu trei căi", "Comută între încălzire și ACM, unde este prevăzută."],
  ["Vas acumulare", "Stochează ACM la modelele cu boiler integrat."],
  ["Senzor boiler", "Monitorizează temperatura acumulării."],
  ["Presostat aer", "Verifică diferența de presiune la anumite modele."],
  ["Termostat siguranță", "Protejează aparatul împotriva supraîncălzirii."],
  ["Debitmetru ACM", "Detectează cererea de apă caldă, unde este prevăzut."]
];

type Tab = "Prezentare" | "Coduri eroare" | "Diagnostic" | "Componente" | "Scheme" | "Manuale" | "Service";

export default function Immergas() {
  const [selected, setSelected] = useState<Model | null>(null);
  const [tab, setTab] = useState<Tab>("Prezentare");
  const [search, setSearch] = useState("");
  const [fault, setFault] = useState(faults[0]);
  const [symptoms, setSymptoms] = useState<string[]>([]);
  const [client, setClient] = useState("");
  const [phone, setPhone] = useState("");
  const [serial, setSerial] = useState("");
  const [pressure, setPressure] = useState("");
  const [notes, setNotes] = useState("");
  const [report, setReport] = useState("");

  const filteredModels = useMemo(() =>
    models.filter(m => `${m.name} ${m.family} ${m.variants}`.toLowerCase().includes(search.toLowerCase())),
    [search]);

  const filteredFaults = useMemo(() =>
    faults.filter(f => `${f.code} ${f.title} ${f.causes}`.toLowerCase().includes(search.toLowerCase())),
    [search]);

  const filteredParts = useMemo(() =>
    parts.filter(p => `${p[0]} ${p[1]}`.toLowerCase().includes(search.toLowerCase())),
    [search]);

  const tabs: Tab[] = ["Prezentare", "Coduri eroare", "Diagnostic", "Componente", "Scheme", "Manuale", "Service"];

  const input: React.CSSProperties = {
    width: "100%", boxSizing: "border-box", padding: 12, marginBottom: 9,
    border: "1px solid #87909b", borderRadius: 9, background: "transparent", color: "inherit"
  };

  const card: React.CSSProperties = {
    width: "100%", padding: 13, border: "1px solid #87909b",
    borderRadius: 11, background: "transparent", color: "inherit", textAlign: "left"
  };

  const action: React.CSSProperties = {
    ...card, background: "#236b59", color: "white", border: 0, textAlign: "center", fontWeight: 700
  };

  function toggleSymptom(s: string) {
    setSymptoms(old => old.includes(s) ? old.filter(x => x !== s) : [...old, s]);
  }

  function createReport() {
    const value = `FIȘĂ SERVICE IMMERGAS
Model: ${selected?.name || ""}
Variantă: ${selected?.variants || ""}
Client: ${client}
Telefon: ${phone}
Serie / cod produs: ${serial}
Presiune: ${pressure} bar
Simptome: ${symptoms.join(", ")}
Cod eroare: ${fault.code} – ${fault.title}
Observații: ${notes}`;
    setReport(value);
    if (navigator.clipboard?.writeText) navigator.clipboard.writeText(value).catch(() => {});
  }

  return (
    <div style={{ display: "grid", gap: 13, color: "inherit" }}>
      <div style={{ padding: 18, borderRadius: 15, background: "#183d35", color: "white" }}>
        <div style={{ fontSize: 11, opacity: .8 }}>BAZĂ DE DATE TEHNICĂ</div>
        <h2 style={{ fontSize: 26, margin: "5px 0" }}>IMMERGAS</h2>
        <div style={{ fontSize: 13 }}>Catalog modele • diagnostic • componente • documentație</div>
        <div style={{ fontSize: 11, opacity: .8, marginTop: 8 }}>Modul offline cu linkuri online opționale.</div>
      </div>

      {!selected ? <>
        <h3>Familii și modele</h3>
        <input style={input} value={search} onChange={e => setSearch(e.target.value)} placeholder="Caută model sau familie..." />
        {filteredModels.map(m => (
          <button key={m.name} style={card} onClick={() => { setSelected(m); setTab("Prezentare"); setSearch(""); }}>
            <strong style={{ fontSize: 16 }}>{m.name}</strong>
            <div style={{ fontSize: 12, opacity: .75, marginTop: 4 }}>{m.type} • {m.variants}</div>
            <div style={{ fontSize: 13, marginTop: 7 }}>{m.description}</div>
            <div style={{ fontSize: 11, color: "#35ad8c", marginTop: 8 }}>{m.status} → Deschide fișa</div>
          </button>
        ))}
      </> : <>
        <button style={{ ...card, width: "auto" }} onClick={() => { setSelected(null); setSearch(""); }}>← Înapoi la modele</button>
        <div style={{ padding: 15, borderRadius: 12, border: "1px solid #23866d" }}>
          <div style={{ fontSize: 11, opacity: .7 }}>FIȘĂ TEHNICĂ IMMERGAS</div>
          <h2 style={{ margin: "5px 0" }}>{selected.name}</h2>
          <div style={{ fontSize: 13, opacity: .8 }}>{selected.type} • {selected.variants}</div>
        </div>

        <div style={{ display: "flex", overflowX: "auto", gap: 7, paddingBottom: 5 }}>
          {tabs.map(t => <button key={t} onClick={() => { setTab(t); setSearch(""); }} style={{
            flexShrink: 0, padding: "9px 12px", borderRadius: 20,
            border: "1px solid #87909b", background: tab === t ? "#236b59" : "transparent",
            color: tab === t ? "white" : "inherit"
          }}>{t}</button>)}
        </div>

        {tab === "Prezentare" && <>
          <Info title="Descriere" value={selected.description} />
          <Info title="Familie" value={selected.family} />
          <Info title="Tip centrală" value={selected.type} />
          <Info title="Variante constructive" value={selected.variants} />
          <Info title="Preparare ACM" value={selected.acm} />
          <Info title="Documentație" value={selected.status} />
          <Info title="Identificare obligatorie" value="Notează codul complet de produs, seria, puterea și generația de pe eticheta aparatului. Componentele și codurile de eroare pot diferi chiar în aceeași familie." />
          <button style={action} onClick={() => setTab("Coduri eroare")}>Deschide codurile de eroare →</button>
        </>}

        {tab === "Coduri eroare" && <>
          <h3>Coduri de eroare</h3>
          <input style={input} value={search} onChange={e => setSearch(e.target.value)} placeholder="Caută cod sau simptom..." />
          {filteredFaults.map(f => <button key={f.code} style={{ ...card, border: fault.code === f.code ? "2px solid #23866d" : card.border }} onClick={() => setFault(f)}>
            <strong>{f.code}</strong> – {f.title}
          </button>)}
          <div style={{ padding: 14, borderRadius: 11, background: "rgba(128,128,128,.12)" }}>
            <h3>{fault.code} – {fault.title}</h3>
            <p><strong>Cauze posibile:</strong> {fault.causes}</p>
            <p><strong>Verificări:</strong> {fault.checks}</p>
            <p><strong>Aplicabilitate:</strong> {fault.applicability}</p>
            <p style={{ fontSize: 11, opacity: .7 }}>Atenție: lista este orientativă și nu trebuie tratată ca tabel universal pentru toate generațiile Immergas. Confirmă codul în manualul modelului exact.</p>
          </div>
        </>}

        {tab === "Diagnostic" && <>
          <h3>Diagnostic după simptome</h3>
          {["Centrala nu pornește", "Nu produce apă caldă", "Nu încălzește", "Presiunea scade", "Presiunea crește", "Pompa nu funcționează", "Ventilatorul nu pornește", "Nu apare flacăra", "Flacăra se stinge", "Pierdere de apă", "Zgomote în instalație", "Condensul nu se evacuează"].map(s => (
            <label key={s} style={{ display: "flex", gap: 9, padding: 8, alignItems: "center" }}>
              <input type="checkbox" checked={symptoms.includes(s)} onChange={() => toggleSymptom(s)} />{s}
            </label>
          ))}
          <div style={{ padding: 12, background: "rgba(128,128,128,.12)", borderRadius: 10 }}>
            <strong>Simptome selectate: {symptoms.length}</strong>
            <p style={{ fontSize: 13 }}>{symptoms.join(" • ") || "Selectează simptomele observate."}</p>
          </div>
          <button style={action} onClick={() => setTab("Coduri eroare")}>Consultă codurile de eroare</button>
          <p style={{ fontSize: 11, opacity: .7 }}>Simptomele nu confirmă automat defectul unei componente.</p>
        </>}

        {tab === "Componente" && <>
          <h3>Catalog componente</h3>
          <input style={input} value={search} onChange={e => setSearch(e.target.value)} placeholder="Caută componentă..." />
          {filteredParts.map(p => <div key={p[0]} style={{ padding: 12, borderBottom: "1px solid #87909b" }}>
            <strong>{p[0]}</strong><div style={{ fontSize: 13, marginTop: 4 }}>{p[1]}</div>
          </div>)}
          <p style={{ fontSize: 11, opacity: .7 }}>Codurile OEM ale pieselor trebuie stabilite după codul complet de produs și seria aparatului.</p>
        </>}

        {tab === "Scheme" && <>
          <h3>Schemă hidraulică funcțională</h3>
          <p style={{ fontSize: 11, opacity: .7 }}>Reprezentare conceptuală, nu desen OEM Immergas.</p>
          <div style={{ background: "white", borderRadius: 10, padding: 8 }}>
            <svg viewBox="0 0 320 390" width="100%">
              <rect x="40" y="10" width="240" height="370" rx="12" fill="#edf2f3" stroke="#263b45" strokeWidth="2"/>
              {["Arzător","Schimbător primar","Pompă circulație","Distribuție tur-retur","Circuit încălzire"].map((v,i) => {
                const y = 30 + i*68;
                return <g key={v}><rect x="80" y={y} width="160" height="42" rx="5" fill="#d9e5ed" stroke="#263b45"/><text x="160" y={y+26} textAnchor="middle" fontSize="11" fill="#172b35">{v}</text>{i<4 && <path d={`M160 ${y+42} V${y+68}`} stroke="#287baf" strokeWidth="3"/>}</g>;
              })}
            </svg>
          </div>
          <h3>Schemă electrică funcțională</h3>
          <div style={{ background: "white", borderRadius: 10, padding: 8 }}>
            <svg viewBox="0 0 320 300" width="100%">
              <rect x="85" y="10" width="150" height="40" rx="5" fill="#d5e5ec" stroke="#263b45"/>
              <text x="160" y="35" textAnchor="middle" fontSize="12" fill="#172b35">Alimentare</text>
              <path d="M160 50 V75" stroke="#263b45" strokeWidth="2"/>
              <rect x="85" y="75" width="150" height="45" rx="5" fill="#d9ead5" stroke="#263b45"/>
              <text x="160" y="102" textAnchor="middle" fontSize="12" fill="#172b35">Placă electronică</text>
              {["Ventilator","Pompă","Vană gaz","Electrozi","Senzori NTC","Senzor presiune"].map((v,i) => {
                const x = i%2===0 ? 5 : 165;
                const y = 145 + Math.floor(i/2)*48;
                return <g key={v}><path d={`M${x+75} ${y+15} L${i%2===0?85:235} ${y+15}`} stroke="#263b45"/><rect x={x} y={y} width="150" height="30" rx="4" fill="#edf2f3" stroke="#263b45"/><text x={x+75} y={y+19} textAnchor="middle" fontSize="11" fill="#172b35">{v}</text></g>;
              })}
            </svg>
          </div>
          <p style={{ fontSize: 12, color: "#b45b25" }}>Schemele sunt conceptuale, nu scheme electrice originale. Nu conțin borne sau pini reali. Pentru intervenții folosește schema OEM a codului exact de produs.</p>
        </>}

        {tab === "Manuale" && <>
          <h3>Documentație Immergas</h3>
          {selected.manual && <a href={selected.manual} target="_blank" rel="noreferrer" style={{ ...card, display: "block", textDecoration: "none", marginBottom: 9 }}>Documentație pentru {selected.name} ↗</a>}
          <a href="https://www.immergas.com/" target="_blank" rel="noreferrer" style={{ ...card, display: "block", textDecoration: "none", marginBottom: 9 }}>Portal oficial Immergas ↗</a>
          <a href="https://www.immergas.com/en/optionals/" target="_blank" rel="noreferrer" style={{ ...card, display: "block", textDecoration: "none", marginBottom: 9 }}>Catalog accesorii și compatibilități ↗</a>
          <p style={{ fontSize: 12 }}>Linkurile necesită internet. Pentru acces offline, PDF-urile oficiale trebuie descărcate și adăugate local în proiect.</p>
        </>}

        {tab === "Service" && <>
          <h3>Fișă intervenție</h3>
          <input style={input} placeholder="Nume client" value={client} onChange={e => setClient(e.target.value)} />
          <input style={input} placeholder="Telefon" value={phone} onChange={e => setPhone(e.target.value)} />
          <input style={input} placeholder="Cod produs / serie" value={serial} onChange={e => setSerial(e.target.value)} />
          <input style={input} placeholder="Presiune instalație (bar)" value={pressure} onChange={e => setPressure(e.target.value)} />
          <select style={input} value={fault.code} onChange={e => setFault(faults.find(f => f.code === e.target.value) || faults[0])}>
            {faults.map(f => <option key={f.code} value={f.code}>{f.code} – {f.title}</option>)}
          </select>
          <textarea style={{ ...input, minHeight: 100 }} placeholder="Constatări și lucrări efectuate..." value={notes} onChange={e => setNotes(e.target.value)} />
          <button style={action} onClick={createReport}>Generează și copiază fișa</button>
          {report && <pre style={{ whiteSpace: "pre-wrap", padding: 12, borderRadius: 10, background: "rgba(128,128,128,.12)", fontSize: 12 }}>{report}</pre>}
        </>}
      </>}
    </div>
  );
}

function Info({ title, value }: { title: string; value: string }) {
  return <div style={{ padding: 13, border: "1px solid #87909b", borderRadius: 10 }}>
    <strong>{title}</strong>
    <div style={{ fontSize: 13, marginTop: 5, lineHeight: 1.5 }}>{value}</div>
  </div>;
}
