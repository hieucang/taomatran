
import { GoogleGenAI, Type } from "@google/genai";

const CHEMISTRY_DATA = {
  "10": `
LỚP 10
Nội dung: Nhập môn hoá học
– Nêu được đối tượng nghiên cứu của hoá học.
– Trình bày được phương pháp học tập và nghiên cứu hoá học.
– Nêu được vai trò của hoá học đối với đời sống, sản xuất,...
Chủ đề: CẤU TẠO NGUYÊN TỬ
Đơn vị: Các thành phần của nguyên tử
- Trình bày được thành phần của nguyên tử (nguyên tử vô cùng nhỏ; nguyên tử gồm 2 phần: hạt nhân và lớp vỏ nguyên tử; hạt nhân tạo nên bởi các hạt proton (p), neutron (n); Lớp vỏ tạo nên bởi các electron (e); điện tích, khối lượng mỗi loại hạt).
- So sánh được khối lượng của electron với proton và neutron, kích thước của hạt nhân với kích thước nguyên tử.
Đơn vị: Nguyên tố hoá học
– Trình bày được khái niệm về nguyên tố hoá học, số hiệu nguyên tử và kí hiệu nguyên tử.
– Phát biểu được khái niệm đồng vị, nguyên tử khối.
- Tính được nguyên tử khối trung bình (theo amu) dựa vào khối lượng nguyên tử và phần trăm số nguyên tử của các đồng vị theo phổ khối lượng được cung cấp.
Đơn vị: Cấu trúc lớp vỏ electron nguyên tử
- Trình bày và so sánh được mô hình của Rutherford – Bohr với mô hình hiện đại mô tả sự chuyển động của electron trong nguyên tử.
- Nêu được khái niệm về orbital nguyên tử (AO), mô tả được hình dạng của AO (s, p), số lượng electron trong 1 AO.
– Trình bày được khái niệm lớp, phân lớp electron và mối quan hệ về số lượng phân lớp trong một lớp. Liên hệ được về số lượng AO trong một phân lớp, trong một lớp.
- Viết được cấu hình electron nguyên tử theo lớp, phân lớp electron và theo ô orbital khi biết số hiệu nguyên tử Z của 20 nguyên tố đầu tiên trong bảng tuần hoàn.
- Dựa vào đặc điểm cấu hình electron lớp ngoài cùng của nguyên tử dự đoán được tính chất hoá học cơ bản (kim loại hay phi kim) của nguyên tố tương ứng.
Chủ đề: BẢNG TUẦN HOÀN CÁC NGUYÊN TỐ HOÁ HỌC
Đơn vị: Cấu tạo của bảng tuần hoàn các nguyên tố hoá học
– Nêu được về lịch sử phát minh định luật tuần hoàn và bảng tuần hoàn các nguyên tố hoá học.
– Mô tả được cấu tạo của bảng tuần hoàn các nguyên tố hoá học và nêu được các khái niệm liên quan (ô, chu kì, nhóm).
– Nêu được nguyên tắc sắp xếp của bảng tuần hoàn các nguyên tố hoá học (dựa theo cấu hình electron).
– Phân loại được nguyên tố (dựa theo cấu hình electron: nguyên tố s, p, d, f; dựa theo tính chất hoá học: kim loại, phi kim, khí hiếm).
Đơn vị: Xu hướng biến đổi một số tính chất của nguyên tử các nguyên tố trong một chu kì và trong một nhóm
- Giải thích được xu hướng biến đổi bán kính nguyên tử trong một chu kì, trong một nhóm (nhóm A) (dựa theo lực hút tĩnh điện của hạt nhân với electron ngoài cùng và dựa theo số lớp electron tăng trong một nhóm theo chiều từ trên xuống dưới).
- Nhận xét và giải thích được xu hướng biến đổi độ âm điện và tính kim loại, phi kim của nguyên tử các nguyên tố trong một chu kì, trong một nhóm (nhóm A).
Đơn vị: Xu hướng biến đổi thành phần và một số tính chất của hợp chất trong một chu kì
– Nhận xét được xu hướng biến đổi thành phần và tính chất acid/base của các oxide và các hydroxide theo chu kì. Viết được phương trình hoá học minh hoạ.
Đơn vị: Định luật tuần hoàn và ý nghĩa của bảng tuần hoàn các nguyên tố hoá học
– Phát biểu được định luật tuần hoàn.
– Trình bày được ý nghĩa của bảng tuần hoàn các nguyên tố hoá học: Mối liên hệ giữa vị trí (trong bảng tuần hoàn các nguyên tố hoá học) với tính chất và ngược lại.
Chủ đề: LIÊN KẾT HOÁ HỌC
Đơn vị: Quy tắc octet
– Trình bày và vận dụng được quy tắc octet trong quá trình hình thành liên kết hoá học cho các nguyên tố nhóm A.
Đơn vị: Liên kết ion
- Trình bày được khái niệm và sự hình thành liên kết ion (nêu một số ví dụ điển hình tuân theo quy tắc octet).
- Nêu được cấu tạo tinh thể NaCl. Giải thích được vì sao các hợp chất ion thường ở trạng thái rắn trong điều kiện thường (dạng tinh thể ion).
Đơn vị: Liên kết cộng hoá trị
- Trình bày được khái niệm và lấy được ví dụ về liên kết cộng hoá trị (liên kết đơn, đôi, ba) khi áp dụng quy tắc octet.
– Viết được công thức Lewis của một số chất đơn giản.
– Trình bày được khái niệm về liên kết cho nhận.
– Phân biệt được các loại liên kết (liên kết cộng hoá trị không phân cực, phân cực, liên kết ion) dựa theo độ âm điện.
– Giải thích được sự hình thành liên kết  và liên kết  qua sự xen phủ AO.
– Trình bày được khái niệm năng lượng liên kết (cộng hoá trị).
– Lắp được mô hình phân tử, tinh thể NaCl (theo mô hình có sẵn).
Đơn vị: Liên kết hydrogen và tương tác van der Waals
– Trình bày được khái niệm liên kết hydrogen. Vận dụng để giải thích được sự xuất hiện liên kết hydrogen (with nguyên tố có độ âm điện lớn: N, O, F).
– Nêu được vai trò, ảnh hưởng của liên kết hydrogen tới tính chất vật lí của H2O.
– Nêu được khái niệm về tương tác van der Waals và ảnh hưởng của tương tác này tới nhiệt độ nóng chảy, nhiệt độ sôi của các chất.
Chủ đề: PHẢN ỨNG OXI HOÁ – KHỬ
– Nêu được khái niệm và xác định được số oxi hoá của nguyên tử các nguyên tố trong hợp chất.
– Nêu được khái niệm về phản ứng oxi hoá – khử và ý nghĩa của phản ứng oxi hoá – khử.
– Mô tả được một số phản ứng oxi hoá – khử quan trọng gắn liền với cuộc sống.
– Cân bằng được phản ứng oxi hoá – khử bằng phương pháp thăng bằng electron.
Chủ đề: NĂNG LƯỢNG HOÁ HỌC
Đơn vị: Sự biến thiên enthalpy trong các phản ứng hoá học
– Trình bày được khái niệm phản ứng toả nhiệt, thu nhiệt; điều kiện chuẩn (áp suất 1 bar và thường chọn nhiệt độ 25oC hay 298 K); enthalpy tạo thành (nhiệt tạo thành)  Hof 298, và biến thiên enthalpy (nhiệt phản ứng) của phản ứng  Hor 298.
– Nêu được ý nghĩa của dấu và giá trị  Hor 298.
– Tính được  Hor 298 của một phản ứng dựa vào bảng số liệu năng lượng liên kết, nhiệt tạo thành cho sẵn, vận dụng công thức:  Hor 298 = Eb(cđ) − Eb(sp) và  Hor 298 =  Hof 298(sp) −  Hof 298(cđ).
Chủ đề: TỐC ĐỘ PHẢN ỨNG HOÁ HỌC
Đơn vị: Phương trình tốc độ phản ứng và hằng số tốc độ của phản ứng
– Trình bày được khái niệm tốc độ phản ứng hoá học và cách tính tốc độ trung bình của phản ứng.
- Viết được biểu thức tốc độ phản ứng theo hằng số tốc độ phản ứng và nồng độ (định luật tác dụng khối lượng). Từ đó nêu được ý nghĩa hằng số tốc độ phản ứng.
Đơn vị: Các yếu tố ảnh hưởng tới tốc độ phản ứng
- Thực hiện được một số thí nghiệm nghiên cứu các yếu tố ảnh hưởng tới tốc độ phản ứng (nồng độ, nhiệt độ, áp suất, diện tích bề mặt, chất xúc tác).
- Giải thích được các yếu tố ảnh hưởng tới tốc độ phản ứng như: nồng độ, nhiệt độ, áp suất, diện tích bề mặt, chất xúc tác.
– Nêu được ý nghĩa của hệ số nhiệt độ Van’t Hoff (γ).
- Vận dụng được kiến thức tốc độ phản ứng hoá học vào việc giải thích một số vấn đề trong cuộc sống và sản xuất.
Chủ đề: NGUYÊN TỐ NHÓM VIIA
Đơn vị: Tính chất vật lí và hoá học các đơn chất nhóm VIIA
– Phát biểu được trạng thái tự nhiên của các nguyên tố halogen.
– Mô tả được trạng thái, màu sắc, nhiệt độ nóng chảy, nhiệt độ sôi của các đơn chất halogen.
- Giải thích được sự biến đổi nhiệt độ nóng chảy, nhiệt độ sôi của các đơn chất halogen dựa vào tương tác van der Waals.
- Trình bày được xu hướng nhận thêm 1 electron (từ kim loại) hoặc dùng chung electron (với phi kim) để tạo hợp chất ion hoặc hợp chất cộng hoá trị dựa theo cấu hình electron.
- Thực hiện được (hoặc quan sát video) thí nghiệm chứng minh được xu hướng giảm dần tính oxi hoá của các halogen thông qua một số phản ứng: Thay thế halogen trong dung dịch muối bởi một halogen khác; Halogen tác dụng với hydrogen và với nước.
- Giải thích được xu hướng phản ứng của các đơn chất halogen với hydrogen theo khả năng hoạt động của halogen và năng lượng liên kết H–X.
- Viết được phương trình hoá học của phản ứng tự oxi hoá – khử của chlorine trong phản ứng với dung dịch sodium hydroxide ở nhiệt độ thường và khi đun nóng.
Đơn vị: Hydrogen halide và một số phản ứng của ion halide (halogenua)
- Nhận xét (từ bảng dữ liệu về nhiệt độ sôi) và giải thích được xu hướng biến đổi nhiệt độ sôi của các hydrogen halide từ HCl tới HI dựa vào tương tác van der Waals. Giải thích được sự bất thường về nhiệt độ sôi của HF.
– Trình bày được xu hướng biến đổi tính acid của dãy hydrohalic acid.
- Thực hiện được thí nghiệm phân biệt các ion F–, Cl–, Br–, I– bằng cách cho dung dịch silver nitrate vào dung dịch muối của chúng.
- Trình bày được tính khử của các ion halide (Cl–, Br–, I–) thông qua phản ứng với chất oxi hoá là sulfuric acid đặc.
– Nêu được ứng dụng của một số hydrogen halide.
`,
  "11": `
LỚP 11
Chủ đề: CÂN BẰNG HOÁ HỌC
Đơn vị: Khái niệm về cân bằng hoá học
– Trình bày được khái niệm phản ứng thuận nghịch và trạng thái cân bằng của một phản ứng thuận nghịch.
– Viết được biểu thức hằng số cân bằng (KC) của một phản ứng thuận nghịch.
– Thực hiện được thí nghiệm nghiên cứu ảnh hưởng của nhiệt độ tới chuyển dịch cân bằng.
- Vận dụng được nguyên lí chuyển dịch cân bằng Le Chatelier để giải thích ảnh hưởng của nhiệt độ, nồng độ, áp suất đến cân bằng hoá học.
Đơn vị: Cân bằng trong dung dịch nước
– Nêu được khái niệm sự điện li, chất điện li, chất không điện li.
– Trình bày được thuyết Brønsted – Lowry về acid – base.
- Nêu được khái niệm và ý nghĩa của pH trong thực tiễn.
- Viết được biểu thức tính pH (pH = –lg[H+] hoặc [H+] = 10–pH) và biết cách sử dụng các chất chỉ thị để xác định pH.
– Nêu được nguyên tắc xác định nồng độ acid, base mạnh bằng phương pháp chuẩn độ.
- Thực hiện được thí nghiệm chuẩn độ acid – base: Chuẩn độ dung dịch base mạnh bằng acid mạnh.
– Trình bày được ý nghĩa thực tiễn cân bằng trong dung dịch nước của ion Al3+, Fe3+ và CO3 2-.
Chủ đề: NITROGEN VÀ SULFUR
Đơn vị: Đơn chất nitơ (nitrogen)
– Phát biểu được trạng thái tự nhiên của nguyên tố nitrogen.
- Giải thích được tính trơ của đơn chất nitơ ở nhiệt độ thường thông qua liên kết và giá trị năng lượng liên kết.
- Trình bày được sự hoạt động của đơn chất nitơ ở nhiệt độ cao đối với hydrogen, oxygen. Liên hệ được quá trình tạo nitrate cho đất từ nước mưa.
- Giải thích được các ứng dụng của đơn chất nitơ khí và lỏng trong sản xuất, nghiên cứu.
Đơn vị: Ammonia và một số hợp chất ammonium
– Mô tả được công thức Lewis và hình học của phân tử ammonia.
- Dựa vào đặc điểm cấu tạo của phân tử ammonia, giải thích được tính chất vật lí (tính tan), tính chất hoá học (tính base, tính khử). Viết phương trình minh hoạ.
- Vận dụng kiến thức cân bằng hoá học, tốc độ phản ứng, enthalpy cho phản ứng tổng hợp ammonia (quá trình Haber).
- Trình bày được tính chất cơ bản của muối ammonium và nhận biết được ion ammonium trong dung dịch.
- Trình bày được ứng dụng của ammonia; của ammonium nitrate và một số muối ammonium tan.
- Thực hiện được thí nghiệm nhận biết được ion ammonium trong phân đạm.
Đơn vị: Một số hợp chất với oxygen của nitrogen
- Phân tích nguồn gốc các oxide của nitrogen trong không khí và nguyên nhân gây mưa acid.
- Nêu cấu tạo HNO3, tính acid, tính oxi hoá mạnh của nitric acid.
– Giải thích nguyên nhân, hệ quả của hiện tượng phú dưỡng hoá (eutrophication).
Đơn vị: Lưu huỳnh và sulfur dioxide
– Nêu các trạng thái tự nhiên của nguyên tố sulfur.
– Trình bày cấu tạo, tính chất vật lí, hoá học cơ bản và ứng dụng của lưu huỳnh đơn chất.
- Thực hiện thí nghiệm chứng minh lưu huỳnh đơn chất vừa có tính oxi hoá, vừa có tính khử.
- Trình bày được tính oxi hoá và tính khử của sulfur dioxide; ứng dụng của sulfur dioxide.
- Trình bày sự hình thành sulfur dioxide do con người, tự nhiên, tác hại và biện pháp giảm thiểu.
Đơn vị: Sulfuric acid và muối sulfate
– Trình bày tính chất vật lí, cách bảo quản, sử dụng và nguyên tắc xử lí sơ bộ khi bỏng acid.
- Trình bày cấu tạo H2SO4; tính chất vật lí, hoá học cơ bản, ứng dụng của sulfuric acid loãng, đặc và lưu ý khi sử dụng.
- Thực hiện thí nghiệm chứng minh tính oxi hoá mạnh và tính háo nước của sulfuric acid đặc.
- Vận dụng kiến thức về năng lượng phản ứng, chuyển dịch cân bằng để giải thích sản xuất sulfuric acid theo phương pháp tiếp xúc.
- Nêu ứng dụng của một số muối sulfate quan trọng và nhận biết được ion SO4 2- bằng ion Ba2+.
Chủ đề: ĐẠI CƯƠNG HOÁ HỌC HỮU CƠ
- Nêu khái niệm hợp chất hữu cơ và hoá học hữu cơ; đặc điểm chung của hợp chất hữu cơ.
– Phân loại được hợp chất hữu cơ (hydrocarbon và dẫn xuất).
– Nêu được khái niệm nhóm chức và một số loại nhóm chức cơ bản.
– Sử dụng được bảng tín hiệu phổ hồng ngoại (IR) để xác định một số nhóm chức.
Đơn vị: Phương pháp tách biệt và tinh chế hợp chất hữu cơ
– Trình bày nguyên tắc và cách thức tiến hành: chưng cất, chiết, kết tinh và sắc kí cột.
– Thực hiện được các thí nghiệm về chưng cất thường, chiết.
Đơn vị: Công thức phân tử hợp chất hữu cơ
– Nêu được khái niệm về công thức phân tử.
– Sử dụng kết quả phổ khối lượng (MS) để xác định phân tử khối.
– Lập công thức phân tử từ dữ liệu phân tích nguyên tố và phân tử khối.
Đơn vị: Cấu tạo hoá học hợp chất hữu cơ
– Trình bày nội dung thuyết cấu tạo hoá học.
– Giải thích hiện tượng đồng phân; nêu khái niệm chất đồng đẳng và dãy đồng đẳng.
- Viết công thức cấu tạo của một số hợp chất hữu cơ đơn giản (đầy đủ, thu gọn).
Chủ đề: HYDROCARBON
Đơn vị: Alkane (ankan)
– Nêu khái niệm về alkane, nguồn alkane trong tự nhiên, công thức chung.
– Trình bày quy tắc gọi tên theo danh pháp thay thế.
- Trình bày và giải thích đặc điểm tính chất vật lí.
- Trình bày đặc điểm liên kết hoá học, hình dạng phân tử methane, ethane; các phản ứng thế, cracking, reforming, oxi hoá.
- Thực hiện thí nghiệm về tính chất hoá học của alkane (hexane).
- Trình bày ứng dụng thực tiễn và cách điều chế alkane trong công nghiệp.
- Trình bày nguyên nhân ô nhiễm không khí do khí thải phương tiện giao thông và biện pháp hạn chế.
Đơn vị: Hydrocarbon không no
- Nêu khái niệm về alkene và alkyne, công thức chung; đặc điểm liên kết, hình dạng phân tử ethylene và acetylene.
- Gọi tên một số alkene, alkyne đơn giản (C2 – C5).
– Nêu khái niệm và xác định đồng phân hình học (cis, trans).
- Trình bày tính chất hoá học của alkene, alkyne: cộng hydrogen, halogen, hydrogen halide, cộng nước; quy tắc Markovnikov; trùng hợp; phản ứng alk-1-yne với AgNO3/NH3; phản ứng oxi hoá.
Đơn vị: Arene (hydrocarbon thơm)
- Nêu khái niệm về arene; viết công thức và gọi tên một số arene (benzene, toluene, xylene, styrene, naphthalene).
- Trình bày đặc điểm tính chất vật lí, trạng thái tự nhiên, đặc điểm liên kết và hình dạng phân tử benzene.
- Trình bày tính chất hoá học đặc trưng: phản ứng thế (halogen hoá, nitro hoá), cộng, oxi hoá.
Chủ đề: DẪN XUẤT HALOGEN – ALCOHOL – PHENOL
- Nêu khái niệm dẫn xuất halogen; viết công thức cấu tạo, gọi tên; trình bày tính chất hoá học (thế, tách).
- Nêu khái niệm alcohol; công thức tổng quát; viết công thức cấu tạo, gọi tên; trình bày tính chất vật lí (liên kết hydrogen), tính chất hoá học (thế H nhóm -OH, tách nước, oxi hoá).
- Nêu khái niệm phenol; viết công thức cấu tạo; trình bày tính chất vật lí, tính chất hoá học (tính acid, thế ở vòng thơm).
Chủ đề: HỢP CHẤT CARBONYL (ALDEHYDE – KETONE) – CARBOXYLIC ACID
- Nêu khái niệm hợp chất carbonyl; gọi tên; mô tả đặc điểm liên kết; trình bày tính chất vật lí, tính chất hoá học (khử, oxi hoá aldehyde, cộng HCN, iodoform).
- Nêu khái niệm carboxylic acid; viết công thức cấu tạo, gọi tên; trình bày tính chất vật lí, tính chất hoá học (tính acid, ester hoá).
`,
  "12": `
LỚP 12
Chủ đề: ESTER – LIPID
Đơn vị: Ester
- Trình bày được khái niệm ester và đặc điểm cấu tạo phân tử của ester.
– Viết được công thức cấu tạo và gọi được tên một số ester đơn giản (số nguyên tử C ≤ 5) thường gặp.
- Trình bày được đặc điểm tính chất vật lí (nhiệt độ sôi, độ tan trong nước) của một số ester đơn giản.
- Trình bày được tính chất hoá học cơ bản của ester: Phản ứng thuỷ phân (trong môi trường acid và môi trường kiềm - phản ứng xà phòng hoá).
- Trình bày được phương pháp điều chế ester (phản ứng ester hoá) và ứng dụng của một số ester trong thực tiễn.
Đơn vị: Lipid - Chất béo
- Nêu được khái niệm lipid, chất béo, acid béo (no, không no).
- Viết được công thức cấu tạo của một số acid béo thường gặp: stearic acid, palmitic acid, oleic acid, linoleic acid.
- Viết được công thức cấu tạo của một số chất béo thường gặp: tristearin, tripalmitin, triolein.
- Trình bày được tính chất vật lí của chất béo (trạng thái, độ tan).
- Trình bày được tính chất hoá học cơ bản của chất béo: Phản ứng thuỷ phân (trong môi trường acid và môi trường kiềm); Phản ứng cộng hydrogen vào gốc acid béo không no; Phản ứng oxi hoá gốc acid béo không no bởi oxygen trong không khí.
- Trình bày được vai trò của chất béo trong cơ thể và ứng dụng của chất béo trong đời sống, sản xuất.
- Nêu được khái niệm, đặc điểm cấu tạo và tính chất chất giặt rửa của xà phòng, chất giặt rửa tự nhiên, tổng hợp.
Chủ đề: CARBOHYDRATE
Đơn vị: Glucose và Fructose
– Nêu được khái niệm carbohydrate và cách phân loại carbohydrate (monosaccharide, disaccharide, polysaccharide).
– Nêu được trạng thái tự nhiên của glucose và fructose.
- Viết được công thức cấu tạo dạng mạch hở (dạng aldehyde của glucose, dạng ketone của fructose) và nêu được đặc điểm cấu tạo dạng mạch vòng của glucose và fructose.
- Trình bày được các tính chất hoá học cơ bản của glucose: tính chất của polyalcohol (phản ứng với Cu(OH)2); tính chất của aldehyde (phản ứng với thuốc thử Tollens, phản ứng với Cu(OH)2 trong môi trường kiềm, phản ứng khử bằng hydrogen); phản ứng lên men (rượu, lactic).
- Trình bày được tính chất hoá học cơ bản của fructose: tính chất của polyalcohol (phản ứng với Cu(OH)2); tính chất của ketone (phản ứng khử bằng hydrogen). Giải thích được sự chuyển hoá giữa glucose và fructose trong môi trường kiềm.
- Nêu được ứng dụng của glucose và fructose.
Đơn vị: Saccharose và Maltose
– Nêu được trạng thái tự nhiên và công thức phân tử của saccharose.
- Trình bày được đặc điểm cấu tạo phân tử (do các đơn vị glucose và fructose liên kết với nhau qua nguyên tử oxygen, không có nhóm chức aldehyde).
- Trình bày được các tính chất hoá học cơ bản của saccharose: tính chất của polyalcohol (phản ứng với Cu(OH)2); phản ứng thuỷ phân.
- Trình bày được tính chất hoá học cơ bản của maltose (phản ứng với Cu(OH)2, phản ứng tráng bạc, phản ứng thuỷ phân).
Đơn vị: Tinh bột và Cellulose
- Nêu được trạng thái tự nhiên của tinh bột và cellulose.
- Trình bày được đặc điểm cấu tạo của tinh bột (gồm amylose và amylopectin) và cellulose (gồm các đơn vị glucose).
- Trình bày được các tính chất hoá học cơ bản của tinh bột: phản ứng thuỷ phân; phản ứng màu với iodine.
- Trình bày được các tính chất hoá học cơ bản của cellulose: phản ứng thuỷ phân; phản ứng với nitric acid; phản ứng với nước Schweitzer.
- Trình bày được sự chuyển hoá tinh bột trong cơ thể và sự tạo thành tinh bột trong cây xanh.
- Nêu được ứng dụng của tinh bột và cellulose.
Chủ đề: HỢP CHẤT CHỨA NITROGEN
Đơn vị: Amine (Amin)
- Nêu được khái niệm amine, cách phân loại amine (theo bậc amine và theo gốc hydrocarbon).
- Viết được công thức cấu tạo và gọi tên một số amine đơn giản (C ≤ 5).
- Trình bày được đặc điểm cấu tạo phân tử của methylamine và aniline.
- Trình bày được tính chất vật lí của amine (trạng thái, độ tan, mùi).
- Trình bày được tính chất hoá học đặc trưng của amine: tính base (phản ứng với acid, phản ứng với dung dịch muối); phản ứng với nitrous acid; phản ứng thế vòng thơm của aniline; phản ứng tạo phức chất của một số amine (methylamine, ethylamine) với Cu(OH)2.
- Trình bày được phương pháp điều chế aniline và ứng dụng của amine.
Đơn vị: Amino acid
- Nêu được khái niệm amino acid.
- Viết được công thức cấu tạo và gọi tên một số amino acid thường gặp (glycine, alanine, valine, glutamic acid, lysine).
- Trình bày được đặc điểm cấu tạo phân tử amino acid (trạng thái ion lưỡng cực).
- Trình bày được tính chất vật lí của amino acid.
- Trình bày được tính chất hoá học cơ bản của amino acid: tính chất lưỡng tính; phản ứng ester hoá; phản ứng trùng ngưng.
- Nêu được ứng dụng của amino acid.
Đơn vị: Peptide và Protein
- Nêu được khái niệm peptide, liên kết peptide và phân loại peptide.
- Viết được cấu tạo của một số peptide đơn giản.
- Trình bày được tính chất hoá học cơ bản của peptide: phản ứng thuỷ phân; phản ứng màu biuret.
- Nêu được khái niệm protein và cách phân loại protein (protein đơn giản, protein phức tạp).
- Trình bày được cấu tạo của protein (bậc 1, 2, 3, 4).
- Trình bày được tính chất vật lí của protein (tính tan, sự đông tụ).
- Trình bày được tính chất hoá học của protein: phản ứng thuỷ phân; phản ứng màu với nitric acid, phản ứng với Cu(OH)2 (màu biuret).
- Nêu được vai trò của protein đối với sự sống và vai trò của enzyme trong các phản ứng sinh hoá.
Chủ đề: POLYMER
- Viết được công thức cấu tạo và gọi được tên một số polymer thường gặp.
- Nêu được đặc điểm tính chất vật lí của polymer (trạng thái, nhiệt độ nóng chảy, tính cơ học).
- Trình bày được các tính chất hoá học của polymer: phản ứng giữ nguyên mạch; phản ứng cắt mạch; phản ứng tăng mạch polymer.
- Trình bày được phương pháp tổng hợp polymer bằng phản ứng trùng hợp và phản ứng trùng ngưng.
- Nêu được khái niệm chất dẻo, vật liệu composite, tơ (tự nhiên, hoá học), cao su (thiên nhiên, tổng hợp) và keo dán tổng hợp.
- Nêu được một số ứng dụng của polymer trong đời sống và kỹ thuật.
- Trình bày được vấn đề ô nhiễm môi trường do polymer (rác thải nhựa) và biện pháp hạn chế.
Chủ đề: PIN ĐIỆN VÀ ĐIỆN PHÂN
- Mô tả được cặp oxi hoá – khử của kim loại.
- Nêu được ý nghĩa của giá trị thế điện cực chuẩn của kim loại.
- Sử dụng được bảng thế điện cực chuẩn của kim loại để so sánh tính khử, tính oxi hoá của các dạng; dự đoán chiều phản ứng giữa hai cặp oxi hoá – khử; tính sức điện động chuẩn của pin điện hoá.
- Nêu được cấu tạo và nguyên tắc hoạt động của pin Galvani.
- Nêu được nguyên tắc hoạt động của một số loại pin hiện đại: acquy, pin nhiên liệu, pin mặt trời.
- Trình bày được nguyên tắc điện phân (điện phân nóng chảy, điện phân dung dịch).
- Viết được phương trình hoá học của phản ứng xảy ra ở các cực trong quá trình điện phân.
- Nêu được một số ứng dụng của hiện tượng điện phân (mạ điện, đúc điện, tinh chế kim loại, sản xuất một số hoá chất).
Chủ đề: ĐẠI CƯƠNG VỀ KIM LOẠI
- Trình bày được đặc điểm cấu tạo nguyên tử kim loại và đặc điểm cấu tạo tinh thể kim loại (lục phương, lập phương tâm diện, lập phương tâm khối).
- Trình bày được đặc điểm liên kết kim loại.
- Giải thích được tính chất vật lí chung của kim loại (tính dẻo, tính dẫn điện, tính dẫn nhiệt, ánh kim) dựa trên sự hiện diện của các electron tự do.
- Sử dụng bảng thế điện cực chuẩn giải thích được phản ứng của kim loại với acid, với nước và với dung dịch muối.
- Trình bày được phản ứng của kim loại với một số phi kim thường gặp.
- Nêu được khái quát về trạng thái tự nhiên của kim loại và các phương pháp tách kim loại (nhiệt luyện, thuỷ luyện, điện phân).
- Nêu được khái niệm về hợp kim và đặc điểm của hợp kim so với kim loại nguyên chất.
- Nêu được khái niệm sự ăn mòn kim loại. Phân biệt được ăn mòn hoá học và ăn mòn điện hoá.
- Trình bày được các biện pháp bảo vệ kim loại chống ăn mòn (phương pháp bề mặt, phương pháp điện hoá).
Chủ đề: NGUYÊN TỐ NHÓM IA VÀ NHÓM IIA
- Nêu được trạng thái tự nhiên và xu hướng biến đổi một số tính chất vật lí của kim loại nhóm IA và IIA.
- Trình bày được xu hướng biến đổi tính chất hoá học của kim loại nhóm IA và IIA (phản ứng với phi kim, nước, acid).
- Trình bày được ứng dụng của sodium chloride trong thực tiễn và quá trình điện phân dung dịch NaCl có màng ngăn để sản xuất chlorine, hydrogen và sodium hydroxide.
- Giải thích được tính bền nhiệt của một số muối carbonate và nitrate của nguyên tố nhóm IIA.
- Nêu được khái niệm nước cứng, phân loại nước cứng (tạm thời, vĩnh cửu, toàn phần).
- Trình bày được tác hại của nước cứng và các phương pháp làm mềm nước cứng.
Chủ đề: SƠ LƯỢC VỀ DÃY KIM LOẠI CHUYỂN TIẾP THỨ NHẤT VÀ PHỨC CHẤT
- Nêu được đặc điểm cấu hình electron của các nguyên tử và ion kim loại chuyển tiếp dãy thứ nhất.
- Trình bày được một số tính chất vật lí đặc trưng và ứng dụng của một số kim loại chuyển tiếp dãy thứ nhất (Fe, Cu, Cr).
- Nêu được khái niệm phức chất, nguyên tử trung tâm, phối tử, liên kết cho nhận trong phức chất.
- Nêu được dạng hình học phổ biến của phức chất (tứ diện, vuông phẳng, bát diện).
- Nêu được một số dấu hiệu nhận biết sự tạo thành phức chất trong dung dịch (sự thay đổi màu sắc, sự hoà tan kết tủa, sự tạo thành kết tủa).
`
};

