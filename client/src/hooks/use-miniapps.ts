import { useQuery } from "@tanstack/react-query";
import { api } from "@shared/routes";

export function useMiniApps() {
  return useQuery({
    queryKey: [api.miniApps.list.path],
    queryFn: async () => {
      const res = await fetch(api.miniApps.list.path, { credentials: "include" });
      if (!res.ok) throw new Error("Failed to fetch mini apps");
      return api.miniApps.list.responses[200].parse(await res.json());
    },
  });
}
