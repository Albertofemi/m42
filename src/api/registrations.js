import { z } from "zod";
import { newRegistrationSchema, registrationRecordSchema } from "../schemas/registration.js";

const BASE_URL = (import.meta.env.VITE_API_URL ?? "").replace(/\/$/, "");

export class ApiError extends Error {
  constructor(message, status) {
    super(message);
    this.name = "ApiError";
    this.status = status;
  }
}

async function request(path, options) {
  if (!BASE_URL) throw new ApiError("VITE_API_URL is not set. Copy .env.example to .env and restart Vite.");
  let res;
  try {
    res = await fetch(`${BASE_URL}${path}`, { headers: { "Content-Type": "application/json" }, ...options });
  } catch {
    throw new ApiError("Can't reach the API. Check your connection and VITE_API_URL.");
  }
  if (res.status === 404) throw new ApiError("API resource not found. It must be called 'registrations'.", 404);
  if (!res.ok) throw new ApiError(`The API answered with status ${res.status}`, res.status);
  return res.json();
}

// Bonus: every record is checked with safeParse. Bad ones are reported, not rendered.
export async function fetchRegistrations() {
  const raw = await request("/registrations");
  if (!Array.isArray(raw)) throw new ApiError("The API returned an unexpected response");
  const valid = [];
  const invalid = [];
  for (const item of raw) {
    const parsed = registrationRecordSchema.safeParse(item);
    if (parsed.success) valid.push(parsed.data);
    else invalid.push({ id: item?.id, report: z.prettifyError(parsed.error) });
  }
  valid.sort((a, b) => b.createdAt.localeCompare(a.createdAt));
  return { valid, invalid };
}

export async function createRegistration(values) {
  const payload = newRegistrationSchema.parse(values);
  const email = payload.email.toLowerCase();

  // Hosted mock APIs don't enforce unique fields, so check against the current list.
  const current = await request("/registrations");
  if (current.some((r) => String(r.email).toLowerCase() === email)) {
    throw new ApiError("That email is already registered", 409);
  }

  const created = await request("/registrations", {
    method: "POST",
    body: JSON.stringify({ ...payload, email, createdAt: new Date().toISOString() }),
  });
  const parsed = registrationRecordSchema.safeParse(created);
  if (!parsed.success) throw new ApiError("The API saved the record but returned it in an unexpected shape");
  return parsed.data;
}
