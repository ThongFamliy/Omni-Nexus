import { useVms, useCreateVm, useVmAction } from "@/hooks/use-vms";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Terminal, Power, Play, RotateCw, Plus, Cpu, HardDrive, Loader2 } from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";

export default function VmsPage() {
  const { data: vms, isLoading } = useVms();
  const createVm = useCreateVm();
  const vmAction = useVmAction();
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  
  // Form State
  const [name, setName] = useState("");
  const [cpu, setCpu] = useState("2vCPU");
  const [ram, setRam] = useState("4GB");

  const handleCreate = () => {
    createVm.mutate(
      { name, specs: { cpu, ram } },
      {
        onSuccess: () => {
          setIsDialogOpen(false);
          setName("");
        }
      }
    );
  };

  if (isLoading) return <div className="h-screen flex items-center justify-center"><Loader2 className="animate-spin w-8 h-8 text-primary" /></div>;

  return (
    <div className="p-4 md:p-8 max-w-7xl mx-auto pb-24 md:pb-8">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
        <div>
          <h1 className="text-4xl font-display font-bold">Cloud Instances</h1>
          <p className="text-muted-foreground mt-1">Manage your virtual private servers.</p>
        </div>
        
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger asChild>
            <Button size="lg" className="rounded-full shadow-lg shadow-primary/20 gap-2">
              <Plus className="w-5 h-5" /> Deploy Instance
            </Button>
          </DialogTrigger>
          <DialogContent className="bg-card border-white/10 sm:max-w-md">
            <DialogHeader>
              <DialogTitle>Deploy New Instance</DialogTitle>
            </DialogHeader>
            <div className="space-y-4 py-4">
              <div className="space-y-2">
                <Label htmlFor="name">Instance Name</Label>
                <Input id="name" value={name} onChange={e => setName(e.target.value)} placeholder="e.g. production-api" className="bg-white/5 border-white/10" />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>CPU</Label>
                  <Select value={cpu} onValueChange={setCpu}>
                    <SelectTrigger className="bg-white/5 border-white/10"><SelectValue /></SelectTrigger>
                    <SelectContent>
                      <SelectItem value="1vCPU">1 vCPU</SelectItem>
                      <SelectItem value="2vCPU">2 vCPU</SelectItem>
                      <SelectItem value="4vCPU">4 vCPU</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label>Memory</Label>
                  <Select value={ram} onValueChange={setRam}>
                    <SelectTrigger className="bg-white/5 border-white/10"><SelectValue /></SelectTrigger>
                    <SelectContent>
                      <SelectItem value="1GB">1 GB</SelectItem>
                      <SelectItem value="2GB">2 GB</SelectItem>
                      <SelectItem value="4GB">4 GB</SelectItem>
                      <SelectItem value="8GB">8 GB</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <Button 
                onClick={handleCreate} 
                disabled={createVm.isPending} 
                className="w-full mt-4"
              >
                {createVm.isPending ? "Deploying..." : "Deploy Now"}
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
        {vms?.length === 0 ? (
          <div className="col-span-full text-center py-20 border border-dashed border-white/10 rounded-3xl bg-card/30">
            <Cloud className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
            <h3 className="text-xl font-bold">No Active Instances</h3>
            <p className="text-muted-foreground mt-2">Deploy a VM to get started.</p>
          </div>
        ) : (
          vms?.map((vm) => (
            <motion.div
              key={vm.id}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              layout
            >
              <Card className="p-6 rounded-3xl border-white/10 bg-card hover:border-primary/30 transition-all duration-300 shadow-lg shadow-black/10 group">
                <div className="flex justify-between items-start mb-6">
                  <div>
                    <h3 className="text-lg font-bold font-display">{vm.name}</h3>
                    <div className="flex items-center gap-2 mt-1">
                      <div className={cn("w-2 h-2 rounded-full animate-pulse", 
                        vm.status === 'running' ? 'bg-green-500' : 'bg-red-500'
                      )} />
                      <span className="text-xs uppercase tracking-wider text-muted-foreground">{vm.status}</span>
                    </div>
                  </div>
                  <div className="p-2 bg-white/5 rounded-xl text-primary">
                    <Terminal className="w-6 h-6" />
                  </div>
                </div>

                <div className="space-y-3 mb-6">
                  <div className="flex items-center justify-between text-sm p-3 bg-white/5 rounded-xl">
                    <div className="flex items-center gap-2 text-muted-foreground">
                      <Cpu className="w-4 h-4" /> CPU
                    </div>
                    <span className="font-mono font-bold">{(vm.specs as any)?.cpu || "2vCPU"}</span>
                  </div>
                  <div className="flex items-center justify-between text-sm p-3 bg-white/5 rounded-xl">
                    <div className="flex items-center gap-2 text-muted-foreground">
                      <HardDrive className="w-4 h-4" /> RAM
                    </div>
                    <span className="font-mono font-bold">{(vm.specs as any)?.ram || "4GB"}</span>
                  </div>
                </div>

                <div className="flex gap-2">
                  {vm.status === 'stopped' ? (
                    <Button 
                      onClick={() => vmAction.mutate({ id: vm.id, action: "start" })}
                      disabled={vmAction.isPending}
                      variant="outline"
                      className="flex-1 bg-green-500/10 text-green-500 border-green-500/20 hover:bg-green-500/20"
                    >
                      <Play className="w-4 h-4 mr-2" /> Start
                    </Button>
                  ) : (
                    <Button 
                      onClick={() => vmAction.mutate({ id: vm.id, action: "stop" })}
                      disabled={vmAction.isPending}
                      variant="outline"
                      className="flex-1 bg-red-500/10 text-red-500 border-red-500/20 hover:bg-red-500/20"
                    >
                      <Power className="w-4 h-4 mr-2" /> Stop
                    </Button>
                  )}
                  <Button 
                    variant="outline"
                    className="aspect-square p-0 border-white/10"
                    onClick={() => vmAction.mutate({ id: vm.id, action: "restart" })}
                  >
                    <RotateCw className="w-4 h-4" />
                  </Button>
                </div>
              </Card>
            </motion.div>
          ))
        )}
      </div>
    </div>
  );
}
