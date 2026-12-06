
import React, { useMemo, useState } from "react";

type Model = {
  name: string;
  family: string;
  type: string;
  description: string;
};

type Fault = {
  code: string;
  title: string;
  cause: string;
  checks: string[];
  warning?: string;
};

const models: Model[] = [
  { name: "Vitodens 050-W", family: "Vitodens 050", type: "Condensare murală", description: "Centrală murală în condensare, preparare ACM în funcție de versiune." },
  { name: "Vitodens 100-W", family: "Vitodens 100", type: "Condensare murală", description: "Centrală murală în condensare, disponibilă în mai multe configurații." },
  { name: "Vitodens 111-W", family: "Vitodens 111", type: "Condensare cu boiler integrat", description: "Centrală murală cu rezervor integrat pentru apă caldă." },
  { name: "Vitodens 200-W", family: "Vitodens 200", type: "Condensare murală", description: "Gamă murală pentru aplicații rezidențiale și comerciale." },
  { name: "Vitodens 222-F", family: "Vitodens 222", type: "Condensare cu acumulare", description: "Centrală pe pardoseală cu acumulare integrată." },
  { name: "Vitodens 242-F", family: "Vitodens 242", type: "Condensare cu sistem solar", description: "Centrală cu acumulare și integrare solară, în funcție de versiune." },
  { name: "Vitodens 300-W", family: "Vitodens 300", type: "Condensare murală", description: "Gamă premium de centrale murale în condensare." },
  { name: "Vitodens 333-F", family: "Vitodens 333", type: "Condensare cu acumulare", description: "Centrală cu rezervor integrat." },
  { name: "Vitopend 100-W", family: "Vitopend 100", type: "Centrală murală", description: "Gamă convențională murală, în funcție de generație." },
  { name: "Vitopend 200-W", family: "Vitopend 200", type: "Centrală murală", description: "Centrală murală pentru încălzire și ACM, în funcție de versiune." },
  { name: "Vitocrossal", family: "Vitocrossal", type: "Condensare pe pardoseală", description: "Gamă de cazane în condensare pentru puteri mai mari." },
  { name: "Vitola", family: "Vitola", type: "Cazan", description: "Gamă de cazane tradiționale, cu mai multe generații." },
];

