import React, { useMemo, useState } from "react";

type Model = {
  name: string;
  family: string;
  type: string;
  power: string;
  description: string;
  manual: string;
  official: string;
};

type BoilerError = {
  code: string;
  title: string;
  cause: string;
  checks: string[];
  level: "Informativ" | "Atenție" | "Service autorizat";
  family: string;
};

const MODELS: Model[] = [
  {
    name: "BLUEHELIX TECH RRT 24 C",
    family: "BLUEHELIX TECH RRT",
    type: "Combi / ACM instant",
    power: "24 kW",
    description: "Centrală murală în condensare, cu preparare instantanee ACM.",
    manual: "https://www.ferroli.com/ro/products/centrale-murale/bluehelix-tech-rrt",
    official: "https://www.ferroli.com/ro/products/centrale-murale/bluehelix-tech-rrt"
  },
  {
    name: "BLUEHELIX TECH RRT 28 C",
    family: "BLUEHELIX TECH RRT",
    type: "Combi / ACM instant",
    power: "28 kW",
    description: "Variantă combi cu preparare instantanee ACM.",
    manual: "https://www.ferroli.com/ro/products/centrale-murale/bluehelix-tech-rrt",
    official: "https://www.ferroli.com/ro/products/centrale-murale/bluehelix-tech-rrt"
  },
  {
    name: "BLUEHELIX TECH RRT 34 C",
    family: "BLUEHELIX TECH RRT",
    type: "Combi / ACM instant",
    power: "34 kW",
    description: "Variantă de putere mai mare, cu preparare instantanee ACM.",
    manual: "https://www.ferroli.com/ro/products/centrale-murale/bluehelix-tech-rrt",
    official: "https://www.ferroli.com/ro/products/centrale-murale/bluehelix-tech-rrt"
  },
  {
    name: "BLUEHELIX TECH RRT 24 H",
    family: "BLUEHELIX TECH RRT H",
    type: "Doar încălzire / boiler extern",
    power: "24 kW",
    description: "Centrală în condensare numai pentru încălzire, cu posibilitate de boiler extern.",
    manual: "https://www.ferroli.com/ro/products/centrale-murale/bluehelix-tech-rrt-h",
    official: "https://www.ferroli.com/ro/products/centrale-murale/bluehelix-tech-rrt-h"
  },
  {
    name: "BLUEHELIX TECH RRT 30 H",
    family: "BLUEHELIX TECH RRT H",
    type: "Doar încălzire / boiler extern",
    power: "30 kW",
    description: "Variantă numai pentru încălzire, cu posibilitate de boiler extern.",
    manual: "https://www.ferroli.com/ro/products/centrale-murale/bluehelix-tech-rrt-h",
    official: "https://www.ferroli.com/ro/products/centrale-murale/bluehelix-tech-rrt-h"
  },
  {
    name: "BLUEHELIX HITECH RRT 24 C",
    family: "BLUEHELIX HITECH RRT C",
    type: "Combi / ACM instant",
    power: "24 kW",
    description: "Centrală murală în condensare, cu schimbător din inox și preparare ACM instant.",
    manual: "https://www.ferroli.com/ro/products/centrale-termice/bluehelix-hitech-rrt-c",
    official: "https://www.ferroli.com/ro/products/centrale-termice/bluehelix-hitech-rrt-c"
  },
  {
    name: "BLUEHELIX HITECH RRT 28 C",
    family: "BLUEHELIX HITECH RRT C",
    type: "Combi / ACM instant",
    power: "28 kW",
    description: "Variantă combi din familia HITECH RRT C.",
    manual: "https://www.ferroli.com/ro/products/centrale-termice/bluehelix-hitech-rrt-c",
    official: "https://www.ferroli.com/ro/products/centrale-termice/bluehelix-hitech-rrt-c"
  },
  {
    name: "BLUEHELIX HITECH RRT 34 C",
    family: "BLUEHELIX HITECH RRT C",
    type: "Combi / ACM instant",
    power: "34 kW",
    description: "Variantă de 34 kW din familia HITECH RRT C.",
    manual: "https://www.ferroli.com/ro/products/centrale-termice/bluehelix-hitech-rrt-c",
    official: "https://www.ferroli.com/ro/products/centrale-termice/bluehelix-hitech-rrt-c"
  },
  {
    name: "DIVACONDENS F24D",
    family: "DIVACONDENS D",
    type: "Combi / ACM instant",
    power: "24 kW",
    description: "Centrală murală în condensare cu preparare ACM instant.",
    manual: "https://www.ferroli.com/ro/products/rezidential/divacondens-d",
    official: "https://www.ferroli.com/ro/products/rezidential/divacondens-d"
  },
  {
    name: "DIVACONDENS F28D",
    family: "DIVACONDENS D",
    type: "Combi / ACM instant",
    power: "28 kW",
    description: "Variantă de 28 kW din familia Divacondens D.",
    manual: "https://www.ferroli.com/ro/products/rezidential/divacondens-d",
    official: "https://www.ferroli.com/ro/products/rezidential/divacondens-d"
  },
  {
    name: "DIVACONDENS F24D PLUS",
    family: "DIVACONDENS D PLUS",
    type: "Combi / ACM instant",
    power: "24 kW",
    description: "Variantă Divacondens D Plus cu arzător low-NOx.",
    manual: "https://www.ferroli.com/ro/products/centrale-murale/divacondens-d-plus",
    official: "https://www.ferroli.com/ro/products/centrale-murale/divacondens-d-plus"
  }
];

