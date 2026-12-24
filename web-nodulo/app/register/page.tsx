"use client";

import Link from "next/link";
import { useEffect, useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import {
  Check,
  Eye,
  EyeOff,
  LoaderCircle,
  LockKeyhole,
  Mail,
  UserPlus,
  UserRound,
} from "lucide-react";
import { AuthFrame } from "@/components/auth/AuthFrame";
import { useAuth } from "@/context/AuthContext";
import { userFacingError } from "@/lib/errors";

export default function RegisterPage() {
  const { register, isAuthenticated, isLoading, homeForUser, user } = useAuth();
  const router = useRouter();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmation, setConfirmation] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);
  const [successMessage, setSuccessMessage] = useState("");

  useEffect(() => {
    if (!isLoading && isAuthenticated) router.replace(homeForUser(user));
  }, [homeForUser, isAuthenticated, isLoading, router, user]);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);
    if (name.trim().length < 2) return setError("Informe seu nome completo.");
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim()))
      return setError("Informe um endereço de e-mail válido.");
    if ([...password].length < 6)
      return setError("A senha precisa ter pelo menos 6 caracteres.");
    if (password !== confirmation) return setError("As senhas não coincidem.");

    setIsSubmitting(true);
    try {
      const result = await register(name.trim(), email.trim(), password);
      setSuccessMessage(result.message);
      setSuccess(true);
    } catch (cause) {
      setError(
        userFacingError(
          cause,
          "Não foi possível concluir seu cadastro. Confira os dados e tente novamente.",
        ),
      );
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <AuthFrame
      title="Crie sua conta"
      description="Solicite acesso ao ambiente institucional ou crie sua conta pessoal."
    >
      {success ? (
        <div
          role="status"
          className="rounded-[var(--radius-md)] border border-success/35 bg-success-bg p-4 text-sm text-success"
        >
          <div className="flex items-center gap-2 font-semibold">
            <Check size={17} aria-hidden="true" />
            Cadastro recebido
          </div>
          <p className="mt-2 text-xs leading-5 text-fg-secondary">{successMessage}</p>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-3.5" noValidate>
          <div>
            <label htmlFor="register-name" className="mb-1.5 block text-xs font-semibold text-fg">
              Nome completo{" "}
              <span className="text-danger" aria-hidden="true">
                *
              </span>
            </label>
            <div className="relative">
              <UserRound
                size={16}
                className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-fg-muted"
                aria-hidden="true"
              />
              <input
                id="register-name"
                type="text"
                autoComplete="name"
                required
                aria-required="true"
                minLength={2}
                value={name}
                onChange={(event) => setName(event.target.value)}
                placeholder="Seu nome"
                className="h-11 w-full rounded-[var(--radius-sm)] border border-border-strong bg-surface pl-10 pr-3 text-sm text-fg placeholder:text-fg-muted focus:border-accent"
              />
            </div>
          </div>

          <div>
            <label htmlFor="register-email" className="mb-1.5 block text-xs font-semibold text-fg">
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
                id="register-email"
                type="email"
                autoComplete="email"
                required
                aria-required="true"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                placeholder="voce@email.com"
                className="h-11 w-full rounded-[var(--radius-sm)] border border-border-strong bg-surface pl-10 pr-3 text-sm text-fg placeholder:text-fg-muted focus:border-accent"
              />
            </div>
          </div>

          <div>
            <label
              htmlFor="register-password"
              className="mb-1.5 block text-xs font-semibold text-fg"
            >
              Senha{" "}
              <span className="text-danger" aria-hidden="true">
                *
              </span>
            </label>
            <div className="relative">
              <LockKeyhole
                size={16}
                className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-fg-muted"
                aria-hidden="true"
              />
              <input
                id="register-password"
                type={showPassword ? "text" : "password"}
                autoComplete="new-password"
                required
                aria-required="true"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                placeholder="Pelo menos 6 caracteres"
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

          <div>
            <label
              htmlFor="register-confirm"
              className="mb-1.5 block text-xs font-semibold text-fg"
            >
              Confirmar senha{" "}
              <span className="text-danger" aria-hidden="true">
                *
              </span>
            </label>
            <input
              id="register-confirm"
              type={showPassword ? "text" : "password"}
              autoComplete="new-password"
              required
              aria-required="true"
              value={confirmation}
              onChange={(event) => setConfirmation(event.target.value)}
              placeholder="Digite a senha novamente"
              className="h-11 w-full rounded-[var(--radius-sm)] border border-border-strong bg-surface px-3.5 text-sm text-fg placeholder:text-fg-muted focus:border-accent"
            />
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
                Criando conta…
              </>
            ) : (
              <>
                <UserPlus size={16} aria-hidden="true" />
                Criar conta
              </>
            )}
          </button>
        </form>
      )}

      <p className="mt-6 border-t border-border-subtle pt-5 text-center text-sm text-fg-secondary">
        Já tem uma conta?{" "}
        <Link href="/login" className="font-semibold text-accent hover:underline">
          Entre aqui
        </Link>
      </p>
    </AuthFrame>
  );
}
