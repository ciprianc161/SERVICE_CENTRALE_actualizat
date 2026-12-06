
import React, { useMemo, useState } from "react";

type BoilerModel = {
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
  models: string;
  warning?: string;
};

const models: BoilerModel[] = [
  {
    name: "LUNA DUO-TEC",
    family: "Luna Duo-tec",
    type: "Condensare murală",
    description: "Centrală murală în condensare, disponibilă în variante combi și system, în funcție de configurație.",
  },
  {
    name: "LUNA DUO-TEC E",
    family: "Luna Duo-tec E",
    type: "Condensare murală",
    description: "Gamă de centrale în condensare pentru încălzire și preparare ACM.",
  },
  {
    name: "LUNA PLATINUM",
    family: "Luna Platinum",
    type: "Condensare murală",
    description: "Gamă de centrale în condensare cu automatizare electronică avansată.",
  },
  {
    name: "LUNA PLATINUM+",
    family: "Luna Platinum+",
    type: "Condensare murală",
    description: "Centrală în condensare cu reglaj electronic și modulare.",
  },
  {
    name: "LUNA 3",
    family: "Luna 3",
    type: "Centrală murală",
    description: "Gamă tradițională de centrale murale Baxi.",
  },
  {
    name: "LUNA 3 COMFORT",
    family: "Luna 3 Comfort",
    type: "Centrală murală",
    description: "Centrală murală pentru încălzire și apă caldă menajeră.",
  },
  {
    name: "LUNA 3 AVANT",
    family: "Luna 3 Avant",
    type: "Condensare murală",
    description: "Gamă de centrale în condensare.",
  },
  {
    name: "LUNA IN PLUS",
    family: "Luna IN Plus",
    type: "Condensare murală",
    description: "Centrală murală în condensare.",
  },
  {
    name: "ECO 4S",
    family: "Eco 4S",
    type: "Centrală murală",
    description: "Centrală murală pentru încălzire și preparare ACM.",
  },
  {
    name: "ECO 5 BLUE",
    family: "Eco 5 Blue",
    type: "Centrală murală",
    description: "Gamă de centrale murale Baxi.",
  },
  {
    name: "ECO 3",
    family: "Eco 3",
    type: "Centrală murală",
    description: "Centrală murală convențională.",
  },
  {
    name: "MAIN 5",
    family: "Main 5",
    type: "Centrală murală",
    description: "Centrală murală compactă pentru încălzire și ACM.",
  },
  {
    name: "MAIN FOUR",
    family: "Main Four",
    type: "Centrală murală",
    description: "Centrală murală convențională.",
  },
  {
    name: "MAIN ECO COMPACT",
    family: "Main Eco Compact",
    type: "Condensare murală",
    description: "Centrală compactă în condensare, combi sau system.",
  },
  {
    name: "DUO-TEC COMPACT",
    family: "Duo-tec Compact",
    type: "Condensare murală",
    description: "Centrală murală compactă în condensare.",
  },
  {
    name: "PLATINUM COMPACT",
    family: "Platinum Compact",
    type: "Condensare murală",
    description: "Centrală murală în condensare.",
  },
  {
    name: "NUVOLA 3",
    family: "Nuvola 3",
    type: "Condensare cu acumulare",
    description: "Centrală cu rezervor integrat pentru apă caldă, în funcție de versiune.",
  },
  {
    name: "NUVOLA DUO-TEC",
    family: "Nuvola Duo-tec",
    type: "Condensare cu acumulare",
    description: "Centrală în condensare cu acumulare ACM.",
  },
  {
    name: "ECOBLUE",
    family: "EcoBlue",
    type: "Condensare murală",
    description: "Gamă de centrale murale în condensare.",
  },
  {
    name: "BAXI 200",
    family: "Baxi 200",
    type: "Condensare murală",
    description: "Gamă modernă de centrale în condensare.",
  },
  {
    name: "BAXI 400",
    family: "Baxi 400",
    type: "Condensare murală",
    description: "Gamă modernă de centrale în condensare.",
  },
  {
    name: "BAXI 600",
    family: "Baxi 600",
    type: "Condensare murală",
    description: "Gamă de centrale combi și system.",
  },
  {
    name: "BAXI 800",
    family: "Baxi 800",
    type: "Condensare murală",
    description: "Gamă de centrale combi și system.",
  },
];

