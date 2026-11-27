// Встроенный <script>, который выполняется при разборе HTML — до отрисовки страницы.
// На сервере type="text/javascript" (скрипт выполнится), в браузере "text/plain" —
// иначе React в dev-режиме ругается на <script> внутри компонента.
// Рецепт из документации Next.js: guides/preventing-flash-before-hydration.
export default function InlineScript({ html }: { html: string }) {
  return (
    <script
      type={typeof window === "undefined" ? "text/javascript" : "text/plain"}
      suppressHydrationWarning
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}
