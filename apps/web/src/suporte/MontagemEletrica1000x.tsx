/**
 * The electrical assembly of the 1000x version, part by part and in the order of the bench, like the 400x one: a card per part
 * (drawing, numbered steps, cut length of its wires, check and usual mistake), a map of the box seen from above with every part
 * numbered E1, E2… and the real paths of the five wires, and the measuring points T1, T2… of the test.
 * Portuguese and English; the Chinese edition shows the English until it is translated.
 */
import { steps1000x, terminals1000x, wireCutList1000x, wires1000x, WIRE_COLOR_NAME, type Bilingual } from "@simiot/adapter-cad";
import { type ReactNode } from "react";
import { useLang } from "./lang.tsx";
import { Arrow, COPPER, INK, Note, OrderChain, PartDrawing, Rich, SolderGuide, useL, Wire, type L } from "./MontagemEletrica.tsx";

type Drawing1000 = "driver" | "driverOut" | "star" | "heatsink" | "switch" | "jack" | "diodeJack" | "wire" | "meter";

interface Card1000 {
  ref: string;
  name: L;
  /** Start of the Portuguese title of the manual step it belongs to. */
  step: string;
  drawing: Drawing1000;
  summary: L;
  how: L[];
  check: L;
  mistake: L;
  /** Wires of the cut list whose cut length the card shows. */
  wires?: string[];
  /** For the wire cards: where the wire starts and ends. */
  ends?: [L, L];
}

const YELLOW = "#e0c200";
const BLUE = "#2f6fdb";

