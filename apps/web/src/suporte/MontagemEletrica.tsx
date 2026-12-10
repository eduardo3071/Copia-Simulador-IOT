/**
 * The electrical assembly of the 400x versions, part by part and in the order of the bench: which part goes in when, how it goes in,
 * what to check and the usual mistake. Every part has a drawing, the wires carry their cut length, the driver board is drawn with
 * every part numbered in soldering order (E1, E2…) and the measuring points of the test (T1, T2…), and a sheet shows how a good joint looks.
 * Portuguese and English; the Chinese edition shows the English until it is translated.
 */
import { Fragment, type ReactNode } from "react";
import { manualSteps, PCB, WIRE_COLOR_NAME, wireCutList, type Bilingual, type SuporteVersion } from "@simiot/adapter-cad";
import { useLang } from "./lang.tsx";

export interface L {
  pt: string;
  en: string;
}
export type Drawing = "resistor" | "diode" | "capacitor" | "lm317" | "check" | "battery" | "led" | "ledPads" | "switch" | "jack" | "pot" | "switchWires" | "jackWires" | "potWires" | "meter";

export interface PartCard {
  ref: string;
  name: L;
  /** Start of the Portuguese title of the manual step it belongs to. */
  step: string;
  drawing: Drawing;
  summary: L;
  how: L[];
  check: L;
  mistake: L;
  versions: SuporteVersion[];
  /** Part whose wires (from the cut list) this card solders. */
  wires?: string;
}

const both: SuporteVersion[] = ["v1", "v2"];

