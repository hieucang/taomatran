
import React, { useState, useRef } from 'react';
import { AssessmentInfo, SpecRow } from './types';
import InfoForm from './components/InfoForm';
import RequirementSelector from './components/RequirementSelector';
import SpecBuilder from './components/SpecBuilder';
import MatrixPreview from './components/MatrixPreview';
import { COLORS } from './constants';
import { Table, Upload, User } from 'lucide-react';

const App: React.FC = () => {
  const [step, setStep] = useState(1);
  const [logo, setLogo] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [info, setInfo] = useState<AssessmentInfo>({
    subject: 'Hóa học',
    grade: '10',
    type: 'Kiểm tra Giữa kỳ',
    duration: 90,
    theme: {
      headerBg: '#1e1e1e',
      borderColor: '#3f3f46',
      textColor: '#ffffff'
    }
  });
  const [specRows, setSpecRows] = useState<SpecRow[]>([]);

  const nextStep = () => setStep(prev => Math.min(prev + 1, 4));
  const prevStep = () => setStep(prev => Math.max(prev - 1, 1));

  const handleLogoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => setLogo(event.target?.result as string);
      reader.readAsDataURL(file);
    }
  };

  return (
    <div className="min-h-screen pb-24 bg-[#2b2d31]">
      <header className="sticky top-0 z-50 shadow-2xl border-b border-white/5 bg-[#1a1a1a] no-print">
        <div className="max-w-7xl mx-auto px-6 h-24 grid grid-cols-3 items-center">
          {/* Cột trái: Tên hệ thống */}
          <div className="flex items-center gap-4">
            <div className="p-2.5 bg-[#4B5320] rounded-xl shadow-lg shrink-0">
              <Table className="text-white" size={24} />
            </div>
            <div>
              <h1 className="text-sm font-black text-white uppercase tracking-tighter leading-none">
                HỆ THỐNG MA TRẬN & ĐẶC TẢ 7991
              </h1>
              <p className="text-[10px] text-gray-500 font-bold uppercase tracking-widest mt-1">CHUẨN GDPT 2018</p>
            </div>
          </div>

          {/* Cột giữa: Logo */}
          <div className="flex justify-center">
            <div 
              onClick={() => fileInputRef.current?.click()}
              className="w-16 h-16 rounded-full border-2 border-dashed border-white/20 hover:border-[#CD7F32] cursor-pointer flex items-center justify-center overflow-hidden transition-all bg-black/20 group relative"
            >
              {logo ? (
                <img src={logo} alt="Logo" className="w-full h-full object-cover" />
              ) : (
                <Upload className="text-gray-500 group-hover:text-[#CD7F32]" size={20} />
              )}
              <input type="file" ref={fileInputRef} onChange={handleLogoUpload} className="hidden" accept="image/*" />
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity">
                <p className="text-[8px] text-white font-bold uppercase">Tải Logo</p>
              </div>
            </div>
          </div>

          {/* Cột phải: Thông tin tác giả */}
          <div className="flex flex-col items-end text-right">
            <p className="text-[16px] font-black text-white uppercase tracking-tight leading-none mb-1">
              THẦY HỒ CANG
            </p>
            <p className="text-[12px] font-bold text-[#D4A1FF] uppercase tracking-wide">
              GV HOÁ - THPT CHU VĂN AN
            </p>
          </div>
        </div>

        {/* Navigation Step Indicator (Sub-header) */}
        <div className="bg-[#1e1e1e] py-3 border-t border-white/5">
          <div className="max-w-7xl mx-auto px-6 flex justify-center gap-12">
            {[
              { s: 1, l: 'Thiết lập' },
              { s: 2, l: 'Trích xuất YCCĐ' },
              { s: 3, l: 'Lập Đặc tả' },
              { s: 4, l: 'Ma trận 7991' }
            ].map((item) => (
              <div key={item.s} className={`flex items-center gap-3 transition-all ${step >= item.s ? 'opacity-100' : 'opacity-30'}`}>
                <span className={`w-5 h-5 rounded-full flex items-center justify-center text-[9px] font-black ${step === item.s ? 'bg-[#D4A1FF] text-black shadow-lg' : 'bg-white/10 text-white'}`}>
                  {item.s}
                </span>
                <span className="text-[9px] font-black uppercase tracking-widest text-white">{item.l}</span>
              </div>
            ))}
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 py-12">
        {step === 1 && <InfoForm info={info} setInfo={setInfo} onNext={nextStep} />}
        {step === 2 && <RequirementSelector info={info} onConfirm={(rows) => { setSpecRows(rows); nextStep(); }} onBack={prevStep} />}
        {step === 3 && <SpecBuilder info={info} specRows={specRows} setSpecRows={setSpecRows} onNext={nextStep} onBack={prevStep} />}
        {step === 4 && <MatrixPreview info={info} setInfo={setInfo} specRows={specRows} onBack={prevStep} logo={logo} />}
      </main>

      <div className="fixed bottom-0 left-0 right-0 bg-[#1a1a1a]/80 backdrop-blur-xl border-t border-white/5 py-5 px-8 z-40 no-print">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div className="flex items-center gap-3">
            <div className="w-1 h-10 bg-[#CD7F32] rounded-full"></div>
            <div>
              <p className="text-[10px] font-black text-gray-500 uppercase tracking-widest leading-none mb-1">Đang xử lý</p>
              <p className="text-sm font-bold text-white tracking-tight italic">
                {step === 1 ? 'Thông tin đề kiểm tra' : step === 2 ? `Trích xuất dữ liệu GDPT 2018` : `Hoàn thiện nội dung đặc tả 7991`}
              </p>
            </div>
          </div>
          <div className="flex gap-5">
            {step > 1 && (
              <button onClick={prevStep} className="px-8 py-3 rounded-2xl font-black text-[11px] uppercase tracking-widest transition-all hover:bg-white/5 text-gray-400">
                Quay lại
              </button>
            )}
            <button 
              onClick={nextStep}
              className="px-10 py-3 rounded-2xl font-black text-[11px] uppercase tracking-[0.2em] text-white shadow-2xl transition-all transform hover:scale-105"
              style={{ backgroundColor: COLORS.bronze }}
            >
              {step === 4 ? 'Hoàn tất' : 'Tiếp tục'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default App;
