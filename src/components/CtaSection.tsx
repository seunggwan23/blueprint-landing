import React from 'react';
import { Button } from './Button';
import { Clock } from 'lucide-react';

export function CtaSection() {
  return (
    <section className="bg-primary pt-24 pb-12 text-center border-t border-white/10">
      <div className="container">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-6 leading-tight">
            지금 이 순간에도 경쟁사는 <br className="md:hidden"/>
            잠재 고객을 선점하고 있습니다.
          </h2>
          
          <div className="bg-white/5 border border-white/10 p-8 rounded-xl backdrop-blur-sm mb-10 max-w-2xl mx-auto">
            <div className="flex justify-center mb-4">
              <div className="flex items-center gap-2 px-4 py-2 bg-secondary/20 text-secondary rounded-full font-mono font-medium border border-secondary/30">
                <Clock className="w-4 h-4" />
                <span>선착순 상담 마감 임박</span>
              </div>
            </div>
            <p className="text-xl md:text-2xl text-inverse-on-surface">
              "딱 10분간의 무료 상담이<br/>당신의 사업 방향을 바꿀 수도 있습니다."
            </p>
          </div>
          
          <div className="flex flex-col sm:flex-row justify-center gap-4 mb-24">
            <Button variant="primary" size="lg" className="w-full sm:w-auto text-lg shadow-lg shadow-secondary/20">
              무료 마케팅 진단 신청하기
            </Button>
            <Button variant="outline" size="lg" className="w-full sm:w-auto border-white/30 text-white hover:bg-white/10 text-lg">
              문의 전화 1588-0000
            </Button>
          </div>
        </div>

        {/* Footer 영역 통합 */}
        <div className="border-t border-white/10 pt-12 flex flex-col md:flex-row justify-between items-center gap-6 text-on-primary-container text-sm">
          <div className="flex items-center gap-2 font-bold text-lg tracking-tight text-white opacity-80">
            <div className="w-5 h-5 bg-secondary rounded-sm grayscale"></div>
            BLUEPRINT STRATEGY
          </div>
          
          <div className="flex flex-wrap justify-center gap-6">
            <a href="#" className="hover:text-white transition-colors">이용약관</a>
            <a href="#" className="hover:text-white transition-colors">개인정보처리방침</a>
            <a href="#" className="hover:text-white transition-colors">고객센터</a>
          </div>
          
          <div>
            &copy; 2026 Blueprint Strategy. All rights reserved.
          </div>
        </div>
      </div>
    </section>
  );
}