const CARDS: PartCard[] = [
  {
    ref: "R1", versions: both, step: "Soldar a placa", drawing: "resistor",
    name: { pt: "R1 · resistor de 68 Ω", en: "R1 · 68 Ω resistor" },
    summary: { pt: "Primeiro na placa: é o mais baixo. Sem polaridade.", en: "First on the board: it is the lowest part. No polarity." },
    how: [
      { pt: "Confira as faixas: **azul, cinza, preto, dourado, marrom** (1 %) ou **azul, cinza, preto, dourado** (5 %).", en: "Check the bands: **blue, grey, black, gold, brown** (1 %) or **blue, grey, black, gold** (5 %)." },
      { pt: "**Meça antes de soldar: de 64 a 72 Ω.**", en: "**Measure before soldering: 64 to 72 Ω.**" },
      { pt: "Dobre as pernas a 90° e encaixe nos furos de R1. **Não tem lado certo.**", en: "Bend the legs at 90° and push them into the holes of R1. **There is no right side.**" },
      { pt: "Corpo encostado na placa; solde por baixo e corte a sobra a 1 mm.", en: "Body resting on the board; solder from below and cut the leftover 1 mm from the joint." },
    ],
    check: { pt: "Duas soldas brilhantes, em cone.", en: "Two shiny, cone-shaped joints." },
    mistake: { pt: "680 Ω (azul, cinza, marrom): LED quase apagado. 6,8 Ω (azul, cinza, dourado): LED queima.", en: "680 Ω (blue, grey, brown): LED almost dark. 6.8 Ω (blue, grey, gold): LED burns out." },
  },
  {
    ref: "D2", versions: ["v2"], step: "Soldar a placa", drawing: "diode",
    name: { pt: "D2 · diodo 1N5819", en: "D2 · 1N5819 diode" },
    summary: { pt: "**Tem polaridade:** faixa para o pad pin2.", en: "**Polarised:** band toward the pad pin2." },
    how: [
      { pt: "A **faixa prateada marca o cátodo**.", en: "The **silver band marks the cathode**." },
      { pt: "**Faixa para o pad pin2**, o furo de D2 mais perto do centro da placa (veja o mapa).", en: "**Band toward the pad pin2**, the hole of D2 closer to the centre of the board (see the map)." },
      { pt: "Solde por baixo e corte a sobra.", en: "Solder from below and cut the leftover." },
    ],
    check: { pt: "Faixa do lado do pin2, como no mapa.", en: "Band on the pin2 side, as on the map." },
    mistake: { pt: "Ao contrário: nada acende, porque ele bloqueia a corrente. Não queima; dessolde e vire.", en: "The wrong way round: nothing lights, because it blocks the current. Nothing burns; desolder and turn it." },
  },
  {
    ref: "C1", versions: both, step: "Soldar a placa", drawing: "capacitor",
    name: { pt: "C1 · capacitor cerâmico 100 nF", en: "C1 · 100 nF ceramic capacitor" },
    summary: { pt: "Sem polaridade. Marcação 104.", en: "No polarity. Marked 104." },
    how: [
      { pt: "Leia **104** no corpo (100 nF).", en: "Read **104** on the body (100 nF)." },
      { pt: "Encaixe nos furos de C1. **Não tem lado certo.**", en: "Push it into the holes of C1. **There is no right side.**" },
      { pt: "Corpo a 1 ou 2 mm da placa; solde e corte a sobra.", en: "Body 1 or 2 mm above the board; solder and cut the leftover." },
    ],
    check: { pt: "C1 de pé, sem encostar no U1.", en: "C1 standing up, not touching U1." },
    mistake: { pt: "Trocar por um eletrolítico: esse tem polaridade e não é o da lista.", en: "Using an electrolytic one instead: it is polarised and not the one on the list." },
  },
  {
    ref: "U1", versions: both, step: "Soldar a placa", drawing: "lm317",
    name: { pt: "U1 · regulador LM317T", en: "U1 · LM317T regulator" },
    summary: { pt: "Último na placa. **Texto para a frente, aleta para trás.**", en: "Last on the board. **Text to the front, tab to the back.**" },
    how: [
      { pt: "Com o **texto virado para você**, os pinos são **ADJ, OUT, IN da esquerda para a direita**.", en: "With the **text toward you**, the pins are **ADJ, OUT, IN from left to right**." },
      { pt: "**Texto para o lado da seta FRENTE / FRONT** e **aleta metálica para trás**, como no mapa.", en: "**Text toward the arrow FRENTE / FRONT** and **metal tab to the back**, as on the map." },
      { pt: "**Solde só o pino do meio**, endireite o U1 e depois solde os outros dois.", en: "**Solder only the middle pin**, straighten U1 and then solder the other two." },
      { pt: "Não dobre os pinos rente ao corpo: eles quebram.", en: "Do not bend the pins close to the body: they break." },
    ],
    check: { pt: "Pino ADJ no furo marcado ADJ.", en: "Pin ADJ in the hole marked ADJ." },
    mistake: { pt: "U1 girado: IN e ADJ trocam de lugar e o circuito não regula.", en: "U1 turned round: IN and ADJ swap places and the circuit does not regulate." },
  },
  {
    ref: "✓", versions: both, step: "Soldar a placa", drawing: "check",
    name: { pt: "Conferência antes de ligar", en: "Check before powering" },
    summary: { pt: "Continuidade: **sem curto** entre IN e GND e entre OUT e GND.", en: "Continuity: **no short** between IN and GND and between OUT and GND." },
    how: [
      { pt: "Multímetro em **continuidade (bip)**.", en: "Multimeter on **continuity (beep)**." },
      { pt: "Pino **IN do U1 e GND: não pode apitar**. Pino **OUT e GND: não pode apitar**.", en: "Pin **IN of U1 and GND: no beep**. Pin **OUT and GND: no beep**." },
      { pt: "Nenhuma gota de solda pode ligar dois pads vizinhos.", en: "No blob of solder may join two neighbouring pads." },
    ],
    check: { pt: "Nenhum bip nas duas medições.", en: "No beep in either measurement." },
    mistake: { pt: "Ligar com um curto: o U1 esquenta e a fonte ou a pilha descarrega.", en: "Powering up with a short: U1 heats up and the adapter or the battery is loaded." },
  },
  {
    ref: "BT1", versions: ["v1"], step: "Pilha de 9 V", drawing: "battery", wires: "BT1",
    name: { pt: "BT1 · clipe da pilha de 9 V", en: "BT1 · 9 V battery clip" },
    summary: { pt: "**Tem polaridade.** Solde com a pilha fora do clipe.", en: "**Polarised.** Solder with the battery off the clip." },
    how: [
      { pt: "Com a **pilha fora do clipe**: **vermelho no pad BT1 POS**, **preto no BT1 NEG**.", en: "With the **battery off the clip**: **red on the pad BT1 POS**, **black on BT1 NEG**." },
      { pt: "Pilha no berço da tampa, terminais para a esquerda.", en: "Battery in the cradle of the lid, terminals to the left." },
      { pt: "**Só depois** encaixe o clipe na pilha.", en: "**Only then** snap the clip onto the battery." },
    ],
    check: { pt: "Vermelho em POS, preto em NEG.", en: "Red on POS, black on NEG." },
    mistake: { pt: "Fios trocados: a v1 não tem diodo de proteção; o LED e o U1 podem se danificar.", en: "Wires swapped: the v1 has no protection diode; the LED and U1 can be damaged." },
  },
  {
    ref: "D1", versions: both, step: "Montar o LED", drawing: "led", wires: "D1",
    name: { pt: "D1 · LED branco: fios, termorretrátil e porta-LED", en: "D1 · white LED: wires, heat-shrink and LED post" },
    summary: { pt: "**Tem polaridade:** perna longa = ânodo (+) = fio laranja.", en: "**Polarised:** long leg = anode (+) = orange wire." },
    how: [
      { pt: "A **perna longa é o ânodo (+)**; a borda reta da base fica do lado do cátodo (−).", en: "The **long leg is the anode (+)**; the flat edge of the rim is on the cathode (−) side." },
      { pt: "**Antes de soldar, passe um termorretrátil de 10 mm em cada fio.**", en: "**Before soldering, slip a 10 mm heat-shrink over each wire.**" },
      { pt: "**Laranja na perna longa, preto na curta**, no máximo **3 segundos por perna**.", en: "**Orange on the long leg, black on the short one**, at most **3 seconds per leg**." },
      { pt: "Corra o termorretrátil sobre a emenda e encolha com ar quente.", en: "Slide the heat-shrink over the joint and shrink it with hot air." },
      { pt: "Encaixe o LED no porta-LED da tampa; os fios descem pelo furo e saem pela **fenda lateral, voltada para a placa**.", en: "Seat the LED in the LED post of the lid; the wires go down the hole and leave through the **side slot, facing the board**." },
    ],
    check: { pt: "Nenhum cobre aparente nas emendas.", en: "No bare copper at the joints." },
    mistake: { pt: "Esquecer o termorretrátil antes de soldar: depois ele não passa.", en: "Forgetting the heat-shrink before soldering: it no longer passes over the joint." },
  },
  {
    ref: "D1", versions: both, step: "Ligar o LED", drawing: "ledPads",
    name: { pt: "D1 · fios do LED na placa", en: "D1 · LED wires on the board" },
    summary: { pt: "Laranja no D1 ANODO (A+), preto no D1 CATODO (K−).", en: "Orange on D1 ANODO (A+), black on D1 CATODO (K−)." },
    how: [
      { pt: "**Laranja no pad D1 ANODO (A+)**, **preto no D1 CATODO (K−)**.", en: "**Orange on the pad D1 ANODO (A+)**, **black on D1 CATODO (K−)**." },
      { pt: "Afaste os fios da aleta do U1 e prenda os soltos com um ponto de cola quente.", en: "Keep the wires off the tab of U1 and tie down loose ones with a dab of hot glue." },
    ],
    check: { pt: "Puxe de leve cada fio: nenhum solta.", en: "Pull each wire gently: none comes loose." },
    mistake: { pt: "Pads trocados: o LED não acende (ADJ lê quase o mesmo que OUT).", en: "Pads swapped: the LED does not light (ADJ reads almost the same as OUT)." },
  },
  {
    ref: "SW1", versions: both, step: "Instalar o interruptor", drawing: "switch",
    name: { pt: "SW1 · interruptor KCD1-101", en: "SW1 · KCD1-101 switch" },
    summary: { pt: "Entra na caixa sem fios.", en: "Goes into the box without wires." },
    how: [
      { pt: "Empurre **de fora para dentro** no recorte da frente até as duas travas estalarem.", en: "Push it **from outside to inside** into the front cut-out until both tabs click." },
      { pt: "Os 2 terminais ficam dentro, **ainda sem fios**. Se o recorte prender ou folgar, use o gabarito G2.", en: "The 2 terminals stay inside, **still without wires**. If the cut-out is tight or loose, use jig G2." },
    ],
    check: { pt: "Puxado de leve, não sai.", en: "Pulled gently, it does not come out." },
    mistake: { pt: "Soldar os fios antes: os terminais com fio não passam pelo recorte.", en: "Soldering the wires first: terminals with wires do not pass through the cut-out." },
  },
  {
    ref: "J1", versions: ["v2"], step: "Instalar o conector", drawing: "jack",
    name: { pt: "J1 · conector DC-022", en: "J1 · DC-022 jack" },
    summary: { pt: "**Descubra o terminal +** com o multímetro.", en: "**Find the + terminal** with the multimeter." },
    how: [
      { pt: "Passe **por dentro** no furo de 12 mm da parede direita; porca por fora.", en: "Pass it **from inside** through the 12 mm hole of the right wall; nut outside." },
      { pt: "Continuidade: **o terminal que apita com o pino central é o +**; o que apita com a carcaça é o −. Um terceiro terminal fica livre.", en: "Continuity: **the terminal that beeps with the centre pin is +**; the one that beeps with the sleeve is −. A third terminal stays free." },
      { pt: "Marque o + com caneta.", en: "Mark the + with a pen." },
    ],
    check: { pt: "Terminal + marcado.", en: "Terminal + marked." },
    mistake: { pt: "Supor a posição do +: cada fabricante muda a ordem.", en: "Guessing where + is: each maker changes the order." },
  },
  {
    ref: "RV1", versions: ["v2"], step: "Instalar o reostato", drawing: "pot",
    name: { pt: "RV1 · potenciômetro de 220 Ω (24 mm)", en: "RV1 · 220 Ω potentiometer (24 mm)" },
    summary: { pt: "Terminais para baixo. Botão com parafuso.", en: "Terminals down. Knob with a screw." },
    how: [
      { pt: "Eixo **por dentro** no furo de 10,2 mm da frente, **terminais para baixo**; porca por fora.", en: "Shaft **from inside** through the 10.2 mm front hole, **terminals down**; nut outside." },
      { pt: "Botão KN-138B no eixo; aperte o parafuso dele.", en: "Knob KN-138B on the shaft; tighten its screw." },
      { pt: "Gire todo o curso: não pode raspar na parede nem no interruptor.", en: "Turn it through the full travel: it must not rub on the wall or the switch." },
    ],
    check: { pt: "Vistos pela frente: terminais 1, 2, 3 da esquerda para a direita.", en: "Seen from the front: terminals 1, 2, 3 from left to right." },
    mistake: { pt: "Montar girado: os fios esticam e o sentido do brilho muda.", en: "Mounting it turned: the wires stretch and the brightness direction changes." },
  },
  {
    ref: "J1", versions: ["v2"], step: "Ligar os fios", drawing: "jackWires", wires: "J1",
    name: { pt: "J1 · fios do conector", en: "J1 · wires of the jack" },
    summary: { pt: "**Vermelho do + ao J1 VIN**, preto do − ao J1 GND.", en: "**Red from + to J1 VIN**, black from − to J1 GND." },
    how: [
      { pt: "**Vermelho: terminal + (pino central) → pad J1 VIN.**", en: "**Red: terminal + (centre pin) → pad J1 VIN.**" },
      { pt: "**Preto: terminal − (carcaça) → pad J1 GND.**", en: "**Black: terminal − (sleeve) → pad J1 GND.**" },
      { pt: "Termorretrátil em cada terminal do conector.", en: "Heat-shrink on each terminal of the jack." },
    ],
    check: { pt: "Fonte no J1 e interruptor desligado: cerca de +12 V entre J1 VIN e J1 GND.", en: "Adapter in J1 and switch off: about +12 V between J1 VIN and J1 GND." },
    mistake: { pt: "Fios invertidos: o D2 protege, mas nada acende até corrigir.", en: "Wires swapped: D2 protects, but nothing lights until fixed." },
  },
  {
    ref: "SW1", versions: both, step: "Ligar os fios", drawing: "switchWires", wires: "SW1",
    name: { pt: "SW1 · fios do interruptor", en: "SW1 · wires of the switch" },
    summary: { pt: "Vermelho no SW1 A, laranja no SW1 B (a ordem não importa).", en: "Red on SW1 A, orange on SW1 B (the order does not matter)." },
    how: [
      { pt: "**Vermelho: terminal 1 → pad SW1 A. Laranja (ou branco): terminal 2 → pad SW1 B.**", en: "**Red: terminal 1 → pad SW1 A. Orange (or white): terminal 2 → pad SW1 B.**" },
      { pt: "Os dois terminais são iguais: trocar 1 e 2 não muda nada.", en: "The two terminals are alike: swapping 1 and 2 changes nothing." },
    ],
    check: { pt: "Ligado, apita entre SW1 A e SW1 B; desligado, não.", en: "On, it beeps between SW1 A and SW1 B; off, it does not." },
    mistake: { pt: "Fios curtos: a tampa não abre sem puxar a solda.", en: "Short wires: the lid does not open without pulling on the joints." },
  },
  {
    ref: "RV1", versions: ["v2"], step: "Ligar os fios", drawing: "potWires", wires: "RV1",
    name: { pt: "RV1 · fios do potenciômetro", en: "RV1 · wires of the potentiometer" },
    summary: { pt: "Amarelo no 1, **verde no meio (cursor)**, azul no 3.", en: "Yellow on 1, **green on the middle (wiper)**, blue on 3." },
    how: [
      { pt: "Pela frente, terminais para baixo: **1 à esquerda, 2 no meio (cursor), 3 à direita**.", en: "From the front, terminals down: **1 on the left, 2 in the middle (wiper), 3 on the right**." },
      { pt: "**Amarelo 1 → pin1, verde 2 → pin2, azul 3 → pin3.**", en: "**Yellow 1 → pin1, green 2 → pin2, blue 3 → pin3.**" },
      { pt: "Para inverter o sentido do brilho, troque só os fios de 1 e 3.", en: "To reverse the brightness direction, swap only the wires of 1 and 3." },
    ],
    check: { pt: "Girando o botão, o brilho muda de forma contínua.", en: "Turning the knob, the brightness changes smoothly." },
    mistake: { pt: "Cursor (meio) num pad de ponta: o brilho quase não muda.", en: "Wiper (middle) on an end pad: the brightness hardly changes." },
  },
  {
    ref: "⚡", versions: both, step: "Teste elétrico", drawing: "meter",
    name: { pt: "Primeira vez ligado", en: "First power-up" },
    summary: { pt: "Medir T1, T2… na ordem, com a tampa aberta.", en: "Measure T1, T2… in order, with the lid open." },
    how: [
      { pt: "**Multímetro em tensão contínua antes de ligar.**", en: "**Multimeter on DC voltage before powering up.**" },
      { pt: "Meça **T1, T2…** na ordem da tabela da seção 6: os pontos estão no mapa junto da tabela.", en: "Measure **T1, T2…** in the order of the table of section 6: the points are on the map next to the table." },
      { pt: "**Fora da faixa: desligue antes de mexer.**", en: "**Out of range: switch off before touching anything.**" },
      { pt: "Depois de alguns minutos, o U1 pode estar morno; quente demais para segurar, não.", en: "After a few minutes U1 may be warm; too hot to hold is not right." },
    ],
    check: { pt: "Todas as leituras na faixa e o LED aceso.", en: "Every reading in range and the LED lit." },
    mistake: { pt: "Medir corrente com o multímetro em tensão, ou o contrário: queima o fusível dele.", en: "Measuring current with the meter on voltage, or the other way round: it blows its fuse." },
  },
];

