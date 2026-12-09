
import { getSession } from "@/lib/authentication";

const BASE_URL_SPRING = process.env.NEXT_PUBLIC_API_TRANSACCIONAL_URL ?? "http://localhost:8085";
const BASE_URL_NODE = process.env.BASE_URL_NODE ?? "http://localhost:3030";

export async function fetchServer(
  endpoint,
  { method = "GET", body = null, params = {} } = {},
  type_api = "express"

) {
  const session = await getSession();
  const token = session?.access_token;

  const base = endpoint.startsWith("http")
    ? endpoint
    : type_api === "express"
      ? `${BASE_URL_NODE}${endpoint}`
      : `${BASE_URL_SPRING}${endpoint}`;
  const url = Object.keys(params).length
    ? `${base}?${new URLSearchParams(params).toString()}`
    : base;
  const isFormData = typeof FormData !== "undefined" && body instanceof FormData;
  const response = await fetch(url, {
    method,
    headers: {
      ...(!isFormData ? { "Content-Type": "application/json" } : {}),
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    },
    ...(body !== null ? { body: isFormData ? body : JSON.stringify(body) } : {}),
    cache: "no-store",
  });

  let json = null;
  try {
    json = await response.json();
  } catch {
    json = null;
  }

  return {
    ok: response.ok,
    status: response.status,
    data: json?.data ?? json,
    message: json?.message ?? "",
    error: !response.ok,
  };
}