const faults: Fault[] = [
  {
    code: "F0",
    title: "Defecțiune internă",
    cause: "Eroare internă a automatizării la anumite generații.",
    checks: ["Verifică alimentarea electrică.", "Verifică mufele și conexiunile plăcii electronice.", "Consultă memoria de avarii și documentația exactă."],
  },
  {
    code: "F1",
    title: "Temperatură maximă gaze arse",
    cause: "La anumite modele, temperatura maximă admisă a gazelor arse a fost depășită.",
    checks: ["Verifică presiunea și debitul instalației.", "Verifică pompa și circulația agentului termic.", "Verifică aerisirea instalației.", "Verifică senzorii și evacuarea gazelor arse."],
  },
  {
    code: "F2",
    title: "Limitator de temperatură declanșat",
    cause: "Limitatorul de temperatură a întrerupt funcționarea arzătorului.",
    checks: ["Verifică presiunea apei în instalație.", "Verifică funcționarea pompei de circulație.", "Verifică dacă instalația este aerisită.", "Verifică limitatorul și cablajul acestuia.", "Verifică schimbătorul pentru depuneri sau blocaje."],
  },
  {
    code: "F3",
    title: "Semnal de flacără înainte de aprindere",
    cause: "Automatizarea detectează un semnal de flacără înainte de secvența normală de aprindere.",
    checks: ["Verifică electrodul de ionizare.", "Verifică izolarea și cablul electrodului.", "Verifică circuitul de detecție a flăcării.", "Verifică automatizarea arzătorului."],
  },
  {
    code: "F4",
    title: "Lipsă semnal de flacără",
    cause: "Nu este detectată flacăra după secvența de aprindere.",
    checks: ["Verifică alimentarea cu gaz și presiunea dinamică, cu aparatură adecvată.", "Verifică electrodul de aprindere și ionizare.", "Verifică transformatorul sau modulul de aprindere.", "Verifică blocul de ventile de gaz.", "Verifică evacuarea condensului și admisia aerului."],
    warning: "Intervențiile asupra circuitului de gaz și reglajelor de ardere se efectuează numai de personal autorizat.",
  },
  {
    code: "F5",
    title: "Problemă presostat aer",
    cause: "La anumite generații, presostatul de aer sau circuitul său nu confirmă condițiile de pornire.",
    checks: ["Verifică tuburile presostatului.", "Verifică racordurile și cablajul.", "Verifică ventilatorul.", "Verifică admisia aerului și evacuarea gazelor arse."],
  },
  {
    code: "F7",
    title: "Senzor presiune apă",
    cause: "Senzorul de presiune al apei poate fi defect sau poate avea o problemă de cablaj.",
    checks: ["Compară valoarea afișată cu un manometru verificat.", "Verifică mufa și cablajul senzorului.", "Verifică senzorul și alimentarea acestuia.", "Verifică presiunea reală din instalație."],
  },
  {
    code: "F8",
    title: "Închidere întârziată vană gaz",
    cause: "Automatizarea detectează o închidere întârziată a vanei de gaz.",
    checks: ["Verifică blocul de ventile de gaz.", "Verifică conexiunile electrice.", "Verifică circuitul de comandă.", "Verifică parametrii de ardere conform manualului."],
    warning: "Nu interveni asupra vanei de gaz fără autorizarea și instrumentele necesare.",
  },
  {
    code: "F9",
    title: "Turație ventilator prea mică",
    cause: "Turația ventilatorului este sub valoarea necesară la pornirea arzătorului.",
    checks: ["Verifică ventilatorul.", "Verifică alimentarea și cablurile.", "Verifică mufa de comandă.", "Verifică traseul de admisie și evacuare.", "Verifică semnalul de turație și automatizarea."],
  },
  {
    code: "FA",
    title: "Ventilatorul nu se oprește",
    cause: "Ventilatorul nu ajunge la starea de repaus așteptată.",
    checks: ["Verifică ventilatorul și conexiunile.", "Verifică semnalul de comandă.", "Verifică placa electronică.", "Verifică dacă ventilatorul este blocat mecanic."],
  },
  {
    code: "FC",
    title: "Circuit vană gaz / evacuare",
    cause: "La anumite generații poate indica o problemă a blocului de gaz, comenzii de modulare sau traseului de evacuare.",
    checks: ["Verifică traseul de evacuare.", "Verifică alimentarea și conexiunile vanei de gaz.", "Verifică ventilatorul.", "Verifică automatizarea conform manualului."],
    warning: "Codul trebuie confirmat pentru modelul și generația exactă.",
  },
  {
    code: "Fd",
    title: "Defecțiune automatizare arzător",
    cause: "Eroare a automatizării arzătorului sau interferențe electrice.",
    checks: ["Verifică electrozii și cablurile.", "Verifică împământarea și polaritatea alimentării.", "Verifică posibile interferențe electromagnetice.", "Verifică placa electronică."],
  },
  {
    code: "FE",
    title: "Defecțiune electronică",
    cause: "Posibilă interferență electromagnetică sau problemă a plăcii electronice, în funcție de generație.",
    checks: ["Verifică alimentarea electrică.", "Verifică împământarea.", "Verifică mufele și conexiunile.", "Verifică placa de comandă."],
  },
  {
    code: "FF",
    title: "Defecțiune electronică",
    cause: "Poate indica o problemă internă sau o interferență electromagnetică la anumite generații.",
    checks: ["Verifică alimentarea electrică.", "Verifică împământarea și conexiunile.", "Verifică placa electronică.", "Consultă istoricul de avarii."],
  },
];

