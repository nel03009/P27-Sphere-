import { corsHeaders, jsonResponse } from "../_shared/cors.ts";

const FUNCTION_NAME = "bulk-assignment-import";

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  const auth = req.headers.get("Authorization");
  if (!auth?.startsWith("Bearer ")) {
    return jsonResponse(
      { error: "JWT required", function: FUNCTION_NAME },
      401,
    );
  }

  const body =
    req.method !== "GET" ? await req.json().catch(() => ({})) : {};

  return jsonResponse(
    {
      stub: true,
      function: FUNCTION_NAME,
      message: "Not implemented — dev stub (JWT check passed at gateway)",
      echo: body,
    },
    501,
  );
});
