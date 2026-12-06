
import React, { useMemo, useState } from "react";

type Model = {
  name: string;
  family: string;
  versions: string;
  type: string;
  description: string;
  manual?: string;
  status: string;
};

type Fault = {
  code: string;
  title: string;
  causes: string;
  checks: string;
  families: string;
  source: string;
};

const models: Model[] = [
  { name: "ecoTEC plus", family: "ecoTEC", versions: "VU / VUW", type: "Condensare", description: "Centrală murală în condensare. Variante numai încălzire și variante cu preparare ACM.", manual: "https://www.vaillant.com.ro/api/download/document/ro/1440597.pdf", status: "Documentație oficială disponibilă" },
  { name: "ecoTEC pro", family: "ecoTEC", versions: "VU / VUW", type: "Condensare", description: "Centrală murală în condensare, în mai multe generații și puteri.", status: "Identificare după codul produsului" },
  { name: "ecoTEC pure", family: "ecoTEC", versions: "VUW 236/7-2, VUW 286/7-2", type: "Condensare", description: "Centrală murală cu preparare instant de ACM.", manual: "https://www.vaillant.com.ro/produse/ecotec-pure/", status: "Documentație oficială disponibilă" },
  { name: "ecoTEC intro", family: "ecoTEC", versions: "VUW 24/28 AS/2-1", type: "Condensare", description: "Centrală murală cu preparare instant ACM.", manual: "https://www.vaillant.com.ro/api/download/product/ro/_ecotec-intro_1489881.pdf", status: "Documentație oficială disponibilă" },
  { name: "ecoTEC exclusive", family: "ecoTEC", versions: "VU / VUW – după generație", type: "Condensare", description: "Familie premium de centrale murale. Variantele depind de piață și generație.", status: "Identificare după codul produsului" },
  { name: "atmoTEC", family: "atmoTEC", versions: "VC / VUW", type: "Atmosferică", description: "Familie de centrale cu evacuare prin tiraj natural.", status: "Documentație în funcție de generație" },
  { name: "turboTEC", family: "turboTEC", versions: "VC / VUW", type: "Cameră etanșă", description: "Familie de centrale convenționale cu ventilator.", status: "Documentație în funcție de generație" },
  { name: "ecoCOMPACT", family: "ecoCOMPACT", versions: "VSC / VCC – după generație", type: "Condensare", description: "Centrală compactă cu acumulare integrată, în funcție de model.", status: "Identificare după codul produsului" },
  { name: "ecoVIT", family: "ecoVIT", versions: "VK – după generație", type: "Condensare", description: "Centrală de pardoseală în condensare.", status: "Identificare după codul produsului" },
  { name: "ecoFIT plus", family: "ecoFIT", versions: "VU / VUW – după generație", type: "Condensare", description: "Familie de centrale murale în condensare.", status: "Identificare după codul produsului" },
  { name: "ecoFIT pure", family: "ecoFIT", versions: "VU / VUW – după generație", type: "Condensare", description: "Familie de centrale compacte în condensare.", status: "Identificare după codul produsului" },
  { name: "ecoTEC plus VU 48–65 kW", family: "ecoTEC", versions: "VU", type: "Condensare", description: "Variante de putere mai mare, numai încălzire.", manual: "https://www.vaillant.com.ro/api/download/product/ro/_ecotec-plus-vu-48---65-kw_299604.pdf", status: "Documentație oficială disponibilă" }
];

