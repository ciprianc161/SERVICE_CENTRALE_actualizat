
import React, { useMemo, useState } from "react";

type Family = "TOATE" | "C32" | "C38" | "C38 V2";

type Model = {
  name: string;
  family: Exclude<Family, "TOATE">;
  power: string;
  code: string;
  description: string;
};

type ErrorEntry = {
  code: string;
  family: Exclude<Family, "TOATE">;
  title: string;
  description: string;
  checks: string[];
  reset: string;
  confidence: "Manual identificat" | "De verificat pe model";
};

const models: Model[] = [
  { name: "Condens KPLUS", family: "C38", power: "21 kW", code: "C38GC20V1", description: "Centrală murală în condensare" },
  { name: "Condens Plus 100 – 25", family: "C38", power: "25 kW", code: "C38GC25V1", description: "Centrală murală în condensare" },
  { name: "Condens Plus 100 – 29", family: "C38", power: "29 kW", code: "C38GC29V1", description: "Centrală murală în condensare" },
  { name: "Condens Plus 100 – 35", family: "C38", power: "35 kW", code: "C38GC35V1", description: "Centrală murală în condensare" },
  { name: "Condens 100 – 25", family: "C38", power: "25 kW", code: "C38GC25-PV1", description: "Centrală murală în condensare" },
  { name: "Condens 100 CH1 – 20", family: "C38", power: "20 kW", code: "C38GC20-CH1V1", description: "Variantă numai încălzire" },
  { name: "Condens 100 CH1 – 35", family: "C38", power: "35 kW", code: "C38GC35-CH1V1", description: "Variantă numai încălzire" },
  { name: "Condens 100 CH2 – 35", family: "C38", power: "35 kW", code: "C38GC35-CH2V1", description: "Variantă încălzire" },
  { name: "Condens Plus 200 – 25", family: "C38 V2", power: "25 kW", code: "C38GC25V2", description: "Generație C38 V2" },
  { name: "Condens Plus 200 – 35", family: "C38 V2", power: "35 kW", code: "C38GC35V2", description: "Generație C38 V2" },
  { name: "MKDens", family: "C38", power: "20 kW", code: "C38GC20-P", description: "Centrală murală în condensare" },
  { name: "Sigma 24 TF", family: "C32", power: "24 kW", code: "C32SPV24MEFB-S-ERP", description: "Tiraj forțat" },
  { name: "Sigma 24 TN", family: "C32", power: "24 kW", code: "C32SPV24MEC-ERP-P", description: "Tiraj natural" },
  { name: "Sigma 31 TF", family: "C32", power: "31 kW", code: "C32SPV31MEFB-ERP", description: "Tiraj forțat" },
  { name: "Sigma 31 TN", family: "C32", power: "31 kW", code: "C32SPV31MEC-ERP", description: "Tiraj natural" },
  { name: "KPLUS 24 TF", family: "C32", power: "24 kW", code: "C32SPV24MEFB-B-ERP", description: "Tiraj forțat" },
  { name: "KPLUS 24 TN", family: "C32", power: "24 kW", code: "C32SPV24MEC-ERP", description: "Tiraj natural" },
  { name: "Clasic 24 TF", family: "C32", power: "24 kW", code: "C32SPV24MEFB-PV1", description: "Tiraj forțat" },
  { name: "Condens 100 CH2 – 45", family: "C38", power: "45 kW", code: "C38GC45V1", description: "Variantă CH2; verifică configurația exactă" },
  { name: "Condens 100 CH2 – 70", family: "C38", power: "70 kW", code: "C38GC70V1", description: "Variantă CH2; verifică configurația exactă" },
  { name: "Condens 100 CH2 – 120", family: "C38", power: "120 kW", code: "C38GC120V1", description: "Variantă de putere mare; verifică configurația exactă" },
  { name: "MKDens 35 BA Plus", family: "C38", power: "35 kW", code: "C38GC35-BA", description: "Variantă cu acumulator încorporat" },
];

