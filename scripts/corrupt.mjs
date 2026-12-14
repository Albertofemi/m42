// Demo for the Zod bonus: adds (or removes) a deliberately corrupt record in the API.
//   npm run corrupt        -> add it, then reload the app
//   npm run corrupt:clean  -> remove it
const base = (process.env.VITE_API_URL ?? "").replace(/\/$/, "");
if (!base) {
  console.error("Set VITE_API_URL in .env first.");
  process.exit(1);
}
const NAME = "Corrupt Carl";
const call = (path, init) => fetch(`${base}${path}`, { headers: { "Content-Type": "application/json" }, ...init });

if (process.argv[2] === "clean") {
  const all = await (await call("/registrations")).json();
  for (const r of all.filter((r) => r.playerName === NAME)) await call(`/registrations/${r.id}`, { method: "DELETE" });
  console.log("Corrupt records removed.");
} else {
  const res = await call("/registrations", {
    method: "POST",
    body: JSON.stringify({ playerName: NAME, email: "not-an-email", playerId: 12, birthDate: "2002-05-20", division: "wizard", createdAt: "yesterday" }),
  });
  console.log(res.ok ? "Corrupt record added. Reload the app." : `Failed with status ${res.status}`);
}