const faults: Fault[] = [
  { code: "F.00", title: "Întrerupere senzor tur", causes: "Senzor NTC tur, mufă sau cablaj întrerupt.", checks: "Verifică senzorul, conectorul și cablajul conform manualului.", families: "Unele generații ecoTEC", source: "Cod dependent de generație" },
  { code: "F.01", title: "Întrerupere senzor retur", causes: "NTC retur sau conexiune întreruptă.", checks: "Verifică senzorul și cablajul.", families: "Unele generații ecoTEC", source: "Cod dependent de generație" },
  { code: "F.10", title: "Scurtcircuit senzor tur", causes: "Senzor NTC sau cablu în scurtcircuit.", checks: "Măsoară senzorul conform tabelului tehnic al modelului.", families: "Unele generații ecoTEC", source: "Cod dependent de generație" },
  { code: "F.11", title: "Scurtcircuit senzor retur", causes: "NTC retur sau cablaj defect.", checks: "Verifică senzorul și izolația cablului.", families: "Unele generații ecoTEC", source: "Cod dependent de generație" },
  { code: "F.20", title: "Oprire de siguranță la temperatură", causes: "Supraîncălzire, debit insuficient sau protecție termică.", checks: "Verifică circulația, pompa, aerisirea și senzorii.", families: "Unele generații ecoTEC", source: "Cod dependent de generație" },
  { code: "F.22 / F.022", title: "Presiune insuficientă / lipsă apă", causes: "Presiune mică, lipsă apă, pierderi, senzor de presiune sau pompă.", checks: "Compară presiunea reală cu afișajul; verifică pierderile, pompa și senzorul.", families: "Mai multe generații ecoTEC și alte familii", source: "Documentație oficială ecoTEC plus și intro" },
  { code: "F.23 / F.023", title: "Diferență prea mare între tur și retur", causes: "Pompă blocată, aer în instalație, debit redus sau senzori inversați.", checks: "Verifică circulația, aerisirea și poziția senzorilor.", families: "Unele generații ecoTEC", source: "Documentație oficială ecoTEC intro" },
  { code: "F.24 / F.024", title: "Creștere prea rapidă a temperaturii", causes: "Debit insuficient, pompă sau aer în circuit.", checks: "Verifică pompa, filtrul și circulația agentului termic.", families: "Unele generații ecoTEC", source: "Cod dependent de generație" },
  { code: "F.25 / F.025", title: "Temperatură gaze arse prea mare", causes: "Limitator gaze arse, cablaj sau evacuare.", checks: "Verifică protecțiile și evacuarea conform manualului.", families: "Unele generații", source: "Documentație oficială ecoTEC intro" },
  { code: "F.26", title: "Defecțiune armătură gaz", causes: "Vană de gaz, cablaj sau comandă electronică.", checks: "Diagnostic electric și de service autorizat.", families: "Unele generații ecoTEC", source: "Cod dependent de generație" },
  { code: "F.27", title: "Semnal de flacără necorespunzător", causes: "Umiditate pe placă, vană de gaz neetanșă sau detecție flacără.", checks: "Verifică sistemul de ionizare și componentele de siguranță.", families: "Unele generații ecoTEC", source: "Documentație oficială ecoTEC intro" },
  { code: "F.28 / F.028", title: "Aprindere fără succes", causes: "Alimentare gaz, presiune gaz, aprindere, ionizare, împământare sau condens.", checks: "Verifică alimentarea și componentele conform procedurii producătorului.", families: "Mai multe generații Vaillant", source: "Documentație oficială ecoTEC plus și intro" },
  { code: "F.29 / F.029", title: "Flacăra se stinge în funcționare", causes: "Alimentare gaz instabilă, evacuare, condens sau împământare.", checks: "Verifică alimentarea și evacuarea conform manualului.", families: "Mai multe generații ecoTEC", source: "Cod dependent de generație" },
  { code: "F.32", title: "Defecțiune ventilator", causes: "Ventilator, cablaj sau comandă electronică.", checks: "Verifică ventilatorul și conexiunile conform documentației.", families: "Unele generații ecoTEC", source: "Cod dependent de generație" },
  { code: "F.42", title: "Rezistență de codare", causes: "Rezistență de codare sau conexiune defectă.", checks: "Verifică valoarea și conexiunile conform schemei modelului.", families: "Unele generații ecoTEC", source: "Cod dependent de generație" },
  { code: "F.49", title: "Comunicație eBUS", causes: "Scurtcircuit, suprasarcină sau conexiune defectă.", checks: "Verifică magistrala și dispozitivele conectate.", families: "Unele generații", source: "Cod dependent de generație" },
  { code: "F.73", title: "Semnal senzor presiune prea slab", causes: "Senzor, cablaj sau presiune insuficientă.", checks: "Compară presiunea reală cu valoarea afișată.", families: "Unele generații ecoTEC", source: "Cod dependent de generație" },
  { code: "F.74", title: "Semnal senzor presiune prea puternic", causes: "Senzor de presiune sau conexiune defectă.", checks: "Verifică senzorul și cablajul.", families: "Unele generații ecoTEC", source: "Cod dependent de generație" },
  { code: "F.75", title: "Nu este detectată creșterea presiunii la pornirea pompei", causes: "Pompă, senzor presiune, aer în instalație sau vas de expansiune.", checks: "Verifică presiunea, pompa, senzorul și aerisirea.", families: "Mai multe generații ecoTEC", source: "Documentație Vaillant – verifică versiunea exactă" },
  { code: "F.281", title: "Flacăra se stinge în perioada de stabilizare", causes: "Problemă de stabilizare a arderii sau de alimentare.", checks: "Consultă procedura de diagnostic specifică modelului.", families: "Unele generații ecoTEC intro", source: "Documentație oficială ecoTEC intro" }
];