const errors: ErrorEntry[] = [
  // C38 V2 – informații organizate separat de generațiile anterioare.
  { code: "E003", family: "C38 V2", title: "Termostat gaze arse", description: "Termostatul de evacuare este deschis.", checks: ["Verifică evacuarea gazelor arse și condițiile de montaj.", "Verifică termostatul și cablajul conform manualului."], reset: "Manualul indică revenire automată după închiderea termostatului sau resetare manuală, în condițiile specificate.", confidence: "Manual identificat" },
  { code: "E008", family: "C38 V2", title: "Parametri EEPROM", description: "Parametru EEPROM al instalatorului corupt; manualul indică o posibilă conexiune incorectă pe alimentarea de 230 V.", checks: ["Verifică alimentarea și conexiunile electrice.", "Verificarea plăcii electronice se face de personal calificat."], reset: "Resetare conform manualului; dacă eroarea revine, diagnosticarea plăcii este necesară.", confidence: "Manual identificat" },
  { code: "E010", family: "C38 V2", title: "Presiune circuit încălzire", description: "Presiune anormală în circuitul CH sau semnal necorespunzător de la senzorul de presiune.", checks: ["Citește presiunea instalației la rece.", "Verifică eventuale pierderi și aerisirea instalației.", "Verifică senzorul și cablajul dacă presiunea reală este corectă."], reset: "Revenire automată după restabilirea condițiilor indicate de manual.", confidence: "Manual identificat" },
  { code: "E012", family: "C38 V2", title: "Limită resetări manuale", description: "A fost depășit numărul de resetări manuale permis într-un interval scurt.", checks: ["Nu continua resetările repetate.", "Identifică și remediază cauza inițială a blocării."], reset: "Urmează procedura de repornire indicată în manualul exact al centralei.", confidence: "Manual identificat" },
  { code: "E014", family: "C38 V2", title: "Senzor presiune / cablaj", description: "Semnalul senzorului de presiune este absent sau necorespunzător.", checks: ["Verifică mufa și continuitatea cablajului.", "Compară presiunea afișată cu presiunea măsurată.", "Verifică senzorul conform procedurii producătorului."], reset: "Revenire automată după dispariția cauzei.", confidence: "Manual identificat" },
  { code: "E020", family: "C38 V2", title: "Aprindere / lipsă flacără", description: "Flacăra nu este stabilită după secvența de aprindere.", checks: ["Verificările de alimentare cu gaz și ardere se fac numai de personal autorizat.", "Verifică vizual electrozii și conexiunile numai cu aparatul scos de sub tensiune.", "Verifică evacuarea condensului și admisia/evacuarea aerului conform manualului."], reset: "Nu reseta repetat. Remediază cauza înainte de resetarea prevăzută de producător.", confidence: "Manual identificat" },
  { code: "E023", family: "C38 V2", title: "Semnal de ionizare", description: "Semnal de ionizare detectat în afara secvenței normale de ardere.", checks: ["Verifică electrozii, cablurile și conexiunile conform manualului.", "Verificările circuitului de ardere se efectuează de personal autorizat."], reset: "Revenire după dispariția cauzei sau procedura indicată de manual.", confidence: "Manual identificat" },
  { code: "E024", family: "C38 V2", title: "Circuit flow-switch", description: "Cod asociat circuitului flow-switch în documentația familiei; aplicabilitatea depinde de configurația exactă.", checks: ["Confirmă mai întâi modelul și configurația hidraulică.", "Verifică existența componentei și cablajul numai dacă modelul o utilizează."], reset: "Nu aplica procedura altui model; verifică manualul variantei exacte.", confidence: "Manual identificat" },
  { code: "E025", family: "C38 V2", title: "Protecție antiîngheț", description: "Temperatura detectată a ajuns la pragul de protecție antiîngheț.", checks: ["Verifică dacă instalația este înghețată.", "Nu porni centrala dacă există suspiciune de conducte sau schimbător înghețat."], reset: "Revenire după restabilirea temperaturilor prevăzute de manual.", confidence: "Manual identificat" },
  { code: "E026", family: "C38 V2", title: "Termostat limită", description: "Termostatul de supratemperatură este deschis.", checks: ["Verifică circulația apei și eventualele blocaje hidraulice.", "Verifică pompa, aerul din instalație și senzorii.", "Nu șunta termostatul de siguranță."], reset: "Resetare numai după identificarea cauzei și conform manualului.", confidence: "Manual identificat" },
  { code: "E027", family: "C38 V2", title: "Circuit flow-switch", description: "Cod asociat circuitului de detectare a debitului; aplicabilitatea depinde de configurația variantei.", checks: ["Confirmă modelul și dacă varianta are flow-switch.", "Verifică debitul, pompa și conexiunile conform manualului."], reset: "Aplică exclusiv procedura modelului identificat.", confidence: "Manual identificat" },
  { code: "E028", family: "C38 V2", title: "Senzor boiler", description: "Defecțiune sau semnal necorespunzător al senzorului NTC de boiler.", checks: ["Verifică mufa și cablul.", "Măsoară senzorul și compară cu tabelul NTC din manualul variantei."], reset: "Revenire după remedierea cauzei.", confidence: "Manual identificat" },
  { code: "E031", family: "C38 V2", title: "Senzor tur CH", description: "Semnal necorespunzător de la senzorul NTC de tur.", checks: ["Verifică mufa și cablajul.", "Măsoară senzorul la temperatura cunoscută și compară cu tabelul producătorului."], reset: "Revenire după remedierea cauzei.", confidence: "Manual identificat" },
  { code: "E032", family: "C38 V2", title: "Senzor retur CH", description: "Semnal necorespunzător de la senzorul NTC de retur.", checks: ["Verifică mufa și cablajul.", "Măsoară senzorul și compară cu tabelul NTC al modelului."], reset: "Revenire după remedierea cauzei.", confidence: "Manual identificat" },
  { code: "E035", family: "C38 V2", title: "Senzor exterior", description: "Semnal necorespunzător de la senzorul exterior, dacă este instalat.", checks: ["Verifică dacă senzorul este prevăzut și conectat.", "Verifică traseul cablului și valoarea senzorului."], reset: "Revenire după remedierea cauzei.", confidence: "Manual identificat" },
  { code: "E036", family: "C38 V2", title: "Senzor ACM", description: "Semnal necorespunzător de la senzorul NTC pentru apă caldă menajeră.", checks: ["Verifică mufa și cablajul.", "Măsoară senzorul și compară cu tabelul NTC al modelului."], reset: "Revenire după remedierea cauzei.", confidence: "Manual identificat" },

  // Codurile de mai jos sunt indexate pentru căutare; semnificația trebuie verificată în manualul generației exacte.
  ...["E01","E02","E04","E06","E07","E08","E10","E11","E13","E15","E20","E22","E23","E25","E26","E30","E31","E32","E35","E36","E40","E41","E42","E43","E44","E45","E46","E47","E48","E50","E51","E52","E88"].map(code => ({
    code, family: "C38" as const, title: "Cod din familia C38",
    description: "Cod indexat pentru căutare. Interpretarea exactă trebuie confirmată în manualul și varianta de centrală selectate.",
    checks: ["Identifică modelul complet și revizia plăcii.", "Consultă manualul C38 corespunzător înainte de diagnostic."],
    reset: "Nu aplica resetarea unei alte generații.",
    confidence: "De verificat pe model" as const
  })),
  ...["E01","E02","E04","E06","E07","E08","E10","E11","E13","E15","E20","E22","E23","E25","E26","E30","E31","E32","E35","E36","E40","E41","E42","E43","E44","E45","E46","E47","E48","E50","E51","E52","E88"].map(code => ({
    code, family: "C32" as const, title: "Cod din familia C32",
    description: "Cod indexat pentru căutare. Interpretarea exactă trebuie confirmată în manualul C32 și modelul selectat.",
    checks: ["Identifică modelul complet: Sigma, KPLUS sau Clasic.", "Consultă manualul C32 corespunzător."],
    reset: "Nu aplica resetarea unei alte generații.",
    confidence: "De verificat pe model" as const
  }))
];

