
import React, { useState } from 'react';
import { getFicaFeedback } from '../services/geminiService';
import { Loader2, Send, HelpCircle, CheckCircle2 } from 'lucide-react';

const FICAForm: React.FC = () => {
  const [activeStep, setActiveStep] = useState(0);
  const [formData, setFormData] = useState({
    faith: '',
    importance: '',
    community: '',
    action: ''
  });
  const [feedback, setFeedback] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const steps = [
    { 
      key: 'faith', 
      label: 'F - Faith (信仰與意義)', 
      question: '您是否有宗教信仰或精神信念？什麼對您的生命最有意義？',
      hint: '這有助於了解病人的內在價值觀。'
    },
    { 
      key: 'importance', 
      label: 'I - Importance (重要性)', 
      question: '這些信念在您的生活中有多重要？它們如何影響您的醫療決定？',
      hint: '評估信念對健康的實質影響。'
    },
    { 
      key: 'community', 
      label: 'C - Community (社區支持)', 
      question: '您是否屬於某個靈性或宗教社區？該社區能提供支持嗎？',
      hint: '了解病人的社會支持網絡。'
    },
    { 
      key: 'action', 
      label: 'A - Action (醫療行動)', 
      question: '您希望醫療團隊如何處理這些靈性議題？',
      hint: '將靈性需求納入具體治療計畫。'
    }
  ];

  const handleInputChange = (val: string) => {
    setFormData(prev => ({ ...prev, [steps[activeStep].key]: val }));
  };

  const handleAnalyze = async () => {
    setLoading(true);
    try {
      const combinedNotes = `
        Faith: ${formData.faith}
        Importance: ${formData.importance}
        Community: ${formData.community}
        Action: ${formData.action}
      `;
      const res = await getFicaFeedback(combinedNotes);
      setFeedback(res || "分析完成，請參考建議。");
    } catch (e) {
      console.error(e);
      setFeedback("發生錯誤，請稍後再試。");
    } finally {
      setLoading(false);
    }
  };

  const isLastStep = activeStep === steps.length - 1;
  const progress = ((activeStep + 1) / steps.length) * 100;

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <header className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold">互動式 FICA 工具箱</h2>
          <p className="text-slate-500">結構化靈性病史採集系統</p>
        </div>
        <div className="flex gap-2">
          {steps.map((_, i) => (
            <div key={i} className={`h-2 w-8 rounded-full ${i <= activeStep ? 'bg-indigo-600' : 'bg-slate-200'}`} />
          ))}
        </div>
      </header>

      {!feedback ? (
        <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
          <div className="p-8">
            <span className="text-indigo-600 font-bold text-sm tracking-wider uppercase mb-2 block">
              Step {activeStep + 1}: {steps[activeStep].label}
            </span>
            <h3 className="text-xl font-semibold mb-4">{steps[activeStep].question}</h3>
            
            <div className="relative">
              <textarea
                value={(formData as any)[steps[activeStep].key]}
                onChange={(e) => handleInputChange(e.target.value)}
                placeholder="在此輸入病人的回應或您的觀察..."
                className="w-full h-40 p-4 rounded-xl border border-slate-200 focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition-all resize-none bg-slate-50"
              />
              <div className="mt-4 p-4 bg-indigo-50 rounded-lg flex items-start gap-3 border border-indigo-100">
                <HelpCircle size={18} className="text-indigo-600 shrink-0 mt-0.5" />
                <p className="text-xs text-indigo-700 leading-relaxed italic">{steps[activeStep].hint}</p>
              </div>
            </div>
          </div>

          <div className="p-6 bg-slate-50 border-t flex justify-between items-center">
            <button
              disabled={activeStep === 0}
              onClick={() => setActiveStep(prev => prev - 1)}
              className="px-6 py-2 text-sm font-semibold text-slate-500 hover:text-indigo-600 disabled:opacity-30"
            >
              上一步
            </button>
            <button
              onClick={() => isLastStep ? handleAnalyze() : setActiveStep(prev => prev + 1)}
              className="bg-indigo-600 text-white px-8 py-2 rounded-lg font-semibold hover:bg-indigo-700 transition-colors flex items-center gap-2"
            >
              {isLastStep ? (loading ? <Loader2 className="animate-spin" size={20} /> : '提交分析') : '下一步'}
            </button>
          </div>
        </div>
      ) : (
        <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden animate-slideUp">
          <div className="p-8">
            <div className="flex items-center gap-2 mb-6">
              <CheckCircle2 className="text-emerald-500" />
              <h3 className="text-xl font-bold">AI 臨床回饋分析</h3>
            </div>
            
            <div className="prose prose-indigo max-w-none text-slate-700 whitespace-pre-wrap text-sm leading-relaxed">
              {feedback}
            </div>

            <div className="mt-8 grid grid-cols-2 gap-4">
              <button 
                onClick={() => { setFeedback(null); setActiveStep(0); setFormData({faith:'', importance:'', community:'', action:''}); }}
                className="border border-indigo-600 text-indigo-600 font-bold py-3 rounded-xl hover:bg-indigo-50"
              >
                重新開始練習
              </button>
              <button className="bg-indigo-600 text-white font-bold py-3 rounded-xl hover:bg-indigo-700">
                保存到實習日誌
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default FICAForm;
