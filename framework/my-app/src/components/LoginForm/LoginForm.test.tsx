import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import { LoginForm } from "./LoginForm";

function getEmailInput(): HTMLElement {
  return screen.getByLabelText("Введите электронную почту");
}

function getPasswordInput(): HTMLElement {
  return screen.getByLabelText("Введите пароль");
}

function getSubmitButton(): HTMLElement {
  return screen.getByRole("button", { name: "Войти" });
}

describe("LoginForm", () => {
  it("показывает ошибку, если пароль короче 8 символов", async () => {
    const user = userEvent.setup();
    render(<LoginForm />);

    await user.type(getEmailInput(), "admin@example.com");
    await user.type(getPasswordInput(), "12345");
    await user.click(getSubmitButton());

    expect(screen.getByRole("status")).toHaveTextContent(
      "Длина пароля должна быть хотя бы 8 символов",
    );
    expect(screen.getByRole("status")).toHaveTextContent("5 символ");
  });

  it("показывает ошибку при неверной паре логин/пароль", async () => {
    const user = userEvent.setup();
    render(<LoginForm />);

    await user.type(getEmailInput(), "user@example.com");
    await user.type(getPasswordInput(), "short123");
    await user.click(getSubmitButton());

    expect(screen.getByRole("status")).toHaveTextContent(
      "Ошибка! Введена неверная пара логин/пароль.",
    );
  });

  it("сообщает об успехе и очищает поле пароля при верных данных", async () => {
    const user = userEvent.setup();
    render(<LoginForm />);

    await user.type(getEmailInput(), "admin@example.com");
    await user.type(getPasswordInput(), "CristianoRonaldo7");
    await user.click(getSubmitButton());

    expect(screen.getByRole("status")).toHaveTextContent(
      "Данные верны! Доступ разрешен.",
    );
    expect(getPasswordInput()).toHaveValue("");
  });

  it("восстанавливает сохранённый email и отмечает чекбокс", () => {
    localStorage.setItem("savedEmail", "saved@example.com");
    render(<LoginForm />);

    expect(getEmailInput()).toHaveValue("saved@example.com");
    expect(screen.getByLabelText("Запомнить меня")).toBeChecked();
  });

  it("сохраняет email при включённом чекбоксе", async () => {
    const user = userEvent.setup();
    render(<LoginForm />);

    await user.click(screen.getByLabelText("Запомнить меня"));
    await user.type(getEmailInput(), "admin@example.com");
    await user.type(getPasswordInput(), "CristianoRonaldo7");
    await user.click(getSubmitButton());

    expect(localStorage.getItem("savedEmail")).toBe("admin@example.com");
  });

  it("удаляет сохранённый email при снятии чекбокса", async () => {
    localStorage.setItem("savedEmail", "saved@example.com");
    const user = userEvent.setup();
    render(<LoginForm />);

    await user.click(screen.getByLabelText("Запомнить меня"));

    expect(localStorage.getItem("savedEmail")).toBeNull();
  });
});
