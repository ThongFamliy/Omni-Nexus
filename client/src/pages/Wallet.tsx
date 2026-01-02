import { useWallet, useCreateWallet } from "@/hooks/use-wallet";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card } from "@/components/ui/card";
import { ArrowUpRight, ArrowDownLeft, Wallet as WalletIcon, Copy, TrendingUp } from "lucide-react";
import { motion } from "framer-motion";
import { LineChart, Line, ResponsiveContainer, Tooltip, XAxis } from "recharts";
import { Loader2 } from "lucide-react";

// Fake data for the chart
const chartData = [
  { name: "Mon", value: 4000 },
  { name: "Tue", value: 3000 },
  { name: "Wed", value: 5000 },
  { name: "Thu", value: 2780 },
  { name: "Fri", value: 1890 },
  { name: "Sat", value: 2390 },
  { name: "Sun", value: 3490 },
];

export default function WalletPage() {
  const { data: wallet, isLoading } = useWallet();
  const createWallet = useCreateWallet();

  if (isLoading) {
    return <div className="h-screen flex items-center justify-center"><Loader2 className="animate-spin w-8 h-8 text-primary" /></div>;
  }

  if (!wallet) {
    return (
      <div className="h-screen flex flex-col items-center justify-center text-center p-6">
        <div className="w-24 h-24 bg-primary/20 rounded-full flex items-center justify-center mb-6">
          <WalletIcon className="w-12 h-12 text-primary" />
        </div>
        <h1 className="text-3xl font-display font-bold mb-4">No Wallet Found</h1>
        <p className="text-muted-foreground max-w-md mb-8">
          Create a secure Web3 wallet to manage your assets, view tokens, and interact with the blockchain.
        </p>
        <Button 
          size="lg" 
          onClick={() => createWallet.mutate()} 
          disabled={createWallet.isPending}
          className="rounded-full px-8 shadow-lg shadow-primary/20"
        >
          {createWallet.isPending ? "Creating..." : "Create Wallet"}
        </Button>
      </div>
    );
  }

  return (
    <div className="p-4 md:p-8 space-y-8 max-w-7xl mx-auto pb-24 md:pb-8">
      {/* Header Card */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="lg:col-span-2 relative overflow-hidden rounded-3xl bg-gradient-to-br from-primary to-purple-600 p-8 text-white shadow-2xl shadow-primary/20"
        >
          {/* Background decoration */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl -mr-16 -mt-16" />
          
          <div className="relative z-10">
            <div className="flex justify-between items-start mb-8">
              <div>
                <p className="text-white/70 font-medium mb-1">Total Balance</p>
                <h1 className="text-4xl md:text-5xl font-display font-bold">{wallet.balance} {wallet.currency}</h1>
              </div>
              <div className="px-3 py-1 bg-white/20 backdrop-blur-md rounded-full text-xs font-medium">
                +2.4% (24h)
              </div>
            </div>

            <div className="flex gap-4">
              <Button variant="secondary" className="rounded-xl flex-1 h-12 bg-white/20 hover:bg-white/30 text-white border-0">
                <ArrowUpRight className="w-5 h-5 mr-2" /> Send
              </Button>
              <Button variant="secondary" className="rounded-xl flex-1 h-12 bg-white/20 hover:bg-white/30 text-white border-0">
                <ArrowDownLeft className="w-5 h-5 mr-2" /> Receive
              </Button>
            </div>

            {wallet.mnemonic && (
              <div className="mt-6 p-4 bg-black/20 rounded-xl border border-white/10 backdrop-blur-sm">
                <p className="text-xs text-white/50 mb-2 uppercase tracking-wider font-bold">Recovery Phrase</p>
                <p className="text-sm font-mono text-white/90 break-all">{wallet.mnemonic}</p>
              </div>
            )}

            <div className="mt-8 flex items-center gap-2 text-white/50 text-sm font-mono">
              <span>{wallet.address}</span>
              <Copy className="w-4 h-4 cursor-pointer hover:text-white" />
            </div>
          </div>
        </motion.div>

        {/* Chart Card */}
        <Card className="rounded-3xl p-6 border-white/10 bg-card/50 backdrop-blur-sm flex flex-col justify-between">
          <div className="flex justify-between items-center mb-4">
            <h3 className="font-bold text-lg flex items-center gap-2">
              <TrendingUp className="w-5 h-5 text-green-400" /> Portfolio
            </h3>
          </div>
          <div className="h-48 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={chartData}>
                <Tooltip 
                  contentStyle={{ backgroundColor: '#1e293b', border: 'none', borderRadius: '8px' }}
                  itemStyle={{ color: '#fff' }}
                />
                <Line 
                  type="monotone" 
                  dataKey="value" 
                  stroke="#8b5cf6" 
                  strokeWidth={3} 
                  dot={false} 
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </Card>
      </div>

      {/* Tabs Section */}
      <Tabs defaultValue="tokens" className="w-full">
        <TabsList className="bg-white/5 p-1 rounded-2xl h-14 w-full md:w-auto">
          <TabsTrigger value="tokens" className="rounded-xl h-12 px-6 data-[state=active]:bg-primary">Tokens</TabsTrigger>
          <TabsTrigger value="nfts" className="rounded-xl h-12 px-6 data-[state=active]:bg-primary">NFTs</TabsTrigger>
          <TabsTrigger value="activity" className="rounded-xl h-12 px-6 data-[state=active]:bg-primary">Activity</TabsTrigger>
        </TabsList>
        
        <TabsContent value="tokens" className="mt-6 space-y-4">
          {(wallet.assets as any[] || []).length === 0 ? (
            <div className="text-center py-12 text-muted-foreground border border-dashed border-white/10 rounded-2xl">
              No assets found. Try creating a transaction.
            </div>
          ) : (
            (wallet.assets as any[]).map((asset, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                className="flex items-center justify-between p-4 bg-card rounded-2xl border border-white/5 hover:border-white/10 transition-colors"
              >
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center font-bold">
                    {asset.symbol[0]}
                  </div>
                  <div>
                    <h4 className="font-bold">{asset.symbol}</h4>
                    <p className="text-sm text-muted-foreground">Crypto Asset</p>
                  </div>
                </div>
                <div className="text-right">
                  <div className="font-bold">{asset.amount}</div>
                  <div className="text-sm text-muted-foreground">$0.00</div>
                </div>
              </motion.div>
            ))
          )}
        </TabsContent>
        
        <TabsContent value="nfts">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="aspect-square bg-card rounded-2xl border border-white/10 p-2 group cursor-pointer">
                <div className="w-full h-full rounded-xl bg-white/5 flex items-center justify-center text-muted-foreground group-hover:bg-primary/10 group-hover:text-primary transition-colors">
                  NFT #{i}
                </div>
              </div>
            ))}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
