import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import App from "./App";

describe("App", () => {
  it("показывает заголовок и форму входа", () => {
    render(<App />);

    expect(
      screen.getByRole("heading", { name: "Авторизация" }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("form", { name: "Форма входа по email" }),
    ).toBeInTheDocument();
  });

  it("сообщает о нажатии на кнопку MAX", async () => {
    const user = userEvent.setup();
    render(<App />);

    await user.click(screen.getByRole("button", { name: "Войти через MAX" }));

    expect(screen.getByText("Кнопка MAX нажата!")).toBeInTheDocument();
  });

  it("сообщает о нажатии на кнопку Госуслуги", async () => {
    const user = userEvent.setup();
    render(<App />);

    await user.click(
      screen.getByRole("button", { name: "Войти через Госуслуги" }),
    );

    expect(screen.getByText("Кнопка Госуслуги нажата!")).toBeInTheDocument();
  });

  it("переключает режим снега", async () => {
    const user = userEvent.setup();
    render(<App />);

    const snowNone = screen.getByLabelText("Нет снега");
    await user.click(snowNone);

    expect(snowNone).toBeChecked();
    expect(localStorage.getItem("snow")).toBe("none");
  });
});
