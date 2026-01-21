
import React, { useState } from 'react';
import { EVIDENCE_DATA } from '../constants';
import { Search, Filter, ExternalLink, Download } from 'lucide-react';

const Library: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');

  const filtered = EVIDENCE_DATA.filter(item => 
    item.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
    item.impact.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-8">
      <header className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold">實證資料庫</h2>
          <p className="text-slate-500">精選 15,000+ 篇關於靈性與醫療的文獻摘要</p>
        </div>
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
          <input
            type="text"
            placeholder="搜尋關鍵字 (如：死亡率、Depression)"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-10 pr-4 py-2 rounded-xl bg-white border border-slate-200 shadow-sm focus:ring-2 focus:ring-indigo-500 outline-none w-full md:w-64"
          />
        </div>
      </header>

      <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
        <table className="w-full text-left">
          <thead className="bg-slate-50 border-b border-slate-200">
            <tr>
              <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase">標題 / 作者</th>
              <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase">實證影響</th>
              <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase">年份</th>
              <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase text-right">操作</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {filtered.map((item) => (
              <tr key={item.id} className="hover:bg-slate-50 transition-colors group">
                <td className="px-6 py-4">
                  <p className="font-bold text-slate-900 leading-tight group-hover:text-indigo-600 transition-colors">{item.title}</p>
                  <p className="text-xs text-slate-400 mt-1">{item.author}</p>
                </td>
                <td className="px-6 py-4">
                  <span className="px-2 py-1 rounded bg-indigo-50 text-indigo-700 text-[10px] font-bold uppercase">
                    {item.impact}
                  </span>
                </td>
                <td className="px-6 py-4 text-sm text-slate-500">{item.year}</td>
                <td className="px-6 py-4 text-right">
                  <div className="flex justify-end gap-2">
                    <button className="p-2 text-slate-400 hover:text-indigo-600"><Download size={16} /></button>
                    <button className="p-2 text-slate-400 hover:text-indigo-600"><ExternalLink size={16} /></button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {filtered.length === 0 && (
          <div className="p-20 text-center">
            <p className="text-slate-400 italic">找不到相關文獻...</p>
          </div>
        )}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-indigo-900 text-white p-6 rounded-2xl">
          <h3 className="font-bold mb-4 flex items-center gap-2">
            <Filter size={18} />
            ISPEC 教育建議
          </h3>
          <p className="text-indigo-200 text-sm leading-relaxed">
            教育內容應基於科學實證，這有助於醫學生理解為何在臨床忙碌的環境中，值得花時間進行 FICA 評估。
            建議透過<b>跨專業共同教學 (Interprofessional Co-teaching)</b>，由院牧與醫療專業人員共同授課。
          </p>
        </div>
        <div className="bg-slate-100 p-6 rounded-2xl border border-slate-200">
          <h3 className="font-bold text-slate-800 mb-4">學術合作夥伴</h3>
          <div className="flex flex-wrap gap-4 opacity-60 grayscale hover:grayscale-0 transition-all">
            {['GWISH', 'WHO', 'Harvard Medical', 'JAMA'].map(logo => (
              <span key={logo} className="px-4 py-2 bg-white rounded-lg text-xs font-black shadow-sm">{logo}</span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Library;
