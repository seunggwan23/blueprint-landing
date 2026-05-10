import React from 'react';
import { TrendingUp, Users, PiggyBank } from 'lucide-react';

export function SocialProofSection() {
  const stats = [
    {
      label: '평균 광고 효율(ROAS)',
      value: '450%',
      icon: <TrendingUp className="w-6 h-6" />,
      suffix: '달성'
    },
    {
      label: '누적 파트너사',
      value: '500+',
      icon: <Users className="w-6 h-6" />,
      suffix: '개 돌파'
    },
    {
      label: '전환 비용(CPA)',
      value: '40%',
      icon: <PiggyBank className="w-6 h-6" />,
      suffix: '절감'
    }
  ];

  return (
    <section id="cases" className="py-24 bg-surface">
      <div className="container">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          
          {/* 텍스트 & 통계 영역 */}
          <div>
            <div className="mb-12">
              <span className="text-sm font-mono font-bold text-slate tracking-widest uppercase mb-4 block">Proven Growth</span>
              <h2 className="text-3xl md:text-4xl font-bold text-primary mb-6">
                "숫자는 거짓말을 <br />하지 않습니다."
              </h2>
              <p className="text-lg text-on-surface-variant">
                우리의 데이터 주도형 마케팅은 단기적인 조회수 증가가 아닌, 지속 가능한 매출 확장을 목표로 합니다.
              </p>
            </div>

            <div className="grid sm:grid-cols-2 gap-6">
              {stats.map((stat, idx) => (
                <div key={idx} className="bg-white p-6 rounded-lg border border-outline-variant border-l-4 border-l-secondary shadow-sm">
                  <div className="flex items-center gap-3 text-slate mb-3">
                    {stat.icon}
                    <span className="font-medium">{stat.label}</span>
                  </div>
                  <div className="flex items-baseline gap-2">
                    <span className="text-4xl font-black font-mono text-primary tracking-tight">{stat.value}</span>
                    <span className="text-sm font-medium text-on-surface-variant">{stat.suffix}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
          
          {/* 시각 자료 영역 (임시 이미지 플레이스홀더) */}
          <div className="relative">
            {/* 데코레이션 배경 */}
            <div className="absolute inset-0 bg-primary translate-x-4 translate-y-4 rounded-xl"></div>
            
            <div className="relative bg-white border border-outline-variant rounded-xl p-8 shadow-soft h-[500px] flex flex-col justify-center items-center overflow-hidden">
              <div className="absolute top-0 left-0 w-full h-12 bg-surface-container border-b border-outline-variant flex items-center px-4 gap-2">
                <div className="w-3 h-3 rounded-full bg-[#ff5f56]"></div>
                <div className="w-3 h-3 rounded-full bg-[#ffbd2e]"></div>
                <div className="w-3 h-3 rounded-full bg-[#27c93f]"></div>
              </div>
              
              {/* 차트 시각화(CSS로 간단히 구현) */}
              <div className="w-full max-w-sm mt-8">
                <div className="flex items-end justify-between h-48 gap-4 border-b-2 border-l-2 border-slate/20 pb-2 pl-2">
                  {[30, 45, 60, 80, 110, 150].map((height, i) => (
                    <div key={i} className="w-full bg-primary/20 relative group">
                      <div 
                        className="absolute bottom-0 w-full bg-primary transition-all duration-1000 group-hover:bg-secondary"
                        style={{ height: `${height}px` }}
                      ></div>
                    </div>
                  ))}
                </div>
                <div className="flex justify-between mt-4 font-mono text-xs text-slate">
                  <span>Q1</span>
                  <span>Q2</span>
                  <span>Q3</span>
                  <span>Q4</span>
                  <span>Q5</span>
                  <span>Q6</span>
                </div>
              </div>
            </div>
          </div>
          
        </div>
      </div>
    </section>
  );
}
