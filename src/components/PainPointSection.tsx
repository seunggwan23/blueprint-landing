import React from 'react';
import { AlertCircle, CheckCircle2 } from 'lucide-react';

export function PainPointSection() {
  const painPoints = [
    "대행사에 맡겼더니 공장형 콘텐츠만 찍어내고 있나요?",
    "복잡한 데이터 리포트, 읽어봐도 정작 매출에 도움은 안 되나요?",
    "브랜드의 강점은 많은데, 어떻게 알려야 할지 막막하신가요?",
  ];

  return (
    <section id="pain-points" className="py-24 bg-surface">
      <div className="container">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-primary mb-8 leading-tight">
            "광고는 돌리고 있는데, <br className="md:hidden" />
            왜 문의 전화는 오지 않을까?"
          </h2>
          
          <div className="bg-white rounded-lg border border-outline-variant p-6 md:p-8 text-left shadow-soft mt-8">
            <ul className="space-y-4">
              {painPoints.map((point, index) => (
                <li key={index} className="flex items-start gap-4 p-4 rounded-md bg-surface-container-lowest border border-outline-variant hover:-translate-y-1 transition-transform shadow-sm">
                  <AlertCircle className="w-6 h-6 text-secondary flex-shrink-0 mt-0.5" />
                  <span className="text-on-surface text-lg">{point}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="max-w-4xl mx-auto bg-primary rounded-xl p-8 md:p-12 text-center relative overflow-hidden">
          {/* 장식용 요소 */}
          <div className="absolute top-0 left-0 w-2 h-full bg-secondary"></div>
          
          <p className="text-xl md:text-2xl text-white font-medium leading-relaxed">
            마케팅의 핵심은 '노출'이 아니라 <span className="text-secondary font-bold">'설득'</span>입니다.<br/>
            우리는 고객이 결제 버튼을 누를 수밖에 없는 구조를 만듭니다.
          </p>
        </div>
      </div>
    </section>
  );
}
