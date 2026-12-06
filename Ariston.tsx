import React, { useMemo, useState } from "react";

type Model = { name: string; family: string; type: string; description: string; manual: string; official: string };
type BoilerError = { code: string; title: string; cause: string; checks: string[]; level: "Informativ" | "Atenție" | "Service autorizat"; group: string; models: string; verified?: boolean };

const MODELS: Model[] = [
 {name:"CLAS ONE",family:"CLAS ONE",type:"Combi / instant ACM",description:"Centrală murală în condensare, cu preparare instantanee ACM.",manual:"https://www.ariston.com/ro-ro/download-area",official:"https://www.ariston.com/ro-ro/produse/centrale-termice/condensare/clas-one"},
 {name:"CLAS ONE WI-FI",family:"CLAS ONE",type:"Combi / instant ACM",description:"Variantă conectată, cu funcții de control la distanță.",manual:"https://www.ariston.com/content/dam/ariston/ro/products/Manual%20Utilizare%20clas%20one%20wifi%20si%20clas%20b%20one%20wifi.pdf",official:"https://www.ariston.com/ro-ro/produse/centrale-termice/condensare/clas-one-wi-fi"},
 {name:"CLAS ONE SYSTEM",family:"CLAS ONE",type:"Doar încălzire / boiler extern",description:"Variantă System pentru instalații cu boiler extern.",manual:"https://www.ariston.com/content/dam/ariston/ro/products/central-heating/ariston-condensing-thermal-power-plants/clas-one-system/manual-de-instalare-clas-one-system.pdf",official:"https://www.ariston.com/ro-ro/produse/centrale-termice/condensare/clas-one-system"},
 {name:"GENUS ONE+",family:"GENUS ONE+",type:"Combi / instant ACM",description:"Centrală în condensare cu schimbător XtraTech și meniu inteligent.",manual:"https://www.ariston.com/content/dam/ariston/ro/products/central-heating/ariston-condensing-thermal-power-plants/genus-one-plus/manual-genus-one-2b.pdf",official:"https://www.ariston.com/ro-ro/produse/centrale-termice/condensare/genus-one-plus"},
 {name:"GENUS ONE+ WI-FI",family:"GENUS ONE+",type:"Combi / instant ACM",description:"Variantă conectată Wi-Fi.",manual:"https://www.ariston.com/content/dam/ariston/ro/products/central-heating/ariston-condensing-thermal-power-plants/genus-one-wi-fi/manual-genus-one-2b-wi-fi.pdf",official:"https://www.ariston.com/ro-ro/produse/centrale-termice/condensare/genus-one-plus"},
 {name:"GENUS ONE+ SYSTEM",family:"GENUS ONE+",type:"Doar încălzire / boiler extern",description:"Variantă System pentru boiler extern.",manual:"https://www.ariston.com/content/dam/ariston/ro/products/Manual%20de%20utilizare%20GENUS%20ONE%20plus.pdf",official:"https://www.ariston.com/ro-ro/produse/centrale-termice/condensare/genus-one-plus-system"},
 {name:"ALTEAS ONE+ NET",family:"ALTEAS ONE+",type:"Combi / instant ACM",description:"Familia premium conectată Ariston.",manual:"https://www.ariston.com/ro-ro/",official:"https://www.ariston.com/ro-ro/"},
 {name:"CARES S 24",family:"CARES S",type:"Combi / instant ACM",description:"Centrală murală în condensare, schimbător din inox.",manual:"https://www.ariston.com/content/dam/ariston/ro/products/central-heating/ariston-condensing-thermal-power-plants/cares-s-inox/manual-de-instalare-si-utilizare-cares-s.pdf",official:"https://www.ariston.com/ro-ro/produse/centrale-termice/condensare/cares-s-inox"},
 {name:"CARES S 30",family:"CARES S",type:"Combi / instant ACM",description:"Variantă de 30 kW a familiei CARES S.",manual:"https://www.ariston.com/content/dam/ariston/ro/products/central-heating/ariston-condensing-thermal-power-plants/cares-s-inox/manual-de-instalare-si-utilizare-cares-s.pdf",official:"https://www.ariston.com/ro-ro/produse/centrale-termice/condensare/cares-s-inox"}
];

