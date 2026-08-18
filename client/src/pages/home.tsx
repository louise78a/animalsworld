import { motion } from "framer-motion";
import { Copy, Check, TrendingUp, ExternalLink, Flame } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";

import logoImg from "@/assets/animals/g2.png";
import heroImg from "@/assets/animals/hero.jpg";
import featureImg from "@/assets/animals/feature.jpg";
import g1 from "@/assets/animals/g1.png";
import g2 from "@/assets/animals/g2.png";
import g3 from "@/assets/animals/g3.png";
import g4 from "@/assets/animals/g4.png";
import g5 from "@/assets/animals/g5.png";
import g6 from "@/assets/animals/g6.png";

const CA = "6T6APFk43FoZjNXSsBRhMYyVinsntzTGAUpZeP8hpump";
const PUMP_URL = `https://pump.fun/coin/${CA}`;
const DEX_URL = "https://dexscreener.com/solana/6oiwwi9zftvuytuthcprvijfme44shfpo14stpk4gaah";
const COMMUNITY_URL = "https://x.com/i/communities/2018771025542942775";
const READ_MORE_URL = "https://www.instagram.com/p/DcGl_zkBrUV/";
const CREATOR_URL = "https://www.instagram.com/p/DcIIor8qI1Y/";

const galleryItems = [g1, g2, g3, g4, g5, g6];

