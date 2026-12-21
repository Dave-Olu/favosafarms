import { createSupabasePublicClient } from "../../../lib/supabase/server";
import { isSupabaseConfigured } from "../../../lib/supabase/env";

const productSlugPattern = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

export async function POST(request: Request) {
  let payload: unknown;

  try {
    payload = await request.json();
  } catch {
    return Response.json({ error: "Request body must be valid JSON." }, { status: 400 });
  }

  if (
    typeof payload !== "object" ||
    payload === null ||
    !("slug" in payload) ||
    typeof payload.slug !== "string" ||
    !productSlugPattern.test(payload.slug)
  ) {
    return Response.json({ error: "A valid product slug is required." }, { status: 400 });
  }

  if (!isSupabaseConfigured()) {
    return Response.json({ error: "Product view tracking is not configured." }, { status: 503 });
  }

  const { data, error } = await createSupabasePublicClient().rpc("record_product_view", {
    p_slug: payload.slug,
  });

  if (error) {
    if (error.code === "PGRST202") {
      console.warn("Product view tracking migration has not been applied:", error);
      return Response.json(
        { error: "Product view tracking migration has not been applied." },
        { status: 503 },
      );
    }
    console.error("Could not record product view:", error);
    return Response.json({ error: "Could not record product view." }, { status: 500 });
  }

  if (!data) {
    return Response.json({ error: "Product was not found." }, { status: 404 });
  }

  return Response.json({ recorded: true });
}
