import { useEffect, useMemo, useState, type ReactNode } from "react";
import { api, type ProjectSummary } from "../api.ts";
import { useApp } from "../store.ts";
import "./home.css";

const BASE = import.meta.env.BASE_URL;
const IMG = `${BASE}suporte/manual/`;

type Example = { name: string; title: string; text: string };

const SUPORTE_SIMS: Example[] = [
  { name: "suporte-v1", title: "Circuito da v1", text: "Pilha de 9 V, interruptor, resistor e LED. Sem programação." },
  { name: "suporte-v2", title: "Circuito da v2", text: "Fonte de 12 V, LM317 e reostato de brilho. Sem programação." },
];

const ARDUINO: Example[] = [
  { name: "blink", title: "Blink", text: "Arduino, LED e resistor na protoboard" },
  { name: "button-led", title: "Botão + LED", text: "Entrada com pull-up interno" },
  { name: "pot-adc", title: "Potenciômetro", text: "Leitura analógica no monitor serial" },
  { name: "luz-rgb", title: "Luz + LED RGB", text: "Sensor de luz e potenciômetro deslizante" },
  { name: "contador-7seg", title: "Contador", text: "Display de 7 segmentos e barra de LEDs" },
  { name: "sensores-lcd", title: "DHT22 + LCD", text: "Temperatura e umidade no display 16x2" },
  { name: "ultrassom-servo", title: "Radar", text: "HC-SR04, servo e buzzer" },
];

const MANUALS = [
  { href: "#suporte/manual/v1", img: "v1-visao-geral.png", tag: "400x", title: "Versão 1", text: "Pilha de 9 V. A mais simples de montar.", pdf: BASE + "suporte/MANUAL-v1-pt.pdf" },
  { href: "#suporte/manual/v2", img: "v2-visao-geral.png", tag: "400x", title: "Versão 2", text: "Fonte de 12 V e dimmer de brilho.", pdf: BASE + "suporte/MANUAL-v2-pt.pdf" },
  { href: "#suporte/manual/v2-1000x", img: "v2-1000x-visao-geral.png", tag: "1000x", title: "1000x econômico", text: "LED de 3 W e driver, sobre a caixa da v2.", pdf: BASE + "suporte/MANUAL-v2-1000x-pt.pdf" },
];

const jump = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });

const icon = (d: string) => (
  <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d={d} />
  </svg>
);

const TOOLS: { href: string; title: string; text: string; icon: ReactNode }[] = [
  { href: "#suporte/3d/v1", title: "3D e peças", text: "Gire o modelo, veja cada peça e as medidas.", icon: icon("M12 2 3 7v10l9 5 9-5V7l-9-5Zm0 0v10m0 0 9-5m-9 5-9-5m9 5v10") },
  { href: "#suporte/eletronica/v1", title: "Eletrônica", text: "Esquema do circuito e teste com o multímetro.", icon: icon("M13 2 4 14h7l-1 8 9-12h-7l1-8Z") },
  { href: "#suporte/calibracao/v1", title: "Calibração", text: "Gabaritos para imprimir e conferir a escala.", icon: icon("M3 21h18M5 21V8l4-5 4 5v13M13 13h6v8M9 11v2M9 16v2") },
];