const CARDS: Card1000[] = [
  {
    ref: "DR1", step: "Colar o driver", drawing: "driver",
    name: { pt: "DR1 · driver de corrente constante 350 mA", en: "DR1 · 350 mA constant-current driver" },
    summary: { pt: "**Entradas (IN) à esquerda, saídas (LED) à direita.** Nada é soldado na placa.", en: "**Inputs (IN) on the left, outputs (LED) on the right.** Nothing is soldered to the board." },
    how: [
      { pt: "Confira no módulo ou no anúncio: **saída de 350 mA** e entrada que aceita 12 V.", en: "Check on the module or the listing: **350 mA output** and an input that takes 12 V." },
      { pt: "Ache na serigrafia **IN+, IN−** (entrada) e **LED+, LED−** (saída).", en: "Find on the silkscreen **IN+, IN−** (input) and **LED+, LED−** (output)." },
      { pt: "Cola quente **só embaixo do corpo**, no centro da placa: os 4 pads ficam livres e para cima.", en: "Hot glue **only under the body**, at the centre of the board: the 4 pads stay free and facing up." },
      { pt: "Entradas para a esquerda, saídas para a direita, como no mapa.", en: "Inputs to the left, outputs to the right, as on the map." },
    ],
    check: { pt: "Os 4 pads limpos e legíveis, sem cola.", en: "The 4 pads clean and readable, without glue." },
    mistake: { pt: "Driver de 700 mA ou 1 A: o LED esquenta demais e o PLA amolece. Cola sobre os pads: a solda não pega.", en: "A 700 mA or 1 A driver: the LED runs too hot and the PLA softens. Glue on the pads: the solder does not take." },
  },
  {
    ref: "D1", step: "Soldar os fios no LED", drawing: "star", wires: ["F4", "F5"],
    name: { pt: "D1 · LED de 3 W: fios na estrela", en: "D1 · 3 W LED: wires on the star" },
    summary: { pt: "**Tem polaridade:** amarelo no +, azul no −. Na bancada, antes de montar.", en: "**Polarised:** yellow on +, blue on −. On the bench, before mounting." },
    how: [
      { pt: "Ache o **+** e o **−** gravados na estrela, ao lado de cada pad.", en: "Find the **+** and **−** printed on the star, next to each pad." },
      { pt: "Estanhe os pads primeiro, com o **ferro a cerca de 350 °C**: o alumínio puxa o calor. Até 5 s por pad.", en: "Tin the pads first, with the **iron at about 350 °C**: the aluminium draws the heat. Up to 5 s per pad." },
      { pt: "**Amarelo (F4) no +, azul (F5) no −.** Não encoste o ferro na lente.", en: "**Yellow (F4) on +, blue (F5) on −.** Do not touch the lens with the iron." },
      { pt: "Depois de esfriar, puxe de leve cada fio.", en: "Once cool, pull each wire gently." },
    ],
    check: { pt: "Duas soldas brilhantes; lente limpa.", en: "Two shiny joints; clean lens." },
    mistake: { pt: "Pads trocados: o LED não acende. Bola fosca: o alumínio roubou o calor; reaqueça por mais tempo.", en: "Pads swapped: the LED does not light. Dull ball: the aluminium stole the heat; reheat for longer." },
  },
  {
    ref: "HS1", step: "Soldar os fios no LED", drawing: "heatsink",
    name: { pt: "HS1 + TP1 · dissipador e pasta térmica", en: "HS1 + TP1 · heatsink and thermal paste" },
    summary: { pt: "Pasta **fina**; estrela presa por 2 pontos de cola na borda.", en: "**Thin** paste; star held by 2 dots of glue on the edge." },
    how: [
      { pt: "Dissipador colado no centro da tampa, **sem tampar os furos de ventilação**.", en: "Heatsink glued at the centre of the lid, **without blocking the air holes**." },
      { pt: "Pasta: **uma gota do tamanho de um grão de arroz**, espalhada em camada fina embaixo da estrela.", en: "Paste: **one drop the size of a grain of rice**, spread in a thin layer under the star." },
      { pt: "Estrela no centro, pads para a frente, presa com **2 pontos de cola quente na borda, nunca embaixo**.", en: "Star at the centre, pads to the front, held with **2 dots of hot glue on the edge, never underneath**." },
      { pt: "F4 e F5 pela **fenda do pé do tubo de luz**; fenda voltada para a coluna.", en: "F4 and F5 through the **foot slot of the light tube**; slot toward the column." },
    ],
    check: { pt: "A estrela não desliza e a pasta não escorre pela borda.", en: "The star does not slide and no paste oozes from the edge." },
    mistake: { pt: "Pasta grossa ou cola embaixo da estrela: o calor não passa e o LED perde brilho.", en: "Thick paste or glue under the star: the heat does not pass and the LED loses brightness." },
  },
  {
    ref: "SW1", step: "Instalar a chave", drawing: "switch",
    name: { pt: "SW1 · chave KCD1-101", en: "SW1 · KCD1-101 switch" },
    summary: { pt: "Entra na caixa sem fios.", en: "Goes into the box without wires." },
    how: [
      { pt: "Empurre **de fora para dentro** no recorte da parede da frente até as duas travas estalarem.", en: "Push it **from outside to inside** into the cut-out of the front wall until both tabs click." },
      { pt: "Os 2 terminais ficam dentro, **ainda sem fios**.", en: "The 2 terminals stay inside, **still without wires**." },
    ],
    check: { pt: "Puxada de leve, não sai.", en: "Pulled gently, it does not come out." },
    mistake: { pt: "Soldar os fios antes: os terminais com fio não passam pelo recorte.", en: "Soldering the wires first: terminals with wires do not pass through the cut-out." },
  },
  {
    ref: "J1", step: "Instalar a chave", drawing: "jack",
    name: { pt: "J1 · conector DC-022", en: "J1 · DC-022 jack" },
    summary: { pt: "**Descubra o terminal +** com o multímetro e marque.", en: "**Find the + terminal** with the multimeter and mark it." },
    how: [
      { pt: "Por dentro, no furo de 12 mm da parede direita (com a caixa de cabeça para baixo, **à sua esquerda**); porca por fora.", en: "From inside, through the 12 mm hole of the right wall (with the box upside down, **on your left**); nut outside." },
      { pt: "Continuidade: **o terminal que apita com o pino central é o +**; o que apita com a carcaça é o −. Um terceiro terminal fica livre.", en: "Continuity: **the terminal that beeps with the centre pin is +**; the one that beeps with the sleeve is −. A third terminal stays free." },
      { pt: "Marque o + com caneta.", en: "Mark the + with a pen." },
    ],
    check: { pt: "Terminal + marcado.", en: "Terminal + marked." },
    mistake: { pt: "Supor a posição do +: cada fabricante muda a ordem.", en: "Guessing where + is: each maker changes the order." },
  },
  {
    ref: "D2", step: "Instalar a chave", drawing: "diodeJack",
    name: { pt: "D2 · diodo 1N5819 no terminal + do J1", en: "D2 · 1N5819 diode on the + lug of J1" },
    summary: { pt: "**Tem polaridade:** lado sem faixa no + do J1; **faixa na ponta livre**.", en: "**Polarised:** the end without the band on the + of J1; **band at the free end**." },
    how: [
      { pt: "**Faixa prateada = cátodo.** O lado sem faixa (ânodo) vai no terminal + marcado.", en: "**Silver band = cathode.** The end without the band (anode) goes on the marked + lug." },
      { pt: "Passe **1 cm de termorretrátil** na perna do ânodo antes de soldar.", en: "Slip **1 cm of heat-shrink** over the anode leg before soldering." },
      { pt: "Solde, corra o termorretrátil sobre o terminal e deixe o corpo no ar, apontando para a coluna.", en: "Solder, slide the heat-shrink over the lug and leave the body in the air, pointing to the column." },
      { pt: "A ponta da faixa fica livre: recebe o F1 no passo 6.", en: "The banded end stays free: it takes F1 in step 6." },
    ],
    check: { pt: "Faixa na ponta livre; o D2 não encosta no terminal −.", en: "Band at the free end; D2 does not touch the − lug." },
    mistake: { pt: "Ao contrário: nada acende (o diodo bloqueia). No terminal −: curto na fonte.", en: "The wrong way round: nothing lights (the diode blocks). On the − lug: a short on the adapter." },
  },
  {
    ref: "DR1", step: "Soldar F4 e F5", drawing: "driverOut",
    name: { pt: "DR1 · saídas LED+ e LED−", en: "DR1 · outputs LED+ and LED−" },
    summary: { pt: "Amarelo (F4) no **LED+**, azul (F5) no **LED−**.", en: "Yellow (F4) on **LED+**, blue (F5) on **LED−**." },
    how: [
      { pt: "Os fios já estão no LED (passo 3); não corte de novo.", en: "The wires are already on the LED (step 3); do not cut them again." },
      { pt: "Passe 1 cm de termorretrátil em cada fio; estanhe o pad e a ponta do fio.", en: "Slip 1 cm of heat-shrink over each wire; tin the pad and the wire end." },
      { pt: "**Amarelo → LED+, azul → LED−**, até 3 s por pad: o módulo tem peças pequenas ao lado.", en: "**Yellow → LED+, blue → LED−**, up to 3 s per pad: the module has small parts next to them." },
    ],
    check: { pt: "Amarelo do + do LED ao LED+; azul do − ao LED−.", en: "Yellow from LED + to LED+; blue from − to LED−." },
    mistake: { pt: "LED+ e LED− trocados: o LED fica apagado. Fio na entrada (IN): o driver pode queimar.", en: "LED+ and LED− swapped: the LED stays dark. A wire on the input (IN): the driver can burn." },
  },
  {
    ref: "F1", step: "Soldar F4 e F5", drawing: "wire", wires: ["F1"],
    ends: [{ pt: "D2 (faixa)", en: "D2 (band)" }, { pt: "SW1 terminal 1", en: "SW1 terminal 1" }],
    name: { pt: "F1 · vermelho: D2 → chave", en: "F1 · red: D2 → switch" },
    summary: { pt: "Ponta da faixa do D2 → terminal 1 da SW1.", en: "Banded end of D2 → terminal 1 of SW1." },
    how: [
      { pt: "Termorretrátil no fio **antes** de soldar.", en: "Heat-shrink on the wire **before** soldering." },
      { pt: "**Ponta da faixa do D2 → terminal 1 da chave.**", en: "**Banded end of D2 → terminal 1 of the switch.**" },
      { pt: "Cubra com o termorretrátil a emenda do D2: ela fica no ar, perto do J1.", en: "Cover the D2 joint with the heat-shrink: it hangs in the air, close to J1." },
    ],
    check: { pt: "A emenda do D2 toda coberta.", en: "The D2 joint fully covered." },
    mistake: { pt: "Emenda do D2 sem isolação encostando no terminal − do J1: curto.", en: "A bare D2 joint touching the − lug of J1: a short." },
  },
  {
    ref: "F2", step: "Soldar F4 e F5", drawing: "wire", wires: ["F2"],
    ends: [{ pt: "SW1 terminal 2", en: "SW1 terminal 2" }, { pt: "DR1 IN+", en: "DR1 IN+" }],
    name: { pt: "F2 · laranja: chave → IN+", en: "F2 · orange: switch → IN+" },
    summary: { pt: "Terminal 2 da SW1 → **IN+** do driver.", en: "Terminal 2 of SW1 → **IN+** of the driver." },
    how: [
      { pt: "Termorretrátil no terminal da chave antes de soldar.", en: "Heat-shrink for the switch terminal before soldering." },
      { pt: "**Terminal 2 da chave → IN+ do driver** (entrada, lado esquerdo).", en: "**Terminal 2 of the switch → IN+ of the driver** (input, left side)." },
    ],
    check: { pt: "Chave ligada: apita entre F1 e F2; desligada, não.", en: "Switch on: beeps between F1 and F2; off, it does not." },
    mistake: { pt: "No IN− ou numa saída: o driver não liga ou queima.", en: "On IN− or on an output: the driver does not start or burns." },
  },
  {
    ref: "F3", step: "Soldar F4 e F5", drawing: "wire", wires: ["F3"],
    ends: [{ pt: "J1 terminal −", en: "J1 terminal −" }, { pt: "DR1 IN−", en: "DR1 IN−" }],
    name: { pt: "F3 · preto: J1 − → IN−", en: "F3 · black: J1 − → IN−" },
    summary: { pt: "Terminal − do J1 → **IN−** do driver.", en: "− lug of J1 → **IN−** of the driver." },
    how: [
      { pt: "Termorretrátil no terminal do J1 antes de soldar.", en: "Heat-shrink for the J1 lug before soldering." },
      { pt: "**Terminal − do J1 (carcaça) → IN− do driver.**", en: "**− lug of J1 (sleeve) → IN− of the driver.**" },
    ],
    check: { pt: "Apita entre o − do J1 e o IN−.", en: "Beeps between the − of J1 and IN−." },
    mistake: { pt: "No terminal + do J1: curto direto na fonte.", en: "On the + lug of J1: a direct short on the adapter." },
  },
  {
    ref: "⚡", step: "Teste elétrico", drawing: "meter",
    name: { pt: "Primeira vez ligado", en: "First power-up" },
    summary: { pt: "Medir T1 a T5 na ordem, com a tampa aberta.", en: "Measure T1 to T5 in order, with the lid open." },
    how: [
      { pt: "**Multímetro em tensão contínua (20 V) antes de ligar.**", en: "**Multimeter on DC voltage (20 V) before powering up.**" },
      { pt: "Meça **T1 a T4** na ordem da tabela da seção 6; os pontos estão no mapa junto da tabela.", en: "Measure **T1 to T4** in the order of the table of section 6; the points are on the map next to the table." },
      { pt: "**T5 (corrente): desligue, solte o F4 do LED+, multímetro na entrada de 10 A entre o fio e o pad, ligue.** Depois volte a ponta para tensão.", en: "**T5 (current): switch off, free F4 from LED+, meter on the 10 A input between the wire and the pad, switch on.** Then move the probe back to voltage." },
      { pt: "**Fora da faixa: desligue antes de mexer.** T6 (temperatura) fica para o passo 8, com a tampa fechada.", en: "**Out of range: switch off before touching anything.** T6 (temperature) waits for step 8, with the lid closed." },
    ],
    check: { pt: "Todas as leituras na faixa e o LED aceso.", en: "Every reading in range and the LED lit." },
    mistake: { pt: "Medir tensão com a ponta na entrada de 10 A: curto na fonte e fusível do multímetro queimado.", en: "Measuring voltage with the probe on the 10 A input: a short on the adapter and a blown meter fuse." },
  },
];

