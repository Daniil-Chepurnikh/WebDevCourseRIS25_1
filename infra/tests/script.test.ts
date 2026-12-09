import { fireEvent } from "@testing-library/dom";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

const alertMock = vi.fn();

/**
 * Создаёт минимальную разметку, повторяющую структуру index.html:
 * форму входа, кнопки соцсетей, переключатель снега и снежинки
 */
function setupDom(): void {
  document.body.innerHTML = `
    <button id="MaxEnter" type="button">Войти через MAX</button>
    <button id="GosuslugiEnter" type="button">Войти через Госуслуги</button>

    <form class="formEmail">
      <input id="email" name="email" type="email" />
      <input id="password" name="password" type="password" />
      <input id="remember" name="remember" type="checkbox" />
      <div id="error-block"></div>
      <button type="submit">Войти</button>
    </form>

    <fieldset class="snow-toggle">
      <input
        class="snow-toggle__control"
        type="radio"
        name="snow"
        value="snowfall"
      />
      <input
        class="snow-toggle__control"
        type="radio"
        name="snow"
        value="none"
      />
    </fieldset>

    <div class="snow">
      <div class="snow__flake">*</div>
      <div class="snow__flake">*</div>
    </div>
  `;
}

function requireElement<T extends Element>(selector: string): T {
  const element = document.querySelector<T>(selector);

  if (!element) {
    throw new Error(`Не найден элемент: ${selector}`);
  }

  return element;
}

function getForm(): HTMLFormElement {
  return requireElement<HTMLFormElement>(".formEmail");
}

function getEmailInput(): HTMLInputElement {
  return requireElement<HTMLInputElement>("#email");
}

function getPasswordInput(): HTMLInputElement {
  return requireElement<HTMLInputElement>("#password");
}

function getRememberInput(): HTMLInputElement {
  return requireElement<HTMLInputElement>("#remember");
}

function getErrorBlock(): HTMLElement {
  return requireElement<HTMLElement>("#error-block");
}

function getSnow(): HTMLElement {
  return requireElement<HTMLElement>(".snow");
}

function fillCredentials(email: string, password: string): void {
  const emailInput = getEmailInput();
  const passwordInput = getPasswordInput();

  emailInput.value = email;
  passwordInput.value = password;

  fireEvent.input(emailInput);
  fireEvent.input(passwordInput);
}

function submitForm(): void {
  fireEvent.submit(getForm());
}

/**
 * script.ts выполняет код сразу при подключении: ищет элементы в DOM,
 * навешивает обработчики и читает localStorage. Поэтому импортируем его
 * динамически уже после подготовки разметки
 */
async function loadScript(): Promise<void> {
  await import("../src/script.js");
}

beforeEach(() => {
  vi.resetModules();
  vi.useFakeTimers();

  document.body.innerHTML = "";
  localStorage.clear();

  vi.stubGlobal("alert", alertMock);
  alertMock.mockClear();
});

afterEach(() => {
  vi.useRealTimers();
  vi.unstubAllGlobals();

  document.body.innerHTML = "";
  localStorage.clear();
});

