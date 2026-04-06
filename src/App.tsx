import { Navbar } from './components/Navbar'
import { BentoHero } from './components/BentoHero'
import { NewsSection } from './components/NewsSection'
import { Sidebar } from './components/Sidebar'
import { motion, useScroll, useSpring } from 'framer-motion'

function App() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  return (
    <div className="min-h-screen bg-background text-foreground selection:bg-primary/30 scroll-smooth">
      {/* Scroll Progress Bar */}
      <motion.div 
        className="fixed top-0 left-0 right-0 h-1 bg-primary z-[60] origin-left"
        style={{ scaleX }}
      />

      {/* Navigation */}
      <Navbar />

      <main>
        {/* Hero Section */}
        <BentoHero />

        {/* Content Section */}
        <section className="bg-background relative -mt-6 rounded-t-[2.5rem] z-10">
           <div className="container mx-auto px-4 py-16 grid grid-cols-1 lg:grid-cols-4 gap-8">
              <NewsSection />
              <Sidebar />
           </div>
        </section>

        {/* Footer */}
        <footer className="border-t border-white/5 bg-surface py-24 relative overflow-hidden">
           <div className="container mx-auto px-4 relative z-10 flex flex-col lg:flex-row justify-between gap-12">
              <div className="lg:w-1/3">
                 <div className="flex items-center gap-2 mb-8 group cursor-pointer">
                    <div className="w-8 h-8 bg-primary rounded-sm flex items-center justify-center rotate-45 group-hover:rotate-0 transition-all duration-500">
                      <span className="text-background font-black -rotate-45 group-hover:rotate-0 transition-all">3D</span>
                    </div>
                    <span className="text-xl font-black tracking-tighter text-foreground group-hover:glow-cyan transition-all">
                      3DM<span className="text-primary italic">GAME</span>
                    </span>
                 </div>
                 <p className="text-foreground/40 text-sm leading-relaxed max-w-sm">
                   这里是你最值得信赖的单机游戏门户站。我们提供最新的全球游戏资讯、攻略、下载以及最具活力的玩家社区。
                 </p>
              </div>

              <div className="flex flex-wrap gap-16">
                 <div>
                    <h4 className="text-xs font-black uppercase tracking-widest text-foreground/80 mb-6 underline decoration-primary decoration-2 underline-offset-8">
                       单机游戏
                    </h4>
                    <ul className="space-y-4 text-xs font-medium text-foreground/40">
                       <li className="hover:text-primary transition-colors cursor-pointer">动作冒险</li>
                       <li className="hover:text-primary transition-colors cursor-pointer">角色扮演</li>
                       <li className="hover:text-primary transition-colors cursor-pointer">策略战术</li>
                       <li className="hover:text-primary transition-colors cursor-pointer">体育竞速</li>
                    </ul>
                 </div>
                 <div>
                    <h4 className="text-xs font-black uppercase tracking-widest text-foreground/80 mb-6 underline decoration-secondary decoration-2 underline-offset-8">
                       游戏社区
                    </h4>
                    <ul className="space-y-4 text-xs font-medium text-foreground/40">
                       <li className="hover:text-secondary transition-colors cursor-pointer">综合讨论</li>
                       <li className="hover:text-secondary transition-colors cursor-pointer">资源分享</li>
                       <li className="hover:text-secondary transition-colors cursor-pointer">技术求助</li>
                       <li className="hover:text-secondary transition-colors cursor-pointer">汉化补丁</li>
                    </ul>
                 </div>
              </div>
           </div>

           <div className="container mx-auto px-4 mt-24 pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4">
               <span className="text-[10px] font-mono text-foreground/20 uppercase tracking-widest">
                  © 2026 3DMGAME. ALL RIGHTS RESERVED. // SYSTEM DESIGN BY ANTIGRAVITY
               </span>
               <div className="flex gap-6 uppercase text-[10px] font-black tracking-widest text-foreground/30">
                  <a href="#" className="hover:text-primary transition-colors">隐私政策</a>
                  <a href="#" className="hover:text-primary transition-colors">用户协议</a>
                  <a href="#" className="hover:text-primary transition-colors">联系我们</a>
               </div>
           </div>
        </footer>
      </main>

      {/* Decorative Scanlines Overlay */}
      <div className="fixed inset-0 pointer-events-none opacity-[0.03] z-[100] bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.25)_50%),linear-gradient(90deg,rgba(255,0,0,0.06),rgba(0,255,0,0.02),rgba(0,0,255,0.06))] bg-[length:100%_4px,3px_100%]"></div>
    </div>
  )
}

export default App
