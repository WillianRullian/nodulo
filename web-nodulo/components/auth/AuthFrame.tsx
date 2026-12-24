"use client";

import Link from "next/link";
import { ArrowLeft, Check, LockKeyhole } from "lucide-react";
import type { ReactNode } from "react";
import { ThemePaletteSelector, ThemeToggleButton } from "@/context/ThemeContext";
import { useInstitutionSettings } from "@/hooks/useInstitutionSettings";

export function AuthFrame({
  title,
  description,
  children,
}: {
  title: string;
  description: string;
  children: ReactNode;
}) {
  const institution = useInstitutionSettings();

  return (
    <main className="auth-page bg-canvas text-fg">
      <header className="auth-header flex items-center justify-between border-b border-border-subtle bg-surface px-4 sm:px-8 lg:px-10">
        <Link href="/" className="flex items-center gap-2.5" aria-label="NÓDULO, página inicial">
          <span
            className="grid size-8 place-items-center rounded-[var(--radius-sm)] border-[1.5px] border-accent font-display text-base font-semibold text-accent"
            aria-hidden="true"
          >
            N
          </span>
          <span className="text-sm font-semibold tracking-[0.14em] text-fg">NÓDULO</span>
        </Link>
        <div className="flex items-center gap-2">
          <ThemePaletteSelector compact />
          <ThemeToggleButton />
          <Link
            href="/"
            className="inline-flex h-9 items-center gap-1.5 rounded-[var(--radius-sm)] px-2.5 text-xs font-medium text-fg-secondary transition-colors duration-150 hover:bg-subtle hover:text-fg"
          >
            <ArrowLeft size={14} aria-hidden="true" />
            <span className="hidden sm:inline">Página inicial</span>
            <span className="sm:hidden">Início</span>
          </Link>
        </div>
      </header>

      <div className="auth-grid mx-auto grid w-full lg:grid-cols-[0.95fr_1.05fr]">
        <section className="hidden flex-col justify-between border-r border-border-subtle bg-subtle px-10 py-12 lg:flex xl:px-14">
          <div className="max-w-lg border-l-2 border-accent pl-5">
            <p className="font-mono text-xs font-medium uppercase tracking-[0.08em] text-secondary">
              Ambiente soberano
            </p>
            <p className="mt-3 font-display text-4xl font-semibold leading-[1.12] text-fg">
              Autonomia digital, sem transformar seus dados em produto.
            </p>
            <p className="mt-4 text-sm leading-6 text-fg-secondary">
              Uma plataforma aberta para pessoas, escolas, universidades e equipes que desejam
              utilizar inteligência artificial sob suas próprias políticas.
            </p>
          </div>

          <div className="my-10 space-y-3 border-y border-border-subtle py-6 text-sm text-fg-secondary">
            {[
              "Conversas isoladas por conta autenticada",
              "Memória semântica pessoal opt-in no perfil",
              "Base de conhecimento e provedor controlados pela instalação",
            ].map((item) => (
              <div key={item} className="flex items-start gap-2.5">
                <Check size={16} className="mt-0.5 shrink-0 text-accent" aria-hidden="true" />
                <span>{item}</span>
              </div>
            ))}
          </div>

          <div className="text-xs text-fg-muted">
            {institution?.show_institution && institution.institution_name ? (
              <div>
                <p className="font-mono text-[11px] font-medium uppercase tracking-[0.06em] text-fg-muted">
                  Instituição
                </p>
                <p className="mt-1 text-sm font-medium text-fg">
                  {institution.institution_name}
                  {institution.institution_acronym ? ` · ${institution.institution_acronym}` : ""}
                </p>
                {institution.institution_unit && (
                  <p className="mt-0.5 text-xs text-fg-secondary">{institution.institution_unit}</p>
                )}
              </div>
            ) : (
              <p className="inline-flex items-center gap-1.5">
                <LockKeyhole size={13} aria-hidden="true" />
                Acesso protegido por sessão JWT da instalação.
              </p>
            )}
          </div>
        </section>

        <section className="flex items-center justify-center px-5 py-10 sm:px-10 lg:px-14">
          <div className="w-full max-w-[420px]">
            <div className="mb-7">
              <p className="font-mono text-xs font-medium uppercase tracking-[0.08em] text-secondary">
                Acesso à plataforma
              </p>
              <h1 className="mt-2 font-display text-3xl font-semibold text-fg">{title}</h1>
              <p className="mt-2 text-sm leading-6 text-fg-secondary">{description}</p>
            </div>
            {children}
            <p className="mt-6 flex items-center gap-2 border-t border-border-subtle pt-4 text-xs text-fg-muted">
              <LockKeyhole size={13} aria-hidden="true" />
              Seus dados não são vendidos nem transformados em produto.
            </p>
          </div>
        </section>
      </div>
    </main>
  );
}
