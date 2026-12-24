"use client";

import Link from "next/link";
import {
  ArrowDown,
  ArrowRight,
  Check,
  Database,
  ExternalLink,
  FileSearch,
  LockKeyhole,
  ServerCog,
  ShieldCheck,
} from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import { ThemePaletteSelector, ThemeToggleButton } from "@/context/ThemeContext";
import { useInstitutionSettings } from "@/hooks/useInstitutionSettings";

const capabilities = [
  {
    number: "01",
    title: "Pesquisa com proveniência",
    description:
      "Consultas fundamentadas em documentos institucionais (pgvector) e pesquisa web configurável, sempre exibindo a origem de cada resposta.",
  },
  {
    number: "02",
    title: "Cálculo e gráficos em Python",
    description:
      "Execução isolada em container para processar dados, validar hipóteses e gerar gráficos auditáveis direto no fluxo da conversa.",
  },
  {
    number: "03",
    title: "Documentos e imagens",
    description:
      "Anexe PDFs, apresentações, texto estruturado, código ou capturas de tela para análise multimodal sob limites definidos pela instalação.",
  },
  {
    number: "04",
    title: "Memória pessoal opt-in",
    description:
      "Começa desativada por padrão. Quando habilitada, o usuário inspeciona, remove itens individuais ou apaga tudo no próprio perfil.",
  },
];

const architectureSteps = [
  {
    step: "01",
    icon: Database,
    title: "Acervo institucional",
    description:
      "PDFs, manuais e páginas web são ingeridos em fila durável e indexados como vetores no PostgreSQL (pgvector) da própria instalação.",
  },
  {
    step: "02",
    icon: ServerCog,
    title: "Inferência escolhida por você",
    description:
      "Conecte um serviço compatível com Ollama local ou privado. Nenhum dado precisa sair da rede da instituição.",
  },
  {
    step: "03",
    icon: FileSearch,
    title: "Resposta auditável",
    description:
      "Cada resposta lista fontes, consultas realizadas e logs de execução, permitindo conferência crítica por estudantes e equipes.",
  },
];

const principles = [
  {
    number: "01",
    title: "Soberania e autonomia",
    description:
      "Escolha onde o NÓDULO roda, quais documentos ele indexa, quais modelos usa e quem pode criar conta.",
  },
  {
    number: "02",
    title: "Dados não são produto",
    description:
      "Conversas e arquivos não são vendidos nem monetizados. Quando um provedor externo é configurado, aplicam-se também as políticas desse provedor.",
  },
  {
    number: "03",
    title: "Feito para uso real",
    description:
      "Projetado para universidades, escolas, equipes técnicas e uso individual com controle administrativo transparente.",
  },
];

