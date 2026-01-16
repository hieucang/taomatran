
import React, { useState, useEffect } from 'react';
import { AssessmentInfo, SpecRow, Level } from '../types';
import { fetchAllLearningOutcomes } from '../geminiService';
import { INITIAL_OUTCOME_QUESTIONS } from '../constants';
import { Check, ChevronDown, ChevronUp, Info, ListChecks, Search, ShieldCheck, DatabaseZap } from 'lucide-react';

interface Props {
  info: AssessmentInfo;
  onConfirm: (rows: SpecRow[]) => void;
  onBack: () => void;
}

const RequirementSelector: React.FC<Props> = ({ info, onConfirm, onBack }) => {
  const [data, setData] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedUnits, setSelectedUnits] = useState<Set<string>>(new Set());
  const [expandedUnitKey, setExpandedUnitKey] = useState<string | null>(null);
  const [searchTerm, setSearchTerm] = useState("");

  useEffect(() => {
    const load = async () => {
      setLoading(true);
      try {
        const outcomes = await fetchAllLearningOutcomes(info.subject, info.grade);
        setData(outcomes);
      } catch (e) {
        console.error("Failed to load outcomes", e);
      } finally {
        setLoading(false);
      }
    };
    load();
  }, [info.subject, info.grade]);

  const toggleUnit = (topic: string, unit: any, e: React.MouseEvent) => {
    e.stopPropagation();
    const key = `${topic}||${unit.contentUnit}`;
    const next = new Set(selectedUnits);
    if (next.has(key)) next.delete(key);
    else next.add(key);
    setSelectedUnits(next);
  };

  const toggleExpand = (topic: string, unit: any) => {
    const key = `${topic}||${unit.contentUnit}`;
    setExpandedUnitKey(expandedUnitKey === key ? null : key);
  };

  const handleConfirm = () => {
    const rows: SpecRow[] = [];
    data.forEach(topicData => {
      topicData.units.forEach((unit: any) => {
        const key = `${topicData.topic}||${unit.contentUnit}`;
        if (selectedUnits.has(key)) {
          rows.push({
            id: Math.random().toString(36).substr(2, 9),
            topic: topicData.topic,
            contentUnit: unit.contentUnit,
            learningOutcomes: unit.outcomes.map((o: any) => ({
              id: Math.random().toString(36).substr(2, 9),
              content: o.content,
              level: o.level as Level,
              questions: JSON.parse(JSON.stringify(INITIAL_OUTCOME_QUESTIONS))
            }))
          });
        }
      });
    });
    onConfirm(rows);
  };

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center py-40 space-y-12 animate-in fade-in duration-1000">
        <div className="relative">
          <div className="w-32 h-32 border-[12px] border-[#9966CC]/5 border-t-[#9966CC] rounded-full animate-spin"></div>
          <div className="absolute inset-0 flex items-center justify-center">
            <DatabaseZap className="text-[#9966CC] animate-pulse" size={48} />
          </div>
        </div>
        <div className="text-center space-y-6">
          <div className="space-y-2">
            <h3 className="text-2xl font-black text-white uppercase tracking-tighter">Đang trích xuất nguyên văn GDPT 2018</h3>
            <p className="text-[#D4A1FF] font-bold text-sm uppercase tracking-widest">Không bỏ sót gạch đầu dòng nào...</p>
          </div>
          <div className="bg-white/5 p-6 rounded-[2rem] border border-white/5 max-w-md mx-auto">
             <p className="text-gray-400 text-sm leading-relaxed">
              AI đang thực hiện quét dữ liệu và tách từng <strong>dấu gạch đầu dòng</strong>. Các ký hiệu hóa học và mức độ đánh giá đang được đối chiếu chính xác.
            </p>
          </div>
        </div>
      </div>
    );
  }

  const filteredData = data.filter(topic => 
    topic.topic.toLowerCase().includes(searchTerm.toLowerCase()) ||
    topic.units.some((u: any) => u.contentUnit.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-8 duration-1000">
      <div className="flex flex-col xl:flex-row xl:justify-between xl:items-center gap-8 bg-[#262626] p-10 rounded-[3rem] border border-white/5 shadow-2xl relative overflow-hidden">
        <div className="flex-1 relative z-10">
          <h2 className="text-4xl font-black uppercase tracking-tighter text-white mb-2">Nội dung đã ánh xạ</h2>
          <p className="text-gray-400 flex items-center gap-2 text-sm">
            <Info size={16} className="text-[#CD7F32]" /> 
            Vui lòng chọn các bài học bạn muốn đưa vào đề kiểm tra.
          </p>
        </div>

        <div className="flex flex-col md:flex-row gap-6 items-center relative z-10">
          <div className="relative w-full md:w-96">
            <Search className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-500" size={20} />
            <input 
              type="text"
              placeholder="Tìm kiếm nội dung..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full bg-[#1a1a1b] border border-white/10 rounded-[1.5rem] pl-14 pr-6 py-4 text-base focus:ring-2 focus:ring-[#9966CC] outline-none transition-all shadow-inner"
            />
          </div>
          <button 
            onClick={handleConfirm} 
            disabled={selectedUnits.size === 0}
            className={`w-full md:w-auto px-12 py-4 rounded-[1.5rem] font-black flex items-center justify-center gap-4 transition-all transform hover:scale-105 shadow-2xl ${
              selectedUnits.size > 0 
              ? 'bg-[#CD7F32] text-white hover:bg-[#b8732d]' 
              : 'bg-gray-800 text-gray-500 cursor-not-allowed'
            }`}
          >
            <ListChecks size={24} />
            CHỌN {selectedUnits.size} NỘI DUNG
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
        {filteredData.map((topic, i) => (
          <div key={i} className="bg-[#262626] p-10 rounded-[3rem] border border-white/5 shadow-2xl flex flex-col">
            <div className="mb-10">
              <h3 className="text-[#D4A1FF] font-black text-xs uppercase tracking-[0.3em] mb-2">Chủ đề</h3>
              <p className="text-2xl font-black text-white leading-tight uppercase tracking-tight">{topic.topic}</p>
            </div>
            
            <div className="space-y-5 flex-1">
              {topic.units.map((unit: any, j: number) => {
                const key = `${topic.topic}||${unit.contentUnit}`;
                const isSelected = selectedUnits.has(key);
                const isExpanded = expandedUnitKey === key;
                
                return (
                  <div 
                    key={j} 
                    className={`rounded-[2rem] border transition-all duration-500 overflow-hidden ${
                      isSelected 
                      ? 'border-[#CD7F32] bg-[#CD7F32]/5' 
                      : 'border-white/5 bg-[#1a1a1b]'
                    }`}
                  >
                    <div 
                      onClick={() => toggleExpand(topic.topic, unit)}
                      className="p-6 flex justify-between items-center cursor-pointer"
                    >
                      <div className="flex items-center gap-5">
                        <div 
                          onClick={(e) => toggleUnit(topic.topic, unit, e)}
                          className={`w-8 h-8 rounded-xl border-2 flex items-center justify-center transition-all ${
                            isSelected 
                            ? 'bg-[#CD7F32] border-[#CD7F32]' 
                            : 'border-white/20'
                          }`}
                        >
                          {isSelected && <Check size={18} className="text-white" strokeWidth={4} />}
                        </div>
                        <span className={`text-lg font-black ${isSelected ? 'text-white' : 'text-gray-300'}`}>
                          {unit.contentUnit}
                        </span>
                      </div>
                      <div className="flex items-center gap-5">
                        <span className="px-4 py-1.5 bg-white/5 rounded-full text-[10px] text-gray-500 font-black">{unit.outcomes.length} YCCĐ</span>
                        {isExpanded ? <ChevronUp size={24} className="text-gray-500" /> : <ChevronDown size={24} className="text-gray-500" />}
                      </div>
                    </div>

                    {isExpanded && (
                      <div className="px-8 pb-8 pt-2 border-t border-white/5 animate-in slide-in-from-top-4 duration-500">
                        <div className="space-y-4 mt-4">
                          {unit.outcomes.map((lo: any, k: number) => (
                            <div key={k} className="flex gap-4 p-4 rounded-2xl bg-black/20 border border-white/5">
                              <span className={`shrink-0 px-3 py-1 rounded-lg h-fit font-black text-[9px] uppercase tracking-widest ${
                                lo.level === 'Vận dụng' ? 'bg-red-500/20 text-red-400' :
                                lo.level === 'Thông hiểu' ? 'bg-blue-500/20 text-blue-400' :
                                'bg-green-500/20 text-green-400'
                              }`}>
                                {lo.level === 'Nhận biết' ? 'Biết' : lo.level === 'Thông hiểu' ? 'Hiểu' : 'VD'}
                              </span>
                              <p className="text-sm text-gray-400 leading-relaxed italic">
                                "{lo.content}"
                              </p>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default RequirementSelector;
