import { useMemo, useState, type ReactNode } from "react";
import { createFileRoute } from "@tanstack/react-router";
import {
  ArrowDown,
  ArrowLeft,
  ArrowUpRight,
  CalendarDays,
  Flag,
  FolderOpen,
  Gauge,
  MapPin,
  Search,
} from "lucide-react";

import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from "../components/ui/dialog";
import { detailsA } from "../data/details-a";

const commonsImage = (filename: string) =>
  `https://commons.wikimedia.org/wiki/Special:FilePath/${encodeURIComponent(filename)}?width=960`;
const commonsSource = (filename: string) =>
  `https://commons.wikimedia.org/wiki/File:${encodeURIComponent(filename).replaceAll("%20", "_")}`;

const circuits = [
  {
    id: "monza",
    name: "Monza",
    country: "Itália",
    era: "1922",
    image: "Autodromo Nazionale Monza, April 22, 2018 SkySat (cropped).jpg",
  },
  {
    id: "monaco",
    name: "Mônaco",
    country: "Mônaco",
    era: "1929",
    image: "Circuit de Monaco, April 1, 2018 SkySat (cropped).jpg",
  },
  {
    id: "spa-francorchamps",
    name: "Spa-Francorchamps",
    country: "Bélgica",
    era: "1921",
    image: "Circuit de Spa-Francorchamps, April 22, 2018 SkySat (cropped).jpg",
  },
  {
    id: "silverstone",
    name: "Silverstone",
    country: "Reino Unido",
    era: "1950",
    image: "Silverstone Circuit, July 2, 2018 SkySat (cropped).jpg",
  },
  {
    id: "nurburgring",
    name: "Nürburgring",
    country: "Alemanha",
    era: "1951",
    image: "Nürburgring.Circuit.jpg",
  },
  {
    id: "interlagos",
    name: "Interlagos",
    country: "Brasil",
    era: "1973",
    image: "Autódromo José Carlos Pace, July 3, 2018 SkySat (cropped).jpg",
  },
  {
    id: "suzuka",
    name: "Suzuka",
    country: "Japão",
    era: "1987",
    image: "Suzuka International Racing Course, July 10, 2018 SkySat (cropped).jpg",
  },
  {
    id: "imola",
    name: "Imola",
    country: "Itália",
    era: "1980",
    image: "Imola pista autodromo.jpg",
  },
  {
    id: "indianapolis",
    name: "Indianápolis",
    country: "Estados Unidos",
    era: "1950",
    image: "Indianapolis Motor Speedway Aerial August 2018.jpg",
  },
  {
    id: "hockenheim",
    name: "Hockenheimring",
    country: "Alemanha",
    era: "1970",
    image: "Hockenheimring, April 29, 2018 SkySat (cropped).jpg",
  },
  {
    id: "zandvoort",
    name: "Zandvoort",
    country: "Países Baixos",
    era: "1952",
    image: "Circuit Park Zandvoort aerial photo.jpg",
  },
  {
    id: "red-bull-ring",
    name: "Red Bull Ring",
    country: "Áustria",
    era: "1970",
    image: "Luftaufnahme (c)Red Bull Ring.jpg",
  },
  {
    id: "gilles-villeneuve",
    name: "Circuit Gilles-Villeneuve",
    country: "Canadá",
    era: "1978",
    image: "Circuit Gilles-Villeneuve, May 29, 2018 SkySat (cropped).jpg",
  },
  {
    id: "albert-park",
    name: "Albert Park",
    country: "Austrália",
    era: "1996",
    image: "Melbourne Grand Prix Circuit, March 22, 2018 SkySat (cropped).jpg",
  },
  {
    id: "hermanos-rodriguez",
    name: "Hermanos Rodríguez",
    country: "México",
    era: "1963",
    image: "Autódromo Hermanos Rodríguez, June 4, 2018 SkySat (cropped).jpg",
  },
  {
    id: "jacarepagua",
    name: "Jacarepaguá",
    country: "Brasil",
    era: "1978",
    image: "Jacarepaguá.svg",
  },
  {
    id: "brands-hatch",
    name: "Brands Hatch",
    country: "Reino Unido",
    era: "1964",
    image: "Brands Hatch Indy circuit from above - geograph.org.uk - 7773314.jpg",
  },
  {
    id: "watkins-glen",
    name: "Watkins Glen",
    country: "Estados Unidos",
    era: "1961",
    image: "Watkins Glen International Long Circuit 2024.svg",
  },
  {
    id: "kyalami",
    name: "Kyalami",
    country: "África do Sul",
    era: "1967",
    image: "Kyalami air.jpg",
  },
  {
    id: "paul-ricard",
    name: "Paul Ricard",
    country: "França",
    era: "1971",
    image: "Circuit Paul Ricard, April 22, 2018 SkySat (cropped).jpg",
  },
  {
    id: "reims",
    name: "Reims-Gueux",
    country: "França",
    era: "1950",
    image: "2019-01-24 - Circuit de Reims-Gueux.jpg",
  },
  {
    id: "barcelona-catalunya",
    name: "Barcelona-Catalunya",
    country: "Espanha",
    era: "1991",
    image: "Circuit de Barcelona-Catalunya, April 19, 2018 SkySat (cropped).jpg",
  },
  {
    id: "hungaroring",
    name: "Hungaroring",
    country: "Hungria",
    era: "1986",
    image: "Hungaroring, April 28, 2018 SkySat (cropped).jpg",
  },
].map((circuit) => ({
  ...circuit,
  imageUrl: commonsImage(circuit.image),
  imageSource: commonsSource(circuit.image),
  detail: detailsA[circuit.id]!,
}));

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Track History — Arquivo dos circuitos de F1" },
      {
        name: "description",
        content: "Histórias, curvas e momentos que fizeram os circuitos da Fórmula 1.",
      },
    ],
    links: [
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Saira+Condensed:wght@400;500;600;700;800&family=Titillium+Web:wght@400;500;600;700&display=swap",
      },
    ],
  }),
  component: Index,
});

