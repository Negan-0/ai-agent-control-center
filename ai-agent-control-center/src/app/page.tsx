import { WorkspaceBootstrap } from "@/components/workspace-bootstrap";

export default function Home() {
  return (
    <div className="app-frame">
      <aside className="side-rail">
        <a className="brand" href="/" aria-label="Control Center home">
          <span className="brand-mark">K//</span>
          <span>CONTROL</span>
        </a>

        <div className="rail-section">
          <span className="rail-label">ENVIRONMENT</span>
          <div className="rail-item rail-item--active">
            <span className="tiny-square" />
            Private workspace
          </div>
        </div>

        <div className="rail-section">
          <span className="rail-label">FOUNDATION</span>
          <div className="rail-item">
            <span className="step-index">01</span>
            Guest perimeter
          </div>
          <div className="rail-item rail-item--muted">
            <span className="step-index">02</span>
            Provider vault
          </div>
          <div className="rail-item rail-item--muted">
            <span className="step-index">03</span>
            Streaming chat
          </div>
        </div>

        <div className="rail-footer">
          <span className="connection-dot" />
          CLOUD CONTROL PLANE
        </div>
      </aside>

      <div className="workspace">
        <header className="top-bar">
          <span>WORKSPACE / INITIALIZATION</span>
          <span className="top-bar__security">RLS ENFORCED</span>
        </header>

        <main className="main-content">
          <div className="intro-grid">
            <section>
              <p className="eyebrow">ZERO FRICTION · PRIVATE BY DEFAULT</p>
              <h1>
                Il tuo spazio.
                <br />
                <span>Nessuna identità richiesta.</span>
              </h1>
              <p className="intro-copy">
                Una sessione ospite isolata viene creata automaticamente. Il
                progetto non è pubblico e non è condiviso con altre sessioni.
              </p>
            </section>

            <div className="coordinate-block" aria-hidden="true">
              <span>SESSION</span>
              <strong>001</strong>
              <small>EU / CLOUD</small>
            </div>
          </div>

          <WorkspaceBootstrap />

          <section className="foundation-notes">
            <article>
              <span>01 / IDENTITY</span>
              <h2>Anonima, non temporanea per errore</h2>
              <p>
                La stessa identità Auth potrà essere collegata a un provider
                OAuth nella Fase 2.
              </p>
            </article>
            <article>
              <span>02 / BOUNDARY</span>
              <h2>Autorizzazione nel database</h2>
              <p>
                La privacy non dipende soltanto dai controlli delle API: è
                applicata anche dalle policy RLS.
              </p>
            </article>
          </section>
        </main>
      </div>
    </div>
  );
}