const components = [
  "Schimbător principal de căldură",
  "Schimbător secundar ACM",
  "Pompă de circulație",
  "Aerisitor automat",
  "Vană de gaz",
  "Vană cu trei căi / actuator",
  "Ventilator",
  "Presostat / senzor presiune",
  "Senzor NTC tur",
  "Senzor NTC retur",
  "Senzor NTC ACM",
  "Senzor gaze arse",
  "Electrod de aprindere",
  "Electrod de ionizare",
  "Transformator de aprindere",
  "Placă electronică",
  "Sifon evacuare condens",
  "Vas de expansiune",
  "Supapă de siguranță",
  "Robinet de umplere",
  "Manometru",
  "Termostat limită",
  "Flow-switch (numai la variantele echipate)"
];

const componentDetails = [
  { name: "Schimbător principal", function: "Transferă energia termică de la circuitul de ardere către agentul termic.", symptoms: "Pierderi de apă, depuneri, transfer termic redus sau zgomote.", checks: "Inspecție vizuală, verificarea etanșeității și evaluarea conform manualului modelului.", families: "C38 / C38 V2; materialul și geometria diferă în funcție de model." },
  { name: "Schimbător secundar ACM", function: "Transferă căldura către apa caldă menajeră la modelele cu preparare instant.", symptoms: "ACM cu temperatură instabilă, debit redus sau diferență mare între cerere și temperatură.", checks: "Verificarea depunerilor, debitului și senzorilor conform manualului.", families: "Numai modelele echipate cu schimbător secundar." },
  { name: "Pompă de circulație", function: "Asigură circulația agentului termic prin centrală și instalație.", symptoms: "Supraîncălzire, zgomot, debit redus sau lipsă circulație.", checks: "Verificarea alimentării, comenzii, aerului și blocării mecanice conform procedurii producătorului.", families: "În funcție de configurația modelului." },
  { name: "Vană deviatoare cu 3 căi", function: "Comută circuitul hidraulic între încălzire și prepararea ACM, unde este prevăzută.", symptoms: "Radiatoare care se încălzesc în timpul cererii ACM sau ACM insuficientă.", checks: "Verificarea comenzii actuatorului și a deplasării vanei conform manualului.", families: "Modele cu preparare instant și vană deviatoare." },
  { name: "Senzor NTC tur / retur", function: "Măsoară temperatura agentului termic pentru controlul centralei.", symptoms: "Valori de temperatură eronate, opriri sau coduri de senzor.", checks: "Verifică mufa, cablul și rezistența NTC la temperatura măsurată; folosește tabelul specific modelului.", families: "Modele cu senzori NTC." },
  { name: "Senzor de presiune", function: "Monitorizează presiunea circuitului de încălzire.", symptoms: "Presiune afișată incorect sau blocare la presiune necorespunzătoare.", checks: "Compară indicația cu un manometru adecvat și verifică mufa/cablajul.", families: "Modele echipate cu senzor electronic de presiune." },
  { name: "Ventilator", function: "Asigură circulația aerului și evacuarea gazelor arse la modelele cu tiraj forțat.", symptoms: "Pornire fără aprindere, zgomot, debit aer insuficient sau cod de evacuare.", checks: "Inspecție mecanică și verificări electrice conform manualului; nu modifica parametrii de ardere fără autorizare.", families: "Modele cu tiraj forțat." },
  { name: "Electrod aprindere / ionizare", function: "Inițiază aprinderea și confirmă prezența flăcării.", symptoms: "Aprindere eșuată sau pierderea detecției flăcării.", checks: "Inspecție vizuală, poziție și cablaj conform manualului modelului.", families: "Modele cu aprindere electronică." },
  { name: "Sifon condens", function: "Colectează și evacuează condensul produs în funcționarea în condensare.", symptoms: "Scurgeri, blocare, zgomote sau evacuare necorespunzătoare.", checks: "Verifică montajul, curățenia, etanșeitatea și traseul de evacuare.", families: "Modele în condensare." },
  { name: "Vas de expansiune", function: "Preia variația volumului apei la încălzire.", symptoms: "Creșteri mari de presiune la cald și scăderi la răcire.", checks: "Verificarea presiunii de preîncărcare se face cu circuitul de apă depresurizat, conform procedurii.", families: "În funcție de model; volum diferit." },
  { name: "Supapă de siguranță", function: "Protejează circuitul hidraulic împotriva suprapresiunii.", symptoms: "Picurare sau evacuare repetată de apă.", checks: "Verifică presiunea instalației, vasul de expansiune și contaminarea supapei; nu obtura evacuarea.", families: "Modele cu supapă integrată." },
  { name: "Placă electronică", function: "Coordonează senzorii, pompa, ventilatorul, aprinderea și comenzile centralei.", symptoms: "Erori multiple, lipsă comenzi sau comportament intermitent.", checks: "Verificarea alimentării, conectorilor și circuitelor se face de personal calificat; codul plăcii trebuie identificat exact.", families: "Revizie și compatibilitate specifice modelului." }
];

