import { useState } from "react";
import "./App.css";
import { LoginForm } from "./components/LoginForm/LoginForm";
import { Snowfall } from "./components/Snowfall/Snowfall";
import { SnowToggle } from "./components/SnowToggle/SnowToggle";
import type { SnowMode } from "./components/SnowToggle/SnowToggle";
import { usePersistentState } from "./hooks/usePersistentState";

const CONTACTS = [
  {
    label: "VK",
    href: "https://vk.ru/menyaitakznaut",
    ariaLabel: "VK — написать сообщение в ВКонтакте",
  },
  {
    label: "daigchepurnykh@edu.hse.ru",
    href: "mailto:daigchepurnykh@edu.hse.ru",
    ariaLabel: "Написать мне письмо на daigchepurnykh@edu.hse.ru",
  },
  {
    label: "TG",
    href: "https://t.me/MenyaITakZnaut",
    ariaLabel: "TG — написать сообщение в Телеграм",
  },
];

function App() {
  const [snowMode, setSnowMode] = usePersistentState<SnowMode>(
    "snow",
    "snowfall",
  );
  const [socialMessage, setSocialMessage] = useState("");

  return (
    <>
      <header className="header">
        <img
          id="logo"
          src={`${import.meta.env.BASE_URL}logoDC.png`}
          alt="Логотип разработчика формы авторизации"
          width={150}
          height={100}
        />
      </header>

      <main className="main">
        <div className="up">
          <SnowToggle value={snowMode} onChange={setSnowMode} />
        </div>

        <div className="auth">
          <h1>Авторизация</h1>

          <LoginForm />

          <div className="social">
            <button
              type="button"
              onClick={() => setSocialMessage("Кнопка MAX нажата!")}
            >
              Войти через MAX
            </button>
            <button
              type="button"
              onClick={() => setSocialMessage("Кнопка Госуслуги нажата!")}
            >
              Войти через Госуслуги
            </button>

            <p className="social__message" role="status">
              {socialMessage}
            </p>
          </div>
        </div>
      </main>

      <footer className="footer">
        <h2>Связаться со мной</h2>
        <nav className="contacts">
          <ul>
            {CONTACTS.map((contact) => (
              <li key={contact.href}>
                <a
                  href={contact.href}
                  aria-label={contact.ariaLabel}
                  target={
                    contact.href.startsWith("mailto:") ? undefined : "_blank"
                  }
                  rel="noopener noreferrer"
                >
                  {contact.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <small>Создано на этапе работы с фреймворком</small>
      </footer>

      <Snowfall active={snowMode === "snowfall"} />
    </>
  );
}

export default App;
