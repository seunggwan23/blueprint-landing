import React from 'react';
import { Target, PenTool, Activity } from 'lucide-react';

export function SolutionSection() {
  const steps = [
    {
      num: '01',
      title: 'Deep-Dive 분석',
      desc: '업종별 타겟의 결제 심리 분석 및 키워드 선점',
      icon: <Target className="w-8 h-8 text-secondary" />
    },
    {
      num: '02',
      title: 'Killer Content 제작',
      desc: '구매 전환율을 높이는 심리학 기반 카피라이팅과 영상',
      icon: <PenTool className="w-8 h-8 text-secondary" />
    },
    {
      num: '03',
      title: 'Real-Time 최적화',
      desc: '성과 없는 광고는 과감히 삭제, 반응 채널 집중 투입',
      icon: <Activity className="w-8 h-8 text-secondary" />
    }
  ];

  return (
    <section id="services" className="py-24 bg-white border-y border-outline-variant">
      <div className="container">
        <div className="text-center mb-16">
          <span className="text-sm font-mono font-bold text-slate tracking-widest uppercase mb-4 block">Our Methodology</span>
          <h2 className="text-3xl md:text-4xl font-bold text-primary">
            중소기업 맞춤형 <br className="md:hidden" />
            <span className="text-secondary">3-STEP</span> 고효율 마케팅 솔루션
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {steps.map((step, index) => (
            <div 
              key={index} 
              className="group bg-surface rounded-lg p-8 border border-outline-variant hover:shadow-soft hover:-translate-y-2 transition-all duration-300"
            >
              <div className="flex justify-between items-start mb-6">
                <div className="p-3 bg-white rounded-md shadow-sm border border-outline-variant">
                  {step.icon}
                </div>
                <span className="font-mono text-4xl font-black text-outline-variant group-hover:text-slate transition-colors opacity-30">
                  {step.num}
                </span>
              </div>
              
              <h3 className="text-xl font-bold text-primary mb-3 pb-3 border-b border-outline-variant/50">
                {step.title}
              </h3>
              
              <p className="text-on-surface-variant leading-relaxed">
                {step.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