const ERRORS: BoilerError[] = [
 {code:"101",title:"Supraîncălzire",cause:"Temperatura circuitului primar a depășit limita de siguranță.",checks:["Verifică presiunea, aerisirea și robineții instalației.","Verifică pompa, filtrul de retur și circulația.","Verifică schimbătorul primar pentru depuneri.","Verifică sondele și conexiunile conform schemei modelului."],level:"Service autorizat",group:"Circuit primar",models:"CARES S; verifică generația exactă",verified:true},
 ...["103","104","105","106","107"].map(code=>({code,title:"Circulație insuficientă",cause:"Protecția detectează debit insuficient în circuitul primar.",checks:["Verifică aerisirea și presiunea instalației.","Verifică filtrul, robineții și eventualele obturări.","Verifică funcționarea pompei și diferența tur-retur."],level:"Atenție" as const,group:"Circuit primar",models:"CARES S; verifică manualul versiunii",verified:true})),
 {code:"108",title:"Presiune insuficientă / lipsă apă",cause:"Centrala solicită completarea presiunii instalației.",checks:["Verifică pierderile și presiunea la rece.","Completează doar la presiunea recomandată de producător.","Dacă presiunea scade repetat, identifică pierderea; nu completa continuu."],level:"Atenție",group:"Circuit primar",models:"CARES S",verified:true},
 {code:"109",title:"Presiune instalație peste 3 bar",cause:"Presiune peste pragul indicat în documentația GENUS ONE+ Wi-Fi.",checks:["Verifică robinetul de umplere să fie închis.","Verifică vasul de expansiune cu circuitul de apă depresurizat.","Verifică robinetul de umplere pentru trecere internă."],level:"Service autorizat",group:"Circuit primar",models:"GENUS ONE+ Wi-Fi; confirmă modelul",verified:true},
 {code:"110",title:"Sondă tur încălzire - circuit deschis/scurtcircuit",cause:"Anomalie electrică detectată la sonda NTC de tur.",checks:["Verifică mufa și cablajul cu alimentarea izolată.","Măsoară rezistența NTC la temperatură cunoscută.","Compară cu tabelul NTC din manual."],level:"Atenție",group:"Senzori",models:"CARES S / GENUS ONE+ în funcție de versiune",verified:true},
 {code:"112",title:"Sondă retur încălzire - circuit deschis/scurtcircuit",cause:"Anomalie electrică la sonda NTC de retur.",checks:["Verifică conectorul și cablajul.","Măsoară rezistența sondei.","Compară valoarea cu tabelul producătorului."],level:"Atenție",group:"Senzori",models:"CARES S / GENUS ONE+ în funcție de versiune",verified:true},
 {code:"114",title:"Temperatura exterioară indisponibilă",cause:"Senzorul exterior sau valoarea externă configurată nu este disponibilă.",checks:["Verifică senzorul exterior și conexiunile.","Verifică configurarea și sursa temperaturii."],level:"Informativ",group:"Senzori",models:"CARES S / GENUS ONE+ în funcție de versiune",verified:true},
 {code:"116",title:"Termostat pardoseală deschis",cause:"Contactul de protecție al încălzirii în pardoseală este deschis.",checks:["Verifică termostatul de siguranță și cauza declanșării.","Verifică debitul și temperatura agentului termic.","Nu șunta protecția."],level:"Service autorizat",group:"Siguranțe",models:"Versiuni cu intrare de protecție pardoseală",verified:true},
 {code:"118",title:"Anomalie senzori circuit primar",cause:"Semnal nevalid sau problemă la senzorii circuitului primar.",checks:["Verifică sondele tur și retur.","Verifică mufele și cablajul.","Compară valorile cu tabelul NTC."],level:"Atenție",group:"Senzori",models:"CARES S",verified:true},
 ...["1P1","1P2","1P3"].map(code=>({code,title:"Semnalare circulație insuficientă",cause:"Avertizare de circulație/debit insuficient.",checks:["Verifică presiunea și aerisirea.","Verifică pompa și filtrul.","Verifică obturările circuitului."],level:"Atenție" as const,group:"Circuit primar",models:"CARES S",verified:true})),
 {code:"1P4",title:"Cantitate insuficientă de apă",cause:"Este necesară verificarea/completarea presiunii instalației.",checks:["Verifică presiunea și eventualele pierderi.","Verifică senzorul de presiune și cablajul."],level:"Atenție",group:"Circuit primar",models:"CARES S",verified:true},
 {code:"203",title:"Sondă boiler – circuit deschis/scurtcircuit",cause:"Anomalie a sondei inferioare a boilerului la configurațiile System.",checks:["Confirmă că centrala este versiune System cu boiler extern.","Verifică sonda boilerului și cablajul.","Confirmă codul în manualul configurației."],level:"Atenție",group:"Circuit ACM",models:"CARES S SYSTEM",verified:true},
 {code:"205",title:"Sondă integrare ACM / kit solar",cause:"Anomalie la sonda kitului solar opțional.",checks:["Verifică dacă este instalat kitul solar.","Verifică sonda, conectorul și cablajul."],level:"Atenție",group:"Circuit ACM",models:"CARES S; kit opțional",verified:true},
 {code:"209",title:"Supraîncălzire boiler",cause:"Temperatura acumulării a depășit limita de protecție.",checks:["Verifică sonda boilerului.","Verifică pompa/vană de încărcare și circulația.","Verifică reglajele conform manualului."],level:"Service autorizat",group:"Circuit ACM",models:"CARES S SYSTEM",verified:true},
 ...["301","302","303","304","305","306","307"].map((code,i)=>({code,title:["Eroare EEPROM display","Eroare comunicare","Eroare placă electronică","Prea multe resetări","Eroare placă principală","Eroare placă principală","Eroare placă principală"][i],cause:"Anomalie electronică sau de comunicație detectată de sistem.",checks:["Verifică alimentarea și împământarea.","Verifică mufele și cablajele.","Nu înlocui placa înainte de verificarea perifericelor și a procedurii din manual."],level:"Service autorizat" as const,group:"Electronică",models:"CARES S; GENUS ONE+ în funcție de versiune",verified:true})),
 {code:"309",title:"Eroare releu gaz",cause:"Controlul releului de comandă a gazului a eșuat.",checks:["Oprește centrala și urmează procedura de siguranță.","Verificarea plăcii și a circuitului de gaz se face de personal autorizat.","Nu alimenta direct vana și nu ocoli protecțiile."],level:"Service autorizat",group:"Electronică / gaz",models:"GENUS ONE+ Wi-Fi; unele versiuni CARES S",verified:true},
 {code:"315",title:"Eroare comunicare pompă",cause:"Comunicarea cu pompa nu este confirmată.",checks:["Verifică mufa și cablajul pompei.","Verifică alimentarea și compatibilitatea pompei.","Verifică placa și comunicația după schema modelului."],level:"Service autorizat",group:"Pompă",models:"GENUS ONE+ Wi-Fi",verified:true},
 {code:"3P9",title:"Întreținere programată",cause:"Notificare de mentenanță; nu reprezintă automat o defecțiune.",checks:["Efectuează revizia conform manualului.","Verifică sifonul de condens, arzătorul și evacuarea.","Resetează notificarea numai după efectuarea întreținerii."],level:"Informativ",group:"Întreținere",models:"GENUS ONE+",verified:true},
 {code:"501",title:"Lipsă flacără",cause:"Centrala nu detectează flacără în secvența de aprindere.",checks:["Verifică alimentarea cu gaz și robinetul.","Verifică admisia aerului, evacuarea și condensul.","Verifică electrodul de aprindere/ionizare și împământarea.","Presiunea gazului și vana se verifică numai cu aparatură adecvată."],level:"Service autorizat",group:"Aprindere",models:"CARES S / GENUS ONE+; confirmă versiunea",verified:true},
 {code:"502",title:"Flacără detectată cu vana de gaz închisă",cause:"Sistemul detectează semnal de flacără când comanda vanei este închisă.",checks:["Oprește centrala; nu reporni repetat.","Verificarea vanei, electrodului și plăcii se face de personal autorizat.","Nu alimenta direct vana de gaz."],level:"Service autorizat",group:"Aprindere / gaz",models:"CARES S",verified:true},
 {code:"504",title:"Detașare flacără",cause:"Flacăra se pierde în timpul funcționării.",checks:["Verifică alimentarea cu gaz.","Verifică admisia și evacuarea gazelor arse.","Verifică electrodul de ionizare și împământarea.","Analiza arderii se face cu analizor."],level:"Service autorizat",group:"Aprindere",models:"CARES S / GENUS ONE+",verified:true},
 {code:"5P1",title:"Prima încercare de aprindere eșuată",cause:"Prima încercare din secvența de aprindere nu a reușit.",checks:["Verifică alimentarea cu gaz.","Verifică electrodul și cablul conform manualului.","Verifică admisia, evacuarea și condensul."],level:"Atenție",group:"Aprindere",models:"CARES S",verified:true},
 {code:"5P2",title:"A doua încercare de aprindere eșuată",cause:"A doua încercare din secvența de aprindere nu a reușit.",checks:["Identifică motivul primei nereușite.","Verifică ionizarea și alimentarea cu gaz.","Nu repeta resetările fără diagnostic."],level:"Atenție",group:"Aprindere",models:"CARES S",verified:true},
 {code:"5P3",title:"Detașare flacără",cause:"Flacăra se desprinde sau se pierde în timpul funcționării.",checks:["Verifică alimentarea cu gaz și evacuarea.","Verifică electrodul de ionizare.","Analizează arderea cu instrumente adecvate."],level:"Service autorizat",group:"Aprindere",models:"CARES S",verified:true},
 {code:"602",title:"Intervenție sondă fum / temperatură fum ridicată",cause:"Protecția de temperatură a gazelor arse a intervenit.",checks:["Verifică traseul de evacuare pentru obturări.","Verifică schimbătorul și curățenia circuitului de fum.","Verifică senzorul conform manualului."],level:"Service autorizat",group:"Evacuare",models:"CARES S",verified:true},
 {code:"605",title:"Sondă fum – circuit deschis/scurtcircuit",cause:"Anomalie electrică la senzorul de fum.",checks:["Verifică senzorul și conectorul.","Verifică traseul cablului.","Măsoară numai conform procedurii producătorului."],level:"Service autorizat",group:"Evacuare",models:"CARES S",verified:true},
 {code:"612",title:"Turație ventilator insuficientă",cause:"Turația ventilatorului este prea mică sau comanda/cablajul nu este transmisă corect.",checks:["Verifică admisia și evacuarea pentru obturări.","Verifică ventilatorul, mufa și cablajul.","Verifică parametrii de ardere numai cu analizor."],level:"Service autorizat",group:"Ventilator / evacuare",models:"CARES S",verified:true}
];