export default function Home() {
  const { toast } = useToast();
  const [copied, setCopied] = useState(false);

  const copyToClipboard = () => {
    navigator.clipboard.writeText(CA);
    setCopied(true);
    toast({
      title: "Copied!",
      description: "Contract address copied to clipboard.",
      className: "bg-emerald-900 text-white border-none",
    });
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="min-h-screen bg-stone-50 text-stone-900 font-sans flex flex-col selection:bg-emerald-300 selection:text-stone-900">

      <nav className="border-b border-stone-200 bg-stone-100/80 backdrop-blur-md sticky top-0 z-50">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between max-w-6xl">
          <div className="flex items-center gap-2 font-bold text-xl tracking-tight">
            <div className="w-10 h-10 rounded-full overflow-hidden border border-stone-300">
              <img src={logoImg} alt="Animals Logo" className="w-full h-full object-cover" />
            </div>
            <span className="text-stone-900 font-bold tracking-tight text-2xl">$ANIMALS</span>
          </div>
          <div className="hidden md:flex items-center gap-8 text-sm font-medium text-stone-700">
            <a href="#about" className="hover:text-emerald-600 transition-colors">Story</a>
            <a href="#gallery" className="hover:text-emerald-600 transition-colors">Gallery</a>
            <a href="#chart" className="hover:text-emerald-600 transition-colors">Chart</a>
          </div>
          <Button
            className="bg-emerald-600 hover:bg-emerald-500 text-white font-bold rounded-full px-6 h-10 transition-all shadow-lg shadow-emerald-600/20"
            onClick={() => window.open(PUMP_URL, "_blank")}
          >
            Buy $ANIMALS
          </Button>
        </div>
      </nav>

      <main className="flex-1">
        <section className="container mx-auto px-4 py-20 md:py-32 max-w-6xl">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: "easeOut" }}
              className="space-y-8"
            >
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-stone-200 text-stone-900 text-sm font-semibold border border-stone-300">
                <Flame size={16} className="text-emerald-600" />
                <span>The AI Animal Takeover</span>
              </div>

              <h1 className="text-6xl md:text-8xl font-black tracking-tight text-stone-950 leading-[0.9]">
                ANIMALS.
              </h1>

              <div className="text-xl md:text-2xl text-stone-700 leading-relaxed font-light max-w-lg space-y-4">
                <p>
                  We have all been seeing these brainrot <span className="text-emerald-600 font-bold">AI animal designs</span> flooding our feeds for months now.
                </p>
                <p>
                  ChatGPT just joined the trend themselves, posting the exact same style of image on their own official Instagram.
                </p>
              </div>

              <div className="flex flex-wrap gap-3 pt-2">
                <a
                  href={READ_MORE_URL}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-stone-900 text-stone-50 text-sm font-semibold hover:bg-stone-800 transition-colors"
                >
                  <ExternalLink size={14} className="text-emerald-400" />
                  Read more
                </a>
              </div>

              <div className="flex flex-wrap gap-4 pt-4 font-sans">
                <Button
                  className="bg-emerald-600 hover:bg-emerald-500 text-white h-14 px-8 rounded-full text-lg font-bold transition-all shadow-xl shadow-emerald-600/30"
                  onClick={() => window.open(PUMP_URL, "_blank")}
                >
                  Buy Now
                </Button>
                <Button
                  variant="outline"
                  className="bg-stone-50 hover:bg-stone-100 text-stone-900 border-2 border-stone-300 h-14 px-8 rounded-full text-lg font-bold"
                  onClick={() => window.open(DEX_URL, "_blank")}
                >
                  View Chart
                </Button>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
              className="group relative w-full max-w-lg mx-auto aspect-square md:h-auto rounded-xl overflow-hidden shadow-2xl bg-stone-100 border-4 border-white flex items-center justify-center"
            >
               <img
                  src={heroImg}
                  alt="Animal World"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
            </motion.div>
          </div>
        </section>

        <section id="about" className="py-24 bg-stone-100/50 border-t border-stone-200">
          <div className="container mx-auto px-4 max-w-5xl">
            <div className="grid md:grid-cols-2 gap-16 items-center">
               <div className="space-y-8 order-2 md:order-1">
                  <h2 className="text-4xl md:text-5xl font-black tracking-tight text-stone-950">Welcome to Animal World.</h2>
                  <div className="space-y-6 text-lg text-stone-800 leading-relaxed border-l-4 border-emerald-500 pl-6">
                    <p>
                      ChatGPT reached out to the trend's original creator, <strong className="text-stone-950">Numan</strong>, to co-sign and work together on these designs.
                    </p>
                    <p>
                      <strong className="text-stone-950">Numan x ChatGPT.</strong> The universe of these designs is called <strong className="text-stone-950">Animal World</strong>. Fees are all going to the trends creator.
                    </p>
                  </div>
                  <div className="pt-4 font-sans flex flex-wrap gap-4">
                    <a
                      href={CREATOR_URL}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 bg-stone-900 hover:bg-stone-800 text-stone-50 rounded-full px-8 h-12 text-sm font-bold transition-colors"
                    >
                      Creator <ExternalLink size={16} />
                    </a>
                    <Button
                      variant="outline"
                      className="bg-stone-50 hover:bg-stone-100 text-stone-900 border-2 border-stone-300 rounded-full px-8 h-12 gap-2"
                      onClick={() => window.open(COMMUNITY_URL, "_blank")}
                    >
                      Join the Community <ExternalLink size={16} />
                    </Button>
                  </div>
               </div>
               <div className="relative order-1 md:order-2">
                  <div className="rounded-xl overflow-hidden shadow-xl bg-stone-50 border-4 border-white rotate-2 hover:rotate-0 transition-transform duration-500">
                    <img
                      src={featureImg}
                      alt="ChatGPT posting Animal World on Instagram"
                      className="w-full h-full object-cover hover:scale-105 transition-all duration-700"
                    />
                  </div>
               </div>
            </div>
          </div>
        </section>

        <section id="gallery" className="py-24 bg-stone-50">
          <div className="container mx-auto px-4 max-w-7xl">
            <div className="text-center max-w-2xl mx-auto mb-16">
              <h2 className="text-4xl md:text-5xl font-black tracking-tight mb-6 text-stone-950">Gallery</h2>
              <p className="text-stone-700 text-lg italic">The internet cannot stop sharing it.</p>
            </div>

            <div className="columns-1 sm:columns-2 lg:columns-3 gap-6 [column-fill:_balance]">
              {galleryItems.map((src, index) => (
                <motion.div
                  key={index}
                  whileHover={{ y: -5 }}
                  className="mb-6 break-inside-avoid rounded-xl overflow-hidden bg-stone-100 shadow-sm hover:shadow-xl transition-all duration-300 border-4 border-white"
                >
                  <img
                    src={src}
                    alt={`Animal World meme ${index + 1}`}
                    className="w-full h-auto object-cover hover:scale-105 transition-transform duration-500"
                  />
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        <section id="chart" className="py-12 bg-stone-100/50 border-t border-stone-200">
          <div className="container mx-auto px-4 max-w-6xl">
            <div className="flex items-center justify-between mb-8">
              <h2 className="text-3xl font-black tracking-tight text-stone-950">Live Chart</h2>
              <div className="flex gap-2 items-center px-3 py-1 bg-stone-50 rounded-full border border-stone-300">
                <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>
                <span className="text-xs font-bold uppercase tracking-wider text-stone-700 font-sans">Live</span>
              </div>
            </div>

            <div className="bg-stone-50 p-1 rounded-2xl shadow-lg border border-stone-300 h-[600px] overflow-hidden relative">
              <iframe
                src={`https://birdeye.so/tv-widget/${CA}?chain=solana&viewMode=pair&chartInterval=15&chartType=candlestick&chartTimezone=Europe%2FBerlin&chartLeftToolbar=show&theme=dark`}
                className="w-full h-full border-0 rounded-xl"
                title="Birdeye Chart"
              ></iframe>
            </div>
          </div>
        </section>

        <section className="py-12 bg-stone-50 border-t border-stone-200">
          <div className="container mx-auto px-4 max-w-4xl text-center space-y-8">

            <div className="space-y-6">
              <h2 className="text-4xl md:text-6xl font-black tracking-tighter text-stone-950">$ANIMALS</h2>

              <div className="flex flex-wrap justify-center gap-4 font-sans">
                <Button
                  className="bg-emerald-600 hover:bg-emerald-500 text-white h-12 px-8 rounded-full text-lg font-bold gap-2 shadow-lg shadow-emerald-600/20"
                  onClick={() => window.open(PUMP_URL, "_blank")}
                >
                  Pump.fun
                </Button>
                <Button
                  variant="outline"
                  className="bg-stone-50 text-stone-950 border-2 border-stone-300 hover:bg-stone-100 font-bold text-lg px-8 h-12 rounded-full gap-2"
                  onClick={() => window.open(DEX_URL, "_blank")}
                >
                  <TrendingUp className="w-5 h-5" />
                  DexScreener
                </Button>
                <Button
                  variant="outline"
                  className="bg-stone-50 text-stone-950 border-2 border-stone-300 hover:bg-stone-100 font-bold text-lg px-8 h-12 rounded-full gap-2"
                  onClick={() => window.open(COMMUNITY_URL, "_blank")}
                >
                  <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>
                  Community
                </Button>
              </div>

              <div className="pt-8">
                <p className="text-xs text-stone-700 mb-2 font-mono uppercase tracking-widest">Contract Address</p>
                <div
                  className="inline-flex items-center justify-center gap-3 bg-stone-100 px-6 py-4 rounded-2xl border border-stone-300 hover:border-emerald-500 transition-all cursor-pointer group"
                  onClick={copyToClipboard}
                  data-testid="button-copy-ca"
                >
                  <code className="font-mono text-sm md:text-base text-stone-950 break-all group-hover:text-emerald-700 transition-colors">
                    {CA || "..."}
                  </code>
                  <div className="text-stone-700 group-hover:text-emerald-600 transition-colors">
                    {copied ? <Check size={18} /> : <Copy size={18} />}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

      </main>
    </div>
  );
}
