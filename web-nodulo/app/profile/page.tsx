"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import {
  Archive,
  ArrowLeft,
  CheckCircle2,
  Clock3,
  LoaderCircle,
  LogOut,
  Mail,
  RefreshCw,
  RotateCcw,
  ShieldCheck,
  UserRound,
} from "lucide-react";
import { ProtectedPage } from "@/components/auth/ProtectedPage";
import { SemanticMemoryControls } from "@/components/profile/SemanticMemoryControls";
import { useAuth } from "@/context/AuthContext";
import {
  AppearanceControls,
  ThemePaletteSelector,
  ThemeToggleButton,
} from "@/context/ThemeContext";
import { apiURL } from "@/lib/api";
import { apiErrorMessage, userFacingError } from "@/lib/errors";
import type { PersistedConversation } from "@/lib/types";

async function responseMessage(response: Response) {
  return apiErrorMessage(
    response,
    "Não foi possível concluir esta ação. Verifique sua conexão e tente novamente.",
  );
}

function formatDate(value: string) {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "Data indisponível";
  return new Intl.DateTimeFormat("pt-BR", {
    dateStyle: "medium",
    timeStyle: "short",
  }).format(date);
}

function ProfileContent() {
  const { user, logout, authorizedFetch } = useAuth();
  const [archivedConversations, setArchivedConversations] = useState<PersistedConversation[]>([]);
  const [isLoadingArchives, setIsLoadingArchives] = useState(true);
  const [archivesError, setArchivesError] = useState<string | null>(null);
  const [restoringID, setRestoringID] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<string | null>(null);

  const loadArchivedConversations = useCallback(async (signal?: AbortSignal) => {
    setIsLoadingArchives(true);
    setArchivesError(null);
    try {
      const response = await authorizedFetch(apiURL("/api/conversations/archived"), { signal });
      if (!response.ok) throw new Error(await responseMessage(response));
      const result = (await response.json()) as PersistedConversation[];
      setArchivedConversations(Array.isArray(result) ? result : []);
    } catch (cause) {
      if (signal?.aborted) return;
      setArchivesError(
        userFacingError(
          cause,
          "Não foi possível carregar as conversas arquivadas. Verifique sua conexão e tente novamente.",
        ),
      );
    } finally {
      if (!signal?.aborted) setIsLoadingArchives(false);
    }
  }, [authorizedFetch]);

  useEffect(() => {
    const controller = new AbortController();
    void loadArchivedConversations(controller.signal);
    return () => controller.abort();
  }, [loadArchivedConversations]);

  const restoreConversation = async (conversation: PersistedConversation) => {
    setRestoringID(conversation.id);
    setFeedback(null);
    setArchivesError(null);
    try {
      const response = await authorizedFetch(
        apiURL(`/api/conversations/${encodeURIComponent(conversation.id)}/archive`),
        {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ archived: false }),
        },
      );
      if (!response.ok) throw new Error(await responseMessage(response));
      setArchivedConversations((current) =>
        current.filter((item) => item.id !== conversation.id),
      );
      setFeedback(
        `“${conversation.title || "Conversa sem título"}” foi restaurada para as conversas recentes.`,
      );
    } catch (cause) {
      setArchivesError(
        userFacingError(cause, "Não foi possível restaurar a conversa. Tente novamente."),
      );
    } finally {
      setRestoringID(null);
    }
  };

  const initial = user?.name.trim().charAt(0).toLocaleUpperCase("pt-BR") || "N";

  return (
    <main className="min-h-dvh bg-canvas px-4 py-5 text-fg sm:px-8 sm:py-8">
      <div className="mx-auto max-w-5xl">
        <header className="flex items-center justify-between gap-4 border-b border-border-subtle pb-5">
          <Link
            href="/chat"
            className="inline-flex min-h-10 items-center gap-2 rounded-[var(--radius-sm)] px-2 text-sm text-fg-secondary transition-colors duration-150 hover:bg-subtle hover:text-fg"
          >
            <ArrowLeft size={16} aria-hidden="true" />
            Voltar ao chat
          </Link>
          <div className="flex items-center gap-2">
            <ThemePaletteSelector compact />
            <ThemeToggleButton />
            <button
              type="button"
              onClick={logout}
              className="inline-flex min-h-10 items-center gap-2 rounded-[var(--radius-sm)] border border-border-subtle bg-surface px-3 text-sm text-fg-secondary transition-colors duration-150 hover:border-danger/35 hover:bg-danger-bg hover:text-danger"
            >
              <LogOut size={15} aria-hidden="true" />
              <span className="hidden sm:inline">Sair da conta</span>
              <span className="sm:hidden">Sair</span>
            </button>
          </div>
        </header>

        <section className="mt-8 grid gap-5 lg:grid-cols-[minmax(260px,.78fr)_minmax(0,1.5fr)] lg:items-start">
          <div className="space-y-5">
            <article className="overflow-hidden rounded-[var(--radius-lg)] border border-border-subtle bg-surface shadow-[var(--shadow-card)]">
              <div className="h-16 border-b border-border-subtle bg-subtle" />
              <div className="px-5 pb-5">
                <div className="-mt-8 grid size-16 place-items-center rounded-[var(--radius-md)] border-4 border-surface bg-accent-soft text-xl font-semibold text-accent-soft-fg">
                  {initial}
                </div>
                <p className="mt-4 text-[11px] font-semibold uppercase tracking-[0.14em] text-fg-muted">
                  Perfil do usuário
                </p>
                <h1 className="mt-1 break-words font-display text-2xl font-semibold tracking-tight text-fg">
                  {user?.name || "Conta"}
                </h1>
                <p className="mt-1 break-all text-sm text-fg-secondary">{user?.email}</p>
                <span className="mt-4 inline-flex items-center gap-1.5 rounded-[var(--radius-sm)] border border-accent/25 bg-accent-soft px-2.5 py-1 text-xs font-medium text-accent-soft-fg">
                  <ShieldCheck size={13} aria-hidden="true" />
                  {user?.role === "admin" ? "Administrador" : "Usuário"}
                </span>
              </div>
            </article>

            <article className="rounded-[var(--radius-lg)] border border-border-subtle bg-surface p-5 shadow-[var(--shadow-card)]">
              <h2 className="text-sm font-semibold text-fg">Informações da conta</h2>
              <div className="mt-4 space-y-4">
                <div className="flex items-start gap-3">
                  <span className="grid size-8 shrink-0 place-items-center rounded-[var(--radius-sm)] bg-subtle text-fg-secondary">
                    <UserRound size={15} aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-[11px] text-fg-muted">Nome</p>
                    <p className="mt-0.5 break-words text-sm text-fg">{user?.name}</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <span className="grid size-8 shrink-0 place-items-center rounded-[var(--radius-sm)] bg-subtle text-fg-secondary">
                    <Mail size={15} aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-[11px] text-fg-muted">E-mail</p>
                    <p className="mt-0.5 break-all text-sm text-fg">{user?.email}</p>
                  </div>
                </div>
              </div>
              <p className="mt-5 border-t border-border-subtle pt-4 text-xs leading-5 text-fg-muted">
                Os dados do perfil são gerenciados pela instalação do NÓDULO.
              </p>
            </article>
          </div>

          <section className="overflow-hidden rounded-[var(--radius-lg)] border border-border-subtle bg-surface shadow-[var(--shadow-card)]">
            <header className="flex flex-col gap-3 border-b border-border-subtle px-5 py-5 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-start gap-3">
                <span className="grid size-10 shrink-0 place-items-center rounded-[var(--radius-md)] border border-accent/20 bg-accent-soft text-accent-soft-fg">
                  <Archive size={17} aria-hidden="true" />
                </span>
                <div>
                  <h2 className="font-display text-lg font-semibold text-fg">
                    Conversas arquivadas
                  </h2>
                  <p className="mt-1 text-xs leading-5 text-fg-secondary">
                    Conversas guardadas na sua conta, fora da lista principal.
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => void loadArchivedConversations()}
                disabled={isLoadingArchives}
                className="inline-flex min-h-9 items-center justify-center gap-2 self-start rounded-[var(--radius-sm)] border border-border-subtle bg-canvas px-3 text-xs font-medium text-fg-secondary transition-colors duration-150 hover:border-border-strong hover:text-fg disabled:opacity-50 sm:self-auto"
              >
                <RefreshCw
                  size={13}
                  aria-hidden="true"
                  className={isLoadingArchives ? "animate-spin" : ""}
                />
                Atualizar
              </button>
            </header>

            {feedback && (
              <p
                role="status"
                className="mx-5 mt-4 flex items-start gap-2 rounded-[var(--radius-sm)] border border-success/30 bg-success-bg px-3 py-2.5 text-xs leading-5 text-success"
              >
                <CheckCircle2 size={15} className="mt-0.5 shrink-0" aria-hidden="true" />
                {feedback}
              </p>
            )}
            {archivesError && (
              <p
                role="alert"
                className="mx-5 mt-4 rounded-[var(--radius-sm)] border border-danger/30 bg-danger-bg px-3 py-2.5 text-xs leading-5 text-danger"
              >
                {archivesError}
              </p>
            )}

            {isLoadingArchives ? (
              <div className="space-y-3 p-5" aria-label="Carregando conversas arquivadas">
                <div className="h-[72px] animate-pulse rounded-[var(--radius-md)] bg-subtle" />
                <div className="h-[72px] animate-pulse rounded-[var(--radius-md)] bg-subtle" />
                <div className="h-[72px] animate-pulse rounded-[var(--radius-md)] bg-subtle" />
              </div>
            ) : archivedConversations.length === 0 ? (
              <div className="px-6 py-14 text-center">
                <Archive size={23} className="mx-auto text-fg-muted" aria-hidden="true" />
                <p className="mt-3 text-sm font-medium text-fg">Nenhuma conversa arquivada</p>
                <p className="mt-1 text-xs leading-5 text-fg-secondary">
                  Quando arquivar uma conversa, ela ficará guardada aqui.
                </p>
                <Link
                  href="/chat"
                  className="mt-5 inline-flex min-h-9 items-center gap-2 rounded-[var(--radius-sm)] border border-border-subtle bg-canvas px-3 text-xs font-medium text-fg-secondary transition-colors duration-150 hover:border-border-strong hover:text-fg"
                >
                  <ArrowLeft size={13} aria-hidden="true" />
                  Voltar ao chat
                </Link>
              </div>
            ) : (
              <div className="divide-y divide-border-subtle">
                {archivedConversations.map((conversation) => (
                  <article
                    key={conversation.id}
                    className="flex flex-col gap-4 px-5 py-4 transition-colors duration-150 hover:bg-subtle/40 sm:flex-row sm:items-center sm:justify-between"
                  >
                    <div className="min-w-0">
                      <h3
                        className="truncate text-sm font-medium text-fg"
                        title={conversation.title}
                      >
                        {conversation.title || "Conversa sem título"}
                      </h3>
                      <p className="mt-1 flex items-center gap-1.5 text-xs text-fg-muted">
                        <Clock3 size={12} aria-hidden="true" />
                        Arquivada em {formatDate(conversation.archived_at || conversation.updated_at)}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => void restoreConversation(conversation)}
                      disabled={restoringID !== null}
                      className="inline-flex min-h-9 shrink-0 items-center justify-center gap-2 self-start rounded-[var(--radius-sm)] border border-accent/25 bg-accent-soft px-3 text-xs font-medium text-accent-soft-fg transition-colors duration-150 hover:border-accent/45 disabled:cursor-wait disabled:opacity-50 sm:self-auto"
                    >
                      {restoringID === conversation.id ? (
                        <LoaderCircle size={14} className="animate-spin" aria-hidden="true" />
                      ) : (
                        <RotateCcw size={14} aria-hidden="true" />
                      )}
                      Restaurar ao chat
                    </button>
                  </article>
                ))}
              </div>
            )}
          </section>
        </section>

        <div className="mt-5">
          <AppearanceControls />
        </div>

        <div className="mt-5">
          <SemanticMemoryControls />
        </div>
      </div>
    </main>
  );
}

export default function ProfilePage() {
  return (
    <ProtectedPage>
      <ProfileContent />
    </ProtectedPage>
  );
}
