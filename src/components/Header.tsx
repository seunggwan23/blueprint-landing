import React from 'react';
import { Button } from './Button';
import { Menu } from 'lucide-react';

export function Header() {
  return (
    <header className="sticky top-0 z-50 w-full bg-primary text-white">
      <div className="container mx-auto px-4 h-[80px] flex items-center justify-between">
        {/* 로고 영역 */}
        <div className="flex items-center gap-2 font-bold text-xl tracking-tight">
          <div className="w-6 h-6 bg-secondary rounded-sm"></div>
          BLUEPRINT STRATEGY
        </div>
        
        {/* 데스크탑 네비게이션 */}
        <nav className="hidden md:flex items-center gap-8 text-sm font-medium opacity-80">
          <a href="#services" className="hover:opacity-100 hover:text-secondary transition-colors relative group">
            솔루션
            <span className="absolute -bottom-[28px] left-0 w-full h-[2px] bg-secondary scale-x-0 group-hover:scale-x-100 transition-transform origin-left"></span>
          </a>
          <a href="#cases" className="hover:opacity-100 hover:text-secondary transition-colors relative group">
            성공 사례
            <span className="absolute -bottom-[28px] left-0 w-full h-[2px] bg-secondary scale-x-0 group-hover:scale-x-100 transition-transform origin-left"></span>
          </a>
          <a href="#process" className="hover:opacity-100 hover:text-secondary transition-colors relative group">
            프로세스
            <span className="absolute -bottom-[28px] left-0 w-full h-[2px] bg-secondary scale-x-0 group-hover:scale-x-100 transition-transform origin-left"></span>
          </a>
        </nav>
        
        {/* 우측 액션 버튼 */}
        <div className="hidden md:block">
          <Button variant="primary" size="sm">무료 상담 신청</Button>
        </div>

        {/* 모바일 햄버거 메뉴 */}
        <button className="md:hidden p-2 text-white opacity-80 hover:opacity-100">
          <Menu className="w-6 h-6" />
        </button>
      </div>
    </header>
  );
}
