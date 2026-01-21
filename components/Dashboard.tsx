
import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { TrendingUp, BookOpen, UserPlus, Zap } from 'lucide-react';
import { EVIDENCE_DATA } from '../constants';

const Dashboard: React.FC = () => {
  const chartData = [
    { name: '死亡率降低', value: 18, fill: '#6366f1' },
    { name: '憂鬱症狀減少', value: 30, fill: '#8b5cf6' },
    { name: '生活品質提升', value: 25, fill: '#ec4899' },
    { name: '學生信心增加', value: 92, fill: '#10b981' },
  ];

  return (
    <div className="space-y-8 animate-fadeIn">
      <header>
        <h2 className="text-3xl font-bold text-slate-900">學術儀表板</h2>
        <p className="text-slate-500">靈性照護與醫學實證的結合</p>
      </header>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        {[
          { label: '實證文獻', val: '15,000+', icon: <BookOpen className="text-indigo-600" />, color: 'bg-indigo-50' },
          { label: '死亡率關聯', val: '-18%', icon: <TrendingUp className="text-emerald-600" />, color: 'bg-emerald-50' },
          { label: '培訓自信心', val: '92%', icon: <Zap className="text-amber-600" />, color: 'bg-amber-50' },
          { label: '轉介率', val: '+45%', icon: <UserPlus className="text-pink-600" />, color: 'bg-pink-50' },
        ].map((stat, i) => (
          <div key={i} className={`p-6 rounded-2xl shadow-sm border border-slate-100 ${stat.color} flex flex-col justify-between`}>
            <div className="p-2 w-fit rounded-lg bg-white shadow-sm mb-4">
              {stat.icon}
            </div>
            <div>
              <p className="text-slate-500 text-sm font-medium">{stat.label}</p>
              <h3 className="text-2xl font-bold text-slate-900">{stat.val}</h3>
            </div>
          </div>
        ))}
      </div>

      {/* Chart Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
          <h3 className="text-lg font-semibold mb-6 flex items-center gap-2">
            實證效益分析 (%)
          </h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 12}} />
                <YAxis axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 12}} />
                <Tooltip 
                  cursor={{fill: '#f8fafc'}}
                  contentStyle={{borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)'}}
                />
                <Bar dataKey="value" radius={[4, 4, 0, 0]}>
                  {chartData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.fill} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
          <p className="text-xs text-slate-400 mt-4 text-center">
            * 數據源自 Chida 等 (2009) 與 GWISH (2020) 研究報告
          </p>
        </div>

        <div className="bg-indigo-600 text-white p-8 rounded-2xl shadow-lg relative overflow-hidden">
          <div className="relative z-10">
            <h3 className="text-xl font-bold mb-4">靈性照護核心理念</h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <div className="mt-1 bg-white/20 p-1 rounded">✔</div>
                <p className="text-sm"><b>全人照護：</b> 關注身、心、靈的完整結合。</p>
              </li>
              <li className="flex items-start gap-3">
                <div className="mt-1 bg-white/20 p-1 rounded">✔</div>
                <p className="text-sm"><b>陪伴傾聽：</b> 提供無條件在場的支持。</p>
              </li>
              <li className="flex items-start gap-3">
                <div className="mt-1 bg-white/20 p-1 rounded">✔</div>
                <p className="text-sm"><b>超越宗教：</b> 尋找生命意義、愛與歸屬感。</p>
              </li>
              <li className="flex items-start gap-3">
                <div className="mt-1 bg-white/20 p-1 rounded">✔</div>
                <p className="text-sm"><b>發掘力量：</b> 賦能個案，達到內心平安。</p>
              </li>
            </ul>
          </div>
          <div className="absolute -bottom-8 -right-8 w-32 h-32 bg-white/10 rounded-full blur-2xl"></div>
        </div>
      </div>

      {/* Evidence Snippets */}
      <div>
        <h3 className="text-xl font-bold mb-4">熱門實證摘要</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {EVIDENCE_DATA.map((item) => (
            <div key={item.id} className="bg-white p-5 rounded-xl border border-slate-200 hover:border-indigo-300 transition-colors">
              <span className="inline-block px-2 py-1 rounded bg-indigo-50 text-indigo-700 text-[10px] font-bold uppercase mb-3">
                {item.impact}
              </span>
              <h4 className="font-bold text-slate-900 mb-2 leading-tight">{item.title}</h4>
              <p className="text-xs text-slate-500 mb-3 line-clamp-2">{item.snippet}</p>
              <div className="flex justify-between items-center mt-auto border-t pt-3">
                <span className="text-[10px] font-semibold text-slate-400">{item.author} ({item.year})</span>
                <button className="text-indigo-600 text-xs font-bold hover:underline">查看詳情</button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