const ERRORS: BoilerError[] = [
  {
    code: "A01",
    title: "Arzătorul nu se aprinde",
    cause: "Centrala nu reușește să confirme aprinderea arzătorului.",
    checks: [
      "Verifică dacă există alimentare cu gaz și dacă robinetul este deschis.",
      "Verifică admisia aerului și evacuarea gazelor arse.",
      "Verifică electrodul de aprindere și cablul acestuia.",
      "Verifică ionizarea și împământarea conform manualului.",
      "Verificarea presiunii gazului și a vanei se face cu aparatură adecvată."
    ],
    level: "Service autorizat",
    family: "BLUEHELIX HITECH RRT C"
  },
  {
    code: "A02",
    title: "Semnal de flacără prezent cu arzătorul oprit",
    cause: "Sistemul detectează un semnal de flacără într-o stare în care nu ar trebui să existe.",
    checks: [
      "Oprește centrala și nu repeta resetările.",
      "Verifică electrodul de ionizare și cablajul.",
      "Verifică vana de gaz și placa electronică prin procedura producătorului."
    ],
    level: "Service autorizat",
    family: "Cod de verificat în manualul exact"
  },
  {
    code: "A03",
    title: "Protecție la supraîncălzire",
    cause: "A intervenit protecția de temperatură a circuitului primar.",
    checks: [
      "Verifică presiunea instalației.",
      "Verifică aerisirea și circulația agentului termic.",
      "Verifică pompa și filtrul instalației.",
      "Verifică senzorii de temperatură și schimbătorul."
    ],
    level: "Service autorizat",
    family: "Cod de verificat în manualul exact"
  },
  {
    code: "A04",
    title: "Intervenție protecție evacuare gaze arse",
    cause: "Sistemul de siguranță a detectat o condiție anormală la evacuare.",
    checks: [
      "Verifică traseul de evacuare pentru obturări.",
      "Verifică admisia aerului și terminalul exterior.",
      "Verifică senzorii și ventilatorul conform manualului."
    ],
    level: "Service autorizat",
    family: "Cod de verificat în manualul exact"
  },
  {
    code: "A05",
    title: "Anomalie ventilator",
    cause: "Comanda sau confirmarea funcționării ventilatorului este necorespunzătoare.",
    checks: [
      "Verifică vizual traseul de admisie și evacuare.",
      "Verifică ventilatorul, conectorul și cablajul.",
      "Verifică semnalul de turație conform schemei OEM."
    ],
    level: "Service autorizat",
    family: "BLUEHELIX TECH RRT / verifică versiunea"
  },
  {
    code: "F05",
    title: "Anomalie ventilator",
    cause: "Este semnalată o anomalie a ventilatorului.",
    checks: [
      "Verifică dacă admisia și evacuarea sunt libere.",
      "Verifică mufa și cablajul ventilatorului.",
      "Verifică funcționarea ventilatorului și feedback-ul de turație."
    ],
    level: "Service autorizat",
    family: "BLUEHELIX HITECH RRT C – confirmă revizia"
  },
  {
    code: "F10",
    title: "Anomalie sondă tur",
    cause: "Semnalul sondei de temperatură tur este nevalid.",
    checks: [
      "Verifică mufa și cablajul sondei.",
      "Măsoară rezistența NTC la o temperatură cunoscută.",
      "Compară măsurătoarea cu tabelul din manualul modelului."
    ],
    level: "Atenție",
    family: "Cod de verificat în manualul exact"
  },
  {
    code: "F11",
    title: "Anomalie sondă ACM",
    cause: "Semnal nevalid de la sonda de temperatură ACM, la modelele care o utilizează.",
    checks: [
      "Confirmă configurația centralei.",
      "Verifică mufa și cablajul sondei.",
      "Măsoară NTC și compară cu documentația producătorului."
    ],
    level: "Atenție",
    family: "Cod de verificat în manualul exact"
  },
  {
    code: "F14",
    title: "Anomalie sondă retur",
    cause: "Semnal nevalid al senzorului de temperatură retur.",
    checks: [
      "Verifică poziționarea sondei.",
      "Verifică mufa și cablajul.",
      "Măsoară rezistența și compară cu tabelul NTC."
    ],
    level: "Atenție",
    family: "Cod de verificat în manualul exact"
  },
  {
    code: "F34",
    title: "Tensiune de alimentare necorespunzătoare",
    cause: "Tensiunea de alimentare nu se află în limitele acceptate de centrală.",
    checks: [
      "Verifică alimentarea electrică.",
      "Verifică priza și conexiunea de protecție.",
      "Verifică stabilitatea tensiunii cu un aparat adecvat."
    ],
    level: "Atenție",
    family: "Cod de verificat în manualul exact"
  },
  {
    code: "F37",
    title: "Presiune incorectă a apei din instalație",
    cause: "Presiunea apei este prea mică sau senzorul de presiune nu transmite o valoare corectă.",
    checks: [
      "Verifică presiunea indicată de centrală.",
      "Verifică dacă există pierderi de apă.",
      "Verifică senzorul de presiune și conexiunile.",
      "Completează instalația numai conform instrucțiunilor producătorului."
    ],
    level: "Atenție",
    family: "BLUEHELIX TECH RRT – confirmă versiunea"
  },
  {
    code: "F39",
    title: "Anomalie sondă exterioară",
    cause: "Sonda exterioară este defectă, deconectată sau cablajul este în scurtcircuit.",
    checks: [
      "Verifică existența sondei exterioare.",
      "Verifică mufele și cablajul.",
      "Verifică configurarea temperaturii variabile."
    ],
    level: "Atenție",
    family: "BLUEHELIX TOP RRT / alte versiuni – confirmă manualul"
  },
  {
    code: "F41",
    title: "Intervenție protecție DELTA T maximă",
    cause: "Diferența de temperatură detectată în circuit a depășit limita admisă.",
    checks: [
      "Verifică senzorii tur și retur.",
      "Verifică pompa de circulație.",
      "Verifică aerul din instalație și eventualele obturări.",
      "Verifică debitul și filtrul instalației."
    ],
    level: "Atenție",
    family: "BLUEHELIX TOP RRT – confirmă manualul"
  },
  {
    code: "F42",
    title: "Anomalie control senzori",
    cause: "Sistemul detectează o abatere între valorile senzorilor.",
    checks: [
      "Verifică senzorii de tur și retur.",
      "Verifică mufele și cablajul.",
      "Compară valorile măsurate cu tabelul din manual."
    ],
    level: "Atenție",
    family: "BLUEHELIX TOP RRT – confirmă manualul"
  },
  {
    code: "A62",
    title: "Lipsă comunicare între unitatea de comandă și vana de gaz",
    cause: "Unitatea de comandă nu comunică în mod corespunzător cu vana de gaz.",
    checks: [
      "Verifică mufa și cablajul conform schemei OEM.",
      "Verifică alimentarea și conexiunile unității de comandă.",
      "Verificarea și înlocuirea vanei se fac conform procedurii producătorului."
    ],
    level: "Service autorizat",
    family: "BLUEHELIX TECH RRT – confirmă modelul și revizia"
  },
  {
    code: "A64",
    title: "Număr maxim de resetări consecutive depășit",
    cause: "A fost depășit numărul maxim de resetări consecutive.",
    checks: [
      "Nu continua resetările repetate.",
      "Identifică și remediază cauza inițială a blocării.",
      "Urmează procedura de repornire din manualul exact."
    ],
    level: "Atenție",
    family: "BLUEHELIX TECH RRT – confirmă revizia"
  },
  {
    code: "F66",
    title: "Încărcare firmware nereușită",
    cause: "Încărcarea firmware-ului nu s-a finalizat corect.",
    checks: [
      "Verifică procedura de actualizare aplicabilă modelului.",
      "Verifică dispozitivul și fișierul utilizat.",
      "Intervenția asupra plăcii se face conform documentației Ferroli."
    ],
    level: "Service autorizat",
    family: "BLUEHELIX TECH RRT – confirmă revizia"
  },
  {
    code: "F67",
    title: "Anomalie BCC Service Key",
    cause: "Dispozitivul BCC Service Key nu este recunoscut sau încărcarea datelor nu s-a realizat corect.",
    checks: [
      "Verifică poziționarea dispozitivului.",
      "Verifică fișierul și procedura de încărcare.",
      "Repetă procedura numai conform instrucțiunilor producătorului."
    ],
    level: "Atenție",
    family: "BLUEHELIX TECH RRT – confirmă revizia"
  },
  {
    code: "F68",
    title: "Anomalie BCC Service Key",
    cause: "Este semnalată o problemă legată de dispozitivul BCC Service Key sau de încărcarea fișierului.",
    checks: [
      "Verifică dispozitivul și conexiunea.",
      "Verifică fișierul utilizat.",
      "Urmează procedura de service a producătorului."
    ],
    level: "Atenție",
    family: "BLUEHELIX TECH RRT – confirmă revizia"
  }
];

