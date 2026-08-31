import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useMemo, useRef, useState } from "react";
import {
  ArrowRight,
  BadgeCheck,
  Clock,
  FileDown,
  ShieldCheck,
  ShoppingCart,
  Timer,
  Upload,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Progress } from "@/components/ui/progress";
import { SignaturePad } from "@/components/SignaturePad";
import { EMPRESA, QUESTOES, TEMPO_LIMITE_SEG, VAGAS, type Vaga } from "@/lib/quiz-data";
import { gerarPdf, type Candidato } from "@/lib/pdf-laudo";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Vagas em Supermercado | Prova Online com Laudo em PDF" },
      {
        name: "description",
        content:
          "Candidate-se às vagas de recepção, portaria, caixa e reposição. Faça a prova online cronometrada e receba o resultado em PDF com foto 3x4 e assinatura digital.",
      },
      { property: "og:title", content: "Vagas em Supermercado | Prova Online com Laudo em PDF" },
      {
        property: "og:description",
        content:
          "Processo seletivo digital para recepção, portaria e frente de loja com prova cronometrada e certificado em PDF.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

type Etapa = "inicio" | "cadastro" | "prova" | "resultado";

const fmt = (s: number) =>
  `${String(Math.floor(s / 60)).padStart(2, "0")}:${String(s % 60).padStart(2, "0")}`;

function Index() {
  const [etapa, setEtapa] = useState<Etapa>("inicio");
  const [vaga, setVaga] = useState<Vaga | null>(null);
  const [dados, setDados] = useState({
    nome: "",
    cpf: "",
    nascimento: "",
    email: "",
    telefone: "",
    cidade: "",
  });
  const [foto, setFoto] = useState<string | null>(null);
  const [assinatura, setAssinatura] = useState<string | null>(null);
  const [respostas, setRespostas] = useState<(number | null)[]>(() =>
    QUESTOES.map(() => null),
  );
  const [atual, setAtual] = useState(0);
  const [restante, setRestante] = useState(TEMPO_LIMITE_SEG);
  const [erro, setErro] = useState("");
  const provaRef = useRef<HTMLDivElement | null>(null);

  const acertos = useMemo(
    () => respostas.reduce<number>((t, r, i) => t + (r === QUESTOES[i]!.correta ? 1 : 0), 0),
    [respostas],
  );
  const decorrido = TEMPO_LIMITE_SEG - restante;
  const pct = Math.round((acertos / QUESTOES.length) * 100);
  const aprovado = pct >= 70;

  useEffect(() => {
    if (etapa !== "prova") return;
    const id = setInterval(() => {
      setRestante((s) => {
        if (s <= 1) {
          clearInterval(id);
          setEtapa("resultado");
          return 0;
        }
        return s - 1;
      });
    }, 1000);
    return () => clearInterval(id);
  }, [etapa]);

  const escolherVaga = (v: Vaga) => {
    setVaga(v);
    setEtapa("cadastro");
    setTimeout(() => provaRef.current?.scrollIntoView({ behavior: "smooth" }), 60);
  };

  const lerFoto = (file: File) => {
    const reader = new FileReader();
    reader.onload = () => setFoto(String(reader.result));
    reader.readAsDataURL(file);
  };

  const iniciarProva = () => {
    if (!dados.nome || !dados.cpf || !dados.email) {
      setErro("Preencha nome completo, CPF e e-mail para continuar.");
      return;
    }
    if (!foto) {
      setErro("Envie sua foto 3x4 — ela é obrigatória no laudo em PDF.");
      return;
    }
    if (!assinatura) {
      setErro("Assine no campo de assinatura digital para validar a prova.");
      return;
    }
    setErro("");
    setEtapa("prova");
    setTimeout(() => provaRef.current?.scrollIntoView({ behavior: "smooth" }), 60);
  };

  const baixarPdf = () => {
    if (!vaga) return;
    const candidato: Candidato = { ...dados, foto, assinatura };
    gerarPdf(candidato, vaga, {
      respostas,
      acertos,
      total: QUESTOES.length,
      segundos: decorrido,
    });
  };

  const reiniciar = () => {
    setRespostas(QUESTOES.map(() => null));
    setAtual(0);
    setRestante(TEMPO_LIMITE_SEG);
    setEtapa("inicio");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <main className="min-h-screen bg-background">
      {/* Hero */}
      <section className="bg-hero relative overflow-hidden px-6 py-16 text-primary-foreground md:py-24">
        <div className="mx-auto max-w-5xl">
          <span className="inline-flex items-center gap-2 rounded-full bg-primary-foreground/15 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider">
            <ShoppingCart className="size-3.5" /> Processo seletivo 2026
          </span>
          <h1 className="mt-6 max-w-3xl text-4xl leading-[1.05] font-extrabold md:text-6xl">
            Trabalhe conosco: recepção, portaria e frente de loja
          </h1>
          <p className="mt-5 max-w-2xl text-base opacity-90 md:text-lg">
            {EMPRESA.nome} está contratando. Escolha a vaga, faça a prova online cronometrada e
            baixe na hora o seu laudo em PDF com foto 3x4, acertos, tempo e assinatura digital.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button
              size="lg"
              variant="secondary"
              onClick={() => document.getElementById("vagas")?.scrollIntoView({ behavior: "smooth" })}
            >
              Ver vagas abertas <ArrowRight className="size-4" />
            </Button>
          </div>
          <div className="mt-10 grid gap-4 sm:grid-cols-3">
            {[
              { icon: Timer, t: "15 minutos", d: "Prova cronometrada" },
              { icon: BadgeCheck, t: "12 questões", d: "Situações reais de loja" },
              { icon: FileDown, t: "Laudo em PDF", d: "Com foto e assinatura" },
            ].map(({ icon: Icon, t, d }) => (
              <div key={t} className="rounded-2xl bg-primary-foreground/10 p-4 backdrop-blur">
                <Icon className="size-5" />
                <p className="mt-3 text-lg font-bold">{t}</p>
                <p className="text-sm opacity-80">{d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Vagas */}
      <section id="vagas" className="mx-auto max-w-5xl px-6 py-16">
        <h2 className="text-3xl font-bold">Vagas abertas</h2>
        <p className="mt-2 text-muted-foreground">
          Todas as posições exigem a mesma prova de conhecimentos e postura profissional.
        </p>
        <div className="mt-8 grid gap-4 md:grid-cols-2">
          {VAGAS.map((v) => (
            <article
              key={v.id}
              className={`rounded-2xl border bg-card p-6 transition-all hover:-translate-y-0.5 hover:shadow-soft ${
                vaga?.id === v.id ? "border-brand ring-2 ring-brand/30" : "border-border"
              }`}
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h3 className="text-xl font-bold">{v.titulo}</h3>
                  <p className="mt-1 text-xs font-semibold uppercase tracking-wide text-brand">
                    {v.setor}
                  </p>
                </div>
                <span className="rounded-full bg-accent px-3 py-1 text-xs font-semibold text-accent-foreground">
                  Efetivo
                </span>
              </div>
              <p className="mt-3 text-sm text-muted-foreground">{v.descricao}</p>
              <p className="mt-3 flex items-center gap-2 text-sm">
                <Clock className="size-4 text-brand" /> {v.turno}
              </p>
              <Button className="mt-5 w-full" onClick={() => escolherVaga(v)}>
                Candidatar-se e fazer a prova
              </Button>
            </article>
          ))}
        </div>
      </section>

      <div ref={provaRef} />

      {/* Cadastro */}
      {etapa === "cadastro" && vaga && (
        <section className="mx-auto max-w-3xl px-6 pb-16">
          <div className="rounded-3xl border border-border bg-card p-6 shadow-soft md:p-8">
            <h2 className="text-2xl font-bold">Seus dados · {vaga.titulo}</h2>
            <p className="mt-1 text-sm text-muted-foreground">
              As informações abaixo saem impressas no laudo em PDF.
            </p>

            <div className="mt-6 grid gap-4 md:grid-cols-2">
              {(
                [
                  ["nome", "Nome completo", "text"],
                  ["cpf", "CPF", "text"],
                  ["nascimento", "Data de nascimento", "date"],
                  ["email", "E-mail", "email"],
                  ["telefone", "Telefone / WhatsApp", "tel"],
                  ["cidade", "Cidade / UF", "text"],
                ] as const
              ).map(([campo, label, type]) => (
                <div key={campo} className={campo === "nome" ? "md:col-span-2" : ""}>
                  <Label htmlFor={campo}>{label}</Label>
                  <Input
                    id={campo}
                    type={type}
                    value={dados[campo]}
                    onChange={(e) => setDados((d) => ({ ...d, [campo]: e.target.value }))}
                    className="mt-1.5"
                  />
                </div>
              ))}
            </div>

            <div className="mt-8 grid gap-6 md:grid-cols-[150px_1fr]">
              <div>
                <Label>Foto 3x4</Label>
                <div className="mt-1.5 flex aspect-[3/4] w-full items-center justify-center overflow-hidden rounded-xl border border-dashed border-border bg-muted">
                  {foto ? (
                    <img src={foto} alt="Foto 3x4 do candidato" className="h-full w-full object-cover" />
                  ) : (
                    <Upload className="size-6 text-muted-foreground" />
                  )}
                </div>
                <Input
                  type="file"
                  accept="image/*"
                  className="mt-2 text-xs"
                  onChange={(e) => {
                    const f = e.target.files?.[0];
                    if (f) lerFoto(f);
                  }}
                />
              </div>
              <div>
                <Label>Assinatura digital</Label>
                <div className="mt-1.5">
                  <SignaturePad onChange={setAssinatura} />
                </div>
              </div>
            </div>

            {erro && <p className="mt-4 text-sm font-medium text-destructive">{erro}</p>}

            <Button size="lg" className="mt-6 w-full" onClick={iniciarProva}>
              Iniciar prova cronometrada <ArrowRight className="size-4" />
            </Button>
            <p className="mt-3 flex items-center justify-center gap-2 text-xs text-muted-foreground">
              <ShieldCheck className="size-3.5" /> Dados usados apenas neste processo seletivo (LGPD).
            </p>
          </div>
        </section>
      )}

      {/* Prova */}
      {etapa === "prova" && (
        <section className="mx-auto max-w-3xl px-6 pb-16">
          <div className="rounded-3xl border border-border bg-card p-6 shadow-soft md:p-8">
            <div className="flex items-center justify-between gap-4">
              <p className="text-sm font-semibold text-muted-foreground">
                Questão {atual + 1} de {QUESTOES.length}
              </p>
              <span
                className={`flex items-center gap-2 rounded-full px-3 py-1 text-sm font-bold ${
                  restante < 60 ? "bg-destructive/10 text-destructive" : "bg-brand-soft text-brand"
                }`}
              >
                <Timer className="size-4" /> {fmt(restante)}
              </span>
            </div>
            <Progress value={((atual + 1) / QUESTOES.length) * 100} className="mt-4" />

            <h2 className="mt-6 text-xl leading-snug font-bold">{QUESTOES[atual]!.pergunta}</h2>
            <div className="mt-5 space-y-3">
              {QUESTOES[atual]!.alternativas.map((alt, i) => {
                const marcada = respostas[atual] === i;
                return (
                  <button
                    key={alt}
                    type="button"
                    onClick={() =>
                      setRespostas((r) => r.map((v, idx) => (idx === atual ? i : v)))
                    }
                    className={`flex w-full items-start gap-3 rounded-xl border p-4 text-left text-sm transition-colors ${
                      marcada
                        ? "border-brand bg-brand-soft font-medium"
                        : "border-border bg-background hover:bg-muted"
                    }`}
                  >
                    <span className="mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-full border border-current text-xs font-bold">
                      {String.fromCharCode(65 + i)}
                    </span>
                    {alt}
                  </button>
                );
              })}
            </div>

            <div className="mt-8 flex gap-3">
              <Button
                variant="outline"
                disabled={atual === 0}
                onClick={() => setAtual((a) => a - 1)}
              >
                Voltar
              </Button>
              {atual < QUESTOES.length - 1 ? (
                <Button className="flex-1" onClick={() => setAtual((a) => a + 1)}>
                  Próxima
                </Button>
              ) : (
                <Button className="flex-1" onClick={() => setEtapa("resultado")}>
                  Finalizar prova
                </Button>
              )}
            </div>
          </div>
        </section>
      )}

      {/* Resultado */}
      {etapa === "resultado" && vaga && (
        <section className="mx-auto max-w-3xl px-6 pb-20">
          <div className="rounded-3xl border border-border bg-card p-6 shadow-soft md:p-8">
            <span
              className={`inline-flex rounded-full px-3 py-1 text-xs font-bold uppercase tracking-wide ${
                aprovado ? "bg-brand-soft text-brand" : "bg-destructive/10 text-destructive"
              }`}
            >
              {aprovado ? "Aprovado" : "Não aprovado"}
            </span>
            <h2 className="mt-4 text-3xl font-bold">
              {dados.nome || "Candidato"}, sua prova foi finalizada
            </h2>
            <p className="mt-1 text-muted-foreground">Vaga: {vaga.titulo} · {vaga.setor}</p>

            <div className="mt-6 grid gap-4 sm:grid-cols-3">
              {[
                ["Acertos", `${acertos}/${QUESTOES.length}`],
                ["Aproveitamento", `${pct}%`],
                ["Tempo total", fmt(decorrido)],
              ].map(([k, v]) => (
                <div key={k} className="rounded-2xl bg-muted p-4">
                  <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                    {k}
                  </p>
                  <p className="mt-1 text-2xl font-extrabold text-brand">{v}</p>
                </div>
              ))}
            </div>

            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <Button size="lg" className="flex-1" onClick={baixarPdf}>
                <FileDown className="size-4" /> Baixar resultado em PDF
              </Button>
              <Button size="lg" variant="outline" onClick={reiniciar}>
                Nova candidatura
              </Button>
            </div>
          </div>
        </section>
      )}

      <footer className="border-t border-border bg-card px-6 py-10">
        <div className="mx-auto max-w-5xl text-sm text-muted-foreground">
          <p className="font-semibold text-foreground">{EMPRESA.nome}</p>
          <p className="mt-1">CNPJ {EMPRESA.cnpj} · {EMPRESA.endereco}</p>
          <p className="mt-3 text-xs">
            Processo seletivo gratuito. Nunca solicitamos pagamento de candidatos.
          </p>
        </div>
      </footer>
    </main>
  );
}
