import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { ArrowRight, MessageSquare, Wallet, Layers, Cpu } from "lucide-react";
import { Link } from "wouter";

export default function Landing() {
  return (
    <div className="min-h-screen bg-background relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden z-0">
        <div className="absolute -top-40 -left-40 w-96 h-96 bg-primary/20 rounded-full blur-[100px]" />
        <div className="absolute top-40 right-0 w-[500px] h-[500px] bg-purple-500/10 rounded-full blur-[120px]" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-16">
        <div className="text-center space-y-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <h1 className="text-5xl md:text-7xl font-bold font-display tracking-tight text-white mb-6">
              The only <span className="text-gradient">Super App</span><br />
              you'll ever need.
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto mb-10">
              Chat, crypto, cloud computing, and mini-apps. All unified in a single, beautiful interface.
            </p>
            
            <div className="flex justify-center gap-4">
              <a href="/api/login">
                <Button size="lg" className="rounded-full px-8 h-14 text-lg gap-2 shadow-lg shadow-primary/25">
                  Get Started <ArrowRight className="w-5 h-5" />
                </Button>
              </a>
              <Button variant="outline" size="lg" className="rounded-full px-8 h-14 text-lg">
                Learn More
              </Button>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mt-20"
          >
            {[
              { icon: MessageSquare, title: "Smart Chat", desc: "AI-powered messaging with streaming responses." },
              { icon: Wallet, title: "Web3 Wallet", desc: "Manage crypto assets and view market data." },
              { icon: Layers, title: "Mini Apps", desc: "Extensible ecosystem of utility applications." },
              { icon: Cpu, title: "Cloud VM", desc: "Provision and manage virtual machines instantly." }
            ].map((feature, i) => (
              <div key={i} className="glass-card p-6 rounded-3xl text-left hover:-translate-y-2 transition-transform duration-300">
                <div className="w-12 h-12 bg-white/5 rounded-2xl flex items-center justify-center mb-4 text-primary">
                  <feature.icon className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-bold mb-2">{feature.title}</h3>
                <p className="text-sm text-muted-foreground">{feature.desc}</p>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
      
      {/* Hero Image Mockup Area */}
      <div className="max-w-6xl mx-auto px-4 mt-10 relative z-10">
        <div className="rounded-t-3xl bg-card border border-white/10 p-2 shadow-2xl overflow-hidden aspect-video relative">
          {/* Mock UI showing dashboard */}
          <div className="absolute inset-0 bg-background/50 backdrop-blur-sm flex items-center justify-center">
            <div className="text-center">
              <h3 className="text-2xl font-bold text-white mb-2">Ready to experience the future?</h3>
              <a href="/api/login">
                <Button className="rounded-full">Login with Replit</Button>
              </a>
            </div>
          </div>
          {/* Abstract placeholder for app screenshot */}
          <div className="w-full h-full bg-gradient-to-br from-gray-900 to-black rounded-xl border border-white/5 opacity-50" />
        </div>
      </div>
    </div>
  );
}
