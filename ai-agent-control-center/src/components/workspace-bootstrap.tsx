"use client";

import { useEffect, useState } from "react";

type BootstrapResponse = {
  guest: boolean;
  project: {
    id: string;
    name: string;
    created_at: string;
  };
};

type State =
  | { status: "loading" }
  | { status: "error" }
  | { status: "ready"; data: BootstrapResponse };

let inFlight: Promise<BootstrapResponse> | null = null;

function bootstrapWorkspace() {
  if (!inFlight) {
    inFlight = fetch("/api/session/bootstrap", {
      method: "POST",
      credentials: "same-origin",
      cache: "no-store",
      headers: {
        "Content-Type": "application/json",
      },
      body: "{}",
    }).then(async (response) => {
      if (!response.ok) {
        throw new Error("Bootstrap failed");
      }

      return (await response.json()) as BootstrapResponse;
    });
  }

  return inFlight;
}

export function WorkspaceBootstrap() {
  const [state, setState] = useState<State>({ status: "loading" });

  useEffect(() => {
    let mounted = true;

    bootstrapWorkspace()
      .then((data) => {
        if (mounted) {
          setState({ status: "ready", data });
        }
      })
      .catch(() => {
        if (mounted) {
          setState({ status: "error" });
        }
      });

    return () => {
      mounted = false;
    };
  }, []);

  if (state.status === "loading") {
    return (
      <div className="session-panel" role="status" aria-live="polite">
        <span className="status-light status-light--pending" />
        <div>
          <strong>Creazione del perimetro privato</strong>
          <p>Sessione crittografica iniziale e workspace in preparazione.</p>
        </div>
      </div>
    );
  }

  if (state.status === "error") {
    return (
      <div className="session-panel session-panel--error" role="alert">
        <span className="status-light status-light--error" />
        <div>
          <strong>Workspace non inizializzato</strong>
          <p>
            Verifica le variabili Supabase e l’attivazione degli Anonymous
            Sign-Ins.
          </p>
          <button
            className="text-button"
            type="button"
            onClick={() => window.location.reload()}
          >
            Riprova il bootstrap →
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="session-panel session-panel--ready" role="status">
      <span className="status-light" />
      <div className="session-panel__content">
        <div className="session-panel__heading">
          <strong>{state.data.project.name}</strong>
          <span>{state.data.guest ? "GUEST SESSION" : "ACCOUNT SESSION"}</span>
        </div>
        <p>
          Sessione attiva. Il progetto è protetto da ownership e Row-Level
          Security.
        </p>
        <code>workspace/{state.data.project.id.slice(0, 8)}</code>
      </div>
    </div>
  );
}