export function ProjectDialog({ onClose }: { onClose?: () => void }) {
  const open = useApp((s) => s.open);
  const notify = useApp((s) => s.notify);
  const [projects, setProjects] = useState<ProjectSummary[]>([]);
  const [fixtures, setFixtures] = useState<string[]>([]);
  const [toolchain, setToolchain] = useState<string>("");
  const [title, setTitle] = useState("Meu projeto");

  useEffect(() => {
    void api.listProjects().then(setProjects).catch(() => setProjects([]));
    void api.listFixtures().then(setFixtures).catch(() => setFixtures([]));
    void api
      .health()
      .then((h) => setToolchain(h.toolchain.available ? `arduino-cli ${h.toolchain.arduinoCli} • ${Object.entries(h.toolchain.cores).map(([k, v]) => `${k}@${v}`).join(", ")}` : "arduino-cli não instalado (rode npm run setup:arduino); apenas exemplos pré-compilados executam"))
      .catch(() => setToolchain("API indisponível"));
  }, []);

  useEffect(() => {
    if (!onClose) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  // each click on an example saves a new copy; show one line per title, the most recent
  const saved = useMemo(() => {
    const byTitle = new Map<string, { project: ProjectSummary; copies: number }>();
    for (const p of [...projects].sort((x, y) => y.updatedAt.localeCompare(x.updatedAt))) {
      const seen = byTitle.get(p.title);
      if (seen) seen.copies += 1;
      else byTitle.set(p.title, { project: p, copies: 1 });
    }
    return [...byTitle.values()];
  }, [projects]);

  const go = async (body: Parameters<typeof api.createProject>[0]) => {
    try {
      open(await api.createProject(body));
      onClose?.();
    } catch (error) {
      notify((error as Error).message, "error");
    }
  };

  const sims = SUPORTE_SIMS.filter((e) => fixtures.includes(e.name));
  const arduino = ARDUINO.filter((e) => fixtures.includes(e.name));

  return (
    <div className="home" role="dialog" aria-label="Projetos">
      <header className="home-nav">
        <span className="home-logo">
          <span className="home-logo-mark" aria-hidden="true" />
          Pregoscópio <small>Simulador IoT</small>
        </span>
        <nav>
          <button onClick={() => jump("home-manuais")}>Manuais</button>
          <button onClick={() => jump("home-simular")}>Simular</button>
          {arduino.length > 0 && <button onClick={() => jump("home-arduino")}>Arduino</button>}
          <button onClick={() => jump("home-projetos")}>Meus projetos</button>
        </nav>
        {onClose && (
          <button className="home-close" onClick={onClose} aria-label="Fechar">
            ✕
          </button>
        )}
      </header>

      <section className="home-hero">
        <div className="home-hero-text">
          <span className="home-eyebrow">Suporte do Pregoscópio</span>
          <h1>Monte o seu suporte, peça por peça.</h1>
          <p>Planta com todas as peças, lista de compras, montagem passo a passo com desenhos e PDF para o fabricante, em português, inglês e chinês.</p>
          <div className="home-cta">
            <a className="home-btn primary" href="#suporte/manual/v2" onClick={onClose}>
              Abrir o manual
            </a>
            <a className="home-btn" href="#suporte/3d/v2" onClick={onClose}>
              Ver em 3D
            </a>
          </div>
          <ul className="home-facts">
            <li><b>3</b> edições</li>
            <li><b>PT · EN · 中文</b></li>
            <li><b>PDF</b> para imprimir</li>
          </ul>
        </div>
        <a className="home-hero-art" href="#suporte/manual/v2" onClick={onClose} aria-hidden="true" tabIndex={-1}>
          <img src={IMG + "v2-visao-geral.png"} alt="" />
        </a>
      </section>

      <main className="home-main">
        <section id="home-manuais">
          <div className="home-head">
            <h2>Manuais de construção</h2>
            <p>Escolha a versão. Cada uma tem o passo a passo no site e o PDF.</p>
          </div>
          <div className="home-grid three">
            {MANUALS.map((m) => (
              <article key={m.href} className="home-card poster">
                <a href={m.href} onClick={onClose} className="poster-link">
                  <div className="poster-img">
                    <img src={IMG + m.img} alt={`Vista geral do suporte, ${m.title}`} loading="lazy" />
                    <span className={`poster-tag${m.tag === "1000x" ? " hot" : ""}`}>{m.tag}</span>
                  </div>
                  <h3>{m.title}</h3>
                  <p>{m.text}</p>
                </a>
                <div className="poster-foot">
                  <a href={m.href} onClick={onClose}>Passo a passo →</a>
                  <a href={m.pdf} download>PDF</a>
                </div>
              </article>
            ))}
          </div>

          <div className="home-grid three tools">
            {TOOLS.map((t) => (
              <a key={t.href} className="home-card tool" href={t.href} onClick={onClose}>
                <span className="tool-icon">{t.icon}</span>
                <span>
                  <b>{t.title}</b>
                  <small>{t.text}</small>
                </span>
              </a>
            ))}
          </div>
        </section>

        <section id="home-simular">
          <div className="home-head">
            <h2>Simular o circuito da luz</h2>
            <p>Abre o circuito no simulador: ligue o interruptor, gire o reostato e veja a corrente do LED.</p>
          </div>
          {sims.length === 0 && <p className="home-empty">Os circuitos aparecem quando o simulador estiver disponível.</p>}
          <div className="home-grid two">
            {sims.map((e) => (
              <button key={e.name} className="home-card sim" onClick={() => void go({ fixture: e.name })}>
                <span className="sim-play" aria-hidden="true">▶</span>
                <span>
                  <b>{e.title}</b>
                  <small>{e.text}</small>
                </span>
              </button>
            ))}
          </div>
        </section>

        {arduino.length > 0 && (
          <section id="home-arduino">
            <div className="home-head">
              <h2>Aprender Arduino</h2>
              <p>Do mais simples ao mais completo. Clique para abrir no simulador.</p>
            </div>
            <div className="home-row">
              {arduino.map((e) => (
                <button key={e.name} className="rank-card" onClick={() => void go({ fixture: e.name })}>
                  <span className="rank-num">{ARDUINO.indexOf(e) + 1}</span>
                  <span className="rank-body">
                    <b>{e.title}</b>
                    <small>{e.text}</small>
                  </span>
                </button>
              ))}
            </div>
          </section>
        )}

        <section id="home-projetos" className="home-grid two">
          <div className="home-card panel">
            <h3>Criar um projeto vazio</h3>
            <p className="home-note">Comece do zero, com a protoboard vazia.</p>
            <form
              className="home-form"
              onSubmit={(e) => {
                e.preventDefault();
                void go({ title });
              }}
            >
              <input value={title} onChange={(e) => setTitle(e.target.value)} aria-label="Título do novo projeto" />
              <button type="submit" className="home-btn primary">Criar</button>
            </form>
          </div>
          <div className="home-card panel">
            <h3>Meus projetos salvos <span className="home-count">{saved.length}</span></h3>
            <p className="home-note">Cada projeto salvo é uma cópia sua de um exemplo, para retomar de onde parou. Não é necessário para construir o suporte.</p>
            {saved.length === 0 && <p className="home-empty">Nenhum projeto salvo ainda.</p>}
            <div className="home-saved">
              {saved.map(({ project: p, copies }) => (
                <button
                  key={p.id}
                  className="saved-item"
                  onClick={async () => {
                    open(await api.getProject(p.id));
                    onClose?.();
                  }}
                >
                  <span>
                    {p.title}
                    {copies > 1 && <small> · {copies} cópias, mostrando a mais recente</small>}
                  </span>
                  <small>
                    rev. {p.revision} • {new Date(p.updatedAt).toLocaleString("pt-BR")}
                  </small>
                </button>
              ))}
            </div>
          </div>
        </section>
      </main>

      <footer className="home-footer">{toolchain}</footer>
    </div>
  );
}
