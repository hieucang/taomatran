
import React from 'react';
import { AssessmentInfo, SpecRow, QuestionType, Level } from '../types';
import { Download, Printer, ArrowLeft, CheckCircle2 } from 'lucide-react';

interface Props {
  info: AssessmentInfo;
  setInfo: (info: AssessmentInfo) => void;
  specRows: SpecRow[];
  onBack: () => void;
  logo?: string | null;
}

const MatrixPreview: React.FC<Props> = ({ info, specRows, onBack, logo }) => {
  const levels: Level[] = ['Nhận biết', 'Thông hiểu', 'Vận dụng'];
  
  const countParts = (val: string | number): number => {
    if (typeof val === 'number') return val;
    if (!val || !val.trim()) return 0;
    return val.split(',').filter(x => x.trim().length > 0).length;
  };

  const getUnitQuestionCount = (row: SpecRow, type: QuestionType, level: Level): number => {
    return row.learningOutcomes
      .filter(lo => lo.level === level)
      .reduce((sum, lo) => sum + countParts(lo.questions[type]), 0);
  };

  const getRowTotalQuestions = (row: SpecRow) => {
    return row.learningOutcomes.reduce((total, lo) => {
      return total + Object.values(QuestionType).reduce((s, t) => s + countParts(lo.questions[t]), 0);
    }, 0);
  };

  const getTotalByType = (type: QuestionType): number => {
    return specRows.reduce((sum, row) => {
      return sum + levels.reduce((s, lvl) => s + getUnitQuestionCount(row, type, lvl), 0);
    }, 0);
  };

  const getTotalByLevel = (level: Level): number => {
    return specRows.reduce((sum, row) => {
      return sum + Object.values(QuestionType).reduce((s, type) => s + getUnitQuestionCount(row, type, level), 0);
    }, 0);
  };

  const points = {
    nlc: 3.0,
    ds: 2.0,
    tln: 2.0,
    tl: 3.0,
    know: 4.0,
    understand: 3.0,
    apply: 3.0
  };

  const exportToWord = () => {
    const header = `<html xmlns:o='urn:schemas-microsoft-com:office:office' xmlns:w='urn:schemas-microsoft-com:office:word' xmlns='http://www.w3.org/TR/REC-html40'>
    <head><meta charset='utf-8'><title>Ma trận Đặc tả 7991</title>
    <style>
      @page { size: landscape; margin: 1cm; }
      body { font-family: 'Times New Roman', serif; }
      table { border-collapse: collapse; width: 100%; border: 1.0pt solid black; margin-bottom: 20px; }
      th, td { border: 1.0pt solid black; padding: 6px; font-size: 11pt; text-align: center; }
      .text-left { text-align: left !important; }
      .font-bold { font-weight: bold; }
      .uppercase { text-transform: uppercase; }
      h2 { font-size: 13pt; margin-top: 20px; }
      .bg-light { background-color: #f3f4f6; }
    </style></head><body>`;
    const footer = "</body></html>";
    const content = document.getElementById("print-area")?.innerHTML || "";
    const blob = new Blob(['\ufeff', header + content + footer], { type: 'application/msword' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `Ma_tran_Dac_ta_${info.subject}_Lop_${info.grade}.doc`;
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-700 pb-40">
      <div className="flex flex-col md:flex-row justify-between items-center gap-4 bg-[#1a1a1b] p-6 rounded-[2rem] border border-white/10 sticky top-28 z-50 shadow-2xl no-print">
        <div className="flex items-center gap-6">
          <button onClick={onBack} className="p-3 bg-white/5 rounded-2xl text-gray-400 hover:text-white transition-all">
            <ArrowLeft size={20} />
          </button>
          <div>
            <div className="flex items-center gap-2 mb-1">
              <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
              <span className="text-[10px] font-black text-green-400 uppercase tracking-widest">Đã lược bỏ cột VDC</span>
            </div>
            <h3 className="text-sm font-bold text-white">Xem trước Ma trận & Đặc tả chuẩn 7991</h3>
          </div>
        </div>
        
        <div className="flex gap-4">
          <button onClick={exportToWord} className="px-8 py-3.5 bg-[#228B22] text-white rounded-2xl font-black text-xs flex items-center gap-3 hover:bg-[#1e7a1e] transition-all shadow-xl">
            <Download size={20} /> TẢI FILE WORD
          </button>
          <button onClick={() => window.print()} className="px-8 py-3.5 bg-white/5 border border-white/10 text-gray-300 rounded-2xl font-black text-xs flex items-center gap-3 hover:bg-white/10 transition-all shadow-xl">
            <Printer size={20} /> IN TRỰC TIẾP
          </button>
        </div>
      </div>

      <div className="max-w-full overflow-x-auto rounded-[2.5rem] shadow-3xl bg-white">
        <div id="print-area" className="bg-white text-black p-10 md:p-16 min-w-[1200px]" style={{ fontFamily: '"Times New Roman", Times, serif' }}>
          
          {/* Header với Logo */}
          <div className="grid grid-cols-3 items-center mb-10">
            <div className="text-center font-bold text-[13px] leading-tight">
              <p className="uppercase">SỞ GD&ĐT TỈNH/TP...</p>
              <p className="uppercase underline">TRƯỜNG THPT CHU VĂN AN</p>
            </div>
            <div className="flex justify-center">
              {logo && <img src={logo} alt="Logo" className="w-20 h-20 object-contain" />}
            </div>
            <div className="text-center font-bold text-[13px] leading-tight">
              <p className="uppercase">CỘNG HÒA XÃ HỘI CHỦ NGHĨA VIỆT NAM</p>
              <p className="uppercase underline decoration-1 underline-offset-4">Độc lập - Tự do - Hạnh phúc</p>
            </div>
          </div>

          <div className="text-center mb-12">
            <p className="font-bold text-[12px] uppercase">PHỤ LỤC 1</p>
            <p className="italic text-[11px]">(Kèm theo Công văn số 7991/BGDĐT-GDTrH ngày 17/12/2024 của Bộ GDĐT)</p>
            <h2 className="font-bold uppercase text-[18px] mt-6 mb-2">KHUNG MA TRẬN ĐỀ KIỂM TRA ĐỊNH KÌ</h2>
            <div className="flex justify-center gap-10 text-[14px] font-bold mt-4">
              <p>Môn: {info.subject}</p>
              <p>Lớp: {info.grade}</p>
              <p>Thời gian làm bài: {info.duration} phút</p>
            </div>
          </div>

          {/* Bảng 1: MA TRẬN */}
          <table className="w-full text-[12px] border-collapse mb-20" style={{ border: '1.2pt solid black' }}>
            <thead>
              <tr className="bg-gray-100 font-bold">
                <th rowSpan={4} className="p-2 w-10">TT</th>
                <th rowSpan={4} className="p-2 w-48">Chủ đề/Chương</th>
                <th rowSpan={4} className="p-2 w-56">Nội dung/Đơn vị kiến thức</th>
                <th colSpan={9} className="p-2 uppercase text-[12px]">Mức độ đánh giá</th>
                <th colSpan={3} rowSpan={2} className="p-2 text-[12px]">Tổng</th>
                <th rowSpan={4} className="p-2 w-20 text-[11px]">Tỉ lệ % điểm</th>
              </tr>
              <tr className="bg-gray-50 font-bold italic">
                <th colSpan={9} className="p-1 uppercase text-[10px]">Trắc nghiệm khách quan (TNKQ)</th>
              </tr>
              <tr className="bg-gray-50 font-bold">
                <th colSpan={3} className="p-1">Nhiều lựa chọn</th>
                <th colSpan={3} className="p-1">"Đúng - Sai"</th>
                <th colSpan={3} className="p-1">Trả lời ngắn</th>
                <th rowSpan={2} className="p-1 uppercase">Biết</th>
                <th rowSpan={2} className="p-1 uppercase">Hiểu</th>
                <th rowSpan={2} className="p-1 uppercase">VD</th>
              </tr>
              <tr className="bg-gray-50 font-bold">
                <th>Biết</th><th>Hiểu</th><th>VD</th>
                <th>Biết</th><th>Hiểu</th><th>VD</th>
                <th>Biết</th><th>Hiểu</th><th>VD</th>
              </tr>
            </thead>
            <tbody>
              {specRows.map((row, idx) => {
                const rowTotal = getRowTotalQuestions(row);
                return (
                  <tr key={idx}>
                    <td className="p-2 font-bold">{idx + 1}</td>
                    <td className="p-2 text-left font-bold uppercase">{row.topic}</td>
                    <td className="p-2 text-left italic">{row.contentUnit}</td>
                    <td className="p-1">{getUnitQuestionCount(row, QuestionType.MULTIPLE_CHOICE, 'Nhận biết') || ""}</td>
                    <td className="p-1">{getUnitQuestionCount(row, QuestionType.MULTIPLE_CHOICE, 'Thông hiểu') || ""}</td>
                    <td className="p-1">{getUnitQuestionCount(row, QuestionType.MULTIPLE_CHOICE, 'Vận dụng') || ""}</td>
                    <td className="p-1">{getUnitQuestionCount(row, QuestionType.TRUE_FALSE, 'Nhận biết') || ""}</td>
                    <td className="p-1">{getUnitQuestionCount(row, QuestionType.TRUE_FALSE, 'Thông hiểu') || ""}</td>
                    <td className="p-1">{getUnitQuestionCount(row, QuestionType.TRUE_FALSE, 'Vận dụng') || ""}</td>
                    <td className="p-1">{getUnitQuestionCount(row, QuestionType.SHORT_ANSWER, 'Nhận biết') || ""}</td>
                    <td className="p-1">{getUnitQuestionCount(row, QuestionType.SHORT_ANSWER, 'Thông hiểu') || ""}</td>
                    <td className="p-1">{getUnitQuestionCount(row, QuestionType.SHORT_ANSWER, 'Vận dụng') || ""}</td>
                    <td className="p-1 font-bold">{getTotalRowByLevel(row, 'Nhận biết') || ""}</td>
                    <td className="p-1 font-bold">{getTotalRowByLevel(row, 'Thông hiểu') || ""}</td>
                    <td className="p-1 font-bold">{getTotalRowByLevel(row, 'Vận dụng') || ""}</td>
                    <td className="p-1 font-bold bg-gray-50">{(rowTotal / specRows.reduce((a, b) => a + getRowTotalQuestions(b), 0) * 100).toFixed(0)}%</td>
                  </tr>
                );
              })}
              
              <tr className="bg-gray-100 font-bold uppercase">
                <td colSpan={3} className="p-3">Tổng số câu</td>
                <td colSpan={3} className="p-1">{getTotalByType(QuestionType.MULTIPLE_CHOICE)}</td>
                <td colSpan={3} className="p-1">{getTotalByType(QuestionType.TRUE_FALSE)}</td>
                <td colSpan={3} className="p-1">{getTotalByType(QuestionType.SHORT_ANSWER)}</td>
                <td className="p-1">{getTotalByLevel('Nhận biết')}</td>
                <td className="p-1">{getTotalByLevel('Thông hiểu')}</td>
                <td className="p-1">{getTotalByLevel('Vận dụng')}</td>
                <td className="border-none"></td>
              </tr>

              <tr className="font-bold uppercase bg-gray-50">
                <td colSpan={3} className="p-3">Tỉ lệ % điểm</td>
                <td colSpan={3} className="p-1">30%</td>
                <td colSpan={3} className="p-1">20%</td>
                <td colSpan={3} className="p-1">20%</td>
                <td className="p-1">40%</td>
                <td className="p-1">30%</td>
                <td className="p-1">30%</td>
                <td className="bg-gray-200">100%</td>
              </tr>
            </tbody>
          </table>

          {/* Bảng 2: ĐẶC TẢ */}
          <div className="text-center mt-32 mb-10 page-break-before">
            <p className="font-bold text-[12px] uppercase">PHỤ LỤC 2</p>
            <h2 className="font-bold uppercase text-[18px] mt-4 mb-2">BẢN ĐẶC TẢ ĐỀ KIỂM TRA ĐỊNH KÌ</h2>
          </div>

          <table className="w-full text-[12px] border-collapse" style={{ border: '1.2pt solid black' }}>
            <thead>
              <tr className="bg-gray-100 font-bold">
                <th rowSpan={3} className="p-2 w-10">TT</th>
                <th rowSpan={3} className="p-2 w-48">Chủ đề/Chương</th>
                <th rowSpan={3} className="p-2 w-56">Nội dung/Đơn vị kiến thức</th>
                <th rowSpan={3} className="p-2">Yêu cầu cần đạt</th>
                <th colSpan={8} className="p-2 uppercase">Số câu hỏi ở các mức độ đánh giá</th>
              </tr>
              <tr className="bg-gray-50 font-bold uppercase">
                <th colSpan={6} className="p-1">TNKQ</th>
                <th colSpan={2} className="p-1">Tự luận</th>
              </tr>
              <tr className="bg-gray-50 font-bold text-[10px] uppercase">
                <th colSpan={2} className="p-1">Nhiều lựa chọn</th>
                <th colSpan={2} className="p-1">"Đúng - Sai"</th>
                <th colSpan={2} className="p-1">Trả lời ngắn</th>
                <th className="w-14">Biết</th>
                <th className="w-14">Hiểu</th>
              </tr>
              <tr className="font-bold text-[10px] text-center bg-gray-200">
                <th colSpan={4} className="border-r"></th>
                <th>Biết</th><th>Hiểu</th>
                <th>Biết</th><th>Hiểu</th>
                <th>Biết</th><th>Hiểu</th>
                <th colSpan={2} className="border-l"></th>
              </tr>
            </thead>
            <tbody>
              {specRows.map((row, idx) => (
                <React.Fragment key={idx}>
                  {row.learningOutcomes.map((lo, lIdx) => (
                    <tr key={lo.id}>
                      {lIdx === 0 && <td rowSpan={row.learningOutcomes.length} className="border border-black text-center font-bold align-top pt-4 bg-gray-50/20">{idx + 1}</td>}
                      {lIdx === 0 && <td rowSpan={row.learningOutcomes.length} className="border border-black text-left font-bold p-3 align-top leading-tight uppercase bg-gray-50/20">{row.topic}</td>}
                      {lIdx === 0 && <td rowSpan={row.learningOutcomes.length} className="border border-black text-left p-3 align-top italic leading-tight bg-gray-50/20">{row.contentUnit}</td>}
                      <td className="border border-black p-4 text-left leading-relaxed">
                        <span className="font-bold underline text-[10px] mr-2">Mức: {lo.level}</span>
                        <p className="inline">{lo.content}</p>
                      </td>
                      <td className="border border-black text-center font-bold">{lo.level === 'Nhận biết' && lo.questions[QuestionType.MULTIPLE_CHOICE] ? lo.questions[QuestionType.MULTIPLE_CHOICE] : ""}</td>
                      <td className="border border-black text-center font-bold">{lo.level === 'Thông hiểu' && lo.questions[QuestionType.MULTIPLE_CHOICE] ? lo.questions[QuestionType.MULTIPLE_CHOICE] : ""}</td>
                      <td className="border border-black text-center">{lo.level === 'Nhận biết' && lo.questions[QuestionType.TRUE_FALSE] ? lo.questions[QuestionType.TRUE_FALSE] : ""}</td>
                      <td className="border border-black text-center">{lo.level === 'Thông hiểu' && lo.questions[QuestionType.TRUE_FALSE] ? lo.questions[QuestionType.TRUE_FALSE] : ""}</td>
                      <td className="border border-black text-center">{lo.level === 'Nhận biết' && lo.questions[QuestionType.SHORT_ANSWER] ? lo.questions[QuestionType.SHORT_ANSWER] : ""}</td>
                      <td className="border border-black text-center">{lo.level === 'Thông hiểu' && lo.questions[QuestionType.SHORT_ANSWER] ? lo.questions[QuestionType.SHORT_ANSWER] : ""}</td>
                      <td className="border border-black text-center font-bold">{lo.level === 'Nhận biết' && lo.questions[QuestionType.ESSAY] ? lo.questions[QuestionType.ESSAY] : ""}</td>
                      <td className="border border-black text-center font-bold">{lo.level === 'Thông hiểu' && lo.questions[QuestionType.ESSAY] ? lo.questions[QuestionType.ESSAY] : ""}</td>
                    </tr>
                  ))}
                </React.Fragment>
              ))}
            </tbody>
          </table>
          
          <div className="mt-16 text-[11px] grid grid-cols-2 text-center font-bold uppercase">
             <div>
                <p>NGƯỜI LẬP MA TRẬN</p>
                <p className="mt-20">THẦY HỒ CANG</p>
             </div>
             <div>
                <p>DUYỆT CỦA BAN GIÁM HIỆU</p>
                <p className="mt-20">........................................</p>
             </div>
          </div>
        </div>
      </div>
    </div>
  );

  function getTotalRowByLevel(row: SpecRow, level: Level) {
    return row.learningOutcomes
      .filter(lo => lo.level === level)
      .reduce((sum, lo) => {
        return sum + Object.values(QuestionType).reduce((s, t) => s + countParts(lo.questions[t]), 0);
      }, 0);
  }
};

export default MatrixPreview;