/** Short lead of the steps that have cards: the cards are the procedure, so the step text does not repeat them. */
function stepLeads(version: SuporteVersion): Record<string, L> {
  const n = version === "v1" ? "E1 a E4" : "E1 a E5";
  const nEn = version === "v1" ? "E1 to E4" : "E1 to E5";
  const panel: L = { pt: "Peça do painel: entra agora na caixa; os fios vêm na fase 4.", en: "Panel part: it goes into the box now; the wires come in phase 4." };
  return {
    "Soldar a placa": { pt: `Ferramentas: ferro de solda de 30 a 60 W (cerca de 300 °C), solda de 0,8 a 1,0 mm, alicate de corte e multímetro. Placa PCB1 na bancada, **serigrafia para cima**. Siga os cartões **${n}** na ordem; veja o mapa e o quadro "boa solda" da seção 5.`, en: `Tools: soldering iron of 30 to 60 W (about 300 °C), 0.8 to 1.0 mm solder, side cutters and multimeter. Board PCB1 on the bench, **silkscreen up**. Follow the cards **${nEn}** in order; see the map and the "good joint" chart of section 5.` },
    "Pilha de 9 V": { pt: "Solde o clipe na placa já fixada na tampa e só então ponha a pilha.", en: "Solder the clip to the board already fixed on the lid and only then put the battery in." },
    "Montar o LED": { pt: "Prepare o LED fora da tampa e depois encaixe-o no porta-LED.", en: "Prepare the LED off the lid and then seat it in the LED post." },
    "Ligar o LED": { pt: "Os fios do LED saem pela fenda lateral do porta-LED, voltada para a placa.", en: "The LED wires leave through the side slot of the LED post, which faces the board." },
    "Instalar o interruptor": panel,
    "Instalar o conector": panel,
    "Instalar o reostato": panel,
    "Ligar os fios": { pt: "Corte cada fio na medida do cartão e **descasque 6 mm em cada ponta**. Deixe folga para a tampa abrir.", en: "Cut each wire to the length on its card and **strip 6 mm at each end**. Leave slack so the lid can open." },
    "Teste elétrico": { pt: "Com a tampa ainda aberta, siga o cartão.", en: "With the lid still open, follow the card." },
  };
}