const hydraulicSchemes = [
  { title: "Încălzire cu radiatoare + ACM instant", description: "Schema funcțională oficială C38 arată circuitul de încălzire, vana electrică deviatoare cu 3 căi (V3C), schimbătorul (SC), pompa de circulație (PC), placa electronică (CMC1X) și ieșirea ACM. Se aplică numai modelelor enumerate în manual.", source: "Manual C38, secțiunea 11.4.1", models: "C38GC20V1 / C38GC25V1 / C38GC25-PV1 / C38GC29V1 / C38GC35V1" },
  { title: "Încălzire numai (CH1)", description: "Modelele CH1 sunt variante destinate încălzirii. Nu presupune existența circuitului ACM instant; confirmă racordurile și schema variantei exacte.", source: "Manualul variantei CH1", models: "C38GC20-CH1V1 / C38GC35-CH1V1" },
  { title: "Condens Plus 200 – circuit hidraulic", description: "Folosește documentația C38 V2 pentru traseele hidraulice și pozițiile racordurilor. Nu substitui schema C38 V1.", source: "Manual și fișă tehnică C38 V2", models: "C38GC25V2 / C38GC35V2" }
];

const manuals = [
  {
    name: "Manual utilizare C38 – Condens KPLUS / Condens Plus 100 și variante",
    revision: "01.08.2025",
    url: "https://motan.ro/uploads/documents/productdocument/17-11-2025_RO_Manual-utilizator-C38_LMC201202LMC1112-C1-LED_full_01082025-1.pdf"
  },
  {
    name: "Manual utilizare C38 V2 – Condens Plus 200 25 / 35",
    revision: "01.03.2026",
    url: "https://motan.ro/uploads/documents/productdocument/11-03-2026_RO_Manual-utilizator-C38GC25V2_C38GC35V2_01032026-Fisa-PF--CT-0003-ID-275768.pdf"
  },
  {
    name: "Manual utilizare C32 – Sigma / KPLUS / Clasic",
    revision: "01.07.2023",
    url: "https://motan.ro/uploads/documents/productdocument/64a6883292566_RO_Manual%20utilizator%20C32_full_01072023.pdf"
  },
  {
    name: "Documentație tehnică MOTAN – pagina producătorului",
    revision: "Documentație oficială",
    url: "https://www.motan.ro/index.php/p/documentatie"
  },
  {
    name: "Catalog centrale MOTAN – modele și coduri de produs",
    revision: "Catalog producător",
    url: "https://motan.ro/centrale-termice/c/"
  },
  {
    name: "Catalog accesorii MOTAN",
    revision: "Catalog producător",
    url: "https://motan.ro/accesorii/c/"
  }
];

