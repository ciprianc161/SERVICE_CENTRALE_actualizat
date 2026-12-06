
import { useEffect, useState } from "react";
import Motan from "./Motan.tsx";
import Ariston from "./Ariston.tsx";
import Ferroli from "./Ferroli.tsx";
import Vaillant from "./Vaillant.tsx";
import Immergas from "./Immergas.tsx";
import Viessmann from "./Viessmann.tsx";
import Baxi from "./Baxi.tsx";
import BibliotecaTehnica from "./BibliotecaTehnica";
import DeluxAI from "./DeluxAI";

type Identification = {
  model: string;
  productCode: string;
  serial: string;
  power: string;
  gas: string;
};

const emptyIdentification: Identification = {
  model: "",
  productCode: "",
  serial: "",
  power: "",
  gas: "",
};

const brands = [
  { name: "Motan", icon: "🔥", models: "K Plus, Condens, Sigma" },
  { name: "Ariston", icon: "♨️", models: "Clas, Genus, Cares" },
  { name: "Baxi", icon: "🌡️", models: "Duo-tec, Luna, Eco" },
  { name: "Vaillant", icon: "⚙️", models: "EcoTEC, turboTEC" },
  { name: "Immergas", icon: "🔥", models: "Victrix, Nike, Eolo" },
  { name: "Ferroli", icon: "🔧", models: "Bluehelix, Divacondens" },
  { name: "Bosch", icon: "⚡", models: "Condens, Gaz 6000" },
  { name: "Viessmann", icon: "♨️", models: "Vitodens, Vitopend" },
  { name: "Beretta", icon: "🔥", models: "Ciao, Mynute" },
  { name: "Saunier Duval", icon: "⚙️", models: "Thema, Isofast" },
];

const sections = [
  {
    icon: "🔎",
    name: "Diagnosticare",
    desc: "Identificare defecțiuni",
    color: "orange",
  },
  {
    icon: "📋",
    name: "Coduri eroare",
    desc: "Bază de date erori",
    color: "blue",
  },
  {
    icon: "🔌",
    name: "Scheme electrice",
    desc: "Conexiuni și circuite",
    color: "purple",
  },
  {
    icon: "⚙️",
    name: "Componente",
    desc: "Piese și identificare",
    color: "green",
  },
  {
    icon: "📚",
    name: "Biblioteca tehnică",
    desc: "Manuale, scheme și documentație service",
    color: "blue",
  },
  {
    icon: "✦",
    name: "DELUX AI",
    desc: "Asistent inteligent pentru diagnosticare",
    color: "green",
  },
  {
    icon: "🧰",
    name: "Fișe service",
    desc: "Intervenții și clienți",
    color: "orange",
  },
];

const errors = [
  {
    code: "E10",
    brand: "Motan",
    description:
      "Problemă legată de presiunea apei – verifică presiunea și presostatul, conform modelului.",
  },
  {
    code: "E11",
    brand: "Motan",
    description:
      "Eroare de supraveghere a flăcării – necesită verificări specifice modelului.",
  },
  {
    code: "501",
    brand: "Ariston",
    description:
      "Lipsă flacără detectată – verifică alimentarea cu gaz, aprinderea și detectarea flăcării.",
  },
  {
    code: "E02",
    brand: "Baxi",
    description:
      "Verifică semnificația codului în manualul exact al centralei.",
  },
];