export function electricalCards(version: SuporteVersion): (PartCard & { order: number; label: string; stepN: number })[] {
  const steps = manualSteps(version);
  return CARDS.filter((c) => c.versions.includes(version)).map((c, i) => ({ ...c, order: i + 1, label: `E${i + 1}`, stepN: steps.find((s) => s.title.pt.startsWith(c.step))?.n ?? 0 }));
}

/** The short text that replaces the step text when the step has part cards. */
export function stepLead(version: SuporteVersion, title: string): Bilingual | null {
  const hit = Object.entries(stepLeads(version)).find(([k]) => title.startsWith(k));
  if (!hit || !electricalCards(version).some((c) => title.startsWith(c.step))) return null;
  return { pt: hit[1].pt, zh: hit[1].en, en: hit[1].en };
}

export function useL() {
  const lang = useLang();
  return (t: L | Bilingual) => (lang === "en" || lang === "zh" ? t.en : t.pt);
}

/** Text with **bold** marks and one line per "\n". */
export function Rich({ text }: { text: string }) {
  return (
    <>
      {text.split("\n").map((line, i) => (
        <span key={i} className="rich-line">
          {line.split(/(\*\*[^*]+\*\*)/).map((part, j) => (part.startsWith("**") && part.endsWith("**") ? <strong key={j}>{part.slice(2, -2)}</strong> : <Fragment key={j}>{part}</Fragment>))}
        </span>
      ))}
    </>
  );
}

/** Step text in the language of the document, with the bold marks. */
export function StepText({ t }: { t: Bilingual }) {
  const lang = useLang();
  if (lang === "bi") {
    return (
      <p className="bi step-text">
        <span className="pt"><Rich text={t.pt} /></span>
        <span className="zh" lang="zh-CN">{t.zh}</span>
      </p>
    );
  }
  return (
    <p className="bi step-text" lang={lang === "zh" ? "zh-CN" : lang}>
      <Rich text={t[lang]} />
    </p>
  );
}

/* ---------- drawings ---------- */

export const INK = "#1f2733";
export const COPPER = "#c98a2b";
function Legs({ x1, x2, y = 44, to = 70 }: { x1: number; x2: number; y?: number; to?: number }) {
  return <path d={`M${x1} ${y} V${to} M${x2} ${y} V${to}`} stroke="#8d949e" strokeWidth={2.4} fill="none" />;
}
export function Pad({ x, y, label, square = false }: { x: number; y: number; label?: string; square?: boolean }) {
  return (
    <g>
      {square ? <rect x={x - 6} y={y - 6} width={12} height={12} fill={COPPER} /> : <circle cx={x} cy={y} r={6} fill={COPPER} />}
      <circle cx={x} cy={y} r={2.4} fill="#fff" />
      {label && <text x={x} y={y + 18} fontSize={9} textAnchor="middle" fill={INK}>{label}</text>}
    </g>
  );
}
export function Note({ x, y, children, anchor = "middle", color = INK, bold = false }: { x: number; y: number; children: ReactNode; anchor?: "start" | "middle" | "end"; color?: string; bold?: boolean }) {
  return <text x={x} y={y} fontSize={10} textAnchor={anchor} fill={color} fontWeight={bold ? 700 : 400}>{children}</text>;
}
export function Wire({ d, color }: { d: string; color: string }) {
  return <path d={d} stroke={color} strokeWidth={3.2} fill="none" strokeLinecap="round" />;
}
export function Arrow({ x1, y1, x2, y2, color = "#d9362b" }: { x1: number; y1: number; x2: number; y2: number; color?: string }) {
  const a = Math.atan2(y2 - y1, x2 - x1);
  const h = (s: number) => `${x2 - 7 * Math.cos(a + s)} ${y2 - 7 * Math.sin(a + s)}`;
  return <path d={`M${x1} ${y1} L${x2} ${y2} M${h(0.5)} L${x2} ${y2} L${h(-0.5)}`} stroke={color} strokeWidth={1.8} fill="none" />;
}