const faults: Fault[] = [
  {
    code: "E09",
    title: "Defecțiune conexiune vană de gaz",
    cause: "Problemă detectată în conexiunea sau circuitul de comandă al vanei de gaz.",
    checks: [
      "Verifică mufa și cablajul vanei de gaz.",
      "Verifică alimentarea și circuitul de comandă.",
      "Verifică bobinele și rezistențele conform documentației modelului.",
      "Verifică placa electronică.",
    ],
    models: "Anumite generații Baxi",
    warning: "Intervențiile asupra circuitului de gaz sunt rezervate personalului autorizat.",
  },
  {
    code: "E10",
    title: "Sondă externă defectă",
    cause: "Sonda exterioară este deconectată, întreruptă sau are un scurtcircuit.",
    checks: [
      "Verifică dacă sonda exterioară este montată.",
      "Verifică cablul și conexiunile.",
      "Măsoară rezistența sondei și compară cu tabelul producătorului.",
      "Verifică intrarea sondei pe placa electronică.",
    ],
    models: "Anumite generații Baxi",
  },
  {
    code: "E12",
    title: "Presostat diferențial apă - contact deschis",
    cause: "Circuitul de detectare a debitului nu confirmă circulația necesară.",
    checks: [
      "Verifică presiunea instalației.",
      "Verifică aerul din instalație.",
      "Verifică pompa și circulația.",
      "Verifică presostatul și cablajul.",
    ],
    models: "Modele compatibile cu acest sistem de detectare",
  },
  {
    code: "E13",
    title: "Presostat diferențial apă - contact închis",
    cause: "Contactul de detectare a debitului rămâne închis în condiții necorespunzătoare.",
    checks: [
      "Verifică presostatul diferențial.",
      "Verifică blocajele hidraulice.",
      "Verifică conexiunile electrice.",
      "Verifică placa electronică.",
    ],
    models: "Modele compatibile cu acest sistem de detectare",
  },
  {
    code: "E15",
    title: "Comandă vană de gaz",
    cause: "Automatizarea detectează o anomalie în comanda vanei de gaz.",
    checks: [
      "Verifică mufa vanei.",
      "Verifică cablajul.",
      "Verifică circuitul de comandă al plăcii.",
      "Verifică vana conform procedurii producătorului.",
    ],
    models: "Anumite generații Baxi",
    warning: "Nu efectua reglaje ale vanei de gaz fără aparatura și autorizarea necesare.",
  },
  {
    code: "E20",
    title: "Senzor NTC încălzire",
    cause: "Senzorul NTC de tur pentru încălzire prezintă circuit întrerupt sau scurtcircuit.",
    checks: [
      "Verifică mufa senzorului.",
      "Verifică traseul cablului.",
      "Măsoară rezistența senzorului.",
      "Compară valoarea cu tabelul NTC al modelului.",
      "Verifică placa electronică.",
    ],
    models: "Anumite generații Baxi",
  },
  {
    code: "E28",
    title: "Senzor temperatură gaze arse",
    cause: "Sonda NTC de gaze arse poate avea circuit întrerupt sau scurtcircuit.",
    checks: [
      "Verifică senzorul și conectorul.",
      "Verifică cablajul.",
      "Măsoară rezistența NTC.",
      "Verifică evacuarea gazelor arse.",
      "Verifică placa electronică.",
    ],
    models: "Anumite generații Baxi",
  },
  {
    code: "E40",
    title: "Senzor NTC retur",
    cause: "Senzorul de temperatură de retur are o problemă electrică.",
    checks: [
      "Verifică mufa și cablul.",
      "Măsoară rezistența senzorului.",
      "Verifică poziționarea senzorului.",
      "Verifică placa electronică.",
    ],
    models: "Anumite generații Baxi",
  },
  {
    code: "E50",
    title: "Senzor NTC ACM",
    cause: "Senzorul de temperatură pentru apa caldă menajeră prezintă o anomalie.",
    checks: [
      "Verifică dacă modelul are senzor ACM separat.",
      "Verifică mufa și cablajul.",
      "Măsoară rezistența senzorului.",
      "Verifică placa electronică.",
    ],
    models: "Modele cu senzor ACM compatibil",
  },
  {
    code: "E83",
    title: "Eroare de comunicare",
    cause: "Comunicarea între modulele electronice nu funcționează corect.",
    checks: [
      "Verifică mufele de comunicare.",
      "Verifică firele și polaritatea.",
      "Verifică alimentarea modulelor.",
      "Verifică placa principală și modulul secundar.",
    ],
    models: "Anumite generații Baxi",
  },
  {
    code: "E84",
    title: "Eroare de comunicare",
    cause: "Problemă în comunicarea dintre componentele electronice.",
    checks: [
      "Verifică conexiunile de comunicație.",
      "Verifică alimentarea modulelor.",
      "Verifică integritatea cablajului.",
      "Consultă schema electrică specifică.",
    ],
    models: "Anumite generații Baxi",
  },
  {
    code: "E85",
    title: "Eroare de comunicare",
    cause: "Comunicare electronică întreruptă sau necorespunzătoare.",
    checks: [
      "Verifică magistrala de comunicație.",
      "Verifică mufele.",
      "Verifică tensiunile de alimentare.",
      "Verifică modulele electronice.",
    ],
    models: "Anumite generații Baxi",
  },
  {
    code: "E86",
    title: "Eroare de comunicare",
    cause: "Problemă detectată în comunicația internă.",
    checks: [
      "Verifică toate conexiunile interne.",
      "Verifică cablajul și alimentarea.",
      "Verifică placa electronică.",
    ],
    models: "Anumite generații Baxi",
  },
  {
    code: "E87",
    title: "Eroare de comunicare",
    cause: "Comunicarea între componentele electronice este defectuoasă.",
    checks: [
      "Verifică mufele și conectorii.",
      "Verifică magistrala de comunicație.",
      "Verifică alimentarea modulelor.",
      "Verifică placa electronică.",
    ],
    models: "Anumite generații Baxi",
  },
  {
    code: "E103",
    title: "Baterie Safety Assist",
    cause: "Bateria sistemului Safety Assist este descărcată, unde această funcție există.",
    checks: [
      "Verifică existența sistemului Safety Assist.",
      "Verifică bateria conform manualului.",
      "Verifică circuitul de alimentare.",
    ],
    models: "Modele echipate cu Safety Assist",
  },
  {
    code: "E104",
    title: "Placă Safety Assist",
    cause: "Defecțiune a plăcii sistemului Safety Assist.",
    checks: [
      "Verifică modulul Safety Assist.",
      "Verifică alimentarea și conexiunile.",
      "Verifică placa conform procedurii producătorului.",
    ],
    models: "Modele echipate cu Safety Assist",
  },
  {
    code: "E107",
    title: "Plăci electronice nesincronizate",
    cause: "Modulele electronice nu sunt sincronizate corect.",
    checks: [
      "Verifică conexiunile dintre plăci.",
      "Verifică alimentarea modulelor.",
      "Verifică setările și configurația.",
      "Consultă procedura de sincronizare specifică.",
    ],
    models: "Anumite generații Baxi",
  },
  {
    code: "E109",
    title: "Alarmă precirculație",
    cause: "Anomalie detectată în etapa de precirculație.",
    checks: [
      "Verifică pompa de circulație.",
      "Verifică debitul de apă.",
      "Verifică aerisirea instalației.",
      "Verifică filtrele și schimbătorul.",
    ],
    models: "Anumite generații Baxi",
  },
  {
    code: "E110",
    title: "Termostat de siguranță / supraîncălzire",
    cause: "Temperatura maximă admisă a fost depășită sau a declanșat termostatul de siguranță.",
    checks: [
      "Verifică presiunea instalației.",
      "Verifică pompa și circulația.",
      "Verifică aerul din instalație.",
      "Verifică schimbătorul de căldură.",
      "Verifică termostatul de siguranță și cablajul.",
    ],
    models: "Mai multe generații Baxi",
  },
  {
    code: "E118",
    title: "Presiune scăzută în instalație",
    cause: "Presiunea circuitului de încălzire este prea mică. La unele modele este indicată o valoare sub 0,5 bar.",
    checks: [
      "Verifică presiunea pe manometru.",
      "Verifică dacă există pierderi de apă.",
      "Verifică vasul de expansiune.",
      "Verifică senzorul de presiune.",
      "Verifică robinetul de umplere.",
    ],
    models: "Mai multe generații Baxi",
  },
  {
    code: "E119",
    title: "Presostat / senzor de presiune",
    cause: "Circuitul de detectare a presiunii nu confirmă presiunea necesară.",
    checks: [
      "Verifică presiunea reală cu manometru.",
      "Verifică senzorul sau presostatul.",
      "Verifică mufa și cablajul.",
      "Verifică placa electronică.",
    ],
    models: "Anumite generații Baxi",
  },
  {
    code: "E125",
    title: "Defecțiune circulație apă",
    cause: "Circulația agentului termic este insuficientă sau absentă.",
    checks: [
      "Verifică dacă pompa funcționează.",
      "Verifică aerisirea instalației.",
      "Verifică filtrele și robineții.",
      "Verifică schimbătorul principal.",
      "Verifică debitul prin instalație.",
    ],
    models: "Mai multe generații Baxi",
  },
  {
    code: "E128",
    title: "Pierdere frecventă a flăcării",
    cause: "Flacăra se pierde repetat în timpul funcționării.",
    checks: [
      "Verifică alimentarea cu gaz.",
      "Verifică electrodul de ionizare.",
      "Verifică electrodul de aprindere.",
      "Verifică evacuarea și admisia aerului.",
      "Verifică sifonul de condens.",
    ],
    models: "Mai multe generații Baxi",
    warning: "Verificările de ardere și alimentare cu gaz necesită personal autorizat.",
  },
  {
    code: "E130",
    title: "Termostat gaze arse",
    cause: "Senzorul sau termostatul de gaze arse a declanșat protecția.",
    checks: [
      "Verifică traseul de evacuare.",
      "Verifică schimbătorul și depunerile.",
      "Verifică senzorul de gaze arse.",
      "Verifică ventilația și admisia.",
    ],
    models: "Anumite generații Baxi",
  },
  {
    code: "E133",
    title: "Lipsă gaz / aprindere nereușită",
    cause: "Centrala nu detectează flacăra după încercarea de aprindere. Poate fi asociată cu alimentarea cu gaz, aprinderea, ionizarea sau condensul blocat.",
    checks: [
      "Verifică dacă alimentarea cu gaz este disponibilă.",
      "Verifică electrodul de aprindere și cablul.",
      "Verifică electrodul de ionizare.",
      "Verifică sifonul și evacuarea condensului.",
      "Verifică admisia aerului și evacuarea gazelor arse.",
      "Verifică vana de gaz și presiunea conform manualului.",
    ],
    models: "Mai multe generații Baxi",
    warning: "Nu repeta resetările la nesfârșit. Intervențiile pe gaz și ardere se fac numai de personal autorizat.",
  },
  {
    code: "E134",
    title: "Vană de gaz deschisă fără detectarea gazului",
    cause: "Automatizarea detectează o situație anormală în timpul comenzii de alimentare cu gaz.",
    checks: [
      "Verifică alimentarea cu gaz.",
      "Verifică vana de gaz și conexiunile.",
      "Verifică electrodul de ionizare.",
      "Verifică placa electronică.",
    ],
    models: "Anumite generații Baxi",
    warning: "Nu interveni asupra vanei de gaz fără autorizare.",
  },
  {
    code: "E135",
    title: "Eroare internă",
    cause: "Defecțiune internă a automatizării sau a circuitului electronic.",
    checks: [
      "Verifică alimentarea electrică.",
      "Verifică împământarea.",
      "Verifică mufele și cablajul.",
      "Verifică placa electronică și istoricul de avarii.",
    ],
    models: "Anumite generații Baxi",
  },
  {
    code: "E154",
    title: "Verificare plauzibilitate tur / retur",
    cause: "Valorile temperaturilor de tur și retur nu sunt plauzibile.",
    checks: [
      "Verifică senzorii NTC de tur și retur.",
      "Verifică poziționarea senzorilor.",
      "Măsoară rezistențele NTC.",
      "Verifică circulația apei.",
      "Verifică mufele și placa.",
    ],
    models: "Anumite generații Baxi",
  },
  {
    code: "E160",
    title: "Defecțiune ventilator",
    cause: "Ventilatorul nu funcționează în parametrii solicitați.",
    checks: [
      "Verifică dacă ventilatorul este blocat mecanic.",
      "Verifică alimentarea electrică.",
      "Verifică mufa și cablajul.",
      "Verifică semnalul de turație.",
      "Verifică placa electronică.",
    ],
    models: "Anumite generații Baxi",
  },
  {
    code: "E270",
    title: "Funcționare fără apă",
    cause: "Automatizarea detectează condiții asociate lipsei apei sau circulației insuficiente.",
    checks: [
      "Verifică presiunea instalației.",
      "Verifică dacă există apă în circuit.",
      "Verifică pompa.",
      "Verifică senzorul de presiune.",
      "Verifică aerisirea instalației.",
    ],
    models: "Anumite generații Baxi",
  },
  {
    code: "E317 / 162",
    title: "Frecvență alimentare electrică incorectă",
    cause: "Frecvența tensiunii de alimentare nu este recunoscută corect.",
    checks: [
      "Măsoară tensiunea de alimentare.",
      "Verifică frecvența rețelei.",
      "Verifică împământarea.",
      "Verifică placa electronică.",
    ],
    models: "Anumite generații Baxi",
  },
  {
    code: "E321 / 163",
    title: "Senzor NTC ACM",
    cause: "Senzorul de temperatură ACM prezintă circuit deschis sau scurtcircuit.",
    checks: [
      "Verifică senzorul ACM.",
      "Verifică mufa și cablajul.",
      "Măsoară rezistența NTC.",
      "Verifică placa electronică.",
    ],
    models: "Anumite generații Baxi",
  },
  {
    code: "E384 / 164",
    title: "Flacără falsă",
    cause: "Este detectat un semnal de flacără în afara secvenței normale de funcționare.",
    checks: [
      "Verifică electrodul de ionizare.",
      "Verifică izolarea electrodului.",
      "Verifică traseul cablului.",
      "Verifică placa de comandă.",
    ],
    models: "Anumite generații Baxi",
  },
  {
    code: "E385 / 165",
    title: "Subtensiune",
    cause: "Tensiunea de alimentare este sub limita acceptată de automatizare.",
    checks: [
      "Măsoară tensiunea la priză.",
      "Verifică stabilitatea alimentării.",
      "Verifică conexiunile electrice.",
      "Verifică placa electronică.",
    ],
    models: "Anumite generații Baxi",
  },
  {
    code: "E430 / 166",
    title: "Problemă temporară de presiune apă",
    cause: "Verificarea presiunii apei nu a fost trecută sau presiunea este instabilă.",
    checks: [
      "Verifică presiunea cu manometru.",
      "Verifică senzorul de presiune.",
      "Verifică eventualele pierderi.",
      "Verifică vasul de expansiune.",
      "Verifică circuitul hidraulic.",
    ],
    models: "Anumite generații Baxi",
  },
  {
    code: "A.02.06",
    title: "Presiune scăzută în circuitul de încălzire",
    cause: "Automatizarea detectează presiune insuficientă în circuit.",
    checks: [
      "Verifică manometrul.",
      "Verifică pierderile de apă.",
      "Verifică vasul de expansiune.",
      "Verifică senzorul de presiune.",
    ],
    models: "Generații Baxi cu afișaj de coduri A",
  },
  {
    code: "E.00.04",
    title: "Senzor temperatură retur deconectat",
    cause: "Senzorul de retur nu este detectat de automatizare.",
    checks: [
      "Verifică mufa senzorului.",
      "Verifică firele.",
      "Verifică rezistența NTC.",
      "Verifică intrarea electronică.",
    ],
    models: "Generații Baxi cu afișaj de coduri E.xx.xx",
  },
  {
    code: "E.00.05",
    title: "Senzor temperatură retur în scurtcircuit",
    cause: "Senzorul de retur sau cablajul prezintă scurtcircuit.",
    checks: [
      "Verifică senzorul.",
      "Verifică firele pentru scurtcircuit.",
      "Măsoară rezistența NTC.",
      "Verifică placa electronică.",
    ],
    models: "Generații Baxi cu afișaj de coduri E.xx.xx",
  },
  {
    code: "E.01.04",
    title: "Pierdere repetată a flăcării",
    cause: "Flacăra a fost pierdută de mai multe ori într-un interval de timp.",
    checks: [
      "Verifică alimentarea cu gaz.",
      "Verifică ionizarea.",
      "Verifică aprinderea.",
      "Verifică evacuarea condensului.",
      "Verifică admisia și evacuarea.",
    ],
    models: "Generații Baxi cu afișaj de coduri E.xx.xx",
    warning: "Necesită verificarea profesională a arderii.",
  },
  {
    code: "E.01.17",
    title: "Lipsă circulație apă",
    cause: "Automatizarea detectează lipsa circulației permanente a agentului termic.",
    checks: [
      "Verifică pompa.",
      "Verifică filtrele și robineții.",
      "Verifică aerisirea.",
      "Verifică schimbătorul.",
      "Verifică debitul instalației.",
    ],
    models: "Generații Baxi cu afișaj de coduri E.xx.xx",
  },
  {
    code: "E.04.10",
    title: "Aprindere nereușită",
    cause: "Arzătorul nu a reușit să se aprindă după încercările permise de automatizare.",
    checks: [
      "Verifică alimentarea cu gaz.",
      "Verifică electrozii.",
      "Verifică cablurile de aprindere și ionizare.",
      "Verifică vana de gaz.",
      "Verifică sifonul de condens și evacuarea.",
    ],
    models: "Generații Baxi cu afișaj de coduri E.xx.xx",
    warning: "Verificările de gaz și ardere se efectuează numai de personal autorizat.",
  },
  {
    code: "E.04.13",
    title: "Ventilator blocat / turație prea mare",
    cause: "Ventilatorul este blocat sau depășește limita de turație acceptată.",
    checks: [
      "Verifică rotorul ventilatorului.",
      "Verifică alimentarea.",
      "Verifică semnalul de turație.",
      "Verifică evacuarea și admisia.",
      "Verifică placa electronică.",
    ],
    models: "Generații Baxi cu afișaj de coduri E.xx.xx",
  },
  {
    code: "H.00.42",
    title: "Senzor de presiune defect",
    cause: "Senzorul de presiune este întrerupt sau defect.",
    checks: [
      "Verifică presiunea reală.",
      "Verifică mufa senzorului.",
      "Verifică alimentarea senzorului.",
      "Verifică semnalul și placa.",
    ],
    models: "Generații Baxi cu afișaj de coduri H.xx.xx",
  },
  {
    code: "H.01.18",
    title: "Lipsă temporară circulație apă",
    cause: "Circulația apei este insuficientă sau întreruptă temporar.",
    checks: [
      "Verifică pompa.",
      "Verifică aerul din instalație.",
      "Verifică filtrele.",
      "Verifică robineții.",
      "Verifică schimbătorul.",
    ],
    models: "Generații Baxi cu afișaj de coduri H.xx.xx",
  },
  {
    code: "H.02.07",
    title: "Presiune scăzută permanent",
    cause: "Presiunea circuitului de încălzire este insuficientă.",
    checks: [
      "Verifică manometrul.",
      "Verifică pierderile.",
      "Verifică vasul de expansiune.",
      "Verifică senzorul de presiune.",
    ],
    models: "Generații Baxi cu afișaj de coduri H.xx.xx",
  },
];