function App() {
  const [search, setSearch] = useState("");
  const [active, setActive] = useState("Acasă");
  const [selectedBrand, setSelectedBrand] = useState("");
  const [selectedSection, setSelectedSection] = useState("");
  const [identification, setIdentification] =
    useState<Identification>(emptyIdentification);
  const [saved, setSaved] = useState(false);
  const [aiContext, setAiContext] = useState("");

  useEffect(() => {
    try {
      const stored = localStorage.getItem("service-centrale-identification");
      if (stored) {
        setIdentification({
          ...emptyIdentification,
          ...JSON.parse(stored),
        });
      }
    } catch {
      setIdentification(emptyIdentification);
    }
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(
        "service-centrale-identification",
        JSON.stringify(identification)
      );
    } catch {
      // Salvarea poate fi indisponibilă în unele browsere.
    }
  }, [identification]);

  const updateIdentification = (
    field: keyof Identification,
    value: string
  ) => {
    setIdentification((previous) => ({
      ...previous,
      [field]: value,
    }));
    setSaved(false);
  };

  const filteredBrands = brands.filter((brand) =>
    `${brand.name} ${brand.models}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  const filteredErrors = errors.filter((error) =>
    `${error.code} ${error.brand} ${error.description}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  const openBrand = (name: string) => {
    setSelectedBrand(name);
    setSelectedSection("");
    setSearch("");
    setActive("Centrale");
  };

  const backToCatalog = () => {
    setSelectedBrand("");
    setSelectedSection("");
    setActive("Centrale");
  };

  const renderBrandModule = () => {
    switch (selectedBrand) {
      case "Motan":
        return <Motan />;
      case "Ariston":
        return <Ariston />;
      case "Ferroli":
        return <Ferroli />;
      case "Vaillant":
        return <Vaillant />;
      case "Immergas":
        return <Immergas />;
      case "Viessmann":
        return <Viessmann />;
      case "Baxi":
        return <Baxi />;
      default:
        return (
          <div className="result">
            <strong>Modul în dezvoltare</strong>
            <p>
              Vom construi această secțiune cu informații tehnice,
              documentație și scheme pentru {selectedBrand}.
            </p>
          </div>
        );
    }
  };

  return (
    <main className="app">
      <style>{`
        * { box-sizing: border-box; }
        body {
          margin: 0;
          background: #0b1220;
          font-family: Arial, sans-serif;
        }
        .app {
          min-height: 100vh;
          background: #0b1220;
          color: #edf3fb;
          padding-bottom: 95px;
        }
        .header {
          padding: 22px 20px 18px;
          background: #111d30;
          border-bottom: 1px solid #26364c;
        }
        .top {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 12px;
        }
        .logo {
          font-size: 21px;
          font-weight: 900;
          letter-spacing: 1px;
        }
        .logo span { color: #f59e0b; }
        .tag {
          font-size: 10px;
          color: #91a5bd;
          letter-spacing: 2px;
          margin-top: 5px;
        }
        .status {
          border: 1px solid #34506a;
          padding: 7px 10px;
          border-radius: 20px;
          font-size: 11px;
          color: #8fe0b2;
          white-space: nowrap;
        }
        .welcome { padding: 24px 20px 10px; }
        .welcome h1 { font-size: 25px; margin: 0 0 8px; }
        .welcome p {
          color: #9aabc0;
          font-size: 13px;
          margin: 0;
          line-height: 1.5;
        }
        .search {
          margin: 18px 20px;
          display: flex;
          align-items: center;
          background: #17263a;
          border: 1px solid #33445a;
          border-radius: 12px;
          padding: 0 14px;
        }
        .search span { font-size: 20px; }
        .search input {
          width: 100%;
          background: transparent;
          border: 0;
          outline: none;
          color: white;
          padding: 16px 12px;
          font-size: 14px;
        }
        .section-title {
          padding: 16px 20px 10px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 8px;
        }
        .section-title h2 { font-size: 17px; margin: 0; }
        .section-title small { color: #91a5bd; font-size: 10px; }
        .actions {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 11px;
          padding: 5px 20px 20px;
        }
        .action {
          text-align: left;
          background: #17263a;
          border: 1px solid #293e56;
          border-radius: 13px;
          padding: 16px 12px;
          color: white;
          min-height: 105px;
          cursor: pointer;
        }
        .action:active, .brand:active {
          transform: scale(.98);
        }
        .action .ico { font-size: 24px; }
        .action strong {
          display: block;
          font-size: 13px;
          margin-top: 10px;
        }
        .action small {
          color: #9aabc0;
          display: block;
          margin-top: 5px;
          font-size: 11px;
        }
        .orange { border-left: 3px solid #f59e0b; }
        .blue { border-left: 3px solid #38a5e9; }
        .purple { border-left: 3px solid #a78bfa; }
        .green { border-left: 3px solid #34d399; }
        .brands {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 10px;
          padding: 5px 20px 20px;
        }
        .brand {
          background: #17263a;
          border: 1px solid #293e56;
          border-radius: 11px;
          padding: 13px 10px;
          text-align: left;
          color: white;
          cursor: pointer;
          min-width: 0;
        }
        .brand .brand-icon {
          font-size: 21px;
          margin-right: 7px;
        }
        .brand strong { font-size: 13px; }
        .brand small {
          display: block;
          color: #91a5bd;
          font-size: 10px;
          margin-top: 8px;
          line-height: 1.4;
        }
        .result {
          margin: 8px 20px;
          padding: 15px;
          border-radius: 12px;
          background: #17263a;
          border: 1px solid #33445a;
        }
        .result strong { color: #f5ad35; }
        .result p {
          color: #bdcadd;
          font-size: 12px;
          line-height: 1.5;
        }
        .back {
          margin: 15px 20px;
          background: #263951;
          color: white;
          border: 0;
          padding: 11px 16px;
          border-radius: 9px;
          cursor: pointer;
        }
        .identification {
          margin: 15px 20px 22px;
          padding: 17px;
          background: #17263a;
          border: 1px solid #3a506a;
          border-radius: 14px;
        }
        .identification h2 {
          font-size: 18px;
          margin: 0 0 7px;
        }
        .identification .hint {
          color: #a8b8ca;
          font-size: 12px;
          line-height: 1.5;
          margin: 0 0 16px;
        }
        .field { margin-bottom: 12px; }
        .field label {
          display: block;
          color: #cbd8e8;
          font-size: 12px;
          margin-bottom: 6px;
        }
        .field input, .field select {
          width: 100%;
          background: #0d1929;
          color: white;
          border: 1px solid #40536c;
          border-radius: 9px;
          padding: 12px;
          font-size: 14px;
          outline: none;
        }
        .field input:focus, .field select:focus {
          border-color: #38a5e9;
        }
        .save {
          width: 100%;
          padding: 13px;
          background: #176b50;
          color: white;
          border: 0;
          border-radius: 9px;
          font-weight: bold;
          margin-top: 5px;
        }
        .saved {
          color: #8fe0b2;
          font-size: 12px;
          margin-top: 10px;
        }
        .module {
          margin: 15px 0;
          color: #17263a;
          background: #f2f5f8;
          border-radius: 16px;
          overflow: hidden;
          padding: 12px;
        }
        .empty {
          padding: 20px;
          color: #9aabc0;
          font-size: 13px;
        }
        .footer {
          text-align: center;
          color: #61758e;
          font-size: 10px;
          padding: 12px;
        }
        .bottom {
          position: fixed;
          bottom: 0;
          left: 0;
          right: 0;
          display: flex;
          justify-content: space-around;
          background: #111d30;
          border-top: 1px solid #293e56;
          padding: 12px 4px calc(12px + env(safe-area-inset-bottom));
          z-index: 5;
        }
        .bottom button {
          border: 0;
          background: transparent;
          color: #91a5bd;
          font-size: 10px;
          cursor: pointer;
          padding: 4px;
        }
        .bottom button.active { color: #f5ad35; }
        .bottom span {
          display: block;
          font-size: 19px;
          margin-bottom: 5px;
        }
        @media (min-width: 700px) {
          .app { max-width: 850px; margin: auto; }
        }
      `}</style>

      <header className="header">
        <div className="top">
          <div>
            <div className="logo">
              SERVICE <span>CENTRALE</span>
            </div>
            <div className="tag">TECHNICAL SERVICE PLATFORM</div>
          </div>
          <div className="status">● ONLINE</div>
        </div>
      </header>

      {active === "Acasă" && !selectedBrand && !selectedSection && (
        <>
          <section className="welcome">
            <h1>Bine ai venit! 🔧</h1>
            <p>
              Platformă tehnică pentru diagnosticare, documentație
              și service centrale termice.
            </p>
          </section>

          <div className="search">
            <span>⌕</span>
            <input
              value={search}
              onChange={(event) => {
                setSearch(event.target.value);
                setSelectedBrand("");
                setSelectedSection("");
              }}
              placeholder="Caută marcă, model sau cod eroare..."
            />
          </div>

          {search ? (
            <>
              <div className="section-title">
                <h2>Rezultate căutare</h2>
              </div>
              {filteredBrands.map((brand) => (
                <button
                  className="brand"
                  key={brand.name}
                  onClick={() => openBrand(brand.name)}
                  style={{ margin: "5px 20px", width: "calc(100% - 40px)" }}
                >
                  <span className="brand-icon">{brand.icon}</span>
                  <strong>{brand.name}</strong>
                  <small>{brand.models}</small>
                </button>
              ))}
              {filteredErrors.map((error) => (
                <div className="result" key={error.brand + error.code}>
                  <strong>
                    {error.brand} — Eroare {error.code}
                  </strong>
                  <p>{error.description}</p>
                </div>
              ))}
              {filteredBrands.length === 0 &&
                filteredErrors.length === 0 && (
                  <p className="empty">
                    Nu am găsit rezultate. Încearcă alt termen.
                  </p>
                )}
            </>
          ) : (
            <>
              <div className="section-title">
                <h2>Acces rapid</h2>
                <small>TOATE MODULELE</small>
              </div>
              <div className="actions">
                {sections.map((section) => (
                  <button
                    className={`action ${section.color}`}
                    key={section.name}
                    onClick={() => {
                      setSelectedSection(section.name);
                      setActive(section.name);
                    }}
                  >
                    <span className="ico">{section.icon}</span>
                    <strong>{section.name}</strong>
                    <small>{section.desc}</small>
                  </button>
                ))}
              </div>
              <div className="section-title">
                <h2>Mărci de centrale</h2>
                <small>10 MĂRCI</small>
              </div>
              <div className="brands">
                {brands.map((brand) => (
                  <button
                    className="brand"
                    key={brand.name}
                    onClick={() => openBrand(brand.name)}
                  >
                    <span className="brand-icon">{brand.icon}</span>
                    <strong>{brand.name}</strong>
                    <small>{brand.models}</small>
                  </button>
                ))}
              </div>
              <div className="section-title">
                <h2>✦ Asistentul tău tehnic</h2>
                <small>DELUX AI INTEGRAT</small>
              </div>
              <div style={{ margin: "0 20px 22px" }}>
                <DeluxAI
                  compact
                  initialContext={[
                    "Aplicația: SERVICE CENTRALE.",
                    "Utilizatorul folosește catalogul cu 10 mărci, module tehnice și biblioteca PDF locală.",
                    identification.model && `Model introdus: ${identification.model}`,
                    identification.productCode && `Cod produs: ${identification.productCode}`,
                    identification.serial && `Serie: ${identification.serial}`,
                    identification.power && `Putere: ${identification.power}`,
                    identification.gas && `Tip gaz: ${identification.gas}`,
                    "Nu presupune că ai acces la PDF-urile locale. Cere pagina sau fragmentul relevant dacă este necesar."
                  ].filter(Boolean).join("\n")}
                />
              </div>
            </>
          )}
        </>
      )}

      {active === "Centrale" && !selectedBrand && (
        <>
          <div className="section-title">
            <h2>Mărci de centrale</h2>
            <small>SELECTEAZĂ MARCA</small>
          </div>
          <div className="brands">
            {brands.map((brand) => (
              <button
                className="brand"
                key={brand.name}
                onClick={() => openBrand(brand.name)}
              >
                <span className="brand-icon">{brand.icon}</span>
                <strong>{brand.name}</strong>
                <small>{brand.models}</small>
              </button>
            ))}
          </div>
        </>
      )}

      {selectedBrand && (
        <>
          <button className="back" onClick={backToCatalog}>
            ← Înapoi la catalog
          </button>

          <div className="section-title">
            <h2>{selectedBrand}</h2>
          </div>

          <div className="result">
            <strong>Modele disponibile în catalog</strong>
            <p>
              {brands.find((brand) => brand.name === selectedBrand)?.models}
            </p>
            <p>
              Urmează să adăugăm fișe tehnice, scheme și coduri de eroare
              verificate pentru fiecare model.
            </p>
          </div>

          <section className="identification">
            <h2>🔎 Identificare centrală</h2>
            <p className="hint">
              Completează datele de pe plăcuța tehnică. Informațiile
              sunt salvate automat pe acest dispozitiv.
            </p>

            <div className="field">
              <label>Marcă</label>
              <input value={selectedBrand} readOnly />
            </div>

            <div className="field">
              <label>Model centrală</label>
              <input
                value={identification.model}
                onChange={(event) =>
                  updateIdentification("model", event.target.value)
                }
                placeholder="Ex.: Luna Duo-tec"
              />
            </div>

            <div className="field">
              <label>Cod produs</label>
              <input
                value={identification.productCode}
                onChange={(event) =>
                  updateIdentification("productCode", event.target.value)
                }
                placeholder="Codul de pe plăcuța tehnică"
              />
            </div>

            <div className="field">
              <label>Număr de serie</label>
              <input
                value={identification.serial}
                onChange={(event) =>
                  updateIdentification("serial", event.target.value)
                }
                placeholder="Introdu seria centralei"
              />
            </div>

            <div className="field">
              <label>Putere (kW)</label>
              <input
                value={identification.power}
                onChange={(event) =>
                  updateIdentification("power", event.target.value)
                }
                placeholder="Ex.: 24"
              />
            </div>

            <div className="field">
              <label>Tip gaz</label>
              <select
                value={identification.gas}
                onChange={(event) =>
                  updateIdentification("gas", event.target.value)
                }
              >
                <option value="">Selectează tipul de gaz</option>
                <option value="G20 - Gaz natural">G20 - Gaz natural</option>
                <option value="G25">G25</option>
                <option value="G30 - GPL">G30 - GPL</option>
                <option value="G31 - GPL">G31 - GPL</option>
                <option value="Necunoscut">Nu cunosc</option>
              </select>
            </div>

            <button
              className="save"
              onClick={() => {
                try {
                  localStorage.setItem(
                    "service-centrale-identification",
                    JSON.stringify(identification)
                  );
                  setSaved(true);
                } catch {
                  setSaved(false);
                }
              }}
            >
              Salvează identificarea
            </button>

            {saved && (
              <div className="saved">
                ✓ Datele centralei au fost salvate pe acest dispozitiv.
              </div>
            )}
          </section>

          <button className="save" style={{ margin: "10px 20px", width: "calc(100% - 40px)", background: "#24486a" }} onClick={() => {
            setAiContext([`Context din SERVICE CENTRALE. Marcă selectată: ${selectedBrand}.`, identification.model && `Model: ${identification.model}`, identification.productCode && `Cod produs: ${identification.productCode}`, identification.serial && `Serie: ${identification.serial}`, identification.power && `Putere: ${identification.power}`, identification.gas && `Tip gaz: ${identification.gas}`, "Confirmă modelul și revizia înainte de a indica valori sau proceduri. Biblioteca PDF locală nu este transmisă automat către AI."].filter(Boolean).join("\n"));
            setSelectedBrand("");
            setSelectedSection("DELUX AI");
            setActive("DELUX AI");
          }}>✦ Întreabă DELUX AI despre {selectedBrand}</button>
          <div className="module">{renderBrandModule()}</div>
        </>
      )}

      {selectedSection && !selectedBrand && (
        <>
          <button
            className="back"
            onClick={() => {
              setSelectedSection("");
              setActive("Acasă");
            }}
          >
            ← Înapoi
          </button>
          <div className="section-title">
            <h2>{selectedSection}</h2>
          </div>
          <div className="result">
  {selectedSection === "Biblioteca tehnică" ? (
    <BibliotecaTehnica onAskAI={(context) => {
      setAiContext(context);
      setSelectedSection("DELUX AI");
      setActive("DELUX AI");
    }} />
  ) : selectedSection === "DELUX AI" ? (
    <DeluxAI initialContext={aiContext} />
  ) : (
    <>
      <strong>{selectedSection}</strong>
      <p>Modulul este în curs de dezvoltare. Poți cere ajutorul asistentului pentru această operațiune.</p>
      <button className="save" style={{ background: "#24486a" }} onClick={() => {
        setAiContext(`Utilizatorul solicită ajutor în secțiunea: ${selectedSection}. Cere marca, modelul și simptomele dacă lipsesc.`);
        setSelectedSection("DELUX AI");
        setActive("DELUX AI");
      }}>✦ Întreabă DELUX AI</button>
    </>
  )}
</div>
        </>
      )}

      <div className="footer">
        SERVICE CENTRALE • Versiune demonstrativă 1.1
      </div>

      <nav className="bottom">
        {[
          ["🏠", "Acasă"],
          ["🔥", "Centrale"],
          ["🔍", "Diagnostic"],
          ["📚", "Manuale"],
          ["🛠️","Biblioteca tehnică"],
          ["✦", "DELUX AI"],
          ["⚙️", "Setări"],
        ].map(([icon, name]) => (
          <button
            key={name}
            className={active === name ? "active" : ""}
            onClick={() => {
              setActive(name);
              setSearch("");
              setSelectedBrand("");
              setSelectedSection(name === "Acasă" || name === "Centrale" ? "" : name === "Manuale" ? "Biblioteca tehnică" : name);
            }}
          >
            <span>{icon}</span>
            {name}
          </button>
        ))}
      </nav>
    </main>
  );
}

export default App;