export function PartDrawing({ kind }: { kind: Drawing }) {
  const l = useL();
  const svg = (children: ReactNode) => <svg className="part-drawing" viewBox="0 0 200 110" role="img">{children}</svg>;
  switch (kind) {
    case "resistor":
      return svg(<>
        <path d="M30 44 H60 M140 44 H170 M30 44 V80 M170 44 V80" stroke="#8d949e" strokeWidth={2.4} fill="none" />
        <rect x={60} y={34} width={80} height={20} rx={9} fill="#d9c7a0" stroke={INK} />
        {["#2f6fdb", "#8a8f99", "#222", "#c9a227", "#7a4b2a"].map((c, i) => <rect key={i} x={70 + i * 13} y={34} width={6} height={20} fill={c} />)}
        <Note x={100} y={22} bold>68 Ω</Note>
        <Note x={100} y={98}>{l({ pt: "sem polaridade · passo 10 mm", en: "no polarity · 10 mm pitch" })}</Note>
      </>);
    case "diode":
      return svg(<>
        <path d="M30 44 H70 M130 44 H170 M30 44 V80 M170 44 V80" stroke="#8d949e" strokeWidth={2.4} fill="none" />
        <rect x={70} y={35} width={60} height={18} rx={4} fill="#1d2027" />
        <rect x={116} y={35} width={8} height={18} fill="#d5dae0" />
        <Note x={30} y={96}>pin1</Note>
        <Note x={170} y={96} bold color="#d9362b">pin2</Note>
        <Arrow x1={150} y1={20} x2={122} y2={33} />
        <Note x={150} y={16} bold color="#d9362b">{l({ pt: "faixa = cátodo", en: "band = cathode" })}</Note>
        <Note x={100} y={70}>1N5819</Note>
      </>);
    case "capacitor":
      return svg(<>
        <Legs x1={88} x2={112} y={56} to={92} />
        <ellipse cx={100} cy={40} rx={26} ry={22} fill="#e3a04b" stroke={INK} />
        <Note x={100} y={44} bold>104</Note>
        <Note x={100} y={106}>{l({ pt: "sem polaridade · passo 5 mm", en: "no polarity · 5 mm pitch" })}</Note>
      </>);
    case "lm317":
      return svg(<>
        <rect x={62} y={6} width={76} height={20} fill="#c9ced6" stroke={INK} />
        <circle cx={100} cy={16} r={4} fill="#fff" stroke={INK} />
        <rect x={62} y={26} width={76} height={40} fill="#1d2027" />
        <Note x={100} y={50} color="#f4f1e6" bold>LM317T</Note>
        {[74, 100, 126].map((x) => <path key={x} d={`M${x} 66 V92`} stroke="#8d949e" strokeWidth={3} />)}
        {["ADJ", "OUT", "IN"].map((t, i) => <Note key={t} x={74 + i * 26} y={104} bold>{t}</Note>)}
        <Note x={168} y={40} color="#d9362b" bold>{l({ pt: "texto para", en: "text to the" })}</Note>
        <Note x={168} y={52} color="#d9362b" bold>{l({ pt: "a FRENTE", en: "FRONT" })}</Note>
        <Note x={32} y={16} color="#555">{l({ pt: "aleta atrás", en: "tab at back" })}</Note>
      </>);
    case "check":
      return svg(<>
        <Pad x={60} y={56} label="IN" />
        <Pad x={140} y={56} label="GND" square />
        <path d="M60 56 C80 30 120 30 140 56" stroke="#d9362b" strokeWidth={2} strokeDasharray="5 4" fill="none" />
        <Note x={100} y={18} bold color="#d9362b">{l({ pt: "sem bip", en: "no beep" })}</Note>
        <Note x={100} y={104}>{l({ pt: "repita com OUT e GND", en: "repeat with OUT and GND" })}</Note>
      </>);
    case "battery":
      return svg(<>
        <rect x={60} y={40} width={80} height={56} rx={4} fill="#3b4757" />
        <rect x={76} y={28} width={16} height={14} fill="#c9ced6" />
        <rect x={110} y={28} width={16} height={14} fill="#c9ced6" />
        <Note x={84} y={60} color="#fff" bold>+</Note>
        <Note x={118} y={60} color="#fff" bold>−</Note>
        <Wire d="M84 28 C84 10 40 10 30 20" color="#d92d20" />
        <Wire d="M118 28 C118 6 175 6 180 20" color="#222" />
        <Note x={30} y={34} bold color="#d92d20">BT1 POS</Note>
        <Note x={176} y={34} bold>BT1 NEG</Note>
        <Note x={100} y={84} color="#fff">9 V</Note>
      </>);
    case "led":
      return svg(<>
        <path d="M80 40 A20 20 0 0 1 120 40 V58 H80 Z" fill="#f6f3e6" stroke={INK} />
        <rect x={76} y={58} width={48} height={6} fill="#e7e2cf" stroke={INK} />
        <path d="M118 58 V64" stroke={INK} strokeWidth={3} />
        <path d="M90 64 V102 M110 64 V88" stroke="#8d949e" strokeWidth={2.4} />
        <Wire d="M90 102 H50" color="#ff8a1f" />
        <Wire d="M110 88 H160" color="#222" />
        <Note x={44} y={96} bold color="#c2610f">{l({ pt: "+ ânodo (longa)", en: "+ anode (long)" })}</Note>
        <Note x={168} y={82} bold anchor="start">−</Note>
        <Note x={150} y={104}>{l({ pt: "cátodo (curta)", en: "cathode (short)" })}</Note>
        <Note x={156} y={56} color="#555">{l({ pt: "borda reta = −", en: "flat edge = −" })}</Note>
      </>);
    case "ledPads":
      return svg(<>
        <Pad x={70} y={50} label="A+ (ANODO)" />
        <Pad x={130} y={50} label="K− (CATODO)" />
        <Wire d="M70 50 V14" color="#ff8a1f" />
        <Wire d="M130 50 V14" color="#222" />
        <Note x={70} y={10} bold color="#c2610f">{l({ pt: "laranja", en: "orange" })}</Note>
        <Note x={130} y={10} bold>{l({ pt: "preto", en: "black" })}</Note>
      </>);
    case "switch":
    case "switchWires":
      return svg(<>
        <rect x={60} y={20} width={80} height={56} rx={3} fill="#1d2027" />
        <rect x={74} y={30} width={52} height={36} fill="#b81f24" />
        {[84, 116].map((x) => <rect key={x} x={x - 4} y={76} width={8} height={14} fill="#c9ced6" stroke={INK} />)}
        <Note x={84} y={104}>1</Note>
        <Note x={116} y={104}>2</Note>
        {kind === "switchWires" ? (
          <>
            <Wire d="M84 90 C70 100 40 100 26 92" color="#d92d20" />
            <Wire d="M116 90 C130 100 160 100 174 92" color="#ff8a1f" />
            <Note x={26} y={84} bold color="#d92d20">SW1 A</Note>
            <Note x={174} y={84} bold color="#c2610f">SW1 B</Note>
          </>
        ) : (
          <Note x={100} y={14}>{l({ pt: "de fora para dentro", en: "from outside in" })}</Note>
        )}
      </>);
    case "jack":
    case "jackWires":
      return svg(<>
        <rect x={64} y={20} width={72} height={50} rx={4} fill="#1d2027" />
        <circle cx={100} cy={45} r={14} fill="#0b0c10" stroke="#555" />
        <circle cx={100} cy={45} r={3.4} fill="#d5dae0" />
        {[78, 100, 122].map((x) => <rect key={x} x={x - 4} y={70} width={8} height={16} fill="#c9ced6" stroke={INK} />)}
        <Note x={100} y={12} bold={kind === "jackWires"}>{kind === "jackWires" ? l({ pt: "+ = terminal ligado ao pino central", en: "+ = terminal joined to the centre pin" }) : l({ pt: "meça qual terminal é o +", en: "measure which terminal is +" })}</Note>
        {kind === "jackWires" && (
          <>
            <Wire d="M100 86 C100 104 40 100 26 86" color="#d92d20" />
            <Wire d="M78 86 C70 98 160 104 176 86" color="#222" />
            <Note x={24} y={80} bold color="#d92d20">J1 VIN</Note>
            <Note x={178} y={80} bold>J1 GND</Note>
          </>
        )}
      </>);
    case "pot":
    case "potWires":
      return svg(<>
        <circle cx={100} cy={40} r={30} fill="#7b838f" stroke={INK} />
        <circle cx={100} cy={40} r={8} fill="#c9ced6" stroke={INK} />
        {[80, 100, 120].map((x) => <rect key={x} x={x - 4} y={68} width={8} height={16} fill="#e1c27a" stroke={INK} />)}
        {["1", "2", "3"].map((t, i) => <Note key={t} x={80 + i * 20} y={64} bold color="#fff">{t}</Note>)}
        {kind === "potWires" ? (
          <>
            <Wire d="M80 84 C70 104 34 100 24 90" color="#e0c200" />
            <Wire d="M100 84 V104" color="#2e9e4f" />
            <Wire d="M120 84 C130 104 166 100 176 90" color="#2f6fdb" />
            <Note x={24} y={84} bold>pin1</Note>
            <Note x={112} y={108} bold anchor="start">pin2</Note>
            <Note x={176} y={84} bold>pin3</Note>
          </>
        ) : (
          <Note x={100} y={106}>{l({ pt: "visto pela frente, terminais para baixo", en: "seen from the front, terminals down" })}</Note>
        )}
      </>);
    case "meter":
      return svg(<>
        <rect x={64} y={8} width={72} height={94} rx={8} fill="#f2c230" stroke={INK} />
        <rect x={74} y={18} width={52} height={24} fill="#cfe3cf" stroke={INK} />
        <Note x={100} y={35} bold>4,35 V</Note>
        <circle cx={100} cy={68} r={14} fill="#333" />
        <Note x={100} y={72} color="#fff" bold>V⎓</Note>
      </>);
  }
}