const components = [
  {
    name: "Schimbător principal",
    group: "Hidraulic / termic",
    function: "Transferă căldura produsă prin ardere către agentul termic.",
    symptoms: "Depuneri, pierderi, circulație redusă, supraîncălzire.",
  },
  {
    name: "Arzător",
    group: "Combustie",
    function: "Asigură arderea controlată a amestecului gaz-aer.",
    symptoms: "Aprindere nereușită, flacără instabilă, zgomote.",
  },
  {
    name: "Ventilator",
    group: "Combustie",
    function: "Asigură admisia aerului și evacuarea gazelor arse.",
    symptoms: "Erori de ventilator, turație incorectă, lipsă pornire.",
  },
  {
    name: "Vană de gaz",
    group: "Gaz",
    function: "Controlează debitul de gaz către arzător.",
    symptoms: "Lipsă flacără, aprindere nereușită, probleme de modulare.",
  },
  {
    name: "Pompă de circulație",
    group: "Hidraulic",
    function: "Asigură circulația agentului termic prin centrală și instalație.",
    symptoms: "Supraîncălzire, lipsă circulație, zgomot, blocaj.",
  },
  {
    name: "Vas de expansiune",
    group: "Hidraulic",
    function: "Preia variațiile de volum ale agentului termic.",
    symptoms: "Presiune care crește la cald, supapă care evacuează apă, presiune instabilă.",
  },
  {
    name: "Senzor NTC tur",
    group: "Senzori",
    function: "Măsoară temperatura agentului termic pe tur.",
    symptoms: "Temperatură afișată eronat, opriri, erori NTC.",
  },
  {
    name: "Senzor NTC retur",
    group: "Senzori",
    function: "Măsoară temperatura agentului termic pe retur.",
    symptoms: "Erori de temperatură, valori tur-retur neplauzibile.",
  },
  {
    name: "Senzor NTC ACM",
    group: "Senzori",
    function: "Monitorizează temperatura apei calde menajere, unde este prevăzut.",
    symptoms: "Apă prea rece, prea fierbinte sau temperatură instabilă.",
  },
  {
    name: "Electrod de aprindere",
    group: "Combustie",
    function: "Produce scânteia pentru aprinderea arzătorului.",
    symptoms: "Lipsă scânteie, aprindere întârziată.",
  },
  {
    name: "Electrod de ionizare",
    group: "Combustie",
    function: "Detectează prezența flăcării.",
    symptoms: "Flacără nedetectată, opriri după aprindere.",
  },
  {
    name: "Placă electronică",
    group: "Electronică",
    function: "Coordonează funcțiile centralei și gestionează senzorii și actuatoarele.",
    symptoms: "Erori multiple, lipsă comandă, funcționare instabilă.",
  },
  {
    name: "Sifon condens",
    group: "Condens",
    function: "Colectează și evacuează condensul produs în funcționare.",
    symptoms: "Blocare, zgomot de gâlgâit, oprire în sezon rece.",
  },
  {
    name: "Schimbător secundar ACM",
    group: "ACM",
    function: "Transferă căldura către apa caldă menajeră la modelele care îl utilizează.",
    symptoms: "Debit ACM redus, temperatură instabilă, transfer termic slab.",
  },
  {
    name: "Vană cu trei căi",
    group: "Hidraulic",
    function: "Comută circuitul între încălzire și prepararea ACM.",
    symptoms: "Încălzire fără ACM sau ACM fără încălzire.",
  },
  {
    name: "Senzor presiune apă",
    group: "Senzori",
    function: "Monitorizează presiunea circuitului primar.",
    symptoms: "Erori de presiune, valori incorecte, blocare.",
  },
  {
    name: "Supapă de siguranță",
    group: "Siguranță",
    function: "Protejează circuitul hidraulic împotriva suprapresiunii.",
    symptoms: "Picurare, evacuare de apă, pierdere de presiune.",
  },
  {
    name: "Termostat de siguranță",
    group: "Siguranță",
    function: "Oprește funcționarea în cazul unei temperaturi excesive.",
    symptoms: "Blocare la supraîncălzire.",
  },
  {
    name: "Presostat aer",
    group: "Siguranță / combustie",
    function: "Confirmă condițiile de presiune a aerului la modelele care îl utilizează.",
    symptoms: "Arzătorul nu pornește, ventilator fără confirmare.",
  },
  {
    name: "Senzor gaze arse",
    group: "Senzori",
    function: "Monitorizează temperatura gazelor arse la modelele echipate.",
    symptoms: "Oprire de siguranță, eroare senzor.",
  },
  {
    name: "Debitmetru ACM",
    group: "ACM",
    function: "Detectează cererea de apă caldă menajeră.",
    symptoms: "Centrala nu detectează deschiderea robinetului ACM.",
  },
  {
    name: "Robinet de umplere",
    group: "Hidraulic",
    function: "Permite completarea circuitului de încălzire cu apă.",
    symptoms: "Nu se poate crește presiunea sau robinetul nu închide.",
  },
];

