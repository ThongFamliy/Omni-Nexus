import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { api, buildUrl } from "@shared/routes";
import { type InsertVm } from "@shared/schema";

export function useVms() {
  return useQuery({
    queryKey: [api.vms.list.path],
    queryFn: async () => {
      const res = await fetch(api.vms.list.path, { credentials: "include" });
      if (!res.ok) throw new Error("Failed to fetch VMs");
      return api.vms.list.responses[200].parse(await res.json());
    },
  });
}

export function useCreateVm() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (data: Pick<InsertVm, "name" | "specs">) => {
      const validated = api.vms.create.input.parse(data);
      const res = await fetch(api.vms.create.path, {
        method: api.vms.create.method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(validated),
        credentials: "include",
      });
      if (!res.ok) throw new Error("Failed to create VM");
      return api.vms.create.responses[201].parse(await res.json());
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [api.vms.list.path] });
    },
  });
}

export function useVmAction() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({ id, action }: { id: number; action: "start" | "stop" | "restart" }) => {
      const url = buildUrl(api.vms.action.path, { id });
      const res = await fetch(url, {
        method: api.vms.action.method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action }),
        credentials: "include",
      });
      if (!res.ok) throw new Error(`Failed to ${action} VM`);
      return api.vms.action.responses[200].parse(await res.json());
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [api.vms.list.path] });
    },
  });
}