/* ---------- good and bad joints ---------- */

function Joint({ kind }: { kind: "good" | "cold" | "bridge" | "little" }) {
  const pad = (x: number) => <rect x={x - 16} y={58} width={32} height={5} fill={COPPER} />;
  const leg = (x: number) => <rect x={x - 2} y={20} width={4} height={60} fill="#8d949e" />;
  return (
    <svg className="joint-drawing" viewBox="0 0 160 90" role="img">
      <rect x={10} y={62} width={140} height={12} fill="#1f7a4d" />
      {kind === "bridge" ? (
        <>
          {pad(50)}{pad(110)}{leg(50)}{leg(110)}
          <path d="M34 58 C40 40 60 40 80 46 C100 40 120 40 126 58 Z" fill="#c4c9d1" stroke="#7a808a" />
        </>
      ) : (
        <>
          {pad(80)}{leg(80)}
          {kind === "good" && <path d="M64 58 Q78 54 78 32 L82 32 Q82 54 96 58 Z" fill="#d9dde3" stroke="#7a808a" />}
          {kind === "cold" && <ellipse cx={80} cy={46} rx={14} ry={11} fill="#a9adb3" stroke="#6b7078" />}
          {kind === "little" && <path d="M72 58 Q79 56 79 50 L81 50 Q81 56 88 58 Z" fill="#d9dde3" stroke="#7a808a" />}
        </>
      )}
    </svg>
  );
}