const components = [
  { name: "Schimbător principal", group: "Hidraulic / termic", function: "Transferă căldura de la gazele arse către agentul termic." },
  { name: "Arzător", group: "Combustie", function: "Asigură arderea controlată a amestecului gaz-aer." },
  { name: "Ventilator", group: "Combustie", function: "Asigură admisia aerului și evacuarea gazelor arse." },
  { name: "Vană de gaz", group: "Gaz", function: "Reglează și controlează alimentarea arzătorului cu gaz." },
  { name: "Pompă circulație", group: "Hidraulic", function: "Asigură circulația agentului termic prin centrală și instalație." },
  { name: "Vas expansiune", group: "Hidraulic", function: "Preia variațiile de volum ale agentului termic." },
  { name: "Senzor NTC tur", group: "Senzori", function: "Măsoară temperatura pe circuitul de tur." },
  { name: "Senzor NTC retur", group: "Senzori", function: "Măsoară temperatura pe circuitul de retur." },
  { name: "Electrod aprindere", group: "Combustie", function: "Produce scânteia pentru aprinderea arzătorului." },
  { name: "Electrod ionizare", group: "Combustie", function: "Confirmă prezența flăcării." },
  { name: "Placă electronică", group: "Electronică", function: "Coordonează funcțiile centralei și monitorizează senzorii." },
  { name: "Sifon condens", group: "Condens", function: "Colectează și evacuează condensul produs în funcționare." },
  { name: "Schimbător ACM", group: "ACM", function: "Transferă căldura către apa caldă menajeră, unde este utilizat." },
  { name: "Vană cu trei căi", group: "Hidraulic", function: "Comută circuitul între încălzire și prepararea ACM, la modelele echipate." },
  { name: "Senzor presiune apă", group: "Senzori", function: "Monitorizează presiunea circuitului primar." },
  { name: "Limitator temperatură", group: "Siguranță", function: "Oprește funcționarea la depășirea temperaturii admise." },
  { name: "Senzor gaze arse", group: "Senzori", function: "Monitorizează temperatura gazelor arse, unde este prevăzut." },
  { name: "Senzor exterior", group: "Reglaj", function: "Permite compensarea climatică, dacă instalația este echipată." },
];

const tabs = ["Prezentare", "Coduri eroare", "Diagnostic", "Componente", "Scheme", "Manuale", "Service"];

