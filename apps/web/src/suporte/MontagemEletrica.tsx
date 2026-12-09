/**
 * The electrical assembly of the 400x versions, part by part and in the order of the bench: which part goes in when, how it goes in,
 * what to check and the usual mistake. With a drawing of every part and a map of the driver board numbered in soldering order.
 * Portuguese and English; the Chinese edition shows the English until it is translated.
 */
import { Fragment, type ReactNode } from "react";
import { manualSteps, PCB, type Bilingual, type SuporteVersion } from "@simiot/adapter-cad";
import { useLang } from "./lang.tsx";

interface L {
  pt: string;
  en: string;
}
type Drawing = "resistor" | "diode" | "capacitor" | "lm317" | "check" | "battery" | "led" | "ledPads" | "switch" | "jack" | "pot" | "switchWires" | "jackWires" | "potWires" | "meter";

export interface PartCard {
  /** Reference on the board or on the box. */
  ref: string;
  name: L;
  /** Start of the Portuguese title of the manual step it belongs to. */
  step: string;
  drawing: Drawing;
  /** One line for the order table. */
  summary: L;
  how: L[];
  check: L;
  mistake: L;
  versions: SuporteVersion[];
}

const both: SuporteVersion[] = ["v1", "v2"];

const CARDS: PartCard[] = [
  {
    ref: "R1", versions: both, step: "Soldar a placa", drawing: "resistor",
    name: { pt: "R1 · resistor de 68 Ω", en: "R1 · 68 Ω resistor" },
    summary: { pt: "Primeiro na placa: é o mais baixo. Sem polaridade.", en: "First on the board: it is the lowest part. No polarity." },
    how: [
      { pt: "Confira as faixas: **azul, cinza, preto, dourado, marrom** (68 Ω, 1 %) ou **azul, cinza, preto, dourado** (68 Ω, 5 %).", en: "Check the bands: **blue, grey, black, gold, brown** (68 Ω, 1 %) or **blue, grey, black, gold** (68 Ω, 5 %)." },
      { pt: "**Meça com o multímetro antes de soldar: de 64 a 72 Ω.**", en: "**Measure with the multimeter before soldering: 64 to 72 Ω.**" },
      { pt: "Dobre as pernas a 90° e encaixe nos furos de R1. **Não tem lado certo.**", en: "Bend the legs at 90° and push them into the holes of R1. **There is no right side.**" },
      { pt: "Encoste o corpo na placa, solde por baixo e corte a sobra das pernas.", en: "Rest the body on the board, solder from below and cut the leftover legs." },
    ],
    check: { pt: "Corpo encostado na placa e as duas soldas brilhantes, em cone.", en: "Body resting on the board and both joints shiny and cone-shaped." },
    mistake: { pt: "Usar 680 Ω (azul, cinza, marrom): o LED fica quase apagado. Usar 6,8 Ω (azul, cinza, dourado): o LED queima.", en: "Using 680 Ω (blue, grey, brown): the LED is almost dark. Using 6.8 Ω (blue, grey, gold): the LED burns out." },
  },
  {
    ref: "D2", versions: ["v2"], step: "Soldar a placa", drawing: "diode",
    name: { pt: "D2 · diodo 1N5819", en: "D2 · 1N5819 diode" },
    summary: { pt: "**Tem polaridade:** a faixa vai para o lado do pad pin2.", en: "**Polarised:** the band goes toward the pad pin2." },
    how: [
      { pt: "Ache a **faixa prateada: ela marca o cátodo**.", en: "Find the **silver band: it marks the cathode**." },
      { pt: "Encaixe com a **faixa voltada para o pad pin2**, o furo de D2 mais perto do centro da placa (veja o mapa).", en: "Insert it with the **band toward the pad pin2**, the hole of D2 closer to the centre of the board (see the map)." },
      { pt: "Solde por baixo e corte a sobra.", en: "Solder from below and cut the leftover legs." },
    ],
    check: { pt: "A faixa está do lado do pin2, como no desenho.", en: "The band is on the pin2 side, as in the drawing." },
    mistake: { pt: "Diodo ao contrário: com a fonte certa nada acende, porque ele bloqueia a corrente. Não queima nada, mas é preciso dessoldar e virar.", en: "Diode the wrong way round: with the right adapter nothing lights, because it blocks the current. Nothing burns, but it has to be desoldered and turned." },
  },
  {
    ref: "C1", versions: both, step: "Soldar a placa", drawing: "capacitor",
    name: { pt: "C1 · capacitor cerâmico 100 nF", en: "C1 · 100 nF ceramic capacitor" },
    summary: { pt: "Sem polaridade. Marcação 104.", en: "No polarity. Marked 104." },
    how: [
      { pt: "Leia **104** no corpo (100 nF).", en: "Read **104** on the body (100 nF)." },
      { pt: "Encaixe nos furos de C1. **Não tem lado certo.**", en: "Push it into the holes of C1. **There is no right side.**" },
      { pt: "Deixe o corpo a 1 ou 2 mm da placa, solde e corte a sobra.", en: "Leave the body 1 or 2 mm above the board, solder and cut the leftover legs." },
    ],
    check: { pt: "C1 de pé e sem encostar no U1.", en: "C1 standing up and not touching U1." },
    mistake: { pt: "Trocar por um capacitor eletrolítico: esse tem polaridade e não é o da lista.", en: "Replacing it with an electrolytic capacitor: that one is polarised and is not the one on the list." },
  },
  {
    ref: "U1", versions: both, step: "Soldar a placa", drawing: "lm317",
    name: { pt: "U1 · regulador LM317T", en: "U1 · LM317T regulator" },
    summary: { pt: "Último na placa. **Texto para a frente, aleta para trás.**", en: "Last on the board. **Text to the front, tab to the back.**" },
    how: [
      { pt: "Segure com o **texto virado para você**: os pinos são **ADJ, OUT, IN da esquerda para a direita**.", en: "Hold it with the **text toward you**: the pins are **ADJ, OUT, IN from left to right**." },
      { pt: "Encaixe com o **texto para o lado da seta FRENTE / FRONT** da placa e a **aleta metálica para trás**.", en: "Insert it with the **text toward the arrow FRENTE / FRONT** of the board and the **metal tab to the back**." },
      { pt: "**Solde só o pino do meio**, confira que o U1 está reto e depois solde os outros dois.", en: "**Solder only the middle pin**, check that U1 stands straight and then solder the other two." },
      { pt: "Não dobre os pinos rente ao corpo: eles quebram.", en: "Do not bend the pins close to the body: they break." },
    ],
    check: { pt: "O pino ADJ está no furo marcado ADJ.", en: "The pin ADJ is in the hole marked ADJ." },
    mistake: { pt: "U1 girado: IN e ADJ trocam de lugar, o circuito não regula e o LED não acende ou não tem controle.", en: "U1 turned round: IN and ADJ swap places, the circuit does not regulate and the LED does not light or has no control." },
  },
  {
    ref: "✓", versions: both, step: "Soldar a placa", drawing: "check",
    name: { pt: "Conferência antes de ligar", en: "Check before powering" },
    summary: { pt: "Continuidade: **sem curto** entre IN e GND e entre OUT e GND.", en: "Continuity: **no short** between IN and GND and between OUT and GND." },
    how: [
      { pt: "Multímetro em **continuidade (bip)**.", en: "Multimeter on **continuity (beep)**." },
      { pt: "Ponta entre o pino **IN do U1 e o GND**: **não pode apitar**.", en: "Probes between the pin **IN of U1 and GND**: **it must not beep**." },
      { pt: "Ponta entre o pino **OUT do U1 e o GND**: **não pode apitar**.", en: "Probes between the pin **OUT of U1 and GND**: **it must not beep**." },
      { pt: "Olhe cada solda: nenhuma gota pode ligar dois pads vizinhos.", en: "Look at every joint: no blob may join two neighbouring pads." },
    ],
    check: { pt: "Nenhum bip nas duas medições.", en: "No beep in either measurement." },
    mistake: { pt: "Ligar a alimentação com um curto: o U1 esquenta e a fonte ou a pilha descarrega.", en: "Powering up with a short: U1 heats up and the adapter or the battery is loaded." },
  },
  {
    ref: "BT1", versions: ["v1"], step: "Pilha de 9 V", drawing: "battery",
    name: { pt: "BT1 · clipe da pilha de 9 V", en: "BT1 · 9 V battery clip" },
    summary: { pt: "**Tem polaridade.** Solde com a pilha fora do clipe.", en: "**Polarised.** Solder with the battery off the clip." },
    how: [
      { pt: "Com a **pilha fora do clipe**, solde o **fio vermelho no pad BT1 POS** e o **fio preto no pad BT1 NEG**.", en: "With the **battery off the clip**, solder the **red wire to the pad BT1 POS** and the **black wire to the pad BT1 NEG**." },
      { pt: "Encaixe a pilha no berço da tampa.", en: "Seat the battery in the cradle of the lid." },
      { pt: "**Só depois** encaixe o clipe na pilha.", en: "**Only then** snap the clip onto the battery." },
    ],
    check: { pt: "Vermelho em POS, preto em NEG.", en: "Red on POS, black on NEG." },
    mistake: { pt: "Fios trocados nos pads: a v1 não tem diodo de proteção, e o LED e o U1 podem se danificar.", en: "Wires swapped on the pads: the v1 has no protection diode, and the LED and U1 can be damaged." },
  },
  {
    ref: "D1", versions: both, step: "Montar o LED", drawing: "led",
    name: { pt: "D1 · LED branco: fios e termorretrátil", en: "D1 · white LED: wires and heat-shrink" },
    summary: { pt: "**Tem polaridade:** perna longa = ânodo (+) = fio laranja.", en: "**Polarised:** long leg = anode (+) = orange wire." },
    how: [
      { pt: "A **perna longa é o ânodo (+)**. A borda reta da base fica do lado do cátodo (−).", en: "The **long leg is the anode (+)**. The flat edge of the rim is on the cathode (−) side." },
      { pt: "**Antes de soldar, passe um pedaço de termorretrátil em cada fio.**", en: "**Before soldering, slip a piece of heat-shrink over each wire.**" },
      { pt: "**Fio laranja na perna longa, fio preto na perna curta.** Sem laranja, use branco e anote.", en: "**Orange wire on the long leg, black wire on the short leg.** Without orange, use white and write it down." },
      { pt: "**No máximo 3 segundos por perna**, para não queimar o LED.", en: "**At most 3 seconds per leg**, so the LED does not burn out." },
      { pt: "Corra o termorretrátil sobre a emenda e encolha com ar quente.", en: "Slide the heat-shrink over the joint and shrink it with hot air." },
    ],
    check: { pt: "Nenhum cobre aparente nas duas emendas.", en: "No bare copper at either joint." },
    mistake: { pt: "Esquecer o termorretrátil antes de soldar: depois ele não passa pela emenda.", en: "Forgetting the heat-shrink before soldering: afterwards it does not pass over the joint." },
  },
  {
    ref: "D1", versions: both, step: "Ligar o LED", drawing: "ledPads",
    name: { pt: "D1 · fios do LED na placa", en: "D1 · LED wires on the board" },
    summary: { pt: "Laranja no D1 ANODO, preto no D1 CATODO.", en: "Orange on D1 ANODO, black on D1 CATODO." },
    how: [
      { pt: "**Fio laranja no pad D1 ANODO**, **fio preto no pad D1 CATODO**.", en: "**Orange wire on the pad D1 ANODO**, **black wire on the pad D1 CATODO**." },
      { pt: "Afaste os fios da aleta do U1.", en: "Keep the wires away from the tab of U1." },
    ],
    check: { pt: "Puxe de leve cada fio: nenhum solta.", en: "Pull each wire gently: none comes loose." },
    mistake: { pt: "Trocar os pads: o LED não acende, e o pino ADJ lê quase a mesma tensão do OUT.", en: "Swapping the pads: the LED does not light, and the pin ADJ reads almost the same voltage as OUT." },
  },
  {
    ref: "SW1", versions: both, step: "Instalar o interruptor", drawing: "switch",
    name: { pt: "SW1 · interruptor KCD1-101", en: "SW1 · KCD1-101 switch" },
    summary: { pt: "Entra na caixa sem fios. Os fios vêm na fase 4.", en: "Goes into the box without wires. The wires come in phase 4." },
    how: [
      { pt: "Empurre **de fora para dentro** até as duas travas estalarem.", en: "Push it **from outside to inside** until both tabs click." },
      { pt: "Os 2 terminais ficam dentro da caixa, **ainda sem fios**.", en: "The 2 terminals end up inside the box, **still without wires**." },
    ],
    check: { pt: "Puxado de leve, o interruptor não sai.", en: "Pulled gently, the switch does not come out." },
    mistake: { pt: "Soldar os fios antes: os terminais com fio não passam pelo recorte.", en: "Soldering the wires first: the terminals with wires do not pass through the cut-out." },
  },
  {
    ref: "J1", versions: ["v2"], step: "Instalar o conector", drawing: "jack",
    name: { pt: "J1 · conector DC-022", en: "J1 · DC-022 jack" },
    summary: { pt: "**Descubra o terminal +** com o multímetro antes de soldar.", en: "**Find the + terminal** with the multimeter before soldering." },
    how: [
      { pt: "Passe **por dentro**, com os terminais para dentro, e aperte a porca por fora.", en: "Pass it **from inside**, with the terminals inside, and tighten the nut outside." },
      { pt: "Multímetro em continuidade: **o terminal que apita com o pino central é o positivo (+)**. O que apita com a carcaça é o negativo (−).", en: "Multimeter on continuity: **the terminal that beeps with the centre pin is the positive (+)**. The one that beeps with the sleeve is the negative (−)." },
      { pt: "Se houver um terceiro terminal, ele fica livre.", en: "If there is a third terminal, it stays free." },
    ],
    check: { pt: "Terminal + marcado com caneta.", en: "Terminal + marked with a pen." },
    mistake: { pt: "Supor a posição do +: cada fabricante muda a ordem dos terminais.", en: "Guessing where + is: each maker changes the order of the terminals." },
  },
  {
    ref: "RV1", versions: ["v2"], step: "Instalar o reostato", drawing: "pot",
    name: { pt: "RV1 · potenciômetro de 220 Ω (24 mm)", en: "RV1 · 220 Ω potentiometer (24 mm)" },
    summary: { pt: "Terminais para baixo. Botão com parafuso.", en: "Terminals down. Knob with a screw." },
    how: [
      { pt: "Passe o eixo **por dentro**, com os **terminais virados para baixo**, e aperte a porca por fora.", en: "Pass the shaft **from inside**, with the **terminals facing down**, and tighten the nut outside." },
      { pt: "Encaixe o botão KN-138B e aperte o parafuso dele.", en: "Fit the knob KN-138B and tighten its screw." },
      { pt: "Gire todo o curso: o botão não pode raspar na parede nem no interruptor.", en: "Turn it through the full travel: the knob must not rub on the wall or on the switch." },
    ],
    check: { pt: "Terminais para baixo, numerados 1, 2, 3 da esquerda para a direita vistos pela frente.", en: "Terminals down, numbered 1, 2, 3 from left to right seen from the front." },
    mistake: { pt: "Montar girado: os fios ficam esticados e o sentido do brilho muda.", en: "Mounting it turned: the wires end up stretched and the brightness direction changes." },
  },
  {
    ref: "J1", versions: ["v2"], step: "Ligar os fios", drawing: "jackWires",
    name: { pt: "J1 · fios do conector", en: "J1 · wires of the jack" },
    summary: { pt: "**Vermelho do + ao J1 VIN**, preto do − ao J1 GND.", en: "**Red from + to J1 VIN**, black from − to J1 GND." },
    how: [
      { pt: "**Fio vermelho: terminal + (pino central) → pad J1 VIN.**", en: "**Red wire: terminal + (centre pin) → pad J1 VIN.**" },
      { pt: "**Fio preto: terminal − (carcaça) → pad J1 GND.**", en: "**Black wire: terminal − (sleeve) → pad J1 GND.**" },
      { pt: "Termorretrátil em cada terminal do conector.", en: "Heat-shrink on each terminal of the jack." },
    ],
    check: { pt: "Com a fonte no J1 e o interruptor desligado, o multímetro lê cerca de +12 V entre J1 VIN e J1 GND.", en: "With the adapter in J1 and the switch off, the multimeter reads about +12 V between J1 VIN and J1 GND." },
    mistake: { pt: "Inverter os fios: o diodo D2 protege, mas nada acende até corrigir.", en: "Swapping the wires: diode D2 protects the circuit, but nothing lights until it is fixed." },
  },
  {
    ref: "SW1", versions: both, step: "Ligar os fios", drawing: "switchWires",
    name: { pt: "SW1 · fios do interruptor", en: "SW1 · wires of the switch" },
    summary: { pt: "Vermelho no SW1 A, laranja no SW1 B. A ordem não importa.", en: "Red on SW1 A, orange on SW1 B. The order does not matter." },
    how: [
      { pt: "**Fio vermelho: terminal 1 → pad SW1 A.**", en: "**Red wire: terminal 1 → pad SW1 A.**" },
      { pt: "**Fio laranja (ou branco): terminal 2 → pad SW1 B.**", en: "**Orange (or white) wire: terminal 2 → pad SW1 B.**" },
      { pt: "Os dois terminais são iguais: trocar 1 e 2 não muda nada.", en: "The two terminals are alike: swapping 1 and 2 changes nothing." },
    ],
    check: { pt: "Com o interruptor ligado, o multímetro apita entre SW1 A e SW1 B. Desligado, não apita.", en: "With the switch on, the multimeter beeps between SW1 A and SW1 B. Off, it does not beep." },
    mistake: { pt: "Deixar os fios curtos: a tampa não abre sem puxar a solda.", en: "Leaving the wires short: the lid does not open without pulling on the joints." },
  },
  {
    ref: "RV1", versions: ["v2"], step: "Ligar os fios", drawing: "potWires",
    name: { pt: "RV1 · fios do potenciômetro", en: "RV1 · wires of the potentiometer" },
    summary: { pt: "Amarelo no 1, **verde no meio (cursor)**, azul no 3.", en: "Yellow on 1, **green on the middle (wiper)**, blue on 3." },
    how: [
      { pt: "Olhando o eixo de frente, terminais para baixo: **1 à esquerda, 2 no meio (cursor), 3 à direita**.", en: "Looking at the shaft from the front, terminals down: **1 on the left, 2 in the middle (wiper), 3 on the right**." },
      { pt: "**Amarelo: terminal 1 → pad RV1 pin1. Verde: terminal 2 → pin2. Azul: terminal 3 → pin3.**", en: "**Yellow: terminal 1 → pad RV1 pin1. Green: terminal 2 → pin2. Blue: terminal 3 → pin3.**" },
      { pt: "Se quiser o brilho subindo no sentido contrário, troque só os fios dos terminais 1 e 3.", en: "If you want the brightness to rise the other way, swap only the wires of terminals 1 and 3." },
    ],
    check: { pt: "Girando o botão, o brilho muda de forma contínua do mínimo ao máximo.", en: "Turning the knob, the brightness changes smoothly from minimum to maximum." },
    mistake: { pt: "Ligar o cursor (meio) num pad de ponta: o brilho quase não muda e volta ao máximo nas duas pontas do curso.", en: "Wiring the wiper (middle) to an end pad: the brightness hardly changes and returns to maximum at both ends of the travel." },
  },
  {
    ref: "⚡", versions: both, step: "Teste elétrico", drawing: "meter",
    name: { pt: "Primeira vez ligado", en: "First power-up" },
    summary: { pt: "Meça na ordem da tabela de teste, com a tampa aberta.", en: "Measure in the order of the test table, with the lid open." },
    how: [
      { pt: "Deixe o **multímetro já em tensão contínua** antes de ligar.", en: "Set the **multimeter to DC voltage** before powering up." },
      { pt: "Siga a tabela da seção 6 **na ordem**: a primeira leitura fora da faixa mostra onde está o erro.", en: "Follow the table of section 6 **in order**: the first reading out of range shows where the fault is." },
      { pt: "**Fora da faixa: desligue antes de mexer.**", en: "**Out of range: switch off before touching anything.**" },
      { pt: "Com o LED aceso alguns minutos, toque o U1: morno está certo; quente demais para segurar, não.", en: "With the LED on for a few minutes, touch U1: warm is right; too hot to hold is not." },
    ],
    check: { pt: "Todas as leituras dentro da faixa e o LED aceso.", en: "Every reading inside its range and the LED lit." },
    mistake: { pt: "Medir corrente com o multímetro na posição de tensão, ou o contrário: pode queimar o fusível do multímetro.", en: "Measuring current with the multimeter set to voltage, or the other way round: it can blow the fuse of the multimeter." },
  },
];

