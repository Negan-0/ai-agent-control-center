import { NextRequest, NextResponse } from "next/server";
import { createSupabaseServerClient } from "@/lib/supabase/server";

function jsonNoStore(body: unknown, status = 200) {
  return NextResponse.json(body, {
    status,
    headers: {
      "Cache-Control": "no-store",
    },
  });
}

export async function POST(request: NextRequest) {
  // Controllo base contro richieste cross-origin.
  // I controlli CSRF e anti-abuse completi arriveranno nella Fase 1C.
  const origin = request.headers.get("origin");
  
  console.error("BOOTSTRAP ORIGIN CHECK:", {
    origin,
    requestOrigin: request.nextUrl.origin,
    host: request.headers.get("host"),
  });

  if (
    origin &&
    new URL(origin).host !== request.headers.get("host")
  ) {
    return jsonNoStore(
      { error: "ORIGIN_NOT_ALLOWED" },
      403,
    );
  }

  const supabase = await createSupabaseServerClient();

  const {
    data: { user: existingUser },
  } = await supabase.auth.getUser();

  let user = existingUser;

  if (!user) {
    const { data, error } = await supabase.auth.signInAnonymously();

    console.error("BOOTSTRAP AUTH:", error?.message);

    if (error || !data.user) {
      return jsonNoStore(
        { error: "ANONYMOUS_SESSION_FAILED" },
        500,
      );
    }

    user = data.user;
  }

  const { data: project, error: workspaceError } = await supabase
    .rpc("bootstrap_workspace")
    .single();

  console.error("BOOTSTRAP WORKSPACE:", workspaceError?.message);

  if (workspaceError || !project) {
    return jsonNoStore(
      { error: "WORKSPACE_BOOTSTRAP_FAILED" },
      500,
    );
  }

  return jsonNoStore({
    guest: Boolean(user.is_anonymous),
    project,
  });
}
