import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { createRegistration, fetchRegistrations } from "../api/registrations.js";

// Key factory: one place to build keys, so invalidation can't drift out of sync.
export const registrationKeys = {
  all: ["registrations"],
  list: () => [...registrationKeys.all, "list"],
};

export function useRegistrations() {
  return useQuery({ queryKey: registrationKeys.list(), queryFn: fetchRegistrations });
}

export function useCreateRegistration() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: createRegistration,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: registrationKeys.all }),
  });
}
