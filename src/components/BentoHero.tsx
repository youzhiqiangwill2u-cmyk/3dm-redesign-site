import React from 'react';
import { TrendingUp, Play, Clock, ChevronRight } from 'lucide-react';
import { cn } from '../lib/utils';
import { motion } from 'framer-motion';

export const BentoHero = () => {
  return (
    <section className="pt-24 pb-12 px-4 cyber-grid min-h-[80vh] flex items-center">
      <div className="container mx-auto grid grid-cols-1 lg:grid-cols-4 gap-6">
        
        {/* Main Feature - Largest Block */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="lg:col-span-3 lg:row-span-2 group relative overflow-hidden border-cyber bg-surface aspect-video lg:aspect-auto min-h-[400px]"
        >
          {/* Image Placeholder - fallback to gradient if hero.png missing */}
          <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-secondary/20 group-hover:scale-110 transition-transform duration-700">
             <img src="/hero.png" className="w-full h-full object-cover opacity-70 group-hover:opacity-100 transition-opacity" alt="Main Game" 
                  onError={(e) => (e.currentTarget.style.display = 'none')} />
          </div>
          
          <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent opacity-90"></div>
          
          <div className="absolute bottom-0 left-0 p-8 w-full">
            <div className="flex items-center gap-2 mb-4">
              <span className="px-3 py-1 bg-primary text-background text-xs font-black uppercase tracking-widest">头条大作</span>
              <span className="flex items-center gap-1 text-primary text-xs font-bold uppercase tracking-widest">
                <TrendingUp size={14} /> 热门
              </span>
            </div>
            <h1 className="text-4xl md:text-6xl font-black text-foreground mb-4 tracking-tighter leading-none glow-cyan">
              《赛博朋克 2077》<br />全新资料片震撼公布
            </h1>
            <p className="text-foreground/60 max-w-xl mb-6 font-medium">
              夜之城的边缘正在扩张。夜之城最黑暗的一面即将在今年秋天拉开帷幕，玩家将重返那个动荡不安的近未来世界。
            </p>
            <div className="flex flex-wrap gap-4">
              <button className="bg-primary text-background font-black px-8 py-3 rounded-sm flex items-center gap-2 border-cyber hover:scale-105 transition-transform cursor-pointer">
                <Play size={20} fill="currentColor" />
                立即观看预告
              </button>
              <button className="bg-transparent text-foreground font-black px-8 py-3 border border-white/20 hover:border-primary hover:text-primary transition-all rounded-sm flex items-center gap-2 border-cyber cursor-pointer">
                查看详情
                <ChevronRight size={20} />
              </button>
            </div>
          </div>
        </motion.div>

        {/* Small Block 1 */}
        <motion.div 
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.1 }}
          className="lg:col-span-1 border-cyber bg-surface p-6 flex flex-col justify-between group hover:bg-primary/5 transition-colors"
        >
          <div>
            <div className="flex items-center justify-between mb-6">
              <span className="text-secondary font-black text-xs uppercase tracking-widest">硬件评测</span>
              <Clock size={14} className="text-foreground/40" />
            </div>
            <h3 className="text-xl font-bold text-foreground group-hover:text-primary transition-colors">
              RTX 5090 性能解禁：这是人类目前最强游戏卡？
            </h3>
          </div>
          <div className="mt-8">
             <div className="w-full h-32 bg-secondary/10 border-cyber overflow-hidden">
                <div className="w-full h-full bg-gradient-to-tr from-secondary/20 to-transparent group-hover:translate-x-full transition-transform duration-1000"></div>
             </div>
          </div>
        </motion.div>

        {/* Small Block 2 */}
        <motion.div 
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
          className="lg:col-span-1 border-cyber bg-surface p-6 flex flex-col justify-between group hover:bg-accent/5 transition-colors"
        >
          <div>
            <div className="flex items-center justify-between mb-6">
              <span className="text-accent font-black text-xs uppercase tracking-widest">手游资讯</span>
              <span className="text-foreground/40 text-[10px] font-mono">LIVE // 42K</span>
            </div>
            <h3 className="text-xl font-bold text-foreground group-hover:text-accent transition-colors">
              《绝区零》新版本 1.2 正式上线，凯撒卡池开启
            </h3>
          </div>
          <div className="mt-4 flex items-center gap-2 text-xs font-bold text-foreground/40 uppercase">
             <span>阅读全文</span>
             <div className="h-[1px] flex-1 bg-white/10"></div>
          </div>
        </motion.div>

      </div>
    </section>
  );
};
