import { useEffect, useReducer, useState } from "react";
import type { FormEvent } from "react";

const CORRECT_USERNAME = "admin@example.com";
const CORRECT_PASSWORD = "CristianoRonaldo7";
const SAVED_EMAIL_KEY = "savedEmail";
const ERROR_HIDE_DELAY = 9000;
const MIN_PASSWORD_LENGTH = 8;

type AuthResult =
  | { status: "idle" }
  | { status: "invalid-length"; passwordLength: number }
  | { status: "invalid-credentials" }
  | { status: "success" };

type AuthAction =
  | { type: "submitted"; email: string; password: string }
  | { type: "reset" };

function getAuthResult(email: string, password: string): AuthResult {
  if (password.length < MIN_PASSWORD_LENGTH) {
    return { status: "invalid-length", passwordLength: password.length };
  }

  if (email !== CORRECT_USERNAME || password !== CORRECT_PASSWORD) {
    return { status: "invalid-credentials" };
  }

  return { status: "success" };
}

function authReducer(state: AuthResult, action: AuthAction): AuthResult {
  switch (action.type) {
    case "submitted":
      return getAuthResult(action.email, action.password);
    case "reset":
      return { ...state, status: "idle" };
  }
}

function getResultMessage(result: AuthResult): string {
  switch (result.status) {
    case "idle":
      return "";
    case "invalid-length":
      return `Ошибка! Длина вашего пароля: ${result.passwordLength} символ(а/ов). Длина пароля должна быть хотя бы ${MIN_PASSWORD_LENGTH} символов!`;
    case "invalid-credentials":
      return "Ошибка! Введена неверная пара логин/пароль.";
    case "success":
      return "Данные верны! Доступ разрешен.";
  }
}

export function LoginForm() {
  const savedEmail = localStorage.getItem(SAVED_EMAIL_KEY);

  const [email, setEmail] = useState(savedEmail ?? "");
  const [password, setPassword] = useState("");
  const [remember, setRemember] = useState(savedEmail !== null);
  const [result, dispatch] = useReducer(authReducer, { status: "idle" });

  useEffect(() => {
    if (result.status === "idle") return;

    const timer = setTimeout(
      () => dispatch({ type: "reset" }),
      ERROR_HIDE_DELAY,
    );

    return () => clearTimeout(timer);
  }, [result]);

  function handleRememberChange(nextRemember: boolean): void {
    setRemember(nextRemember);

    if (!nextRemember) {
      localStorage.removeItem(SAVED_EMAIL_KEY);
    }
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>): void {
    event.preventDefault();

    const trimmedEmail = email.trim();

    if (!trimmedEmail || !password) return;

    dispatch({ type: "submitted", email: trimmedEmail, password });

    const isSuccess =
      trimmedEmail === CORRECT_USERNAME && password === CORRECT_PASSWORD;

    if (isSuccess) {
      if (remember) {
        localStorage.setItem(SAVED_EMAIL_KEY, trimmedEmail);
      } else {
        localStorage.removeItem(SAVED_EMAIL_KEY);
      }
    }

    setPassword("");
  }

  const message = getResultMessage(result);

  return (
    <form
      className="form-email"
      aria-label="Форма входа по email"
      onSubmit={handleSubmit}
    >
      <div className="form-entry">
        <label className="form-entry__label" htmlFor="email">
          Введите электронную почту
        </label>
        <input
          id="email"
          name="email"
          type="email"
          required
          autoComplete="username"
          placeholder="example@gmail.com"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
        />
      </div>

      <div className="form-entry">
        <label className="form-entry__label" htmlFor="password">
          Введите пароль
        </label>
        <input
          id="password"
          name="password"
          type="password"
          required
          autoComplete="current-password"
          value={password}
          onChange={(event) => setPassword(event.target.value)}
        />
      </div>

      <div className="checkbox-entry">
        <input
          id="remember"
          name="remember"
          type="checkbox"
          checked={remember}
          onChange={(event) => handleRememberChange(event.target.checked)}
        />
        <label className="checkbox-entry__label" htmlFor="remember">
          Запомнить меня
        </label>
      </div>

      <p
        className={
          result.status === "success"
            ? "form-message form-message--success"
            : "form-message form-message--error"
        }
        role="status"
      >
        {message}
      </p>

      <button type="submit">Войти</button>
    </form>
  );
}