const components = [
  ["Schimbător primar", "Transferă căldura către agentul termic."],
  ["Arzător", "Asigură arderea amestecului gaz-aer."],
  ["Ventilator", "Asigură aerul de combustie și evacuarea."],
  ["Vană de gaz", "Reglează alimentarea cu gaz."],
  ["Pompă circulație", "Asigură circulația agentului termic."],
  ["Vas expansiune", "Preia dilatarea agentului termic."],
  ["Senzor NTC tur", "Măsoară temperatura pe tur."],
  ["Senzor NTC retur", "Măsoară temperatura pe retur."],
  ["Senzor presiune", "Monitorizează presiunea circuitului."],
  ["Electrod aprindere", "Produce scânteia de aprindere."],
  ["Electrod ionizare", "Confirmă prezența flăcării."],
  ["Placă electronică", "Coordonează funcționarea centralei."],
  ["Sifon condens", "Colectează și evacuează condensul."],
  ["Schimbător ACM", "Prepară ACM la variantele care îl utilizează."],
  ["Supapă cu trei căi", "Comută între încălzire și ACM, unde este prevăzută."],
  ["Limitator temperatură", "Asigură protecția la supraîncălzire."],
  ["Senzor gaze arse", "Monitorizează temperatura gazelor arse, unde este prevăzut."],
  ["Debitmetru ACM", "Detectează cererea de apă caldă, unde este prevăzut."],
  ["Schimbător acumulare", "Asigură transferul termic către acumulator, la modelele cu boiler."]
];

type Tab = "Prezentare" | "Coduri eroare" | "Diagnostic" | "Componente" | "Scheme" | "Manuale" | "Service";

