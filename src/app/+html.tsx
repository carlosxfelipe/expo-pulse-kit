import {
  ScrollViewStyleReset,
  useServerDocumentContext,
} from "expo-router/html";
import type { PropsWithChildren } from "react";

import {
  AUTOFILL_CSS,
  WEB_AUTOFILL_STYLE_ID,
} from "@/components/controls/web-autofill";

const PHONE_FRAME_CSS = `
:root { --inset-top: 59; --inset-bottom: 34; color-scheme: light dark; }
* { box-sizing: border-box; -webkit-tap-highlight-color: transparent; }
html, body { margin: 0; height: 100%; }
body { background: light-dark(#e9e4e4, #141011); font: 17px/1.3 -apple-system, system-ui, sans-serif; -webkit-font-smoothing: antialiased; }
:root[data-theme="light"] { color-scheme: light; }
:root[data-theme="dark"] { color-scheme: dark; }
#epk-stage { position: fixed; inset: 0; display: grid; place-items: center; background: light-dark(#e9e4e4, #141011); }
#phone { position: relative; width: 393px; height: 852px; border-radius: 55px; overflow: hidden; background: light-dark(#fff, #000); box-shadow: 0 0 0 11px #1b1718, 0 0 0 12px #453c3e, 0 40px 80px rgba(40, 10, 16, .3); }
#phone::before { content: ""; position: absolute; z-index: 9999; top: 11px; left: 50%; width: 126px; height: 37px; margin-left: -63px; border-radius: 19px; background: #000; pointer-events: none; }
#phone::after { content: ""; position: absolute; z-index: 9999; bottom: 8px; left: 50%; width: 139px; height: 5px; margin-left: -69.5px; border-radius: 3px; background: light-dark(#000, #fff); pointer-events: none; }
#app { position: absolute; inset: 0; overflow: hidden; display: flex; flex-direction: column; user-select: none; -webkit-user-select: none; touch-action: pinch-zoom; }
#app > :not(dialog) { flex: 1; height: 100%; min-height: 0; }
@media (width > 500px) and (max-height: 875px) {
  :root { --fit: tan(atan2(100vh, 876px)); }
  #epk-stage { grid-template-rows: 100%; }
  #phone { scale: var(--fit); }
}
@media (min-width: 1200px) and (min-height: 700px) {
  #phone { width: min(1024px, calc(100vw - 80px), calc((100vh - 80px) * 4 / 3)); height: auto; aspect-ratio: 4 / 3; border-radius: 30px; scale: none; }
  #phone::before { display: none; }
  #phone::after { bottom: 8px; }
}
@media (max-width: 500px) {
  :root { --inset-top: 0; --inset-bottom: 0; }
  #phone { width: 100%; height: 100%; border-radius: 0; box-shadow: none; }
  #phone::before, #phone::after { display: none; }
}
`;

export default function Root({ children }: PropsWithChildren) {
  const { bodyAttributes, bodyNodes, htmlAttributes, headNodes } =
    useServerDocumentContext();

  return (
    <html lang="en" {...htmlAttributes}>
      <head>
        <meta charSet="utf-8" />
        <meta httpEquiv="X-UA-Compatible" content="IE=edge" />
        <meta
          name="viewport"
          content="width=device-width, initial-scale=1, shrink-to-fit=no, viewport-fit=cover"
        />
        <ScrollViewStyleReset />
        <style
          id="blood-phone-frame"
          dangerouslySetInnerHTML={{ __html: PHONE_FRAME_CSS }}
        />
        <style
          id={WEB_AUTOFILL_STYLE_ID}
          dangerouslySetInnerHTML={{ __html: AUTOFILL_CSS }}
        />
        {headNodes}
      </head>
      <body {...bodyAttributes}>
        {children}
        {bodyNodes}
      </body>
    </html>
  );
}
