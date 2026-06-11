export function renderErrorPage(message = "Não foi possível carregar esta página agora.", status = 500) {
  return `<!doctype html>
<html lang="pt-BR">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>Rifa Solar</title>
    <style>
      :root {
        color-scheme: dark;
        --bg: #06162d;
        --fg: #f8fafc;
        --muted: #bfdbfe;
        --gold: #facc15;
        --orange: #f97316;
        --card: rgba(8, 47, 73, 0.78);
      }
      * { box-sizing: border-box; }
      body {
        margin: 0;
        min-height: 100vh;
        display: grid;
        place-items: center;
        background:
          radial-gradient(circle at 78% 16%, rgba(250, 204, 21, 0.24), transparent 20rem),
          radial-gradient(circle at 18% 78%, rgba(249, 115, 22, 0.16), transparent 24rem),
          linear-gradient(135deg, #06162d, #0b2d57);
        color: var(--fg);
        font-family: Inter, system-ui, sans-serif;
        padding: 2rem;
      }
      .card {
        width: min(100%, 34rem);
        border: 1px solid rgba(250, 204, 21, 0.28);
        border-radius: 1rem;
        background: var(--card);
        padding: 2rem;
        box-shadow: 0 2rem 5rem rgba(0, 0, 0, 0.35);
      }
      .brand {
        display: flex;
        align-items: center;
        gap: 0.9rem;
        margin-bottom: 1.4rem;
      }
      .mark {
        display: grid;
        place-items: center;
        width: 3.3rem;
        height: 3.3rem;
        border-radius: 999px;
        background: linear-gradient(135deg, var(--gold), var(--orange));
        color: #06162d;
        font-weight: 900;
      }
      .name { color: var(--gold); font-size: 1.25rem; font-weight: 900; }
      .sub { color: var(--muted); font-size: 0.72rem; letter-spacing: 0.22em; text-transform: uppercase; }
      h1 { margin: 0; font-size: clamp(2rem, 6vw, 3.4rem); line-height: 0.95; }
      p { color: var(--muted); line-height: 1.7; }
      a, button {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        min-height: 2.8rem;
        border: 0;
        border-radius: 0.55rem;
        background: linear-gradient(135deg, var(--gold), var(--orange));
        color: #06162d;
        padding: 0 1rem;
        font-weight: 800;
        text-decoration: none;
        cursor: pointer;
      }
      small { display: block; margin-top: 1rem; color: rgba(191, 219, 254, 0.72); }
    </style>
  </head>
  <body>
    <main class="card">
      <div class="brand" aria-label="Rifa Solar">
        <div class="mark">RS</div>
        <div>
          <div class="name">Rifa Solar</div>
          <div class="sub">Rifas Online</div>
        </div>
      </div>
      <h1>Algo saiu do eixo</h1>
      <p>${escapeHtml(message || "Não foi possível carregar esta página agora.")}</p>
      <a href="/">Voltar ao início</a>
      <small>Código ${status}</small>
    </main>
  </body>
</html>`;
}

function escapeHtml(value: string) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}
