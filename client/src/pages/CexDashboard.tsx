import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { TrendingUp, ArrowUpRight, ArrowDownRight, Globe, DollarSign, BarChart2 } from "lucide-react";
import { ResponsiveContainer, AreaChart, Area, Tooltip, XAxis, YAxis } from "recharts";

const marketData = [
  { time: "00:00", price: 42000 },
  { time: "04:00", price: 42500 },
  { time: "08:00", price: 41800 },
  { time: "12:00", price: 43200 },
  { time: "16:00", price: 42900 },
  { time: "20:00", price: 44000 },
  { time: "23:59", price: 43800 },
];

const topGainers = [
  { symbol: "SOL", price: "$145.20", change: "+12.5%", color: "text-green-500" },
  { symbol: "DOT", price: "$7.45", change: "+8.2%", color: "text-green-500" },
  { symbol: "AVAX", price: "$35.12", change: "+5.1%", color: "text-green-500" },
];

export default function CexDashboard() {
  return (
    <div className="p-4 md:p-8 space-y-6 max-w-7xl mx-auto">
      <div className="flex items-center justify-between mb-4">
        <h1 className="text-3xl font-bold flex items-center gap-2">
          <Globe className="w-8 h-8 text-primary" /> CEX Dashboard
        </h1>
        <div className="flex gap-2">
          <div className="bg-green-500/10 text-green-500 px-3 py-1 rounded-full text-xs font-bold">Market Open</div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="md:col-span-2">
          <CardHeader className="flex flex-row items-center justify-between gap-1 space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">BTC/USDT Price Action</CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">$43,800.00</div>
            <p className="text-xs text-green-500 flex items-center gap-1">
              <ArrowUpRight className="w-3 h-3" /> +4.2% today
            </p>
            <div className="h-[200px] mt-4">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={marketData}>
                  <defs>
                    <linearGradient id="colorPrice" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="hsl(var(--primary))" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="hsl(var(--primary))" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <Tooltip 
                    contentStyle={{ backgroundColor: 'hsl(var(--card))', border: '1px solid hsl(var(--border))' }}
                  />
                  <Area type="monotone" dataKey="price" stroke="hsl(var(--primary))" fillOpacity={1} fill="url(#colorPrice)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-sm font-medium">Top Gainers</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {topGainers.map((coin) => (
              <div key={coin.symbol} className="flex items-center justify-between p-3 rounded-lg bg-muted/50">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center font-bold text-xs">{coin.symbol[0]}</div>
                  <span className="font-bold">{coin.symbol}</span>
                </div>
                <div className="text-right">
                  <div className="text-sm font-bold">{coin.price}</div>
                  <div className={`text-xs ${coin.change.startsWith('+') ? 'text-green-500' : 'text-red-500'}`}>{coin.change}</div>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center gap-4">
              <div className="p-2 bg-blue-500/10 rounded-lg">
                <BarChart2 className="w-6 h-6 text-blue-500" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">24h Volume</p>
                <h3 className="text-xl font-bold">$1.2B</h3>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center gap-4">
              <div className="p-2 bg-purple-500/10 rounded-lg">
                <DollarSign className="w-6 h-6 text-purple-500" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Market Cap</p>
                <h3 className="text-xl font-bold">$2.4T</h3>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center gap-4">
              <div className="p-2 bg-green-500/10 rounded-lg">
                <TrendingUp className="w-6 h-6 text-green-500" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Dominance</p>
                <h3 className="text-xl font-bold">52.4%</h3>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