function Index() {
  const [query, setQuery] = useState("");
  const [selectedId, setSelectedId] = useState("monza");
  const [folderOpen, setFolderOpen] = useState(false);
  const filteredCircuits = useMemo(() => {
    const normalizedQuery = query.trim().toLocaleLowerCase("pt-BR");
    return circuits.filter((circuit) =>
      `${circuit.name} ${circuit.country}`.toLocaleLowerCase("pt-BR").includes(normalizedQuery),
    );
  }, [query]);
  const selected = circuits.find((circuit) => circuit.id === selectedId) ?? circuits[0]!;

  return (
    <main className="min-h-screen overflow-hidden">
      <header className="border-b border-border/70">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-5 sm:px-8">
          <a href="#top" className="flex items-center gap-3" aria-label="Track History, início">
            <span className="flex h-9 w-9 items-center justify-center bg-primary text-primary-foreground">
              <Flag size={18} />
            </span>
            <span className="font-display text-xl font-bold uppercase tracking-[0.12em]">
              Track <span className="text-primary">History</span>
            </span>
          </a>
          <a
            href="#arquivo"
            className="eyebrow hidden items-center gap-2 text-muted-foreground transition-colors hover:text-foreground sm:flex"
          >
            Explorar arquivo <ArrowDown size={14} />
          </a>
          <span className="eyebrow text-muted-foreground sm:hidden">Arquivo F1</span>
        </div>
      </header>

      <section id="top" className="relative border-b border-border/70">
        <div className="pointer-events-none absolute inset-0 grid-lines opacity-50" />
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_75%_30%,color-mix(in_oklab,var(--primary)_13%,transparent),transparent_45%)]" />
        <div className="relative mx-auto grid max-w-7xl gap-10 px-5 py-16 sm:px-8 sm:py-24 lg:grid-cols-[1fr_300px] lg:items-end">
          <div className="rise max-w-3xl">
            <p className="eyebrow mb-5 flex items-center gap-3 text-primary">
              <span className="h-px w-8 bg-primary" /> Um arquivo de Fórmula 1
            </p>
            <h1 className="text-6xl font-bold leading-[0.88] sm:text-8xl">
              Pistas que
              <br />
              <span className="text-primary">fizeram história.</span>
            </h1>
            <p className="mt-7 max-w-xl text-base leading-7 text-muted-foreground sm:text-lg">
              Cada curva guarda uma lembrança. Explore os circuitos, suas origens e os momentos que
              ficaram para sempre no automobilismo.
            </p>
            <a
              href="#arquivo"
              className="mt-8 inline-flex items-center gap-3 border border-border px-5 py-3 text-sm font-semibold uppercase tracking-wider transition-colors hover:border-primary hover:text-primary"
            >
              Abrir arquivo <ArrowDown size={16} />
            </a>
          </div>
          <div className="grid grid-cols-2 gap-px border border-border bg-border lg:grid-cols-1">
            <Stat
              icon={<Flag size={16} />}
              value={String(circuits.length).padStart(2, "0")}
              label="circuitos no arquivo"
            />
            <Stat icon={<CalendarDays size={16} />} value="1950" label="início do campeonato" />
          </div>
        </div>
        <div className="kerb" />
      </section>

      <section id="arquivo" className="mx-auto max-w-7xl px-5 py-14 sm:px-8 sm:py-20">
        <div className="mb-8 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
          <div>
            <p className="eyebrow mb-3 text-primary">O arquivo</p>
            <h2 className="text-4xl font-bold sm:text-5xl">Escolha seu circuito</h2>
            <p className="mt-3 text-sm text-muted-foreground">23 pistas, décadas de velocidade.</p>
          </div>
          <label className="flex w-full items-center gap-3 border border-border bg-card px-4 py-3 transition-colors focus-within:border-primary sm:w-72">
            <Search size={17} className="shrink-0 text-muted-foreground" />
            <input
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Buscar pista ou país"
              className="w-full bg-transparent text-sm outline-none placeholder:text-muted-foreground"
            />
          </label>
        </div>

        <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_360px] lg:items-start">
          <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
            {filteredCircuits.map((circuit, index) => (
              <div
                key={circuit.id}
                className={`flex flex-col border transition-all rise ${selectedId === circuit.id ? "border-primary shadow-[var(--shadow-red)]" : "border-border hover:border-muted-foreground/60"}`}
                style={{ animationDelay: `${Math.min(index, 12) * 35}ms` }}
              >
                <button
                  onClick={() => {
                    setSelectedId(circuit.id);
                    setFolderOpen(true);
                  }}
                  aria-pressed={selectedId === circuit.id}
                  aria-label={`Ver detalhes de ${circuit.name}`}
                  className="group relative flex min-h-52 flex-1 flex-col justify-end overflow-hidden p-5 text-left"
                >
                  <img
                    src={circuit.imageUrl}
                    alt=""
                    loading="lazy"
                    decoding="async"
                    className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <span
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-background via-background/75 to-background/20"
                  />
                  <span className="absolute right-4 top-2 font-display text-7xl font-bold leading-none text-white/35 transition-colors group-hover:text-primary/70">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className="eyebrow relative text-foreground/75">
                    {circuit.country} · {circuit.era}
                  </span>
                  <span className="relative mt-3 block font-display text-2xl font-semibold uppercase leading-none">
                    {circuit.name}
                  </span>
                  <span className="relative mt-4 flex items-center justify-between text-xs text-foreground/70">
                    <span>
                      {circuit.detail.voltas
                        ? `${circuit.detail.voltas} voltas`
                        : "Circuito histórico"}
                    </span>
                    <ArrowUpRight
                      size={15}
                      className={`transition-colors ${selectedId === circuit.id ? "text-primary" : "group-hover:text-primary"}`}
                    />
                  </span>
                </button>
                <a
                  href={circuit.imageSource}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center justify-between border-t border-border bg-card px-3 py-2 text-[10px] uppercase tracking-wider text-muted-foreground hover:text-foreground"
                >
                  Fonte da imagem: Wikimedia Commons
                  <ArrowUpRight size={12} />
                </a>
              </div>
            ))}
            {filteredCircuits.length === 0 && (
              <p className="border border-dashed border-border p-8 text-sm text-muted-foreground sm:col-span-2 xl:col-span-3">
                Nenhum circuito encontrado. Tente buscar por outro nome ou país.
              </p>
            )}
          </div>

          <article className="border border-border bg-card lg:sticky lg:top-6">
            <div className="kerb" />
            <div className="p-6 sm:p-7">
              <p className="eyebrow text-primary">
                {selected.country} · Desde {selected.era}
              </p>
              <h3 className="mt-3 text-4xl font-bold leading-[0.9]">{selected.name}</h3>
              {selected.detail.resumo && (
                <p className="mt-5 text-sm leading-6 text-muted-foreground">
                  {selected.detail.resumo}
                </p>
              )}
              <div className="my-6 grid grid-cols-2 gap-3">
                <div className="border border-border p-3">
                  <Gauge size={16} className="text-primary" />
                  <p className="mt-3 font-display text-2xl font-bold">
                    {selected.detail.voltas ?? "—"}
                  </p>
                  <p className="eyebrow text-muted-foreground">Voltas</p>
                </div>
                <div className="border border-border p-3">
                  <MapPin size={16} className="text-primary" />
                  <p className="mt-3 font-display text-2xl font-bold">
                    {selected.detail.curvas?.length ?? "—"}
                  </p>
                  <p className="eyebrow text-muted-foreground">Curvas marcantes</p>
                </div>
              </div>
              {selected.detail.destino && (
                <p className="mb-5 border-l-2 border-primary pl-3 text-sm leading-5 text-muted-foreground">
                  {selected.detail.destino}
                </p>
              )}
              {selected.detail.curvas && selected.detail.curvas.length > 0 && (
                <div className="mb-6">
                  <p className="eyebrow mb-3 text-muted-foreground">Curvas marcantes</p>
                  <div className="flex flex-wrap gap-2">
                    {selected.detail.curvas.map((curva) => (
                      <span
                        key={curva}
                        className="border border-border px-2.5 py-1 text-xs text-muted-foreground"
                      >
                        {curva}
                      </span>
                    ))}
                  </div>
                </div>
              )}
              {selected.detail.historia && selected.detail.historia.length > 0 && (
                <div>
                  <p className="eyebrow mb-3 text-muted-foreground">Linha do tempo</p>
                  <div className="space-y-4">
                    {selected.detail.historia.map((item) => (
                      <div key={item.titulo} className="border-l border-border pl-4">
                        <h4 className="font-display text-base font-semibold">{item.titulo}</h4>
                        <p className="mt-1 text-xs leading-5 text-muted-foreground">{item.texto}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}
              {selected.detail.momentos && selected.detail.momentos.length > 0 && (
                <div className="mt-6 border-t border-border pt-5">
                  <p className="eyebrow mb-3 text-muted-foreground">Momentos inesquecíveis</p>
                  <div className="space-y-4">
                    {selected.detail.momentos.map((momento) => (
                      <div
                        key={`${momento.ano}-${momento.titulo}`}
                        className="border-l-2 border-primary/60 pl-4"
                      >
                        <p className="eyebrow text-primary">
                          {momento.ano} · {momento.tipo}
                        </p>
                        <p className="mt-1 font-display text-xl font-semibold">{momento.titulo}</p>
                        <p className="mt-1 text-xs leading-5 text-muted-foreground">
                          {momento.texto}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </article>
        </div>
      </section>

      <footer className="border-t border-border px-5 py-7 text-center sm:px-8">
        <p className="eyebrow text-muted-foreground">
          Track History <span className="mx-2 text-primary">•</span> Histórias escritas em
          velocidade
        </p>
      </footer>

      <CircuitFolder circuit={selected} open={folderOpen} onOpenChange={setFolderOpen} />
    </main>
  );
}

type Circuit = (typeof circuits)[number];

function CircuitFolder({
  circuit,
  open,
  onOpenChange,
}: {
  circuit: Circuit;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="left-0 top-0 h-[100dvh] max-h-[100dvh] w-screen max-w-none translate-x-0 translate-y-0 gap-0 overflow-hidden rounded-none border-0 bg-background p-0 sm:rounded-none">
        <DialogTitle className="sr-only">Pasta do circuito {circuit.name}</DialogTitle>
        <DialogDescription className="sr-only">
          Informações, história, curvas e momentos do circuito {circuit.name}.
        </DialogDescription>
        <div className="flex h-full min-h-0 flex-col">
          <header className="z-10 flex shrink-0 items-center justify-between border-b border-border bg-background px-4 py-3 sm:px-8">
            <div className="flex min-w-0 items-center gap-3">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center bg-primary text-primary-foreground">
                <FolderOpen size={19} />
              </span>
              <div className="min-w-0">
                <p className="eyebrow text-primary">Arquivo · Circuitos</p>
                <p className="truncate font-display text-lg font-semibold uppercase">
                  {circuit.name}
                </p>
              </div>
            </div>
            <DialogClose asChild>
              <button className="mr-10 inline-flex shrink-0 items-center gap-2 border border-border px-3 py-2 text-xs font-semibold uppercase tracking-wider transition-colors hover:border-primary hover:text-primary sm:px-4 sm:text-sm">
                <ArrowLeft size={15} />
                <span className="hidden sm:inline">Voltar ao arquivo</span>
                <span className="sm:hidden">Voltar</span>
              </button>
            </DialogClose>
          </header>

          <div className="min-h-0 flex-1 overflow-y-auto">
            <section className="relative flex min-h-[340px] items-end overflow-hidden sm:min-h-[440px]">
              <img
                src={circuit.imageUrl}
                alt=""
                className="absolute inset-0 h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background via-background/65 to-background/15" />
              <div className="relative mx-auto w-full max-w-7xl px-5 pb-14 pt-16 sm:px-8 sm:pb-20">
                <p className="eyebrow mb-4 text-primary">Pasta de circuito · {circuit.country}</p>
                <h1 className="max-w-5xl text-5xl font-bold leading-[0.88] sm:text-7xl lg:text-8xl">
                  {circuit.name}
                </h1>
                <p className="mt-5 max-w-3xl text-sm leading-6 text-foreground/80 sm:text-base">
                  {circuit.detail.resumo ??
                    `Um circuito histórico da Fórmula 1, localizado em ${circuit.country}.`}
                </p>
                <a
                  href={circuit.imageSource}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-5 inline-flex items-center gap-1 text-[10px] uppercase tracking-wider text-foreground/60 hover:text-foreground"
                >
                  Crédito da imagem: Wikimedia Commons <ArrowUpRight size={12} />
                </a>
              </div>
            </section>

            <div className="relative z-10 mx-auto -mt-5 max-w-7xl px-4 sm:px-8">
              <nav
                aria-label="Seções da pasta"
                className="flex flex-wrap gap-1 border border-border bg-card p-2"
              >
                {[
                  ["#pasta-resumo", "Resumo"],
                  ["#pasta-historia", "História"],
                  ["#pasta-curvas", "Curvas"],
                  ["#pasta-momentos", "Momentos"],
                ].map(([href, label]) => (
                  <a
                    key={href}
                    href={href}
                    className="px-4 py-3 text-xs font-semibold uppercase tracking-wider text-muted-foreground transition-colors hover:bg-accent hover:text-foreground sm:text-sm"
                  >
                    {label}
                  </a>
                ))}
              </nav>
            </div>

            <div className="mx-auto grid max-w-7xl gap-10 px-5 py-10 sm:px-8 sm:py-14 lg:grid-cols-[minmax(0,1fr)_300px]">
              <div className="space-y-14">
                <section id="pasta-resumo" className="scroll-mt-8">
                  <p className="eyebrow mb-3 text-primary">Visão geral</p>
                  <h2 className="text-3xl font-bold sm:text-4xl">A ficha da pista</h2>
                  <div className="mt-6 grid gap-3 sm:grid-cols-2">
                    <FolderFact icon={<Flag size={17} />} label="País" value={circuit.country} />
                    <FolderFact
                      icon={<CalendarDays size={17} />}
                      label="Estreia na F1"
                      value={circuit.era}
                    />
                    <FolderFact
                      icon={<Gauge size={17} />}
                      label="Voltas"
                      value={circuit.detail.voltas?.toString() ?? "Não disponível"}
                    />
                    <FolderFact
                      icon={<MapPin size={17} />}
                      label="Curvas marcantes"
                      value={circuit.detail.curvas?.length.toString() ?? "Não disponível"}
                    />
                  </div>
                  {circuit.detail.destino && (
                    <p className="mt-5 border-l-2 border-primary pl-4 text-sm leading-6 text-muted-foreground">
                      {circuit.detail.destino}
                    </p>
                  )}
                </section>

                <section id="pasta-historia" className="scroll-mt-8">
                  <p className="eyebrow mb-3 text-primary">Documento 01</p>
                  <h2 className="text-3xl font-bold sm:text-4xl">História</h2>
                  {circuit.detail.historia?.length ? (
                    <div className="mt-7 space-y-7 border-l border-border pl-5 sm:pl-7">
                      {circuit.detail.historia.map((item, index) => (
                        <article key={item.titulo} className="relative">
                          <span className="absolute -left-[25px] top-1 h-2 w-2 bg-primary sm:-left-[33px]" />
                          <p className="eyebrow text-muted-foreground">
                            Capítulo {String(index + 1).padStart(2, "0")}
                          </p>
                          <h3 className="mt-2 font-display text-2xl font-semibold">
                            {item.titulo}
                          </h3>
                          <p className="mt-2 max-w-3xl text-sm leading-7 text-muted-foreground">
                            {item.texto}
                          </p>
                        </article>
                      ))}
                    </div>
                  ) : (
                    <p className="mt-5 text-sm text-muted-foreground">
                      Ainda não há registros históricos para esta pista.
                    </p>
                  )}
                </section>

                <section id="pasta-curvas" className="scroll-mt-8">
                  <p className="eyebrow mb-3 text-primary">Documento 02</p>
                  <h2 className="text-3xl font-bold sm:text-4xl">Curvas marcantes</h2>
                  {circuit.detail.curvas?.length ? (
                    <ol className="mt-6 grid gap-2 sm:grid-cols-2">
                      {circuit.detail.curvas.map((curva, index) => (
                        <li
                          key={curva}
                          className="flex items-center gap-3 border border-border bg-card px-4 py-3"
                        >
                          <span className="font-display text-lg font-bold text-primary">
                            {String(index + 1).padStart(2, "0")}
                          </span>
                          <span className="text-sm">{curva}</span>
                        </li>
                      ))}
                    </ol>
                  ) : (
                    <p className="mt-5 text-sm text-muted-foreground">
                      Não há curvas registradas para esta pista.
                    </p>
                  )}
                </section>

                <section id="pasta-momentos" className="scroll-mt-8">
                  <p className="eyebrow mb-3 text-primary">Documento 03</p>
                  <h2 className="text-3xl font-bold sm:text-4xl">Momentos inesquecíveis</h2>
                  {circuit.detail.momentos?.length ? (
                    <div className="mt-6 grid gap-3 sm:grid-cols-2">
                      {circuit.detail.momentos.map((momento) => (
                        <article
                          key={`${momento.ano}-${momento.titulo}`}
                          className="border border-border bg-card p-5"
                        >
                          <p className="eyebrow text-primary">
                            {momento.ano} · {momento.tipo}
                          </p>
                          <h3 className="mt-3 font-display text-xl font-semibold">
                            {momento.titulo}
                          </h3>
                          <p className="mt-2 text-sm leading-6 text-muted-foreground">
                            {momento.texto}
                          </p>
                        </article>
                      ))}
                    </div>
                  ) : (
                    <p className="mt-5 text-sm text-muted-foreground">
                      Ainda não há momentos registrados para esta pista.
                    </p>
                  )}
                </section>
              </div>

              <aside className="h-fit border border-border bg-card p-5 lg:sticky lg:top-6">
                <p className="eyebrow text-primary">Índice da pasta</p>
                <h2 className="mt-2 font-display text-2xl font-bold uppercase">{circuit.name}</h2>
                <div className="my-5 kerb" />
                <dl className="space-y-4 text-sm">
                  <div className="flex justify-between gap-3">
                    <dt className="text-muted-foreground">País</dt>
                    <dd className="text-right">{circuit.country}</dd>
                  </div>
                  <div className="flex justify-between gap-3">
                    <dt className="text-muted-foreground">Ano de estreia</dt>
                    <dd>{circuit.era}</dd>
                  </div>
                  <div className="flex justify-between gap-3">
                    <dt className="text-muted-foreground">Voltas</dt>
                    <dd>{circuit.detail.voltas ?? "—"}</dd>
                  </div>
                  <div className="flex justify-between gap-3">
                    <dt className="text-muted-foreground">Curvas citadas</dt>
                    <dd>{circuit.detail.curvas?.length ?? "—"}</dd>
                  </div>
                </dl>
                <a
                  href={circuit.imageSource}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-6 inline-flex items-center gap-2 text-xs text-muted-foreground hover:text-foreground"
                >
                  Abrir fonte da imagem <ArrowUpRight size={13} />
                </a>
              </aside>
            </div>
            <footer className="border-t border-border px-5 py-7 text-center sm:px-8">
              <p className="eyebrow text-muted-foreground">Fim da pasta · {circuit.name}</p>
            </footer>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}

function FolderFact({ icon, label, value }: { icon: ReactNode; label: string; value: string }) {
  return (
    <div className="flex items-center gap-4 border border-border bg-card p-4">
      <span className="text-primary">{icon}</span>
      <div>
        <p className="eyebrow text-muted-foreground">{label}</p>
        <p className="mt-1 text-sm font-semibold">{value}</p>
      </div>
    </div>
  );
}

function Stat({ icon, value, label }: { icon: ReactNode; value: string; label: string }) {
  return (
    <div className="flex items-center gap-4 bg-background p-5">
      <span className="text-primary">{icon}</span>
      <div>
        <p className="font-display text-3xl font-bold leading-none">{value}</p>
        <p className="eyebrow mt-1 text-muted-foreground">{label}</p>
      </div>
    </div>
  );
}