export default function Vaillant() {
  const [selected, setSelected] = useState<Model | null>(null);
  const [tab, setTab] = useState<Tab>("Prezentare");
  const [search, setSearch] = useState("");
  const [fault, setFault] = useState<Fault>(faults[0]);
  const [symptoms, setSymptoms] = useState<string[]>([]);
  const [client, setClient] = useState("");
  const [phone, setPhone] = useState("");
  const [serial, setSerial] = useState("");
  const [pressure, setPressure] = useState("");
  const [notes, setNotes] = useState("");
  const [report, setReport] = useState("");

  const filteredFaults = useMemo(() =>
    faults.filter(f => `${f.code} ${f.title} ${f.causes}`.toLowerCase().includes(search.toLowerCase())),
    [search]);

  const filteredParts = useMemo(() =>
    components.filter(c => `${c[0]} ${c[1]}`.toLowerCase().includes(search.toLowerCase())),
    [search]);

  const filteredModels = useMemo(() =>
    models.filter(m => `${m.name} ${m.versions} ${m.type}`.toLowerCase().includes(search.toLowerCase())),
    [search]);

  const tabs: Tab[] = ["Prezentare", "Coduri eroare", "Diagnostic", "Componente", "Scheme", "Manuale", "Service"];

  const input: React.CSSProperties = {
    width: "100%", boxSizing: "border-box", padding: 12, marginBottom: 9,
    border: "1px solid #87909b", borderRadius: 9, background: "transparent", color: "inherit"
  };

  const card: React.CSSProperties = {
    padding: 13, border: "1px solid #87909b", borderRadius: 11,
    background: "transparent", color: "inherit", textAlign: "left", width: "100%"
  };

  const action: React.CSSProperties = {
    ...card, background: "#236b59", color: "white", border: 0,
    textAlign: "center", fontWeight: 700
  };

  function toggleSymptom(s: string) {
    setSymptoms(old => old.includes(s) ? old.filter(x => x !== s) : [...old, s]);
  }

  function createReport() {
    const value = `FIȘĂ SERVICE VAILLANT
Model: ${selected?.name || ""}
Variantă: ${selected?.versions || ""}
Client: ${client}
Telefon: ${phone}
Cod produs / serie: ${serial}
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
        <h2 style={{ fontSize: 26, margin: "5px 0" }}>VAILLANT</h2>
        <div style={{ fontSize: 13 }}>Catalog modele • diagnostic • componente • documentație</div>
        <div style={{ fontSize: 11, marginTop: 8, opacity: .8 }}>Versiune offline cu resurse online opționale</div>
      </div>

      {!selected ? <>
        <h3>Toate familiile incluse</h3>
        <input style={input} value={search} onChange={e => setSearch(e.target.value)} placeholder="Caută model sau familie..." />
        {filteredModels.map(m => (
          <button key={m.name} style={card} onClick={() => { setSelected(m); setTab("Prezentare"); setSearch(""); }}>
            <strong style={{ fontSize: 16 }}>{m.name}</strong>
            <div style={{ fontSize: 12, opacity: .75, marginTop: 4 }}>{m.type} • {m.versions}</div>
            <div style={{ fontSize: 13, marginTop: 7 }}>{m.description}</div>
            <div style={{ fontSize: 11, color: "#35ad8c", marginTop: 8 }}>{m.status} → Deschide fișa</div>
          </button>
        ))}
        <p style={{ fontSize: 11, opacity: .7 }}>Lista cuprinde familii și variante constructive. Nu toate variantele au aceeași placă, componente sau coduri de eroare.</p>
      </> : <>
        <button style={{ ...card, width: "auto", justifySelf: "start" }} onClick={() => { setSelected(null); setSearch(""); }}>← Înapoi la toate modelele</button>
        <div style={{ padding: 15, border: "1px solid #23866d", borderRadius: 12 }}>
          <div style={{ fontSize: 11, opacity: .7 }}>FIȘĂ TEHNICĂ</div>
          <h2 style={{ margin: "5px 0" }}>{selected.name}</h2>
          <div style={{ fontSize: 13, opacity: .8 }}>{selected.type} • {selected.versions}</div>
        </div>

        <div style={{ display: "flex", overflowX: "auto", gap: 7, paddingBottom: 5 }}>
          {tabs.map(t => <button key={t} onClick={() => { setTab(t); setSearch(""); }} style={{
            flexShrink: 0, borderRadius: 20, padding: "9px 12px",
            border: "1px solid #87909b", background: tab === t ? "#236b59" : "transparent",
            color: tab === t ? "white" : "inherit"
          }}>{t}</button>)}
        </div>

        {tab === "Prezentare" && <>
          <Info title="Descriere" value={selected.description} />
          <Info title="Familie" value={selected.family} />
          <Info title="Variante" value={selected.versions} />
          <Info title="Identificare obligatorie" value="Notează codul complet de produs, seria, puterea, tipul de gaz și generația de pe eticheta aparatului. Fără aceste date nu se poate confirma compatibilitatea pieselor și schemelor." />
          <Info title="Stare documentație" value={selected.status} />
          <Info title="Regulă de service" value="Nu aplica automat proceduri sau coduri de la altă generație. Verifică întotdeauna documentul aferent codului complet de produs." />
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
            <p><strong>Familii indicate:</strong> {fault.families}</p>
            <p style={{ fontSize: 11, opacity: .7 }}>Sursă / aplicabilitate: {fault.source}. Confirmă codul în manualul exact al centralei.</p>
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
            <p style={{ fontSize: 13 }}>{symptoms.join(" • ") || "Nu ai selectat simptome."}</p>
          </div>
          <button style={action} onClick={() => setTab("Coduri eroare")}>Consultă codurile de eroare</button>
          <p style={{ fontSize: 11, opacity: .7 }}>Instrumentul organizează simptomele; nu confirmă automat defectul unei piese.</p>
        </>}

        {tab === "Componente" && <>
          <h3>Catalog componente</h3>
          <input style={input} value={search} onChange={e => setSearch(e.target.value)} placeholder="Caută componentă..." />
          {filteredParts.map(p => <div key={p[0]} style={{ padding: 12, borderBottom: "1px solid #87909b" }}>
            <strong>{p[0]}</strong><div style={{ fontSize: 13, marginTop: 4 }}>{p[1]}</div>
          </div>)}
          <p style={{ fontSize: 11, opacity: .7 }}>Lista este funcțională și orientativă. Codurile OEM ale pieselor trebuie stabilite după seria și codul produsului.</p>
        </>}

        {tab === "Scheme" && <>
          <h3>Schemă hidraulică funcțională</h3>
          <p style={{ fontSize: 11, opacity: .7 }}>Reprezentare conceptuală, nu desen OEM.</p>
          <div style={{ background: "white", padding: 8, borderRadius: 10 }}>
            <svg viewBox="0 0 320 390" width="100%">
              <rect x="40" y="10" width="240" height="370" rx="12" fill="#edf2f3" stroke="#263b45" strokeWidth="2"/>
              {[
                ["Arzător",35],["Schimbător primar",100],["Pompă",165],["Distribuție tur / retur",230],["Circuit încălzire",295]
              ].map(([name,y]) => <g key={String(name)}>
                <rect x="85" y={Number(y)} width="150" height="40" rx="5" fill="#d9e5ed" stroke="#263b45"/>
                <text x="160" y={Number(y)+24} textAnchor="middle" fontSize="11" fill="#172b35">{name}</text>
              </g>)}
              <path d="M160 75 V100 M160 140 V165 M160 205 V230 M160 270 V295" stroke="#287baf" strokeWidth="3"/>
            </svg>
          </div>
          <h3>Schemă electrică funcțională</h3>
          <div style={{ background: "white", padding: 8, borderRadius: 10 }}>
            <svg viewBox="0 0 320 300" width="100%">
              <rect x="85" y="10" width="150" height="40" rx="5" fill="#d5e5ec" stroke="#263b45"/>
              <text x="160" y="35" textAnchor="middle" fontSize="12" fill="#172b35">Alimentare</text>
              <path d="M160 50 V75" stroke="#263b45" strokeWidth="2"/>
              <rect x="85" y="75" width="150" height="45" rx="5" fill="#d9ead5" stroke="#263b45"/>
              <text x="160" y="102" textAnchor="middle" fontSize="12" fill="#172b35">Placă electronică</text>
              {["Ventilator","Pompă","Vană gaz","Electrozi","Senzori","Presiune"].map((v,i) => {
                const x = i%2===0 ? 5 : 165;
                const y = 145 + Math.floor(i/2)*48;
                return <g key={v}><path d={`M${x+75} ${y+15} L${i%2===0?85:235} ${y+15}`} stroke="#263b45"/><rect x={x} y={y} width="150" height="30" rx="4" fill="#edf2f3" stroke="#263b45"/><text x={x+75} y={y+19} textAnchor="middle" fontSize="11" fill="#172b35">{v}</text></g>;
              })}
            </svg>
          </div>
          <p style={{ fontSize: 12, color: "#b45b25" }}>Aceste scheme nu sunt originale Vaillant. Nu conțin borne, pini sau conexiuni electrice reale. Pentru intervenție folosește schema OEM exactă.</p>
        </>}

        {tab === "Manuale" && <>
          <h3>Documentație oficială</h3>
          {selected.manual && <a href={selected.manual} target="_blank" rel="noreferrer" style={{ ...card, display: "block", textDecoration: "none", marginBottom: 9 }}>Documentație pentru {selected.name} ↗</a>}
          <a href="https://www.vaillant.com.ro/" target="_blank" rel="noreferrer" style={{ ...card, display: "block", textDecoration: "none", marginBottom: 9 }}>Portal oficial Vaillant România ↗</a>
          <a href="https://www.vaillant.com.ro/sfaturi/centru-de-ajutor/coduri-de-eroare-ale-centralei/" target="_blank" rel="noreferrer" style={{ ...card, display: "block", textDecoration: "none", marginBottom: 9 }}>Coduri de eroare – Vaillant ↗</a>
          <p style={{ fontSize: 12 }}>Manualele necesită internet dacă nu sunt descărcate și adăugate local în aplicație.</p>
        </>}

        {tab === "Service" && <>
          <h3>Fișă de intervenție</h3>
          <input style={input} placeholder="Nume client" value={client} onChange={e => setClient(e.target.value)} />
          <input style={input} placeholder="Telefon" value={phone} onChange={e => setPhone(e.target.value)} />
          <input style={input} placeholder="Cod produs / serie" value={serial} onChange={e => setSerial(e.target.value)} />
          <input style={input} placeholder="Presiune instalație (bar)" value={pressure} onChange={e => setPressure(e.target.value)} />
          <select style={input} value={fault.code} onChange={e => setFault(faults.find(f => f.code === e.target.value) || faults[0])}>
            {faults.map(f => <option key={f.code} value={f.code}>{f.code} – {f.title}</option>)}
          </select>
          <textarea style={{ ...input, minHeight: 100 }} placeholder="Constatări și lucrări efectuate" value={notes} onChange={e => setNotes(e.target.value)} />
          <button style={action} onClick={createReport}>Generează fișa și copiază</button>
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
