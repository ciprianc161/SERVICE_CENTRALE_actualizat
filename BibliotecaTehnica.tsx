import { useEffect, useMemo, useState, type CSSProperties } from "react";

type TechnicalDocument = {
  id: string;
  brand: string;
  model: string;
  category: string;
  title: string;
  language: string;
  source: string;
  fileName: string;
  blob: Blob;
  addedAt: number;
};

type Candidate = {
  id: string;
  brand: string;
  model: string;
  title: string;
  category: string;
  language: string;
  pages: string;
  contents: string;
  source: string;
  sourceUrl: string;
};

const BRANDS = [
  "Motan", "Ariston", "Baxi", "Vaillant", "Immergas",
  "Ferroli", "Bosch", "Viessmann", "Beretta", "Saunier Duval",
];

const MODELS: Record<string, string[]> = {
  Motan: ["MK Dens 25", "MK Dens 36", "C38", "Condens 100", "Condens Plus 200"],
  Ariston: ["Clas One", "Clas One System", "Genus One+", "Alteas One+", "Cares S"],
  Baxi: ["Luna Duo-Tec E", "Luna Platinum", "Eco 4S", "Main 5", "Nuvola Duo-Tec"],
  Vaillant: ["ecoTEC plus", "ecoTEC pro", "ecoTEC pure", "turboTEC", "atmoTEC"],
  Immergas: ["Victrix Tera 28/32", "Victrix Tera", "Victrix Omnia", "Zeus Superior", "Hercules"],
  Ferroli: ["Bluehelix Tech", "Bluehelix Maxima", "Divacondens", "Easytech"],
  Bosch: ["Condens 2300i W", "Condens 2500 W", "Condens 7000i W"],
  Viessmann: ["Vitodens 050-W", "Vitodens 100-W", "Vitodens 200-W", "Vitodens 300-W"],
  Beretta: ["Ciao X", "Exclusive Evo X", "Quadra", "Mynute"],
  "Saunier Duval": ["Isofast Condens F 35 E", "Isotwin Condens", "Thelia Condens", "MicraCom Condens"],
};

const CATEGORIES = [
  "Manual de service", "Manual instalare", "Manual utilizare",
  "Schemă hidraulică", "Schemă electrică", "Placă electronică (PCB)",
  "Vedere explodată", "Piese și coduri OEM", "Diagnosticare", "Coduri de eroare",
];

const CANDIDATES: Candidate[] = [
  {
    id: "immergas-victrix-tera-28-32",
    brand: "Immergas",
    model: "Victrix Tera 28/32",
    title: "Victrix Tera 28/32 – Instrucțiuni și recomandări",
    category: "Manual tehnic (instalator/utilizator/tehnician)",
    language: "Română",
    pages: "Document PDF identificat; include secțiuni pentru tehnician",
    contents: "Schema hidraulică, schema electrică (secțiunea 3.2), legendă componente și conectori, defecte și cauze, programarea plăcii electronice.",
    source: "Documentație Immergas găzduită de un distribuitor",
    sourceUrl: "https://imoca.ro/wp-content/uploads/2017/12/manual-immergas-victrix-tera-28-32.pdf",
  },
  {
    id: "baxi-luna-duo-tec-e",
    brand: "Baxi",
    model: "Luna Duo-Tec E",
    title: "Luna Duo-Tec E – Manual de instrucțiuni",
    category: "Manual utilizator/instalator",
    language: "Română inclusă în PDF multilingv",
    pages: "23 pagini numerotate în cuprins",
    contents: "Conexiuni electrice, funcții speciale, identificarea defecțiunilor, componente de reglare și siguranță, întreținere anuală și înlocuirea componentelor.",
    source: "Baxi România",
    sourceUrl: "https://www.baxi.ro/wp-content/uploads/2024/10/LUNA-DUO-TEC-E-Manual-Instructiuni_2021.pdf",
  },
  {
    id: "saunier-isofast-condens-f35e",
    brand: "Saunier Duval",
    model: "Isofast Condens F 35 E",
    title: "Isofast Condens – Instructions for use, installation and servicing",
    category: "Manual instalare și service",
    language: "Engleză",
    pages: "Cuprinsul indică secțiunea service la paginile 54–73",
    contents: "Schema electrică la paginile 60–61, identificarea a 17 componente, diagnosticare, înlocuire piese și catalog piese de schimb.",
    source: "Document PDF public găzduit pe server S3",
    sourceUrl: "https://bff-web.s3.eu-west-1.amazonaws.com/wp-content/uploads/20210507114234/saunier-duval-boiler-isofast-condens.pdf",
  },
];

