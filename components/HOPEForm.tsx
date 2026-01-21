
import React from 'react';
import { Lightbulb, Users, Compass, Star } from 'lucide-react';

const HOPEForm: React.FC = () => {
  const items = [
    {
      id: 'H',
      title: 'H - Hope (盼望)',
      icon: <Lightbulb className="text-amber-500" />,
      desc: '探索盼望的來源：協助病人與家屬探索生命中的美好、價值與意義。',
      methods: ['生命回顧 (Life Review)', '肯定生命價值', '與內在力量連結']
    },
    {
      id: 'O',
      title: 'O - Oneness (連結)',
      icon: <Users className="text-blue-500" />,
      desc: '建立與照護者、家人、社群或信仰的連結。',
      methods: ['減少孤立感', '同儕支持', '強化家庭紐帶']
    },
    {
      id: 'P',
      title: 'P - Purpose (目的)',
      icon: <Compass className="text-purple-500" />,
      desc: '釐清人生疑惑，協助面對死亡、來世的議題。',
      methods: ['解除罪惡感/怨恨', '寬恕與被寬恕', '圓滿生命']
    },
    {
      id: 'E',
      title: 'E - Experience (經驗)',
      icon: <Star className="text-rose-500" />,
      desc: '運用宗教儀式提供心靈沉澱。',
      methods: ['宗教儀式 (祈禱/祝福)', '正念 (Mindfulness) 技巧', '協助喪葬事宜']
    }
  ];

  return (
    <div className="space-y-8">
      <header>
        <h2 className="text-2xl font-bold">HOPE 具體照護方法</h2>
        <p className="text-slate-500">除了 FICA，HOPE 提供了更深層次的靈性介入引導</p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {items.map((item) => (
          <div key={item.id} className="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow group">
            <div className="flex items-center gap-4 mb-4">
              <div className="p-3 bg-slate-50 rounded-xl group-hover:scale-110 transition-transform">
                {item.icon}
              </div>
              <h3 className="text-xl font-bold text-slate-900">{item.title}</h3>
            </div>
            <p className="text-slate-600 text-sm mb-6 leading-relaxed">
              {item.desc}
            </p>
            <div className="space-y-2">
              <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">介入技巧：</p>
              <div className="flex flex-wrap gap-2">
                {item.methods.map((m, i) => (
                  <span key={i} className="px-3 py-1 bg-indigo-50 text-indigo-700 text-xs rounded-full font-medium border border-indigo-100">
                    {m}
                  </span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="bg-emerald-50 border border-emerald-100 p-6 rounded-2xl">
        <h4 className="text-emerald-800 font-bold mb-2 flex items-center gap-2">
          <Star size={20} />
          正念技巧 (Mindfulness)
        </h4>
        <p className="text-emerald-700 text-sm leading-relaxed">
          醫學生可以引導照顧者與病人共處「當下的苦難」，不急於消除痛苦，而是透過慈悲的在場，建立一種深刻的連結。這在病人感到極度焦慮或面對死亡恐懼時特別有效。
        </p>
      </div>
    </div>
  );
};

export default HOPEForm;