const COMPONENTS = [
 ["Schimbător principal în condensare","Transferă căldura gazelor arse către agentul termic. Verifică depunerile, coroziunea, pierderile și evacuarea condensului."],
 ["Schimbător secundar ACM","Transferă căldura către apa menajeră la modelele cu preparare instantanee. Simptome: debit redus și variații de temperatură."],
 ["Pompă de circulație","Asigură circulația agentului termic. Verifică alimentarea, rotorul, aerul, zgomotele și semnalul de comandă."],
 ["Vană cu trei căi","Comută circuitul între încălzire și ACM. Verifică actuatorul, cursa mecanică și etanșarea."],
 ["Ventilator","Asigură admisia aerului și evacuarea gazelor arse. Verifică rotorul, mufa, turația și traseul de evacuare."],
 ["Vană de gaz","Controlează debitul de gaz către arzător. Intervențiile și reglajele sunt exclusiv pentru personal autorizat."],
 ["Arzător","Asigură arderea. Verifică depunerile, integritatea și garniturile conform manualului."],
 ["Electrod de aprindere","Produce scânteia. Verifică izolatorul, poziția, cablul și conexiunile."],
 ["Electrod de ionizare","Confirmă prezența flăcării. Verifică depunerile, poziția, cablul și împământarea."],
 ["Sondă NTC tur","Măsoară temperatura agentului termic pe tur. Compară rezistența cu tabelul NTC al modelului."],
 ["Sondă NTC retur","Măsoară temperatura agentului termic pe retur. Compară rezistența cu tabelul NTC al modelului."],
 ["Vas de expansiune","Preia dilatarea agentului termic. Verifică preîncărcarea numai cu circuitul de apă depresurizat."],
 ["Placă electronică PCB","Coordonează funcțiile centralei. Verifică alimentarea, conectorii, umezeala și perifericele înainte de înlocuire."],
 ["Senzor presiune apă","Monitorizează presiunea circuitului primar. Compară afișajul cu manometrul și verifică circuitul electric."],
 ["Sifon condens","Colectează condensul. Verifică umplerea, curățarea, obturarea și evacuarea."]
];

const TABS = ["Modele","Coduri eroare","Diagnostic","Componente","Scheme","Manuale","Fișă service"] as const;
type Tab = typeof TABS[number];

const input: React.CSSProperties = {width:"100%",padding:10,border:"1px solid #d1d5db",borderRadius:8,fontSize:14,boxSizing:"border-box",background:"white",color:"#111827"};
const panel: React.CSSProperties = {background:"white",border:"1px solid #e5e7eb",borderRadius:12,padding:14,marginBottom:12};
const btn: React.CSSProperties = {border:0,borderRadius:8,padding:"9px 12px",background:"#172554",color:"white",cursor:"pointer",fontWeight:600};

