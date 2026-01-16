
import React from 'react';
import { AssessmentInfo } from '../types';
import { SUBJECTS, GRADES, ASSESSMENT_TYPES, COLORS } from '../constants';
import { ShieldCheck } from 'lucide-react';

interface Props {
  info: AssessmentInfo;
  setInfo: (info: AssessmentInfo) => void;
  onNext: () => void;
}

const InfoForm: React.FC<Props> = ({ info, setInfo, onNext }) => {
  const handleChange = (e: React.ChangeEvent<HTMLSelectElement | HTMLInputElement>) => {
    const { name, value } = e.target;
    setInfo({ ...info, [name]: name === 'duration' ? parseInt(value) : value });
  };

  return (
    <div className="max-w-2xl mx-auto bg-[#262626] rounded-3xl p-10 shadow-2xl border border-white/5">
      <h2 className="text-2xl font-bold mb-8 flex items-center gap-4">
        <span className="w-12 h-12 rounded-2xl flex items-center justify-center text-white text-xl font-black" style={{ backgroundColor: COLORS.armyGreen }}>
          1
        </span>
        Thiết lập Ma trận chuẩn 7991 (17/12/2024)
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="space-y-2">
          <label className="text-xs font-black text-gray-500 uppercase tracking-widest">Môn học</label>
          <select 
            name="subject"
            value={info.subject}
            onChange={handleChange}
            className="w-full bg-[#1a1a1a] border border-white/10 rounded-2xl px-5 py-4 focus:ring-2 focus:ring-[#9966CC] outline-none transition-all"
          >
            {SUBJECTS.map(s => <option key={s} value={s}>{s}</option>)}
          </select>
        </div>

        <div className="space-y-2">
          <label className="text-xs font-black text-gray-500 uppercase tracking-widest">Khối lớp</label>
          <select 
            name="grade"
            value={info.grade}
            onChange={handleChange}
            className="w-full bg-[#1a1a1a] border border-white/10 rounded-2xl px-5 py-4 focus:ring-2 focus:ring-[#9966CC] outline-none transition-all"
          >
            {GRADES.map(g => <option key={g} value={g}>Khối {g}</option>)}
          </select>
        </div>

        <div className="space-y-2">
          <label className="text-xs font-black text-gray-500 uppercase tracking-widest">Loại kiểm tra</label>
          <select 
            name="type"
            value={info.type}
            onChange={handleChange}
            className="w-full bg-[#1a1a1a] border border-white/10 rounded-2xl px-5 py-4 focus:ring-2 focus:ring-[#9966CC] outline-none transition-all"
          >
            {ASSESSMENT_TYPES.map(t => <option key={t} value={t}>{t}</option>)}
          </select>
        </div>

        <div className="space-y-2">
          <label className="text-xs font-black text-gray-500 uppercase tracking-widest">Thời gian (phút)</label>
          <input 
            type="number"
            name="duration"
            value={info.duration}
            onChange={handleChange}
            className="w-full bg-[#1a1a1a] border border-white/10 rounded-2xl px-5 py-4 focus:ring-2 focus:ring-[#9966CC] outline-none transition-all"
          />
        </div>
      </div>

      <div className="mt-12 p-6 rounded-2xl bg-blue-500/10 border border-blue-500/20 text-sm text-blue-400 leading-relaxed flex gap-4">
        <div className="shrink-0 pt-1">
          <ShieldCheck size={20} />
        </div>
        <p>
          <strong>Lưu ý quan trọng:</strong> Hệ thống áp dụng 3 cấp độ đánh giá (Biết, Hiểu, Vận dụng) và cấu trúc 4 loại câu hỏi theo mẫu phụ lục Công văn 7991 mới nhất ban hành tháng 12/2024.
        </p>
      </div>
    </div>
  );
};

export default InfoForm;