function stepLeads(): Record<string, L> {
  return {
    "Colar o driver": { pt: "Placa ilhada PCB1 e driver DR1 na bancada. **Nada é soldado na placa**: ela só serve de apoio. Siga o cartão E1.", en: "Perforated board PCB1 and driver DR1 on the bench. **Nothing is soldered to the board**: it is only a carrier. Follow card E1." },
    "Soldar os fios no LED": { pt: "**Primeiro os fios, depois a montagem:** com a estrela solta é fácil soldar; dentro do tubo, não. Siga E2 e E3. As outras pontas de F4 e F5 vão ao driver no passo 6.", en: "**Wires first, then mounting:** with the star loose it is easy to solder; inside the tube it is not. Follow E2 and E3. The other ends of F4 and F5 go to the driver in step 6." },
    "Instalar a chave": { pt: "Limpe os furos da caixa M1 com broca de 3 mm, tire os suportes e vire a caixa de cabeça para baixo. **De cabeça para baixo, a parede direita fica à sua esquerda.** Siga E4 a E6.", en: "Clean the holes of the box M1 with a 3 mm drill bit, remove the supports and turn the box upside down. **Upside down, the right wall is on your left.** Follow E4 to E6." },
    "Soldar F4 e F5": { pt: "Corte F1 a F3 na medida do cartão e **descasque 6 mm em cada ponta**. Deixe folga em F1 a F3 para a tampa abrir; **nenhum fio pode tocar o dissipador**. Veja o mapa de ligação da seção 5.", en: "Cut F1 to F3 to the length on the card and **strip 6 mm at each end**. Leave slack in F1 to F3 so the lid can open; **no wire may touch the heatsink**. See the wiring map of section 5." },
    "Teste elétrico": { pt: "Tampa aberta, fonte de 12 V no J1. Siga o cartão E11.", en: "Lid open, 12 V adapter in J1. Follow card E11." },
  };
}

