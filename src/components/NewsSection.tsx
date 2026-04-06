import React from 'react';
import { Eye, MessageCircle, Share2, ArrowRight } from 'lucide-react';
import { cn } from '../lib/utils';
import { motion } from 'framer-motion';

const NewsCard = ({ index }: { index: number }) => {
  const news = [
    { title: '《星空》本体与 DLC 实测，贝塞斯达的自救之路', category: '单机', author: '3DM-测试', date: '12:45', views: '2.5w', comments: '124' },
    { title: '索尼 PS5 Pro 正式公布：性能翻倍，价格也翻倍了', category: '硬件', author: '硬件君', date: '11:20', views: '15w', comments: '840' },
    { title: '《使命召唤：黑色行动 6》BETA 测试表现惊人', category: '单机', author: '编辑部', date: '09:12', views: '4.8w', comments: '35' },
    { title: 'Steam 秋季特卖即将来袭，愿望单要爆炸了', category: '平台', author: '打折哥', date: '昨天', views: '1.2w', comments: '18' },
    { title: '《怪物猎人：荒野》公开最新预告，新龙族登场', category: '单机', author: '大金龙', date: '昨天', views: '9.5w', comments: '210' },
  ];

  const item = news[index % news.length];

  return (
    <motion.div 
      initial={{ opacity: 0, y: 10 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="group flex flex-col sm:flex-row gap-6 p-4 border border-white/5 hover:border-primary/30 bg-surface/50 hover:bg-primary/5 transition-all duration-300 rounded-sm cursor-pointer border-cyber"
    >
      <div className="w-full sm:w-48 aspect-video overflow-hidden border-cyber relative">
         <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-transparent group-hover:scale-110 transition-transform duration-700"></div>
         {/* Simple color block for placeholder */}
         <div className={cn("w-full h-full", 
           item.category === '单机' ? 'bg-primary/20' : 
           item.category === '硬件' ? 'bg-secondary/20' : 'bg-accent/20'
         )}></div>
         <div className="absolute top-2 left-2 px-2 py-0.5 bg-background border-cyber text-[10px] font-black tracking-widest text-primary uppercase">
            {item.category}
         </div>
      </div>
      <div className="flex-1 flex flex-col justify-between py-1">
         <div>
            <h3 className="text-xl font-bold group-hover:text-primary transition-colors leading-snug mb-3">
               {item.title}
            </h3>
            <div className="flex items-center gap-4 text-xs font-medium text-foreground/40">
               <span className="text-foreground/60">{item.author}</span>
               <span className="flex items-center gap-1"><Eye size={12} /> {item.views}</span>
               <span className="flex items-center gap-1"><MessageCircle size={12} /> {item.comments}</span>
            </div>
         </div>
         <div className="flex items-center justify-between mt-6 lg:mt-0">
             <span className="font-mono text-[10px] text-foreground/30 uppercase tracking-widest">PUBLISHED AT {item.date}</span>
             <button className="p-1 opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all text-primary">
                 <ArrowRight size={18} />
             </button>
         </div>
      </div>
    </motion.div>
  );
};

export const NewsSection = () => {
  return (
    <div className="lg:col-span-3 space-y-6">
      <div className="flex items-center justify-between mb-8 border-b border-white/10 pb-4">
         <h2 className="text-2xl font-black text-foreground flex items-center gap-3 tracking-tighter">
            <span className="w-1.5 h-6 bg-primary"></span>
            最新资讯
         </h2>
         <div className="flex gap-4">
            {['全部', '网游', '手游', '原创'].map((tab) => (
                <button key={tab} className="text-xs font-black uppercase tracking-widest text-foreground/40 hover:text-primary transition-colors cursor-pointer">
                    {tab}
                </button>
            ))}
         </div>
      </div>

      {[...Array(6)].map((_, i) => (
        <NewsCard key={i} index={i} />
      ))}

      <button className="w-full py-4 bg-surface text-foreground font-black text-xs uppercase tracking-widest border border-white/10 hover:border-primary/50 hover:bg-primary/5 transition-all mb-12 border-cyber">
          加载更多资讯
      </button>
    </div>
  );
};
