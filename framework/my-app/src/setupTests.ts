// Подключает матчеры Testing Library (toBeInTheDocument, toHaveAccessibleName и т. п.) к expect из Vitest
import "@testing-library/jest-dom/vitest";

import { cleanup } from "@testing-library/react";
import { afterEach, beforeEach } from "vitest";

// Перед каждым тестом очищаем хранилище, а после — размонтируем компоненты,
// чтобы состояние одного теста не влияло на другой
beforeEach(() => {
  localStorage.clear();
});

afterEach(() => {
  cleanup();
  localStorage.clear();
});