const DB_NAME = "service-centrale-library";
const STORE_NAME = "documents";
const DB_VERSION = 1;

function openDatabase(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    if (!("indexedDB" in window)) {
      reject(new Error("Acest browser nu permite stocarea locală IndexedDB."));
      return;
    }
    const request = indexedDB.open(DB_NAME, DB_VERSION);
    request.onupgradeneeded = () => {
      const db = request.result;
      if (!db.objectStoreNames.contains(STORE_NAME)) {
        const store = db.createObjectStore(STORE_NAME, { keyPath: "id" });
        store.createIndex("brand", "brand", { unique: false });
        store.createIndex("model", "model", { unique: false });
      }
    };
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error || new Error("Nu s-a putut deschide biblioteca locală."));
  });
}

async function getAllDocuments(): Promise<TechnicalDocument[]> {
  const db = await openDatabase();
  return new Promise((resolve, reject) => {
    const request = db.transaction(STORE_NAME, "readonly").objectStore(STORE_NAME).getAll();
    request.onsuccess = () => resolve(request.result as TechnicalDocument[]);
    request.onerror = () => reject(request.error);
    request.transaction?.addEventListener("complete", () => db.close());
  });
}

async function saveDocument(document: TechnicalDocument): Promise<void> {
  const db = await openDatabase();
  return new Promise((resolve, reject) => {
    const transaction = db.transaction(STORE_NAME, "readwrite");
    transaction.objectStore(STORE_NAME).put(document);
    transaction.oncomplete = () => { db.close(); resolve(); };
    transaction.onerror = () => { db.close(); reject(transaction.error); };
  });
}

async function deleteDocument(id: string): Promise<void> {
  const db = await openDatabase();
  return new Promise((resolve, reject) => {
    const transaction = db.transaction(STORE_NAME, "readwrite");
    transaction.objectStore(STORE_NAME).delete(id);
    transaction.oncomplete = () => { db.close(); resolve(); };
    transaction.onerror = () => { db.close(); reject(transaction.error); };
  });
}

const panel: CSSProperties = {
  background: "#17263a", border: "1px solid #33445a", borderRadius: 13,
  padding: 14, marginBottom: 13, color: "#edf3fb",
};
const input: CSSProperties = {
  width: "100%", padding: 12, borderRadius: 9, border: "1px solid #40536c",
  background: "#0d1929", color: "#fff", fontSize: 14, boxSizing: "border-box",
};
const button: CSSProperties = {
  padding: "10px 12px", borderRadius: 9, border: "1px solid #40536c",
  background: "#263951", color: "#fff", cursor: "pointer", fontSize: 13,
};
const muted: CSSProperties = { color: "#a8b8ca", fontSize: 12, lineHeight: 1.5 };