export default function Ariston() {
 const [tab,setTab]=useState<Tab>("Modele"),[modelSearch,setModelSearch]=useState(""),[selectedModel,setSelectedModel]=useState(MODELS[0].name),[errorSearch,setErrorSearch]=useState(""),[selectedError,setSelectedError]=useState("501"),[componentSearch,setComponentSearch]=useState(""),[selectedComponent,setSelectedComponent]=useState(COMPONENTS[0][0]),[manualModel,setManualModel]=useState(MODELS[0].name),[copied,setCopied]=useState(false),[diagModel,setDiagModel]=useState(MODELS[0].name),[diagError,setDiagError]=useState("501"),[diagChecks,setDiagChecks]=useState<Record<string,boolean>>({}),[diagNotes,setDiagNotes]=useState("");
 const [form,setForm]=useState({client:"",phone:"",address:"",model:"",serial:"",error:"",pressure:"",symptoms:"",diagnosis:"",work:"",parts:"",observations:""});

 const currentModel=MODELS.find(m=>m.name===selectedModel)||MODELS[0],currentManual=MODELS.find(m=>m.name===manualModel)||MODELS[0],currentError=ERRORS.find(e=>e.code===selectedError)||ERRORS[0],currentComponent=COMPONENTS.find(c=>c[0]===selectedComponent)||COMPONENTS[0];
 const diagnosticError=ERRORS.find(e=>e.code===diagError)||ERRORS[0];

 const diagnosticRelated=COMPONENTS.filter(c=>{
   const g=diagnosticError.group.toLowerCase();
   const n=c[0].toLowerCase();
   return (g.includes("pomp")&&n.includes("pomp"))||(g.includes("senzor")&&n.includes("sond"))||(g.includes("aprind")&&(n.includes("electrod")||n.includes("arzător")))||(g.includes("ventilator")&&n.includes("ventilator"))||(g.includes("electronic")&&n.includes("placă"))||(g.includes("circuit primar")&&(n.includes("pomp")||n.includes("schimbător")||n.includes("presiune")))||(g.includes("evacuare")&&(n.includes("ventilator")||n.includes("schimbător")||n.includes("condens")));
 });

 const filteredModels=useMemo(()=>MODELS.filter(m=>`${m.name} ${m.family} ${m.type}`.toLowerCase().includes(modelSearch.toLowerCase())),[modelSearch]);
 const filteredErrors=useMemo(()=>ERRORS.filter(e=>`${e.code} ${e.title} ${e.cause} ${e.group} ${e.models}`.toLowerCase().includes(errorSearch.toLowerCase())),[errorSearch]);
 const filteredComponents=useMemo(()=>COMPONENTS.filter(c=>`${c[0]} ${c[1]}`.toLowerCase().includes(componentSearch.toLowerCase())),[componentSearch]);

 const setField=(key:keyof typeof form,value:string)=>setForm(old=>({...old,[key]:value}));

 const copyReport=async()=>{
  const report=["FIȘĂ SERVICE ARISTON",`Client: ${form.client}`,`Telefon: ${form.phone}`,`Adresă: ${form.address}`,`Model: ${form.model}`,`Serie: ${form.serial}`,`Cod eroare: ${form.error}`,`Presiune: ${form.pressure}`,`Simptome: ${form.symptoms}`,`Diagnostic: ${form.diagnosis}`,`Lucrare: ${form.work}`,`Piese: ${form.parts}`,`Observații: ${form.observations}`].join("\n");
  try{
   await navigator.clipboard.writeText(report);
   setCopied(true);
   window.setTimeout(()=>setCopied(false),1800);
  }catch{
   window.prompt("Copiază fișa de service:",report);
  }
 };

 const field=(label:string,key:keyof typeof form,multi=false)=>
  <label style={{display:"block",marginBottom:10,fontSize:13,fontWeight:600,color:"#374151"}}>
   {label}
   {multi?
    <textarea rows={3} value={form[key]} onChange={e=>setField(key,e.target.value)} style={{...input,display:"block",marginTop:5}}/>:
    <input value={form[key]} onChange={e=>setField(key,e.target.value)} style={{...input,display:"block",marginTop:5}}/>
   }
  </label>;

 return <>
  <style>{`@media print { body { background:#fff !important; } .ariston-schemes { display:block !important; } .ariston-schemes svg { break-inside:avoid; } button { display:none !important; } }`}</style>
  <div style={{fontFamily:"Arial,sans-serif",color:"#111827",width:"100%",maxWidth:1100,margin:"0 auto"}}>
   <div style={{...panel,background:"#111827",color:"white",border:0}}>
    <div style={{fontSize:12,letterSpacing:2,opacity:.75}}>SERVICE CENTRALE</div>
    <h2 style={{margin:"6px 0",fontSize:24}}>ARISTON – Bază tehnică</h2>
    <div style={{fontSize:13,opacity:.8}}>Modele • Coduri • Diagnostic • Componente • Scheme • Fișă service</div>
   </div>

   <div style={{display:"flex",gap:6,overflowX:"auto",paddingBottom:8,marginBottom:12}}>
    {TABS.map(t=><button key={t} onClick={()=>setTab(t)} style={{...btn,whiteSpace:"nowrap",background:tab===t?"#1d4ed8":"#e5e7eb",color:tab===t?"white":"#1f2937"}}>{t}</button>)}
   </div>

   {tab==="Modele"&&<>
    <input placeholder="Caută model, familie sau tip..." value={modelSearch} onChange={e=>setModelSearch(e.target.value)} style={{...input,marginBottom:12}}/>
    <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(220px,1fr))",gap:10}}>
     {filteredModels.map(m=><div key={m.name} style={{...panel,margin:0,borderColor:selectedModel===m.name?"#2563eb":"#e5e7eb"}}>
      <div style={{fontSize:11,color:"#2563eb",fontWeight:700}}>{m.family}</div>
      <h3 style={{margin:"6px 0"}}>{m.name}</h3>
      <div style={{fontSize:12,color:"#6b7280"}}>{m.type}</div>
      <p style={{fontSize:13,lineHeight:1.5}}>{m.description}</p>
      <button style={btn} onClick={()=>{setSelectedModel(m.name);setManualModel(m.name);}}>Selectează modelul</button>
      {selectedModel===m.name&&<div style={{fontSize:12,color:"#047857",marginTop:8}}>Model selectat</div>}
     </div>)}
    </div>
    <div style={panel}>
     <h3>Model selectat: {currentModel.name}</h3>
     <p>{currentModel.description}</p>
     <button style={btn} onClick={()=>setTab("Manuale")}>Deschide documentația modelului</button>
    </div>
   </>}

   {tab==="Coduri eroare"&&<>
    <input placeholder="Caută cod, simptom sau componentă..." value={errorSearch} onChange={e=>setErrorSearch(e.target.value)} style={{...input,marginBottom:12}}/>
    <div style={{display:"grid",gridTemplateColumns:"minmax(110px,.75fr) minmax(0,2fr)",gap:10,alignItems:"start"}}>
     <div style={{...panel,padding:8,maxHeight:560,overflowY:"auto"}}>
      {filteredErrors.map(e=><button key={e.code} onClick={()=>setSelectedError(e.code)} style={{display:"block",width:"100%",textAlign:"left",padding:9,marginBottom:5,border:0,borderRadius:8,background:selectedError===e.code?"#dbeafe":"#f3f4f6",cursor:"pointer",color:"#111827"}}>
       <b>{e.code}</b><div style={{fontSize:11,marginTop:3}}>{e.title}</div>
      </button>)}
     </div>
     <div style={panel}>
      <div style={{display:"flex",justifyContent:"space-between",gap:8,flexWrap:"wrap"}}>
       <div><div style={{fontSize:12,color:"#6b7280"}}>COD ARISTON</div><h2 style={{margin:"3px 0"}}>{currentError.code}</h2></div>
       <span style={{fontSize:11,padding:6,borderRadius:20,background:currentError.level==="Service autorizat"?"#fee2e2":currentError.level==="Atenție"?"#fef3c7":"#dcfce7"}}>{currentError.level}</span>
      </div>
      <h3>{currentError.title}</h3>
      <p style={{fontSize:13,lineHeight:1.55}}>{currentError.cause}</p>
      <h4>Verificări recomandate</h4>
      <ol style={{paddingLeft:20,fontSize:13,lineHeight:1.65}}>{currentError.checks.map((c,i)=><li key={i}>{c}</li>)}</ol>
      <div style={{fontSize:12,padding:10,background:"#f3f4f6",borderRadius:8}}>
       <b>Grup:</b> {currentError.group}<br/>
       <b>Modele / aplicabilitate:</b> {currentError.models}<br/>
       <b>Statut:</b> {currentError.verified?"Identificat în documentația familiei menționate; confirmă revizia exactă.":"Orientativ – verifică obligatoriu manualul modelului."}
      </div>
      <p style={{fontSize:11,color:"#6b7280",lineHeight:1.5}}>Codurile pot diferi între generații și versiuni de placă. Lucrările la gaz, ardere și evacuare se execută numai de personal autorizat.</p>
     </div>
    </div>
   </>}

   {tab==="Diagnostic"&&<div style={panel}>
    <h3 style={{marginTop:0}}>Diagnostic interactiv Ariston</h3>
    <p style={{fontSize:13,color:"#4b5563",lineHeight:1.5}}>Selectează modelul și codul afișat. Aplicația îți ordonează verificările ca listă de lucru. Bifează fiecare etapă după ce ai verificat-o și notează constatările.</p>
    <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(220px,1fr))",gap:10}}>
     <label style={{fontSize:13,fontWeight:600}}>Model centrală
      <select value={diagModel} onChange={e=>{setDiagModel(e.target.value);setDiagChecks({});}} style={{...input,display:"block",marginTop:5}}>
       {MODELS.map(m=><option key={m.name} value={m.name}>{m.name}</option>)}
      </select>
     </label>
     <label style={{fontSize:13,fontWeight:600}}>Cod afișat
      <select value={diagError} onChange={e=>{setDiagError(e.target.value);setDiagChecks({});}} style={{...input,display:"block",marginTop:5}}>
       {ERRORS.map(e=><option key={e.code} value={e.code}>{e.code} – {e.title}</option>)}
      </select>
     </label>
    </div>
    <div style={{marginTop:12,padding:12,borderRadius:9,background:"#eff6ff"}}>
     <div style={{fontSize:11,color:"#1d4ed8",fontWeight:700}}>REZUMAT DIAGNOSTIC</div>
     <h3 style={{margin:"5px 0"}}>{diagnosticError.code} – {diagnosticError.title}</h3>
     <p style={{fontSize:13,lineHeight:1.5,margin:"6px 0"}}>{diagnosticError.cause}</p>
     <div style={{fontSize:12}}><b>Familie/model documentat:</b> {diagnosticError.models}</div>
     <div style={{fontSize:12,marginTop:4}}><b>Nivel:</b> {diagnosticError.level}</div>
    </div>
    <h4>Pașii de verificare</h4>
    <div style={{display:"grid",gap:8}}>
     {diagnosticError.checks.map((step,i)=><label key={`${diagError}-${i}`} style={{display:"flex",gap:9,alignItems:"flex-start",padding:10,border:"1px solid #e5e7eb",borderRadius:8,background:diagChecks[`${diagError}-${i}`]?"#ecfdf5":"#fff",fontSize:13,lineHeight:1.45}}>
      <input type="checkbox" checked={!!diagChecks[`${diagError}-${i}`]} onChange={e=>setDiagChecks(old=>({...old,[`${diagError}-${i}`]:e.target.checked}))} style={{marginTop:2}}/>
      <span>{step}</span>
     </label>)}
    </div>
    <div style={{fontSize:12,color:"#4b5563",marginTop:8}}>Progres: {diagnosticError.checks.filter((_,i)=>diagChecks[`${diagError}-${i}`]).length} / {diagnosticError.checks.length} verificări bifate</div>
    <h4>Componente posibil implicate</h4>
    {diagnosticRelated.length>0?<div style={{display:"flex",flexWrap:"wrap",gap:7}}>{diagnosticRelated.map(c=><button key={c[0]} onClick={()=>{setSelectedComponent(c[0]);setTab("Componente");}} style={{...btn,background:"#e0e7ff",color:"#1e3a8a"}}>{c[0]}</button>)}</div>:<p style={{fontSize:12,color:"#6b7280"}}>Consultă lista de verificări și schema OEM a modelului.</p>}
    <h4>Constatări tehnician</h4>
    <textarea rows={4} value={diagNotes} onChange={e=>setDiagNotes(e.target.value)} placeholder="Notează măsurători, valori NTC, presiune, tensiuni verificate, piese suspecte și concluzia..." style={{...input,resize:"vertical"}}/>
    <div style={{display:"flex",gap:8,flexWrap:"wrap",marginTop:10}}>
     <button style={btn} onClick={()=>{setField("model",diagModel);setField("error",diagError);setField("diagnosis",`${diagnosticError.title}\n${diagnosticError.cause}\nVerificări bifate: ${diagnosticError.checks.filter((_,i)=>diagChecks[`${diagError}-${i}`]).join("; ")}\nConstatări: ${diagNotes}`);setTab("Fișă service");}}>Transferă diagnosticul în fișa service</button>
     <button style={{...btn,background:"#6b7280"}} onClick={()=>{setDiagChecks({});setDiagNotes("");}}>Resetează verificările</button>
    </div>
    <p style={{fontSize:11,color:"#6b7280",lineHeight:1.5,marginTop:12}}>Important: selectarea unui cod nu confirmă automat că acel cod se aplică tuturor variantelor modelului. Verifică manualul corespunzător codului produsului și reviziei plăcii.</p>
   </div>}

   {tab==="Componente"&&<>
    <input placeholder="Caută componentă sau simptom..." value={componentSearch} onChange={e=>setComponentSearch(e.target.value)} style={{...input,marginBottom:12}}/>
    <div style={{display:"grid",gridTemplateColumns:"minmax(130px,1fr) minmax(0,2fr)",gap:10}}>
     <div style={panel}>
      {filteredComponents.map(c=><button key={c[0]} onClick={()=>setSelectedComponent(c[0])} style={{display:"block",width:"100%",textAlign:"left",padding:9,marginBottom:5,border:0,borderRadius:8,background:selectedComponent===c[0]?"#dbeafe":"#f3f4f6"}}>{c[0]}</button>)}
     </div>
     <div style={panel}>
      <h3>{currentComponent[0]}</h3>
      <p style={{fontSize:14,lineHeight:1.6}}>{currentComponent[1]}</p>
      <div style={{fontSize:12,color:"#6b7280"}}>Identifică piesa după modelul complet și seria centralei; pot exista versiuni diferite.</div>
     </div>
    </div>
   </>}

   {tab==="Scheme"&&<div className="ariston-schemes">
    <div style={panel}>
     <div style={{display:"flex",justifyContent:"space-between",gap:8,alignItems:"center",flexWrap:"wrap"}}>
      <div><h3 style={{margin:"0 0 4px"}}>Ansamblul centralei – vedere funcțională</h3><div style={{fontSize:12,color:"#6b7280"}}>{selectedModel} · desen explicativ offline</div></div>
      <button style={btn} onClick={()=>window.print()}>Printează / Salvează PDF</button>
     </div>
     <p style={{fontSize:12,lineHeight:1.5,color:"#6b7280"}}>Reprezentare de principiu a componentelor întâlnite la centralele murale Ariston în condensare. Poziția fizică și configurația diferă în funcție de familie, putere și versiune.</p>
     <svg viewBox="0 0 760 570" role="img" aria-label="Schiță funcțională a centralei Ariston și componente" style={{width:"100%",height:"auto",background:"#fff",border:"1px solid #d1d5db",borderRadius:8}}>
      <rect x="190" y="24" width="380" height="510" rx="18" fill="#f8fafc" stroke="#334155" strokeWidth="3"/>
      <text x="380" y="52" textAnchor="middle" fontSize="17" fontWeight="bold" fill="#0f172a">CARCASĂ CENTRALĂ MURALĂ</text>
      <rect x="270" y="72" width="220" height="52" rx="7" fill="#dbeafe" stroke="#2563eb" strokeWidth="2"/>
      <text x="380" y="94" textAnchor="middle" fontSize="13" fontWeight="bold" fill="#1e3a8a">1. Cameră de ardere</text>
      <text x="380" y="111" textAnchor="middle" fontSize="10" fill="#1e3a8a">arzător + electrod aprindere/ionizare</text>
      <rect x="302" y="140" width="156" height="72" rx="8" fill="#ffedd5" stroke="#c2410c" strokeWidth="2"/>
      <text x="380" y="168" textAnchor="middle" fontSize="13" fontWeight="bold" fill="#9a3412">2. Schimbător primar</text>
      <text x="380" y="186" textAnchor="middle" fontSize="10" fill="#9a3412">condensare / circuit primar</text>
      <rect x="485" y="77" width="65" height="60" rx="6" fill="#e0e7ff" stroke="#4338ca" strokeWidth="2"/>
      <text x="517" y="101" textAnchor="middle" fontSize="11" fontWeight="bold" fill="#312e81">3.</text>
      <text x="517" y="116" textAnchor="middle" fontSize="10" fill="#312e81">Ventilator</text>
      <path d="M485 107 L458 107" stroke="#4338ca" strokeWidth="2" fill="none"/>
      <rect x="214" y="145" width="70" height="60" rx="6" fill="#e0f2fe" stroke="#0369a1" strokeWidth="2"/>
      <text x="249" y="169" textAnchor="middle" fontSize="11" fontWeight="bold" fill="#075985">4.</text>
      <text x="249" y="184" textAnchor="middle" fontSize="10" fill="#075985">Vană gaz</text>
      <path d="M284 175 L302 175" stroke="#0369a1" strokeWidth="2"/>
      <rect x="315" y="232" width="130" height="56" rx="7" fill="#dcfce7" stroke="#15803d" strokeWidth="2"/>
      <text x="380" y="255" textAnchor="middle" fontSize="13" fontWeight="bold" fill="#166534">5. Pompă</text>
      <text x="380" y="271" textAnchor="middle" fontSize="10" fill="#166534">circulație agent termic</text>
      <rect x="215" y="235" width="83" height="58" rx="7" fill="#fef3c7" stroke="#b45309" strokeWidth="2"/>
      <text x="256" y="258" textAnchor="middle" fontSize="11" fontWeight="bold" fill="#92400e">6.</text>
      <text x="256" y="274" textAnchor="middle" fontSize="10" fill="#92400e">Vană 3 căi</text>
      <path d="M298 263 L315 263" stroke="#b45309" strokeWidth="2"/>
      <rect x="462" y="232" width="88" height="58" rx="7" fill="#fce7f3" stroke="#be185d" strokeWidth="2"/>
      <text x="506" y="255" textAnchor="middle" fontSize="11" fontWeight="bold" fill="#9d174d">7.</text>
      <text x="506" y="271" textAnchor="middle" fontSize="10" fill="#9d174d">Vas exp.</text>
      <path d="M445 260 L462 260" stroke="#be185d" strokeWidth="2"/>
      <rect x="305" y="315" width="150" height="62" rx="7" fill="#cffafe" stroke="#0e7490" strokeWidth="2"/>
      <text x="380" y="339" textAnchor="middle" fontSize="12" fontWeight="bold" fill="#155e75">8. Schimbător ACM</text>
      <text x="380" y="355" textAnchor="middle" fontSize="10" fill="#155e75">secundar – modele combi</text>
      <rect x="214" y="395" width="100" height="58" rx="7" fill="#ede9fe" stroke="#6d28d9" strokeWidth="2"/>
      <text x="264" y="418" textAnchor="middle" fontSize="11" fontWeight="bold" fill="#5b21b6">9.</text>
      <text x="264" y="434" textAnchor="middle" fontSize="10" fill="#5b21b6">Sifon condens</text>
      <rect x="346" y="400" width="105" height="56" rx="7" fill="#e5e7eb" stroke="#475569" strokeWidth="2"/>
      <text x="398" y="423" textAnchor="middle" fontSize="11" fontWeight="bold" fill="#334155">10. PCB</text>
      <text x="398" y="439" textAnchor="middle" fontSize="10" fill="#334155">placă electronică</text>
      <rect x="475" y="395" width="75" height="58" rx="7" fill="#f1f5f9" stroke="#475569" strokeWidth="2"/>
      <text x="512" y="418" textAnchor="middle" fontSize="11" fontWeight="bold" fill="#334155">11.</text>
      <text x="512" y="434" textAnchor="middle" fontSize="10" fill="#334155">Senzori</text>
      <path d="M380 212 L380 232 M380 288 L380 315 M345 377 L310 395 M415 377 L398 400 M445 345 L475 395" stroke="#64748b" strokeWidth="2" fill="none" strokeDasharray="5 4"/>
      <path d="M190 178 L110 178 L110 145" stroke="#dc2626" strokeWidth="3" fill="none"/>
      <text x="104" y="128" textAnchor="middle" fontSize="11" fill="#b91c1c">Evacuare fum</text>
      <path d="M570 178 L650 178 L650 145" stroke="#0ea5e9" strokeWidth="3" fill="none"/>
      <text x="650" y="128" textAnchor="middle" fontSize="11" fill="#0369a1">Admisie aer</text>
      <path d="M190 330 L105 330" stroke="#dc2626" strokeWidth="3"/>
      <text x="103" y="318" textAnchor="middle" fontSize="11" fill="#b91c1c">Tur încălzire</text>
      <path d="M570 330 L655 330" stroke="#2563eb" strokeWidth="3"/>
      <text x="655" y="318" textAnchor="middle" fontSize="11" fill="#1d4ed8">Retur încălzire</text>
      <path d="M190 365 L105 365" stroke="#0ea5e9" strokeWidth="3"/>
      <text x="103" y="385" textAnchor="middle" fontSize="11" fill="#0369a1">Apă rece</text>
      <path d="M570 365 L655 365" stroke="#f97316" strokeWidth="3"/>
      <text x="655" y="385" textAnchor="middle" fontSize="11" fill="#c2410c">ACM caldă</text>
      <path d="M264 453 L264 500 L220 500" stroke="#7c3aed" strokeWidth="2"/>
      <text x="215" y="517" fontSize="10" fill="#5b21b6">Evacuare condens</text>
     </svg>
     <div style={{fontSize:12,lineHeight:1.65,marginTop:10}}>
      <b>Legendă:</b> 1 cameră ardere; 2 schimbător primar; 3 ventilator; 4 vană gaz; 5 pompă; 6 vană cu 3 căi; 7 vas expansiune; 8 schimbător secundar ACM (numai combi); 9 sifon condens; 10 placă electronică; 11 senzori.
     </div>
    </div>

    <div style={panel}>
     <div style={{display:"flex",justifyContent:"space-between",gap:8,alignItems:"center",flexWrap:"wrap"}}>
      <div><h3 style={{margin:"0 0 4px"}}>Schemă electrică funcțională</h3><div style={{fontSize:12,color:"#6b7280"}}>Blocuri și legături principale · desen offline</div></div>
      <button style={btn} onClick={()=>window.print()}>Printează / Salvează PDF</button>
     </div>
     <p style={{fontSize:12,color:"#6b7280",lineHeight:1.5}}>Desen de orientare pentru înțelegerea circuitelor. Nu reprezintă schema de cablare OEM și nu indică borne sau pini de conectare.</p>
     <svg viewBox="0 0 760 610" role="img" aria-label="Schema electrică funcțională a centralei Ariston" style={{width:"100%",height:"auto",background:"#fff",border:"1px solid #d1d5db",borderRadius:8}}>
      <rect x="285" y="30" width="190" height="65" rx="8" fill="#e0e7ff" stroke="#4338ca" strokeWidth="2"/>
      <text x="380" y="56" textAnchor="middle" fontSize="14" fontWeight="bold" fill="#312e81">ALIMENTARE 230 V</text><text x="380" y="76" textAnchor="middle" fontSize="11" fill="#312e81">L · N · PE / protecție</text>
      <path d="M380 95 L380 130" stroke="#334155" strokeWidth="3"/>
      <rect x="265" y="130" width="230" height="88" rx="8" fill="#dbeafe" stroke="#1d4ed8" strokeWidth="3"/>
      <text x="380" y="162" textAnchor="middle" fontSize="16" fontWeight="bold" fill="#1e3a8a">PLACA ELECTRONICĂ PCB</text>
      <text x="380" y="184" textAnchor="middle" fontSize="11" fill="#1e3a8a">control / protecții / comenzi</text>
      <text x="380" y="201" textAnchor="middle" fontSize="10" fill="#1e3a8a">conectorii diferă după model și revizie</text>
      <g stroke="#475569" strokeWidth="2" fill="none">
       <path d="M265 165 L120 165 L120 240"/><path d="M495 165 L640 165 L640 240"/>
       <path d="M310 218 L180 290"/><path d="M450 218 L580 290"/>
       <path d="M330 218 L260 405"/><path d="M430 218 L500 405"/>
       <path d="M380 218 L380 485"/>
      </g>
      <g fontSize="12" textAnchor="middle">
       <rect x="35" y="240" width="170" height="65" rx="7" fill="#dcfce7" stroke="#15803d" strokeWidth="2"/><text x="120" y="265" fontWeight="bold" fill="#166534">Senzori</text><text x="120" y="283" fill="#166534">NTC tur/retur, presiune</text>
       <rect x="555" y="240" width="170" height="65" rx="7" fill="#ffedd5" stroke="#c2410c" strokeWidth="2"/><text x="640" y="265" fontWeight="bold" fill="#9a3412">Intrări / siguranțe</text><text x="640" y="283" fill="#9a3412">debit, fum, termostate</text>
       <rect x="95" y="290" width="170" height="65" rx="7" fill="#cffafe" stroke="#0e7490" strokeWidth="2"/><text x="180" y="315" fontWeight="bold" fill="#155e75">Pompă</text><text x="180" y="333" fill="#155e75">comandă / feedback*</text>
       <rect x="495" y="290" width="170" height="65" rx="7" fill="#fce7f3" stroke="#be185d" strokeWidth="2"/><text x="580" y="315" fontWeight="bold" fill="#9d174d">Ventilator</text><text x="580" y="333" fill="#9d174d">comandă / turație*</text>
       <rect x="175" y="405" width="170" height="65" rx="7" fill="#fef3c7" stroke="#b45309" strokeWidth="2"/><text x="260" y="430" fontWeight="bold" fill="#92400e">Vană gaz</text><text x="260" y="448" fill="#92400e">comandă controlată</text>
       <rect x="415" y="405" width="170" height="65" rx="7" fill="#ede9fe" stroke="#6d28d9" strokeWidth="2"/><text x="500" y="430" fontWeight="bold" fill="#5b21b6">Aprindere / ionizare</text><text x="500" y="448" fill="#5b21b6">electrod și detecție flacără</text>
       <rect x="285" y="485" width="190" height="65" rx="7" fill="#f1f5f9" stroke="#475569" strokeWidth="2"/><text x="380" y="510" fontWeight="bold" fill="#334155">Interfață utilizator</text><text x="380" y="528" fill="#334155">display / BUS / accesorii*</text>
      </g>
      <text x="380" y="580" textAnchor="middle" fontSize="10" fill="#64748b">*Funcția și tipul semnalului diferă în funcție de placa electronică.</text>
     </svg>
     <div style={{fontSize:12,lineHeight:1.6,marginTop:10}}>
      <b>Circuite reprezentate:</b> alimentare și protecție, placa principală, senzori NTC, senzor presiune/debit, pompă, ventilator, vană de gaz, aprindere și ionizare, interfață și accesorii BUS.
     </div>
    </div>

    <div style={panel}>
     <h3 style={{marginTop:0}}>Documentație OEM – opțională</h3>
     <p style={{fontSize:13,lineHeight:1.5}}>Pentru schema exactă a cablajului, conectorilor, bornelor și pieselor, selectează modelul în secțiunea Manuale și deschide manualul original. Aceste linkuri necesită internet; schemele funcționale de mai sus rămân disponibile offline.</p>
     <button style={btn} onClick={()=>setTab("Manuale")}>Deschide manualele</button>
    </div>
   </div>}

   {tab==="Manuale"&&<>
    <div style={panel}>
     <h3>Documentație tehnică Ariston</h3>
     <label style={{fontSize:13,fontWeight:600}}>Alege modelul
      <select value={manualModel} onChange={e=>setManualModel(e.target.value)} style={{...input,display:"block",marginTop:6}}>
       {MODELS.map(m=><option key={m.name}>{m.name}</option>)}
      </select>
     </label>
     <h3>{currentManual.name}</h3>
     <p style={{fontSize:13}}>{currentManual.description}</p>
     <div style={{display:"flex",gap:8,flexWrap:"wrap"}}>
      <a href={currentManual.manual} target="_blank" rel="noreferrer" style={{...btn,textDecoration:"none",display:"inline-block"}}>Deschide manual</a>
      <a href={currentManual.official} target="_blank" rel="noreferrer" style={{...btn,background:"#374151",textDecoration:"none",display:"inline-block"}}>Pagina Ariston</a>
     </div>
    </div>
    <div style={panel}>
     <h4>Surse tehnice</h4>
     <ul style={{fontSize:13,lineHeight:1.8}}>
      <li><a href="https://www.ariston.com/ro-ro/produse/centrale-termice/condensare/cares-s-inox" target="_blank" rel="noreferrer">CARES S – Ariston România</a></li>
      <li><a href="https://www.ariston.com/ro-ro/produse/centrale-termice/condensare/genus-one-plus" target="_blank" rel="noreferrer">GENUS ONE+ – Ariston România</a></li>
      <li><a href="https://www.ariston.com/ro-ro/download-area" target="_blank" rel="noreferrer">Ariston – zonă oficială de descărcare documente</a></li>
      <li><a href="https://www.ariston.com/ro-ro/produse/centrale-termice/condensare/clas-one-wi-fi" target="_blank" rel="noreferrer">CLAS ONE WI-FI – manual oficial</a></li>
      <li><a href="https://www.ariston.com/ro-ro/produse/centrale-termice/condensare/clas-one-system" target="_blank" rel="noreferrer">CLAS ONE SYSTEM – manual instalare și utilizare</a></li>
      <li><a href="https://www.ariston.com/ro-ro/produse/centrale-termice/condensare/alteas-one-net" target="_blank" rel="noreferrer">ALTEAS ONE+ NET – manual oficial</a></li>
      <li><a href="https://www.ariston.com/ro-ro/" target="_blank" rel="noreferrer">Portal Ariston România</a></li>
     </ul>
     <p style={{fontSize:11,color:"#6b7280"}}>Unele modele CLAS și ALTEAS nu au aici un PDF direct verificat; linkul conduce la portalul producătorului. Verifică seria și codul produsului.</p>
    </div>
   </>}

   {tab==="Fișă service"&&<div style={panel}>
    <h3>Fișă de intervenție – Ariston</h3>
    <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(220px,1fr))",gap:"0 12px"}}>
     {field("Client","client")}
     {field("Telefon","phone")}
     {field("Adresă","address")}
     {field("Model centrală","model")}
     {field("Serie centrală","serial")}
     {field("Cod eroare","error")}
     {field("Presiune instalație (bar)","pressure")}
    </div>
    {field("Simptome reclamate","symptoms",true)}
    {field("Diagnostic","diagnosis",true)}
    {field("Lucrare efectuată","work",true)}
    {field("Piese utilizate","parts",true)}
    {field("Observații","observations",true)}
    <div style={{display:"flex",gap:8,flexWrap:"wrap"}}>
     <button style={btn} onClick={copyReport}>{copied?"Fișă copiată":"Copiază fișa service"}</button>
     <button style={{...btn,background:"#6b7280"}} onClick={()=>setForm({client:"",phone:"",address:"",model:"",serial:"",error:"",pressure:"",symptoms:"",diagnosis:"",work:"",parts:"",observations:""})}>Resetează formularul</button>
    </div>
   </div>}

   <div style={{fontSize:11,color:"#6b7280",lineHeight:1.5,padding:"4px 2px 16px"}}>
    Bază de lucru pentru tehnician. Codurile și procedurile trebuie confruntate cu manualul OEM aferent codului exact al centralei și reviziei plăcii. Nu înlocuiește documentația producătorului sau procedurile de siguranță. Pentru documentație tehnică suplimentară, consultă <a href="https://www.ariston.com/ro-ro/centru-de-service/instrumente-service" target="_blank" rel="noreferrer">Instrumente Service / Expert Fix Ariston</a>.
   </div>
  </div>
 </>;
}