const tabs = [
  ["modele", "Modele"],
  ["erori", "Coduri eroare"],
  ["componente", "Componente"],
  ["scheme", "Scheme"],
  ["manuale", "Manuale"],
  ["service", "Fișă service"]
] as const;

export default function Motan() {
  const [tab, setTab] = useState<(typeof tabs)[number][0]>("modele");
  const [family, setFamily] = useState<Family>("TOATE");
  const [search, setSearch] = useState("");
  const [selectedModel, setSelectedModel] = useState<Model | null>(null);
  const [selectedError, setSelectedError] = useState<ErrorEntry | null>(null);
  const [customer, setCustomer] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [notes, setNotes] = useState("");
  const [symptoms, setSymptoms] = useState("");
  const [actions, setActions] = useState("");
  const [pressure, setPressure] = useState("");
  const [temperature, setTemperature] = useState("");

  const filteredModels = useMemo(() => models.filter(m =>
    (family === "TOATE" || m.family === family) &&
    `${m.name} ${m.code} ${m.description}`.toLowerCase().includes(search.toLowerCase())
  ), [family, search]);

  const filteredErrors = useMemo(() => errors.filter(e =>
    (family === "TOATE" || e.family === family) &&
    `${e.code} ${e.title} ${e.description}`.toLowerCase().includes(search.toLowerCase())
  ), [family, search]);

  const resetSearch = () => setSearch("");

  const inputStyle: React.CSSProperties = {
    width: "100%", boxSizing: "border-box", padding: "12px",
    borderRadius: 10, border: "1px solid #334155", background: "#0f172a",
    color: "#f8fafc", fontSize: 14, marginTop: 6
  };

  const buttonStyle = (active: boolean): React.CSSProperties => ({
    border: active ? "1px solid #f97316" : "1px solid #334155",
    background: active ? "#7c2d12" : "#172033",
    color: "#fff", padding: "9px 12px", borderRadius: 10,
    cursor: "pointer", fontSize: 13, whiteSpace: "nowrap"
  });

  const cardStyle: React.CSSProperties = {
    background: "#111c30", border: "1px solid #26364f",
    borderRadius: 14, padding: 14, marginBottom: 10
  };

  const copyService = () => {
    const text = [
      "FIȘĂ SERVICE – MOTAN",
      `Client: ${customer}`,
      `Telefon: ${phone}`,
      `Adresă: ${address}`,
      `Model: ${selectedModel ? `${selectedModel.name} (${selectedModel.code})` : "Nespecificat"}`,
      `Presiune: ${pressure} bar`,
      `Temperatură: ${temperature} °C`,
      `Simptome: ${symptoms}`,
      `Intervenții: ${actions}`,
      `Observații: ${notes}`
    ].join("\n");
    if (navigator.clipboard?.writeText) {
      navigator.clipboard.writeText(text).then(
        () => alert("Fișa a fost copiată."),
        () => alert(text)
      );
    } else {
      alert(text);
    }
  };

  return (
    <div style={{ minHeight: "100vh", background: "#08111f", color: "#e5edf8", padding: 14, fontFamily: "Arial, sans-serif" }}>
      <div style={{ maxWidth: 1000, margin: "0 auto" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 16 }}>
          <div style={{ width: 46, height: 46, borderRadius: 13, background: "#ea580c", display: "grid", placeItems: "center", fontSize: 23 }}>🔥</div>
          <div>
            <div style={{ color: "#fb923c", fontSize: 11, fontWeight: 800, letterSpacing: 2 }}>SERVICE CENTRALE</div>
            <h1 style={{ fontSize: 25, margin: "3px 0" }}>Catalog tehnic MOTAN</h1>
            <div style={{ color: "#94a3b8", fontSize: 12 }}>Modele · diagnosticare · componente · documentație</div>
          </div>
        </div>

        <div style={{ ...cardStyle, background: "#172033", borderColor: "#7c2d12" }}>
          <strong style={{ color: "#fdba74" }}>Important pentru diagnostic</strong>
          <p style={{ color: "#cbd5e1", fontSize: 12, lineHeight: 1.5, marginBottom: 0 }}>
            Codurile nu sunt universale. Confirmă întotdeauna modelul complet, familia plăcii și revizia manualului. Intervențiile la gaz, ardere și dispozitivele de siguranță se fac numai de personal autorizat. Nu șunta și nu dezactiva protecțiile.
          </p>
        </div>

        <div style={{ display: "flex", gap: 7, overflowX: "auto", paddingBottom: 10 }}>
          {tabs.map(([id, label]) => (
            <button key={id} onClick={() => { setTab(id); resetSearch(); }} style={buttonStyle(tab === id)}>{label}</button>
          ))}
        </div>

        {(tab === "modele" || tab === "erori" || tab === "componente") && (
          <>
            <input
              aria-label="Caută în catalog"
              value={search}
              onChange={e => setSearch(e.target.value)}
              placeholder="Caută model, cod produs, eroare sau componentă..."
              style={{ ...inputStyle, marginBottom: 10 }}
            />
            <div style={{ display: "flex", gap: 7, overflowX: "auto", paddingBottom: 12 }}>
              {(["TOATE", "C32", "C38", "C38 V2"] as Family[]).map(f => (
                <button key={f} onClick={() => { setFamily(f); setSelectedError(null); }} style={buttonStyle(family === f)}>{f}</button>
              ))}
            </div>
          </>
        )}

        {tab === "modele" && (
          <>
            <div style={{ color: "#94a3b8", fontSize: 12, marginBottom: 10 }}>{filteredModels.length} modele afișate</div>
            {filteredModels.map(model => (
              <button key={model.code} onClick={() => setSelectedModel(model)} style={{ ...cardStyle, width: "100%", textAlign: "left", color: "inherit", cursor: "pointer" }}>
                <div style={{ display: "flex", justifyContent: "space-between", gap: 8 }}>
                  <strong style={{ fontSize: 15 }}>{model.name}</strong>
                  <span style={{ color: "#fdba74", fontSize: 12 }}>{model.power}</span>
                </div>
                <div style={{ color: "#94a3b8", fontSize: 12, marginTop: 7 }}>{model.family} · {model.code}</div>
                <div style={{ color: "#cbd5e1", fontSize: 12, marginTop: 5 }}>{model.description}</div>
              </button>
            ))}
            {selectedModel && (
              <div style={{ ...cardStyle, borderColor: "#f97316" }}>
                <div style={{ display: "flex", justifyContent: "space-between", gap: 8 }}>
                  <h3 style={{ margin: 0 }}>{selectedModel.name}</h3>
                  <button onClick={() => setSelectedModel(null)} style={buttonStyle(false)}>Închide</button>
                </div>
                <p style={{ color: "#fdba74", fontSize: 12 }}>{selectedModel.family} · {selectedModel.code} · {selectedModel.power}</p>
                <p style={{ fontSize: 13 }}>{selectedModel.description}</p>
                <button onClick={() => { setFamily(selectedModel.family); setTab("erori"); setSelectedError(null); }} style={buttonStyle(true)}>Vezi codurile familiei</button>
              </div>
            )}
          </>
        )}

{tab === "erori" && (
          <>
            <div style={{ color: "#94a3b8", fontSize: 12, marginBottom: 10 }}>{filteredErrors.length} înregistrări. Codurile marcate „De verificat pe model” sunt indexate, nu au explicație confirmată aici.</div>
            {filteredErrors.map((error, index) => (
              <button key={`${error.family}-${error.code}-${index}`} onClick={() => setSelectedError(error)} style={{ ...cardStyle, width: "100%", textAlign: "left", color: "inherit", cursor: "pointer" }}>
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 8 }}>
                  <strong style={{ color: "#fb923c", fontSize: 18 }}>{error.code}</strong>
                  <span style={{ color: "#94a3b8", fontSize: 11 }}>{error.family}</span>
                </div>
                <div style={{ fontWeight: 700, marginTop: 5 }}>{error.title}</div>
                <div style={{ color: "#94a3b8", fontSize: 11, marginTop: 6 }}>{error.confidence}</div>
              </button>
            ))}
            {selectedError && (
              <div style={{ ...cardStyle, borderColor: "#f97316" }}>
                <div style={{ display: "flex", justifyContent: "space-between", gap: 8 }}>
                  <div>
                    <div style={{ color: "#fb923c", fontWeight: 800 }}>{selectedError.code} · {selectedError.family}</div>
                    <h3 style={{ margin: "5px 0" }}>{selectedError.title}</h3>
                  </div>
                  <button onClick={() => setSelectedError(null)} style={buttonStyle(false)}>Închide</button>
                </div>
                <div style={{ color: "#94a3b8", fontSize: 11, marginBottom: 8 }}>{selectedError.confidence}</div>
                <p style={{ fontSize: 13, lineHeight: 1.5 }}>{selectedError.description}</p>
                <strong style={{ color: "#fdba74", fontSize: 13 }}>Verificări recomandate</strong>
                <ul style={{ paddingLeft: 20, fontSize: 13, lineHeight: 1.6 }}>
                  {selectedError.checks.map((check, i) => <li key={i}>{check}</li>)}
                </ul>
                <strong style={{ color: "#fdba74", fontSize: 13 }}>Resetare / revenire</strong>
                <p style={{ fontSize: 13, lineHeight: 1.5 }}>{selectedError.reset}</p>
              </div>
            )}
          </>
        )}

        {tab === "componente" && (
          <>
            <div style={{ color: "#94a3b8", fontSize: 12, marginBottom: 10 }}>Listă generală de componente întâlnite în familiile MOTAN. Prezența și codul piesei diferă în funcție de model.</div>
            {components.filter(c => c.toLowerCase().includes(search.toLowerCase())).map((component, i) => (
              <div key={component} style={{ ...cardStyle, display: "flex", gap: 10, alignItems: "center" }}>
                <span style={{ color: "#fb923c", fontWeight: 800 }}>{String(i + 1).padStart(2, "0")}</span>
                <span style={{ fontSize: 13 }}>{component}</span>
              </div>
            ))}
          </>
        )}

        {tab === "scheme" && (
          <>
            <div style={{ color: "#94a3b8", fontSize: 12, marginBottom: 10 }}>Scheme funcționale și referințe. Desenele originale se consultă în manualul indicat; nu sunt înlocuite de rezumatele de mai jos.</div>
            <h3 style={{ color: "#fdba74" }}>Scheme hidraulice</h3>
            {hydraulicSchemes.map((scheme) => (
              <div key={scheme.title} style={cardStyle}>
                <strong>{scheme.title}</strong>
                <p style={{ fontSize: 13, lineHeight: 1.5 }}>{scheme.description}</p>
                <div style={{ color: "#94a3b8", fontSize: 11 }}>Modele: {scheme.models}</div>
                <div style={{ color: "#fdba74", fontSize: 11, marginTop: 5 }}>Sursă: {scheme.source}</div>
              </div>
            ))}
            <h3 style={{ color: "#fdba74", marginTop: 20 }}>Scheme electrice</h3>
            <div style={cardStyle}>
              <strong>Regulă de identificare electrică</strong>
              <p style={{ fontSize: 13, lineHeight: 1.5 }}>Schemele electrice se diferențiază după generația plăcii, model și configurația centralei. Folosește schema electrică din manualul exact. În această versiune nu sunt desenate conexiuni presupuse și nu sunt indicate borne fără confirmare documentară.</p>
              <ul style={{ fontSize: 13, lineHeight: 1.6 }}>
                <li>Identifică întâi codul complet al centralei și codul plăcii.</li>
                <li>Compară conectorii și marcajele direct cu schema producătorului.</li>
                <li>Nu efectua măsurători sub tensiune și nu șunta dispozitive de siguranță.</li>
              </ul>
            </div>
            <h3 style={{ color: "#fdba74", marginTop: 20 }}>Fișe tehnice ale componentelor</h3>
            {componentDetails.map((part) => (
              <div key={part.name} style={cardStyle}>
                <strong>{part.name}</strong>
                <p style={{ fontSize: 12, marginBottom: 5 }}><b>Funcție:</b> {part.function}</p>
                <p style={{ fontSize: 12, marginBottom: 5 }}><b>Simptome posibile:</b> {part.symptoms}</p>
                <p style={{ fontSize: 12, marginBottom: 5 }}><b>Verificări:</b> {part.checks}</p>
                <div style={{ color: "#94a3b8", fontSize: 11 }}>Aplicabilitate: {part.families}</div>
              </div>
            ))}
          </>
        )}

        {tab === "manuale" && (
          <>
            <p style={{ color: "#94a3b8", fontSize: 12 }}>Documente și surse pentru identificarea exactă a modelului. Deschide manualul înainte de a aplica o procedură.</p>
            {manuals.map(manual => (
              <div key={manual.name} style={cardStyle}>
                <strong style={{ fontSize: 14 }}>{manual.name}</strong>
                <div style={{ color: "#94a3b8", fontSize: 12, margin: "7px 0 12px" }}>Revizie: {manual.revision}</div>
                <a href={manual.url} target="_blank" rel="noreferrer" style={{ color: "#fdba74", fontSize: 13 }}>Deschide documentația ↗</a>
              </div>
            ))}
          </>
        )}

        {tab === "service" && (
          <div style={cardStyle}>
            <h3 style={{ marginTop: 0 }}>Fișă intervenție service</h3>
            <label style={{ fontSize: 12 }}>Nume client<input value={customer} onChange={e => setCustomer(e.target.value)} style={inputStyle} /></label>
            <label style={{ display: "block", fontSize: 12, marginTop: 10 }}>Telefon<input value={phone} onChange={e => setPhone(e.target.value)} style={inputStyle} /></label>
            <label style={{ display: "block", fontSize: 12, marginTop: 10 }}>Adresă<input value={address} onChange={e => setAddress(e.target.value)} style={inputStyle} /></label>
            <label style={{ display: "block", fontSize: 12, marginTop: 10 }}>Model centrală
              <select value={selectedModel?.code ?? ""} onChange={e => setSelectedModel(models.find(m => m.code === e.target.value) ?? null)} style={inputStyle}>
                <option value="">Selectează modelul</option>
                {models.map(m => <option key={m.code} value={m.code}>{m.name} – {m.code}</option>)}
              </select>
            </label>
            <div style={{ display: "flex", gap: 10, marginTop: 10 }}>
              <label style={{ flex: 1, fontSize: 12 }}>Presiune (bar)<input value={pressure} onChange={e => setPressure(e.target.value)} style={inputStyle} /></label>
              <label style={{ flex: 1, fontSize: 12 }}>Temperatură (°C)<input value={temperature} onChange={e => setTemperature(e.target.value)} style={inputStyle} /></label>
            </div>
            <label style={{ display: "block", fontSize: 12, marginTop: 10 }}>Simptome constatate<textarea value={symptoms} onChange={e => setSymptoms(e.target.value)} rows={3} style={inputStyle} /></label>
            <label style={{ display: "block", fontSize: 12, marginTop: 10 }}>Intervenții efectuate<textarea value={actions} onChange={e => setActions(e.target.value)} rows={3} style={inputStyle} /></label>
            <label style={{ display: "block", fontSize: 12, marginTop: 10 }}>Observații / piese necesare<textarea value={notes} onChange={e => setNotes(e.target.value)} rows={3} style={inputStyle} /></label>
            <button onClick={copyService} style={{ ...buttonStyle(true), width: "100%", marginTop: 14 }}>Copiază fișa de service</button>
          </div>
        )}

        <div style={{ borderTop: "1px solid #26364f", marginTop: 22, paddingTop: 14, color: "#64748b", fontSize: 11, lineHeight: 1.5 }}>
          Catalog MOTAN – modul local demonstrativ. Nu conține încă scheme electrice/hidraulice originale, coduri OEM de piese sau proceduri complete de măsurare. Acestea trebuie adăugate pe baza manualului de service și a codului exact al fiecărei centrale.
        </div>
      </div>
    </div>
  );
}