export async function fetchAllLearningOutcomes(subject: string, grade: string) {
  const sourceText = CHEMISTRY_DATA[grade as keyof typeof CHEMISTRY_DATA] || "";
  
  try {
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    const response = await ai.models.generateContent({
      model: "gemini-3-pro-preview",
      contents: `Bạn là một chuyên gia chuẩn hóa dữ liệu giáo dục. Nhiệm vụ của bạn là trích xuất dữ liệu Yêu cầu cần đạt (YCCĐ) từ văn bản được cung cấp bên dưới.

VĂN BẢN NGUỒN (CHỈ ĐƯỢC DÙNG VĂN BẢN NÀY):
${sourceText}

QUY TẮC TRÍCH XUẤT (TUYỆT ĐỐI TUÂN THỦ):
1. KHÔNG DÙNG NGUỒN NGOÀI: Chỉ trích xuất từ văn bản nguồn trên.
2. NGUYÊN VĂN 100%: Không thêm, không bớt, không sửa bất kỳ từ ngữ nào. Giữ nguyên các ký hiệu hóa học (H2O, ΔH, σ, π, Na+...).
3. TÁCH BIỆT GẠCH ĐẦU DÒNG: Mỗi dấu gạch đầu dòng (–, -, *) trong văn bản nguồn PHẢI là một mục "outcome" riêng biệt. Nếu một dòng có nhiều ý cách nhau bởi dấu gạch đầu dòng, phải tách chúng ra.
4. PHÂN LOẠI CẤP ĐỘ THEO ĐỘNG TỪ (7991):
   - Nhận biết: Nêu được, phát biểu được, trình bày được (khái niệm/trạng thái), gọi tên được...
   - Thông hiểu: Giải thích được, mô tả được, so sánh được, phân biệt được, viết được (phương trình/cấu tạo/cấu hình)...
   - Vận dụng: Tính được, thực hiện được (thí nghiệm), vận dụng được...

CẤU TRÚC JSON:
[
  {
    "topic": "Tên chủ đề",
    "units": [
      {
        "contentUnit": "Tên nội dung/đơn vị kiến thức",
        "outcomes": [
          {"content": "Nội dung nguyên văn gạch đầu dòng", "level": "Nhận biết/Thông hiểu/Vận dụng"}
        ]
      }
    ]
  }
]`,
      config: {
        thinkingConfig: { thinkingBudget: 15000 },
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              topic: { type: Type.STRING },
              units: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    contentUnit: { type: Type.STRING },
                    outcomes: {
                      type: Type.ARRAY,
                      items: {
                        type: Type.OBJECT,
                        properties: {
                          content: { type: Type.STRING },
                          level: { type: Type.STRING, enum: ["Nhận biết", "Thông hiểu", "Vận dụng"] }
                        },
                        required: ["content", "level"]
                      }
                    }
                  },
                  required: ["contentUnit", "outcomes"]
                }
              }
            },
            required: ["topic", "units"]
          }
        }
      }
    });

    return JSON.parse(response.text);
  } catch (error) {
    console.error("Lỗi trích xuất YCCĐ:", error);
    return [];
  }
}