export function electricalCards1000x(): (Card1000 & { order: number; label: string; stepN: number })[] {
  const steps = steps1000x();
  return CARDS.map((c, i) => ({ ...c, order: i + 1, label: `E${i + 1}`, stepN: steps.find((s) => s.title.pt.startsWith(c.step))?.n ?? 0 }));
}

/** The short text that replaces the step text when the step has part cards. */
export function stepLead1000x(title: string): Bilingual | null {
  const hit = Object.entries(stepLeads()).find(([k]) => title.startsWith(k));
  if (!hit || !CARDS.some((c) => title.startsWith(c.step))) return null;
  return { pt: hit[1].pt, zh: hit[1].en, en: hit[1].en };
}

/* ---------- drawings ---------- */

function Svg({ children }: { children: ReactNode }) {
  return <svg className="part-drawing" viewBox="0 0 200 110" role="img">{children}</svg>;
}

function DriverBody({ out = false }: { out?: boolean }) {
  const l = useL();
  return (
    <>
      <rect x={50} y={22} width={100} height={62} rx={3} fill="#1e3a6e" stroke={INK} />
      <rect x={86} y={40} width={28} height={22} fill="#0d1117" />
      <Note x={100} y={76} color="#fff">350 mA</Note>
      {[[62, 34, "IN+"], [62, 72, "IN−"], [138, 34, "LED+"], [138, 72, "LED−"]].map(([x, y, t]) => (
        <g key={t as string}>
          <circle cx={x as number} cy={y as number} r={5} fill={COPPER} />
          <Note x={(x as number) < 100 ? 22 : 178} y={(y as number) + 4} bold>{t as string}</Note>
        </g>
      ))}
      {out ? (
        <>
          <Wire d="M138 34 C160 20 180 16 196 16" color={YELLOW} />
          <Wire d="M138 72 C160 92 180 96 196 96" color={BLUE} />
          <Note x={100} y={14} bold>{l({ pt: "amarelo → LED+ · azul → LED−", en: "yellow → LED+ · blue → LED−" })}</Note>
        </>
      ) : (
        <Note x={100} y={104}>{l({ pt: "entradas à esquerda · saídas à direita", en: "inputs left · outputs right" })}</Note>
      )}
    </>
  );
}

