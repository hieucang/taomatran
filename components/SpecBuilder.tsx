
import React, { useState } from 'react';
import { AssessmentInfo, SpecRow, Level, QuestionType, LearningOutcome } from '../types';
import { INITIAL_OUTCOME_QUESTIONS } from '../constants';
import { Plus, Trash2, Info } from 'lucide-react';

interface Props {
  info: AssessmentInfo;
  specRows: SpecRow[];
  setSpecRows: React.Dispatch<React.SetStateAction<SpecRow[]>>;
  onNext: () => void;
  onBack: () => void;
}

const SpecBuilder: React.FC<Props> = ({ specRows, setSpecRows }) => {
  const levels: Level[] = ['Nhận biết', 'Thông hiểu', 'Vận dụng'];
  const levelLabels = { 'Nhận biết': 'Biết', 'Thông hiểu': 'Hiểu', 'Vận dụng': 'VD' };

  const updateLO = (rowId: string, loId: string, field: 'content' | 'level', value: string) => {
    setSpecRows(specRows.map(r => {
      if (r.id === rowId) {
        return {
          ...r,
          learningOutcomes: r.learningOutcomes.map(lo => lo.id === loId ? { ...lo, [field]: value as any } : lo)
        };
      }
      return r;
    }));
  };

  const updateLOQuestion = (rowId: string, loId: string, qType: QuestionType, val: string) => {
    setSpecRows(specRows.map(r => {
      if (r.id === rowId) {
        return {
          ...r,
          learningOutcomes: r.learningOutcomes.map(lo => {
            if (lo.id === loId) {
              const nextQs = { ...lo.questions };
              if (qType === QuestionType.TRUE_FALSE) {
                nextQs[qType] = val;
              } else {
                nextQs[qType] = parseInt(val) || 0;
              }
              return { ...lo, questions: nextQs };
            }
            return lo;
          })
        };
      }
      return r;
    }));
  };

  return (
    <div className="space-y-10 pb-20">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4 bg-[#262626] p-6 rounded-3xl border border-white/5 shadow-xl">
        <div>
          <h2 className="text-2xl font-black uppercase tracking-tight text-white flex items-center gap-3">
            <span className="px-3 py-1 bg-[#CD7F32] rounded-lg text-sm shadow-lg">BƯỚC 3</span>
            Bảng Đặc tả (Chuẩn 7991)
          </h2>
          <p className="text-sm text-gray-400 mt-2">Dữ liệu được trích xuất nguyên văn từ chương trình GDPT 2018.</p>
        </div>
        <button 
          onClick={() => setSpecRows([...specRows, { id: Math.random().toString(), topic: '', contentUnit: '', learningOutcomes: [] }])} 
          className="px-6 py-3 bg-[#228B22] text-white rounded-2xl font-bold flex items-center gap-2 hover:bg-[#1e7a1e] transition-all"
        >
          <Plus size={20}/> Thêm Chủ đề/Chương
        </button>
      </div>

      <div className="space-y-12">
        {specRows.map((row) => (
          <div key={row.id} className="bg-[#262626] border border-white/10 rounded-[2.5rem] p-8 shadow-2xl relative group">
            <div className="flex justify-between items-start mb-8">
              <div className="flex-1 grid grid-cols-1 md:grid-cols-2 gap-4">
                <input 
                  value={row.topic} 
                  onChange={(e) => setSpecRows(specRows.map(r => r.id === row.id ? {...r, topic: e.target.value} : r))} 
                  className="bg-transparent text-xl font-bold text-white border-b border-white/10 focus:border-[#CD7F32] outline-none py-1" 
                  placeholder="Nhập tên Chủ đề..." 
                />
                <input 
                  value={row.contentUnit} 
                  onChange={(e) => setSpecRows(specRows.map(r => r.id === row.id ? {...r, contentUnit: e.target.value} : r))} 
                  className="bg-transparent text-xl font-bold text-gray-400 border-b border-white/10 focus:border-[#CD7F32] outline-none py-1" 
                  placeholder="Nhập Nội dung kiến thức..." 
                />
              </div>
              <button onClick={() => setSpecRows(specRows.filter(r => r.id !== row.id))} className="text-gray-700 hover:text-red-500 p-2 ml-4 transition-colors">
                <Trash2 size={22}/>
              </button>
            </div>

            <div className="space-y-4">
              {row.learningOutcomes.map(lo => (
                <div key={lo.id} className="bg-[#1a1a1b] rounded-3xl border border-white/5 overflow-hidden hover:border-[#CD7F32]/30 transition-all">
                  <div className="grid grid-cols-1 lg:grid-cols-12">
                    <div className="lg:col-span-7 p-6 border-b lg:border-b-0 lg:border-r border-white/5">
                      <div className="flex items-center gap-3 mb-3">
                        <select 
                          value={lo.level} 
                          onChange={(e) => updateLO(row.id, lo.id, 'level', e.target.value)} 
                          className={`text-[10px] font-black rounded-lg px-2 py-1 border border-white/10 focus:outline-none uppercase ${
                            lo.level === 'Vận dụng' ? 'text-red-400 bg-red-900/20' :
                            lo.level === 'Thông hiểu' ? 'text-blue-400 bg-blue-900/20' :
                            'text-green-400 bg-green-900/20'
                          }`}
                        >
                          {levels.map(l => <option key={l} value={l} className="bg-[#262626] text-white">{levelLabels[l as Level]}</option>)}
                        </select>
                      </div>
                      <textarea 
                        value={lo.content} 
                        onChange={(e) => updateLO(row.id, lo.id, 'content', e.target.value)} 
                        className="w-full bg-transparent border-none text-sm focus:ring-0 resize-none text-gray-300 leading-relaxed p-0 min-h-[60px]" 
                      />
                    </div>
                    <div className="lg:col-span-5 bg-[#202021]/30 p-6">
                      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                        {Object.values(QuestionType).map(t => (
                          <div key={t} className="flex flex-col gap-1">
                            <label className="text-[8px] font-black text-gray-500 uppercase truncate">{t}</label>
                            <input 
                              type={t === QuestionType.TRUE_FALSE ? "text" : "number"}
                              value={lo.questions[t]}
                              onChange={(e) => updateLOQuestion(row.id, lo.id, t, e.target.value)}
                              className="w-full bg-[#1a1a1b] border border-white/5 rounded-xl py-2 text-center text-[11px] text-white font-bold outline-none focus:ring-1 focus:ring-[#CD7F32]"
                            />
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
              <button 
                onClick={() => setSpecRows(specRows.map(r => r.id === row.id ? {...r, learningOutcomes: [...r.learningOutcomes, {id: Math.random().toString(), content: '', level: 'Nhận biết', questions: JSON.parse(JSON.stringify(INITIAL_OUTCOME_QUESTIONS))}]} : r))} 
                className="w-full py-4 border border-dashed border-white/10 rounded-3xl text-[10px] text-gray-500 font-bold hover:text-[#CD7F32] transition-all flex items-center justify-center gap-2 uppercase tracking-widest"
              >
                <Plus size={14}/> Thêm gạch đầu dòng YCCĐ mới
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default SpecBuilder;