export function electricalCards(version: SuporteVersion): (PartCard & { order: number; stepN: number })[] {
  const steps = manualSteps(version);
  return CARDS.filter((c) => c.versions.includes(version)).map((c, i) => ({ ...c, order: i + 1, stepN: steps.find((s) => s.title.pt.startsWith(c.step))?.n ?? 0 }));
}

function useL() {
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

const INK = "#1f2733";
const COPPER = "#c98a2b";
function Legs({ x1, x2, y = 44, to = 70 }: { x1: number; x2: number; y?: number; to?: number }) {
  return <path d={`M${x1} ${y} V${to} M${x2} ${y} V${to}`} stroke="#8d949e" strokeWidth={2.4} fill="none" />;
}
function Pad({ x, y, label, square = false }: { x: number; y: number; label?: string; square?: boolean }) {
  return (
    <g>
      {square ? <rect x={x - 6} y={y - 6} width={12} height={12} fill={COPPER} /> : <circle cx={x} cy={y} r={6} fill={COPPER} />}
      <circle cx={x} cy={y} r={2.4} fill="#fff" />
      {label && <text x={x} y={y + 18} fontSize={9} textAnchor="middle" fill={INK}>{label}</text>}
    </g>
  );
}
function Note({ x, y, children, anchor = "middle", color = INK, bold = false }: { x: number; y: number; children: ReactNode; anchor?: "start" | "middle" | "end"; color?: string; bold?: boolean }) {
  return <text x={x} y={y} fontSize={10} textAnchor={anchor} fill={color} fontWeight={bold ? 700 : 400}>{children}</text>;
}
function Wire({ d, color }: { d: string; color: string }) {
  return <path d={d} stroke={color === "#222" ? "#222" : color} strokeWidth={3.2} fill="none" strokeLinecap="round" />;
}
function Arrow({ x1, y1, x2, y2, color = "#d9362b" }: { x1: number; y1: number; x2: number; y2: number; color?: string }) {
  const a = Math.atan2(y2 - y1, x2 - x1);
  const h = (s: number) => `${x2 - 7 * Math.cos(a + s)} ${y2 - 7 * Math.sin(a + s)}`;
  return <path d={`M${x1} ${y1} L${x2} ${y2} M${h(0.5)} L${x2} ${y2} L${h(-0.5)}`} stroke={color} strokeWidth={1.8} fill="none" />;
}

function PartDrawing({ kind }: { kind: Drawing }) {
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
        <Note x={45} y={96}>pin1</Note>
        <Note x={168} y={96} bold color="#d9362b">pin2</Note>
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
        <Note x={162} y={40} color="#d9362b" bold>{l({ pt: "texto para", en: "text to the" })}</Note>
        <Note x={162} y={52} color="#d9362b" bold>{l({ pt: "a FRENTE", en: "FRONT" })}</Note>
        <Note x={36} y={16} color="#555">{l({ pt: "aleta atrás", en: "tab at back" })}</Note>
      </>);
    case "check":
      return svg(<>
        <Pad x={60} y={50} label="IN" />
        <Pad x={140} y={50} label="GND" square />
        <path d="M60 50 C80 24 120 24 140 50" stroke="#d9362b" strokeWidth={2} strokeDasharray="5 4" fill="none" />
        <Note x={100} y={16} bold color="#d9362b">{l({ pt: "sem bip", en: "no beep" })}</Note>
        <Note x={100} y={100}>{l({ pt: "repita com OUT e GND", en: "repeat with OUT and GND" })}</Note>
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
        <Note x={150} y={56} color="#555">{l({ pt: "borda reta = −", en: "flat edge = −" })}</Note>
      </>);
    case "ledPads":
      return svg(<>
        <Pad x={70} y={50} label="D1 ANODO" />
        <Pad x={130} y={50} label="D1 CATODO" />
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
        {kind === "jackWires" ? (
          <>
            <Note x={100} y={12} bold>{l({ pt: "+ = terminal ligado ao pino central", en: "+ = terminal joined to the centre pin" })}</Note>
          <>
            <Wire d="M100 86 C100 104 40 100 26 86" color="#d92d20" />
            <Wire d="M78 86 C70 98 160 104 176 86" color="#222" />
            <Note x={24} y={80} bold color="#d92d20">J1 VIN</Note>
            <Note x={178} y={80} bold>J1 GND</Note>
          </>
          </>
        ) : (
          <Note x={100} y={12}>{l({ pt: "meça com o multímetro qual terminal é o +", en: "measure which terminal is + with the multimeter" })}</Note>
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
          <Note x={100} y={108}>{l({ pt: "visto pela frente, terminais para baixo", en: "seen from the front, terminals down" })}</Note>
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

/* ---------- the board map ---------- */

const PARTS_ORDER: Record<SuporteVersion, string[]> = {
  v1: ["R1", "C1", "U1", "BT1", "D1", "SW1"],
  v2: ["R1", "D2", "C1", "U1", "D1", "J1", "SW1", "RV1"],
};
const WIRED = new Set(["BT1", "D1", "SW1", "J1", "RV1"]);
/** Short pad names, so neighbouring pads 2.54 mm apart do not overlap. */
const PAD_LABEL: Record<string, string> = { ANODO: "A+", CATODO: "K−", pin1: "1", pin2: "2", pin3: "3" };

/** The driver board seen from the component side, with every pad, the outline of each part and its number in the soldering order. */
export function BoardMap({ version }: { version: SuporteVersion }) {
  const l = useL();
  const pcb = PCB[version];
  const k = 12;
  const m = 30;
  const W = pcb.width * k + 2 * m;
  const H = pcb.height * k + 2 * m + 16;
  const X = (x: number) => m + (x + pcb.width / 2) * k;
  const Y = (y: number) => m + (pcb.height / 2 - y) * k;
  const order = PARTS_ORDER[version];
  // the number on the map is the number of the card where the part (or its wire) is soldered to the board, as in the order table
  const onBoard: Drawing[] = ["resistor", "diode", "capacitor", "lm317", "battery", "ledPads", "switchWires", "jackWires", "potWires"];
  const cards = electricalCards(version);
  const numberOf = (ref: string) => cards.find((c) => c.ref === ref && onBoard.includes(c.drawing))?.order ?? 0;
  const padsOf = (ref: string) => Object.entries(pcb.pads).filter(([name]) => name.startsWith(ref + "."));
  return (
    <svg className="board-map" viewBox={`0 0 ${W} ${H}`} role="img">
      <rect x={m} y={m} width={pcb.width * k} height={pcb.height * k} rx={4} fill="#1f7a4d" stroke="#0f3d26" />
      {[[-1, -1], [-1, 1], [1, -1], [1, 1]].map(([sx, sy], i) => (
        <circle key={i} cx={X(sx! * (pcb.width / 2 - 3.5))} cy={Y(sy! * (pcb.height / 2 - 3.5))} r={1.6 * k} fill="#0d1117" />
      ))}
      <path d={`M${m - 12} ${Y(6)} V${Y(-6)} M${m - 16} ${Y(-4)} L${m - 12} ${Y(-6)} L${m - 8} ${Y(-4)}`} stroke={INK} strokeWidth={1.6} fill="none" />
      <text x={m - 14} y={Y(0)} fontSize={9} textAnchor="middle" transform={`rotate(-90 ${m - 14} ${Y(0)})`} fill={INK} dy={-6}>FRENTE / FRONT</text>
      {order.map((ref) => {
        const pads = padsOf(ref);
        if (!pads.length) return null;
        const xs = pads.map(([, p]) => X(p[0]));
        const ys = pads.map(([, p]) => Y(p[1]));
        const x0 = Math.min(...xs);
        const x1 = Math.max(...xs);
        const y0 = Math.min(...ys);
        const y1 = Math.max(...ys);
        const cx = (x0 + x1) / 2;
        const cy = (y0 + y1) / 2;
        const wired = WIRED.has(ref);
        return (
          <g key={ref}>
            {!wired && ref === "U1" && <rect x={x0 - 14} y={y0 - 12} width={x1 - x0 + 28} height={9} fill="#c9ced6" stroke="#fff" strokeWidth={1} />}
            {!wired && ref !== "U1" && <path d={`M${xs[0]} ${ys[0]} L${xs[1]} ${ys[1]}`} stroke="#fff" strokeWidth={ref === "C1" ? 10 : 8} strokeLinecap="round" opacity={0.85} />}
            {ref === "D2" && (() => {
              const p2 = pcb.pads["D2.pin2"]!;
              return <rect x={X(p2[0]) - 16} y={Y(p2[1]) - 5} width={6} height={10} fill="#d5dae0" stroke={INK} />;
            })()}
            {pads.map(([name, p]) => (
              <g key={name}>
                <circle cx={X(p[0])} cy={Y(p[1])} r={p[2] >= 1 ? 6.5 : 5} fill={COPPER} stroke={wired ? "#ffd36b" : "none"} strokeWidth={wired ? 2 : 0} />
                <circle cx={X(p[0])} cy={Y(p[1])} r={p[2] * k / 2.6} fill="#0d1117" />
                <text x={X(p[0])} y={Y(p[1]) + (ref === "U1" || p[1] <= 0 ? 17 : -10)} fontSize={8} textAnchor="middle" fill="#fff">{PAD_LABEL[name.split(".")[1]!] ?? name.split(".")[1]}</text>
              </g>
            ))}
            <circle cx={cx} cy={ref === "U1" ? y0 - 22 : cy - (wired ? 0 : 0) - 20} r={9} fill={wired ? "#ffd36b" : "#ff8a1f"} stroke={INK} />
            <text x={cx} y={(ref === "U1" ? y0 - 22 : cy - 20) + 3.5} fontSize={10} fontWeight={700} textAnchor="middle" fill={INK}>{numberOf(ref)}</text>
            <text x={cx + 13} y={(ref === "U1" ? y0 - 22 : cy - 20) + 3.5} fontSize={9} fontWeight={700} fill="#fff">{ref}</text>
          </g>
        );
      })}
      <g transform={`translate(${m} ${H - 8})`}>
        <circle cx={6} cy={-4} r={6} fill="#ff8a1f" stroke={INK} />
        <text x={16} y={0} fontSize={9} fill={INK}>{l({ pt: "peça soldada na placa", en: "part soldered on the board" })}</text>
        <circle cx={186} cy={-4} r={6} fill="#ffd36b" stroke={INK} />
        <text x={196} y={0} fontSize={9} fill={INK}>{l({ pt: "fio vindo de fora da placa", en: "wire from off the board" })}</text>
      </g>
    </svg>
  );
}

/* ---------- sheets ---------- */

/** Sheet "Parte elétrica: ordem e cuidados": the board map and the chronological order of every electrical part. */
export function ElectricalOrderSheet({ version }: { version: SuporteVersion }) {
  const l = useL();
  const cards = electricalCards(version);
  return (
    <section className="sheet electrical-order">
      <h3>5. {l({ pt: "Parte elétrica: ordem e cuidados peça a peça", en: "Electrical part: order and care, part by part" })}</h3>
      <p className="small">
        <Rich text={l({
          pt: "A parte elétrica entra **nesta ordem**. Peças com polaridade estão marcadas: **ao contrário, elas não funcionam ou se danificam**. Cada passo de montagem repete o cuidado de cada peça, com o desenho.",
          en: "The electrical part goes in **in this order**. Polarised parts are marked: **the wrong way round, they do not work or get damaged**. Each assembly step repeats the care for each part, with the drawing.",
        })} />
      </p>
      <h4>{l({ pt: "Mapa da placa (lado dos componentes), na ordem de soldagem", en: "Board map (component side), in soldering order" })}</h4>
      <BoardMap version={version} />
      <table className="data order-table">
        <thead>
          <tr>
            <th>#</th>
            <th>{l({ pt: "Peça", en: "Part" })}</th>
            <th>{l({ pt: "Passo", en: "Step" })}</th>
            <th>{l({ pt: "O que fazer", en: "What to do" })}</th>
            <th>{l({ pt: "Erro comum", en: "Usual mistake" })}</th>
          </tr>
        </thead>
        <tbody>
          {cards.map((c) => (
            <tr key={c.order}>
              <td className="mono"><span className="order-badge">{c.order}</span></td>
              <td><strong>{l(c.name)}</strong></td>
              <td className="mono">{c.stepN || "—"}</td>
              <td><Rich text={l(c.summary)} /></td>
              <td className="small">{l(c.mistake)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  );
}

/** The part cards of one assembly step. */
export function StepCards({ version, stepTitle }: { version: SuporteVersion; stepTitle: string }) {
  const l = useL();
  const cards = electricalCards(version).filter((c) => stepTitle.startsWith(c.step));
  if (!cards.length) return null;
  return (
    <div className="part-cards">
      {cards.map((c) => (
        <div className="part-card" key={c.order}>
          <div className="part-card-head">
            <span className="order-badge">{c.order}</span>
            <strong>{l(c.name)}</strong>
          </div>
          <PartDrawing kind={c.drawing} />
          <ol>
            {c.how.map((h, i) => <li key={i}><Rich text={l(h)} /></li>)}
          </ol>
          <p className="check-note"><b>✔ </b>{l(c.check)}</p>
          <p className="warn-note"><b>✖ </b>{l(c.mistake)}</p>
        </div>
      ))}
    </div>
  );
}
