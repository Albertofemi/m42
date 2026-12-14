import { z } from "zod";

export const DIVISIONS = ["juniors", "seniors", "masters"];
// Assumed age bands (edit to match your domain): juniors <13, seniors 13-17, masters 18+
const BANDS = { juniors: [0, 12], seniors: [13, 17], masters: [18, 120] };

export function ageFrom(isoDate, today = new Date()) {
  const b = new Date(isoDate);
  let age = today.getFullYear() - b.getFullYear();
  const m = today.getMonth() - b.getMonth();
  if (m < 0 || (m === 0 && today.getDate() < b.getDate())) age--;
  return age;
}

export function suggestDivision(isoDate) {
  const age = ageFrom(isoDate);
  return DIVISIONS.find((d) => age >= BANDS[d][0] && age <= BANDS[d][1]);
}

const registrationFields = z.object({
  playerName: z.string().trim().min(2, "Use at least 2 characters").max(40, "Use at most 40 characters"),
  email: z.email("Enter a valid email, like name@example.com"),
  playerId: z.string().regex(/^\d{6,10}$/, "Player ID is 6 to 10 digits"),
  birthDate: z
    .string()
    .min(1, "Birth date is required")
    .refine((v) => !Number.isNaN(Date.parse(v)) && new Date(v) <= new Date(), "Birth date can't be in the future"),
  division: z.enum(DIVISIONS, { error: "Choose a division" }),
  acceptRules: z.boolean().refine((v) => v, "You must accept the rules to register"),
});

// Form schema: the fields plus the cross-field rule (age must fit the division).
export const registrationSchema = registrationFields.refine(
  ({ birthDate, division }) => {
    const band = BANDS[division];
    if (!band) return true;
    const age = ageFrom(birthDate);
    return age >= band[0] && age <= band[1];
  },
  { message: "Your age doesn't fit this division", path: ["division"] },
);

// What we send to the API: same rules, minus acceptRules (parse strips unknown keys).
export const newRegistrationSchema = registrationFields.omit({ acceptRules: true });

// What the API must send back. Checked with safeParse in api/registrations.js (bonus).
export const registrationRecordSchema = newRegistrationSchema.extend({
  id: z.string().min(1),
  createdAt: z.iso.datetime(),
});