const tabs = [
  "Prezentare",
  "Coduri eroare",
  "Diagnostic",
  "Componente",
  "Scheme",
  "Manuale",
  "Service",
];

const symptomsList = [
  "Centrala nu pornește",
  "Nu produce apă caldă",
  "Nu încălzește caloriferele",
  "Presiunea scade",
  "Presiunea crește la cald",
  "Supapa de siguranță picură",
  "Pompa nu pornește",
  "Pompa este zgomotoasă",
  "Ventilatorul nu pornește",
  "Nu apare scânteia",
  "Apare scânteie, dar nu aprinde",
  "Aprinde și apoi se oprește",
  "Flacăra se pierde în funcționare",
  "Temperatura oscilează",
  "Apa caldă este instabilă",
  "Centrala se supraîncălzește",
  "Se aud zgomote în schimbător",
  "Condensul nu se evacuează",
  "Apar pierderi de apă",
];

const diagnosticGuides: Record<string, string[]> = {
  "Centrala nu pornește": [
    "Verifică alimentarea electrică și siguranțele.",
    "Verifică termostatul și existența cererii de căldură.",
    "Verifică presiunea instalației.",
    "Citește codul de avarie afișat.",
  ],
  "Nu produce apă caldă": [
    "Verifică dacă centrala detectează cererea ACM.",
    "Verifică debitmetrul sau senzorul de debit.",
    "Verifică vana cu trei căi, dacă este montată.",
    "Verifică schimbătorul secundar sau circuitul ACM, după model.",
  ],
  "Nu încălzește caloriferele": [
    "Verifică cererea de încălzire și termostatul.",
    "Verifică pompa și circulația.",
    "Verifică vana cu trei căi, unde este prevăzută.",
    "Verifică senzorii NTC.",
  ],
  "Presiunea scade": [
    "Verifică instalația și racordurile pentru pierderi.",
    "Verifică schimbătorul principal.",
    "Verifică supapa de siguranță.",
    "Verifică vasul de expansiune.",
  ],
  "Presiunea crește la cald": [
    "Verifică presiunea inițială a instalației.",
    "Verifică preîncărcarea vasului de expansiune.",
    "Verifică dacă membrana vasului este deteriorată.",
    "Verifică robinetul de umplere.",
  ],
  "Supapa de siguranță picură": [
    "Verifică presiunea la rece și la cald.",
    "Verifică vasul de expansiune.",
    "Verifică dacă supapa este contaminată sau deteriorată.",
    "Nu obtura niciodată evacuarea supapei.",
  ],
  "Pompa nu pornește": [
    "Verifică existența comenzii de funcționare.",
    "Verifică alimentarea și conexiunile pompei.",
    "Verifică dacă rotorul este blocat.",
    "Verifică placa electronică.",
  ],
  "Pompa este zgomotoasă": [
    "Verifică aerul din circuit.",
    "Verifică filtrul și circulația.",
    "Verifică presiunea instalației.",
    "Verifică starea rotorului și a lagărelor.",
  ],
  "Ventilatorul nu pornește": [
    "Verifică dacă există comandă de pornire.",
    "Verifică alimentarea ventilatorului.",
    "Verifică mufele și cablajul.",
    "Verifică ventilatorul și placa electronică.",
  ],
  "Nu apare scânteia": [
    "Verifică electrodul de aprindere.",
    "Verifică izolatorul ceramic și cablul.",
    "Verifică transformatorul sau modulul de aprindere.",
    "Verifică automatizarea arzătorului.",
  ],
  "Apare scânteie, dar nu aprinde": [
    "Verifică alimentarea cu gaz.",
    "Verifică electrodul și poziționarea acestuia.",
    "Verifică vana de gaz.",
    "Verifică admisia aerului și evacuarea gazelor arse.",
    "Verifică evacuarea condensului.",
  ],
  "Aprinde și apoi se oprește": [
    "Verifică ionizarea și poziția electrodului.",
    "Verifică împământarea și polaritatea alimentării.",
    "Verifică stabilitatea flăcării.",
    "Verifică presiunea gazului și parametrii de ardere.",
  ],
  "Flacăra se pierde în funcționare": [
    "Verifică alimentarea cu gaz.",
    "Verifică electrodul de ionizare.",
    "Verifică admisia aerului și evacuarea.",
    "Verifică condensul și sifonul.",
  ],
  "Temperatura oscilează": [
    "Verifică senzorii NTC.",
    "Verifică debitul de apă.",
    "Verifică schimbătoarele termice.",
    "Verifică modularea și setările centralei.",
  ],
  "Apa caldă este instabilă": [
    "Verifică debitul ACM.",
    "Verifică senzorul ACM.",
    "Verifică schimbătorul secundar.",
    "Verifică vana cu trei căi și debitmetrul.",
  ],
  "Centrala se supraîncălzește": [
    "Verifică pompa de circulație.",
    "Verifică aerul și filtrele instalației.",
    "Verifică schimbătorul principal.",
    "Verifică senzorii și termostatul de siguranță.",
  ],
  "Se aud zgomote în schimbător": [
    "Verifică depunerile de calcar și nămol.",
    "Verifică debitul agentului termic.",
    "Verifică aerisirea.",
    "Verifică temperatura și modularea.",
  ],
  "Condensul nu se evacuează": [
    "Verifică sifonul de condens.",
    "Verifică conducta de evacuare.",
    "Verifică panta conductei.",
    "Verifică dacă conducta exterioară este înghețată.",
  ],
  "Apar pierderi de apă": [
    "Verifică racordurile și garniturile.",
    "Verifică pompa și aerisitorul automat.",
    "Verifică schimbătorul principal.",
    "Verifică vasul și supapa de siguranță.",
  ],
};

