"use client";

import Link from "next/link";
import { useEffect, useState, type FormEvent } from "react";
import { Eye, EyeOff, KeyRound, LoaderCircle, LogIn, Mail } from "lucide-react";
import { AuthFrame } from "@/components/auth/AuthFrame";
import { useAuth } from "@/context/AuthContext";
import { userFacingError } from "@/lib/errors";

export default function LoginPage() {
  const { login, isAuthenticated, isLoading, homeForUser, user } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!isLoading && isAuthenticated) window.location.replace(homeForUser(user));
  }, [homeForUser, isAuthenticated, isLoading, user]);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError("Informe um endereço de e-mail válido.");
      return;
    }
    if (!password) {
      setError("Informe sua senha.");
      return;
    }
    setIsSubmitting(true);
    try {
      await login(email.trim(), password);
    } catch (cause) {
      setError(
        userFacingError(
          cause,
          "Não foi possível entrar na conta. Verifique os dados e tente novamente.",
        ),
      );
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <AuthFrame
      title="Acesse sua conta"
      description="Entre no NÓDULO e use IA sob suas próprias regras."
    >
      <form onSubmit={handleSubmit} className="space-y-4" noValidate>
        <div>
          <label htmlFor="login-email" className="mb-1.5 block text-xs font-semibold text-fg">
            E-mail{" "}
            <span className="text-danger" aria-hidden="true">
              *
            </span>
          </label>
          <div className="relative">
            <Mail
              size={16}
              className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-fg-muted"
              aria-hidden="true"
            />
            <input
              id="login-email"
              type="email"
              autoComplete="email"
              required
              aria-required="true"
              aria-invalid={Boolean(error)}
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              placeholder="voce@email.com"
              className="h-11 w-full rounded-[var(--radius-sm)] border border-border-strong bg-surface pl-10 pr-3 text-sm text-fg placeholder:text-fg-muted focus:border-accent"
            />
          </div>
        </div>

        <div>
          <label htmlFor="login-password" className="mb-1.5 block text-xs font-semibold text-fg">
            Senha{" "}
            <span className="text-danger" aria-hidden="true">
              *
            </span>
          </label>
          <div className="relative">
            <KeyRound
              size={16}
              className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-fg-muted"
              aria-hidden="true"
            />
            <input
              id="login-password"
              type={showPassword ? "text" : "password"}
              autoComplete="current-password"
              required
              aria-required="true"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              placeholder="Sua senha"
              className="h-11 w-full rounded-[var(--radius-sm)] border border-border-strong bg-surface pl-10 pr-12 text-sm text-fg placeholder:text-fg-muted focus:border-accent"
            />
            <button
              type="button"
              onClick={() => setShowPassword((show) => !show)}
              className="absolute right-1.5 top-1/2 grid size-9 -translate-y-1/2 place-items-center rounded-[var(--radius-sm)] text-fg-muted transition-colors duration-150 hover:bg-subtle hover:text-fg"
              aria-label={showPassword ? "Ocultar senha" : "Mostrar senha"}
              aria-pressed={showPassword}
            >
              {showPassword ? (
                <EyeOff size={16} aria-hidden="true" />
              ) : (
                <Eye size={16} aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {error && (
          <div
            role="alert"
            className="rounded-[var(--radius-sm)] border border-danger/40 bg-danger-bg px-3.5 py-2.5 text-xs font-medium leading-5 text-danger"
          >
            {error}
          </div>
        )}

        <button
          type="submit"
          disabled={isSubmitting || isLoading}
          className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-[var(--radius-sm)] bg-accent text-sm font-semibold text-accent-fg transition-colors duration-150 hover:bg-accent-hover disabled:cursor-wait disabled:opacity-55"
        >
          {isSubmitting ? (
            <>
              <LoaderCircle size={16} className="animate-spin" aria-hidden="true" />
              Entrando…
            </>
          ) : (
            <>
              <LogIn size={16} aria-hidden="true" />
              Entrar
            </>
          )}
        </button>
      </form>

      <p className="mt-6 border-t border-border-subtle pt-5 text-center text-sm text-fg-secondary">
        Não tem uma conta?{" "}
        <Link href="/register" className="font-semibold text-accent hover:underline">
          Solicite cadastro
        </Link>
      </p>
    </AuthFrame>
  );
}
