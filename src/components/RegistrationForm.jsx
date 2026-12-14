import { useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { DIVISIONS, registrationSchema, suggestDivision } from "../schemas/registration.js";
import { useCreateRegistration } from "../hooks/useRegistrations.js";
import Field from "./Field.jsx";

const defaultValues = {
  playerName: "",
  email: "",
  playerId: "",
  birthDate: "",
  division: "",
  acceptRules: false,
};

export default function RegistrationForm() {
  const {
    register,
    control,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({ resolver: zodResolver(registrationSchema), defaultValues, mode: "onTouched" });

  const birthDate = useWatch({ control, name: "birthDate" });
  const suggested = birthDate ? suggestDivision(birthDate) : null;

  const { mutate, isPending, isError, isSuccess, error } = useCreateRegistration();

  const onSubmit = (values) => mutate(values, { onSuccess: () => reset(defaultValues) });

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate aria-busy={isPending}>
      <h2>Register</h2>
      <Field label="Player name" autoComplete="name" error={errors.playerName} {...register("playerName")} />
      <Field label="Email" type="email" autoComplete="email" error={errors.email} {...register("email")} />
      <Field label="Player ID" inputMode="numeric" error={errors.playerId} {...register("playerId")} />
      <Field label="Birth date" type="date" error={errors.birthDate} {...register("birthDate")} />
      {suggested && <p className="hint">At that age you'd play in {suggested}.</p>}
      <Field label="Division" as="select" error={errors.division} {...register("division")}>
        <option value="">Choose a division</option>
        {DIVISIONS.map((d) => (
          <option key={d} value={d}>
            {d}
          </option>
        ))}
      </Field>
      <Field label="I accept the tournament rules" type="checkbox" error={errors.acceptRules} {...register("acceptRules")} />

      <button type="submit" disabled={isPending}>
        {isPending ? "Registering…" : "Register"}
      </button>
      {isError && <p className="banner error" role="alert">{error.message}</p>}
      {isSuccess && <p className="banner ok" role="status">Registered. You're on the list.</p>}
    </form>
  );
}