function Drawing({ kind, ends, color }: { kind: Drawing1000; ends?: [L, L]; color?: string }) {
  const l = useL();
  switch (kind) {
    case "driver":
      return <Svg><DriverBody /></Svg>;
    case "driverOut":
      return <Svg><DriverBody out /></Svg>;
    case "star":
      return (
        <Svg>
          <circle cx={100} cy={52} r={40} fill="#d5dae0" stroke={INK} />
          <circle cx={100} cy={52} r={13} fill="#fff6c8" stroke={INK} />
          <rect x={64} y={68} width={14} height={10} fill={COPPER} />
          <rect x={122} y={68} width={14} height={10} fill={COPPER} />
          <Note x={71} y={64} bold color="#d9362b">+</Note>
          <Note x={129} y={64} bold color="#2f6fdb">−</Note>
          <Wire d="M71 78 C60 96 30 100 14 98" color={YELLOW} />
          <Wire d="M129 78 C140 96 170 100 186 98" color={BLUE} />
          <Note x={24} y={90} bold color="#8a7400">F4</Note>
          <Note x={176} y={90} bold color="#2f6fdb">F5</Note>
          <Note x={100} y={10}>{l({ pt: "estanhe antes · ~350 °C · lente limpa", en: "tin first · ~350 °C · keep the lens clean" })}</Note>
        </Svg>
      );
    case "heatsink":
      return (
        <Svg>
          {[0, 1, 2, 3, 4, 5, 6].map((i) => <rect key={i} x={44 + i * 17} y={64} width={8} height={30} fill="#9aa3ad" stroke={INK} strokeWidth={0.6} />)}
          <rect x={40} y={56} width={120} height={10} fill="#b8c0c9" stroke={INK} />
          <rect x={62} y={46} width={76} height={6} fill="#f0f0f0" stroke="#999" />
          <rect x={60} y={38} width={80} height={8} fill="#d5dae0" stroke={INK} />
          <circle cx={62} cy={44} r={3.4} fill="#f5d77a" stroke={INK} />
          <circle cx={138} cy={44} r={3.4} fill="#f5d77a" stroke={INK} />
          <Arrow x1={176} y1={30} x2={140} y2={48} />
          <Note x={176} y={24} color="#d9362b" bold>{l({ pt: "pasta fina", en: "thin paste" })}</Note>
          <Arrow x1={26} y1={22} x2={58} y2={40} color="#8a6d00" />
          <Note x={30} y={16} color="#8a6d00" bold>{l({ pt: "cola na borda", en: "glue on edge" })}</Note>
          <Note x={100} y={106}>{l({ pt: "estrela · pasta · dissipador", en: "star · paste · heatsink" })}</Note>
        </Svg>
      );
    case "switch":
      return <PartDrawing kind="switch" />;
    case "jack":
      return <PartDrawing kind="jack" />;
    case "diodeJack":
      return (
        <Svg>
          <rect x={10} y={30} width={44} height={50} rx={4} fill="#1d2027" />
          <Note x={32} y={58} color="#fff">J1</Note>
          <rect x={54} y={36} width={14} height={8} fill="#c9ced6" stroke={INK} />
          <rect x={54} y={66} width={14} height={8} fill="#c9ced6" stroke={INK} />
          <Note x={60} y={30} bold color="#d9362b">+</Note>
          <Note x={60} y={90} bold>−</Note>
          <path d="M68 40 H96 M140 40 H178" stroke="#8d949e" strokeWidth={2.4} />
          <rect x={64} y={34} width={22} height={12} rx={2} fill="#2b2f36" opacity={0.55} />
          <rect x={96} y={31} width={44} height={18} rx={4} fill="#1d2027" />
          <rect x={128} y={31} width={8} height={18} fill="#d5dae0" />
          <Note x={118} y={66} bold color="#d9362b">{l({ pt: "faixa na ponta livre", en: "band at the free end" })}</Note>
          <Note x={178} y={30} anchor="end">{l({ pt: "→ F1", en: "→ F1" })}</Note>
          <Note x={118} y={100}>{l({ pt: "termorretrátil sobre o terminal +", en: "heat-shrink over the + lug" })}</Note>
        </Svg>
      );
    case "wire":
      return (
        <Svg>
          <rect x={8} y={40} width={50} height={26} rx={4} fill="#eef1f5" stroke={INK} />
          <rect x={142} y={40} width={50} height={26} rx={4} fill="#eef1f5" stroke={INK} />
          <Wire d="M58 53 C80 20 120 86 142 53" color={color ?? INK} />
          <Note x={33} y={34} bold>{ends ? l(ends[0]) : ""}</Note>
          <Note x={167} y={34} bold>{ends ? l(ends[1]) : ""}</Note>
          <Note x={100} y={100}>{l({ pt: "termorretrátil antes de soldar", en: "heat-shrink before soldering" })}</Note>
        </Svg>
      );
    case "meter":
      return (
        <Svg>
          <rect x={64} y={8} width={72} height={94} rx={8} fill="#f2c230" stroke={INK} />
          <rect x={74} y={18} width={52} height={24} fill="#cfe3cf" stroke={INK} />
          <Note x={100} y={35} bold>12,0 V</Note>
          <circle cx={100} cy={68} r={14} fill="#333" />
          <Note x={100} y={72} color="#fff" bold>V⎓</Note>
          <Note x={164} y={70} anchor="start" color="#d9362b" bold>10 A</Note>
          <Note x={164} y={84} anchor="start" color="#d9362b">{l({ pt: "só T5", en: "T5 only" })}</Note>
        </Svg>
      );
  }
}

/* ---------- the wiring map ---------- */

/** Measuring points of the test, in the order of the 1000x test table. */
export function testPoints1000x(): { red: string; black?: string; series?: boolean; heat?: boolean }[] {
  return [
    { red: "J1:+", black: "J1:-" },
    { red: "D2:K", black: "J1:-" },
    { red: "DR1:IN+", black: "J1:-" },
    { red: "DR1:LED+", black: "DR1:LED-" },
    { red: "DR1:LED+", series: true },
    { red: "HS1", heat: true },
  ];
}

/** Where to put the probes for each row of the 1000x test table, as text. */
export function TestPointText1000x({ index }: { index: number }) {
  const l = useL();
  const t = testPoints1000x()[index];
  if (!t) return null;
  const n = (s: string) => s.replace(":", " ").replace("D2 K", l({ pt: "D2 (faixa)", en: "D2 (band)" })).replace(/-$/, "−");
  let text: string;
  if (t.series) text = l({ pt: "solte o F4 do pad LED+ e ligue o multímetro (10 A) entre o fio e o pad", en: "free F4 from the pad LED+ and put the meter (10 A) between the wire and the pad" });
  else if (t.heat) text = l({ pt: "tampa fechada (passo 8): termopar por um furo de ventilação, encostado no dissipador", en: "lid closed (step 8): thermocouple through an air hole, touching the heatsink" });
  else text = `${l({ pt: "vermelha", en: "red" })} ${n(t.red)} · ${l({ pt: "preta", en: "black" })} ${n(t.black!)}`;
  return (
    <>
      <strong>T{index + 1}</strong> {text}
    </>
  );
}