/** Sheet "Como fazer uma boa solda": the joint to aim for and the three usual faults. */
export function SolderGuide() {
  const l = useL();
  const items: { kind: "good" | "cold" | "bridge" | "little"; title: L; text: L; ok: boolean }[] = [
    { kind: "good", ok: true, title: { pt: "Boa", en: "Good" }, text: { pt: "Brilhante, em cone côncavo, cobre o pad inteiro e sobe pela perna.", en: "Shiny, concave cone, covers the whole pad and climbs the leg." } },
    { kind: "cold", ok: false, title: { pt: "Fria", en: "Cold" }, text: { pt: "Bola fosca que não molhou o pad: aqueça pad e perna juntos e refaça.", en: "Dull ball that did not wet the pad: heat pad and leg together and redo it." } },
    { kind: "bridge", ok: false, title: { pt: "Ponte", en: "Bridge" }, text: { pt: "Solda ligando dois pads: tire o excesso com a ponta limpa ou malha dessoldadora.", en: "Solder joining two pads: remove the excess with a clean tip or desoldering braid." } },
    { kind: "little", ok: false, title: { pt: "Pouca solda", en: "Too little" }, text: { pt: "Anel incompleto: aqueça e acrescente um pouco de solda.", en: "Incomplete ring: heat it and add a little solder." } },
  ];
  const steps: L[] = [
    { pt: "Ponta limpa e estanhada (esponja úmida ou palha de latão).", en: "Clean, tinned tip (damp sponge or brass wool)." },
    { pt: "Encoste a ponta **no pad e na perna ao mesmo tempo** por 1 segundo.", en: "Touch the tip **to the pad and the leg at the same time** for 1 second." },
    { pt: "Encoste a solda **no lado oposto da ponta**, não na ponta.", en: "Feed the solder **on the side opposite the tip**, not onto the tip." },
    { pt: "Tire a solda e depois o ferro: **2 a 3 segundos no total**.", en: "Remove the solder, then the iron: **2 to 3 seconds in all**." },
    { pt: "Não mexa a peça por 2 segundos, até a solda firmar. Corte a sobra a 1 mm.", en: "Do not move the part for 2 seconds while it sets. Cut the leftover 1 mm from the joint." },
  ];
  return (
    <section className="sheet solder-guide">
      <h3>{l({ pt: "Como fazer uma boa solda", en: "How to make a good joint" })}</h3>
      <ol className="solder-steps">{steps.map((s, i) => <li key={i}><Rich text={l(s)} /></li>)}</ol>
      <div className="joints">
        {items.map((it) => (
          <figure key={it.kind} className={it.ok ? "joint ok" : "joint bad"}>
            <Joint kind={it.kind} />
            <figcaption><strong>{it.ok ? "✔" : "✖"} {l(it.title)}</strong> · {l(it.text)}</figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}

/* ---------- the board map ---------- */

const PARTS_ORDER: Record<SuporteVersion, string[]> = {
  v1: ["R1", "C1", "U1", "BT1", "D1", "SW1"],
  v2: ["R1", "D2", "C1", "U1", "D1", "J1", "SW1", "RV1"],
};
const WIRED = new Set(["BT1", "D1", "SW1", "J1", "RV1"]);
const PAD_LABEL: Record<string, string> = { ANODO: "A+", CATODO: "K−", pin1: "1", pin2: "2", pin3: "3" };

/** Measuring points of the test, in the order of the test table: red probe pad, black probe pad, or a current measured in series. */
export function testPoints(version: SuporteVersion): { red: string; black: string; series?: boolean }[] {
  const g = version === "v1" ? "BT1.NEG" : "J1.GND";
  return version === "v1"
    ? [{ red: "BT1.POS", black: g }, { red: "U1.IN", black: g }, { red: "U1.OUT", black: g }, { red: "U1.ADJ", black: g }, { red: "U1.OUT", black: "U1.ADJ" }, { red: "D1.ANODO", black: "D1.ANODO", series: true }]
    : [
        { red: "J1.VIN", black: g }, { red: "D2.pin2", black: g }, { red: "U1.IN", black: g }, { red: "U1.OUT", black: g }, { red: "U1.ADJ", black: g },
        { red: "U1.OUT", black: "U1.ADJ" }, { red: "D1.ANODO", black: "D1.ANODO", series: true }, { red: "D1.ANODO", black: "D1.ANODO", series: true },
      ];
}

/** The driver board seen from the component side: every pad, the outline of each part with its E number, or the test points T1, T2… */
export function BoardMap({ version, mode = "order" }: { version: SuporteVersion; mode?: "order" | "test" }) {
  const l = useL();
  const pcb = PCB[version];
  const k = 14;
  const m = 46;
  const W = pcb.width * k + 2 * m;
  const H = pcb.height * k + 2 * m + 24;
  const X = (x: number) => m + (x + pcb.width / 2) * k;
  const Y = (y: number) => m + (pcb.height / 2 - y) * k;
  const at = (name: string) => [X(pcb.pads[name]![0]), Y(pcb.pads[name]![1])] as const;
  const order = PARTS_ORDER[version];
  const onBoard: Drawing[] = ["resistor", "diode", "capacitor", "lm317", "battery", "ledPads", "switchWires", "jackWires", "potWires"];
  const cards = electricalCards(version);
  const labelOf = (ref: string) => cards.find((c) => c.ref === ref && onBoard.includes(c.drawing))?.label ?? "";
  const padsOf = (ref: string) => Object.entries(pcb.pads).filter(([name]) => name.startsWith(ref + "."));
  const fs = 13;
  const u1 = padsOf("U1").map(([, p]) => p);
  const u1x0 = X(Math.min(...u1.map((p) => p[0])));
  const u1x1 = X(Math.max(...u1.map((p) => p[0])));
  const u1y = Y(u1[0]![1]);
  const tests = mode === "test" ? testPoints(version) : [];
  const gnd = version === "v1" ? "BT1.NEG" : "J1.GND";
  return (
    <svg className={`board-map board-${version}`} viewBox={`0 0 ${W} ${H}`} role="img">
      <rect x={m} y={m} width={pcb.width * k} height={pcb.height * k} rx={6} fill="#1f7a4d" stroke="#0f3d26" />
      {[[-1, -1], [-1, 1], [1, -1], [1, 1]].map(([sx, sy], i) => (
        <circle key={i} cx={X(sx! * (pcb.width / 2 - 3.5))} cy={Y(sy! * (pcb.height / 2 - 3.5))} r={1.6 * k} fill="#0d1117" />
      ))}
      <path d={`M${m - 16} ${Y(7)} V${Y(-7)} M${m - 22} ${Y(-5)} L${m - 16} ${Y(-7)} L${m - 10} ${Y(-5)}`} stroke={INK} strokeWidth={2.4} fill="none" />
      <text x={m - 20} y={Y(0)} fontSize={fs} fontWeight={700} textAnchor="middle" transform={`rotate(-90 ${m - 20} ${Y(0)})`} fill={INK} dy={-8}>FRENTE / FRONT</text>

      {/* U1 seen from above: the black body over the pins, the metal tab behind it (+y), the text on the front side */}
      <rect x={u1x0 - 16} y={u1y - 3.2 * k} width={u1x1 - u1x0 + 32} height={1.4 * k} fill="#c9ced6" stroke="#fff" />
      <rect x={u1x0 - 16} y={u1y - 1.8 * k} width={u1x1 - u1x0 + 32} height={2.4 * k} fill="#1d2027" stroke="#fff" opacity={0.9} />
      <text x={u1x0 - 24} y={u1y - 0.4 * k} fontSize={fs - 2} textAnchor="end" fill="#ffd36b" fontWeight={700}>{l({ pt: "texto do U1 para a frente ▼", en: "U1 text to the front ▼" })}</text>
      <text x={(u1x0 + u1x1) / 2} y={u1y - 2.2 * k} fontSize={fs - 3} textAnchor="middle" fill={INK}>{l({ pt: "aleta", en: "tab" })}</text>

      {order.map((ref) => {
        const pads = padsOf(ref);
        if (!pads.length) return null;
        const xs = pads.map(([, p]) => X(p[0]));
        const ys = pads.map(([, p]) => Y(p[1]));
        const cx = (Math.min(...xs) + Math.max(...xs)) / 2;
        const top = ref === "U1" ? u1y - 3.6 * k : Math.min(...ys) - 24;
        const wired = WIRED.has(ref);
        return (
          <g key={ref}>
            {!wired && ref !== "U1" && <path d={`M${xs[0]} ${ys[0]} L${xs[1]} ${ys[1]}`} stroke="#fff" strokeWidth={ref === "C1" ? 12 : 10} strokeLinecap="round" opacity={0.85} />}
            {ref === "D2" && (() => {
              const [px, py] = at("D2.pin2");
              return (
                <>
                  <rect x={px - 22} y={py - 7} width={8} height={14} fill="#d5dae0" stroke={INK} />
                  <text x={px - 18} y={py + 22} fontSize={fs - 3} textAnchor="middle" fill="#ffd36b" fontWeight={700}>{l({ pt: "faixa", en: "band" })}</text>
                </>
              );
            })()}
            {pads.map(([name, p]) => (
              <g key={name}>
                <circle cx={X(p[0])} cy={Y(p[1])} r={p[2] >= 1 ? 9 : 7} fill={COPPER} stroke={wired ? "#ffd36b" : "none"} strokeWidth={wired ? 2.5 : 0} />
                <circle cx={X(p[0])} cy={Y(p[1])} r={(p[2] * k) / 2.4} fill="#0d1117" />
                {mode === "order" && <text x={X(p[0])} y={Y(p[1]) + 24} fontSize={fs - 2} textAnchor="middle" fill="#fff">{PAD_LABEL[name.split(".")[1]!] ?? name.split(".")[1]}</text>}
              </g>
            ))}
            {mode === "order" && (
              <>
                <rect x={cx - 17} y={top - 11} width={34} height={20} rx={10} fill={wired ? "#ffd36b" : "#ff8a1f"} stroke={INK} />
                <text x={cx} y={top + 4} fontSize={fs} fontWeight={700} textAnchor="middle" fill={INK}>{labelOf(ref)}</text>
                <text x={cx + 21} y={top + 4} fontSize={fs - 1} fontWeight={700} fill="#fff">{ref}</text>
              </>
            )}
          </g>
        );
      })}

      {mode === "test" && (
        <>
          {(() => {
            const [gx, gy] = at(gnd);
            return (
              <g>
                <rect x={gx - 30} y={gy + 12} width={60} height={20} rx={4} fill="#222" />
                <text x={gx} y={gy + 26} fontSize={fs - 2} textAnchor="middle" fill="#fff" fontWeight={700}>{l({ pt: "COM (preta)", en: "COM (black)" })}</text>
              </g>
            );
          })()}
          {tests.map((t, i) => {
            const [x, y] = at(t.red);
            const same = tests.slice(0, i).filter((q) => q.red === t.red).length;
            return (
              <g key={i}>
                <rect x={x - 17 + same * 36} y={y - 34} width={34} height={20} rx={10} fill={t.series ? "#2f6fdb" : "#d9362b"} stroke={INK} />
                <text x={x + same * 36} y={y - 19} fontSize={fs} fontWeight={700} textAnchor="middle" fill="#fff">T{i + 1}</text>
              </g>
            );
          })}
        </>
      )}

      <g transform={`translate(${m} ${H - 10})`}>
        {mode === "order" ? (
          <>
            <rect x={0} y={-14} width={26} height={16} rx={8} fill="#ff8a1f" stroke={INK} />
            <text x={34} y={0} fontSize={fs - 1} fill={INK}>{l({ pt: "peça soldada na placa", en: "part soldered on the board" })}</text>
            <rect x={300} y={-14} width={26} height={16} rx={8} fill="#ffd36b" stroke={INK} />
            <text x={334} y={0} fontSize={fs - 1} fill={INK}>{l({ pt: "fio vindo de fora da placa", en: "wire from off the board" })}</text>
          </>
        ) : (
          <>
            <rect x={0} y={-14} width={26} height={16} rx={8} fill="#d9362b" stroke={INK} />
            <text x={34} y={0} fontSize={fs - 1} fill={INK}>{l({ pt: "ponta vermelha (tensão)", en: "red probe (voltage)" })}</text>
            <rect x={300} y={-14} width={26} height={16} rx={8} fill="#2f6fdb" stroke={INK} />
            <text x={334} y={0} fontSize={fs - 1} fill={INK}>{l({ pt: "corrente: em série no fio do LED", en: "current: in series in the LED wire" })}</text>
          </>
        )}
      </g>
    </svg>
  );
}

/** Where to put the probes for each row of the test table, as text. */
export function TestPointText({ version, index }: { version: SuporteVersion; index: number }) {
  const l = useL();
  const t = testPoints(version)[index];
  if (!t) return null;
  const n = (s: string) => s.replace(".", " ").replace("ANODO", "A+");
  return (
    <>
      <strong>T{index + 1}</strong>{" "}
      {t.series
        ? l({ pt: "solte o fio laranja do pad D1 A+ e ligue o multímetro (mA) entre o fio e o pad", en: "free the orange wire from the pad D1 A+ and put the meter (mA) between the wire and the pad" })
        : `${l({ pt: "vermelha", en: "red" })} ${n(t.red)} · ${l({ pt: "preta", en: "black" })} ${n(t.black)}`}
    </>
  );
}

/** The chronological order of the electrical parts in one line of badges (section 4 points to the cards of section 5). */
export function OrderChain({ items }: { items: { label: string; name: L; stepN: number }[] }) {
  const l = useL();
  return (
    <ol className="order-chain">
      {items.map((c) => (
        <li key={c.label}>
          <span className="order-badge">{c.label}</span> {l(c.name).split(" · ")[0]} <span className="muted">({l({ pt: "passo", en: "step" })} {c.stepN})</span>
        </li>
      ))}
    </ol>
  );
}

/* ---------- sheets ---------- */

/** Section 5: the board map and the chronological order of every electrical part (E1, E2…). */
export function ElectricalOrderSheet({ version }: { version: SuporteVersion }) {
  const l = useL();
  const cards = electricalCards(version);
  return (
    <>
      <section className="sheet electrical-order">
        <h3>5. {l({ pt: "Parte elétrica: ordem e cuidados peça a peça", en: "Electrical part: order and care, part by part" })}</h3>
        <p className="small">
          <Rich text={l({
            pt: "As peças elétricas têm números próprios, **E1, E2…**, na ordem em que entram; os passos de montagem continuam 1, 2, 3… Peças com polaridade estão marcadas: **ao contrário, elas não funcionam ou se danificam**. Em cada passo, os cartões E são o roteiro: desenho, ordem, conferência e erro comum.",
            en: "The electrical parts have their own numbers, **E1, E2…**, in the order they go in; the assembly steps stay 1, 2, 3… Polarised parts are marked: **the wrong way round, they do not work or get damaged**. In each step, the E cards are the procedure: drawing, order, check and usual mistake.",
          })} />
        </p>
        <h4>{l({ pt: "Mapa da placa (lado dos componentes), com a ordem de soldagem", en: "Board map (component side), with the soldering order" })}</h4>
        <BoardMap version={version} />
      </section>
      <section className="sheet electrical-order-table">
        <h4>{l({ pt: "Ordem da parte elétrica", en: "Order of the electrical part" })}</h4>
        <table className="data order-table">
          <thead>
            <tr>
              <th>E</th>
              <th>{l({ pt: "Peça", en: "Part" })}</th>
              <th>{l({ pt: "Passo", en: "Step" })}</th>
              <th>{l({ pt: "O que fazer", en: "What to do" })}</th>
              <th>{l({ pt: "Erro comum", en: "Usual mistake" })}</th>
            </tr>
          </thead>
          <tbody>
            {cards.map((c) => (
              <tr key={c.order}>
                <td className="mono"><span className="order-badge">{c.label}</span></td>
                <td><strong>{l(c.name)}</strong></td>
                <td className="mono">{c.stepN ? `${l({ pt: "passo", en: "step" })} ${c.stepN}` : "—"}</td>
                <td><Rich text={l(c.summary)} /></td>
                <td className="small">{l(c.mistake)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>
      <SolderGuide />
    </>
  );
}

/** The free end of a wire of the cut list in the words of the cards (the cut list uses the pin names of the simulator). */
export function wireEndName(from: string): L {
  const map: Record<string, L> = {
    "SW1 1.l": { pt: "terminal 1 do SW1", en: "SW1 terminal 1" }, "SW1 2.l": { pt: "terminal 2 do SW1", en: "SW1 terminal 2" },
    "RV1 GND": { pt: "terminal 1 do RV1", en: "RV1 terminal 1" }, "RV1 SIG": { pt: "terminal 2 do RV1 (cursor)", en: "RV1 terminal 2 (wiper)" }, "RV1 VCC": { pt: "terminal 3 do RV1", en: "RV1 terminal 3" },
    "J1 +": { pt: "terminal + do J1", en: "J1 terminal +" }, "J1 -": { pt: "terminal − do J1", en: "J1 terminal −" },
    "D1 A": { pt: "perna longa do LED", en: "LED long leg" }, "D1 C": { pt: "perna curta do LED", en: "LED short leg" },
    "BT1 +": { pt: "clipe +", en: "clip +" }, "BT1 -": { pt: "clipe −", en: "clip −" },
  };
  return map[from] ?? { pt: from, en: from };
}

/** The part cards of one assembly step. */
export function StepCards({ version, stepTitle }: { version: SuporteVersion; stepTitle: string }) {
  const l = useL();
  const lang = useLang();
  const cards = electricalCards(version).filter((c) => stepTitle.startsWith(c.step));
  if (!cards.length) return null;
  const cut = wireCutList(version);
  const colour = (hex: string) => (lang === "en" || lang === "zh" ? WIRE_COLOR_NAME[hex]?.en : WIRE_COLOR_NAME[hex]?.pt) ?? hex;
  const end = (from: string) => l(wireEndName(from));
  return (
    <div className="part-cards">
      {cards.map((c) => {
        const rows = c.wires ? cut.filter((r) => r.from.startsWith(c.wires + " ")) : [];
        return (
          <div className="part-card" key={c.order}>
            <div className="part-card-head">
              <span className="order-badge">{c.label}</span>
              <strong>{l(c.name)}</strong>
              <span className="tick" aria-hidden>☐</span>
            </div>
            <PartDrawing kind={c.drawing} />
            <ol>
              {c.how.map((h, i) => <li key={i}><Rich text={l(h)} /></li>)}
            </ol>
            {rows.length > 0 && (
              <ul className="cut-rows">
                {rows.map((r) => (
                  <li key={r.id}>
                    <span className="swatch" style={{ background: r.colorHex }} /> <strong>{colour(r.colorHex)}</strong> {end(r.from)} → {l({ pt: "pad", en: "pad" })} {r.pad.replace("ANODO", "A+").replace("CATODO", "K−")}:{" "}
                    {l({ pt: "cortar", en: "cut" })} <strong>{r.cut} mm</strong>, {l({ pt: "descascar 6 mm nas pontas", en: "strip 6 mm at both ends" })}
                  </li>
                ))}
              </ul>
            )}
            <p className="check-note"><b>✔ </b>{l(c.check)}</p>
            <p className="warn-note"><b>✖ </b>{l(c.mistake)}</p>
          </div>
        );
      })}
    </div>
  );
}
