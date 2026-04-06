import React from 'react';
import { Search, User, Menu, Gamepad2, Laptop, Globe, Smartphone, MessageSquare } from 'lucide-react';
import { cn } from '../lib/utils';

export const Navbar = () => {
  const navItems = [
    { name: '单机游戏', icon: <Gamepad2 size={18} /> },
    { name: '手游资讯', icon: <Smartphone size={18} /> },
    { name: '网络游戏', icon: <Globe size={18} /> },
    { name: '硬件外设', icon: <Laptop size={18} /> },
    { name: '3DM论坛', icon: <MessageSquare size={18} /> },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 h-16 border-b border-primary/20 bg-background/80 backdrop-blur-md">
      <div className="container mx-auto h-full px-4 flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center gap-2 group cursor-pointer">
          <div className="w-8 h-8 bg-primary rounded-sm flex items-center justify-center rotate-45 group-hover:rotate-0 transition-transform duration-500">
            <span className="text-background font-black -rotate-45 group-hover:rotate-0 transition-transform duration-500">3DM</span>
          </div>
          <span className="text-xl font-black tracking-tighter text-foreground group-hover:glow-cyan transition-all">
            3DM<span className="text-primary italic">GAME</span>
          </span>
        </div>

        {/* Desktop Nav */}
        <div className="hidden lg:flex items-center gap-8">
          {navItems.map((item) => (
            <a
              key={item.name}
              href="#"
              className="flex items-center gap-2 text-sm font-medium text-foreground/70 hover:text-primary hover:glow-cyan transition-all"
            >
              {item.icon}
              {item.name}
            </a>
          ))}
        </div>

        {/* Actions */}
        <div className="flex items-center gap-4">
          <button className="p-2 text-foreground/70 hover:text-primary transition-colors cursor-pointer">
            <Search size={20} />
          </button>
          <div className="h-6 w-[1px] bg-white/10 mx-2 hidden sm:block"></div>
          <button className="flex items-center gap-2 bg-primary/10 border border-primary/20 px-4 py-1.5 text-sm font-bold text-primary hover:bg-primary hover:text-background transition-all rounded-sm cursor-pointer border-cyber">
            <User size={18} />
            <span>登录</span>
          </button>
          <button className="lg:hidden p-2 text-foreground">
            <Menu size={24} />
          </button>
        </div>
      </div>
    </nav>
  );
};