export default function Viessmann() {
  const [selectedModel, setSelectedModel] = useState<Model | null>(null);
  const [activeTab, setActiveTab] = useState("Prezentare");
  const [search, setSearch] = useState("");
  const [faultSearch, setFaultSearch] = useState("");
  const [selectedFault, setSelectedFault] = useState<Fault | null>(null);
  const [symptoms, setSymptoms] = useState<string[]>([]);
  const [service, setService] = useState({
    client: "",
    phone: "",
    address: "",
    serial: "",
    pressure: "",
    notes: "",
  });

  const filteredModels = useMemo(
    () => models.filter((m) => `${m.name} ${m.family}`.toLowerCase().includes(search.toLowerCase())),
    [search]
  );

  const filteredFaults = useMemo(
    () => faults.filter((f) => `${f.code} ${f.title} ${f.cause}`.toLowerCase().includes(faultSearch.toLowerCase())),
    [faultSearch]
  );

  const symptomList = [
    "Centrala nu pornește",
    "Nu produce apă caldă",
    "Nu încălzește caloriferele",
    "Presiunea scade",
    "Presiunea crește",
    "Pierdere de apă",
    "Zgomot în pompă",
    "Ventilatorul nu pornește",
    "Nu detectează flacăra",
    "Se oprește după câteva minute",
    "Temperatură instabilă",
    "Condensul nu se evacuează",
  ];

  function toggleSymptom(item: string) {
    setSymptoms((old) => old.includes(item) ? old.filter((x) => x !== item) : [...old, item]);
  }

  function copyService() {
    const content = [
      "FIȘĂ SERVICE VIESSMANN",
      `Model: ${selectedModel?.name || ""}`,
      `Client: ${service.client}`,
      `Telefon: ${service.phone}`,
      `Adresă: ${service.address}`,
      `Serie: ${service.serial}`,
      `Presiune: ${service.pressure}`,
      `Simptome: ${symptoms.join(", ")}`,
      `Observații: ${service.notes}`,
    ].join("\n");
    if (navigator.clipboard?.writeText) {
      navigator.clipboard.writeText(content).then(() => alert("Fișa a fost copiată."));
    } else {
      alert(content);
    }
  }

  if (!selectedModel) {
    return (
      <div style={styles.page}>
        <header style={styles.header}>
          <div style={styles.logo}>V</div>
          <div>
            <h1 style={styles.title}>VIESSMANN</h1>
            <p style={styles.subtitle}>Bază tehnică pentru service centrale</p>
          </div>
        </header>

        <div style={styles.notice}>
          <strong>Important:</strong> Informațiile sunt orientative. Codurile, componentele și procedurile pot varia în funcție de generație, automatizare și codul exact al produsului.
        </div>

        <h2 style={styles.heading}>Selectează modelul centralei</h2>
        <input
          style={styles.input}
          placeholder="Caută modelul Viessmann..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <div style={styles.grid}>
          {filteredModels.map((model) => (
            <button
              key={model.name}
              style={styles.modelCard}
              onClick={() => {
                setSelectedModel(model);
                setActiveTab("Prezentare");
                setSelectedFault(null);
              }}
            >
              <span style={styles.modelIcon}>V</span>
              <strong>{model.name}</strong>
              <small>{model.type}</small>
              <span style={styles.openText}>Deschide fișa tehnică →</span>
            </button>
          ))}
        </div>

        <p style={styles.footer}>SERVICE CENTRALE • Modul Viessmann</p>
      </div>
    );
  }

  return (
    <div style={styles.page}>
      <header style={styles.header}>
        <button style={styles.backButton} onClick={() => setSelectedModel(null)}>←</button>
        <div className="viessmann-logo" style={styles.logo}>V</div>
        <div style={{ minWidth: 0 }}>
          <h1 style={styles.title}>VIESSMANN</h1>
          <p style={styles.subtitle}>{selectedModel.name}</p>
        </div>
      </header>

      <div style={styles.modelBanner}>
        <strong>{selectedModel.name}</strong>
        <span>{selectedModel.type}</span>
      </div>

      <nav style={styles.tabs}>
        {tabs.map((tab) => (
          <button
            key={tab}
            onClick={() => {
              setActiveTab(tab);
              setSelectedFault(null);
            }}
            style={{
              ...styles.tab,
              ...(activeTab === tab ? styles.activeTab : {}),
            }}
          >
            {tab}
          </button>
        ))}
      </nav>

      {activeTab === "Prezentare" && (
        <section style={styles.section}>
          <h2 style={styles.heading}>Prezentare tehnică</h2>
          <p>{selectedModel.description}</p>
          <div style={styles.infoCard}>
            <strong>Familie:</strong> {selectedModel.family}
          </div>
          <div style={styles.infoCard}>
            <strong>Tip:</strong> {selectedModel.type}
          </div>
          <div style={styles.infoCard}>
            <strong>Ce găsești în modul:</strong>
            <ul>
              <li>Coduri de avarie și cauze posibile</li>
              <li>Diagnostic după simptome</li>
              <li>Componente și funcțiile lor</li>
              <li>Scheme funcționale orientative</li>
              <li>Acces la documentația producătorului</li>
              <li>Fișă de intervenție service</li>
            </ul>
          </div>
          <div style={styles.notice}>
            Pentru identificarea corectă a pieselor este necesar codul complet al produsului și seria centralei.
          </div>
        </section>
      )}

      {activeTab === "Coduri eroare" && (
        <section style={styles.section}>
          <h2 style={styles.heading}>Coduri de avarie</h2>
          <p style={styles.muted}>Selectează codul pentru a vedea cauza și verificările recomandate. Lista este orientativă, nu reprezintă o listă universală pentru toate generațiile.</p>
          <input
            style={styles.input}
            placeholder="Caută cod sau descriere..."
            value={faultSearch}
            onChange={(e) => setFaultSearch(e.target.value)}
          />
          {!selectedFault ? (
            <div style={styles.list}>
              {filteredFaults.map((fault) => (
                <button key={fault.code} style={styles.faultCard} onClick={() => setSelectedFault(fault)}>
                  <strong style={styles.faultCode}>{fault.code}</strong>
                  <span>{fault.title}</span>
                  <span style={styles.arrow}>→</span>
                </button>
              ))}
            </div>
          ) : (
            <div style={styles.detailCard}>
              <button style={styles.backLink} onClick={() => setSelectedFault(null)}>← Înapoi la coduri</button>
              <h3 style={styles.faultTitle}>{selectedFault.code} – {selectedFault.title}</h3>
              <p>{selectedFault.cause}</p>
              <h4>Verificări recomandate</h4>
              <ol>
                {selectedFault.checks.map((check) => <li key={check}>{check}</li>)}
              </ol>
              {selectedFault.warning && <div style={styles.warning}>{selectedFault.warning}</div>}
              <div style={styles.notice}>Confirmă întotdeauna codul în documentația tehnică a modelului și a automatizării instalate.</div>
            </div>
          )}
        </section>
      )}

      {activeTab === "Diagnostic" && (
        <section style={styles.section}>
          <h2 style={styles.heading}>Diagnostic după simptome</h2>
          <p>Selectează simptomele observate la centrală:</p>
          <div style={styles.checkList}>
            {symptomList.map((symptom) => (
              <label key={symptom} style={styles.checkRow}>
                <input
                  type="checkbox"
                  checked={symptoms.includes(symptom)}
                  onChange={() => toggleSymptom(symptom)}
                />
                {symptom}
              </label>
            ))}
          </div>
          <div style={styles.infoCard}>
            <strong>Simptome selectate: {symptoms.length}</strong>
            {symptoms.length === 0 ? (
              <p style={styles.muted}>Selectează unul sau mai multe simptome pentru a pregăti verificarea.</p>
            ) : (
              <ul>{symptoms.map((s) => <li key={s}>{s}</li>)}</ul>
            )}
          </div>
          <div style={styles.notice}>
            Diagnosticul trebuie făcut prin măsurători și verificări în ordinea prevăzută de manual. Nu înlocui componente doar pe baza simptomului.
          </div>
        </section>
      )}

      {activeTab === "Componente" && (
        <section style={styles.section}>
          <h2 style={styles.heading}>Componente principale</h2>
          <p style={styles.muted}>Componentele diferă în funcție de model și de configurația centralei.</p>
          {components.map((part) => (
            <div key={part.name} style={styles.partCard}>
              <div style={styles.partTop}>
                <strong>{part.name}</strong>
                <span style={styles.tag}>{part.group}</span>
              </div>
              <p>{part.function}</p>
            </div>
          ))}
        </section>
      )}

      {activeTab === "Scheme" && (
        <section style={styles.section}>
          <h2 style={styles.heading}>Scheme funcționale orientative</h2>
          <p style={styles.muted}>Aceste scheme explică principiul de funcționare. Nu sunt scheme electrice OEM și nu trebuie folosite ca documentație de cablare.</p>

          <div style={styles.diagramCard}>
            <h3>Circuit hidraulic – principiu</h3>
            <div style={styles.diagram}>
              <div style={styles.diagramBox}>Schimbător principal</div>
              <span>↓</span>
              <div style={styles.diagramBox}>Pompă circulație</div>
              <span>↓</span>
              <div style={styles.diagramBox}>Tur instalație</div>
              <span>↓</span>
              <div style={styles.diagramBox}>Calorifere / încălzire</div>
              <span>↓</span>
              <div style={styles.diagramBox}>Retur instalație</div>
            </div>
          </div>

          <div style={styles.diagramCard}>
            <h3>Secvența de funcționare a arzătorului</h3>
            <div style={styles.diagram}>
              {["Cerere de căldură", "Verificare condiții de siguranță", "Pornire ventilator", "Verificare admisie / evacuare", "Aprindere", "Confirmare flacără", "Modulare și control"].map((item, i) => (
                <React.Fragment key={item}>
                  <div style={styles.diagramBox}>{i + 1}. {item}</div>
                  {i < 6 && <span>↓</span>}
                </React.Fragment>
              ))}
            </div>
          </div>

          <div style={styles.warning}>
            Pentru schemele electrice, conexiunile senzorilor și pinout-ul plăcii trebuie folosit manualul exact al codului de produs.
          </div>
        </section>
      )}

      {activeTab === "Manuale" && (
        <section style={styles.section}>
          <h2 style={styles.heading}>Documentație tehnică</h2>
          <p>Consultă documentația oficială și selectează modelul și generația corespunzătoare.</p>
          <a style={styles.linkButton} href="https://www.viessmann.com/" target="_blank" rel="noreferrer">
            Site oficial Viessmann ↗
          </a>
          <a style={styles.linkButton} href="https://www.viessmann.co.uk/en/support/fault-codes.html" target="_blank" rel="noreferrer">
            Verificare oficială coduri de eroare ↗
          </a>
          <a style={styles.linkButton} href="https://www.viessmann.co.uk/en/products/gas/vitodens-tools-and-services.html" target="_blank" rel="noreferrer">
            Manuale și ghiduri Vitodens ↗
          </a>
          <div style={styles.notice}>
            Linkurile duc la documentație generală sau regională. Pentru utilizare în România, verifică versiunea și codul de produs de pe plăcuța centralei.
          </div>
        </section>
      )}

      {activeTab === "Service" && (
        <section style={styles.section}>
          <h2 style={styles.heading}>Fișă intervenție service</h2>
          <label style={styles.fieldLabel}>Client</label>
          <input style={styles.input} value={service.client} onChange={(e) => setService({ ...service, client: e.target.value })} placeholder="Nume client" />
          <label style={styles.fieldLabel}>Telefon</label>
          <input style={styles.input} value={service.phone} onChange={(e) => setService({ ...service, phone: e.target.value })} placeholder="Număr de telefon" />
          <label style={styles.fieldLabel}>Adresă</label>
          <input style={styles.input} value={service.address} onChange={(e) => setService({ ...service, address: e.target.value })} placeholder="Adresa intervenției" />
          <label style={styles.fieldLabel}>Serie / cod produs</label>
          <input style={styles.input} value={service.serial} onChange={(e) => setService({ ...service, serial: e.target.value })} placeholder="Cod produs și serie" />
          <label style={styles.fieldLabel}>Presiune instalație (bar)</label>
          <input style={styles.input} value={service.pressure} onChange={(e) => setService({ ...service, pressure: e.target.value })} placeholder="Ex: 1.2 bar" />
          <label style={styles.fieldLabel}>Observații și lucrări efectuate</label>
          <textarea style={{ ...styles.input, minHeight: 100 }} value={service.notes} onChange={(e) => setService({ ...service, notes: e.target.value })} placeholder="Descriere intervenție..." />
          <button style={styles.primaryButton} onClick={copyService}>Copiază fișa de service</button>
        </section>
      )}

      <footer style={styles.footer}>SERVICE CENTRALE • VIESSMANN • {selectedModel.name}</footer>
    </div>
  );
}

