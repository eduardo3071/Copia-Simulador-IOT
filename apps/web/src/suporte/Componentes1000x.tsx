import { COVER_GLASS, componentes1000x, derived1000x, layoutEconomica1000x, type Evidence1000 } from "@simiot/adapter-cad";
import { ASSETS } from "./Scene.tsx";

/** Printed parts of the 1000x and their files (scripts/build-suporte.ts): STL to print (already turned when there is a "-impressao" one) and STEP to edit. */
const FILES_1000X: { id: string; name: string; stl: string; step: string }[] = [
  { id: "M1", name: "Caixa com coluna", stl: "v2-1000x/suporte-base-coluna-impressao.stl", step: "v2-1000x/suporte-base-coluna.step" },
  { id: "M2", name: "Abraçadeira do tubo", stl: "v2-1000x/abracadeira-tubo-impressao.stl", step: "v2-1000x/abracadeira-tubo.step" },
  { id: "M3", name: "Tampa de fundo", stl: "v2-1000x/tampa-fundo.stl", step: "v2-1000x/tampa-fundo.step" },
  { id: "M4", name: "Difusor", stl: "comum/difusor.stl", step: "comum/difusor.step" },
  { id: "M5", name: "Tubo de luz", stl: "v2-1000x/tubo-de-luz.stl", step: "v2-1000x/tubo-de-luz.step" },
  { id: "AP1", name: "Roda de aberturas", stl: "v2-1000x/roda-de-aberturas-impressao.stl", step: "v2-1000x/roda-de-aberturas.step" },
];

const EVIDENCE: Record<Evidence1000, string> = { fonte: "de uma página", medido: "medido", calculado: "calculado", suposto: "suposto: medir" };
const fixed = (n: number, d = 1) => n.toFixed(d).replace(".", ",");

/** Dimensions of every component of the economical 1000x version, as the 3D draws them, and what is still a guess. */
export function Componentes1000x({ selected, onSelect, aperture, onAperture }: { selected: string | null; onSelect(id: string | null): void; aperture: number; onAperture(k: number): void }) {
  const layout = layoutEconomica1000x();
  const list = componentes1000x(layout);
  const d = derived1000x(layout);
  const pick = list.find((c) => c.id === selected);
  const guesses = list.filter((c) => c.evidence === "suposto");
  return (
    <section className="calc">
      <h4>Versão 1000x econômica: dimensões</h4>
      <p className="small muted">
        Pregoscópio + objetiva 100x/1,25 em óleo + ocular WF10X, com LED de 3 W sob uma roda de aberturas impressa e o difusor, sem condensador. Cada medida diz de onde veio; as marcadas "suposto" precisam ser medidas na peça comprada.
      </p>
      <div className="row">
        <span className="small muted">Abertura no eixo:</span>
        {layout.lightTube!.wheel.holes.map((h, k) => (
          <button key={k} className={aperture === k ? "active" : ""} onClick={() => onAperture(k)}>{h.diameter} mm</button>
        ))}
      </div>
      <dl>
        <dt>Altura do suporte</dt><dd>{fixed(d.totalHeight)} mm (a versão 400x tem 228,2 mm)</dd>
        <dt>Tubo, do ombro da objetiva à borda</dt><dd>{fixed(d.tubeLength, 0)} mm de 160 mm</dd>
        <dt>Distância de trabalho (até a lamínula)</dt><dd>{fixed(d.workingDistance, 2)} mm, mais {fixed(COVER_GLASS, 2)} mm da lamínula</dd>
        <dt>LED até a roda de aberturas</dt><dd>{fixed(d.emitterToWheel)} mm</dd>
        <dt>LED a 350 mA</dt><dd>{fixed(d.ledWatts)} W elétricos, {fixed(d.heatWatts[0])} a {fixed(d.heatWatts[1])} W de calor (estimativa); folga do dissipador no tubo: {fixed(d.heatsinkClearance)} mm</dd>
      </dl>
      <table className="plan">
        <thead><tr><th>ID</th><th>Peça</th><th>Dimensões (mm)</th><th>Origem</th></tr></thead>
        <tbody>
          {list.map((c) => (
            <tr key={c.id} className={selected === c.id ? "on" : ""} onClick={() => onSelect(selected === c.id ? null : c.id)} style={{ cursor: "pointer" }}>
              <td className="mono">{c.id}</td>
              <td>{c.name}{c.printed ? " (impressa)" : ""}</td>
              <td className="small">{c.dims}</td>
              <td className={c.evidence === "suposto" ? "error small" : "small"}>{EVIDENCE[c.evidence]}</td>
            </tr>
          ))}
        </tbody>
      </table>
      {pick && <p className="small"><b>{pick.id}:</b> {pick.note}</p>}
      <h4>Arquivos 3D das peças impressas</h4>
      <p className="small muted">STL para imprimir (já na posição de impressão) e STEP para editar no Fusion 360, Inventor, SolidWorks ou FreeCAD.</p>
      <table className="plan">
        <thead><tr><th>ID</th><th>Peça</th><th>Imprimir</th><th>Editar</th></tr></thead>
        <tbody>
          {FILES_1000X.map((f) => (
            <tr key={f.id} className={selected === f.id ? "on" : ""}>
              <td className="mono">{f.id}</td>
              <td>{f.name}</td>
              <td><a className="button" href={`${ASSETS}mecanica/${f.stl}`} title={f.stl.split("/").pop()} download>STL</a></td>
              <td><a className="button" href={`${ASSETS}mecanica/${f.step}`} title={f.step.split("/").pop()} download>STEP</a></td>
            </tr>
          ))}
        </tbody>
      </table>
      <p className="small muted">
        Faltam medir em {guesses.length} peças ({guesses.map((c) => c.id).join(", ")}). Os fios não estão desenhados, e o ocular ainda não aparece no 3D porque não sei como ele se liga ao pregoscópio. O LED de 3 W roda a 350 mA para esquentar menos a caixa de PLA; o dissipador fica dentro dela e a tampa tem 12 furos de ventilação.
      </p>
    </section>
  );
}