/** The box seen from above, closed and as if transparent: every electrical part, the real path of every wire, and the E numbers or the T points. */
export function WiringMap1000x({ mode = "order" }: { mode?: "order" | "test" }) {
  const l = useL();
  const k = 4.4;
  const m = 56;
  const box = { xMin: -45, xMax: 45, yMin: -45, yMax: 70, wall: 2.4 };
  const W = (box.xMax - box.xMin) * k + 2 * m + 60;
  const H = (box.yMax - box.yMin) * k + 2 * m + 26;
  const X = (x: number) => m + (x - box.xMin) * k;
  const Y = (y: number) => m + (box.yMax - y) * k;
  const T = terminals1000x();
  const at = (pin: string) => [X(T[pin]!.at[0]), Y(T[pin]!.at[1])] as const;
  const wires = wires1000x();
  const fs = 13;
  const badge = (x: number, y: number, text: string, fill: string, color = INK) => (
    <g key={`${text}-${x}-${y}`}>
      <rect x={x - 17} y={y - 11} width={34} height={20} rx={10} fill={fill} stroke={INK} />
      <text x={x} y={y + 4} fontSize={fs} fontWeight={700} textAnchor="middle" fill={color}>{text}</text>
    </g>
  );
  const lbl = (x: number, y: number, text: string, anchor: "start" | "middle" | "end" = "middle", color = INK) => (
    <text x={x} y={y} fontSize={fs - 2} textAnchor={anchor} fill={color} stroke="#fff" strokeWidth={3} paintOrder="stroke" fontWeight={600}>{text}</text>
  );
  const pad = (pin: string, r = 5) => {
    const [x, y] = at(pin);
    return <circle key={pin} cx={x} cy={y} r={r} fill={COPPER} stroke="#5a3d10" />;
  };
  // a point at a fraction of the length of a wire, for its label and badge
  const along = (id: string, f = 0.5) => {
    const p = wires.find((w) => w.spec.id === id)!.path.map((q) => [X(q[0]), Y(q[1])] as const);
    const seg = p.slice(1).map((q, i) => Math.hypot(q[0] - p[i]![0], q[1] - p[i]![1]));
    let left = seg.reduce((a, b) => a + b, 0) * f;
    for (let i = 0; i < seg.length; i++) {
      if (left <= seg[i]! || i === seg.length - 1) {
        const t = seg[i]! ? Math.min(left / seg[i]!, 1) : 0;
        return [p[i]![0] + (p[i + 1]![0] - p[i]![0]) * t, p[i]![1] + (p[i + 1]![1] - p[i]![1]) * t] as const;
      }
      left -= seg[i]!;
    }
    return p[0]!;
  };
  const WIRE_LABEL: Record<string, [number, number, number]> = { F1: [0.45, 10, 4], F2: [0.62, -26, 4], F3: [0.55, -4, -10], F4: [0.6, -24, 4], F5: [0.6, 10, 4] };
  const tests = mode === "test" ? testPoints1000x() : [];
  const cards = electricalCards1000x();
  const E = (ref: string, drawing?: Drawing1000) => cards.find((c) => c.ref === ref && (!drawing || c.drawing === drawing))?.label ?? "";
  const [d2a, d2ay] = at("D2:A");
  const [, d2ky] = at("D2:K");
  return (
    <svg className="board-map wiring-map-1000x" viewBox={`0 0 ${W} ${H}`} role="img">
      {/* box walls */}
      <rect x={X(box.xMin)} y={Y(box.yMax)} width={(box.xMax - box.xMin) * k} height={(box.yMax - box.yMin) * k} fill="#f6f7f9" stroke={INK} strokeWidth={2} />
      <rect x={X(box.xMin + box.wall)} y={Y(box.yMax - box.wall)} width={(box.xMax - box.xMin - 2 * box.wall) * k} height={(box.yMax - box.yMin - 2 * box.wall) * k} fill="none" stroke="#9aa3ad" strokeDasharray="5 4" />
      {lbl(X(0), Y(box.yMin) + 22, l({ pt: "FRENTE (chave SW1)", en: "FRONT (switch SW1)" }), "middle", INK)}
      {lbl(X(0), Y(box.yMax) - 10, l({ pt: "COLUNA (+y)", en: "COLUMN (+y)" }))}
      {lbl(X(box.xMax) + 8, Y(box.yMin) + 4, l({ pt: "parede direita", en: "right wall" }), "start", "#555")}

      {/* light tube, heatsink and LED star at the centre */}
      <circle cx={X(0)} cy={Y(0)} r={24.2 * k} fill="none" stroke="#3b4757" strokeWidth={5} />
      <rect x={X(-8)} y={Y(24.2) - 6} width={16 * k} height={12} fill="#f6f7f9" />
      <circle cx={X(0)} cy={Y(0)} r={15 * k} fill="#c3cad3" stroke={INK} />
      <circle cx={X(0)} cy={Y(0)} r={10 * k} fill="#e9edf2" stroke={INK} />
      <circle cx={X(0)} cy={Y(0)} r={3.4 * k} fill="#fff6c8" stroke={INK} />
      {pad("D1:+", 6)}{pad("D1:-", 6)}
      {(() => { const [x, y] = at("D1:+"); return <text x={x} y={y + 20} fontSize={fs} fontWeight={700} textAnchor="middle" fill="#d9362b">+</text>; })()}
      {(() => { const [x, y] = at("D1:-"); return <text x={x} y={y + 20} fontSize={fs} fontWeight={700} textAnchor="middle" fill="#2f6fdb">−</text>; })()}
      {lbl(X(15), Y(-29), l({ pt: "M5 tubo de luz · HS1 · D1", en: "M5 light tube · HS1 · D1" }), "middle", "#3b4757")}
      {lbl(X(15), Y(-29) + 14, l({ pt: "(fenda do pé em cima)", en: "(foot slot at the top)" }), "middle", "#3b4757")}

      {/* board and driver */}
      <rect x={X(-20)} y={Y(54.5)} width={40 * k} height={25 * k} fill="#1f7a4d" stroke="#0f3d26" />
      <rect x={X(-15)} y={Y(52)} width={30 * k} height={20 * k} rx={3} fill="#1e3a6e" stroke={INK} />
      {["DR1:IN+", "DR1:IN-", "DR1:LED+", "DR1:LED-"].map((p) => pad(p, 6))}
      {(() => { const [x, y] = at("DR1:IN+"); return lbl(x, y - 10, "IN+"); })()}
      {(() => { const [x, y] = at("DR1:IN-"); return lbl(x + 12, y - 8, "IN−", "start"); })()}
      {(() => { const [x, y] = at("DR1:LED+"); return lbl(x, y - 10, "LED+"); })()}
      {(() => { const [x, y] = at("DR1:LED-"); return lbl(x - 12, y - 8, "LED−", "end"); })()}
      {lbl(X(-20) - 6, Y(42) + 4, "PCB1 · DR1", "end", "#1f5f3d")}

      {/* switch on the front wall */}
      <rect x={X(-35.6)} y={Y(-25.5)} width={21.2 * k} height={17.1 * k} fill="#1d2027" />
      <rect x={X(-32)} y={Y(-31)} width={14 * k} height={9 * k} fill="#b81f24" />
      {pad("SW1:1")}{pad("SW1:2")}
      {(() => { const [x, y] = at("SW1:1"); return lbl(x, y - 9, "1"); })()}
      {(() => { const [x, y] = at("SW1:2"); return lbl(x, y - 9, "2"); })()}

      {/* jack on the right wall and the diode in the air */}
      <rect x={X(25.5)} y={Y(38)} width={17.1 * k} height={12 * k} fill="#1d2027" />
      <path d={`M${X(45)} ${Y(32)} H${X(45) + 40}`} stroke="#555" strokeWidth={6} />
      {lbl(X(45) + 44, Y(32) + 4, l({ pt: "fonte 12 V", en: "12 V adapter" }), "start", "#555")}
      {pad("J1:+")}{pad("J1:-")}
      {(() => { const [x, y] = at("J1:+"); return <text x={x - 9} y={y + 4} fontSize={fs} fontWeight={700} textAnchor="end" fill="#d9362b">+</text>; })()}
      {(() => { const [x, y] = at("J1:-"); return <text x={x - 9} y={y + 4} fontSize={fs} fontWeight={700} textAnchor="end" fill={INK}>−</text>; })()}
      <path d={`M${d2a} ${d2ay} V${d2ky}`} stroke="#8d949e" strokeWidth={2.4} />
      <rect x={d2a - 6} y={Y(44.3)} width={12} height={5.2 * k} rx={2} fill="#1d2027" />
      <rect x={d2a - 6} y={Y(44.3)} width={12} height={5} fill="#d5dae0" />
      {lbl(d2a + 10, Y(44.3) + 4, l({ pt: "D2 faixa", en: "D2 band" }), "start", "#9a1c1c")}

      {/* the five wires along their real paths, seen from above */}
      {wires.map((w) => {
        const d = w.path.map((p, i) => `${i ? "L" : "M"}${X(p[0]).toFixed(1)} ${Y(p[1]).toFixed(1)}`).join(" ");
        return (
          <g key={w.spec.id}>
            <path d={d} stroke={INK} strokeWidth={5.4} fill="none" strokeLinejoin="round" opacity={0.55} />
            <path d={d} stroke={w.spec.color} strokeWidth={3.4} fill="none" strokeLinejoin="round" />
          </g>
        );
      })}
      {wires.map((w) => {
        const [f, dx, dy] = WIRE_LABEL[w.spec.id] ?? [0.5, 8, -6];
        const [x, y] = along(w.spec.id, f);
        return <text key={w.spec.id} x={x + dx} y={y + dy} fontSize={fs - 1} fontWeight={700} fill={INK} stroke="#fff" strokeWidth={3} paintOrder="stroke">{w.spec.id}</text>;
      })}

      {mode === "order" && (
        <>
          {badge(X(-4), Y(42), E("DR1", "driver"), "#ff8a1f")}
          {badge(X(6), Y(42), E("DR1", "driverOut"), "#ffd36b")}
          {badge(X(-16), Y(7), E("D1"), "#ffd36b")}
          {badge(X(16), Y(7), E("HS1"), "#ff8a1f")}
          {badge(X(-25), Y(-36), E("SW1"), "#ff8a1f", INK)}
          {badge(X(34), Y(27), E("J1"), "#ff8a1f")}
          {badge(X(37), Y(52), E("D2"), "#ff8a1f")}
          {badge(at("SW1:1")[0] - 24, at("SW1:1")[1] - 22, E("F1"), "#ffd36b")}
          {badge(at("SW1:2")[0] + 24, at("SW1:2")[1] - 22, E("F2"), "#ffd36b")}
          {badge(at("J1:-")[0] - 26, at("J1:-")[1] + 22, E("F3"), "#ffd36b")}
        </>
      )}

      {mode === "test" && (
        <>
          {tests.map((t, i) => {
            const [x, y] = t.heat ? [X(10), Y(-13)] : at(t.red);
            // badge offset from its point, chosen so that no two badges cover each other
            const off: [number, number][] = [[24, -18], [34, 0], [24, -18], [24, -18], [-26, 18], [0, 0]];
            const [dx, dy] = off[i] ?? [24, -18];
            return badge(x + dx, y + dy, `T${i + 1}`, t.series ? "#2f6fdb" : t.heat ? "#ff8a1f" : "#d9362b", "#fff");
          })}
          {(() => {
            const [gx, gy] = at("J1:-");
            const [lx, ly] = at("DR1:LED-");
            return (
              <>
                <rect x={gx - 6} y={gy + 10} width={96} height={20} rx={4} fill="#222" />
                <text x={gx + 42} y={gy + 24} fontSize={fs - 2} textAnchor="middle" fill="#fff" fontWeight={700}>COM T1–T3</text>
                <rect x={lx - 30} y={ly + 10} width={60} height={20} rx={4} fill="#222" />
                <text x={lx} y={ly + 24} fontSize={fs - 2} textAnchor="middle" fill="#fff" fontWeight={700}>COM T4</text>
              </>
            );
          })()}
        </>
      )}

      <g transform={`translate(${m} ${H - 10})`}>
        {mode === "order" ? (
          <>
            <rect x={0} y={-14} width={26} height={16} rx={8} fill="#ff8a1f" stroke={INK} />
            <text x={34} y={0} fontSize={fs - 1} fill={INK}>{l({ pt: "peça montada", en: "part mounted" })}</text>
            <rect x={190} y={-14} width={26} height={16} rx={8} fill="#ffd36b" stroke={INK} />
            <text x={224} y={0} fontSize={fs - 1} fill={INK}>{l({ pt: "solda de fio", en: "wire joint" })}</text>
          </>
        ) : (
          <>
            <rect x={0} y={-14} width={26} height={16} rx={8} fill="#d9362b" stroke={INK} />
            <text x={34} y={0} fontSize={fs - 1} fill={INK}>{l({ pt: "ponta vermelha", en: "red probe" })}</text>
            <rect x={170} y={-14} width={26} height={16} rx={8} fill="#2f6fdb" stroke={INK} />
            <text x={204} y={0} fontSize={fs - 1} fill={INK}>{l({ pt: "corrente em série", en: "current in series" })}</text>
            <rect x={360} y={-14} width={26} height={16} rx={8} fill="#ff8a1f" stroke={INK} />
            <text x={394} y={0} fontSize={fs - 1} fill={INK}>{l({ pt: "temperatura", en: "temperature" })}</text>
          </>
        )}
      </g>
    </svg>
  );
}