const styles: Record<string, React.CSSProperties> = {
  page: {
    fontFamily: "Arial, sans-serif",
    color: "#172b35",
    background: "#f4f7f8",
    minHeight: "100vh",
    padding: "16px",
    boxSizing: "border-box",
  },
  header: {
    display: "flex",
    alignItems: "center",
    gap: 12,
    padding: "12px 0 18px",
  },
  logo: {
    width: 48,
    height: 48,
    borderRadius: 12,
    background: "#087c70",
    color: "white",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontSize: 28,
    fontWeight: 800,
    flexShrink: 0,
  },
  title: {
    fontSize: 21,
    margin: 0,
    letterSpacing: 1,
    color: "#087c70",
  },
  subtitle: {
    fontSize: 12,
    margin: "4px 0 0",
    color: "#61727a",
  },
  heading: {
    fontSize: 19,
    margin: "12px 0",
    color: "#153e46",
  },
  notice: {
    background: "#fff7df",
    border: "1px solid #ead69a",
    padding: 12,
    borderRadius: 10,
    fontSize: 13,
    lineHeight: 1.5,
    margin: "12px 0",
  },
  warning: {
    background: "#fff0ed",
    border: "1px solid #edc0b8",
    color: "#8c3428",
    padding: 12,
    borderRadius: 10,
    fontSize: 13,
    lineHeight: 1.5,
    marginTop: 12,
  },
  input: {
    display: "block",
    width: "100%",
    boxSizing: "border-box",
    border: "1px solid #cad5d9",
    borderRadius: 9,
    padding: "12px",
    fontSize: 14,
    background: "white",
    color: "#172b35",
    margin: "7px 0 13px",
  },
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(145px, 1fr))",
    gap: 10,
  },
  modelCard: {
    display: "flex",
    flexDirection: "column",
    alignItems: "flex-start",
    textAlign: "left",
    gap: 8,
    padding: 13,
    minHeight: 145,
    background: "white",
    border: "1px solid #dce5e7",
    borderRadius: 12,
    color: "#173b43",
    cursor: "pointer",
  },
  modelIcon: {
    background: "#e0f2ef",
    color: "#087c70",
    borderRadius: 8,
    padding: "5px 10px",
    fontWeight: 800,
    fontSize: 19,
  },
  openText: {
    color: "#087c70",
    fontSize: 11,
    marginTop: "auto",
  },
  footer: {
    textAlign: "center",
    color: "#8a999e",
    fontSize: 10,
    padding: "24px 0 8px",
  },
  backButton: {
    background: "white",
    border: "1px solid #dce5e7",
    borderRadius: 9,
    padding: "9px 12px",
    fontSize: 20,
    cursor: "pointer",
  },
  modelBanner: {
    display: "flex",
    flexDirection: "column",
    gap: 4,
    padding: 13,
    background: "#e2f1ef",
    borderRadius: 10,
    color: "#14574f",
    marginBottom: 12,
  },
  tabs: {
    display: "flex",
    gap: 6,
    overflowX: "auto",
    paddingBottom: 10,
    marginBottom: 8,
  },
  tab: {
    border: "1px solid #d4dfe2",
    background: "white",
    borderRadius: 8,
    padding: "9px 12px",
    whiteSpace: "nowrap",
    fontSize: 12,
    color: "#43575f",
    cursor: "pointer",
  },
  activeTab: {
    background: "#087c70",
    borderColor: "#087c70",
    color: "white",
    fontWeight: 700,
  },
  section: {
    background: "white",
    padding: 15,
    borderRadius: 12,
    border: "1px solid #e0e7e9",
    lineHeight: 1.55,
    fontSize: 14,
  },
  infoCard: {
    background: "#f3f7f7",
    padding: 13,
    borderRadius: 9,
    marginTop: 10,
  },
  muted: {
    color: "#718087",
    fontSize: 12,
  },
  list: {
    display: "flex",
    flexDirection: "column",
    gap: 7,
  },
  faultCard: {
    display: "flex",
    alignItems: "center",
    gap: 12,
    width: "100%",
    textAlign: "left",
    border: "1px solid #e0e7e9",
    background: "#fff",
    borderRadius: 9,
    padding: 12,
    cursor: "pointer",
    color: "#263b43",
  },
  faultCode: {
    color: "#087c70",
    background: "#e2f1ef",
    padding: "7px 9px",
    borderRadius: 7,
    minWidth: 34,
    textAlign: "center",
  },
  arrow: {
    marginLeft: "auto",
    color: "#087c70",
  },
  detailCard: {
    background: "#f8fafb",
    padding: 13,
    borderRadius: 10,
  },
  backLink: {
    border: 0,
    background: "transparent",
    color: "#087c70",
    padding: "5px 0",
    cursor: "pointer",
  },
  faultTitle: {
    color: "#087c70",
    fontSize: 18,
  },
  checkList: {
    display: "flex",
    flexDirection: "column",
    gap: 10,
  },
  checkRow: {
    display: "flex",
    alignItems: "center",
    gap: 10,
    padding: 9,
    background: "#f4f7f8",
    borderRadius: 8,
  },
  partCard: {
    borderBottom: "1px solid #e6ecee",
    padding: "12px 0",
  },
  partTop: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 8,
    flexWrap: "wrap",
  },
  tag: {
    background: "#e4f2ef",
    color: "#087c70",
    borderRadius: 20,
    padding: "4px 8px",
    fontSize: 10,
  },
  diagramCard: {
    background: "#f6f9f9",
    padding: 13,
    borderRadius: 10,
    marginTop: 12,
  },
  diagram: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    gap: 5,
    padding: 8,
  },
  diagramBox: {
    width: "90%",
    maxWidth: 300,
    textAlign: "center",
    background: "#e0f2ef",
    border: "1px solid #a8d4cb",
    borderRadius: 8,
    padding: 10,
    color: "#14574f",
    fontSize: 12,
  },
  linkButton: {
    display: "block",
    padding: 13,
    background: "#e2f1ef",
    color: "#087c70",
    textDecoration: "none",
    borderRadius: 9,
    margin: "9px 0",
    fontWeight: 700,
  },
  fieldLabel: {
    display: "block",
    fontSize: 12,
    fontWeight: 700,
    marginTop: 9,
    color: "#43575f",
  },
  primaryButton: {
    width: "100%",
    background: "#087c70",
    color: "white",
    border: 0,
    borderRadius: 9,
    padding: 13,
    fontSize: 14,
    fontWeight: 700,
    marginTop: 8,
    cursor: "pointer",
  },
};