export default function HomePage() {
  const { user, isAuthenticated, isLoading, homeForUser } = useAuth();
  const institution = useInstitutionSettings();
  const isAdmin = user?.role === "admin";
  const primaryHref = isAuthenticated ? (isAdmin ? "/chat" : homeForUser(user)) : "/register";
  const secondaryHref = isAuthenticated ? (isAdmin ? "/admin" : "/profile") : "/login";

  return (
    <main className="min-h-screen bg-canvas text-fg">
      <header className="sticky top-0 z-20 border-b border-border-subtle bg-surface/95 backdrop-blur-sm">
        <div className="mx-auto flex h-16 max-w-[1200px] items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
          <Link href="/" className="flex items-center gap-2.5" aria-label="NÓDULO, página inicial">
            <span
              className="grid size-8 place-items-center rounded-[var(--radius-sm)] border-[1.5px] border-accent font-display text-base font-semibold text-accent"
              aria-hidden="true"
            >
              N
            </span>
            <span className="text-sm font-semibold tracking-[0.14em] text-fg">NÓDULO</span>
            {institution?.show_institution && institution.institution_acronym && (
              <span className="hidden rounded-[var(--radius-sm)] bg-accent-soft px-2 py-0.5 text-xs font-medium text-accent-soft-fg md:inline-flex">
                {institution.institution_acronym}
              </span>
            )}
          </Link>

          <nav className="flex items-center gap-2" aria-label="Navegação principal">
            <a
              href="#recursos"
              className="hidden rounded-[var(--radius-sm)] px-2.5 py-1.5 text-sm text-fg-secondary transition-colors duration-150 hover:bg-subtle hover:text-fg md:inline-flex"
            >
              Recursos
            </a>
            <a
              href="#arquitetura"
              className="hidden rounded-[var(--radius-sm)] px-2.5 py-1.5 text-sm text-fg-secondary transition-colors duration-150 hover:bg-subtle hover:text-fg md:inline-flex"
            >
              Arquitetura
            </a>
            <ThemePaletteSelector compact />
            <ThemeToggleButton />
            {!isLoading && isAuthenticated ? (
              <Link
                href={isAdmin ? "/chat" : homeForUser(user)}
                className="inline-flex h-9 items-center gap-1.5 rounded-[var(--radius-sm)] bg-accent px-3.5 text-sm font-semibold text-accent-fg transition-colors duration-150 hover:bg-accent-hover"
              >
                <span className="hidden sm:inline">Abrir NÓDULO</span>
                <span className="sm:hidden">Abrir</span>
                <ArrowRight size={15} aria-hidden="true" />
              </Link>
            ) : (
              <Link
                href="/login"
                className="inline-flex h-9 items-center gap-1.5 rounded-[var(--radius-sm)] border border-border-strong bg-surface px-3.5 text-sm font-medium text-fg transition-colors duration-150 hover:bg-subtle"
              >
                Entrar
                <ArrowRight size={15} aria-hidden="true" />
              </Link>
            )}
          </nav>
        </div>
      </header>

      <section className="mx-auto grid max-w-[1200px] items-center gap-10 px-4 py-14 sm:px-6 sm:py-20 lg:grid-cols-12 lg:gap-12 lg:px-8 lg:py-24">
        <div className="lg:col-span-7">
          <p className="font-mono text-xs font-medium uppercase tracking-[0.08em] text-secondary">
            Plataforma aberta · Soberania institucional
          </p>
          <h1 className="mt-4 font-display text-[clamp(2.25rem,4.8vw,3.85rem)] font-semibold leading-[1.08] text-fg">
            A inteligência artificial pode ser sua.{" "}
            <span className="italic text-accent">Seus dados também.</span>
          </h1>
          <p className="mt-5 max-w-[60ch] text-base leading-7 text-fg-secondary sm:text-lg sm:leading-8">
            Uma alternativa aberta às grandes plataformas para pesquisar, escrever e analisar
            informações com proveniência verificável — mantendo hospedagem, modelos e regras de
            acesso sob controle da sua equipe.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Link
              href={primaryHref}
              className="inline-flex min-h-11 items-center justify-center gap-2 rounded-[var(--radius-sm)] bg-accent px-5 text-sm font-semibold text-accent-fg transition-colors duration-150 hover:bg-accent-hover"
            >
              {isAuthenticated ? "Abrir a plataforma" : "Começar a usar"}
              <ArrowRight size={16} aria-hidden="true" />
            </Link>
            <a
              href="#recursos"
              className="inline-flex min-h-11 items-center justify-center gap-2 rounded-[var(--radius-sm)] border border-border-strong bg-surface px-5 text-sm font-medium text-fg transition-colors duration-150 hover:bg-subtle"
            >
              Explorar recursos
              <ArrowDown size={15} aria-hidden="true" />
            </a>
            {!isLoading && isAuthenticated && (
              <Link
                href={secondaryHref}
                className="inline-flex min-h-11 items-center justify-center gap-2 rounded-[var(--radius-sm)] px-3 text-sm font-medium text-fg-secondary transition-colors duration-150 hover:bg-subtle hover:text-fg"
              >
                {isAdmin ? "Painel admin" : "Minha conta"}
                <ExternalLink size={14} aria-hidden="true" />
              </Link>
            )}
          </div>

          <div className="mt-9 flex flex-wrap gap-x-6 gap-y-2.5 border-t border-border-subtle pt-5 text-xs text-fg-muted">
            {[
              "Inferência local ou privada",
              "Citações RAG verificáveis",
              "Sandbox Python isolado",
              "Sem monetização de conversas",
            ].map((item) => (
              <span key={item} className="inline-flex items-center gap-1.5">
                <Check size={14} className="text-success" aria-hidden="true" />
                {item}
              </span>
            ))}
          </div>
        </div>

        {/* Authentic grounded RAG preview plate */}
        <div className="lg:col-span-5">
          <div className="overflow-hidden rounded-[var(--radius-lg)] border border-border-subtle bg-surface shadow-[var(--shadow-card)]">
            <div className="flex items-center justify-between border-b border-border-subtle bg-subtle px-4 py-2.5 text-xs">
              <span className="font-semibold text-fg">Prévia do Workspace</span>
              <span className="font-mono text-fg-muted">RAG · pgvector</span>
            </div>
            <div className="space-y-4 p-5 text-sm leading-relaxed">
              <div className="ml-8 rounded-[var(--radius-md)] border border-border-subtle bg-subtle px-3.5 py-2.5 text-xs text-fg">
                Qual a diferença de parâmetros treináveis entre o baseline completo e o adaptador
                LoRA?
              </div>
              <div className="space-y-3 text-xs leading-6 text-fg">
                <p>
                  Mantendo o núcleo base congelado, o adaptador <strong>frozen_lora</strong>{" "}
                  atualiza apenas <strong>6,5% dos parâmetros</strong> (7.168 de 109.636),
                  preservando <strong>88,8%</strong> de acurácia com ganho de 15% em vazão{" "}
                  <span className="rounded-[var(--radius-sm)] bg-accent-soft px-1.5 py-0.5 font-mono text-[11px] font-semibold text-accent-soft-fg">
                    [1]
                  </span>
                  .
                </p>
                <div className="rounded-[var(--radius-sm)] border border-border-subtle bg-subtle px-3 py-2 text-xs">
                  <div className="flex items-center justify-between gap-2">
                    <span className="truncate font-medium text-fg">
                      [1] docs/14-pipeline-treinamento-leve.md
                    </span>
                    <span className="shrink-0 font-mono text-secondary tabular-nums">
                      0.91 sim
                    </span>
                  </div>
                </div>
              </div>
            </div>
            <div className="flex items-center justify-between border-t border-border-subtle bg-subtle/60 px-4 py-2.5 text-xs text-fg-muted">
              <span className="inline-flex items-center gap-1.5">
                <LockKeyhole size={13} aria-hidden="true" />
                Escopo controlado pela instalação
              </span>
              <span className="font-mono">pt-BR</span>
            </div>
          </div>
        </div>
      </section>

      <section id="recursos" className="border-y border-border-subtle bg-subtle/40">
        <div className="mx-auto max-w-[1200px] px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
          <div className="max-w-2xl">
            <p className="font-mono text-xs font-medium uppercase tracking-[0.08em] text-secondary">
              Capacidades
            </p>
            <h2 className="mt-2 font-display text-3xl font-semibold text-fg">
              Ajuda para pesquisar, calcular e decidir.
            </h2>
            <p className="mt-3 text-sm leading-6 text-fg-secondary sm:text-base">
              Construído para leitura crítica e trabalho técnico contínuo, sem esconder as fontes
              nem travar seus dados em uma única nuvem.
            </p>
          </div>
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {capabilities.map(({ number, title, description }) => (
              <article
                key={number}
                className="flex flex-col rounded-[var(--radius-lg)] border border-border-subtle bg-surface p-5 shadow-[var(--shadow-card)]"
              >
                <span className="font-mono text-xs font-semibold text-accent tabular-nums">
                  {number}
                </span>
                <h3 className="mt-4 text-base font-semibold text-fg">{title}</h3>
                <p className="mt-2 text-sm leading-6 text-fg-secondary">{description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="arquitetura" className="mx-auto max-w-[1200px] px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
        <div className="max-w-2xl">
          <p className="font-mono text-xs font-medium uppercase tracking-[0.08em] text-secondary">
            Arquitetura soberana
          </p>
          <h2 className="mt-2 font-display text-3xl font-semibold text-fg">
            Sua infraestrutura. Suas regras.
          </h2>
        </div>
        <div className="mt-10 grid gap-4 md:grid-cols-3">
          {architectureSteps.map(({ step, icon: Icon, title, description }) => (
            <article
              key={step}
              className="rounded-[var(--radius-lg)] border border-border-subtle bg-surface p-6 shadow-[var(--shadow-card)]"
            >
              <div className="flex items-center justify-between">
                <Icon size={20} className="text-accent" aria-hidden="true" />
                <span className="font-mono text-xs text-fg-muted tabular-nums">Etapa {step}</span>
              </div>
              <h3 className="mt-5 text-base font-semibold text-fg">{title}</h3>
              <p className="mt-2 text-sm leading-6 text-fg-secondary">{description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="border-y border-border-subtle bg-subtle/40">
        <div className="mx-auto max-w-[1200px] px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="font-mono text-xs font-medium uppercase tracking-[0.08em] text-secondary">
                Princípios
              </p>
              <h2 className="mt-2 font-display text-3xl font-semibold text-fg">
                A tecnologia deve servir às pessoas.
              </h2>
            </div>
            <p className="max-w-md text-sm leading-6 text-fg-secondary">
              Escolha o tema visual no topo desta página — Caderno Editorial, Laboratório Suíço ou
              Botânica Mineral — nos modos claro ou escuro.
            </p>
          </div>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {principles.map(({ number, title, description }) => (
              <article key={number} className="border-t-2 border-border-subtle pt-5">
                <span className="font-mono text-xs font-semibold text-accent tabular-nums">
                  {number}
                </span>
                <h3 className="mt-2 text-base font-semibold text-fg">{title}</h3>
                <p className="mt-2 text-sm leading-6 text-fg-secondary">{description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto flex max-w-[1200px] flex-col items-start justify-between gap-6 px-4 py-14 sm:flex-row sm:items-center sm:px-6 lg:px-8">
        <div>
          <h2 className="font-display text-2xl font-semibold text-fg sm:text-3xl">
            Pronto para usar inteligência artificial com controle real?
          </h2>
          <p className="mt-2 max-w-xl text-sm leading-6 text-fg-secondary">
            Acesse o espaço de conversa ou configure a governança da sua instalação.
          </p>
        </div>
        <Link
          href={primaryHref}
          className="inline-flex min-h-11 shrink-0 items-center gap-2 rounded-[var(--radius-sm)] bg-accent px-5 text-sm font-semibold text-accent-fg transition-colors duration-150 hover:bg-accent-hover"
        >
          {isAuthenticated ? "Acessar a plataforma" : "Começar a usar"}
          <ArrowRight size={16} aria-hidden="true" />
        </Link>
      </section>

      <footer className="border-t border-border-subtle bg-surface">
        <div className="mx-auto flex max-w-[1200px] flex-col gap-3 px-4 py-6 text-xs text-fg-muted sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center gap-2">
            <ShieldCheck size={14} className="text-accent" aria-hidden="true" />
            <span className="font-semibold tracking-[0.1em] text-fg">NÓDULO</span>
            {institution?.show_institution && institution.institution_name && (
              <span>
                · {institution.institution_name}
                {institution.institution_acronym ? ` (${institution.institution_acronym})` : ""}
                {institution.institution_unit ? ` · ${institution.institution_unit}` : ""}
              </span>
            )}
          </div>
          <p>Educação, pesquisa e tecnologia de interesse público.</p>
        </div>
      </footer>
    </main>
  );
}