export default function Baxi() {
  const [selectedModel, setSelectedModel] = useState<BoilerModel | null>(null);
  const [activeTab, setActiveTab] = useState("Prezentare");
  const [modelSearch, setModelSearch] = useState("");
  const [faultSearch, setFaultSearch] = useState("");
  const [componentSearch, setComponentSearch] = useState("");
  const [selectedFault, setSelectedFault] = useState<Fault | null>(null);
  const [selectedSymptoms, setSelectedSymptoms] = useState<string[]>([]);
  const [service, setService] = useState({
    client: "",
    phone: "",
    address: "",
    model: "",
    serial: "",
    pressure: "",
    temperature: "",
    work: "",
    parts: "",
    notes: "",
  });

  const filteredModels = useMemo(
    () =>
      models.filter((m) =>
        `${m.name} ${m.family} ${m.type}`.toLowerCase().includes(modelSearch.toLowerCase())
      ),
    [modelSearch]
  );

  const filteredFaults = useMemo(
    () =>
      faults.filter((f) =>
        `${f.code} ${f.title} ${f.cause} ${f.models}`
          .toLowerCase()
          .includes(faultSearch.toLowerCase())
      ),
    [faultSearch]
  );

  const filteredComponents = useMemo(
    () =>
      components.filter((c) =>
        `${c.name} ${c.group} ${c.function} ${c.symptoms}`
          .toLowerCase()
          .includes(componentSearch.toLowerCase())
      ),
    [componentSearch]
  );

  function toggleSymptom(symptom: string) {
    setSelectedSymptoms((old) =>
      old.includes(symptom)
        ? old.filter((s) => s !== symptom)
        : [...old, symptom]
    );
  }

  function updateService(field: keyof typeof service, value: string) {
    setService((old) => ({ ...old, [field]: value }));
  }

  function copyService() {
    const text = [
      "FIȘĂ DE SERVICE BAXI",
      `Model: ${selectedModel?.name || service.model}`,
      `Client: ${service.client}`,
      `Telefon: ${service.phone}`,
      `Adresă: ${service.address}`,
      `Serie centrală: ${service.serial}`,
      `Presiune: ${service.pressure} bar`,
      `Temperatură: ${service.temperature}`,
      `Simptome: ${selectedSymptoms.join(", ")}`,
      `Lucrări efectuate: ${service.work}`,
      `Piese utilizate: ${service.parts}`,
      `Observații: ${service.notes}`,
    ].join("\n");

    if (navigator.clipboard?.writeText) {
      navigator.clipboard.writeText(text)
        .then(() => alert("Fișa de service a fost copiată."))
        .catch(() => alert(text));
    } else {
      alert(text);
    }
  }

  function printService() {
    window.print();
  }

  if (!selectedModel) {
    return (
      <div style={styles.page}>
        <header style={styles.header}>
          <div style={styles.logo}>B</div>
          <div>
            <h1 style={styles.title}>BAXI</h1>
            <p style={styles.subtitle}>Bază tehnică pentru service centrale</p>
          </div>
        </header>

        <div style={styles.notice}>
          <strong>Important:</strong> Codurile de eroare și componentele diferă între generații.
          Identificarea corectă se face după modelul exact, codul produsului și seria centralei.
          Nu utiliza codurile dintr-o generație pentru alt model fără verificare.
        </div>

        <h2 style={styles.heading}>Selectează modelul Baxi</h2>

        <input
          style={styles.input}
          value={modelSearch}
          onChange={(e) => setModelSearch(e.target.value)}
          placeholder="Caută modelul centralei..."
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
                setFaultSearch("");
              }}
            >
              <span style={styles.modelIcon}>B</span>
              <strong>{model.name}</strong>
              <small>{model.type}</small>
              <span style={styles.openText}>Deschide fișa tehnică →</span>
            </button>
          ))}
        </div>

        {filteredModels.length === 0 && (
          <div style={styles.infoCard}>Nu am găsit modelul căutat.</div>
        )}

        <footer style={styles.footer}>SERVICE CENTRALE • MODUL BAXI</footer>
      </div>
    );
  }

  return (
    <div style={styles.page}>
      <header style={styles.header}>
        <button
          style={styles.backButton}
          onClick={() => setSelectedModel(null)}
        >
          ←
        </button>
        <div style={styles.logo}>B</div>
        <div>
          <h1 style={styles.title}>BAXI</h1>
          <p style={styles.subtitle}>{selectedModel.name}</p>
        </div>
      </header>

      <div style={styles.modelBanner}>
        <strong>{selectedModel.name}</strong>
        <span>{selectedModel.type}</span>
        <small>{selectedModel.family}</small>
      </div>

      <nav style={styles.tabs}>
        {tabs.map((tab) => (
          <button
            key={tab}
            style={{
              ...styles.tab,
              ...(activeTab === tab ? styles.activeTab : {}),
            }}
            onClick={() => {
              setActiveTab(tab);
              setSelectedFault(null);
            }}
          >
            {tab}
          </button>
        ))}
      </nav>

      {activeTab === "Prezentare" && (
        <section style={styles.section}>
          <h2 style={styles.heading}>Fișă tehnică</h2>
          <p>{selectedModel.description}</p>

          <div style={styles.infoCard}>
            <strong>Model:</strong> {selectedModel.name}
            <br />
            <strong>Familie:</strong> {selectedModel.family}
            <br />
            <strong>Tip:</strong> {selectedModel.type}
          </div>

          <h3>Structura modulului</h3>
          <div style={styles.featureGrid}>
            {[
              ["Coduri eroare", "Căutare și explicații"],
              ["Diagnostic", "Verificare după simptome"],
              ["Componente", "Funcții și simptome"],
              ["Scheme", "Principii de funcționare"],
              ["Manuale", "Documentație producător"],
              ["Service", "Fișă de intervenție"],
            ].map(([name, description]) => (
              <div key={name} style={styles.featureCard}>
                <strong>{name}</strong>
                <small>{description}</small>
              </div>
            ))}
          </div>

          <div style={styles.notice}>
            Pentru identificarea exactă a pieselor sunt necesare codul produsului și seria
            centralei. Unele denumiri de modele pot avea versiuni diferite în funcție de țară.
          </div>

          <h3>Identificare centrală</h3>
          <p>
            Plăcuța tehnică trebuie verificată pentru model, putere, tip gaz,
            cod produs și număr de serie.
          </p>
        </section>
      )}

      {activeTab === "Coduri eroare" && (
        <section style={styles.section}>
          <h2 style={styles.heading}>Baza de coduri de eroare Baxi</h2>

          <div style={styles.notice}>
            <strong>Atenție la generație:</strong> aceeași marcă poate utiliza formate diferite
            de coduri: E10, E118, E.04.10 sau H.01.18. Verifică întotdeauna manualul modelului.
          </div>

          <input
            style={styles.input}
            value={faultSearch}
            onChange={(e) => setFaultSearch(e.target.value)}
            placeholder="Caută cod, simptom sau componentă..."
          />

          {!selectedFault ? (
            <div style={styles.faultList}>
              {filteredFaults.map((fault) => (
                <button
                  key={fault.code}
                  style={styles.faultCard}
                  onClick={() => setSelectedFault(fault)}
                >
                  <strong style={styles.faultCode}>{fault.code}</strong>
                  <span style={{ flex: 1 }}>{fault.title}</span>
                  <span style={styles.arrow}>→</span>
                </button>
              ))}
              {filteredFaults.length === 0 && (
                <div style={styles.infoCard}>
                  Codul nu se găsește în baza locală. Verifică manualul oficial.
                </div>
              )}
            </div>
          ) : (
            <div style={styles.detailCard}>
              <button
                style={styles.backLink}
                onClick={() => setSelectedFault(null)}
              >
                ← Înapoi la lista de coduri
              </button>

              <h3 style={styles.faultTitle}>
                {selectedFault.code} – {selectedFault.title}
              </h3>

              <div style={styles.infoCard}>
                <strong>Descriere:</strong>
                <p>{selectedFault.cause}</p>
                <strong>Modele / generații:</strong>
                <p>{selectedFault.models}</p>
              </div>

              <h4>Verificări recomandate</h4>
              <ol>
                {selectedFault.checks.map((check, index) => (
                  <li key={index} style={styles.listItem}>{check}</li>
                ))}
              </ol>

              {selectedFault.warning && (
                <div style={styles.warning}>{selectedFault.warning}</div>
              )}

              <div style={styles.notice}>
                Confirmă codul și procedura de diagnostic în documentația tehnică exactă.
              </div>
            </div>
          )}
        </section>
      )}

      {activeTab === "Diagnostic" && (
        <section style={styles.section}>
          <h2 style={styles.heading}>Diagnostic după simptome</h2>
          <p>Selectează simptomele constatate la centrală.</p>

          <div style={styles.checkList}>
            {symptomsList.map((symptom) => (
              <label key={symptom} style={styles.checkRow}>
                <input
                  type="checkbox"
                  checked={selectedSymptoms.includes(symptom)}
                  onChange={() => toggleSymptom(symptom)}
                />
                <span>{symptom}</span>
              </label>
            ))}
          </div>

          <div style={styles.infoCard}>
            <strong>Simptome selectate: {selectedSymptoms.length}</strong>
            {selectedSymptoms.length === 0 ? (
              <p style={styles.muted}>Selectează simptomele pentru a vedea verificările.</p>
            ) : (
              selectedSymptoms.map((symptom) => (
                <div key={symptom} style={styles.diagnosticCard}>
                  <strong>{symptom}</strong>
                  <ol>
                    {(diagnosticGuides[symptom] || []).map((step, i) => (
                      <li key={i}>{step}</li>
                    ))}
                  </ol>
                </div>
              ))
            )}
          </div>

          <div style={styles.warning}>
            Diagnosticul este un ghid de verificare, nu confirmă automat defectarea unei piese.
            Înlocuirea componentelor trebuie făcută după măsurători.
          </div>
        </section>
      )}

      {activeTab === "Componente" && (
        <section style={styles.section}>
          <h2 style={styles.heading}>Componente și funcții</h2>

          <input
            style={styles.input}
            value={componentSearch}
            onChange={(e) => setComponentSearch(e.target.value)}
            placeholder="Caută componentă..."
          />

          {filteredComponents.map((component) => (
            <div key={component.name} style={styles.partCard}>
              <div style={styles.partTop}>
                <strong>{component.name}</strong>
                <span style={styles.tag}>{component.group}</span>
              </div>
              <p>{component.function}</p>
              <small style={styles.muted}>
                Simptome posibile: {component.symptoms}
              </small>
            </div>
          ))}
        </section>
      )}

      {activeTab === "Scheme" && (
        <section style={styles.section}>
          <h2 style={styles.heading}>Scheme funcționale</h2>

          <div style={styles.notice}>
            Schemele de mai jos sunt conceptuale. Nu reprezintă scheme electrice OEM,
            trasee exacte ale conductelor sau diagrame de cablare specifice modelului.
          </div>

          <div style={styles.diagramCard}>
            <h3>1. Circuit hidraulic – principiu</h3>
            <div style={styles.diagram}>
              {[
                "Schimbător principal",
                "Pompă de circulație",
                "Tur încălzire",
                "Radiatoare / încălzire",
                "Retur încălzire",
                "Revenire la schimbător",
              ].map((item, index) => (
                <React.Fragment key={item}>
                  <div style={styles.diagramBox}>
                    {index + 1}. {item}
                  </div>
                  {index !== 5 && <span style={styles.downArrow}>↓</span>}
                </React.Fragment>
              ))}
            </div>
          </div>

          <div style={styles.diagramCard}>
            <h3>2. Secvența de aprindere – principiu</h3>
            <div style={styles.diagram}>
              {[
                "Cerere de căldură",
                "Verificare condiții de siguranță",
                "Pornire ventilator",
                "Verificare admisie și evacuare",
                "Comandă aprindere",
                "Deschidere vană gaz",
                "Confirmare flacără",
                "Modulare arzător",
              ].map((item, index) => (
                <React.Fragment key={item}>
                  <div style={styles.diagramBox}>
                    {index + 1}. {item}
                  </div>
                  {index !== 7 && <span style={styles.downArrow}>↓</span>}
                </React.Fragment>
              ))}
            </div>
          </div>

          <div style={styles.diagramCard}>
            <h3>3. Circuit ACM – centrală combi</h3>
            <div style={styles.diagram}>
              {[
                "Intrare apă rece",
                "Debitmetru / detectare debit",
                "Schimbător secundar sau circuit ACM",
                "Ieșire apă caldă",
              ].map((item, index) => (
                <React.Fragment key={item}>
                  <div style={styles.diagramBox}>{item}</div>
                  {index !== 3 && <span style={styles.downArrow}>↓</span>}
                </React.Fragment>
              ))}
            </div>
          </div>

          <div style={styles.warning}>
            Pentru intervenții electrice, identificarea pinilor și măsurători pe placă
            este obligatorie consultarea schemei electrice a codului exact de produs.
          </div>
        </section>
      )}

      {activeTab === "Manuale" && (
        <section style={styles.section}>
          <h2 style={styles.heading}>Manuale și documentație</h2>
          <p>
            Accesează documentația producătorului și caută modelul și codul produsului
            înscris pe plăcuța tehnică.
          </p>

          <a
            style={styles.linkButton}
            href="https://www.baxi.ro/"
            target="_blank"
            rel="noreferrer"
          >
            Baxi România – site oficial ↗
          </a>

          <a
            style={styles.linkButton}
            href="https://www.baxi.co.uk/support/user-guides"
            target="_blank"
            rel="noreferrer"
          >
            Manuale de utilizare Baxi ↗
          </a>

          <a
            style={styles.linkButton}
            href="https://www.baxi.co.uk/professional/services/technical-support/error-codes"
            target="_blank"
            rel="noreferrer"
          >
            Baza oficială de coduri de eroare ↗
          </a>

          <a
            style={styles.linkButton}
            href="https://www.baxi.co.uk/professional/help-and-advice/literature-library"
            target="_blank"
            rel="noreferrer"
          >
            Bibliotecă documentație tehnică ↗
          </a>

          <a
            style={styles.linkButton}
            href="https://www.baxi.co.uk/professional/services/technical-support/baxi-toolbelt-app"
            target="_blank"
            rel="noreferrer"
          >
            Baxi Toolbelt – aplicație pentru instalatori ↗
          </a>

          <div style={styles.notice}>
            Unele documente de pe site-ul internațional pot fi pentru versiuni comercializate
            în alte țări. Verifică întotdeauna compatibilitatea cu modelul instalat în România.
          </div>
        </section>
      )}

      {activeTab === "Service" && (
        <section style={styles.section}>
          <h2 style={styles.heading}>Fișă intervenție service Baxi</h2>

          <label style={styles.fieldLabel}>Client</label>
          <input
            style={styles.input}
            value={service.client}
            onChange={(e) => updateService("client", e.target.value)}
            placeholder="Nume client"
          />

          <label style={styles.fieldLabel}>Telefon</label>
          <input
            style={styles.input}
            value={service.phone}
            onChange={(e) => updateService("phone", e.target.value)}
            placeholder="Număr de telefon"
          />

          <label style={styles.fieldLabel}>Adresă intervenție</label>
          <input
            style={styles.input}
            value={service.address}
            onChange={(e) => updateService("address", e.target.value)}
            placeholder="Adresa clientului"
          />

          <label style={styles.fieldLabel}>Model centrală</label>
          <input
            style={styles.input}
            value={service.model || selectedModel.name}
            onChange={(e) => updateService("model", e.target.value)}
            placeholder="Model"
          />

          <label style={styles.fieldLabel}>Serie / cod produs</label>
          <input
            style={styles.input}
            value={service.serial}
            onChange={(e) => updateService("serial", e.target.value)}
            placeholder="Serie și cod produs"
          />

          <label style={styles.fieldLabel}>Presiune instalație (bar)</label>
          <input
            style={styles.input}
            value={service.pressure}
            onChange={(e) => updateService("pressure", e.target.value)}
            placeholder="Exemplu: 1.2"
          />

          <label style={styles.fieldLabel}>Temperatură</label>
          <input
            style={styles.input}
            value={service.temperature}
            onChange={(e) => updateService("temperature", e.target.value)}
            placeholder="Temperatura tur / retur / ACM"
          />

          <label style={styles.fieldLabel}>Lucrări efectuate</label>
          <textarea
            style={styles.textarea}
            value={service.work}
            onChange={(e) => updateService("work", e.target.value)}
            placeholder="Descrierea lucrărilor efectuate..."
          />

          <label style={styles.fieldLabel}>Piese utilizate</label>
          <textarea
            style={styles.textarea}
            value={service.parts}
            onChange={(e) => updateService("parts", e.target.value)}
            placeholder="Componente înlocuite..."
          />

          <label style={styles.fieldLabel}>Observații</label>
          <textarea
            style={styles.textarea}
            value={service.notes}
            onChange={(e) => updateService("notes", e.target.value)}
            placeholder="Observații suplimentare..."
          />

          <div style={styles.infoCard}>
            <strong>Simptome selectate:</strong>
            {selectedSymptoms.length === 0 ? (
              <p style={styles.muted}>Nu sunt selectate simptome.</p>
            ) : (
              <ul>
                {selectedSymptoms.map((symptom) => (
                  <li key={symptom}>{symptom}</li>
                ))}
              </ul>
            )}
          </div>

          <button style={styles.primaryButton} onClick={copyService}>
            Copiază fișa de service
          </button>

          <button style={styles.secondaryButton} onClick={printService}>
            Tipărește / Salvează PDF
          </button>
        </section>
      )}

      <footer style={styles.footer}>
        SERVICE CENTRALE • BAXI • {selectedModel.name}
      </footer>
    </div>
  );
}