const COMPONENTS = [
  ["Schimbător principal inox", "Transferă energia termică către agentul termic. Verifică depunerile, obturările, coroziunea și etanșeitatea."],
  ["Arzător", "Asigură arderea amestecului gaz-aer. Verifică starea suprafeței, garniturile și curățenia conform manualului."],
  ["Ventilator modulant", "Asigură debitul de aer necesar arderii și evacuării gazelor arse."],
  ["Vană de gaz", "Reglează alimentarea cu gaz. Reglajele și verificările se fac numai de personal autorizat."],
  ["Pompă de circulație", "Asigură circulația agentului termic. Verifică rotorul, alimentarea, aerul și debitul."],
  ["Vas de expansiune", "Preia dilatarea agentului termic. Verificarea preîncărcării se face cu circuitul de apă depresurizat."],
  ["Sondă NTC tur", "Măsoară temperatura agentului termic la ieșirea din centrală."],
  ["Sondă NTC retur", "Măsoară temperatura agentului termic pe retur."],
  ["Sondă ACM", "Monitorizează temperatura apei calde menajere, în funcție de configurație."],
  ["Senzor presiune apă", "Monitorizează presiunea circuitului primar."],
  ["Electrod aprindere", "Produce scânteia necesară aprinderii arzătorului."],
  ["Electrod ionizare", "Confirmă prezența flăcării."],
  ["Placă electronică PCB", "Coordonează funcțiile centralei și gestionează intrările și ieșirile."],
  ["Sifon condens", "Colectează și evacuează condensul rezultat în timpul funcționării."],
  ["Schimbător ACM", "Transferă căldura către apa menajeră la modelele care folosesc schimbător secundar."]
];

const TABS = [
  "Modele",
  "Coduri eroare",
  "Diagnostic",
  "Componente",
  "Scheme",
  "Manuale",
  "Fișă service"
] as const;

type Tab = typeof TABS[number];

const inputStyle: React.CSSProperties = {
  width: "100%",
  padding: 10,
  border: "1px solid #d1d5db",
  borderRadius: 8,
  fontSize: 14,
  boxSizing: "border-box",
  background: "white",
  color: "#111827"
};

const panelStyle: React.CSSProperties = {
  background: "white",
  border: "1px solid #e5e7eb",
  borderRadius: 12,
  padding: 14,
  marginBottom: 12
};

const buttonStyle: React.CSSProperties = {
  border: 0,
  borderRadius: 8,
  padding: "9px 12px",
  background: "#172554",
  color: "white",
  cursor: "pointer",
  fontWeight: 600
};

