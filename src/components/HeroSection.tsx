import React from 'react';
import { Button } from './Button';
import { ArrowRight } from 'lucide-react';

export function HeroSection() {
  return (
    <section className="bg-primary text-white py-20 md:py-32 relative overflow-hidden">
      {/* 백그라운드 그리드 패턴 (선택사항) */}
      <div className="absolute inset-0 opacity-10 pointer-events-none" style={{ backgroundImage: 'linear-gradient(rgba(255,255,255,.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.1) 1px, transparent 1px)', backgroundSize: '40px 40px' }}></div>
      
      <div className="container relative z-10 grid md:grid-cols-12 gap-8 items-center">
        <div className="md:col-span-8 lg:col-span-7">
          <div className="inline-block px-3 py-1 mb-6 text-xs font-mono font-medium tracking-widest text-secondary bg-secondary/10 border border-secondary/20 uppercase rounded-sm">
            The Blueprint for Success
          </div>
          
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-6">
            광고비만 태우는 마케팅은 이제 그만,<br/>
            실질적 <span className="text-secondary">'매출 상승'</span>의<br/>
            결과값으로 증명합니다.
          </h1>
          
          <p className="text-lg md:text-xl text-on-primary-container mb-10 max-w-2xl leading-relaxed">
            20년 업력의 노하우로 중소기업의 한정된 예산을 승률 90%의 필승 전략으로 바꿉니다. 당신의 브랜드가 시장의 주인공이 될 시간입니다.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4">
            <Button variant="primary" size="lg" className="group">
              무료 마케팅 진단 신청하기
              <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
            </Button>
            <Button variant="outline" size="lg" className="bg-transparent border-white/30 text-white hover:bg-white/10 hover:border-white/50 border">
              성공 포트폴리오 확인
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
