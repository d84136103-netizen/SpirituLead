
import React, { useState } from 'react';
// Fix: Added missing Users import from lucide-react
import { ClipboardList, UserCheck, Clock, CheckCircle, Users } from 'lucide-react';

const ChaplainReferral: React.FC = () => {
  const [submitted, setSubmitted] = useState(false);

  if (submitted) {
    return (
      <div className="max-w-xl mx-auto py-20 text-center animate-fadeIn">
        <div className="w-20 h-20 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-6">
          <CheckCircle size={40} />
        </div>
        <h2 className="text-2xl font-bold text-slate-900 mb-2">轉介申請已送出</h2>
        <p className="text-slate-500 mb-8">院牧團隊已收到您的通知，將於 24 小時內與病人進行初次訪談。</p>
        <button 
          onClick={() => setSubmitted(false)}
          className="bg-indigo-600 text-white px-8 py-3 rounded-xl font-bold hover:bg-indigo-700"
        >
          返回
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto space-y-8">
      <header>
        <h2 className="text-2xl font-bold">院牧協作介面</h2>
        <p className="text-slate-500">當您識別出病人有深度靈性需求時，請及時進行專業轉介</p>
      </header>

      <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
        <div className="p-8 space-y-6">
          <div className="grid grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-500 uppercase">病人姓名</label>
              <input type="text" placeholder="林先生" className="w-full px-4 py-2 rounded-lg bg-slate-50 border border-slate-200 outline-none focus:ring-2 focus:ring-indigo-500" />
            </div>
            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-500 uppercase">病房號碼</label>
              <input type="text" placeholder="802-1" className="w-full px-4 py-2 rounded-lg bg-slate-50 border border-slate-200 outline-none focus:ring-2 focus:ring-indigo-500" />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-xs font-bold text-slate-500 uppercase">轉介原因 (基於 FICA 評估)</label>
            <textarea 
              rows={4}
              placeholder="例如：病人表達對死亡的恐懼，目前的宗教支持系統不穩定..."
              className="w-full px-4 py-2 rounded-lg bg-slate-50 border border-slate-200 outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>

          <div className="space-y-4">
            <p className="text-sm font-bold text-slate-700">急迫性評估</p>
            <div className="flex gap-4">
              {['常規', '急需 (24h)', '緊急 (4h)'].map((level, i) => (
                <label key={i} className="flex-1 cursor-pointer">
                  <input type="radio" name="priority" className="hidden peer" defaultChecked={i === 0} />
                  <div className="py-3 text-center rounded-xl border border-slate-200 text-sm font-medium peer-checked:bg-indigo-600 peer-checked:text-white peer-checked:border-indigo-600 transition-all">
                    {level}
                  </div>
                </label>
              ))}
            </div>
          </div>

          <div className="p-4 bg-amber-50 rounded-xl border border-amber-100 flex items-start gap-3">
            <ClipboardList className="text-amber-600 shrink-0 mt-1" />
            <div>
              <p className="text-xs text-amber-800 leading-relaxed font-medium">
                轉介前，建議已完成初步的 FICA 篩選。院牧 (Chaplains) 作為靈性照護專家，能接手處理複雜的靈性創傷或複雜哀傷議題。
              </p>
            </div>
          </div>
        </div>

        <div className="p-6 bg-slate-50 border-t flex justify-end">
          <button 
            onClick={() => setSubmitted(true)}
            className="bg-indigo-600 text-white px-10 py-3 rounded-xl font-bold hover:bg-indigo-700 shadow-md flex items-center gap-2"
          >
            <UserCheck size={20} />
            確認轉介
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-4 rounded-xl shadow-sm border border-slate-100 flex items-center gap-4">
          <div className="w-10 h-10 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center">
            <Clock size={20} />
          </div>
          <div>
            <p className="text-xs text-slate-400 font-bold uppercase">平均回應</p>
            <p className="text-sm font-bold text-slate-800">1.5 小時</p>
          </div>
        </div>
        <div className="bg-white p-4 rounded-xl shadow-sm border border-slate-100 flex items-center gap-4">
          <div className="w-10 h-10 rounded-full bg-purple-100 text-purple-600 flex items-center justify-center">
            <Users size={20} />
          </div>
          <div>
            <p className="text-xs text-slate-400 font-bold uppercase">在線院牧</p>
            <p className="text-sm font-bold text-slate-800">4 位</p>
          </div>
        </div>
        <div className="bg-white p-4 rounded-xl shadow-sm border border-slate-100 flex items-center gap-4">
          <div className="w-10 h-10 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center">
            <CheckCircle size={20} />
          </div>
          <div>
            <p className="text-xs text-slate-400 font-bold uppercase">完成案件</p>
            <p className="text-sm font-bold text-slate-800">128 件 (本月)</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ChaplainReferral;