const styles: Record<string, React.CSSProperties> = {
  page: {
    fontFamily: "Arial, sans-serif",
    color: "#23333b",
    background: "#f3f6f8",
    minHeight: "100vh",
    padding: 15,
    boxSizing: "border-box",
  },
  header: {
    display: "flex",
    alignItems: "center",
    gap: 12,
    padding: "10px 0 18px",
  },
  logo: {
    width: 49,
    height: 49,
    borderRadius: 12,
    background: "#07579b",
    color: "#fff",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontSize: 29,
    fontWeight: 800,
    flexShrink: 0,
  },
  title: {
    fontSize: 22,
    margin: 0,
    color: "#07579b",
    letterSpacing: 1,
  },
  subtitle: {
    fontSize: 12,
    margin: "4px 0 0",
    color: "#75838b",
  },
  heading: {
    color: "#17476b",
    fontSize: 19,
    margin: "12px 0",
  },
  notice: {
    background: "#fff7df",
    border: "1px solid #ead69a",
    color: "#604d1b",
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
    border: "1px solid #cad5dd",
    borderRadius: 9,
    padding: 12,
    fontSize: 14,
    background: "#fff",
    color: "#23333b",
    margin: "8px 0 13px",
  },
  textarea: {
    display: "block",
    width: "100%",
    minHeight: 90,
    boxSizing: "border-box",
    border: "1px solid #cad5dd",
    borderRadius: 9,
    padding: 12,
    fontSize: 14,
    background: "#fff",
    color: "#23333b",
    margin: "8px 0 13px",
    resize: "vertical",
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
    background: "#fff",
    border: "1px solid #dce5ea",
    borderRadius: 12,
    color: "#173b55",
    cursor: "pointer",
  },
  modelIcon: {
    background: "#e4f0f9",
    color: "#07579b",
    borderRadius: 8,
    padding: "5px 10px",
    fontWeight: 800,
    fontSize: 19,
  },
  openText: {
    color: "#07579b",
    fontSize: 11,
    marginTop: "auto",
  },
  footer: {
    textAlign: "center",
    color: "#89969d",
    fontSize: 10,
    padding: "24px 0 8px",
  },
  backButton: {
    background: "#fff",
    border: "1px solid #dce5ea",
    borderRadius: 9,
    padding: "9px 12px",
    fontSize: 20,
    cursor: "pointer",
    color: "#07579b",
  },
  modelBanner: {
    display: "flex",
    flexDirection: "column",
    gap: 4,
    padding: 13,
    background: "#e4f0f9",
    borderRadius: 10,
    color: "#17476b",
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
    border: "1px solid #d4dfe5",
    background: "#fff",
    borderRadius: 8,
    padding: "9px 12px",
    whiteSpace: "nowrap",
    fontSize: 12,
    color: "#43575f",
    cursor: "pointer",
  },
  activeTab: {
    background: "#07579b",
    borderColor: "#07579b",
    color: "#fff",
    fontWeight: 700,
  },
  section: {
    background: "#fff",
    padding: 15,
    borderRadius: 12,
    border: "1px solid #e0e7eb",
    lineHeight: 1.55,
    fontSize: 14,
  },
  infoCard: {
    background: "#f2f6f9",
    padding: 13,
    borderRadius: 9,
    marginTop: 10,
  },
  muted: {
    color: "#718087",
    fontSize: 12,
  },
  featureGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(130px, 1fr))",
    gap: 9,
  },
  featureCard: {
    display: "flex",
    flexDirection: "column",
    gap: 5,
    padding: 12,
    borderRadius: 9,
    background: "#f2f6f9",
    color: "#17476b",
  },
  faultList: {
    display: "flex",
    flexDirection: "column",
    gap: 7,
  },
  faultCard: {
    display: "flex",
    alignItems: "center",
    gap: 10,
    width: "100%",
    textAlign: "left",
    border: "1px solid #e0e7eb",
    background: "#fff",
    borderRadius: 9,
    padding: 11,
    cursor: "pointer",
    color: "#263b43",
  },
  faultCode: {
    color: "#07579b",
    background: "#e4f0f9",
    padding: "7px 8px",
    borderRadius: 7,
    minWidth: 65,
    textAlign: "center",
    fontSize: 12,
  },
  arrow: {
    color: "#07579b",
    fontSize: 18,
  },
  detailCard: {
    background: "#f8fafb",
    padding: 13,
    borderRadius: 10,
  },
  backLink: {
    border: 0,
    background: "transparent",
    color: "#07579b",
    padding: "5px 0",
    cursor: "pointer",
  },
  faultTitle: {
    color: "#07579b",
    fontSize: 18,
  },
  listItem: {
    marginBottom: 7,
  },
  checkList: {
    display: "flex",
    flexDirection: "column",
    gap: 8,
  },
  checkRow: {
    display: "flex",
    alignItems: "center",
    gap: 10,
    padding: 10,
    background: "#f3f6f8",
    borderRadius: 8,
  },
  diagnosticCard: {
    background: "#fff",
    border: "1px solid #e0e7eb",
    borderRadius: 9,
    padding: 11,
    marginTop: 10,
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
    background: "#e4f0f9",
    color: "#07579b",
    borderRadius: 20,
    padding: "4px 8px",
    fontSize: 10,
  },
  diagramCard: {
    background: "#f5f8fa",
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
    maxWidth: 310,
    textAlign: "center",
    background: "#e4f0f9",
    border: "1px solid #b7d1e5",
    borderRadius: 8,
    padding: 10,
    color: "#17476b",
    fontSize: 12,
  },
  downArrow: {
    color: "#07579b",
    fontSize: 18,
    fontWeight: 700,
  },
  linkButton: {
    display: "block",
    padding: 13,
    background: "#e4f0f9",
    color: "#07579b",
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
    background: "#07579b",
    color: "#fff",
    border: 0,
    borderRadius: 9,
    padding: 13,
    fontSize: 14,
    fontWeight: 700,
    marginTop: 10,
    cursor: "pointer",
  },
  secondaryButton: {
    width: "100%",
    background: "#e4f0f9",
    color: "#07579b",
    border: "1px solid #b7d1e5",
    borderRadius: 9,
    padding: 13,
    fontSize: 14,
    fontWeight: 700,
    marginTop: 9,
    cursor: "pointer",
  },
};