describe("script.ts", () => {
  describe("кнопки социальных сетей", () => {
    it("показывает alert при клике на кнопку MAX", async () => {
      setupDom();
      await loadScript();

      fireEvent.click(requireElement<HTMLButtonElement>("#MaxEnter"));

      expect(alertMock).toHaveBeenCalledTimes(1);
      expect(alertMock).toHaveBeenCalledWith("Кнопка MAX нажата!");
    });

    it("показывает alert при клике на кнопку Госуслуг", async () => {
      setupDom();
      await loadScript();

      fireEvent.click(requireElement<HTMLButtonElement>("#GosuslugiEnter"));

      expect(alertMock).toHaveBeenCalledTimes(1);
      expect(alertMock).toHaveBeenCalledWith("Кнопка Gosuslugi нажата!");
    });
  });

  describe("сохранение email", () => {
    it("восстанавливает сохранённый email и отмечает чекбокс", async () => {
      localStorage.setItem("savedEmail", "saved@example.com");
      setupDom();
      await loadScript();

      expect(getEmailInput().value).toBe("saved@example.com");
      expect(getRememberInput().checked).toBe(true);
    });

    it("удаляет сохранённый email при снятии галочки", async () => {
      localStorage.setItem("savedEmail", "saved@example.com");
      setupDom();
      await loadScript();

      const rememberInput = getRememberInput();
      rememberInput.checked = false;
      fireEvent.change(rememberInput);

      expect(localStorage.getItem("savedEmail")).toBeNull();
    });
  });

  describe("отправка формы", () => {
    it("ничего не делает, если email или пароль пустые", async () => {
      setupDom();
      await loadScript();

      fillCredentials("", "12345678");
      submitForm();

      expect(alertMock).not.toHaveBeenCalled();
      expect(getErrorBlock().textContent).toBe("");
      expect(getPasswordInput().value).toBe("12345678");
    });

    it("показывает ошибку, если пароль короче 8 символов", async () => {
      setupDom();
      await loadScript();

      fillCredentials("admin@example.com", "12345");
      submitForm();

      const errorBlock = getErrorBlock();
      expect(errorBlock.style.display).toBe("block");
      expect(errorBlock.textContent).toContain("Длина вашего пароля: 5");
      expect(errorBlock.textContent).toContain(
        "Длина пароля должна быть хотя бы 8 символов",
      );
      expect(alertMock).not.toHaveBeenCalled();
      expect(getPasswordInput().value).toBe("");
    });

    it("показывает ошибку при неверной паре логин/пароль", async () => {
      setupDom();
      await loadScript();

      fillCredentials("user@example.com", "short123");
      submitForm();

      expect(getErrorBlock().textContent).toBe(
        "Ошибка! Введена неверная пара логин/пароль.",
      );
      expect(getErrorBlock().style.display).toBe("block");
      expect(alertMock).not.toHaveBeenCalled();
      expect(getPasswordInput().value).toBe("");
    });

    it("при верных данных сохраняет email и очищает пароль", async () => {
      setupDom();
      await loadScript();

      const rememberInput = getRememberInput();
      rememberInput.checked = true;
      fireEvent.change(rememberInput);

      fillCredentials("  admin@example.com  ", "CristianoRonaldo7");
      submitForm();

      expect(alertMock).toHaveBeenCalledWith("Данные верны! Доступ разрешен.");
      expect(localStorage.getItem("savedEmail")).toBe("admin@example.com");
      expect(getPasswordInput().value).toBe("");
    });

    it("при верных данных без галочки не сохраняет email", async () => {
      setupDom();
      await loadScript();

      fillCredentials("admin@example.com", "CristianoRonaldo7");
      submitForm();

      expect(alertMock).toHaveBeenCalledWith("Данные верны! Доступ разрешен.");
      expect(localStorage.getItem("savedEmail")).toBeNull();
    });

    it("скрывает сообщение об ошибке через 9 секунд", async () => {
      setupDom();
      await loadScript();

      fillCredentials("admin@example.com", "12345");
      submitForm();

      const errorBlock = getErrorBlock();
      expect(errorBlock.style.display).toBe("block");

      vi.advanceTimersByTime(8999);
      expect(errorBlock.style.display).toBe("block");

      vi.advanceTimersByTime(1);
      expect(errorBlock.style.display).toBe("none");
    });
  });

  describe("снегопад", () => {
    it("задаёт случайные стили каждой снежинке", async () => {
      setupDom();
      await loadScript();

      const snowflakes = document.querySelectorAll<HTMLElement>(".snow__flake");
      expect(snowflakes.length).toBeGreaterThan(0);

      snowflakes.forEach((snowflake) => {
        expect(snowflake.style.fontSize).toMatch(/^\d+(\.\d+)?em$/);
        expect(snowflake.style.animationDuration).toMatch(/^\d+s$/);
        expect(snowflake.style.animationDelay).toMatch(/^-?\d+s$/);
      });
    });

    it("сохраняет выбранный режим и меняет анимацию", async () => {
      setupDom();
      await loadScript();

      const noneControl = requireElement<HTMLInputElement>(
        'input[name="snow"][value="none"]',
      );
      noneControl.checked = true;
      fireEvent.change(noneControl);

      expect(localStorage.getItem("snow")).toBe("none");
      expect(getSnow().style.getPropertyValue("--animation-name")).toBe("none");
    });

    it("восстанавливает режим из localStorage при DOMContentLoaded", async () => {
      localStorage.setItem("snow", "none");
      setupDom();
      await loadScript();

      document.dispatchEvent(new Event("DOMContentLoaded"));

      const noneControl = requireElement<HTMLInputElement>(
        'input[name="snow"][value="none"]',
      );
      expect(noneControl.checked).toBe(true);
      expect(getSnow().style.getPropertyValue("--animation-name")).toBe("none");
    });

    it("обновляет анимацию при событии storage", async () => {
      localStorage.setItem("snow", "snowfall");
      setupDom();
      await loadScript();

      document.dispatchEvent(new Event("DOMContentLoaded"));

      localStorage.setItem("snow", "none");
      window.dispatchEvent(new StorageEvent("storage"));

      expect(getSnow().style.getPropertyValue("--animation-name")).toBe("none");
    });
  });

  it("не падает, если на странице нет нужной разметки", async () => {
    await expect(loadScript()).resolves.toBeUndefined();
  });
});
