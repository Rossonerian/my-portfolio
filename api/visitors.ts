import { createHash } from "node:crypto";

interface ApiRequest {
  method?: string;
  headers: Record<string, string | string[] | undefined>;
}

interface ApiResponse {
  status(code: number): ApiResponse;
  setHeader(name: string, value: string): void;
  json(body: unknown): void;
}

function getHeader(
  headers: Record<string, string | string[] | undefined>,
  key: string,
): string {
  const value = headers[key] ?? headers[key.toLowerCase()];
  if (Array.isArray(value)) {
    return value[0] ?? "";
  }
  return value ?? "";
}

function getClientIp(
  headers: Record<string, string | string[] | undefined>,
): string {
  const forwarded = getHeader(headers, "x-forwarded-for");
  if (forwarded) {
    return forwarded.split(",")[0]?.trim() ?? "unknown";
  }
  return getHeader(headers, "x-real-ip") || "unknown";
}

function buildDailyVisitorHash(
  ip: string,
  userAgent: string,
  date: string,
  salt: string,
): string {
  return createHash("sha256")
    .update(`${salt}:${date}:${ip}:${userAgent}`)
    .digest("hex");
}

async function callSupabaseRpc(
  supabaseUrl: string,
  serviceRoleKey: string,
  fnName: string,
  body: Record<string, unknown>,
): Promise<number | null> {
  const baseUrl = supabaseUrl.replace(/\/+$/, "");
  const response = await fetch(`${baseUrl}/rest/v1/rpc/${fnName}`, {
    method: "POST",
    headers: {
      apikey: serviceRoleKey,
      Authorization: `Bearer ${serviceRoleKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify(body),
  });

  if (!response.ok) {
    return null;
  }

  const data = (await response.json()) as unknown;
  return typeof data === "number" ? data : null;
}

export default async function handler(
  req: ApiRequest,
  res: ApiResponse,
): Promise<void> {
  const supabaseUrl = process.env.SUPABASE_URL;
  const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

  if (!supabaseUrl || !serviceRoleKey) {
    res.setHeader("Cache-Control", "no-store");
    res.status(200).json({ enabled: false });
    return;
  }

  if (req.method !== "GET" && req.method !== "POST") {
    res.status(405).json({ error: "Method not allowed" });
    return;
  }

  try {
    if (req.method === "POST") {
      const salt = process.env.VISITOR_SALT ?? "portfolio-visitor-default-salt";
      const ip = getClientIp(req.headers);
      const userAgent = getHeader(req.headers, "user-agent") || "unknown";
      const visitDate = new Date().toISOString().slice(0, 10);
      const visitorHash = buildDailyVisitorHash(ip, userAgent, visitDate, salt);

      const count = await callSupabaseRpc(
        supabaseUrl,
        serviceRoleKey,
        "record_visit",
        { p_hash: visitorHash, p_date: visitDate },
      );

      if (count === null) {
        res.status(200).json({ enabled: false });
        return;
      }

      res.setHeader("Cache-Control", "no-store");
      res.status(200).json({ enabled: true, count });
      return;
    }

    const count = await callSupabaseRpc(
      supabaseUrl,
      serviceRoleKey,
      "get_visitor_count",
      {},
    );

    if (count === null) {
      res.status(200).json({ enabled: false });
      return;
    }

    res.setHeader("Cache-Control", "s-maxage=60, stale-while-revalidate=300");
    res.status(200).json({ enabled: true, count });
  } catch {
    res.status(200).json({ enabled: false });
  }
}
