import React from 'react';
import { TrendingUp, Flame, Star, Trophy, Download } from 'lucide-react';
import { cn } from '../lib/utils';

const RankingItem = ({ index, title, rating }: { index: number, title: string, rating: string }) => (
  <div className="flex items-center gap-4 py-3 group cursor-pointer border-b border-white/5 hover:bg-primary/5 px-2 transition-all">
     <div className={cn("w-8 h-8 flex items-center justify-center font-black text-xs border-cyber", 
       index < 3 ? 'bg-primary text-background' : 'bg-surface text-foreground/40'
     )}>
         {index + 1}
     </div>
     <div className="flex-1">
        <h4 className="text-sm font-bold text-foreground group-hover:text-primary truncate transition-colors">{title}</h4>
        <div className="flex items-center gap-2 mt-1">
            <div className="flex gap-0.5">
                {[...Array(5)].map((_, i) => (
                    <Star key={i} size={10} className={i < 4 ? "fill-primary text-primary" : "text-foreground/20"} />
                ))}
            </div>
            <span className="text-[10px] font-mono text-foreground/40 uppercase tracking-widest">{rating} PTS</span>
        </div>
     </div>
  </div>
);

export const Sidebar = () => {
  const games = [
    { title: '黑神话：悟空', rating: '9.8' },
    { title: '赛博朋克 2077', rating: '9.5' },
    { title: '艾尔登法环', rating: '9.4' },
    { title: '怪物猎人：荒野', rating: '9.2' },
    { title: '荒野大镖客：救赎 2', rating: '9.1' },
    { title: '战神：诸神黄昏', rating: '8.9' },
    { title: '生化危机 4：重制版', rating: '8.8' },
    { title: '博德之门 3', rating: '8.7' },
    { title: '最后生还者', rating: '8.5' },
    { title: '刺客信条：幻景', rating: '8.2' },
  ];

  return (
    <aside className="lg:col-span-1 space-y-12">
      {/* Popular Ranking */}
      <div className="border border-white/10 bg-surface/30 p-6 border-cyber">
         <div className="flex items-center justify-between mb-8 pb-4 border-b border-white/10">
            <h3 className="text-sm font-black uppercase tracking-[0.2em] text-foreground flex items-center gap-2">
               <Trophy size={16} className="text-primary" />
               单机排行榜
            </h3>
            <TrendingUp size={14} className="text-primary opacity-50" />
         </div>
         <div className="space-y-1">
            {games.map((game, i) => (
                <RankingItem key={i} index={i} title={game.title} rating={game.rating} />
            ))}
         </div>
         <button className="w-full mt-6 py-2 text-[10px] font-black uppercase tracking-widest text-primary border border-primary/20 hover:bg-primary/10 transition-all border-cyber cursor-pointer">
             查看完整榜单
         </button>
      </div>

      {/* Recommended Downloads */}
      <div className="border border-white/10 bg-surface/30 p-6 border-cyber relative overflow-hidden group">
         <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
            <Download size={80} />
         </div>
         <h3 className="text-sm font-black uppercase tracking-[0.2em] text-foreground mb-6">
            热门汉化补丁
         </h3>
         <div className="space-y-4">
            {['《心灵杀手 2》LMAO 汉化补丁','《星空》简体中文补丁 v2.5','《模拟人生 4》全家桶汉化'].map((patch, i) => (
                <div key={i} className="group/item cursor-pointer">
                   <p className="text-xs font-medium text-foreground/70 hover:text-primary transition-colors truncate">
                       {patch}
                   </p>
                   <div className="flex items-center justify-between mt-2 text-[10px] font-mono text-foreground/30">
                       <span>UPDATE: 10/24</span>
                       <span className="group-hover/item:text-primary uppercase tracking-widest flex items-center gap-1">
                           <Download size={10} /> 39K
                       </span>
                   </div>
                </div>
            ))}
         </div>
      </div>
    </aside>
  );
};