export default function BibliotecaTehnica({ onAskAI }: { onAskAI?: (context: string) => void }) {
  const [brand, setBrand] = useState("Toate mărcile");
  const [model, setModel] = useState("");
  const [category, setCategory] = useState("Toate documentele");
  const [search, setSearch] = useState("");
  const [documents, setDocuments] = useState<TechnicalDocument[]>([]);
  const [selectedId, setSelectedId] = useState("");
  const [activeTab, setActiveTab] = useState<"local" | "catalog">("local");
  const [formBrand, setFormBrand] = useState("Motan");
  const [formModel, setFormModel] = useState("MK Dens 25");
  const [formCategory, setFormCategory] = useState("Manual de service");
  const [formTitle, setFormTitle] = useState("");
  const [formLanguage, setFormLanguage] = useState("Română");
  const [formSource, setFormSource] = useState("Documentație tehnică");
  const [files, setFiles] = useState<File[]>([]);
  const [notice, setNotice] = useState("");
  const [loading, setLoading] = useState(true);
  const [objectUrl, setObjectUrl] = useState("");

  const refresh = async () => {
    setLoading(true);
    try {
      setDocuments(await getAllDocuments());
      setNotice("");
    } catch (error) {
      setNotice(error instanceof Error ? error.message : "Eroare la citirea bibliotecii locale.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { void refresh(); }, []);

  const availableModels = brand === "Toate mărcile"
    ? Object.entries(MODELS).flatMap(([b, list]) => list.map(m => `${b} — ${m}`))
    : MODELS[brand] || [];

  const filteredDocuments = useMemo(() => documents.filter(doc => {
    const text = `${doc.brand} ${doc.model} ${doc.title} ${doc.category} ${doc.fileName}`.toLowerCase();
    return (brand === "Toate mărcile" || doc.brand === brand)
      && (!model || doc.model === model || `${doc.brand} — ${doc.model}` === model)
      && (category === "Toate documentele" || doc.category === category)
      && text.includes(search.toLowerCase());
  }), [documents, brand, model, category, search]);

  const selectedDocument = documents.find(doc => doc.id === selectedId);

  useEffect(() => {
    if (!selectedDocument) {
      if (objectUrl) URL.revokeObjectURL(objectUrl);
      setObjectUrl("");
      return;
    }
    const url = URL.createObjectURL(selectedDocument.blob);
    setObjectUrl(url);
    return () => URL.revokeObjectURL(url);
    // objectUrl is deliberately not a dependency; each selected PDF gets one URL.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedId]);

  const addFiles = async () => {
    if (!files.length) {
      setNotice("Alege mai întâi unul sau mai multe fișiere PDF.");
      return;
    }
    if (files.some(file => file.type !== "application/pdf" && !file.name.toLowerCase().endsWith(".pdf"))) {
      setNotice("Biblioteca acceptă doar fișiere PDF.");
      return;
    }
    try {
      for (const file of files) {
        const doc: TechnicalDocument = {
          id: `${Date.now()}-${Math.random().toString(36).slice(2)}`,
          brand: formBrand,
          model: formModel,
          category: formCategory,
          title: formTitle.trim() || file.name.replace(/\.pdf$/i, ""),
          language: formLanguage,
          source: formSource,
          fileName: file.name,
          blob: file,
          addedAt: Date.now(),
        };
        await saveDocument(doc);
      }
      setFiles([]);
      setFormTitle("");
      await refresh();
      setNotice(`${files.length} PDF salvat(e) în biblioteca locală a acestui dispozitiv.`);
      setActiveTab("local");
    } catch (error) {
      setNotice(error instanceof Error ? error.message : "Nu s-au putut salva fișierele. Verifică spațiul disponibil.");
    }
  };

  const removeSelected = async () => {
    if (!selectedId) return;
    if (!window.confirm("Ștergi acest PDF din biblioteca locală a dispozitivului?")) return;
    await deleteDocument(selectedId);
    setSelectedId("");
    await refresh();
    setNotice("Document șters din biblioteca locală.");
  };

  return (
    <main style={{ color: "#edf3fb", width: "100%", minWidth: 0 }}>
      <header style={{ marginBottom: 14 }}>
        <div style={{ color: "#55b9e8", fontSize: 11, letterSpacing: 2, fontWeight: 700 }}>SERVICE CENTRALE</div>
        <h2 style={{ fontSize: 22, margin: "5px 0" }}>Biblioteca tehnică</h2>
        <p style={muted}>Documente PDF păstrate pe dispozitiv și consultabile fără internet după salvare.</p>
        {onAskAI && <button style={{ ...button, background: "#24486a", marginTop: 8, width: "100%" }} onClick={() => onAskAI("Utilizatorul se află în Biblioteca tehnică. Ajută-l să găsească și să interpreteze documentația pentru marca, modelul și categoria selectate. Nu pretinde că ai citit PDF-uri care nu au fost încărcate.")}>✦ Întreabă DELUX AI despre documentație</button>}
        <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginTop: 9 }}>
          <span style={{ ...muted, background: "#123d32", color: "#8fe0b2", padding: "5px 9px", borderRadius: 20 }}>● Stocare locală</span>
          <span style={{ ...muted, background: "#263951", padding: "5px 9px", borderRadius: 20 }}>{documents.length} PDF salvate</span>
        </div>
      </header>

      {notice && (
        <div role="status" style={{ ...panel, borderColor: "#47765f", color: "#b8f1d0" }}>
          {notice}
          <button style={{ ...button, float: "right", padding: "3px 8px" }} onClick={() => setNotice("")}>Închide</button>
        </div>
      )}

      {selectedDocument ? (
        <section style={panel}>
          <button style={button} onClick={() => setSelectedId("")}>← Înapoi la bibliotecă</button>
          <h3 style={{ marginBottom: 4 }}>{selectedDocument.title}</h3>
          <p style={muted}>{selectedDocument.brand} · {selectedDocument.model} · {selectedDocument.category}</p>
          <p style={muted}>{selectedDocument.fileName} · {selectedDocument.language} · {selectedDocument.source}</p>
          {onAskAI && <button style={{ ...button, background: "#24486a", marginBottom: 10 }} onClick={() => onAskAI(`Document selectat: ${selectedDocument.title}. Marcă: ${selectedDocument.brand}. Model: ${selectedDocument.model}. Categorie: ${selectedDocument.category}. Fișierul este salvat local, dar conținutul său nu este transmis automat către AI. Cere utilizatorului fragmentul sau pagina relevantă dacă este necesar.`)}>✦ Întreabă DELUX AI despre acest document</button>}
          {objectUrl && (
            <iframe title={selectedDocument.title} src={objectUrl} style={{ width: "100%", height: "70vh", border: "1px solid #52647a", borderRadius: 8, background: "#fff" }} />
          )}
          <button style={{ ...button, marginTop: 10, borderColor: "#9b4545" }} onClick={() => void removeSelected()}>Șterge PDF</button>
        </section>
      ) : (
        <>
          <div style={{ display: "flex", gap: 8, marginBottom: 12 }}>
            <button style={{ ...button, flex: 1, background: activeTab === "local" ? "#176b50" : "#263951" }} onClick={() => setActiveTab("local")}>PDF-urile mele ({documents.length})</button>
            <button style={{ ...button, flex: 1, background: activeTab === "catalog" ? "#176b50" : "#263951" }} onClick={() => setActiveTab("catalog")}>Catalog documente</button>
          </div>

          {activeTab === "local" ? (
            <>
              <section style={panel}>
                <h3 style={{ marginTop: 0 }}>Caută în documentele salvate</h3>
                <input style={input} value={search} onChange={e => setSearch(e.target.value)} placeholder="Model, cod, piesă, titlu..." />
                <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(135px,1fr))", gap: 9, marginTop: 10 }}>
                  <label style={muted}>Marcă
                    <select style={input} value={brand} onChange={e => { setBrand(e.target.value); setModel(""); }}>
                      <option>Toate mărcile</option>
                      {BRANDS.map(b => <option key={b}>{b}</option>)}
                    </select>
                  </label>
                  <label style={muted}>Model
                    <select style={input} value={model} onChange={e => setModel(e.target.value)}>
                      <option value="">Toate modelele</option>
                      {availableModels.map(m => <option key={m} value={m}>{m}</option>)}
                    </select>
                  </label>
                  <label style={muted}>Categorie
                    <select style={input} value={category} onChange={e => setCategory(e.target.value)}>
                      <option>Toate documentele</option>
                      {CATEGORIES.map(c => <option key={c}>{c}</option>)}
                    </select>
                  </label>
                </div>
              </section>

              <section style={panel}>
                <h3 style={{ marginTop: 0 }}>Documente disponibile offline</h3>
                {loading ? <p style={muted}>Se încarcă biblioteca...</p> :
                  filteredDocuments.length === 0 ? (
                    <div style={{ textAlign: "center", padding: "18px 5px" }}>
                      <div style={{ fontSize: 34 }}>📚</div>
                      <strong>Nu ai încă PDF-uri salvate pe acest dispozitiv.</strong>
                      <p style={muted}>Adaugă documente în secțiunea „Importă PDF”. După salvare, se păstrează în această aplicație și pot fi deschise fără internet.</p>
                    </div>
                  ) : filteredDocuments.map(doc => (
                    <button key={doc.id} onClick={() => setSelectedId(doc.id)} style={{ ...button, display: "block", width: "100%", textAlign: "left", marginTop: 8, padding: 13 }}>
                      <strong>📄 {doc.title}</strong>
                      <div style={muted}>{doc.brand} · {doc.model}</div>
                      <div style={muted}>{doc.category} · {doc.language}</div>
                    </button>
                  ))}
              </section>
            </>
          ) : (
            <section style={panel}>
              <h3 style={{ marginTop: 0 }}>Catalog de documente identificate</h3>
              <p style={muted}>Aceste documente au fost identificate și conținutul lor a fost verificat în sursele disponibile. Nu sunt încă stocate pe telefon; pentru acces offline trebuie importat PDF-ul original.</p>
              {CANDIDATES.map(candidate => (
                <article key={candidate.id} style={{ border: "1px solid #40536c", borderRadius: 10, padding: 12, marginTop: 10 }}>
                  <strong>{candidate.title}</strong>
                  <div style={{ ...muted, marginTop: 4 }}>{candidate.brand} · {candidate.model} · {candidate.language}</div>
                  <p style={{ ...muted, marginBottom: 5 }}><b style={{ color: "#dce8f5" }}>Conține:</b> {candidate.contents}</p>
                  <p style={muted}>{candidate.pages}</p>
                  <p style={muted}>Sursă identificată: {candidate.source}</p>
                  <p style={{ color: "#f6c56b", fontSize: 11, marginBottom: 0 }}>PDF-ul original trebuie importat pentru utilizare offline.</p>
                </article>
              ))}
            </section>
          )}

          <section style={panel}>
            <h3 style={{ marginTop: 0 }}>Importă PDF în biblioteca offline</h3>
            <p style={muted}>Alege PDF-ul descărcat pe telefon, selectează marca și modelul, apoi salvează-l. Fișierul va fi păstrat în memoria locală a aplicației.</p>
            <div style={{ display: "grid", gap: 10 }}>
              <label style={muted}>Marcă
                <select style={input} value={formBrand} onChange={e => { setFormBrand(e.target.value); setFormModel(MODELS[e.target.value]?.[0] || ""); }}>
                  {BRANDS.map(b => <option key={b}>{b}</option>)}
                </select>
              </label>
              <label style={muted}>Model
                <select style={input} value={formModel} onChange={e => setFormModel(e.target.value)}>
                  {(MODELS[formBrand] || []).map(m => <option key={m}>{m}</option>)}
                </select>
              </label>
              <label style={muted}>Categorie
                <select style={input} value={formCategory} onChange={e => setFormCategory(e.target.value)}>
                  {CATEGORIES.map(c => <option key={c}>{c}</option>)}
                </select>
              </label>
              <label style={muted}>Titlu document (opțional)
                <input style={input} value={formTitle} onChange={e => setFormTitle(e.target.value)} placeholder="Ex.: Manual service – revizia 2024" />
              </label>
              <label style={muted}>Limba
                <select style={input} value={formLanguage} onChange={e => setFormLanguage(e.target.value)}>
                  {["Română", "Engleză", "Franceză", "Germană", "Italiană", "Altă limbă"].map(l => <option key={l}>{l}</option>)}
                </select>
              </label>
              <label style={muted}>Proveniență / sursă
                <input style={input} value={formSource} onChange={e => setFormSource(e.target.value)} />
              </label>
              <label style={{ ...muted, border: "1px dashed #60758d", borderRadius: 9, padding: 13 }}>
                Selectează PDF-uri
                <input style={{ ...input, marginTop: 7 }} type="file" accept="application/pdf,.pdf" multiple onChange={e => setFiles(Array.from(e.target.files || []))} />
                {files.length > 0 && <span style={{ display: "block", marginTop: 6, color: "#8fe0b2" }}>{files.length} fișier(e) selectate</span>}
              </label>
              <button style={{ ...button, background: "#176b50", padding: 13, fontWeight: 700 }} onClick={() => void addFiles()}>Salvează PDF-urile pe acest dispozitiv</button>
            </div>
          </section>
        </>
      )}

      <p style={{ ...muted, padding: "0 4px" }}>
        Notă: fișierele importate sunt păstrate local în browserul/dispozitivul curent. Dacă ștergi datele browserului sau dezinstalezi aplicația, copiile locale pot fi pierdute. Păstrează și o copie de siguranță a PDF-urilor.
      </p>
    </main>
  );
}