/* ---------- sheets ---------- */

/** Start of section 5: the wiring map and the chronological order of every electrical part (E1, E2…). */
export function ElectricalOrderSheet1000x() {
  const l = useL();
  const cards = electricalCards1000x();
  return (
    <>
      <section className="sheet electrical-order">
        <h3>5. {l({ pt: "Montagem · parte elétrica peça a peça", en: "Assembly · electrical part, part by part" })}</h3>
        <p className="small">
          <Rich text={l({
            pt: "As peças elétricas têm números próprios, **E1, E2…**, na ordem em que entram; os passos de montagem continuam 1, 2, 3… Peças com polaridade estão marcadas: **ao contrário, elas não funcionam ou se danificam**. Em cada passo, os cartões E são o roteiro: desenho, ordem, medida do fio, conferência e erro comum.",
            en: "The electrical parts have their own numbers, **E1, E2…**, in the order they go in; the assembly steps stay 1, 2, 3… Polarised parts are marked: **the wrong way round, they do not work or get damaged**. In each step, the E cards are the procedure: drawing, order, wire length, check and usual mistake.",
          })} />
        </p>
        <h4>{l({ pt: "Mapa de ligação: caixa vista de cima, fechada e transparente, com os trajetos reais dos fios", en: "Wiring map: the box seen from above, closed and transparent, with the real paths of the wires" })}</h4>
        <WiringMap1000x />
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

/** Section 4: the order in one line. */
export function OrderChain1000x() {
  return <OrderChain items={electricalCards1000x()} />;
}

/** The part cards of one assembly step of the 1000x. */
export function StepCards1000x({ stepTitle }: { stepTitle: string }) {
  const l = useL();
  const lang = useLang();
  const cards = electricalCards1000x().filter((c) => stepTitle.startsWith(c.step));
  if (!cards.length) return null;
  const cut = wireCutList1000x();
  const colour = (hex: string) => (lang === "en" || lang === "zh" ? WIRE_COLOR_NAME[hex]?.en : WIRE_COLOR_NAME[hex]?.pt) ?? hex;
  const end = (pin: string) => pin.replace("D2 K", l({ pt: "D2 (faixa)", en: "D2 (band)" })).replace(/ -$/, " −").replace("D1 +", "LED +").replace("D1 -", "LED −");
  return (
    <div className="part-cards">
      {cards.map((c) => {
        const rows = c.wires ? cut.filter((r) => c.wires!.includes(r.id)) : [];
        const color = rows[0]?.colorHex;
        return (
          <div className="part-card" key={c.order}>
            <div className="part-card-head">
              <span className="order-badge">{c.label}</span>
              <strong>{l(c.name)}</strong>
              <span className="tick" aria-hidden>☐</span>
            </div>
            <Drawing kind={c.drawing} ends={c.ends} color={color} />
            <ol>
              {c.how.map((h, i) => <li key={i}><Rich text={l(h)} /></li>)}
            </ol>
            {rows.length > 0 && (
              <ul className="cut-rows">
                {rows.map((r) => (
                  <li key={r.id}>
                    <span className="swatch" style={{ background: r.colorHex }} /> <strong>{r.id} {colour(r.colorHex)}</strong> {end(r.from)} → {end(r.to)}:{" "}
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