export default function Ferroli() {
  const [tab, setTab] = useState<Tab>("Modele");
  const [modelSearch, setModelSearch] = useState("");
  const [selectedModel, setSelectedModel] = useState(MODELS[0].name);
  const [errorSearch, setErrorSearch] = useState("");
  const [selectedError, setSelectedError] = useState("A01");
  const [componentSearch, setComponentSearch] = useState("");
  const [selectedComponent, setSelectedComponent] = useState(COMPONENTS[0][0]);
  const [manualModel, setManualModel] = useState(MODELS[0].name);
  const [diagModel, setDiagModel] = useState(MODELS[0].name);
  const [diagError, setDiagError] = useState("A01");
  const [diagChecks, setDiagChecks] = useState<Record<string, boolean>>({});
  const [diagNotes, setDiagNotes] = useState("");
  const [copied, setCopied] = useState(false);

  const [form, setForm] = useState({
    client: "",
    phone: "",
    address: "",
    model: "",
    serial: "",
    error: "",
    pressure: "",
    symptoms: "",
    diagnosis: "",
    work: "",
    parts: "",
    observations: ""
  });

  const currentModel =
    MODELS.find(m => m.name === selectedModel) || MODELS[0];

  const currentManual =
    MODELS.find(m => m.name === manualModel) || MODELS[0];

  const currentError =
    ERRORS.find(e => e.code === selectedError) || ERRORS[0];

  const diagnosticError =
    ERRORS.find(e => e.code === diagError) || ERRORS[0];

  const currentComponent =
    COMPONENTS.find(c => c[0] === selectedComponent) || COMPONENTS[0];

  const filteredModels = useMemo(
    () =>
      MODELS.filter(m =>
        `${m.name} ${m.family} ${m.type} ${m.power}`
          .toLowerCase()
          .includes(modelSearch.toLowerCase())
      ),
    [modelSearch]
  );

  const filteredErrors = useMemo(
    () =>
      ERRORS.filter(e =>
        `${e.code} ${e.title} ${e.cause} ${e.family}`
          .toLowerCase()
          .includes(errorSearch.toLowerCase())
      ),
    [errorSearch]
  );

  const filteredComponents = useMemo(
    () =>
      COMPONENTS.filter(c =>
        `${c[0]} ${c[1]}`
          .toLowerCase()
          .includes(componentSearch.toLowerCase())
      ),
    [componentSearch]
  );

  const setField = (key: keyof typeof form, value: string) => {
    setForm(old => ({ ...old, [key]: value }));
  };

  const copyReport = async () => {
    const report = [
      "FIȘĂ SERVICE FERROLI",
      `Client: ${form.client}`,
      `Telefon: ${form.phone}`,
      `Adresă: ${form.address}`,
      `Model: ${form.model}`,
      `Serie: ${form.serial}`,
      `Cod eroare: ${form.error}`,
      `Presiune: ${form.pressure}`,
      `Simptome: ${form.symptoms}`,
      `Diagnostic: ${form.diagnosis}`,
      `Lucrare: ${form.work}`,
      `Piese: ${form.parts}`,
      `Observații: ${form.observations}`
    ].join("\n");

    try {
      await navigator.clipboard.writeText(report);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      window.prompt("Copiază fișa de service:", report);
    }
  };

  const field = (
    label: string,
    key: keyof typeof form,
    multi = false
  ) => (
    <label
      style={{
        display: "block",
        marginBottom: 10,
        fontSize: 13,
        fontWeight: 600,
        color: "#374151"
      }}
    >
      {label}
      {multi ? (
        <textarea
          rows={3}
          value={form[key]}
          onChange={e => setField(key, e.target.value)}
          style={{ ...inputStyle, display: "block", marginTop: 5 }}
        />
      ) : (
        <input
          value={form[key]}
          onChange={e => setField(key, e.target.value)}
          style={{ ...inputStyle, display: "block", marginTop: 5 }}
        />
      )}
    </label>
  );

  const relatedComponents = COMPONENTS.filter(c => {
    const group = diagnosticError.title.toLowerCase();
    const name = c[0].toLowerCase();

    return (
      (group.includes("ventilator") && name.includes("ventilator")) ||
      (group.includes("presiune") && name.includes("presiune")) ||
      (group.includes("sond") && name.includes("sond")) ||
      (group.includes("flacără") &&
        (name.includes("electrod") || name.includes("arzător"))) ||
      (group.includes("aprind") &&
        (name.includes("electrod") || name.includes("arzător"))) ||
      (group.includes("supraîncălzire") &&
        (name.includes("pompă") || name.includes("schimbător")))
    );
  });

  return (
    <>
      <style>
        {`
          @media print {
            body { background: #fff !important; }
            .ferroli-schemes { display: block !important; }
            .ferroli-schemes svg { break-inside: avoid; }
            button { display: none !important; }
          }
        `}
      </style>

      <div
        style={{
          fontFamily: "Arial,sans-serif",
          color: "#111827",
          width: "100%",
          maxWidth: 1100,
          margin: "0 auto"
        }}
      >
        <div
          style={{
            ...panelStyle,
            background: "#111827",
            color: "white",
            border: 0
          }}
        >
          <div style={{ fontSize: 12, letterSpacing: 2, opacity: 0.75 }}>
            SERVICE CENTRALE
          </div>
          <h2 style={{ margin: "6px 0", fontSize: 24 }}>
            FERROLI – Bază tehnică
          </h2>
          <div style={{ fontSize: 13, opacity: 0.8 }}>
            Modele • Coduri • Diagnostic • Componente • Scheme • Fișă service
          </div>
        </div>

        <div
          style={{
            display: "flex",
            gap: 6,
            overflowX: "auto",
            paddingBottom: 8,
            marginBottom: 12
          }}
        >
          {TABS.map(t => (
            <button
              key={t}
              onClick={() => setTab(t)}
              style={{
                ...buttonStyle,
                whiteSpace: "nowrap",
                background: tab === t ? "#1d4ed8" : "#e5e7eb",
                color: tab === t ? "white" : "#1f2937"
              }}
            >
              {t}
            </button>
          ))}
        </div>

        {tab === "Modele" && (
          <>
            <input
              placeholder="Caută model, familie sau putere..."
              value={modelSearch}
              onChange={e => setModelSearch(e.target.value)}
              style={{ ...inputStyle, marginBottom: 12 }}
            />

            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit,minmax(220px,1fr))",
                gap: 10
              }}
            >
              {filteredModels.map(m => (
                <div
                  key={m.name}
                  style={{
                    ...panelStyle,
                    margin: 0,
                    borderColor:
                      selectedModel === m.name ? "#2563eb" : "#e5e7eb"
                  }}
                >
                  <div
                    style={{
                      fontSize: 11,
                      color: "#2563eb",
                      fontWeight: 700
                    }}
                  >
                    {m.family}
                  </div>

                  <h3 style={{ margin: "6px 0" }}>{m.name}</h3>

                  <div style={{ fontSize: 12, color: "#6b7280" }}>
                    {m.type} · {m.power}
                  </div>

                  <p style={{ fontSize: 13, lineHeight: 1.5 }}>
                    {m.description}
                  </p>

                  <button
                    style={buttonStyle}
                    onClick={() => {
                      setSelectedModel(m.name);
                      setManualModel(m.name);
                    }}
                  >
                    Selectează modelul
                  </button>

                  {selectedModel === m.name && (
                    <div
                      style={{
                        fontSize: 12,
                        color: "#047857",
                        marginTop: 8
                      }}
                    >
                      Model selectat
                    </div>
                  )}
                </div>
              ))}
            </div>

            <div style={panelStyle}>
              <h3>Model selectat: {currentModel.name}</h3>
              <p>{currentModel.description}</p>
              <p style={{ fontSize: 13, color: "#6b7280" }}>
                Familie: {currentModel.family} · Putere: {currentModel.power}
              </p>
              <button
                style={buttonStyle}
                onClick={() => setTab("Manuale")}
              >
                Deschide documentația
              </button>
            </div>
          </>
        )}

        {tab === "Coduri eroare" && (
          <>
            <input
              placeholder="Caută cod, simptom sau componentă..."
              value={errorSearch}
              onChange={e => setErrorSearch(e.target.value)}
              style={{ ...inputStyle, marginBottom: 12 }}
            />

            <div
              style={{
                display: "grid",
                gridTemplateColumns: "minmax(110px,.75fr) minmax(0,2fr)",
                gap: 10,
                alignItems: "start"
              }}
            >
              <div
                style={{
                  ...panelStyle,
                  padding: 8,
                  maxHeight: 560,
                  overflowY: "auto"
                }}
              >
                {filteredErrors.map(e => (
                  <button
                    key={e.code}
                    onClick={() => setSelectedError(e.code)}
                    style={{
                      display: "block",
                      width: "100%",
                      textAlign: "left",
                      padding: 9,
                      marginBottom: 5,
                      border: 0,
                      borderRadius: 8,
                      background:
                        selectedError === e.code ? "#dbeafe" : "#f3f4f6",
                      cursor: "pointer",
                      color: "#111827"
                    }}
                  >
                    <b>{e.code}</b>
                    <div style={{ fontSize: 11, marginTop: 3 }}>
                      {e.title}
                    </div>
                  </button>
                ))}
              </div>

              <div style={panelStyle}>
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    gap: 8,
                    flexWrap: "wrap"
                  }}
                >
                  <div>
                    <div style={{ fontSize: 12, color: "#6b7280" }}>
                      COD FERROLI
                    </div>
                    <h2 style={{ margin: "3px 0" }}>
                      {currentError.code}
                    </h2>
                  </div>

                  <span
                    style={{
                      fontSize: 11,
                      padding: 6,
                      borderRadius: 20,
                      background:
                        currentError.level === "Service autorizat"
                          ? "#fee2e2"
                          : currentError.level === "Atenție"
                          ? "#fef3c7"
                          : "#dcfce7"
                    }}
                  >
                    {currentError.level}
                  </span>
                </div>

                <h3>{currentError.title}</h3>

                <p style={{ fontSize: 13, lineHeight: 1.55 }}>
                  {currentError.cause}
                </p>

                <h4>Verificări recomandate</h4>

                <ol
                  style={{
                    paddingLeft: 20,
                    fontSize: 13,
                    lineHeight: 1.65
                  }}
                >
                  {currentError.checks.map((c, i) => (
                    <li key={i}>{c}</li>
                  ))}
                </ol>

                <div
                  style={{
                    fontSize: 12,
                    padding: 10,
                    background: "#f3f4f6",
                    borderRadius: 8
                  }}
                >
                  <b>Familie / aplicabilitate:</b> {currentError.family}
                </div>

                <p
                  style={{
                    fontSize: 11,
                    color: "#6b7280",
                    lineHeight: 1.5
                  }}
                >
                  Codurile pot diferi între generații și revizii de placă.
                  Confirmă întotdeauna codul în manualul exact al centralei.
                </p>
              </div>
            </div>
          </>
        )}

        {tab === "Diagnostic" && (
          <div style={panelStyle}>
            <h3 style={{ marginTop: 0 }}>Diagnostic interactiv Ferroli</h3>

            <p style={{ fontSize: 13, color: "#4b5563", lineHeight: 1.5 }}>
              Selectează modelul și codul afișat. Bifează verificările
              efectuate și notează constatările.
            </p>

            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit,minmax(220px,1fr))",
                gap: 10
              }}
            >
              <label style={{ fontSize: 13, fontWeight: 600 }}>
                Model centrală
                <select
                  value={diagModel}
                  onChange={e => {
                    setDiagModel(e.target.value);
                    setDiagChecks({});
                  }}
                  style={{
                    ...inputStyle,
                    display: "block",
                    marginTop: 5
                  }}
                >
                  {MODELS.map(m => (
                    <option key={m.name} value={m.name}>
                      {m.name}
                    </option>
                  ))}
                </select>
              </label>

              <label style={{ fontSize: 13, fontWeight: 600 }}>
                Cod afișat
                <select
                  value={diagError}
                  onChange={e => {
                    setDiagError(e.target.value);
                    setDiagChecks({});
                  }}
                  style={{
                    ...inputStyle,
                    display: "block",
                    marginTop: 5
                  }}
                >
                  {ERRORS.map(e => (
                    <option key={e.code} value={e.code}>
                      {e.code} – {e.title}
                    </option>
                  ))}
                </select>
              </label>
            </div>

            <div
              style={{
                marginTop: 12,
                padding: 12,
                borderRadius: 9,
                background: "#eff6ff"
              }}
            >
              <div
                style={{
                  fontSize: 11,
                  color: "#1d4ed8",
                  fontWeight: 700
                }}
              >
                REZUMAT DIAGNOSTIC
              </div>

              <h3 style={{ margin: "5px 0" }}>
                {diagnosticError.code} – {diagnosticError.title}
              </h3>

              <p style={{ fontSize: 13, lineHeight: 1.5 }}>
                {diagnosticError.cause}
              </p>

              <div style={{ fontSize: 12 }}>
                <b>Familie documentată:</b> {diagnosticError.family}
              </div>
            </div>

            <h4>Pașii de verificare</h4>

            <div style={{ display: "grid", gap: 8 }}>
              {diagnosticError.checks.map((step, i) => (
                <label
                  key={`${diagError}-${i}`}
                  style={{
                    display: "flex",
                    gap: 9,
                    alignItems: "flex-start",
                    padding: 10,
                    border: "1px solid #e5e7eb",
                    borderRadius: 8,
                    background: diagChecks[`${diagError}-${i}`]
                      ? "#ecfdf5"
                      : "#fff",
                    fontSize: 13,
                    lineHeight: 1.45
                  }}
                >
                  <input
                    type="checkbox"
                    checked={!!diagChecks[`${diagError}-${i}`]}
                    onChange={e =>
                      setDiagChecks(old => ({
                        ...old,
                        [`${diagError}-${i}`]: e.target.checked
                      }))
                    }
                    style={{ marginTop: 2 }}
                  />
                  <span>{step}</span>
                </label>
              ))}
            </div>

            <div
              style={{
                fontSize: 12,
                color: "#4b5563",
                marginTop: 8
              }}
            >
              Progres:{" "}
              {
                diagnosticError.checks.filter(
                  (_, i) => diagChecks[`${diagError}-${i}`]
                ).length
              }{" "}
              / {diagnosticError.checks.length} verificări bifate
            </div>

            <h4>Componente posibil implicate</h4>

            {relatedComponents.length > 0 ? (
              <div
                style={{
                  display: "flex",
                  flexWrap: "wrap",
                  gap: 7
                }}
              >
                {relatedComponents.map(c => (
                  <button
                    key={c[0]}
                    onClick={() => {
                      setSelectedComponent(c[0]);
                      setTab("Componente");
                    }}
                    style={{
                      ...buttonStyle,
                      background: "#e0e7ff",
                      color: "#1e3a8a"
                    }}
                  >
                    {c[0]}
                  </button>
                ))}
              </div>
            ) : (
              <p style={{ fontSize: 12, color: "#6b7280" }}>
                Consultă lista de verificări și documentația modelului.
              </p>
            )}

            <h4>Constatări tehnician</h4>

            <textarea
              rows={4}
              value={diagNotes}
              onChange={e => setDiagNotes(e.target.value)}
              placeholder="Notează măsurători, presiune, valori NTC, componente suspecte și concluzia..."
              style={{ ...inputStyle, resize: "vertical" }}
            />

            <div
              style={{
                display: "flex",
                gap: 8,
                flexWrap: "wrap",
                marginTop: 10
              }}
            >
              <button
                style={buttonStyle}
                onClick={() => {
                  setField("model", diagModel);
                  setField("error", diagError);
                  setField(
                    "diagnosis",
                    `${diagnosticError.title}\n${diagnosticError.cause}\nVerificări bifate: ${diagnosticError.checks
                      .filter((_, i) => diagChecks[`${diagError}-${i}`])
                      .join("; ")}\nConstatări: ${diagNotes}`
                  );
                  setTab("Fișă service");
                }}
              >
                Transferă în fișa service
              </button>

              <button
                style={{ ...buttonStyle, background: "#6b7280" }}
                onClick={() => {
                  setDiagChecks({});
                  setDiagNotes("");
                }}
              >
                Resetează verificările
              </button>
            </div>

            <p
              style={{
                fontSize: 11,
                color: "#6b7280",
                lineHeight: 1.5,
                marginTop: 12
              }}
            >
              Diagnostic orientativ. Codurile trebuie confirmate pentru
              modelul, seria și revizia plăcii electronice.
            </p>
          </div>
        )}

        {tab === "Componente" && (
          <>
            <input
              placeholder="Caută componentă sau simptom..."
              value={componentSearch}
              onChange={e => setComponentSearch(e.target.value)}
              style={{ ...inputStyle, marginBottom: 12 }}
            />

            <div
              style={{
                display: "grid",
                gridTemplateColumns: "minmax(130px,1fr) minmax(0,2fr)",
                gap: 10
              }}
            >
              <div style={panelStyle}>
                {filteredComponents.map(c => (
                  <button
                    key={c[0]}
                    onClick={() => setSelectedComponent(c[0])}
                    style={{
                      display: "block",
                      width: "100%",
                      textAlign: "left",
                      padding: 9,
                      marginBottom: 5,
                      border: 0,
                      borderRadius: 8,
                      background:
                        selectedComponent === c[0] ? "#dbeafe" : "#f3f4f6"
                    }}
                  >
                    {c[0]}
                  </button>
                ))}
              </div>

              <div style={panelStyle}>
                <h3>{currentComponent[0]}</h3>
                <p style={{ fontSize: 14, lineHeight: 1.6 }}>
                  {currentComponent[1]}
                </p>
                <div style={{ fontSize: 12, color: "#6b7280" }}>
                  Identifică piesa după modelul complet și seria centralei.
                  Pot exista versiuni diferite.
                </div>
              </div>
            </div>
          </>
        )}

        {tab === "Scheme" && (
          <div className="ferroli-schemes">
            <div style={panelStyle}>
              <h3>Ansamblul centralei – vedere funcțională</h3>
              <p style={{ fontSize: 12, color: "#6b7280" }}>
                {selectedModel} · desen explicativ offline.
                Configurația fizică poate diferi în funcție de model.
              </p>

              <button
                style={buttonStyle}
                onClick={() => window.print()}
              >
                Printează / Salvează PDF
              </button>

              <svg
                viewBox="0 0 760 570"
                role="img"
                aria-label="Schiță funcțională centrală Ferroli"
                style={{
                  width: "100%",
                  height: "auto",
                  marginTop: 12,
                  background: "#fff",
                  border: "1px solid #d1d5db",
                  borderRadius: 8
                }}
              >
                <rect
                  x="190"
                  y="24"
                  width="380"
                  height="510"
                  rx="18"
                  fill="#f8fafc"
                  stroke="#334155"
                  strokeWidth="3"
                />

                <text
                  x="380"
                  y="52"
                  textAnchor="middle"
                  fontSize="17"
                  fontWeight="bold"
                  fill="#0f172a"
                >
                  CARCASĂ FERROLI
                </text>

                <rect
                  x="270"
                  y="72"
                  width="220"
                  height="52"
                  rx="7"
                  fill="#dbeafe"
                  stroke="#2563eb"
                  strokeWidth="2"
                />
                <text
                  x="380"
                  y="94"
                  textAnchor="middle"
                  fontSize="13"
                  fontWeight="bold"
                  fill="#1e3a8a"
                >
                  1. Cameră de ardere
                </text>
                <text
                  x="380"
                  y="111"
                  textAnchor="middle"
                  fontSize="10"
                  fill="#1e3a8a"
                >
                  arzător + electrod
                </text>

                <rect
                  x="302"
                  y="140"
                  width="156"
                  height="72"
                  rx="8"
                  fill="#ffedd5"
                  stroke="#c2410c"
                  strokeWidth="2"
                />
                <text
                  x="380"
                  y="168"
                  textAnchor="middle"
                  fontSize="13"
                  fontWeight="bold"
                  fill="#9a3412"
                >
                  2. Schimbător
                </text>
                <text
                  x="380"
                  y="186"
                  textAnchor="middle"
                  fontSize="10"
                  fill="#9a3412"
                >
                  inox / condensare
                </text>

                <rect
                  x="485"
                  y="77"
                  width="65"
                  height="60"
                  rx="6"
                  fill="#e0e7ff"
                  stroke="#4338ca"
                  strokeWidth="2"
                />
                <text
                  x="517"
                  y="101"
                  textAnchor="middle"
                  fontSize="11"
                  fontWeight="bold"
                  fill="#312e81"
                >
                  3.
                </text>
                <text
                  x="517"
                  y="116"
                  textAnchor="middle"
                  fontSize="10"
                  fill="#312e81"
                >
                  Ventilator
                </text>

                <rect
                  x="214"
                  y="145"
                  width="70"
                  height="60"
                  rx="6"
                  fill="#e0f2fe"
                  stroke="#0369a1"
                  strokeWidth="2"
                />
                <text
                  x="249"
                  y="169"
                  textAnchor="middle"
                  fontSize="11"
                  fontWeight="bold"
                  fill="#075985"
                >
                  4.
                </text>
                <text
                  x="249"
                  y="184"
                  textAnchor="middle"
                  fontSize="10"
                  fill="#075985"
                >
                  Vană gaz
                </text>

                <rect
                  x="315"
                  y="232"
                  width="130"
                  height="56"
                  rx="7"
                  fill="#dcfce7"
                  stroke="#15803d"
                  strokeWidth="2"
                />
                <text
                  x="380"
                  y="255"
                  textAnchor="middle"
                  fontSize="13"
                  fontWeight="bold"
                  fill="#166534"
                >
                  5. Pompă
                </text>
                <text
                  x="380"
                  y="271"
                  textAnchor="middle"
                  fontSize="10"
                  fill="#166534"
                >
                  circulație
                </text>

                <rect
                  x="215"
                  y="235"
                  width="83"
                  height="58"
                  rx="7"
                  fill="#fef3c7"
                  stroke="#b45309"
                  strokeWidth="2"
                />
                <text
                  x="256"
                  y="258"
                  textAnchor="middle"
                  fontSize="11"
                  fontWeight="bold"
                  fill="#92400e"
                >
                  6.
                </text>
                <text
                  x="256"
                  y="274"
                  textAnchor="middle"
                  fontSize="10"
                  fill="#92400e"
                >
                  Vană 3 căi
                </text>

                <rect
                  x="462"
                  y="232"
                  width="88"
                  height="58"
                  rx="7"
                  fill="#fce7f3"
                  stroke="#be185d"
                  strokeWidth="2"
                />
                <text
                  x="506"
                  y="255"
                  textAnchor="middle"
                  fontSize="11"
                  fontWeight="bold"
                  fill="#9d174d"
                >
                  7.
                </text>
                <text
                  x="506"
                  y="271"
                  textAnchor="middle"
                  fontSize="10"
                  fill="#9d174d"
                >
                  Vas exp.
                </text>

                <rect
                  x="305"
                  y="315"
                  width="150"
                  height="62"
                  rx="7"
                  fill="#cffafe"
                  stroke="#0e7490"
                  strokeWidth="2"
                />
                <text
                  x="380"
                  y="339"
                  textAnchor="middle"
                  fontSize="12"
                  fontWeight="bold"
                  fill="#155e75"
                >
                  8. Schimbător ACM
                </text>
                <text
                  x="380"
                  y="355"
                  textAnchor="middle"
                  fontSize="10"
                  fill="#155e75"
                >
                  dacă este prevăzut
                </text>

                <rect
                  x="214"
                  y="395"
                  width="100"
                  height="58"
                  rx="7"
                  fill="#ede9fe"
                  stroke="#6d28d9"
                  strokeWidth="2"
                />
                <text
                  x="264"
                  y="418"
                  textAnchor="middle"
                  fontSize="11"
                  fontWeight="bold"
                  fill="#5b21b6"
                >
                  9.
                </text>
                <text
                  x="264"
                  y="434"
                  textAnchor="middle"
                  fontSize="10"
                  fill="#5b21b6"
                >
                  Sifon condens
                </text>

                <rect
                  x="346"
                  y="400"
                  width="105"
                  height="56"
                  rx="7"
                  fill="#e5e7eb"
                  stroke="#475569"
                  strokeWidth="2"
                />
                <text
                  x="398"
                  y="423"
                  textAnchor="middle"
                  fontSize="11"
                  fontWeight="bold"
                  fill="#334155"
                >
                  10. PCB
                </text>
                <text
                  x="398"
                  y="439"
                  textAnchor="middle"
                  fontSize="10"
                  fill="#334155"
                >
                  placă electronică
                </text>

                <rect
                  x="475"
                  y="395"
                  width="75"
                  height="58"
                  rx="7"
                  fill="#f1f5f9"
                  stroke="#475569"
                  strokeWidth="2"
                />
                <text
                  x="512"
                  y="418"
                  textAnchor="middle"
                  fontSize="11"
                  fontWeight="bold"
                  fill="#334155"
                >
                  11.
                </text>
                <text
                  x="512"
                  y="434"
                  textAnchor="middle"
                  fontSize="10"
                  fill="#334155"
                >
                  Senzori
                </text>

                <path
                  d="M380 212 L380 232 M380 288 L380 315 M345 377 L310 395 M415 377 L398 400 M445 345 L475 395"
                  stroke="#64748b"
                  strokeWidth="2"
                  fill="none"
                  strokeDasharray="5 4"
                />

                <path
                  d="M190 178 L110 178 L110 145"
                  stroke="#dc2626"
                  strokeWidth="3"
                  fill="none"
                />
                <text
                  x="104"
                  y="128"
                  textAnchor="middle"
                  fontSize="11"
                  fill="#b91c1c"
                >
                  Evacuare fum
                </text>

                <path
                  d="M570 178 L650 178 L650 145"
                  stroke="#0ea5e9"
                  strokeWidth="3"
                  fill="none"
                />
                <text
                  x="650"
                  y="128"
                  textAnchor="middle"
                  fontSize="11"
                  fill="#0369a1"
                >
                  Admisie aer
                </text>

                <path
                  d="M190 330 L105 330"
                  stroke="#dc2626"
                  strokeWidth="3"
                />
                <text
                  x="103"
                  y="318"
                  textAnchor="middle"
                  fontSize="11"
                  fill="#b91c1c"
                >
                  Tur încălzire
                </text>

                <path
                  d="M570 330 L655 330"
                  stroke="#2563eb"
                  strokeWidth="3"
                />
                <text
                  x="655"
                  y="318"
                  textAnchor="middle"
                  fontSize="11"
                  fill="#1d4ed8"
                >
                  Retur încălzire
                </text>

                <path
                  d="M190 365 L105 365"
                  stroke="#0ea5e9"
                  strokeWidth="3"
                />
                <text
                  x="103"
                  y="385"
                  textAnchor="middle"
                  fontSize="11"
                  fill="#0369a1"
                >
                  Apă rece
                </text>

                <path
                  d="M570 365 L655 365"
                  stroke="#f97316"
                  strokeWidth="3"
                />
                <text
                  x="655"
                  y="385"
                  textAnchor="middle"
                  fontSize="11"
                  fill="#c2410c"
                >
                  ACM caldă
                </text>

                <path
                  d="M264 453 L264 500 L220 500"
                  stroke="#7c3aed"
                  strokeWidth="2"
                />
                <text
                  x="215"
                  y="517"
                  fontSize="10"
                  fill="#5b21b6"
                >
                  Evacuare condens
                </text>
              </svg>

              <p style={{ fontSize: 12, lineHeight: 1.6 }}>
                Desen funcțional orientativ. Nu reprezintă poziția fizică
                exactă a componentelor pentru fiecare model.
              </p>
            </div>

            <div style={panelStyle}>
              <h3>Schemă electrică funcțională</h3>

              <p style={{ fontSize: 12, color: "#6b7280" }}>
                Blocuri electrice generale. Nu indică borne, pini sau
                trasee de cablare OEM.
              </p>

              <button
                style={buttonStyle}
                onClick={() => window.print()}
              >
                Printează / Salvează PDF
              </button>

              <svg
                viewBox="0 0 760 610"
                role="img"
                aria-label="Schema electrică funcțională Ferroli"
                style={{
                  width: "100%",
                  height: "auto",
                  marginTop: 12,
                  background: "#fff",
                  border: "1px solid #d1d5db",
                  borderRadius: 8
                }}
              >
                <rect
                  x="285"
                  y="30"
                  width="190"
                  height="65"
                  rx="8"
                  fill="#e0e7ff"
                  stroke="#4338ca"
                  strokeWidth="2"
                />
                <text
                  x="380"
                  y="56"
                  textAnchor="middle"
                  fontSize="14"
                  fontWeight="bold"
                  fill="#312e81"
                >
                  ALIMENTARE
                </text>
                <text
                  x="380"
                  y="76"
                  textAnchor="middle"
                  fontSize="11"
                  fill="#312e81"
                >
                  230 V – conform modelului
                </text>

                <path
                  d="M380 95 L380 130"
                  stroke="#334155"
                  strokeWidth="3"
                />

                <rect
                  x="265"
                  y="130"
                  width="230"
                  height="88"
                  rx="8"
                  fill="#dbeafe"
                  stroke="#1d4ed8"
                  strokeWidth="3"
                />
                <text
                  x="380"
                  y="162"
                  textAnchor="middle"
                  fontSize="16"
                  fontWeight="bold"
                  fill="#1e3a8a"
                >
                  PLACA ELECTRONICĂ
                </text>
                <text
                  x="380"
                  y="184"
                  textAnchor="middle"
                  fontSize="11"
                  fill="#1e3a8a"
                >
                  control / protecții / comenzi
                </text>
                <text
                  x="380"
                  y="201"
                  textAnchor="middle"
                  fontSize="10"
                  fill="#1e3a8a"
                >
                  conectorii diferă după versiune
                </text>

                <g
                  stroke="#475569"
                  strokeWidth="2"
                  fill="none"
                >
                  <path d="M265 165 L120 165 L120 240" />
                  <path d="M495 165 L640 165 L640 240" />
                  <path d="M310 218 L180 290" />
                  <path d="M450 218 L580 290" />
                  <path d="M330 218 L260 405" />
                  <path d="M430 218 L500 405" />
                  <path d="M380 218 L380 485" />
                </g>

                <g fontSize="12" textAnchor="middle">
                  <rect
                    x="35"
                    y="240"
                    width="170"
                    height="65"
                    rx="7"
                    fill="#dcfce7"
                    stroke="#15803d"
                    strokeWidth="2"
                  />
                  <text
                    x="120"
                    y="265"
                    fontWeight="bold"
                    fill="#166534"
                  >
                    Senzori
                  </text>
                  <text
                    x="120"
                    y="283"
                    fill="#166534"
                  >
                    NTC / presiune
                  </text>

                  <rect
                    x="555"
                    y="240"
                    width="170"
                    height="65"
                    rx="7"
                    fill="#ffedd5"
                    stroke="#c2410c"
                    strokeWidth="2"
                  />
                  <text
                    x="640"
                    y="265"
                    fontWeight="bold"
                    fill="#9a3412"
                  >
                    Intrări siguranță
                  </text>
                  <text
                    x="640"
                    y="283"
                    fill="#9a3412"
                  >
                    senzori / contacte
                  </text>

                  <rect
                    x="95"
                    y="290"
                    width="170"
                    height="65"
                    rx="7"
                    fill="#cffafe"
                    stroke="#0e7490"
                    strokeWidth="2"
                  />
                  <text
                    x="180"
                    y="315"
                    fontWeight="bold"
                    fill="#155e75"
                  >
                    Pompă
                  </text>
                  <text
                    x="180"
                    y="333"
                    fill="#155e75"
                  >
                    comandă
                  </text>

                  <rect
                    x="495"
                    y="290"
                    width="170"
                    height="65"
                    rx="7"
                    fill="#fce7f3"
                    stroke="#be185d"
                    strokeWidth="2"
                  />
                  <text
                    x="580"
                    y="315"
                    fontWeight="bold"
                    fill="#9d174d"
                  >
                    Ventilator
                  </text>
                  <text
                    x="580"
                    y="333"
                    fill="#9d174d"
                  >
                    comandă / turație
                  </text>

                  <rect
                    x="175"
                    y="405"
                    width="170"
                    height="65"
                    rx="7"
                    fill="#fef3c7"
                    stroke="#b45309"
                    strokeWidth="2"
                  />
                  <text
                    x="260"
                    y="430"
                    fontWeight="bold"
                    fill="#92400e"
                  >
                    Vană gaz
                  </text>
                  <text
                    x="260"
                    y="448"
                    fill="#92400e"
                  >
                    comandă controlată
                  </text>

                  <rect
                    x="415"
                    y="405"
                    width="170"
                    height="65"
                    rx="7"
                    fill="#ede9fe"
                    stroke="#6d28d9"
                    strokeWidth="2"
                  />
                  <text
                    x="500"
                    y="430"
                    fontWeight="bold"
                    fill="#5b21b6"
                  >
                    Aprindere
                  </text>
                  <text
                    x="500"
                    y="448"
                    fill="#5b21b6"
                  >
                    ionizare / flacără
                  </text>

                  <rect
                    x="285"
                    y="485"
                    width="190"
                    height="65"
                    rx="7"
                    fill="#f1f5f9"
                    stroke="#475569"
                    strokeWidth="2"
                  />
                  <text
                    x="380"
                    y="510"
                    fontWeight="bold"
                    fill="#334155"
                  >
                    Interfață utilizator
                  </text>
                  <text
                    x="380"
                    y="528"
                    fill="#334155"
                  >
                    display / accesorii
                  </text>
                </g>

                <text
                  x="380"
                  y="580"
                  textAnchor="middle"
                  fontSize="10"
                  fill="#64748b"
                >
                  Reprezentare de principiu, nu schemă de cablare.
                </text>
              </svg>
            </div>
          </div>
        )}

        {tab === "Manuale" && (
          <>
            <div style={panelStyle}>
              <h3>Documentație tehnică Ferroli</h3>

              <label style={{ fontSize: 13, fontWeight: 600 }}>
                Alege modelul
                <select
                  value={manualModel}
                  onChange={e => setManualModel(e.target.value)}
                  style={{
                    ...inputStyle,
                    display: "block",
                    marginTop: 6
                  }}
                >
                  {MODELS.map(m => (
                    <option key={m.name} value={m.name}>
                      {m.name}
                    </option>
                  ))}
                </select>
              </label>

              <h3>{currentManual.name}</h3>

              <p style={{ fontSize: 13 }}>
                {currentManual.description}
              </p>

              <div
                style={{
                  display: "flex",
                  gap: 8,
                  flexWrap: "wrap"
                }}
              >
                <a
                  href={currentManual.manual}
                  target="_blank"
                  rel="noreferrer"
                  style={{
                    ...buttonStyle,
                    textDecoration: "none",
                    display: "inline-block"
                  }}
                >
                  Documentație model
                </a>

                <a
                  href={currentManual.official}
                  target="_blank"
                  rel="noreferrer"
                  style={{
                    ...buttonStyle,
                    background: "#374151",
                    textDecoration: "none",
                    display: "inline-block"
                  }}
                >
                  Pagina Ferroli
                </a>
              </div>
            </div>

            <div style={panelStyle}>
              <h4>Surse tehnice</h4>

              <ul style={{ fontSize: 13, lineHeight: 1.8 }}>
                <li>
                  <a
                    href="https://www.ferroli.com/ro/products/centrale-murale/bluehelix-tech-rrt"
                    target="_blank"
                    rel="noreferrer"
                  >
                    BLUEHELIX TECH RRT
                  </a>
                </li>
                <li>
                  <a
                    href="https://www.ferroli.com/ro/products/centrale-murale/bluehelix-tech-rrt-h"
                    target="_blank"
                    rel="noreferrer"
                  >
                    BLUEHELIX TECH RRT H
                  </a>
                </li>
                <li>
                  <a
                    href="https://www.ferroli.com/ro/products/centrale-termice/bluehelix-hitech-rrt-c"
                    target="_blank"
                    rel="noreferrer"
                  >
                    BLUEHELIX HITECH RRT C
                  </a>
                </li>
                <li>
                  <a
                    href="https://www.ferroli.com/ro/products/centrale-murale/divacondens-d-plus"
                    target="_blank"
                    rel="noreferrer"
                  >
                    DIVACONDENS D PLUS
                  </a>
                </li>
              </ul>

              <p style={{ fontSize: 11, color: "#6b7280" }}>
                Linkurile necesită internet. Pentru utilizare complet offline,
                fișierele PDF OEM trebuie descărcate și incluse separat în
                aplicație.
              </p>
            </div>
          </>
        )}

        {tab === "Fișă service" && (
          <div style={panelStyle}>
            <h3>Fișă de intervenție – Ferroli</h3>

            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit,minmax(220px,1fr))",
                gap: "0 12px"
              }}
            >
              {field("Client", "client")}
              {field("Telefon", "phone")}
              {field("Adresă", "address")}
              {field("Model centrală", "model")}
              {field("Serie centrală", "serial")}
              {field("Cod eroare", "error")}
              {field("Presiune instalație (bar)", "pressure")}
            </div>

            {field("Simptome reclamate", "symptoms", true)}
            {field("Diagnostic", "diagnosis", true)}
            {field("Lucrare efectuată", "work", true)}
            {field("Piese utilizate", "parts", true)}
            {field("Observații", "observations", true)}

            <div
              style={{
                display: "flex",
                gap: 8,
                flexWrap: "wrap"
              }}
            >
              <button
                style={buttonStyle}
                onClick={copyReport}
              >
                {copied ? "Fișă copiată" : "Copiază fișa service"}
              </button>

              <button
                style={{
                  ...buttonStyle,
                  background: "#6b7280"
                }}
                onClick={() =>
                  setForm({
                    client: "",
                    phone: "",
                    address: "",
                    model: "",
                    serial: "",
                    error: "",
                    pressure: "",
                    symptoms: "",
                    diagnosis: "",
                    work: "",
                    parts: "",
                    observations: ""
                  })
                }
              >
                Resetează formularul
              </button>
            </div>
          </div>
        )}

        <div
          style={{
            fontSize: 11,
            color: "#6b7280",
            lineHeight: 1.5,
            padding: "4px 2px 16px"
          }}
        >
          Bază de lucru pentru tehnician. Codurile de eroare și procedurile
          trebuie confruntate cu manualul OEM aferent modelului exact și
          reviziei plăcii electronice. Schemele din aplicație sunt
          reprezentări funcționale, nu scheme OEM de cablare. Lucrările la
          gaz, ardere și evacuare se efectuează numai de personal autorizat.
        </div>
      </div>
    </>
  );
}