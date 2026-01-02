import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { api, buildUrl } from "@shared/routes";
import type { WalletResponse } from "@shared/schema";

export function useWallet() {
  return useQuery<WalletResponse>({
    queryKey: [api.wallet.get.path],
    queryFn: async () => {
      const res = await fetch(api.wallet.get.path, { credentials: "include" });
      if (res.status === 404) {
        // Handle 404 by returning null or a default empty wallet state handled by UI
        return null;
      }
      if (!res.ok) throw new Error("Failed to fetch wallet");
      return api.wallet.get.responses[200].parse(await res.json());
    },
  });
}

export function useCreateWallet() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async () => {
      const res = await fetch(api.wallet.create.path, {
        method: api.wallet.create.method,
        credentials: "include",
        headers: { "Content-Type": "application/json" },
        body: "{}", // Empty body as per schema
      });
      if (!res.ok) throw new Error("Failed to create wallet");
      return api.wallet.create.responses[201].parse(await res.json());
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [api.wallet.get.path] });
    },
  });
}
