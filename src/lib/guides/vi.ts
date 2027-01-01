import { atlasGuide } from "../atlas-bleed-guide.ts";
import { spriteGuide } from "../sprite-grid-guide.ts";
import { gltfGuide } from "../gltf-accessor-guide.ts";
import { mipGuide } from "../mipmap-guide.ts";
import { dibGuide } from "../dib-stride-guide.ts";
import { pcmGuide } from "../pcm-offset-guide.ts";
import { sectorGuide } from "../sector-boundary-guide.ts";
import type { ToolId } from "../catalog.ts";
import type { GuideLabels, ToolGuide } from "../guide-schema.ts";

export const guideLabelsVi = {
  "usage": "Cách sử dụng",
  "example": "Ví dụ và diễn giải",
  "exampleInput": "Đầu vào ví dụ",
  "exampleResult": "Ý nghĩa kết quả",
  "limitations": "Đầu vào được hỗ trợ và giới hạn",
  "languages": "Ngôn ngữ trang",
  "allTools": "Tất cả công cụ",
  "useTool": "Dùng công cụ trên trang này",
  "javascript": "Bạn có thể đọc hướng dẫn và ví dụ mà không cần JavaScript. Bật JavaScript để thao tác với công cụ.",
  "availability": "Hướng dẫn này luôn có sẵn dù công cụ được bật hay tắt. Không gian làm việc tương tác tuân theo các tùy chọn lưu trong trình duyệt này.",
  "disabledTitle": "Công cụ này đã bị tắt",
  "disabled": "Công cụ này đã bị tắt trong trình duyệt. Bật công cụ trong Cài đặt để sử dụng. Mở hướng dẫn không thay đổi tùy chọn của bạn.",
  "privacy": "Dữ liệu đầu vào của công cụ chỉ được giữ trong bộ nhớ trình duyệt; dữ liệu này không bao giờ được truyền đi, lưu lại hay thêm vào URL của trang. Ứng dụng chỉ lưu các tùy chọn. Không sử dụng công cụ phân tích hay đo lường từ xa nào."
} satisfies GuideLabels;

export const toolGuidesVi = {
  "sqlite-varint": {
    "introduction": "rowid âm chiếm chín byte. Cả tám bit của byte thứ chín đều chứa dữ liệu.",
    "steps": [
      "Sửa một ô để cập nhật ô còn lại.",
      "Nhập số nguyên có dấu 64 bit (tối đa 20 ký tự).",
      "Nhập varint SQLite ngắn nhất (1–9 cặp chữ số hex, có thể cách nhau một dấu cách)."
    ],
    "exampleInput": "300",
    "exampleResult": "300 chiếm hai byte, 82 2C.",
    "limitations": [
      "Một giá trị. Dữ liệu nhập quá 26 ký tự sẽ bị xóa."
    ]
  },
  "iso-week": {
    "introduction": "Tuần bắt đầu vào thứ Hai (1). Tuần 1 chứa thứ Năm đầu tiên của năm.",
    "steps": [
      "Nhập YYYY-MM-DD hoặc YYYY-Www-D.",
      "Chọn một ngày để xem ngày theo tuần."
    ],
    "exampleInput": "2021-01-01",
    "exampleResult": "2020-W53-5 là thứ Sáu của tuần 53 năm 2020.",
    "limitations": [
      "Dữ liệu nhập quá 10 ký tự sẽ bị xóa.",
      "Dấu gạch ngang chỉ ngày ngoài khoảng 0001–9999."
    ]
  },
  "a1-range": {
    "introduction": "Chỉ số bắt đầu từ 0, bao gồm điểm đầu và loại trừ điểm cuối.",
    "steps": [
      "Nhập B2:D5 hoặc $A$1 mà không kèm tên trang tính.",
      "Kiểm tra số ô và sao chép JSON."
    ],
    "exampleInput": "B2:D5",
    "exampleResult": "4 hàng × 3 cột = 12 ô.",
    "limitations": [
      "Dữ liệu nhập quá 25 ký tự sẽ bị xóa.",
      "Chỉ xuất chỉ số. Hãy thêm sheetId và kiểm tra kích thước trang tính trước khi dùng."
    ]
  },
  "atlas-bleed": atlasGuide("vi"),
  "sprite-grid": spriteGuide("vi"),
  "gltf-accessor": gltfGuide("vi"),
  "mipmap": mipGuide("vi"),
  "dib-stride": dibGuide("vi"),
  "pcm-offset": pcmGuide("vi"),
  "sector-boundary": sectorGuide("vi"),
  "cpu-affinity": {
    "introduction": "Bit 0 chọn CPU 0. Các phần trùng chỉ được tính một lần.",
    "steps": [
      "Nhập 0-3,8 hoặc 0x10. Số 10 chỉ CPU 10.",
      "Kiểm tra số lượng rồi sao chép mặt nạ hoặc danh sách."
    ],
    "exampleInput": "0-3,8,10-11",
    "exampleResult": "0xd0f chọn bảy CPU.",
    "limitations": [
      "Dữ liệu nhập quá 1024 ký tự sẽ bị xóa.",
      "Không dò phần cứng hay thay đổi liên kết CPU."
    ]
  },
  "css-width": {
    "introduction": "Nếu min-width lớn hơn max-width, min-width được ưu tiên.",
    "steps": [
      "Nhập 1–4 chữ số (0–9999 px). max-width cũng nhận none.",
      "Đặt khoảng đệm và độ rộng viền liền cho mỗi bên.",
      "So sánh chiều rộng nội dung và chiều rộng tổng của hai hộp."
    ],
    "exampleInput": "width: 400px; min-width: 320px; max-width: 280px; padding: 16px; border: 2px solid;",
    "exampleResult": "Mức tối thiểu 320 px được ưu tiên. Tổng chiều rộng là 356 px với content-box và 320 px với border-box.",
    "limitations": [
      "Kích thước pixel cố định cho khối thông thường. Hai thanh cùng tỉ lệ và không tính lề ngoài.",
      "Hộp viền không thể hẹp hơn tổng khoảng đệm và viền."
    ]
  },
  "stacking-context": {
    "introduction": "A tạo ngữ cảnh xếp lớp. A và B được so sánh với C theo nhóm. B nằm trên nền của A.",
    "steps": [
      "A chứa B. C đứng sau và cùng cấp với A.",
      "Nhập auto hoặc 1–4 chữ số, có thể thêm dấu trừ ở đầu.",
      "Chuyển A giữa 0 và auto rồi so sánh phần chồng lên nhau."
    ],
    "exampleInput": "A: 0, B: 999, C: 1",
    "exampleResult": "C ở trước cùng. Đổi A thành auto sẽ đưa B lên trước.",
    "limitations": [
      "Chỉ mô phỏng ba hộp định vị tuyệt đối. Khi cùng mức trong một ngữ cảnh, thứ tự cây quyết định."
    ]
  },
  "object-fit": {
    "introduction": "Thử bố cục ảnh thu nhỏ bằng cảnh quan tổng hợp. Không cần tệp ảnh.",
    "steps": [
      "Nhập kích thước gốc của ảnh và hộp nội dung bằng pixel CSS.",
      "Chọn chế độ khớp và kéo thanh trượt ngang, dọc.",
      "So sánh hai góc nhìn và sao chép các khai báo vào quy tắc CSS của ảnh."
    ],
    "exampleInput": "1600 × 900 → 600 × 600 · cover · 50% 50%",
    "exampleResult": "cover căn giữa hiển thị 900 × 900 pixel ở giữa, bắt đầu từ x = 350.",
    "limitations": [
      "Mỗi trục chấp nhận 0–100% theo bước 1%. Hãy đặt kích thước phần tử riêng.",
      "Giá trị được làm tròn đến 3 chữ số thập phân. Các vùng rất mảnh có thể biến mất ở tỷ lệ xem trước."
    ]
  },
  "dns-serial": {
    "introduction": "Kiểm tra thay đổi SOA đề xuất trước khi phát hành một vùng.",
    "steps": [
      "Nhập số sê-ri SOA hiện tại.",
      "Nhập số sê-ri đề xuất ở hệ thập phân.",
      "Kiểm tra thứ tự và các khoảng số sê-ri mới hơn."
    ],
    "exampleInput": "4294967294 → 1",
    "exampleResult": "1 mới hơn 3 bước vì 0 đứng sau 4294967295.",
    "limitations": [
      "Chỉ so sánh hai số được nhập. Không gửi bất kỳ truy vấn DNS nào.",
      "RFC 1982 coi khoảng cách tiến từ 1 đến 2147483647 là mới hơn. Ở mức 2147483648, thứ tự không xác định."
    ]
  },
  "pg-numeric": {
    "introduction": "Kiểm tra cột PostgreSQL NUMERIC(p,s) hoặc DECIMAL(p,s) trước khi nhập dữ liệu hoặc thu hẹp độ chính xác.",
    "steps": [
      "Nhập một số thập phân có dấu hoặc không dấu bằng chữ số ASCII và dấu chấm thập phân nếu cần.",
      "Đặt độ chính xác p và thang đo s. Khi s lớn hơn p, chỉ các giá trị phần lẻ gần bằng 0 mới vừa.",
      "So sánh giá trị ứng viên đã làm tròn với giới hạn của cột. Nút Sao chép chỉ khả dụng khi giá trị vừa."
    ],
    "exampleInput": "NUMERIC(5, 2)\n999.995",
    "exampleResult": "999.995 làm tròn thành 1000.00, vượt quá giới hạn 999.99. Tăng p lên 6 để lưu được ở cùng thang đo.",
    "limitations": [
      "Tối đa 2.048 ký tự. Không hỗ trợ ký hiệu số mũ, giá trị đặc biệt, SQL, kết nối cơ sở dữ liệu hay các ràng buộc cột khác.",
      "PostgreSQL 15+ làm tròn đến thang đo trước và làm tròn nửa chừng ra xa số 0. Thang đo âm làm tròn sang bên trái dấu chấm thập phân."
    ]
  },
  "frame-timecode": {
    "introduction": "Xác định cùng một điểm cắt trong trình dựng phim hoặc chuỗi ảnh đánh số. Hình đầu tiên có chỉ số 0 và số thứ tự khung hình 1.",
    "steps": [
      "Chọn tốc độ khung hình video. Ở mức 29.97 hoặc 59.94, chọn DF cho drop-frame hoặc NDF cho non-drop-frame.",
      "Nhập chỉ số 1–7 chữ số bắt đầu từ 0, hoặc dùng HH:MM:SS:FF (HH:MM:SS;FF cho DF).",
      "Di chuyển từng khung hình một để kiểm tra điểm cắt. Nút Sao chép chỉ sao chép chỉ số hoặc timecode đã chuyển đổi."
    ],
    "exampleInput": "29.97 DF\n1799",
    "exampleResult": "Chỉ số 1799 là 00:00:59;29. Tiến thêm một khung hình sẽ đến chỉ số 1800 tại 00:01:00;02.",
    "limitations": [
      "Chỉ hỗ trợ tốc độ không đổi, bắt đầu từ 0 và một chu kỳ timecode 24 giờ. Không đọc tệp video hay track timecode.",
      "Thời gian trôi qua là thời điểm bắt đầu của khung hình, làm tròn đến mili giây. Nhãn timecode không phải đồng hồ bấm giờ.",
      "DF bỏ qua nhãn số, không bỏ qua hình ảnh. Ngoại trừ mỗi phút thứ mười, khung hình đầu tiên của mỗi phút được đánh số 02 (29.97 DF) / 04 (59.94 DF)."
    ]
  },
  "cidr-aggregate": {
    "introduction": "Gom gọn danh sách tiền tố (prefix) đã ghi thành tập tương đương nhỏ nhất mà không làm mở rộng phạm vi địa chỉ bao phủ.",
    "steps": [
      "Nhập các CIDR IPv4 hoặc IPv6 đã căn chỉnh dưới dạng mảng chuỗi JSON. Chỉ dùng một họ địa chỉ và độ dài tiền tố thập phân rõ ràng; các bit host khác 0 sẽ bị từ chối.",
      "Các khối trùng lặp hoặc nằm gọn bên trong chỉ tính một lần. Chỉ gộp khi hợp chính xác không đổi; không bao giờ lấp khoảng trống hay âm thầm che bit host. Đầu ra được sắp xếp theo giá trị số và ở dạng tối giản. Địa chỉ IPv6 ánh xạ IPv4 vẫn giữ nguyên là IPv6 và bảo toàn ký pháp hỗn hợp hiện có.",
      "Sao chép hoặc tải xuống rõ ràng toàn bộ danh sách CIDR kết thúc bằng ký tự xuống dòng hoặc báo cáo JSON đầy đủ. JSON bao gồm họ địa chỉ, số lượng đầu vào, mọi tiền tố và điểm đầu cuối, cùng số lượng địa chỉ thập phân chính xác."
    ],
    "exampleInput": "[\n  \"192.0.2.0/25\",\n  \"192.0.2.128/25\",\n  \"192.0.2.64/26\",\n  \"192.0.2.0/25\",\n  \"198.51.100.0/24\"\n]",
    "exampleResult": "Năm đầu vào IPv4 được gộp thành 192.0.2.0/24 và 198.51.100.0/24, tổng cộng 512 địa chỉ phân biệt. Ví dụ IPv6 được gộp thành 2001:db8::/64 với chính xác 18446744073709551616 địa chỉ.",
    "limitations": [
      "Chỉ thực hiện phép hợp tập địa chỉ, không phải chính sách định tuyến hay tường lửa. Số đếm bao gồm mọi địa chỉ, không phân biệt host khả dụng. Không kiểm tra khả năng truy cập, quyền sở hữu, thứ tự ACL, quyền hạn hay xác thực triển khai. Khoảng thô, phép trừ và phép giao nằm ngoài công cụ này; trộn lẫn họ địa chỉ sẽ bị từ chối.",
      "1–128 chuỗi JSON; đầu vào UTF-8 thô tối đa 8.192 byte; mỗi CIDR tối đa 64 ký tự ASCII. Yêu cầu tiền tố thập phân rõ ràng, không khoảng trắng, không zone, ngoặc vuông, netmask hay số 0 đứng đầu ở IPv4. Bất kỳ mục lỗi nào đều ngăn toàn bộ đầu ra và hiển thị vị trí lỗi đầu tiên. Tối đa 2.048 đơn vị UTF-16 sẽ cập nhật ngay; đầu vào lớn hơn chờ 800ms hoặc áp dụng thủ công, có hỗ trợ hủy. Tối đa 128 tiền tố hoàn chỉnh, 128 KiB JSON và 8 KiB văn bản thuần; không cắt bớt. Nội dung nhập hoặc dán có CR/CRLF giữ nguyên byte gốc trong chế độ xem trước chỉ đọc; hãy thay thế để chỉnh sửa lại.",
      "Đầu vào, tệp và kết quả chỉ lưu trong bộ nhớ và bị xóa khi chuyển công cụ/ngôn ngữ hoặc tải lại trang. Không có API, tra cứu mạng, đo từ xa (telemetry), phông chữ ngoài, lưu trạng thái trên URL hay lưu trữ bền vững. Chỉ sao chép/tải xuống khi có yêu cầu."
    ]
  },
  "git-status": {
    "introduction": "Dán đầu ra của lệnh git status --porcelain=v1. Thêm cờ --ignored để bao gồm các mục bị bỏ qua.",
    "steps": [
      "Sử dụng định dạng porcelain v1 theo từng dòng, không kèm tiêu đề branch hoặc stash. Git không in gì khi không có mục nào để báo cáo.",
      "Dấu ngoặc kép và ký tự thoát gạch chéo ngược được giữ nguyên như Git đã in. Dấu mũi tên phân tách đường dẫn gốc và đường dẫn đích.",
      "Một mục có thể được tính là vừa đã stage (staged) vừa chưa stage (unstaged). Xung đột được đếm riêng và mỗi thư mục được tính là một mục."
    ],
    "exampleInput": "MM src/app.ts\nA  tests/app.test.ts\nR  \"old -> notes.md\" -> \"release notes.md\"\nUU src/config.ts\n?? scratch/\n!! build/",
    "exampleResult": "Sáu mục, gồm ba mục đã stage, một mục chưa stage, một mục chưa theo dõi, một mục bị bỏ qua và một mục xung đột.",
    "limitations": [
      "Tối đa 32 KiB văn bản UTF-8 và 200 mục. Hỗ trợ cả LF và CRLF."
    ]
  },
  "git-branch": {
    "introduction": "Kiểm tra tên nhánh (branch) nguyên văn và giải thích cú pháp không hợp lệ mà không cần kết nối tới kho lưu trữ (repository).",
    "steps": [
      "Nhập một mảng chuỗi JSON. Khoảng trắng, chữ hoa/thường và cách viết Unicode được giữ nguyên chính xác.",
      "Tên nhánh nguyên văn cho phép tên một cấp và U+0040, nhưng từ chối HEAD và dấu gạch nối đứng đầu. Từ chối thành phần rỗng/bắt đầu bằng dấu chấm/kết thúc bằng .lock, hai dấu chấm liên tiếp, dấu chấm ở cuối, cú pháp reflog, ký tự điều khiển ASCII/dấu cách/DEL và ~ ^ : ? * [ hoặc dấu gạch chéo ngược. Không cắt khoảng trắng, tự sửa hay chuẩn hóa.",
      "Sao chép hoặc tải xuống rõ ràng toàn bộ JSON: tên gốc, số byte UTF-8, tính hợp lệ, ref đầy đủ (null nếu không hợp lệ), mã lỗi ổn định và số lượng thống kê toàn bộ đầu vào."
    ],
    "exampleInput": "[\n  \"feature/checkout\",\n  \"release/v2.1\",\n  \"HEAD\",\n  \"topic..draft\",\n  \"build.lock/job\",\n  \"@\",\n  \"refs/heads/main\"\n]",
    "exampleResult": "Bảy tên: bốn hợp lệ, ba không hợp lệ. HEAD là tên dành riêng; topic..draft và build.lock/job vi phạm cú pháp. U+0040 là tên nhánh nguyên văn hợp lệ. Một tên có dạng đầy đủ vẫn nhận thêm một tiền tố refs/heads/ nữa.",
    "limitations": [
      "Chỉ kiểm tra cú pháp: không kiểm tra sự tồn tại, quyền hạn, quy tắc dịch vụ lưu trữ từ xa, xung đột tiền tố, tính khả chuyển trên hệ thống tệp hay độ an toàn với shell. Không mở rộng lịch sử hay thực thi lệnh. Các ref có dạng đầy đủ vẫn được coi là tên nguyên văn: refs/heads/main sẽ thành refs/heads/refs/heads/main. Tên hợp lệ không đảm bảo việc tạo nhánh sẽ thành công.",
      "1–128 chuỗi JSON, đầu vào thô tối đa 8.192 byte UTF-8, mỗi tên tối đa 512 byte; đây là giới hạn của công cụ, không phải giới hạn của Git. Lone surrogate, BOM, JSON sai định dạng, phần tử không phải chuỗi và vi phạm giới hạn sẽ báo lỗi mà không tạo đầu ra một phần. Tối đa 2.048 đơn vị UTF-16 cập nhật ngay lập tức; đầu vào lớn hơn chờ 800ms hoặc áp dụng thủ công và có thể hủy. Bảng xem trước 32 hàng; JSON hoàn chỉnh giới hạn ở 128 KiB. Dán/nhập CR/CRLF giữ nguyên byte gốc trong chế độ xem trước chỉ đọc; hãy thay thế để tiếp tục chỉnh sửa.",
      "Đầu vào/kết quả chỉ lưu trong bộ nhớ và bị xóa khi chuyển công cụ/ngôn ngữ hoặc tải lại trang. Tệp được đọc cục bộ. Không kết nối tới kho lưu trữ, API, đo từ xa hay phông chữ ngoài. Đầu vào/kết quả không bao giờ được đưa vào URL hay lưu trữ bền vững. Chỉ sao chép/tải xuống khi có yêu cầu."
    ]
  },
  "csv-key-diff": {
    "introduction": "Sử dụng công cụ này để kiểm tra hai bản xuất dữ liệu sau khi di chuyển (migration) hoặc nhập dữ liệu. Hãy đọc phần tóm tắt lược đồ trước, sau đó kiểm tra các hàng để xem giá trị nào đã thay đổi.",
    "steps": [
      "Dán hoặc nhập cả hai bảng. Thiết lập định dạng cho từng bảng, sau đó chọn một hoặc nhiều cột chung làm khóa.",
      "Bản tải xuống bao gồm tất cả các thay đổi. Văn bản dạng công thức và các giá trị bắt đầu bằng dấu nháy đơn sẽ được thêm một dấu nháy đơn bảo vệ. Hãy nhập các cột dưới dạng văn bản để giữ nguyên ID trong bảng tính."
    ],
    "exampleInput": "Before\nid,name,legacy\n001,Ada,x\n002,Lin,y\n\nAfter\nid,name,region\n003,Jo,EU\n001,Ada Lovelace,UK",
    "exampleResult": "Giá trị name của 001 đã thay đổi, 002 đã bị xóa và 003 đã được thêm mới. Cột legacy đã bị xóa và cột region đã được thêm vào.",
    "limitations": [
      "Thứ tự hàng và cột không ảnh hưởng đến việc đối chiếu. Các cột được thêm và bị xóa được liệt kê riêng biệt và các ô của chúng được tính là thay đổi trên những hàng khớp khóa.",
      "Mỗi đầu vào cho phép tối đa 256 KiB, 5.000 bản ghi dữ liệu, 32 cột và 20.000 ô dữ liệu. Các phép so sánh lớn hơn sẽ chờ 800 ms hoặc có thể áp dụng thủ công và hủy bỏ.",
      "Dữ liệu chỉ lưu trong bộ nhớ trình duyệt. Chỉ thao tác tải xuống CSV rõ ràng mới ghi kết quả ra tệp."
    ]
  },
  "binary-hex": {
    "introduction": "Kiểm tra chính xác từng byte trong tệp mà không cần mở dưới dạng văn bản hay gửi đi nơi khác. Sao chép trang hiện tại dưới dạng bản kết xuất hex văn bản thuần túy và chọn một vị trí khớp (offset) để nhảy tới đó.",
    "steps": [
      "Mở tệp nhị phân cục bộ hoặc dán các cặp byte thập lục phân đầy đủ. Chỉ cho phép dùng dấu cách ASCII, tab, CR và LF để phân tách các cặp.",
      "Sử dụng hệ thập phân hoặc hệ thập lục phân 0x. Mỗi trang bắt đầu tại đúng vị trí offset và hiển thị tối đa 512 byte.",
      "Chọn điểm bắt đầu và độ dài tính bằng byte theo hệ thập phân hoặc hệ thập lục phân 0x. Phạm vi tìm kiếm chỉ nằm trong khoảng đó, tối đa 4 MiB, và bao gồm cả các kết quả khớp chồng lấn."
    ],
    "exampleInput": "41 72 6D 79 20 4B 6E 69 66 65 00 FF 20 E6 97 A5 E6 9C AC 0A C2 A9",
    "exampleResult": "Byte thứ 10 là NUL (00). Byte thứ 11 là FF, không phải mã UTF-8 hợp lệ. Khi tìm kiếm E6 từ byte 0 qua 22 byte sẽ tìm thấy 0x0000000d và 0x00000010.",
    "limitations": [
      "Tệp có dung lượng tối đa 1 TiB. Văn bản hex tối đa 65.536 ký tự bao gồm cả ký tự phân tách.",
      "Nhập từ 1–256 cặp byte đầy đủ, tối đa 1.024 ký tự bao gồm cả ký tự phân tách.",
      "Mỗi trang được giải mã riêng biệt. Các chuỗi sai định dạng hoặc bị tách rời sẽ tạo ra . Ký tự điều khiển và định dạng được hiển thị dưới dạng chuỗi thoát (escape). Các byte ASCII không in được hiển thị bằng dấu chấm trong bản kết xuất.",
      "Chế độ xem chỉ đọc phần dữ liệu được yêu cầu, tối đa 512 byte. Các tìm kiếm từ 4 KiB trở xuống chạy ngay lập tức. Các tìm kiếm lớn hơn sử dụng độ trễ tự động 800 ms hoặc áp dụng thủ công, có hỗ trợ hủy và thời gian chờ 5 giây. 64 vị trí khớp đầu tiên sẽ được hiển thị và tổng số lượng bao gồm toàn bộ phạm vi được yêu cầu.",
      "Đầu vào và kết quả chỉ lưu trong bộ nhớ trình duyệt. Thao tác sao chép rõ ràng chỉ bao gồm trang hex/ASCII hiện tại."
    ]
  },
  "gitignore": {
    "introduction": "Xem trước các đường dẫn chưa được theo dõi nào sẽ bị Git bỏ qua. Sử dụng số thứ tự quy tắc được báo cáo để tìm các kết quả khớp ngoài ý muốn hoặc xem thư mục cha nào đang ngăn quy tắc phủ định có hiệu lực.",
    "steps": [
      "Dán tệp .gitignore gốc và mỗi dòng một đường dẫn tương đối. Dùng dấu / giữa các thành phần và kết thúc đường dẫn thư mục bằng dấu /.",
      "Coi dấu gạch chéo ngược trong các đường dẫn ứng viên là ký tự phân tách của Windows",
      "Tải xuống báo cáo JSON"
    ],
    "exampleInput": "Root .gitignore rules\n# Build artifacts\nbuild/\n!build/keep.txt\n*.log\n!keep.log\n/docs/**/draft?.md\n\nCandidate paths\nbuild/keep.txt\nlogs/run.log\nlogs/keep.log\ndocs/notes/draft1.md\ndocs/guide.md",
    "exampleResult": "build/keep.txt bị bỏ qua vì build/ bị bỏ qua ở dòng 2. logs/keep.log được giữ lại theo dòng 5, và docs/notes/draft1.md bị bỏ qua theo dòng 6.",
    "limitations": [
      "Quy tắc khớp cuối cùng sẽ được áp dụng cho mỗi đường dẫn. Nếu một thư mục cha bị bỏ qua, thư mục bị bỏ qua gần gốc nhất sẽ quyết định kết quả. Kiểm tra phân biệt chữ hoa/thường này áp dụng một tệp quy tắc gốc cho các đường dẫn chưa được theo dõi. Các quy tắc lồng nhau và toàn cục, tệp đã theo dõi và liên kết tượng trưng (symlink) nằm ngoài phạm vi công cụ.",
      "Đường dẫn có tối đa 32 thành phần và không được chứa thành phần rỗng, . hoặc ... Dấu cách có ý nghĩa phân biệt. Đối với đường dẫn Windows, chỉ bật chuyển đổi ký tự phân tách cho các đường dẫn ứng viên và bỏ qua ký tự ổ đĩa cũng như tiền tố UNC.",
      "Cả hai đầu vào đều nhận UTF-8 với LF hoặc CRLF. Ký tự BOM ở đầu tệp quy tắc sẽ được bỏ qua. Các lần chạy lớn sử dụng worker có thể hủy với tự động áp dụng sau 800 ms, áp dụng thủ công và thời gian chờ 5 giây. Vượt quá giới hạn xử lý sẽ không tạo ra báo cáo.",
      "Đầu vào và kết quả chỉ lưu trong bộ nhớ trình duyệt. Sử dụng tính năng tải xuống JSON để lưu một bản sao cục bộ."
    ]
  },
  "hreflang": {
    "introduction": "Sử dụng công cụ này trước khi xuất bản các trang đã bản địa hóa hoặc khi gỡ lỗi thiếu liên kết quay lại (return link). Sao chép phần head thực tế từ mỗi phiên bản bạn muốn so sánh.",
    "steps": [
      "Nhập URL HTTP(S) tuyệt đối của mỗi trang và dán phần HTML head hoặc toàn bộ tài liệu của trang đó.",
      "Không nguồn nào có thể xác minh liên kết quay lại từ các đích nằm ngoài cặp trang này."
    ],
    "exampleInput": "Page A\nhttps://example.test/ja/\n<head>\n<link rel=\"alternate\" hreflang=\"ja\" href=\"https://example.test/ja/\">\n<link rel=\"alternate\" hreflang=\"en\" href=\"https://en.example.test/guide/?edition=2&amp;view=full\">\n<link rel=\"alternate\" hreflang=\"x-default\" href=\"https://en.example.test/guide/?edition=2&amp;view=full\">\n<link rel=\"alternate\" hreflang=\"ko\" href=\"https://example.test/ko/\">\n</head>\n\nPage B\nhttps://en.example.test/guide/?edition=2&view=full\n<link rel=\"alternate\" hreflang=\"ja\" href=\"https://example.test/ja/\">\n<link rel=\"alternate\" hreflang=\"en\" href=\"https://en.example.test/guide/?edition=2&amp;view=full\">\n<link rel=\"alternate\" hreflang=\"x-default\" href=\"https://en.example.test/guide/?edition=2&amp;view=full\">\n<link rel=\"alternate\" hreflang=\"ko\" href=\"https://example.test/ko/\">",
    "exampleResult": "Hai trang liệt kê cùng một URL đích tiếng Nhật và tiếng Anh. Liên kết dự phòng (x-default) dùng chung URL tiếng Anh. Đích tiếng Hàn chưa được xác minh.",
    "limitations": [
      "Định dạng ngôn ngữ, hệ chữ viết và khu vực được kiểm tra. Việc gán mã thực tế, trang đang hoạt động, HTTP header, sơ đồ trang web (sitemap) và lập chỉ mục nằm ngoài phạm vi kiểm tra.",
      "Mỗi nguồn HTML bị giới hạn ở 64 KiB và 64 khai báo. URL và giá trị ngôn ngữ bị giới hạn lần lượt ở 2.048 và 64 byte UTF-8. Khi tổng số vượt quá 4.096 đơn vị UTF-16, quá trình kiểm tra sẽ chờ 800 ms hoặc có thể áp dụng thủ công và hủy bỏ.",
      "Đầu vào và kết quả chỉ lưu trong bộ nhớ trình duyệt. Không có mã HTML nào được kết xuất hay tài nguyên nào được yêu cầu từ đó."
    ]
  },
  "icalendar": {
    "introduction": "Kiểm tra các sự kiện, mã định danh múi giờ và định nghĩa lặp lại từ tệp iCalendar (.ics) cục bộ hoặc văn bản đã dán.",
    "steps": [
      "Mở tệp .ics mã hóa UTF-8 hoặc dán nội dung của tệp. Mở rộng một sự kiện để xem các trường và phiên bản lặp lại gốc của nó.",
      "Đây là công cụ kiểm tra sự kiện theo chuẩn RFC 5545. Công cụ hiển thị ngày tháng và định nghĩa lặp lại được ghi nhận mà không chuyển đổi múi giờ hay mở rộng các lần lặp. Chẩn đoán chỉ bao gồm các trường đã chọn. Hãy kiểm tra tệp gốc để xem các thuộc tính và thành phần khác.",
      "Sao chép hoặc tải xuống toàn bộ báo cáo kiểm tra. Giới hạn xem trước và mọi chẩn đoán bị lược bỏ đều được hiển thị ở phía trên."
    ],
    "exampleInput": "BEGIN:VCALENDAR\nVERSION:2.0\nPRODID:-//Army Knife//Synthetic Calendar//EN\nBEGIN:VTIMEZONE\nTZID:Example/Office\nBEGIN:STANDARD\nDTSTART:20260101T000000\nTZOFFSETFROM:+0900\nTZOFFSETTO:+0900\nEND:STANDARD\nEND:VTIMEZONE\nBEGIN:VEVENT\nUID:planning@example.invalid\nDTSTAMP:20261101T000000Z\nDTSTART;TZID=Example/Office:20261125T090000\nSUMMARY:Planning\\,\n  review\nRRULE:FREQ=WEEKLY;COUNT=4\nEXDATE;TZID=Example/Office:20261202T090000\nEND:VEVENT\nBEGIN:VEVENT\nUID:planning@example.invalid\nDTSTAMP:20261101T000000Z\nRECURRENCE-ID;TZID=Example/Office:20261209T090000\nDTSTART;TZID=Example/Office:20261209T110000\nSUMMARY:Moved planning\nEND:VEVENT\nBEGIN:VEVENT\nUID:all-day@example.invalid\nDTSTAMP:20261101T000000Z\nDTSTART;VALUE=DATE:20261126\nDTEND;VALUE=DATE:20261127\nSUMMARY:Office closure\nEND:VEVENT\nEND:VCALENDAR",
    "exampleResult": "Ví dụ bao gồm một sự kiện lặp lại hằng tuần, một lần diễn ra được dời lịch, một ngày nghỉ cả ngày và múi giờ Example/Office.",
    "limitations": [
      "Giới hạn gồm đầu vào 256 KiB, 8.192 dòng vật lý, 8.192 đơn vị UTF-16 mỗi dòng đã mở (unfolded line), 512 thành phần, độ sâu lồng nhau 8 và 1 MiB JSON. Đầu vào vượt quá 4.096 đơn vị UTF-16 sẽ chờ 800 ms hoặc có thể áp dụng thủ công. Tác vụ worker sẽ hết thời gian chờ sau 5 giây và có thể hủy bỏ.",
      "Đầu vào và kết quả chỉ lưu trong bộ nhớ và sẽ bị xóa khi điều hướng trang hoặc tải lại. Tệp được đọc cục bộ. Không có tài nguyên từ xa hay dịch vụ lịch nào được truy cập."
    ]
  },
  "redis-slots": {
    "introduction": "Tính toán slot và hash tag của các khóa UTF-8 đã ghi nhận, đồng thời so sánh vị trí phân bổ của chúng mà không cần kết nối tới Redis.",
    "steps": [
      "Nhập một mảng chuỗi JSON. Dùng chuỗi rỗng cho khóa rỗng; dấu cách và ký tự điều khiển đã thoát là một phần của khóa.",
      "Băm đoạn văn bản khác rỗng nằm giữa dấu ngoặc nhọn mở đầu tiên và dấu ngoặc nhọn đóng kế tiếp; nếu không, băm toàn bộ khóa. Cặp ngoặc đầu tiên rỗng sẽ ngăn việc tìm kiếm tag phía sau. CRC16/XMODEM chia lấy dư cho 16384 cho ra các slot từ 0–16383. Văn bản không bao giờ bị cắt khoảng trắng hay chuẩn hóa.",
      "Sao chép hoặc tải xuống rõ ràng toàn bộ báo cáo JSON, bao gồm khóa gốc, tag đã chọn, số byte, mã CRC16 thập lục phân 4 chữ số, số slot nguyên và tổng hợp slot cho toàn bộ đầu vào."
    ],
    "exampleInput": "[\"{user1000}.following\", \"{user1000}.followers\", \"foo{}{bar}\", \"foo{{bar}}zap\", \"\"]",
    "exampleResult": "Hai khóa ví dụ đầu tiên chọn user1000 và dùng chung slot 3443. Cặp ngoặc nhọn đầu tiên rỗng khiến toàn bộ khóa được băm; các ngoặc lồng nhau chọn phần bên trong đầu tiên. Khóa rỗng được băm vào slot 0.",
    "limitations": [
      "Chỉ tính toán số học slot cục bộ. Các slot bằng nhau có thể do đụng độ và không chứng minh khóa giống nhau, khóa tồn tại, vị trí node, tính khả dụng hay lệnh thành công. Chỉ hỗ trợ khóa văn bản UTF-8; khóa nhị phân tùy ý và tối ưu hóa slot theo mẫu glob nằm ngoài phạm vi công cụ.",
      "1–128 chuỗi JSON; đầu vào thô tối đa 8.192 byte UTF-8; mỗi khóa sau giải mã tối đa 1.024 byte. Hỗ trợ khóa rỗng và NUL/CR/LF đã thoát. Từ chối lone surrogate, BOM, JSON sai định dạng và phần tử không phải chuỗi mà không tạo đầu ra một phần. Tối đa 2.048 đơn vị UTF-16 áp dụng ngay lập tức; đầu vào lớn hơn chờ 800ms hoặc áp dụng thủ công, có hỗ trợ hủy. Bảng có nhãn hiển thị 32 hàng; JSON hoàn chỉnh giới hạn ở 64 KiB. Nội dung dán và nhập có CR/CRLF giữ nguyên byte gốc trong chế độ xem trước chỉ đọc được bảo vệ; hãy dùng thay thế để tiếp tục chỉnh sửa.",
      "Đầu vào và kết quả chỉ lưu trong bộ nhớ và bị xóa khi chuyển công cụ/ngôn ngữ hoặc tải lại trang. Tệp được đọc cục bộ; BOM được giữ lại để từ chối. Không kết nối tới máy chủ, công cụ phân tích hay đo từ xa. Không lưu đầu vào hay kết quả trong URL hay lưu trữ bền vững. Chỉ sao chép/tải xuống khi có yêu cầu."
    ]
  },
  "websocket-accept": {
    "introduction": "Tính toán giá trị Sec-WebSocket-Accept kỳ vọng từ khóa client đã ghi lại và so sánh phản hồi cục bộ mà không cần mở kết nối.",
    "steps": [
      "Dán giá trị của các trường mà không kèm tên header. Để trống hoàn toàn phần phản hồi nếu chỉ muốn tính toán. Các chỉnh sửa nhỏ được áp dụng ngay lập tức.",
      "Sao chép hoặc tải xuống riêng biệt toàn bộ báo cáo JSON và header phản hồi kỳ vọng. Chỉ riêng header không phải là một phản hồi HTTP hoàn chỉnh."
    ],
    "exampleInput": "Sec-WebSocket-Key → dGhlIHNhbXBsZSBub25jZQ==\nSec-WebSocket-Accept → s3pPLMBiTxaQ9kYGzzhZRbK+xOo=",
    "exampleResult": "Khóa ví dụ công khai theo RFC 6455 là dGhlIHNhbXBsZSBub25jZQ== tạo ra s3pPLMBiTxaQ9kYGzzhZRbK+xOo=. Phản hồi mẫu đã ghi khớp chính xác; không có yêu cầu mạng nào được thực hiện.",
    "limitations": [
      "Accept = Base64(SHA-1(encoded Key + GUID)). Băm chuỗi văn bản Base64 ASCII của khóa, không phải nonce đã giải mã. SHA-1 là bước giao thức cố định của RFC 6455.",
      "Chỉ hai giá trị trường đã ghi này được kiểm tra. Kết quả khớp không xác thực toàn bộ quá trình bắt tay (handshake), danh tính đối tác, tính ngẫu nhiên của nonce, TLS, HTTP/2 extended CONNECT, khả năng kết nối hay các frame. Không có socket nào được mở và không có khóa nào được tạo.",
      "Mỗi đầu vào thô tối đa: 128 byte UTF-8. Khóa: Base64 chuẩn có đệm đúng quy cách cho 16 byte (24 ký tự). Phản hồi: 20 byte (28 ký tự). Chỉ loại bỏ dấu cách/tab ASCII ở hai đầu. Các bit đệm khác 0, Base64URL, thiếu ký tự đệm, ngắt dòng, tên header, danh sách và các khoảng trắng khác đều bị từ chối. Phản hồi chỉ chứa khoảng trắng là không hợp lệ; chỉ trường trống hoàn toàn mới bỏ qua việc so sánh.",
      "Thao tác hủy sẽ dừng chờ và loại bỏ kết quả đến muộn; thao tác này không thể ngắt chính quá trình băm gốc (native digest).",
      "Đầu vào và báo cáo chỉ lưu trong bộ nhớ và bị xóa khi chuyển công cụ/ngôn ngữ hoặc tải lại trang. Các tệp UTF-8 được kéo thả rõ ràng sẽ được đọc cục bộ; BOM được giữ lại và bị từ chối. Không gửi yêu cầu, ghi nhật ký, lưu trong URL hay lưu trữ bền vững đối với đầu vào/kết quả. Sao chép và tải xuống đòi hỏi thao tác rõ ràng."
    ]
  },
  "http-accept": {
    "introduction": "So sánh các dải Accept đã ghi nhận với các Content-Type được cung cấp: trọng số q chính xác, thứ tự ưu tiên ký tự đại diện (wildcard) và các trường hợp loại trừ, không gửi yêu cầu mạng.",
    "steps": [
      "Nhập giá trị Accept và mỗi dòng một Content-Type được cung cấp. Một trường có mặt nhưng rỗng khác với trường bị thiếu.",
      "Độ cụ thể quyết định giá trị q trước khi xếp hạng các lựa chọn. Giá trị q=0 chính xác sẽ ghi đè wildcard dương; thiếu q tương đương q=1. Trọng số tính chính xác đến hàng phần nghìn.",
      "So sánh các dải chi phối và giá trị q chính xác, sau đó chủ động sao chép/tải xuống báo cáo JSON đầy đủ nếu cần."
    ],
    "exampleInput": "text/*;q=0.5, text/html;q=0, application/json, application/*;q=0.8, */*;q=0.1\n\ntext/html\ntext/plain; charset=utf-8\napplication/problem+json\napplication/json\nimage/png",
    "exampleResult": "application/json đứng đầu với q=1. text/html bị loại trừ bởi quy tắc cụ thể q=0 mặc dù có text/*;q=0.5.",
    "limitations": [
      "Mô hình tham số ASCII nguyên văn: tên/type/subtype và giá trị charset không phân biệt hoa thường; các giá trị khác khớp chính xác sau khi bỏ ngoặc kép. Không có tham số mặc định, ngữ nghĩa đăng ký (registry), bí danh hậu tố/charset, đàm phán ngôn ngữ hay mã hóa. Chỉ hỗ trợ wildcard */* và type/*. Các giá trị q có độ cụ thể ngang nhau nhưng xung đột sẽ xóa báo cáo do nhập nhằng.",
      "Các lựa chọn dương được xếp hạng theo q, và thứ tự liệt kê được dùng để phân định khi bằng điểm trong bản xem trước này. Điều này không đảm bảo lựa chọn thực tế của máy chủ.",
      "Không có kết quả khớp không đảm bảo mã HTTP 406: máy chủ có thể bỏ qua Accept. Không có máy chủ nào được kết nối hoặc kiểm thử.",
      "Mỗi đầu vào thô tối đa: 8 KiB UTF-8. Tối đa 32 dải / 64 vị trí dấu phẩy, 32 lựa chọn / 64 dòng LF hoặc CRLF, 16 tham số duy nhất / 32 vị trí dấu chấm phẩy cho mỗi mục. Các vị trí rỗng đều được tính. Tổng ký tự trên 2,048: độ trễ 800ms, áp dụng thủ công hoặc hủy chờ. Không trả về kết quả một phần.",
      "Đầu vào và báo cáo chỉ lưu trong bộ nhớ và sẽ bị xóa khi điều hướng, đổi ngôn ngữ hoặc tải lại trang. Chỉ sao chép/tải xuống chủ động mới xuất JSON. Đầu vào không đi vào yêu cầu mạng, URL, bộ lưu trữ hay nhật ký."
    ]
  },
  "http-link": {
    "introduction": "Kiểm tra cục bộ các đích phân trang, quan hệ (rel) và tham số Link theo thứ tự đã ghi nhận, không truy xuất URL.",
    "steps": [
      "Dán một giá trị trường gộp không kèm Link: hay dấu xuống dòng. Nối nhiều giá trị bằng dấu phẩy. Các chỉnh sửa nhỏ được áp dụng ngay lập tức.",
      "Đọc đích chưa phân giải, giá trị rel đầu tiên và từng tham số. Chủ động sao chép hoặc tải xuống JSON nếu cần."
    ],
    "exampleInput": "<https://api.example.invalid/items?page=2&per_page=20>; rel=\"next\"; title=\"Next, page\", <?page=9>; rel=\"last\"; type=\"application/json\", </assets/site.css>; rel=\"preload stylesheet\"; as=style",
    "exampleResult": "Ba đích đã ghi nhận: trang tiếp theo (next), trang cuối (last) và một liên kết preload/stylesheet. Dấu phẩy trong ngoặc kép được giữ nguyên trong title; các đích tương đối không bị biến đổi.",
    "limitations": [
      "Chỉ kiểm tra cấu trúc. Đích và anchor giữ nguyên dạng chưa phân giải; không kiểm tra tính hợp lệ của URI, mục đăng ký (registry), giải mã title* hay ngữ nghĩa thuộc tính. Không truy cập bất kỳ liên kết nào.",
      "UTF-8 thô tối đa: 8 KiB; 32 liên kết; 64 vị trí dấu phẩy bao gồm vị trí rỗng; 32 tham số mỗi liên kết. Trên 2,048 ký tự: độ trễ 800ms/áp dụng thủ công kèm hủy tác vụ đang chờ. Không có báo cáo một phần.",
      "Đầu vào và kết quả chỉ lưu trong bộ nhớ. Điều hướng, đổi ngôn ngữ và tải lại trang sẽ xóa chúng. Chỉ sao chép/tải xuống chủ động mới xuất kết quả."
    ]
  },
  "chrome-trace": {
    "introduction": "Mỗi tác vụ được xác nhận bao gồm vị trí sự kiện, ID tiến trình và luồng, dấu thời gian trace và thời lượng đã trôi qua.",
    "steps": [
      "Lưu bản ghi từ bảng Performance của Chrome DevTools, sau đó mở tệp .json hoặc .json.gz tại đây. Quá trình phân tích chạy trực tiếp trong tab trình duyệt này.",
      "Chọn Áp dụng để chạy ngay hoặc giữ bật tự động áp dụng. Kiểm tra thời lượng và các bản ghi chưa chắc chắn."
    ],
    "exampleInput": "{\n  \"metadata\": {\n    \"source\": \"DevTools\",\n    \"dataOrigin\": \"TraceEvents\"\n  },\n  \"traceEvents\": [\n    {\n      \"ph\": \"M\",\n      \"cat\": \"__metadata\",\n      \"name\": \"thread_name\",\n      \"pid\": 101,\n      \"tid\": 7,\n      \"args\": {\n        \"name\": \"CrRendererMain\"\n      }\n    },\n    {\n      \"ph\": \"M\",\n      \"cat\": \"__metadata\",\n      \"name\": \"thread_name\",\n      \"pid\": 202,\n      \"tid\": 7,\n      \"args\": {\n        \"name\": \"CrBrowserMain\"\n      }\n    },\n    {\n      \"ph\": \"X\",\n      \"cat\": \"disabled-by-default-devtools.timeline\",\n      \"name\": \"RunTask\",\n      \"pid\": 101,\n      \"tid\": 7,\n      \"ts\": 100000,\n      \"dur\": 50001\n    },\n    {\n      \"ph\": \"X\",\n      \"cat\": \"disabled-by-default-devtools.timeline\",\n      \"name\": \"RunTask\",\n      \"pid\": 101,\n      \"tid\": 7,\n      \"ts\": 200000,\n      \"dur\": 50000\n    },\n    {\n      \"ph\": \"X\",\n      \"cat\": \"disabled-by-default-devtools.timeline\",\n      \"name\": \"RunTask\",\n      \"pid\": 202,\n      \"tid\": 7,\n      \"ts\": 100000,\n      \"dur\": 60000\n    }\n  ]\n}",
    "exampleResult": "Tác vụ renderer dài 50,001 µs được tính. Tác vụ dài đúng 50,000 µs và tác vụ thuộc luồng trình duyệt (browser thread) bị loại trừ.",
    "limitations": [
      "Giới hạn tối đa 8 MiB JSON, 4 MiB đầu vào gzip, 8 MiB sau khi giải nén, 50,000 sự kiện, 250,000 giá trị JSON và 10 giây xử lý.",
      "Sử dụng siêu dữ liệu tên luồng renderer và các sự kiện RunTask hoàn chỉnh. Thời gian dùng đơn vị micro giây nguyên chính xác. Theo dõi đồng thời tất cả các renderer đã xác định, bao gồm cả từ các frame hoặc trang riêng biệt."
    ]
  },
  "json-patch": {
    "introduction": "JSON Patch trỏ tới từng giá trị riêng lẻ bằng JSON Pointer. Mỗi thao tác tác động lên tài liệu do thao tác trước để lại, giúp bạn kiểm chứng chỉ mục mảng và điều kiện tiên quyết trước khi áp dụng bản vá ở nơi khác.",
    "steps": [
      "Dán tài liệu JSON gốc và một mảng các thao tác vá (patch). Các chỉnh sửa nhẹ được áp dụng ngay lập tức. Đầu vào dài hơn hoặc phức tạp hơn sẽ chờ 800 ms hoặc có thể áp dụng thủ công.",
      "Thao tác xóa gốc (root) bị từ chối vì sẽ không còn tài liệu JSON nào. Đầu vào và kết quả chỉ lưu trong tab trình duyệt này. Sao chép và tải xuống chỉ khả dụng sau khi mọi thao tác đều thành công."
    ],
    "exampleInput": "Baseline JSON\n{\"items\":[\"a\",\"b\",\"c\"],\"meta\":{\"x/y\":{\"n\":1}}}\n\nJSON Patch operations\n[\n  {\n    \"op\": \"move\",\n    \"from\": \"/items/0\",\n    \"path\": \"/items/2\"\n  },\n  {\n    \"op\": \"test\",\n    \"path\": \"/items/0\",\n    \"value\": \"b\"\n  },\n  {\n    \"op\": \"copy\",\n    \"from\": \"/meta/x~1y\",\n    \"path\": \"/meta/snapshot\"\n  },\n  {\n    \"op\": \"replace\",\n    \"path\": \"/meta/x~1y/n\",\n    \"value\": 2\n  }\n]",
    "exampleResult": "{\"items\":[\"b\",\"c\",\"a\"],\"meta\":{\"x/y\":{\"n\":2},\"snapshot\":{\"n\":1}}}",
    "limitations": [
      "Hỗ trợ các thao tác add, remove, replace, move, copy và test. Đường dẫn sử dụng JSON Pointer. \"\" trỏ tới gốc (root), và \"/\" trỏ tới thành phần có khóa rỗng.",
      "Các khóa trùng lặp và số bị mất độ chính xác sẽ bị từ chối.",
      "Mỗi đầu vào chấp nhận tối đa 16 KiB UTF-8 và 2,000 giá trị JSON. Tối đa 128 thao tác, độ sâu 32, 4,000 giá trị kết quả và 128 KiB JSON nén ở mỗi bước."
    ]
  },
  "json-merge-patch": {
    "introduction": "Xem trước việc gộp đối tượng theo RFC 7396, xóa thành phần null và thay thế toàn bộ mảng bằng tài liệu đích và bản vá, không gửi yêu cầu mạng.",
    "steps": [
      "Nhập tài liệu JSON đích và tài liệu JSON Merge Patch vào các ô được gắn nhãn tương ứng. Chỉnh sửa nhỏ áp dụng ngay lập tức; chỉnh sửa lớn hơn dùng điều khiển trễ/thủ công.",
      "Kiểm tra tài liệu sau khi gộp, đặc biệt là các khóa đã xóa và các mảng bị thay thế. Chủ động sao chép hoặc tải xuống JSON kết quả khi cần."
    ],
    "exampleInput": "Target JSON:\n{\n  \"title\": \"Draft\",\n  \"owner\": { \"name\": \"Aoi\", \"contact\": \"test@example.invalid\" },\n  \"tags\": [\"old\", \"keep?\"],\n  \"archived\": false\n}\n\nMerge Patch JSON:\n{\n  \"title\": \"Published\",\n  \"owner\": { \"contact\": null },\n  \"tags\": [\"new\"]\n}",
    "exampleResult": "title trở thành Published; owner.name và archived được giữ nguyên; owner.contact bị xóa; tags chỉ còn lại [new].",
    "limitations": [
      "Thành phần đối tượng có giá trị null sẽ xóa khóa đó; khóa không được nhắc tới sẽ giữ nguyên. Mảng được thay thế nguyên khối, bao gồm cả phần tử null. Bản vá null ở cấp cao nhất tạo ra null. Bản vá đối tượng áp dụng lên giá trị không phải đối tượng sẽ bắt đầu từ một đối tượng rỗng.",
      "Chỉ xem trước giá trị RFC 7396 cục bộ. Không áp dụng các thao tác RFC 6902 JSON Patch, không gửi HTTP PATCH, không sửa tệp, không kiểm tra schema hay dự đoán hành vi máy chủ.",
      "Khóa trùng lặp và số bị mất chữ số thập phân bị từ chối. Số nguyên không an toàn, tràn số trên và tràn số dưới không được hỗ trợ. Định dạng, thứ tự khóa đối tượng, cách viết số và số âm không (-0) có thể thay đổi.",
      "Mỗi đầu vào UTF-8 thô tối đa: 16 KiB, 2,000 giá trị JSON, độ sâu 32 (gốc là 0). Kết quả: 4,000 giá trị, độ sâu 32, 128 KiB JSON định dạng sẵn. Tổng đầu vào trên 2,048 ký tự: độ trễ 800ms hoặc áp dụng thủ công có hủy. Mọi lỗi sẽ xóa toàn bộ kết quả; không có dữ liệu nào bị cắt bớt.",
      "Đầu vào và kết quả chỉ lưu trong bộ nhớ và sẽ bị xóa khi điều hướng, đổi ngôn ngữ hoặc tải lại trang. Chỉ sao chép/tải xuống chủ động mới xuất tài liệu đã gộp. Đầu vào không đi vào URL, bộ lưu trữ, nhật ký hay yêu cầu mạng."
    ]
  },
  "content-range": {
    "introduction": "Kiểm tra một Content-Range byte đã ghi lại với số đếm chính xác của khoảng, tổng số, tiền tố và hậu tố mà không cần liên hệ với máy chủ.",
    "steps": [
      "Dán một giá trị trường hoặc một dòng Content-Range:. Phép tính có giới hạn này cập nhật ngay lập tức, ngay cả khi đã tắt tự động áp dụng trễ.",
      "Sao chép hoặc tải xuống báo cáo JSON đầy đủ một cách tường minh. Số đếm tiền tố/hậu tố và độ phủ toàn bộ là mô tả số học, không phải bằng chứng cho thấy các byte đã được nhận."
    ],
    "exampleInput": "Content-Range: bytes 9007199254740993-9007199254741992/9007199254742993",
    "exampleResult": "Mẫu tổng hợp bắt đầu tại 9007199254740993, lớn hơn Number.MAX_SAFE_INTEGER. Khoảng bao gồm hai đầu và hậu tố ở cuối mỗi phần đều chính xác là 1000 byte; không có số nguyên nào bị làm tròn.",
    "limitations": [
      "Chỉ xử lý cú pháp và số học trường byte đã ghi lại. Độ lệch (offset) bắt đầu từ 0 và bao gồm cả hai điểm đầu cuối. Số đếm liên quan đến bản biểu diễn đã chọn (các byte đã mã hóa khi áp dụng mã hóa nội dung), không phải tiến trình tải xuống hay đóng khung đường truyền. Không thực hiện kiểm tra mã trạng thái, khớp yêu cầu, Content-Length, phần thân, multipart, giải nén hay xác thực tiếp tục tải an toàn.",
      "Đối với dạng bytes */length, chỉ có độ dài đầy đủ được khai báo là khả dụng. Không có khoảng nào hiện diện; điều này không ngụ ý phần thân phản hồi có kích thước 0 byte hoặc xác thực yêu cầu ban đầu.",
      "Đầu vào thô: 256 byte UTF-8. Mỗi phần thập phân: 1–40 chữ số ASCII, bao gồm cả các số 0 đứng đầu; các số đếm suy ra có thể có 41 chữ số. Chỉ hỗ trợ bytes first-last/length, bytes first-last/* và bytes */length. Chấp nhận một dấu cách ASCII sau bytes; dấu cách/tab ASCII ở bên ngoài và tiền tố Content-Range: tùy chọn. Không hỗ trợ gộp dòng (folding), trường bổ sung, đơn vị thay thế hay kết quả từng phần. Số nguyên được xuất dưới dạng chuỗi thập phân chính xác; null có nghĩa là không xác định/không áp dụng.",
      "Đầu vào và báo cáo chỉ lưu trong bộ nhớ và bị xóa khi chuyển công cụ/ngôn ngữ hoặc tải lại trang. Các tệp UTF-8 được kéo thả tường minh được đọc cục bộ; BOM được giữ lại và bị từ chối bởi văn phạm ASCII. Không có yêu cầu gửi đầu vào/kết quả, nhật ký, URL hay lưu trữ lâu dài. Sao chép và tải xuống là thao tác tường minh."
    ]
  },
  "http-vary": {
    "introduction": "So sánh hai yêu cầu đã ghi lại bằng trường Vary của phản hồi được lưu trữ để kiểm tra xem các tiêu đề được chỉ định có khớp nhau hay không.",
    "steps": [
      "Dán trường Vary từ phản hồi được lưu trữ và các tiêu đề từ yêu cầu ban đầu cùng yêu cầu sau đó.",
      "Dán giá trị phân tách bằng dấu phẩy, một hoặc nhiều dòng Vary:, hoặc để trống nếu không có. Tối đa 2 KiB và 64 vị trí dấu phẩy.",
      "Dán mỗi dòng một cặp Name: value. Để trống đại diện cho một yêu cầu không có tiêu đề. Tối đa 8 KiB và 64 dòng."
    ],
    "exampleInput": "Stored response’s Vary field\nVary: Accept-Language, Accept-Encoding, X-Region, X-View\n\nOriginal request headers\nAccept-Language: EN-US\nAccept-Language: fr;q=0.5\nAccept-Encoding: gzip\nX-View: compact\n\nLater request headers\naccept-language: en-us, FR;q=0.500\nAccept-Encoding: br\nX-View: Compact",
    "exampleResult": "Accept-Language khớp sau khi chuẩn hóa. Accept-Encoding khác nhau, X-Region không có trong cả hai yêu cầu, và X-View không xác định.",
    "limitations": [
      "Phép so sánh chỉ kiểm tra điều kiện Vary. Việc tái sử dụng bộ nhớ đệm còn phụ thuộc vào URI, phương thức, tính mới (freshness) và xác thực.",
      "Các giá trị được so sánh trong thẻ trình duyệt này và bị xóa khi điều hướng hoặc tải lại trang. Kết quả hiển thị tên trường, số dòng và lý do mà không làm lộ giá trị."
    ]
  },
  "css-grid-placement": {
    "introduction": "Nhập số lượng track tường minh và các giá trị grid-row, grid-column cho một phần tử.",
    "steps": [
      "Sử dụng 1–12 track tường minh cho mỗi trục. Nhập vị trí bằng số chẳng hạn như 2, -2 / 4 hoặc -6 / span 3.",
      "Vùng tô bóng là phần tử. Đường viền nét đứt bao quanh lưới tường minh. Các nhãn hiển thị số thứ tự đường lưới dương và âm tại nơi cả hai đều áp dụng."
    ],
    "exampleInput": "grid-template-rows: repeat(3, 1fr)\ngrid-template-columns: repeat(3, 1fr)\ngrid-row: -6 / span 3\ngrid-column: 2 / 6",
    "exampleResult": "Phần tử kéo dài qua ba hàng và bốn cột. Hai hàng ngầm định xuất hiện trước các hàng tường minh, và hai cột ngầm định xuất hiện sau các cột tường minh.",
    "limitations": [
      "Sơ đồ sử dụng các track bằng nhau, chế độ viết ngang và hướng từ trái sang phải. Sơ đồ chỉ áp dụng cho một phần tử nằm trong luồng với đường lưới xác định trên mỗi trục. Đường lưới đặt tên, tự động đặt vị trí và định kích thước track CSS nằm ngoài phạm vi xem trước này.",
      "Mỗi trường chấp nhận tối đa 48 ký tự. Bản xem trước hỗ trợ tổng cộng tối đa 24 track cho mỗi trục và sử dụng số nguyên chính xác."
    ]
  },
  "svg-viewbox": {
    "introduction": "Nhập kích thước viewBox và khung nhìn (viewport), sau đó thử các chế độ căn chỉnh và khớp khác nhau.",
    "steps": [
      "Sử dụng dấu chấm thập phân ASCII và tối đa sáu chữ số thập phân. Mỗi trường chấp nhận tối đa 24 ký tự. Các kích thước phải là số dương.",
      "meet khớp toàn bộ hộp vào khung nhìn. slice lấp đầy khung nhìn và có thể cắt bớt hộp. none kéo giãn độc lập từng trục."
    ],
    "exampleInput": "viewBox=\"0 0 100 100\"\nwidth=\"240\" height=\"120\"\npreserveAspectRatio=\"xMidYMid meet\"",
    "exampleResult": "Với xMidYMid meet, một viewBox 100 × 100 trong khung nhìn 240 × 120 có tỷ lệ 1.2 và độ dịch chuyển theo trục X là 60.",
    "limitations": [
      "Trong SVG matrix(a b c d e f), a và d là tỷ lệ trục X và Y, còn e và f là độ dịch chuyển trục X và Y. Các giá trị sử dụng phép toán dấu phẩy động nhị phân. Các chữ số thập phân hiển thị giữ nguyên giá trị đã tính và có thể chứa sai số làm tròn nhỏ.",
      "Các vùng quá mỏng có thể quá nhỏ để nhìn thấy ở kích thước xem trước này.",
      "Các phép tính chỉ diễn ra trong thẻ trình duyệt này. Bản xem trước vẽ một hình chữ nhật tổng hợp từ các con số."
    ]
  },
  "css-selector": {
    "introduction": "Dán một đoạn mã HTML và một bộ chọn CSS. Công cụ sẽ phân tích cú pháp đoạn mã thành dữ liệu và liệt kê các phần tử khớp theo thứ tự cây.",
    "steps": [
      "Bắt đầu với .price để xem tất cả giá. Sử dụng bộ chọn thuộc tính hoặc :has() để thu hẹp phạm vi khớp vào một thẻ cụ thể.",
      "Sử dụng đường dẫn đánh số để tìm phần tử khớp. Số bắt đầu từ 1 và đếm tất cả phần tử anh em ở mỗi cấp. Sao chép sẽ xuất số lượng và các hàng đang hiển thị dưới dạng JSON."
    ],
    "exampleInput": "article.product:has(> [data-sku=\"tea\"]) > .price\n\n<article class=\"product\">\n  <h2 data-sku=\"tea\">Green tea</h2>\n  <span class=\"price\">$12</span>\n</article>\n<article class=\"product\">\n  <h2 data-sku=\"cup\">Ceramic cup</h2>\n  <span class=\"price\">$24</span>\n</article>",
    "exampleResult": "Mẫu chỉ khớp với giá của trà xanh ($12). Xóa thẻ article trà xanh và chạy lại cùng bộ chọn đó để nhận về kết quả không khớp phần tử nào, trong khi cốc gốm vẫn còn.",
    "limitations": [
      "Sử dụng bộ chọn thẻ, ID, lớp, thuộc tính, quan hệ hoặc cấu trúc như :has() và :first-child. Kiểm tra tĩnh này sử dụng cây đã phân tích cú pháp. Bố cục, trạng thái tương tác, phần tử giả, không gian tên và nội dung template lồng nhau nằm ngoài phạm vi của công cụ. Cách khớp và chấp nhận cú pháp của trình duyệt có thể khác với kiểm tra tĩnh này.",
      "HTML chỉ lưu trong thẻ trình duyệt này. Các tập lệnh và trình xử lý sự kiện luôn ở trạng thái không hoạt động, và các tài nguyên trong đoạn mã không bao giờ được tải về."
    ]
  },
  "svg-path": {
    "introduction": "Các điểm cuối tương đối được phân giải thành tọa độ tuyệt đối, và mỗi lệnh ngầm định có một hàng riêng.",
    "steps": [
      "Dán nội dung của thuộc tính d của một path, hoặc tải mẫu có sẵn.",
      "Kiểm tra đường viền và khung giới hạn, sau đó theo dõi các điểm cuối tuyệt đối theo thứ tự lệnh."
    ],
    "exampleInput": "M 15 80 Q 35 20 55 70 t 40 0 A 22 32 35 0 1 125 90 L 125 105 H 15 Z",
    "exampleResult": "Mẫu vẽ một đường viền khép kín bằng các đường cong bậc hai và một cung tròn. Lệnh đóng đường dẫn quay về tọa độ (15, 80).",
    "limitations": [
      "Tối đa 8.192 đơn vị mã UTF-16 và 256 nhóm lệnh. Các giá trị và tọa độ đã phân giải phải nằm trong khoảng ±1.000.000. Một số đầu vào khác 0 phải có độ lớn ít nhất là 0.000001.",
      "Các điểm cuối sử dụng phép toán dấu phẩy động. Khung giới hạn sử dụng hình học SVG của trình duyệt theo đơn vị người dùng và không tính nét vẽ (stroke). Các giá trị hiển thị được làm tròn đến chín chữ số có nghĩa.",
      "Đầu vào chỉ lưu trong thẻ trình duyệt này. Chỉ dán dữ liệu đường dẫn, không kèm bất kỳ thẻ đánh dấu SVG nào."
    ]
  },
  "css-font-weight": {
    "introduction": "Nhập độ đậm đã tính toán và các độ đậm khả dụng cho một họ phông chữ sau khi đã khớp độ rộng và kiểu chữ.",
    "steps": [
      "Nhập normal (400), bold (700) hoặc một số thập phân từ 1 đến 1000 với tối đa ba chữ số phần thập phân. Sử dụng dấu chấm thập phân ASCII. Giới hạn: 32 byte UTF-8.",
      "Mỗi mặt chữ một dòng. Nhập một độ đậm hoặc hai điểm đầu cuối bao gồm cả hai đầu, phân tách bằng dấu cách hoặc tab. Các điểm đầu cuối chấp nhận normal và bold, và thứ tự ngược sẽ được chuẩn hóa. Giới hạn: 64 dòng và 2.048 byte UTF-8."
    ],
    "exampleInput": "Requested weight\n450\n\nAvailable face weights\n449\n475.25 500\n501",
    "exampleResult": "475.25 thắng ở dòng 2 vì quá trình tìm kiếm từ 450 trước tiên đi lên đến 500, mặc dù 449 gần hơn về mặt giá trị số.",
    "limitations": [
      "Kết quả chỉ bao gồm việc khớp độ đậm. Quá trình tải phông chữ, độ phủ ký tự (glyph), tổng hợp phông chữ và các bước khớp khác của trình duyệt có thể ảnh hưởng đến nội dung hiển thị thực tế.",
      "Đầu vào và kết quả chỉ lưu trong thẻ trình duyệt này. Rời khỏi hoặc tải lại công cụ sẽ xóa chúng."
    ]
  },
  "pg-text-array": {
    "introduction": "Chuyển đổi cục bộ các giá trị text[] của PostgreSQL và mảng JSON, giữ nguyên giá trị null, chuỗi rỗng, dấu ngoặc kép và dấu gạch chéo ngược.",
    "steps": [
      "Chọn định dạng đầu vào. Tối đa 2.048 ký tự sẽ cập nhật ngay lập tức; đầu vào lớn hơn sẽ tự động áp dụng sau 800ms hoặc áp dụng thủ công. Việc đổi chế độ sẽ xóa đầu vào.",
      "Sao chép hoặc tải xuống tường minh một trong hai kết quả đầy đủ. Các giá trị trông giống số vẫn giữ nguyên kiểu chuỗi. Dấu ngoặc và khoảng trắng được chuẩn hóa; cách viết gốc không được giữ nguyên. Đầu vào PostgreSQL chứa CR/CRLF sử dụng bản xem trước chỉ đọc; hãy thay thế văn bản hoặc nhập tệp mới để chỉnh sửa. Hủy sẽ dừng công việc đang chờ; phép tính đồng bộ có giới hạn không thể bị ngắt sau khi đã bắt đầu."
    ],
    "exampleInput": "{\"a,b\",NULL,\"NULL\",\"\",\"a\\\"b\",\"c\\\\d\",\"日本語\"}",
    "exampleResult": "Bảy phần tử gồm một giá trị null, chuỗi chữ NULL, một chuỗi rỗng, dấu phẩy bên trong chuỗi, dấu ngoặc kép, dấu gạch chéo ngược và văn bản tiếng Nhật. JSON giữ nguyên chuỗi mà không chuyển đổi thành số; văn bản mảng chuẩn đặt dấu ngoặc kép cho mọi chuỗi.",
    "limitations": [
      "Chỉ hỗ trợ giá trị text[] rỗng hoặc một chiều phân tách bằng dấu phẩy, giả định array_nulls=on. Không kết nối cơ sở dữ liệu hay suy luận kiểu. Không hỗ trợ tiền tố kích thước chiều, mảng lồng nhau, kiểu phần tử khác, chuỗi bọc SQL, ép kiểu và biểu thức ARRAY. Kết quả đầu ra là văn bản tham số mảng, không phải chuỗi ký tự đã thoát theo cú pháp SQL.",
      "NULL không đặt trong ngoặc kép và không thoát ký tự là giá trị null, không phân biệt hoa thường; NULL có ngoặc kép hoặc thoát ký tự là một chuỗi. Dấu gạch chéo ngược trích dẫn ký tự tiếp theo theo nghĩa đen, nên \\n có nghĩa là n. Khoảng trắng ASCII ở rìa không nằm trong ngoặc kép bị bỏ qua; khoảng trắng có ngoặc kép hoặc thoát ký tự được giữ nguyên. JSON chỉ chấp nhận chuỗi và null. Quá trình mã hóa đặt ngoặc kép cho mọi chuỗi.",
      "Một mảng PostgreSQL rỗng có số chiều bằng không. Nó ánh xạ thành một mảng JSON rỗng, không phải mảng null.",
      "Đầu vào UTF-8 thô: 8 KiB; 256 phần tử; 32 KiB cho mỗi kết quả đầy đủ. NUL và các surrogate UTF-16 không ghép cặp bị từ chối. Bảng xem trước tối đa 32 phần tử; quá trình chuyển đổi không bao giờ bị cắt bớt hay chấp nhận một phần. 1 KiB = 1.024 byte.",
      "Đầu vào và kết quả chỉ lưu trong bộ nhớ và sẽ bị xóa khi đổi chế độ/công cụ/ngôn ngữ hoặc tải lại trang. Các tệp UTF-8 được chọn hoặc kéo thả được đọc cục bộ; BOM của tệp được giữ nguyên và bị từ chối nếu nằm ngoài giá trị. Đầu vào/kết quả không bị gửi đi, ghi nhật ký, đưa vào URL hay lưu trữ lâu dài."
    ]
  },
  "dns-txt": {
    "introduction": "Chia văn bản UTF-8 thành các phân đoạn DNS TXT 255 octet, hoặc khôi phục văn bản đã nối từ RDATA có ngoặc kép mà không cần truy vấn DNS.",
    "steps": [
      "Chọn chia tách hoặc khôi phục, sau đó nhập văn bản hoặc RDATA TXT có ngoặc kép. Tối đa 2048 ký tự sẽ áp dụng ngay lập tức; đầu vào lớn hơn dùng tự động áp dụng sau 800ms hoặc nhấn Áp dụng thủ công.",
      "Sao chép hoặc tải xuống tường minh một trong hai kết quả đầy đủ. Ranh giới các phân đoạn được giữ nguyên khi khôi phục. Phép tính đồng bộ có giới hạn không thể bị ngắt sau khi đã bắt đầu."
    ],
    "exampleInput": "verification=xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxあ",
    "exampleResult": "Mẫu có 257 byte dữ liệu nằm trong các phân đoạn gồm 255 byte và 2 byte. RDATA dài 259 byte tính cả hai octet độ dài. Ký tự UTF-8 cuối cùng trải qua hai phân đoạn và được khôi phục chính xác.",
    "limitations": [
      "Chỉ xử lý một TXT RDATA; không có owner, TTL, class, từ khóa TXT, chú thích hoặc truy vấn DNS. Việc nối không thêm dấu cách. Công cụ không xác thực SPF/DKIM hay ngữ nghĩa ứng dụng TXT tùy ý; biểu mẫu của nhà cung cấp có thể yêu cầu cách trích dẫn ngoặc kép khác.",
      "Khôi phục các chuỗi ASCII có ngoặc kép phân tách bằng dấu cách/tab. Các phân đoạn nhiều dòng yêu cầu một cặp dấu ngoặc đơn bao ngoài. Dùng \\DDD (ba chữ số thập phân, 000–255) cho octet; \\n có nghĩa là n. Nối các byte trước, sau đó giải mã UTF-8 nghiêm ngặt và giữ nguyên BOM.",
      "Giới hạn công cụ: văn bản 8 KiB UTF-8; RDATA thô 64 KiB; 64 phân đoạn; 255 octet dữ liệu mỗi phân đoạn; dữ liệu sau nối 8 KiB. 1 KiB = 1024 byte. TXT nhị phân không phải UTF-8 bị từ chối. Không cắt bớt hay trả về kết quả từng phần. Kích thước byte RDATA không bao gồm tiêu đề RR và gói tin DNS.",
      "Đầu vào và kết quả chỉ lưu trong bộ nhớ và bị xóa khi chuyển công cụ/ngôn ngữ hoặc tải lại trang. Các tệp UTF-8 được kéo thả tường minh được đọc cục bộ. Không có đầu vào hay kết quả nào bị gửi đi, lưu vào URL hay lưu trữ lâu dài; việc xuất dữ liệu là tường minh."
    ]
  },
  "pg-identifier": {
    "introduction": "So sánh các tên từ một kế hoạch di trú (migration) cho bảng, chỉ mục hoặc ràng buộc. Sự khác biệt gần cuối một tên dài có thể biến mất khi PostgreSQL cắt ngắn nó.",
    "steps": [
      "Nhập mỗi tên trên một dòng. Kết quả cập nhật ngay khi bạn gõ.",
      "Nhập các tên như đã được giải mã. Dấu ngoặc kép, dấu chấm và dấu cách được hiểu theo nghĩa đen. Ký tự Unicode được giữ nguyên như đã nhập.",
      "Bắt đầu bằng chữ cái ASCII hoặc dấu gạch dưới. Tiếp theo là chữ cái ASCII, chữ số, dấu gạch dưới hoặc ký hiệu đô la. A–Z chuyển thành a–z. Phép so sánh này không kiểm tra từ khóa SQL."
    ],
    "exampleInput": "customer_activity_daily_summary_by_region_for_partner_exports_東\ncustomer_activity_daily_summary_by_region_for_partner_exports_西\nOrders\norders",
    "exampleResult": "Ở chế độ preserve, hai tên dài bị cắt trước ký tự đa byte cuối cùng và dùng chung một bản xem trước. Hai tên Orders và orders chỉ khớp nhau ở chế độ ASCII fold.",
    "limitations": [
      "Sử dụng giới hạn chuẩn 63 byte cho các máy chủ UTF-8. Các bản xem trước trùng nhau báo hiệu nguy cơ xung đột tên trong cùng một không gian tên. Công cụ không kiểm tra cú pháp SQL hay các đối tượng cơ sở dữ liệu.",
      "Tối đa 8.192 byte UTF-8, 64 dòng và 512 byte mỗi tên. Hỗ trợ cả LF và CRLF. Các dòng trống bị bỏ qua.",
      "Tên được hiển thị trong dấu ngoặc kép để dễ thấy các khoảng trắng ở rìa. Các ký tự điều khiển và định dạng được hiển thị dưới dạng chuỗi thoát.",
      "Tên và kết quả chỉ lưu trong bộ nhớ trình duyệt. Chuyển trang hoặc tải lại sẽ xóa chúng."
    ]
  },
  "mcp-tools-list": {
    "introduction": "Kết quả được xử lý ngay trong thẻ trình duyệt này. Công cụ không kết nối tới máy chủ, không gọi công cụ, không tải tham chiếu hoặc biểu tượng và không lưu trữ bản ghi.",
    "steps": [
      "Dán kết quả tools/list vào Record A. Dán kết quả thứ hai vào Record B để so sánh.",
      "Kiểm tra dấu hiệu phân trang ở mỗi bản ghi trước khi diễn giải kết quả so sánh."
    ],
    "exampleInput": "{\n  \"jsonrpc\": \"2.0\",\n  \"id\": \"example-list\",\n  \"result\": {\n    \"tools\": [\n      {\n        \"name\": \"find_planet\",\n        \"inputSchema\": {\n          \"type\": \"object\",\n          \"required\": [\n            \"query\"\n          ]\n        }\n      },\n      {\n        \"name\": \"list_moons\",\n        \"inputSchema\": {\n          \"type\": \"object\"\n        }\n      }\n    ],\n    \"nextCursor\": \"example-next-page\"\n  }\n}",
    "exampleResult": "Bản ghi này chứa hai công cụ. find_planet yêu cầu tường minh tham số query, và con trỏ phân trang cho biết có thể vẫn còn thêm kết quả tiếp theo.",
    "limitations": [
      "Phép so sánh sử dụng tên chính xác, phân biệt hoa thường và chỉ xét các mục inputSchema.required tường minh ở cấp cao nhất. Các quy tắc schema khác và tính tương thích nằm ngoài phạm vi của công cụ.",
      "Một bản ghi thu thập được có thể không đầy đủ hoặc phụ thuộc vào quyền truy cập. Việc phân trang cũng có thể ảnh hưởng đến những tên nào xuất hiện. Một tên vắng mặt trong một bản ghi được xem là không quan sát thấy trong bản ghi đó.",
      "Mỗi bản ghi hỗ trợ tối đa 16 KiB ở định dạng UTF-8, 64 công cụ, 64 tên bắt buộc mỗi công cụ, độ sâu JSON là 32 và 4.096 giá trị."
    ]
  },
  "pg-bind": {
    "introduction": "Tìm các tham số vị trí bị thiếu, không sử dụng và lặp lại trong một truy vấn PostgreSQL.",
    "steps": [
      "Dán một câu lệnh PostgreSQL chứa các tham chiếu vị trí như $1.",
      "Nhập số lượng đối số được truyền cho driver (0–128). Các đối số dạng mảng được tính là một vị trí mỗi đối số."
    ],
    "exampleInput": "SELECT $3::text[], '$9', $1, $3, $5 /* $8 */",
    "exampleResult": "Với 4 đối số, $3 xuất hiện hai lần, $5 bị thiếu, và $2 cùng $4 không được sử dụng.",
    "limitations": [
      "Chỉ quét từ vựng cho cú pháp $n của PostgreSQL, với standard_conforming_strings được bật. Chú thích và chuỗi trong dấu nháy được bỏ qua. Cú pháp SQL, kiểu dữ liệu, tham số đặt tên và gắn kết ? nằm ngoài phạm vi.",
      "Giới hạn: 8.192 byte UTF-8, vị trí từ 1–128, tối đa 256 tham chiếu.",
      "SQL chỉ lưu trong thẻ trình duyệt này. Chỉ số lượng đối số và số thứ tự tham chiếu được sử dụng trong báo cáo."
    ]
  },
  "lsp-position": {
    "introduction": "Một language server và trình soạn thảo có thể đếm cùng một biểu tượng cảm xúc là 4 byte UTF-8, 2 đơn vị UTF-16 hoặc 1 đơn vị UTF-32.",
    "steps": [
      "Dán tài liệu đúng như hiển thị trong trình soạn thảo. Nhập chỉ số dòng (line) và ký tự (character) từ một chẩn đoán LSP.",
      "Cả dòng và ký tự đều bắt đầu từ 0. Chọn bảng mã vị trí (position encoding) được language server sử dụng. Mặc định là UTF-16."
    ],
    "exampleInput": "start\nA😀界z",
    "exampleResult": "Trên dòng 1, vị trí UTF-16 offset 3 nằm ngay trước ký tự 界. Offset UTF-8 của nó là 5 và offset UTF-32 là 2.",
    "limitations": [
      "Tối đa 16 KiB UTF-8. Hãy nhập tệp để giữ nguyên ký tự xuống dòng và BOM gốc.",
      "Offset đếm theo đơn vị mã (code unit). Ký tự tab và dấu kết hợp không tính theo độ rộng hiển thị trên màn hình. Ký tự BOM ở đầu tệp vẫn được tính nếu có.",
      "Việc chuyển đổi chạy ngay trong tab này mà không kết nối tới language server hay lưu lại văn bản của bạn."
    ]
  },
  "git-mailmap": {
    "introduction": "Xem trước các bí danh tác giả trước khi gộp thống kê người đóng góp. Kiểm tra các địa chỉ email dùng chung với nhiều tên khác nhau.",
    "steps": [
      "Dán hoặc mở tệp .mailmap. Khớp cả tên và email sẽ được ưu tiên hơn so với chỉ khớp email.",
      "Nhập mỗi tác giả trên một dòng, ví dụ đầu ra của lệnh git log --format='%an <%ae>'.",
      "So sánh tác giả gốc và tác giả sau khi ánh xạ. Thao tác sao chép bao gồm toàn bộ kết quả theo đúng thứ tự đầu vào."
    ],
    "exampleInput": ".mailmap rules\nMira Chen <mira@example.test> <team@example.test>\nRen Ito <ren@example.test> R. Ito <team@example.test>\n\nCommit authors\nR. ITO <TEAM@example.test>\nM. Chen <team@example.test>\nAlex <alex@example.test>",
    "exampleResult": "Quy tắc 2 ánh xạ R. ITO thành Ren Ito. Quy tắc 1 ánh xạ M. Chen thành Mira Chen. Alex được giữ nguyên không đổi.",
    "limitations": [
      "Chỉ các quy tắc được cung cấp mới có hiệu lực. Quá trình xử lý diễn ra ngay trong tab này và không làm thay đổi lịch sử Git.",
      "Mỗi đầu vào chấp nhận tối đa 16 KiB UTF-8 và 100 mục. Mỗi dòng có thể chứa tối đa 512 byte.",
      "Sử dụng 4 dạng quy tắc Git đã được tài liệu hóa và không phân biệt chữ hoa/thường ASCII. Dùng LF hoặc CRLF không có BOM. Bắt đầu dòng chú thích bằng ký tự # ở cột 1. Các dòng không được hỗ trợ sẽ làm dừng xem trước."
    ]
  },
  "webvtt": {
    "introduction": "Mỗi cue quy định thời điểm phụ đề xuất hiện và biến mất. Hai người nói có thể có các cue hoạt động cùng một lúc.",
    "steps": [
      "Dán văn bản bắt đầu bằng WEBVTT hoặc nhập tệp .vtt cục bộ. Phân tách các cue bằng dòng trống.",
      "Sửa lỗi đầu tiên tại dòng được chỉ ra. Thời điểm bắt đầu có thể bằng nhau và mỗi thời điểm kết thúc phải sau thời điểm bắt đầu tương ứng."
    ],
    "exampleInput": "WEBVTT\n\n00:01.000 --> 00:03.000\nReady?\n\n00:02.500 --> 00:04.000\nReady!\n\n00:04.000 --> 00:05.000\nGo!\n",
    "exampleResult": "Dòng 3 và dòng 6 bị chồng lấn 500 ms. Dòng 9 bắt đầu đúng lúc cue thứ hai kết thúc nên chúng không bị chồng lấn.",
    "limitations": [
      "Chỉ kiểm tra mốc thời gian phụ đề. Nội dung cue, cài đặt hiển thị và quy tắc chương nằm ngoài phạm vi kiểm tra này.",
      "Tab này kiểm tra thời gian trong bộ nhớ mà không gửi dữ liệu đi hay kết xuất thẻ đánh dấu phụ đề.",
      "UTF-8 tối đa 32 KiB và 200 cue. Sử dụng định dạng mm:ss.sss hoặc hh:mm:ss.sss với 2–6 chữ số cho phần giờ."
    ]
  },
  "pg-sequence": {
    "introduction": "Báo cáo hiển thị các sequence nào sẽ dừng tại giới hạn đã cấu hình và sequence nào sẽ khởi động lại ở cận đối diện.",
    "steps": [
      "Chạy truy vấn xuất dữ liệu trong trình khách PostgreSQL của bạn. Điều chỉnh bộ lọc schema nếu cần và chỉ dán phần CSV, bao gồm cả dòng tiêu đề.",
      "Các sequence còn ít giá trị nhất trước khi chạm ngưỡng sẽ xếp đầu tiên. Các sequence có khoảng dư chưa xác định xuất hiện sau cùng."
    ],
    "exampleInput": "schemaname,sequencename,min_value,max_value,increment_by,cycle,last_value\npublic,orders_id_seq,1,9223372036854775807,2,f,9223372036854775802\npublic,descending_seq,-10,10,-3,t,-8\npublic,unseen_seq,1,2147483647,1,f,",
    "exampleResult": "Sequence tăng dần có thể cấp phát thêm hai giá trị nữa trước khi dừng. Sequence giảm dần sẽ quay vòng về 10 ở lần cấp phát tiếp theo. Một giá trị last_value trống khiến khoảng dư ở trạng thái chưa xác định.",
    "limitations": [
      "Số đếm bắt đầu sau giá trị last_value đã ghi nhận. Giá trị này có thể đi trước các giá trị thực tế đã cấp phát khi bật bộ nhớ đệm (cache), và trạng thái thực tế có thể thay đổi sau khi xuất dữ liệu.",
      "Phép tính chỉ sử dụng dữ liệu CSV trong thẻ trình duyệt này và không gửi bất kỳ dữ liệu nào ra ngoài. Giá trị last_value không khả dụng có thể phản ánh vấn đề quyền truy cập, một sequence chưa từng sử dụng hoặc một sequence dạng unlogged trên máy dự phòng (standby).",
      "Tối đa 16 KiB UTF-8 và 100 bản ghi sequence. Sử dụng số nguyên thập phân 64-bit có dấu và t hoặc f cho cột cycle. Giữ nguyên dòng tiêu đề theo đúng thứ tự đã hiển thị."
    ]
  },
  "pg-lsn": {
    "introduction": "So sánh các vị trí WAL đã ghi nhận với khoảng cách byte có dấu chính xác và offset của phân đoạn (segment), không cần kết nối tới PostgreSQL.",
    "steps": [
      "Nhập hai LSN từ cùng một cluster và lịch sử WAL. Mọi chỉnh sửa được áp dụng ngay lập tức; phép tính B trừ A quyết định dấu.",
      "Chủ động sao chép hoặc tải xuống báo cáo JSON đầy đủ và chính xác. Cả hai vị trí và kích thước phân đoạn đã chọn đều được bao gồm."
    ],
    "exampleInput": "A: 0/FF000000\nB: 1/01000000\n16 MiB",
    "exampleResult": "A = 0/FF000000, B = 1/01000000: B − A bằng 33,554,432 byte (32 MiB). Với phân đoạn 16 MiB, A nằm ở phân đoạn 255 và B ở phân đoạn 257, cả hai đều tại offset 0.",
    "limitations": [
      "Chỉ so sánh số học. Tự xác nhận hai LSN thuộc cùng cluster và lịch sử WAL: LSN không chứa thông tin timeline. Khoảng cách là số byte WAL, không phải độ trễ thời gian, số thay đổi dòng hay trạng thái sao chép (replication).",
      "Số phân đoạn được tính theo floor(vị trí byte / kích thước đã chọn). Tại ranh giới, phân đoạn tiếp theo có offset 0. Đây không phải quy ước tệp trước đó của pg_walfile_name; không suy luận tên tệp hay số lượng tệp được giữ lại.",
      "0/0 là giá trị đánh dấu con trỏ bản ghi không hợp lệ của PostgreSQL. Giá trị số học của nó bằng 0 và không trỏ tới bản ghi WAL thực tế nào.",
      "Mỗi đầu vào thô tối đa: 64 byte UTF-8; 1–8 chữ số thập lục phân (hex) ở mỗi bên dấu /. Chỉ chấp nhận khoảng trắng/tab ASCII ở hai đầu. Kích thước phân đoạn: lũy thừa của 2 từ 1 đến 1024 MiB; mặc định 16. 1 MiB = 1,048,576 byte. Vị trí 64-bit không dấu chính xác; giá trị byte được xuất dưới dạng chuỗi JSON.",
      "Đầu vào và kết quả chỉ lưu trong bộ nhớ và sẽ bị xóa khi điều hướng, đổi ngôn ngữ hoặc tải lại trang. Không kết nối tới cơ sở dữ liệu hay tài nguyên từ xa nào. Tệp UTF-8 được kéo thả trực tiếp vào ô nhập sẽ được đọc cục bộ. Việc xuất dữ liệu chỉ diễn ra khi có yêu cầu."
    ]
  },
  "forwarded": {
    "introduction": "Đọc các phần tử Forwarded đã ghi nhận, các tham số for/by/host/proto và phần mở rộng không xác định (opaque) theo đúng thứ tự, không kết nối tới bất kỳ máy chủ nào.",
    "steps": [
      "Dán giá trị trường không kèm tên header. Đặt trong dấu ngoặc kép các giá trị chứa dấu hai chấm hoặc dấu ngoặc vuông. Các chỉnh sửa nhỏ được áp dụng ngay lập tức.",
      "So sánh các tham số đã ghi nhận của từng phần tử; chỉ sao chép hoặc tải xuống JSON đầy đủ khi cần."
    ],
    "exampleInput": "for=192.0.2.1;proto=https;host=\"example.test:8443\", for=\"[2001:db8::1]:4711\";by=_edge;note=\"synthetic, recorded\"",
    "exampleResult": "Hai phần tử đã ghi nhận: phần tử thứ nhất gồm for, proto và host; phần tử thứ hai chứa giá trị IPv6/cổng trong ngoặc kép, by và ghi chú note dạng opaque. Không ngụ ý tin cậy hay xác thực địa chỉ.",
    "limitations": [
      "Chỉ phân tích cấu trúc ASCII đã ghi nhận. Mọi giá trị đều được coi là opaque: không kiểm tra tính hợp lệ hay xác thực của node/địa chỉ/host/scheme. Công cụ này không xác định client thực, proxy tin cậy, định tuyến hay TLS. Các header X-Forwarded-* nằm ngoài phạm vi.",
      "Vị trí tuân theo thứ tự dấu phẩy ban đầu; khoảng trống đánh dấu các phần tử rỗng. Các tham số bị thiếu không được suy diễn. Đây không phải số lượng bước nhảy mạng (hop) thực tế.",
      "UTF-8 thô ≤ 8 KiB; tối đa 32 phần tử không rỗng / 64 vị trí dấu phẩy; 16 tham số duy nhất / 32 vị trí dấu chấm phẩy mỗi phần tử, bao gồm cả vị trí rỗng. Trên 2,048 ký tự: độ trễ 800ms hoặc áp dụng thủ công, có hỗ trợ hủy thao tác đang chờ. Quá trình phân tích đồng bộ giới hạn không thể dừng giữa chừng. Lỗi sẽ xóa toàn bộ báo cáo.",
      "Đầu vào và báo cáo chỉ lưu trong bộ nhớ và sẽ bị xóa khi điều hướng, đổi ngôn ngữ hoặc tải lại trang. JSON có thể chứa các địa chỉ đã ghi nhận và giá trị opaque; chỉ sao chép/tải xuống chủ động mới xuất dữ liệu này. Đầu vào không bao giờ đi vào URL, bộ lưu trữ, nhật ký hay yêu cầu mạng."
    ]
  },
  "hsts": {
    "introduction": "Kiểm tra giá trị Strict-Transport-Security đã ghi nhận: thời gian hiệu lực chính xác, cờ tên miền phụ (subdomain), giá trị trùng lặp và phần mở rộng opaque, không gửi yêu cầu mạng.",
    "steps": [
      "Dán một giá trị trường không kèm tên header. Chỉnh sửa nhỏ áp dụng ngay lập tức; chỉnh sửa dài hơn dùng điều khiển trễ/thủ công.",
      "So sánh số giây chính xác, thao tác được khai báo và các chỉ thị theo đúng thứ tự. Chỉ sao chép hoặc tải xuống JSON đầy đủ khi cần."
    ],
    "exampleInput": "max-age=31536000; includeSubDomains; preload",
    "exampleResult": "31,536,000 giây = đúng 365 ngày; includeSubDomains được bật; có dấu hiệu preload nhưng không xác nhận đã nằm trong danh sách preload.",
    "limitations": [
      "Chỉ kiểm tra cú pháp đã ghi nhận, là tập con ASCII của RFC 6797. Chính sách có hiệu lực thực tế đòi hỏi phải nhận qua kết nối an toàn và phụ thuộc vào trạng thái/giới hạn của trình duyệt, tên miền cha và trạng thái preload. Không kiểm tra máy chủ, chứng chỉ, bảo mật trực tiếp hay mức độ tuân thủ trình duyệt.",
      "max-age=0 chỉ xóa chính sách động của chính host phát hành này, bao gồm cả cờ subdomain của nó. Nó không xóa chính sách độc lập của tên miền phụ, phạm vi phủ của tên miền cha hay trạng thái preload.",
      "preload là một phần mở rộng, không phải bằng chứng về việc có tên trong danh sách hay sẵn sàng gửi duyệt. Chỉ thị preload có gán giá trị vẫn được coi là opaque và không được tính là dấu hiệu này. Không thực hiện gửi yêu cầu hay tra cứu danh sách.",
      "Đầu vào UTF-8 thô tối đa: 4 KiB; 32 chỉ thị duy nhất; 64 vị trí dấu chấm phẩy bao gồm cả vị trí rỗng; max-age tối đa 40 chữ số. Trên 2,048 ký tự: độ trễ 800ms hoặc áp dụng thủ công có hủy. Đầu vào không được hỗ trợ hoặc không hợp lệ sẽ xóa toàn bộ báo cáo.",
      "Đầu vào và báo cáo chỉ lưu trong bộ nhớ và sẽ bị xóa khi điều hướng, đổi ngôn ngữ hoặc tải lại trang. Chỉ sao chép/tải xuống chủ động mới xuất JSON, bao gồm các giá trị opaque. Đầu vào không đi vào URL, bộ lưu trữ, nhật ký hay yêu cầu mạng."
    ]
  },
  "trace-context": {
    "introduction": "Kiểm tra các ID traceparent đã ghi nhận, bit sampled và các mục nhà cung cấp tracestate theo thứ tự, không gửi yêu cầu mạng.",
    "steps": [
      "Chỉ dán giá trị, không kèm tên header. Các chỉnh sửa trong giới hạn được áp dụng ngay lập tức; tracestate là tùy chọn.",
      "So sánh chính xác các ID, các bit cờ và thứ tự mục. Chỉ sao chép hoặc tải xuống báo cáo JSON đầy đủ khi cần."
    ],
    "exampleInput": "traceparent: 00-4bf92f3577b34da6a3ce929d0e0e4736-00f067aa0ba902b7-01\ntracestate: rojo=00f067aa0ba902b7,congo=t61rcWkgMzE",
    "exampleResult": "Phiên bản 00, bit sampled được bật, hai mục opaque theo thứ tự: rojo rồi tới congo. Các ID giữ nguyên các chữ số 0 đứng đầu.",
    "limitations": [
      "Chỉ kiểm tra cú pháp đã ghi nhận theo W3C Trace Context Level 1 phiên bản 00. Không tra cứu trace, không thu thập telemetry, không tạo hay lan truyền ID. Bit sampled chỉ là khuyến nghị từ bên gọi, không phải bằng chứng trace đã được thu thập. Giá trị của nhà cung cấp là opaque.",
      "Yêu cầu ID hex viết thường khác 0 và đúng độ dài của phiên bản 00. Các phiên bản tương lai không được hỗ trợ. Khóa đơn giản bắt đầu bằng chữ cái thường; khóa tenant dùng dạng tenant@system. Khoảng trắng/tab bao quanh bị bỏ qua; khoảng trắng sau dấu bằng thuộc về giá trị. Giá trị không được chứa dấu bằng, dấu phẩy hoặc tab ở giữa. Cho phép phần tử rỗng; khóa trùng lặp bị từ chối.",
      "Giới hạn UTF-8 thô: traceparent 128 byte; tracestate 512 byte (giới hạn ứng dụng), 32 vị trí dấu phẩy bao gồm vị trí rỗng; khóa/giá trị tối đa 256 ký tự ASCII. Xử lý ngay lập tức; bất kỳ lỗi nào cũng xóa toàn bộ báo cáo.",
      "Đầu vào và báo cáo chỉ lưu trong bộ nhớ và sẽ bị xóa khi điều hướng, đổi ngôn ngữ hoặc tải lại trang. Chỉ sao chép/tải xuống chủ động mới xuất JSON, bao gồm giá trị nhà cung cấp. Đầu vào không đi vào URL, bộ lưu trữ, nhật ký hay yêu cầu mạng."
    ]
  },
  "image-reference": {
    "introduction": "Tách một tham chiếu image Docker có tên thành registry, repository, tag và digest, hiển thị rõ giá trị mặc định và mức ưu tiên của digest.",
    "steps": [
      "Dán một tham chiếu image có tên. Các chỉnh sửa trong giới hạn 1 KiB được áp dụng ngay lập tức.",
      "So sánh tham chiếu được giữ nguyên và lựa chọn pull, kiểm tra các giá trị mặc định được áp dụng, sau đó chủ động sao chép hoặc tải xuống JSON nếu cần."
    ],
    "exampleInput": "registry.example:5000/team/app:stable@sha256:0123456789abcdef0123456789abcdef0123456789abcdef0123456789abcdef",
    "exampleResult": "registry.example:5000 / team/app; tag stable được giữ nguyên, trong khi digest SHA-256 được cung cấp quyết định bản được chọn. Không áp dụng giá trị mặc định nào.",
    "limitations": [
      "Chỉ kiểm tra cú pháp. Không tra cứu registry, không xác minh nội dung, nền tảng, chữ ký hay độ an toàn. Chuỗi cổng (port) được giữ nguyên mà không kiểm tra dải số hay khả năng kết nối.",
      "Hỗ trợ tham chiếu Docker có tên và digest hex chữ thường sha256/sha512. Các thuật toán khác, ID/digest thô, URL và lệnh không được hỗ trợ. Đường dẫn repository được chuẩn hóa chữ thường; cách viết tag và registry được giữ nguyên. IPv6 trong ngoặc vuông phải có các nhóm hợp lệ; không hỗ trợ zone và phần đuôi IPv4 dạng dấu chấm.",
      "Giới hạn UTF-8 1 KiB trước khi cắt khoảng trắng/tab ASCII ở hai đầu; đường dẫn repository chuẩn hóa tối đa 255 ký tự (không tính registry), tag tối đa 128 ký tự. Xử lý ngay lập tức; lỗi sẽ xóa toàn bộ báo cáo.",
      "Đầu vào và báo cáo chỉ lưu trong bộ nhớ và sẽ bị xóa khi điều hướng, đổi ngôn ngữ hoặc tải lại trang. Chỉ các thao tác chủ động mới sao chép hoặc tải xuống JSON. Đầu vào không đi vào URL, bộ lưu trữ, nhật ký hay yêu cầu mạng."
    ]
  },
  "etag": {
    "introduction": "So sánh các ETag đã ghi nhận và mô phỏng điều kiện If-Match / If-None-Match mà không gửi yêu cầu mạng.",
    "steps": [
      "Nhập các giá trị trường, chọn trạng thái biểu diễn (representation) và phương thức (method), sau đó bật các điều kiện cần kiểm tra.",
      "Các trường được chọn nhưng để trống là danh sách rỗng có mặt. Các trường bỏ chọn được coi là vắng mặt; giá trị còn lưu lại sẽ không được sử dụng.",
      "Đọc riêng biệt kết quả so sánh mạnh/yếu (strong/weak) và kết quả từng điều kiện. If-Match chạy trước; nếu điều kiện này thất bại hoặc không đánh giá được thì sẽ bỏ qua If-None-Match."
    ],
    "exampleInput": "{\n  \"current\": \"\\\"revision-2\\\"\",\n  \"exists\": true,\n  \"method\": \"GET\",\n  \"ifMatch\": \"\\\"revision-2\\\"\",\n  \"ifNoneMatch\": \"W/\\\"revision-2\\\", \\\"revision-1\\\"\"\n}",
    "exampleResult": "So sánh mạnh If-Match đạt với revision-2. So sánh yếu If-None-Match khớp với cùng phiên bản này, trả về 304 trong mô hình GET; chuyển sang PUT trả về 412. Các thẻ giả lập này không mô tả một máy chủ thực tế.",
    "limitations": [
      "Mô hình entity-tag phía máy chủ gốc cho GET, HEAD, POST, PUT, PATCH và DELETE. Các bước kiểm tra yêu cầu thông thường được giả định là đạt. Ngày tháng, If-Range, bộ nhớ đệm (cache), đàm phán nội dung và phân quyền không được đánh giá. Giá trị mô phỏng 304/412 không dự đoán phản hồi thực tế của máy chủ; trạng thái Tiếp tục (Continue) không đồng nghĩa với HTTP 200.",
      "Tổng các giá trị đang kích hoạt tối đa 8 KiB UTF-8; 64 thẻ và 64 phần tử rỗng bị bỏ qua mỗi điều kiện; 512 byte UTF-8 mỗi thẻ. Trên 2,048 ký tự: độ trễ 800ms hoặc áp dụng thủ công. Phép so sánh giới hạn chạy đồng bộ; Hủy sẽ dừng tác vụ đang chờ. Đầu vào kích hoạt không hợp lệ sẽ không trả về báo cáo một phần.",
      "Đầu vào/kết quả chỉ lưu trong bộ nhớ và sẽ bị xóa khi điều hướng hoặc tải lại trang. Sao chép/tải xuống JSON chủ động bao gồm các giá trị thẻ đang kích hoạt và bỏ qua giá trị không kích hoạt. Đầu vào không được gửi đi, lưu trữ hay thêm vào URL.",
      "Giá trị thẻ được hiển thị dưới dạng chuỗi JSON; các octet không in được U+0080–009F được thoát ký tự (escape). Không giải mã hay chuẩn hóa: dấu gạch chéo ngược giữ nguyên nghĩa đen và dấu phẩy trong ngoặc kép vẫn nằm bên trong thẻ."
    ]
  },
  "retry-after": {
    "introduction": "Kiểm tra thời gian trễ thử lại hoặc IMF-fixdate đã ghi nhận so với thời điểm nhận phản hồi tường minh, kèm thời lượng chính xác và mốc đích UTC.",
    "steps": [
      "Dán một giá trị hoặc dòng header Retry-After cùng thời điểm nhận phản hồi theo UTC. Các chỉnh sửa nhỏ được áp dụng ngay lập tức.",
      "So sánh số mili giây chính xác và số giây làm tròn lên; sao chép hoặc tải xuống báo cáo JSON khi cần."
    ],
    "exampleInput": "Retry-After: Tue, 03 Nov 2026 00:02:00 GMT\nResponse receipt time (UTC): 2026-11-03T00:00:00.250Z",
    "exampleResult": "Từ 00:00:00.250Z đến 00:02:00Z: còn lại 119750 mili giây; thời gian chờ tối thiểu tính theo giây nguyên là 120 giây.",
    "limitations": [
      "Chỉ tính toán số học trên dữ liệu đã ghi nhận. Hãy dùng thời điểm nhận phản hồi, không dùng Date của máy chủ. Độ lệch đồng hồ, thời gian truyền tải, chính sách thử lại, jitter, xử lý mã trạng thái và quyền thử lại không được đánh giá. Không có yêu cầu, bộ đếm thời gian hay lần thử lại nào được khởi chạy.",
      "Hỗ trợ số giây thập phân không âm và IMF-fixdate đúng chuẩn định dạng gửi (tên tiếng Anh, GMT, đúng thứ trong tuần, năm 1900–9999). Các định dạng ngày HTTP lỗi thời và giây nhuận (leap second) không được hỗ trợ. Thời điểm tham chiếu: YYYY-MM-DDTHH:mm:ss[.SSS]Z, 1–3 chữ số phần thập phân, năm 0001–9999. Không dùng giờ địa phương hay đồng hồ hiện tại ngầm định.",
      "Trường giá trị: 8 KiB UTF-8; độ trễ: tối đa 40 chữ số; mốc tham chiếu: 64 byte. Chỉ cho phép khoảng trắng/tab ASCII ở hai đầu trường. Trường lặp lại/gộp dòng (folded) và danh sách bị từ chối. Tổng ký tự trên 2,048: độ trễ 800ms/áp dụng thủ công có hủy. Lỗi sẽ hủy bỏ toàn bộ kết quả.",
      "Đầu vào và kết quả chỉ lưu trong bộ nhớ và sẽ bị xóa khi điều hướng, đổi ngôn ngữ hoặc tải lại trang. Việc sao chép/tải xuống JSON phải thực hiện chủ động. Đầu vào không đi vào URL, bộ lưu trữ, nhật ký hay yêu cầu mạng."
    ]
  },
  "jwk": {
    "introduction": "So sánh các khóa công khai đã ghi nhận, siêu dữ liệu, ID trùng lặp và dấu vân tay SHA-256 mà không cần tải URL JWKS.",
    "steps": [
      "Dán một JWK hoặc JWKS công khai, hoặc nhập tệp JSON cục bộ. So sánh key ID, kiểm tra họ thuật toán và dấu vân tay (thumbprint).",
      "So sánh đầy đủ các định danh SHA-256 và các thành phần công khai chuẩn tắc. Khớp họ thuật toán chỉ kiểm tra theo bảng thuật toán đã tài liệu hóa; nó không xác thực khóa hay chứng minh chữ ký. Bản xuất JSON bao gồm siêu dữ liệu được hỗ trợ và các thành phần công khai."
    ],
    "exampleInput": "{\n  \"keys\": [\n    {\n      \"kty\": \"OKP\",\n      \"crv\": \"Ed25519\",\n      \"x\": \"11qYAYKxCrfVS_7TyWQHOg7hcvPapiMlrwIaaPcHURo\",\n      \"kid\": \"rotation-a\",\n      \"alg\": \"EdDSA\",\n      \"use\": \"sig\",\n      \"key_ops\": [\n        \"verify\"\n      ]\n    },\n    {\n      \"kty\": \"OKP\",\n      \"crv\": \"Ed25519\",\n      \"x\": \"11qYAYKxCrfVS_7TyWQHOg7hcvPapiMlrwIaaPcHURo\",\n      \"kid\": \"rotation-b\",\n      \"alg\": \"RS256\"\n    }\n  ]\n}",
    "exampleResult": "Cả hai ID xoay vòng giả lập đều trỏ tới cùng một khóa mẫu công khai theo RFC 8037, với dấu vân tay kPrK_qmxVWaYVA9wwBF6Iuo3vVzz7TxHCTwXBygrS4k. Khóa thứ hai khai báo RS256, không khớp với họ OKP của nó. Đây là vector kiểm thử công khai, không phải danh tính tin cậy.",
    "limitations": [
      "Chỉ kiểm tra cấu trúc. Hỗ trợ RSA, EC (P-256/384/521) và OKP (Ed25519/Ed448/X25519/X448). Không xác thực khóa về mặt toán học, không quyết định mức độ tin cậy, không xác minh chứng chỉ hay chữ ký, không chuyển đổi định dạng hay truy xuất URL. Khóa bí mật và khóa đối xứng sẽ làm từ chối toàn bộ tài liệu.",
      "64 KiB UTF-8 · 32 khóa · RSA modulus ≤ 1,024 byte, exponent ≤ 8 byte · siêu dữ liệu ≤ 256 ký tự · 8 thao tác khóa. JSON nghiêm ngặt từ chối thành phần trùng lặp và mất độ chính xác (độ sâu 64 / 50,000 nút). Trên 2,048 ký tự: độ trễ 800ms hoặc áp dụng thủ công. SHA-256 có một hạn mức 5 giây. Hủy sẽ loại bỏ các hàm băm đến muộn; bản thân phép tính băm gốc (native) vẫn tiếp tục. Lỗi không trả về báo cáo một phần.",
      "Đầu vào và kết quả chỉ lưu trong bộ nhớ và sẽ bị xóa khi điều hướng hoặc tải lại trang. Siêu dữ liệu được hỗ trợ vẫn hiển thị; không dán thông tin bí mật vào kid hoặc các siêu dữ liệu khác. Phần mở rộng, giá trị chứng chỉ và URL bị lược bỏ khỏi kết quả và không bao giờ được truy xuất. Sao chép/tải xuống đòi hỏi thao tác chủ động."
    ]
  },
  "idn": {
    "introduction": "So sánh các nhãn tên miền Unicode và ASCII được trình duyệt chuẩn hóa, điểm mã (code point) và cảnh báo trộn hệ chữ giới hạn mà không gửi truy vấn DNS.",
    "steps": [
      "Nhập một tên miền hoặc tải ví dụ mẫu. Không nhập URL, cổng, đường dẫn, khoảng trắng thừa hoặc địa chỉ IP. Các chỉnh sửa ngắn được áp dụng ngay lập tức.",
      "So sánh từng nhãn và các điểm mã của nó. Chỉ sao chép hoặc tải xuống JSON khi cần thiết; báo cáo có chứa tên miền đã nhập."
    ],
    "exampleInput": "bücher。example",
    "exampleResult": "bücher。example được ánh xạ thành xn--bcher-kva.example và dạng chuẩn hóa bücher.example. Ký tự ü là U+00FC (Latin). Kết quả này không xác nhận tính an toàn hay tình trạng đăng ký của tên miền.",
    "limitations": [
      "Không đưa ra kết luận về độ an toàn: ngay cả khi không có cảnh báo, một tên miền vẫn có thể gây nhầm lẫn hoặc lừa đảo. Không có tên miền nào được phân giải, mở, hay kiểm tra quyền sở hữu, tính khả dụng, TLS hoặc độ uy tín.",
      "Sử dụng cơ chế ánh xạ máy chủ WHATWG URL / UTS #46 của trình duyệt hiện tại, không phải IDNA2008 nghiêm ngặt hay kiểm tra quy tắc đăng ký. Việc chấp nhận emoji và dữ liệu Unicode có thể khác nhau tùy trình duyệt. Sau khi ánh xạ chỉ giữ nhãn tên máy chủ ASCII LDH; một dấu chấm gốc ở cuối được giữ nguyên.",
      "Danh sách hệ chữ còn giới hạn, không phải trình phát hiện ký tự dễ gây nhầm lẫn đầy đủ hay phân tích Script_Extensions. Common/Inherited được loại trừ khỏi kiểm tra trộn hệ chữ; cho phép kết hợp Han/Hiragana/Katakana tiếng Nhật. Các hệ chữ khác được đánh dấu rõ là chưa phân loại.",
      "Đầu vào: 2 KiB UTF-8. Nhãn ASCII: 63 byte; tên miền: 253 byte không tính dấu chấm gốc cuối; tối đa 127 nhãn. Khi vượt quá 128 ký tự đầu vào, áp dụng độ trễ 800ms hoặc áp dụng thủ công. Nhấn hủy sẽ dừng chờ; lỗi sẽ loại bỏ toàn bộ báo cáo.",
      "Đầu vào/kết quả chỉ lưu trong bộ nhớ và bị xóa khi điều hướng hoặc tải lại trang. Tệp JSON xuất thủ công có bao gồm tên miền đã nhập. Không có tên miền nào được liên kết, tải về, lưu trữ, ghi nhật ký hay đưa vào URL của trang."
    ]
  },
  "http-range": {
    "introduction": "Phân giải các vị trí byte trong header Range dựa trên kích thước đã biết; so sánh số lượng chính xác, hậu tố, các phần tử vượt quá giới hạn và phạm vi phủ duy nhất.",
    "steps": [
      "Dán một giá trị Range hoặc dòng Range: cùng độ dài byte của bản biểu diễn đã chọn. Các chỉnh sửa nhỏ được áp dụng ngay lập tức.",
      "So sánh tổng số byte của các phần tử và phạm vi phủ duy nhất, sau đó kiểm tra từng phần tử. Chỉ sao chép hoặc tải xuống báo cáo JSON khi cần thiết."
    ],
    "exampleInput": "Range: bytes=0-99, 900-, -50, 2000-\nRepresentation length (bytes): 1000",
    "exampleResult": "Với độ dài 1000: các dải 0–99, 900–999 và 950–999 được phân giải hợp lệ; dải 2000- không thỏa mãn (vượt quá giới hạn). Tổng các phần tử là 250 byte, phạm vi phủ duy nhất là 200 byte.",
    "limitations": [
      "Chỉ thực hiện tính toán số học: không dự đoán mã trạng thái hay mức độ hỗ trợ của máy chủ. Máy chủ có thể bỏ qua, từ chối hoặc gộp các dải. Hãy dùng kích thước bản biểu diễn đã mã hóa khi có áp dụng Content-Encoding; không tải URL hay tệp nào.",
      "Chỉ hỗ trợ bytes= với dải đóng, dải mở và dải hậu tố. Cho phép dấu cách/tab ASCII xung quanh các phần tử; từ chối các phần tử rỗng, trường gộp dòng/lặp lại, đơn vị khác và dải đảo ngược. Không hỗ trợ khôi phục lỗi phía nhận, If-Range, điều kiện tiên quyết hay đóng khung multipart.",
      "Các vị trí offset bắt đầu từ 0 và bao gồm cả hai đầu mút. Các giá trị Content-Range theo từng phần tử bên dưới chỉ là tham chiếu tính toán, không phải phản hồi hoàn chỉnh hay gợi ý một header đơn lẻ cho phản hồi multipart.",
      "Range: tối đa 8 KiB UTF-8 / 32 phần tử. Mỗi số: tối đa 40 chữ số thập phân. Độ dài: 56 byte thô / 40 chữ số, cho phép giá trị 0. Khi tổng số ký tự vượt quá 2,048 sẽ áp dụng độ trễ 800ms hoặc áp dụng thủ công; nhấn hủy sẽ dừng chờ. Lỗi sẽ loại bỏ toàn bộ báo cáo.",
      "Đầu vào và kết quả chỉ lưu trong bộ nhớ và bị xóa khi điều hướng hoặc tải lại trang. Tệp JSON xuất thủ công bao gồm cả các phần tử đã khai báo và các offset đã tính toán. Không có dữ liệu đầu vào nào đi vào URL, bộ nhớ lưu trữ, nhật ký hay yêu cầu mạng."
    ]
  },
  "git-patch": {
    "introduction": "Kiểm tra cục bộ các tệp bản vá Git đã ghi, hunk, dòng thêm mới, dòng xóa và siêu dữ liệu đổi tên.",
    "steps": [
      "Dán đầu ra git diff --patch hai chiều. Chọn một tệp và mở rộng một hunk để kiểm tra các dòng đã đánh số của nó.",
      "Sao chép hoặc tải xuống chủ động báo cáo JSON đầy đủ trong giới hạn; việc chọn tệp không lọc dữ liệu xuất."
    ],
    "exampleInput": "diff --git a/greeting.txt b/greeting.txt\nindex 1234567..abcdef0 100644\n--- a/greeting.txt\n+++ b/greeting.txt\n@@ -1,2 +1,3 @@ greeting\n Hello\n-world\n+developer\n+Welcome!\ndiff --git a/old.txt b/new.txt\nsimilarity index 100%\nrename from old.txt\nrename to new.txt\n",
    "exampleResult": "2 tệp, 1 hunk, 2 dòng được thêm và 1 dòng bị xóa; tệp thứ hai là thao tác đổi tên.",
    "limitations": [
      "Chỉ kiểm tra cấu trúc ở chế độ chỉ đọc, không đảm bảo khả năng áp dụng bản vá. Không áp dụng bản vá, không mở đường dẫn và không thực thi lệnh nào.",
      "Chỉ hỗ trợ bản vá Git hai chiều tiêu chuẩn. Đường dẫn đặt trong dấu ngoặc kép được giữ nguyên văn; dấu tách CRLF chuyển thành LF. Bản vá nhị phân, bản vá kết hợp (combined) và bản vá qua email bị từ chối. Bản ghi không xác định hoặc hunk chưa hoàn chỉnh sẽ làm toàn bộ kết quả bị từ chối.",
      "64 KiB UTF-8 · 2,000 dòng · 50 tệp · 200 hunk · điểm bắt đầu phạm vi tối đa 20 chữ số. Trên 2,048 ký tự: áp dụng sau 800ms hoặc thủ công. Hủy sẽ dừng tác vụ đang chờ; quá trình phân tích cú pháp trong giới hạn diễn ra đồng bộ.",
      "Đầu vào và kết quả chỉ lưu trong bộ nhớ. Chúng không được gửi đi, ghi nhật ký hay lưu vào URL hoặc bộ nhớ trình duyệt. Chuyển công cụ, đổi ngôn ngữ hoặc tải lại trang sẽ xóa dữ liệu này."
    ]
  },
  "content-disposition": {
    "introduction": "Kiểm tra tên tệp tải xuống, mã hóa filename*, thứ tự ưu tiên dự phòng và các tên đáng ngờ mà không cần gửi yêu cầu lấy phản hồi.",
    "steps": [
      "Dán một giá trị trường phản hồi HTTP hoặc một dòng Content-Disposition:. Các chỉnh sửa nhỏ được áp dụng ngay lập tức.",
      "So sánh tên ưu tiên và tên dự phòng, kiểm tra cảnh báo và mở rộng các tham số. Chỉ sao chép hoặc tải xuống JSON khi cần."
    ],
    "exampleInput": "Content-Disposition: attachment; filename=\"EURO rates.csv\"; filename*=UTF-8'en'%E2%82%AC%20rates.csv",
    "exampleResult": "attachment với tên tệp ưu tiên là € rates.csv từ filename*. EURO rates.csv vẫn là tên dự phòng kế thừa.",
    "limitations": [
      "Tên tệp được khai báo chỉ mang tính tham khảo. Công cụ này không dự đoán hành vi tải xuống của trình duyệt, không làm sạch tên tệp, không kiểm tra nội dung tệp và không đảm bảo an toàn cho hệ thống tệp. Cảnh báo bao gồm cả tên dự phòng và filename* đã giải mã.",
      "Chỉ hỗ trợ một trường duy nhất; tham số lặp lại, trường gộp và dòng gập (folded lines) bị từ chối. Giá trị mở rộng không được đặt trong dấu ngoặc kép. UTF-8 và ISO-8859-1 cũ được giải mã nghiêm ngặt; các bảng mã khác không được phân giải. Chỉ kiểm tra cấu trúc thẻ con ngôn ngữ, không tra cứu sổ đăng ký BCP 47. Không hỗ trợ phần tiếp nối MIME và multipart/form-data.",
      "8 KiB UTF-8, 32 tham số, 64 ký tự mỗi tên, 1,024 ký tự mỗi giá trị sau khi bỏ thoát ký tự. Trên 2,048 ký tự sẽ áp dụng độ trễ 800ms hoặc áp dụng thủ công. Lỗi sẽ hủy bỏ toàn bộ báo cáo.",
      "Đầu vào và kết quả chỉ lưu trong bộ nhớ và sẽ bị xóa khi điều hướng hoặc tải lại trang. Xuất JSON chủ động bao gồm tên tệp và tất cả tham số; tên tệp tải xuống là cố định. Đầu vào không bao giờ đi vào URL, bộ nhớ lưu trữ, nhật ký hoặc yêu cầu mạng."
    ]
  },
  "cache-status": {
    "introduction": "Đọc chuỗi bộ nhớ đệm HTTP được báo cáo bởi tiêu đề Cache-Status đã ghi lại. Xem trạng thái hit, lý do chuyển tiếp, mã trạng thái bước nhảy tiếp theo và thời gian tươi mới còn lại của từng bộ nhớ đệm.",
    "steps": [
      "Dán một giá trị trường hoặc các dòng Cache-Status: lặp lại. Đầu vào ngắn cập nhật ngay lập tức. Đầu vào dài hơn dùng độ trễ 800 ms hoặc áp dụng thủ công.",
      "Đọc các lớp bộ nhớ đệm theo thứ tự và mở rộng các tham số đã báo cáo của chúng. Giá trị độ tươi mới âm có nghĩa là đã cũ (stale). Các giá trị bị lược bỏ vẫn không được báo cáo, bao gồm trạng thái bước nhảy tiếp theo khi không có mã trạng thái phản hồi."
    ],
    "exampleInput": "Cache-Status: shield; hit; ttl=-12\nCache-Status: \"Edge cache\"; fwd=stale; fwd-status=304; ttl=60; stored",
    "exampleResult": "Lớp shield báo cáo một hit đã cũ (stale) với độ tươi mới −12 giây. Lớp edge đã chuyển tiếp một mục đã cũ và nhận về mã 304.",
    "limitations": [
      "Tối đa 8 KiB, 32 dòng vật lý, 64 bộ nhớ đệm và 16 tham số cho mỗi bộ nhớ đệm. Chấp nhận mã định danh bộ nhớ đệm RFC 9211 và các mục tham số trần RFC 8941. Tên trùng lặp trong cùng một bộ nhớ đệm, dòng gập và các tiêu đề không liên quan sẽ bị từ chối.",
      "Quá trình xử lý chỉ diễn ra trong bộ nhớ trình duyệt. Bản xuất JSON bao gồm toàn bộ tham số, kể cả khóa bộ nhớ đệm (cache key) được báo cáo nếu có."
    ]
  },
  "cache-age": {
    "introduction": "Tính toán tuổi ước tính của một phản hồi HTTP đã ghi lại từ các tiêu đề và ba mốc thời gian đã ghi.",
    "steps": [
      "Sử dụng cùng một đồng hồ cho thời điểm yêu cầu, phản hồi và đánh giá. Khi nhập đủ dữ liệu, kết quả sẽ được tính ngay lập tức.",
      "Phép tính an toàn sử dụng giá trị lớn hơn giữa tuổi biểu kiến (apparent age) và Age đã hiệu chỉnh."
    ],
    "exampleInput": "Date: Mon, 23 Nov 2026 00:00:00 GMT\nAge: 15\nRequest sent (UTC): 2026-11-23T00:00:11.250Z\nResponse received (UTC): 2026-11-23T00:00:12.500Z\nEvaluation time (UTC): 2026-11-23T00:00:20.875Z",
    "exampleResult": "Age đã hiệu chỉnh là 16,250 s, lớn hơn tuổi biểu kiến 12,500 s. Cộng thêm 8,375 s thời gian lưu trú sẽ cho kết quả 24,625 s.",
    "limitations": [
      "Ước tính này chỉ tính thời gian tuổi đã trôi qua. Thời gian sống tươi mới, khả năng tái sử dụng bộ nhớ đệm và hành vi bộ nhớ đệm thực tế nằm ngoài phạm vi công cụ.",
      "Sử dụng một dòng Date theo định dạng IMF-fixdate và tối đa một dòng Age gồm 1–40 chữ số. Sử dụng dấu thời gian UTC tường minh với tối đa ba chữ số thập phân.",
      "Đầu vào và kết quả chỉ lưu trong bộ nhớ trình duyệt và sẽ bị xóa khi bạn rời khỏi công cụ hoặc tải lại trang."
    ]
  },
  "git-blob": {
    "introduction": "Tính toán cả hai mã định danh đối tượng Git từ chính xác từng byte của tệp cục bộ.",
    "steps": [
      "Chọn một tệp có dung lượng tối đa 8 MiB. Các mã SHA-1 và SHA-256 được tính toán ngay tại máy cục bộ.",
      "Sử dụng mã ID khớp với định dạng đối tượng (object format) của kho lưu trữ Git của bạn."
    ],
    "exampleInput": "empty.bin (0 B)",
    "exampleResult": "Mã đối tượng Git cho empty.bin (0 B):\nSHA-1 e69de29bb2d1d6434b8b29ae775ad8c2e48c5391\nSHA-256 473a0f4c3be8a93681a267e3b1e9a7dcda1185436fe141f7749120a303721813",
    "limitations": [
      "Sử dụng byte thô của tệp, không áp dụng bộ lọc Git (Git filters) hay chuyển đổi ký tự xuống dòng. SHA-1 được cung cấp để tương thích với Git."
    ]
  },
  "server-timing": {
    "introduction": "Đọc cục bộ các chỉ số máy chủ đã ghi lại, thời lượng thập phân chính xác, mô tả và các tham số lặp lại.",
    "steps": [
      "Dán một giá trị trường hoặc các dòng Server-Timing: lặp lại. Các chỉnh sửa nhỏ được áp dụng ngay lập tức; không có yêu cầu nào được gửi đi.",
      "Xem lại từng chỉ số riêng lẻ và mở rộng danh sách tham số của chúng. Chỉ sao chép hoặc tải xuống báo cáo JSON khi cần; báo cáo này bao gồm cả mô tả và các giá trị mở rộng."
    ],
    "exampleInput": "Server-Timing: cache;desc=\"hit, edge\", db;dur=53.25\nServer-Timing: app;dur=47.2;desc=\"render\"",
    "exampleResult": "Ba chỉ số: cache có mô tả chứa dấu phẩy, db khai báo 53.25 và app khai báo 47.2. Thời lượng bị thiếu của cache không khả dụng. Các giá trị này không được cộng dồn với nhau.",
    "limitations": [
      "Chỉ hiển thị các chỉ số được khai báo. Đơn vị mili giây được khuyến nghị nhưng máy chủ tự quyết định đơn vị. Các chỉ số có thể chồng chéo: không suy luận tổng thời gian, thời điểm bắt đầu, dòng thời gian hay hiệu năng thực tế. Thời lượng bị thiếu hoặc không được hỗ trợ luôn ở trạng thái không khả dụng, không bao giờ chuyển thành 0.",
      "Cú pháp phía gửi nghiêm ngặt: tên dạng token và giá trị dạng token hoặc chuỗi ngoặc kép, có thể có khoảng trắng tùy chọn quanh dấu =. Không có cơ chế phục hồi lỗi của trình duyệt, không nhận dòng trạng thái, tiêu đề khác hoặc dòng gập. Tên chỉ số và tên tham số giữ nguyên chữ hoa/thường; chỉ nhận diện dur và desc viết thường.",
      "8 KiB UTF-8 · 32 dòng vật lý · 64 chỉ số · 16 tham số mỗi chỉ số · tên 64 ký tự · giá trị đã giải mã 1,024 ký tự. Trên 2,048 ký tự: độ trễ 800ms hoặc áp dụng thủ công. Lỗi cú pháp hoặc vượt giới hạn sẽ hủy bỏ toàn bộ báo cáo.",
      "Thời lượng nằm ngoài ký hiệu thập phân không dấu được hỗ trợ (không có dấu âm/dương hay số mũ). Tham số thô vẫn hiển thị; không mô phỏng cách trình duyệt phân tích số.",
      "Đầu vào và báo cáo chỉ lưu trong bộ nhớ và sẽ bị xóa khi điều hướng hoặc tải lại trang. Thao tác sao chép/tải xuống chỉ thực hiện khi có yêu cầu. Không lưu đầu vào vào URL, bộ nhớ lưu trữ, nhật ký hay gửi qua yêu cầu mạng."
    ]
  },
  "cache-control": {
    "introduction": "Giải thích cục bộ các chỉ thị bộ nhớ đệm phản hồi, số giây chính xác, tham số trùng lặp và các phần mở rộng không xác định.",
    "steps": [
      "Dán một giá trị trường phản hồi duy nhất hoặc nhiều dòng Cache-Control:. Ví dụ sử dụng các tiêu đề giả lập. Các chỉnh sửa nhỏ cập nhật ngay lập tức; đầu vào dài hơn hỗ trợ độ trễ tự động, áp dụng thủ công và hủy.",
      "Xem lại từng chỉ thị, số giây khai báo chính xác và các cảnh báo. Các chỉ thị lặp lại vẫn tách riêng; không chọn giá trị hiệu lực nào. Chỉ sao chép hoặc tải xuống báo cáo JSON khi cần."
    ],
    "exampleInput": "Cache-Control: public, max-age=60\nCache-Control: max-age=120, x-cache=\"edge, local\"",
    "exampleResult": "Bốn chỉ thị. Cả hai mục max-age đều được đánh dấu là trùng lặp; dấu phẩy trong ngoặc kép của x-cache vẫn nằm trong một đối số duy nhất. x-cache là phần mở rộng không được diễn giải.",
    "limitations": [
      "Chỉ kiểm tra chỉ thị, không phải mô phỏng bộ nhớ đệm. Việc tái sử dụng thực tế còn phụ thuộc vào yêu cầu, mã trạng thái, Age, Date, Expires, các trình xác thực (validators), Vary và cách triển khai bộ nhớ đệm. Không đảm bảo khả năng lưu đệm hay quyền riêng tư.",
      "8 KiB UTF-8 · 32 dòng vật lý · 128 chỉ thị · tên 64 ký tự · giá trị 1,024 ký tự. Trên 2,048 ký tự: độ trễ 800ms hoặc áp dụng thủ công. Vượt giới hạn sẽ từ chối toàn bộ báo cáo.",
      "Hỗ trợ các chỉ thị phản hồi RFC 9111 cùng immutable, stale-while-revalidate và stale-if-error. Chỉ nhận token và chuỗi ngoặc kép HTTP; cú pháp dấu bằng nghiêm ngặt, không hỗ trợ gập dòng lỗi thời, dòng trạng thái, tiêu đề khác hoặc đánh giá chỉ thị yêu cầu. Số giây quá lớn được giữ nguyên dạng chuỗi chính xác; bộ nhớ đệm thực tế có thể giới hạn phạm vi số.",
      "Các phần mở rộng không xác định và đối số đã biết nhưng không hợp lệ đều được hiển thị. Lỗi cú pháp hoặc kích thước không trả về báo cáo một phần. Đầu vào/kết quả chỉ lưu trong bộ nhớ, không bao giờ nằm trong URL, bộ nhớ lưu trữ, nhật ký hoặc yêu cầu mạng; điều hướng/tải lại trang sẽ xóa chúng. Không tải thêm phụ thuộc hay tài nguyên bên ngoài nào."
    ]
  },
  "cors": {
    "introduction": "Điều tra lỗi Fetch khác nguồn (cross-origin) bằng các tiêu đề phản hồi đã ghi lại. So sánh phản hồi thực tế và phản hồi OPTIONS riêng biệt với origin, phương thức và chế độ credentials của yêu cầu. Không có yêu cầu nào được gửi tới origin đã cung cấp.",
    "steps": [
      "Nhập chính xác origin yêu cầu HTTP(S) đã tuần tự hóa không có dấu gạch chéo cuối, hoặc null. Chọn phương thức và cho biết yêu cầu thực tế có dùng credentials: include hay không.",
      "Nhập tên các tiêu đề yêu cầu không an toàn theo CORS từ yêu cầu thực tế, không nhập giá trị của chúng. Ví dụ, Content-Type là application/json là không an toàn. Để trống nghĩa là không có tên nào không an toàn; công cụ này không suy luận danh sách an toàn từ giá trị. Chỉ bật ép buộc preflight khi cờ use-CORS-preflight được áp dụng.",
      "Dán các dòng Name: value vào hai ô phản hồi thực tế và phản hồi OPTIONS riêng biệt. Không bao gồm dòng trạng thái hoặc phần thân (body). Nhập riêng mã trạng thái OPTIONS, sau đó kiểm tra bảng điều kiện. Chỉ xuất báo cáo nếu cần."
    ],
    "exampleInput": "Origin: https://app.example\nMethod: PUT\ncredentials: include\nUnsafe names: authorization, content-type\n\nActual response:\nAccess-Control-Allow-Origin: https://app.example\nAccess-Control-Allow-Credentials: true\nVary: Origin\n\nOPTIONS response (204):\nAccess-Control-Allow-Origin: https://app.example\nAccess-Control-Allow-Credentials: true\nAccess-Control-Allow-Methods: PUT\nAccess-Control-Allow-Headers: Authorization, Content-Type\nVary: Origin",
    "exampleResult": "PUT và hai tên tiêu đề không an toàn đều yêu cầu preflight. Với cả hai origin khớp chính xác, cả hai giá trị credentials là true viết thường, mã trạng thái 204, PUT và các mục Authorization/Content-Type tường minh, các điều kiện đã cung cấp có thể cho phép truy cập. Đổi Allow-Origin thành * sẽ thất bại khi dùng credentials: include.",
    "limitations": [
      "Chỉ kiểm tra các điều kiện tĩnh, không phải trình duyệt hay đảm bảo bảo mật. Giả định là yêu cầu Fetch khác nguồn. Chuyển hướng, bộ nhớ đệm preflight, CSP, DNS/TLS, quy tắc mạng riêng và chính sách cookie nằm ngoài phạm vi. Lỗi CORS không ngăn chặn mọi tác dụng phụ của yêu cầu. Expose-Headers và Max-Age không được đánh giá.",
      "Mỗi phản hồi: 16 KiB UTF-8 / 100 dòng vật lý. Origin: 2 KiB; phương thức: 32 ký tự ASCII; tên không an toàn: 2 KiB / 32 mục; danh sách phản hồi: 128 mục. Đầu vào quá kích thước hoặc sai định dạng sẽ bị từ chối, không bao giờ bị cắt bớt. Đầu vào dài sử dụng độ trễ 800ms, áp dụng thủ công và hủy. Mọi đầu vào và kết quả chỉ lưu trong bộ nhớ.",
      "Các origin HTTP(S) phải được tuần tự hóa sẵn: tên máy chủ viết thường, dùng punycode và không có cổng mặc định. Không hỗ trợ tên tiêu đề do trình duyệt kiểm soát và ghi đè phương thức. Phương thức khớp phân biệt chữ hoa/thường sau bước chuẩn hóa tiêu chuẩn của Fetch; Allow-Headers không phân biệt chữ hoa/thường. Authorization luôn cần một mục Allow-Headers tường minh."
    ]
  },
  "html-entities": {
    "introduction": "Mã hóa văn bản an toàn thành tham chiếu ký tự HTML và giải mã tập tham chiếu có tên được ghi trong tài liệu hoặc tham chiếu số hợp lệ mà không diễn giải mã đánh dấu.",
    "steps": [
      "Chọn chiều chuyển đổi và chế độ thoát ký tự tối thiểu hoặc đầy đủ, rồi nhập văn bản.",
      "Kiểm tra và sao chép kết quả. Chỉ giải mã một lượt."
    ],
    "exampleInput": "<p title=\"Hello\">A & B 👋</p>",
    "exampleResult": "Mã hóa tối thiểu cho kết quả &lt;p title=&quot;Hello&quot;&gt;A &amp; B 👋&lt;/p&gt;. Chế độ đầy đủ chuyển ký tự ngoài ASCII thành tham chiếu số.",
    "limitations": [
      "Đầu vào tối đa 64 KiB. Giải mã tham chiếu có tên chỉ hỗ trợ amp/lt/gt/quot/apos/nbsp/copy/reg/trade/euro/hellip/mdash/ndash/times/divide. Tham chiếu không hợp lệ hoặc không xác định được giữ nguyên. Mã đánh dấu không bao giờ được thực thi."
    ]
  },
  "url-encode": {
    "introduction": "Chuyển đổi chuỗi bằng mã hóa phần trăm theo thành phần, biểu mẫu hoặc đường dẫn giữ nguyên dấu gạch chéo; không truy cập URL.",
    "steps": [
      "Chọn chiều chuyển đổi và chế độ mã hóa, rồi nhập chuỗi.",
      "Kiểm tra và sao chép kết quả."
    ],
    "exampleInput": "A B/日+?",
    "exampleResult": "Chế độ thành phần mã hóa A B/日+? thành A%20B%2F%E6%97%A5%2B%3F; chế độ đường dẫn giữ nguyên dấu gạch chéo.",
    "limitations": [
      "Đầu vào tối đa 64 KiB. Chỉ chế độ biểu mẫu xem + là khoảng trắng khi giải mã. Chuỗi thoát sai hoặc UTF-8 sai định dạng sẽ báo lỗi. Công cụ không phân tích hoặc tải URL."
    ]
  },
  "dummy-text": {
    "introduction": "Tạo văn bản giữ chỗ có thể tái tạo từ các cụm từ tổng hợp cố định theo sáu phong cách ngôn ngữ.",
    "steps": [
      "Chọn ngôn ngữ, đoạn/câu/ký tự, số lượng và seed.",
      "Sao chép hoặc tải đầu ra xuống."
    ],
    "exampleInput": "language=ja; unit=paragraphs; count=3; seed=42",
    "exampleResult": "Tiếng Nhật / 3 đoạn / seed 42 luôn tạo ra cùng ba đoạn văn.",
    "limitations": [
      "Tối đa 30 đoạn, 120 câu hoặc 10.000 giá trị vô hướng Unicode; đầu ra tối đa 64 KiB. Các cụm từ được tổng hợp, không phải dữ liệu cá nhân thật."
    ]
  },
  "css-specificity": {
    "introduction": "So sánh độ ưu tiên (a,b,c) của bộ chọn CSS, kèm đóng góp của từng token.",
    "steps": [
      "Nhập một hoặc nhiều bộ chọn, ngăn cách bằng dấu phẩy.",
      "Xem điểm các thành phần và sao chép báo cáo."
    ],
    "exampleInput": "main#app .card:hover::before, p:where(#preview) > a",
    "exampleResult": "Bộ chọn thứ nhất có điểm (1,2,2), bộ chọn thứ hai có điểm (0,0,2). :where đóng góp bằng không.",
    "limitations": [
      "Tối đa 4.096 ký tự, 32 bộ chọn, 8 cấp lồng nhau. Hỗ trợ tập con Selectors 4 nghiêm ngặt; & lồng nhau và hàm giả không được hỗ trợ sẽ báo lỗi thay vì phỏng đoán."
    ]
  },
  "fluid-type": {
    "introduction": "Tạo clamp CSS nội suy tuyến tính từ hai cặp mốc vùng nhìn và cỡ chữ.",
    "steps": [
      "Nhập cỡ chữ và vùng nhìn tại mốc dưới, mốc trên, cùng số px cơ sở trên mỗi rem.",
      "Di chuyển thanh trượt xem trước, rồi sao chép CSS đã tạo."
    ],
    "exampleInput": "minSize=16px; maxSize=24px; minViewport=320px; maxViewport=1280px; rootSize=16px",
    "exampleResult": "Ví dụ tạo ra font-size: clamp(1rem, calc(0.833333vw + 0.833333rem), 1.5rem);",
    "limitations": [
      "Cỡ chữ 0.5–256 px, chiều rộng 240–10.000 px, cơ sở 8–32 px. Vùng nhìn phải tăng dần. Hệ số CSS làm tròn đến sáu chữ số thập phân; rem thực tế phụ thuộc vào cỡ chữ gốc của trình duyệt."
    ]
  },
  "text-stats": {
    "introduction": "Đếm cụm ký tự Unicode (grapheme), từ, dòng và byte; chuyển đổi kiểu chữ hoa/thường.",
    "steps": [
      "Nhập văn bản hoặc tải mẫu có sẵn; chọn chế độ hoặc danh mục khi khả dụng.",
      "Kiểm tra kết quả, thông tin chẩn đoán và các giới hạn. Chỉ sao chép khi cần thiết. Đầu vào không được lưu trữ hay truyền đi."
    ],
    "exampleInput": "Hello 👩‍💻\n日本語",
    "exampleResult": "Biểu tượng cảm xúc ghép là một cụm grapheme duy nhất, nhưng gồm nhiều đơn vị mã UTF-16 và nhiều byte UTF-8.",
    "limitations": [
      "UTF-8 tối đa 128 KiB. Ranh giới từ sử dụng Intl.Segmenter; việc thay đổi kiểu chữ hoa/thường và dấu phân tách có thể làm mất thông tin.",
      "Đầu vào lớn hơn sử dụng nút áp dụng trễ 800ms hoặc áp dụng thủ công; đầu vào nhỏ hơn cập nhật ngay lập tức. Kết quả đầu ra không được thực thi dưới dạng mã hay HTML."
    ]
  },
  "string-literals": {
    "introduction": "Mã hóa hoặc giải mã các chuỗi ký tự nguyên bản (string literal) chuẩn nghiêm ngặt cho JSON, JS, C, XML, CSV và SQL.",
    "steps": [
      "Nhập văn bản hoặc tải mẫu có sẵn; chọn chế độ hoặc danh mục khi khả dụng.",
      "Kiểm tra kết quả, thông tin chẩn đoán và các giới hạn. Chỉ sao chép khi cần thiết. Đầu vào không được lưu trữ hay truyền đi."
    ],
    "exampleInput": "Hello \"world\"\n日本語",
    "exampleResult": "Chế độ JSON thêm cặp dấu ngoặc kép bao quanh và escape dấu ngoặc kép bên trong cùng ký tự xuống dòng.",
    "limitations": [
      "Đầu vào tối đa 64 KiB. JS sử dụng tập con tương thích với JSON; kết quả đầu ra không bao giờ được đánh giá thực thi hay kết xuất.",
      "Đầu vào lớn hơn sử dụng nút áp dụng trễ 800ms hoặc áp dụng thủ công; đầu vào nhỏ hơn cập nhật ngay lập tức. Kết quả đầu ra không được thực thi dưới dạng mã hay HTML."
    ]
  },
  "http-reference": {
    "introduction": "Tra cứu mã trạng thái HTTP và loại phương tiện (media type) được tích hợp sẵn mà không cần gửi yêu cầu mạng.",
    "steps": [
      "Nhập văn bản hoặc tải mẫu có sẵn; chọn chế độ hoặc danh mục khi khả dụng.",
      "Kiểm tra kết quả, thông tin chẩn đoán và các giới hạn. Chỉ sao chép khi cần thiết. Đầu vào không được lưu trữ hay truyền đi."
    ],
    "exampleInput": "404",
    "exampleResult": "404 Not Found thuộc nhóm 4xx; hành vi lưu bộ nhớ đệm (cache) phụ thuộc vào chính sách phản hồi.",
    "limitations": [
      "Là tập con ngoại tuyến được tuyển chọn nhỏ gọn, không phải danh mục đăng ký trực tuyến. Tối đa 128 ký tự và hiển thị tối đa 20 kết quả.",
      "Đầu vào lớn hơn sử dụng nút áp dụng trễ 800ms hoặc áp dụng thủ công; đầu vào nhỏ hơn cập nhật ngay lập tức. Kết quả đầu ra không được thực thi dưới dạng mã hay HTML."
    ]
  },
  "git-conflicts": {
    "introduction": "Tìm các dấu đánh dấu xung đột hợp nhất (merge) và diff3 chưa được giải quyết, đồng thời so sánh cả hai phiên bản.",
    "steps": [
      "Nhập văn bản hoặc tải mẫu có sẵn; chọn chế độ hoặc danh mục khi khả dụng.",
      "Kiểm tra kết quả, thông tin chẩn đoán và các giới hạn. Chỉ sao chép khi cần thiết. Đầu vào không được lưu trữ hay truyền đi."
    ],
    "exampleInput": "<<<<<<< HEAD\nours\n||||||| base\noriginal\n=======\ntheirs\n>>>>>>> topic",
    "exampleResult": "Hiển thị riêng biệt phần ours và theirs cùng với bản gốc chung diff3. Công cụ không tự chọn bên nào thay bạn.",
    "limitations": [
      "Tối đa 256 KiB và 32 xung đột hoàn chỉnh. Các dấu đánh dấu sai định dạng hoặc lồng nhau sẽ được gắn cờ chứ không tự động giải quyết.",
      "Đầu vào lớn hơn sử dụng nút áp dụng trễ 800ms hoặc áp dụng thủ công; đầu vào nhỏ hơn cập nhật ngay lập tức. Kết quả đầu ra không được thực thi dưới dạng mã hay HTML."
    ]
  },
  "color-converter": {
    "introduction": "Chuyển đổi màu sRGB bao gồm cả kênh alpha và xem trước độ trong suốt.",
    "steps": [
      "Nhập văn bản hoặc tải mẫu có sẵn; chọn chế độ hoặc danh mục khi khả dụng.",
      "Kiểm tra kết quả, thông tin chẩn đoán và các giới hạn. Chỉ sao chép khi cần thiết. Đầu vào không được lưu trữ hay truyền đi."
    ],
    "exampleInput": "#33669980",
    "exampleResult": "Các kênh sRGB là (51,102,153), giá trị alpha là 128/255; hai chữ số HEX cuối biểu thị kênh alpha.",
    "limitations": [
      "Chấp nhận ký hiệu hex và dạng số rgb/hsl/hsv. HSV không phải là hàm CSS; việc làm tròn có thể gây sai lệch nhỏ.",
      "Đầu vào lớn hơn sử dụng nút áp dụng trễ 800ms hoặc áp dụng thủ công; đầu vào nhỏ hơn cập nhật ngay lập tức. Kết quả đầu ra không được thực thi dưới dạng mã hay HTML."
    ]
  },
  "sri": {
    "introduction": "Tạo giá trị Subresource Integrity SHA-256/384/512 cho các byte cục bộ chính xác.",
    "steps": [
      "Chọn một tệp cục bộ (bao gồm cả tệp rỗng), hoặc nhập các byte thập lục phân thô.",
      "Chọn SHA-256/384/512, kiểm tra chuỗi băm và thay thế đường dẫn tài nguyên HTML mẫu."
    ],
    "exampleInput": "Hex: 63 6F 6E 73 6F 6C 65 2E 6C 6F 67 28 31 29 3B 0A",
    "exampleResult": "Các byte chính xác tạo ra chuỗi integrity=sha256-…. Thay đổi ký tự xuống dòng cũng làm thay đổi chuỗi băm.",
    "limitations": [
      "Tệp cục bộ hoặc byte thập lục phân thô, tối đa 8 MiB. HTML sử dụng đường dẫn giữ chỗ. Không tải bất kỳ URL nào."
    ]
  },
  "encoding": {
    "introduction": "Kiểm tra byte thô UTF-8/UTF-16, BOM và ký tự kết thúc dòng CRLF/LF/CR.",
    "steps": [
      "Tải một tệp văn bản cục bộ dưới dạng byte; xem diễn giải nghiêm ngặt về bảng mã và BOM.",
      "Kiểm tra số lượng CRLF/LF/CR. Chỉ Unicode hợp lệ mới có thể chuyển đổi sang UTF-8 không có BOM."
    ],
    "exampleInput": "sample.txt: EF BB BF 41 0D 0A 42 0A 43 0D",
    "exampleResult": "Mẫu là UTF-8 có BOM và chứa một CRLF, một LF và một CR.",
    "limitations": [
      "Tối đa 8 MiB. Không đoán các bảng mã cũ. Chuyển đổi nghiêm ngặt từ Unicode sang UTF-8 là tùy chọn chủ động."
    ]
  },
  "magic": {
    "introduction": "So sánh chữ ký tệp phổ biến với phần mở rộng tên tệp.",
    "steps": [
      "Chọn một tệp nhị phân cục bộ.",
      "Kiểm tra các byte tiền tố và hậu tố, chữ ký đã biết và sự không khớp phần mở rộng."
    ],
    "exampleInput": "sample.png: 89 50 4E 47 0D 0A 1A 0A",
    "exampleResult": "Tám byte chữ ký cho thấy đây có thể là tệp PNG. Riêng điều này không chứng minh tệp hợp lệ hoặc an toàn.",
    "limitations": [
      "Tối đa 8 MiB. Chỉ kiểm tra chữ ký cố định, không phải trình phân tích tệp đầy đủ hay công cụ quét mã độc."
    ]
  },
  "user-agent": {
    "introduction": "Xác định trình duyệt, engine, hệ điều hành, thiết bị và trình thu thập dữ liệu có thể có từ một chuỗi UA.",
    "steps": [
      "Dán một chuỗi User-Agent duy nhất hoặc tải một ví dụ giả lập.",
      "Kiểm tra các token được phát hiện và lưu ý rằng đây là những gợi ý không đáng tin cậy, có thể đã bị đóng băng hoặc giả mạo."
    ],
    "exampleInput": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) Chrome/129.0 Safari/537.36 Edg/129.0",
    "exampleResult": "Mẫu trông giống Edge trên Windows dùng Blink, nhưng hệ điều hành và trình duyệt thực tế không được xác thực.",
    "limitations": [
      "Suy đoán từ tối đa 8 KiB văn bản, không phải bằng chứng về danh tính thiết bị. Không có Client Hints."
    ]
  },
  "set-cookie": {
    "introduction": "Kiểm tra SameSite, Secure, HttpOnly, Partitioned và các ràng buộc tiền tố.",
    "steps": [
      "Dán mỗi dòng một tiêu đề Set-Cookie. Không nối các tiêu đề bằng dấu phẩy.",
      "Kiểm tra các cờ của từng cookie, SameSite, tiền tố, cảnh báo và các giá trị bị lược bỏ."
    ],
    "exampleInput": "Set-Cookie: __Host-session=sample; Secure; HttpOnly; Path=/; SameSite=Lax",
    "exampleResult": "__Host-session có Secure, HttpOnly, Path=/ và SameSite=Lax; giá trị của nó không bao giờ hiển thị trong báo cáo.",
    "limitations": [
      "Tối đa 64 KiB / 64 tiêu đề riêng biệt. Giá trị cookie không bao giờ được hiển thị hoặc xuất ra. Không có cookie nào được thiết lập."
    ]
  },
  "cubic-bezier": {
    "introduction": "Điều chỉnh hàm thời gian CSS bằng đường cong lấy mẫu và bản xem trước chuyển động.",
    "steps": [
      "Điều chỉnh các tùy chọn hoặc dán đầu vào. Việc xử lý diễn ra hoàn toàn trong trình duyệt này.",
      "Xem kết quả, rồi chủ động sao chép hoặc tải xuống nếu cần."
    ],
    "exampleInput": "x1=.25, y1=.1, x2=.25, y2=1; duration=600 ms",
    "exampleResult": "cubic-bezier(0.25, 0.1, 0.25, 1)",
    "limitations": [
      "x1/x2 phải từ 0–1; y1/y2 từ −5–5; thời lượng 50–20.000 ms. Đường cong được lấy mẫu, bản xem trước tuân theo tùy chọn giảm chuyển động."
    ]
  },
  "css-gradient": {
    "introduction": "Tạo dải màu tuyến tính và xuyên tâm với các điểm dừng màu có thể chỉnh sửa.",
    "steps": [
      "Điều chỉnh các tùy chọn hoặc dán đầu vào. Việc xử lý diễn ra hoàn toàn trong trình duyệt này.",
      "Xem kết quả, rồi chủ động sao chép hoặc tải xuống nếu cần."
    ],
    "exampleInput": "linear 90deg; #3366FF 0%, #FF8C00CC 100%",
    "exampleResult": "linear-gradient(90deg, #3366FF 0%, #FF8C00CC 100%)",
    "limitations": [
      "2–8 điểm dừng màu dùng HEX sáu/tám chữ số và vị trí 0–100%. Nội suy của trình duyệt tuân theo CSS; không dùng mạng."
    ]
  },
  "svg-placeholder": {
    "introduction": "Tạo ảnh SVG hoặc PNG có nhãn văn bản để tải xuống ngay trên thiết bị.",
    "steps": [
      "Điều chỉnh các tùy chọn hoặc dán đầu vào. Việc xử lý diễn ra hoàn toàn trong trình duyệt này.",
      "Xem kết quả, rồi chủ động sao chép hoặc tải xuống nếu cần."
    ],
    "exampleInput": "640×360, #2D5B8A, label='640 × 360'",
    "exampleResult": "<svg xmlns=\"http://www.w3.org/2000/svg\" ...>…</svg> (xuất SVG và PNG)",
    "limitations": [
      "Kích thước 1–4096 px (tối đa 4 MP); nhãn tối đa 160 byte UTF-8. SVG được thoát ký tự đặc biệt, không có script hay URL."
    ]
  },
  "path-batch": {
    "introduction": "Xem trước thay đổi tiền tố, hoa/thường, đánh số và dấu phân cách mà không tác động đến tệp.",
    "steps": [
      "Điều chỉnh các tùy chọn hoặc dán đầu vào. Việc xử lý diễn ra hoàn toàn trong trình duyệt này.",
      "Xem kết quả, rồi chủ động sao chép hoặc tải xuống nếu cần."
    ],
    "exampleInput": "src/Report.txt\nsrc/report.txt; suffix=-new",
    "exampleResult": "src/Report-new.txt / src/report-new.txt; có thể trùng tên nếu không phân biệt hoa/thường",
    "limitations": [
      "Tối đa 500 dòng/64 KiB; không bao giờ đổi tên tệp. Phát hiện trùng tên không phân biệt hoa/thường và chỉ mang tính gần đúng trên hệ thống ngoài Windows."
    ]
  },
  "color-palette": {
    "introduction": "Tạo các mẫu màu tương đồng, bổ túc hoặc bộ ba dựa trên HSL.",
    "steps": [
      "Điều chỉnh các tùy chọn hoặc dán đầu vào. Việc xử lý diễn ra hoàn toàn trong trình duyệt này.",
      "Xem kết quả, rồi chủ động sao chép hoặc tải xuống nếu cần."
    ],
    "exampleInput": "base=#3366FF, count=5, analogous",
    "exampleResult": "Năm sắc độ HSL xác định và các biến CSS có thể sao chép",
    "limitations": [
      "2–8 màu sRGB từ HEX, có thể thêm alpha. Sự hài hòa HSL không bảo đảm độ tương phản WCAG."
    ]
  },
  "chmod": {
    "introduction": "Kiểm tra bit quyền tệp Linux trước khi thay đổi chế độ. Chuyển đổi giữa giá trị bát phân và ô chọn rwx, xem trước thay đổi ký hiệu có phạm vi cụ thể, và so sánh quyền tạo mới theo umask.",
    "steps": [
      "Nhập ba hoặc bốn chữ số bát phân, hoặc chọn ví dụ rồi điều chỉnh chủ sở hữu, nhóm, người khác và bit đặc biệt. Các phép tính nhỏ cập nhật ngay lập tức.",
      "Xem trước biểu thức chỉ định rõ lớp người dùng như u+x,g-w,o=. Chọn ngữ nghĩa thư mục khi cần. Chủ động dùng bản xem trước để thay thế chế độ đã chọn.",
      "Nhập umask riêng để xem ví dụ tạo tệp và thư mục thông thường. Chỉ sao chép lệnh GNU/Linux minh họa khi cần; thay ./path trước khi dùng."
    ],
    "exampleInput": "mode: 0644\nsymbolic: u+x,g-w,o=\numask: 022",
    "exampleResult": "0644 là rw-r--r--. Bản xem trước ký hiệu là 0740 (rwxr-----). Với chế độ tạo yêu cầu là 0666/0777 và không có ACL mặc định, umask 022 cho tệp 0644 và thư mục 0755.",
    "limitations": [
      "Đây là bộ tính 12 bit, không mô phỏng quyền truy cập thực tế hoặc hệ thống tệp. Không thực thi lệnh; ACL, quyền sở hữu, quyền thư mục cha và tùy chọn gắn hệ thống tệp nằm ngoài phạm vi.",
      "Đầu vào ký hiệu yêu cầu u/g/o/a chỉ định rõ, một toán tử +, - hoặc = mỗi mệnh đề và rwxst. Không hỗ trợ X, sao chép quyền và khoảng trắng bên trong. Tối đa 256 byte UTF-8 và 32 mệnh đề; đầu vào bát phân/umask có tối đa 16 ký tự thô.",
      "= với thư mục giữ nguyên setuid/setgid không được đề cập; u-s/g-s chỉ định rõ sẽ xóa chúng. Toán hạng bát phân GNU năm chữ số được sao chép kiểm soát mọi bit đặc biệt. Ví dụ umask tách biệt với chmod."
    ]
  },
  "base64": {
    "introduction": "Mã hóa văn bản UTF-8 thành Base64 hoặc giải mã Base64 về UTF-8. Việc chuyển đổi diễn ra hoàn toàn trong trình duyệt.",
    "steps": [
      "Chọn mã hóa hoặc giải mã và bảng ký tự tiêu chuẩn hoặc an toàn cho URL, rồi nhập văn bản.",
      "Đầu vào ngắn cập nhật ngay lập tức. Văn bản dài hơn chạy trong Worker sau một khoảng chờ ngắn; có thể áp dụng thủ công.",
      "Sao chép hoặc tải kết quả xuống, hoặc hoán đổi để chuyển đổi theo chiều ngược lại."
    ],
    "exampleInput": "こんにちは 👋",
    "exampleResult": "Mã hóa tiêu chuẩn tạo 44GT44KT44Gr44Gh44GvIPCfkYs=, chuyển 20 byte UTF-8 thành 28 ký tự Base64.",
    "limitations": [
      "Đầu vào giới hạn 256 KiB. Đầu ra tiêu chuẩn dùng ký tự đệm =; đầu ra an toàn cho URL thay + và /, đồng thời bỏ ký tự đệm.",
      "Giải mã chấp nhận văn bản chuẩn có hoặc không có ký tự đệm, nhưng không chấp nhận khoảng trắng, ký tự không hợp lệ, bit không sử dụng khác không hoặc UTF-8 không hợp lệ. Không hỗ trợ tệp nhị phân tùy ý.",
      "Surrogate UTF-16 không ghép cặp bị từ chối thay vì thay thế. Đầu vào lớn dùng Worker có thể hủy với thời gian chờ tối đa 5 giây. Đầu vào không được lưu hoặc truyền đi."
    ]
  },
  "timestamp": {
    "introduction": "Chuyển đổi mốc thời gian RFC 3339, giây Unix epoch có dấu và mili-giây Unix mà không cần gửi yêu cầu mạng.",
    "steps": [
      "Chọn định dạng đầu vào và nhập giá trị. RFC 3339 yêu cầu phải có độ lệch múi giờ (offset) tường minh.",
      "Chọn múi giờ hiển thị IANA. So sánh giờ UTC, các đơn vị epoch chính xác và giờ địa phương được hiển thị."
    ],
    "exampleInput": "2026-10-12T12:30:00+09:00",
    "exampleResult": "2026-10-12T03:30:00.000Z theo giờ UTC. Việc đổi múi giờ hiển thị không làm thay đổi giá trị epoch.",
    "limitations": [
      "Tối đa 256 byte đầu vào, 80 ký tự tên múi giờ, năm có 4 chữ số và tối đa 3 chữ số thập phân cho phần giây. Ngày lịch không hợp lệ, múi giờ không xác định và giá trị nằm ngoài phạm vi Date của JavaScript sẽ bị từ chối. Không thể chuyển đổi giờ địa phương không có độ lệch múi giờ."
    ]
  },
  "jwt": {
    "introduction": "Giải mã phần header và các claim của JWT mà không mặc định tin cậy phần nào và không kiểm tra chữ ký.",
    "steps": [
      "Dán JWT dạng rút gọn gồm ba phần. Phần header và payload phải chứa đối tượng JSON UTF-8 được mã hóa base64url hợp lệ.",
      "Kiểm tra thuật toán chưa được xác thực, các claim và thời gian iat/nbf/exp đã quy đổi; tuyệt đối không coi công cụ này là bước kiểm tra xác thực."
    ],
    "exampleInput": "eyJhbGciOiJub25lIn0.eyJzdWIiOiJkZW1vIiwiZXhwIjoyMDAwMDAwMDAwfQ.",
    "exampleResult": "Mẫu này khai báo alg=none, subject demo và không có chữ ký. Các claim bên trong vẫn chưa được xác minh.",
    "limitations": [
      "Tối đa 64 KiB. Không xác thực issuer, audience, chữ ký, khóa, chính sách hết hạn hay độ lệch đồng hồ; không tra cứu qua mạng. Bí mật được dán vào đây chỉ tồn tại trong bộ nhớ trình duyệt cho đến khi rời khỏi công cụ."
    ]
  },
  "ids": {
    "introduction": "Tạo mã định danh UUID v4, RFC 9562 UUID v7 hoặc ULID bằng trình tạo số ngẫu nhiên mật mã của trình duyệt. Kiểm tra các ID có chứa dấu thời gian.",
    "steps": [
      "Chọn định dạng và tạo cùng lúc từ 1–100 mã định danh.",
      "Dán UUID v4/v7 hoặc ULID vào trình kiểm tra để xem cấu trúc và dấu thời gian UTC được nhúng bên trong (nếu có)."
    ],
    "exampleInput": "Format: UUID v7 / Count: 5",
    "exampleResult": "UUID v7 bắt đầu bằng dấu thời gian Unix mili-giây 48-bit và chứa các bit phiên bản 7 cùng biến thể RFC.",
    "limitations": [
      "Tối đa 100 ID mỗi đợt. Quá trình tạo không đảm bảo kết quả tăng đơn điệu trong cùng một mili-giây. Các ID chỉ được tạo trong bộ nhớ và không được lưu lại."
    ]
  },
  "password": {
    "introduction": "Tạo mật khẩu hoặc token ngẫu nhiên hệ thập lục phân bằng trình tạo số ngẫu nhiên an toàn của trình duyệt và lấy mẫu loại bỏ không thiên lệch.",
    "steps": [
      "Chọn nhóm ký tự mật khẩu hoặc token hex, độ dài từ 8–128 và số lượng từ 1–20.",
      "Tạo và sao chép kết quả một cách chủ động. Mật khẩu luôn chứa ít nhất một ký tự từ mỗi nhóm đã chọn."
    ],
    "exampleInput": "Length: 24 / Count: 5 / a-z + A-Z + 0-9",
    "exampleResult": "Với ba nhóm được bật, mỗi mật khẩu được tạo đều chứa ít nhất một chữ thường, một chữ hoa và một chữ số.",
    "limitations": [
      "Tối đa 20 kết quả, mỗi kết quả tối đa 128 ký tự; tối đa 128 ký tự loại trừ. Nhóm lựa chọn rỗng và độ dài hex lẻ sẽ bị từ chối. Mức entropy hiển thị chỉ là cận trên ước lượng lỏng lẻo, không phải bảo đảm an toàn. Kết quả không bao giờ được lưu trữ."
    ]
  },
  "og-tags": {
    "introduction": "Tạo các thẻ meta Open Graph và Twitter Card đã escape cho một đoạn mã HTML cục bộ.",
    "steps": [
      "Nhập tiêu đề và URL chuẩn HTTP(S); tùy chọn thêm mô tả, URL hình ảnh, ngôn ngữ và loại bài viết.",
      "Kiểm tra bản mô phỏng chỉ có văn bản rồi sao chép hoặc tải xuống các thẻ HTML. Không có hình ảnh từ xa nào được tải."
    ],
    "exampleInput": "Title: Example & Demo\nURL: https://example.com/\nDescription: A local preview",
    "exampleResult": "Tiêu đề Example & Demo được ghi thành Example &amp; Demo bên trong thuộc tính content của HTML.",
    "limitations": [
      "Tiêu đề ≤200 ký tự, mô tả ≤1.000, mỗi URL ≤2.048 và tổng đầu vào ≤8 KiB. Thông tin đăng nhập trong URL và các scheme không phải HTTP(S) sẽ bị từ chối. Không có xem trước từ trình thu thập dữ liệu trực tiếp hay tải tài nguyên bên ngoài."
    ]
  },
  "data-units": {
    "introduction": "Chuyển đổi bit và byte với hệ số SI/IEC chính xác, tách riêng dung lượng và tốc độ truyền.",
    "steps": [
      "Nhập giá trị hoặc dùng nút ví dụ. Chọn dạng chuyển đổi và ngữ cảnh liên quan nếu có.",
      "Kiểm tra đầu ra và bảng chi tiết; dùng Sao chép hoặc Tải xuống để xuất kết quả đã tạo."
    ],
    "exampleInput": "1 (MiB → B)",
    "exampleResult": "1 MiB = 1.048.576 B; 1 MiB = 8.388.608 b. MB theo SI không giống MiB theo IEC.",
    "limitations": [
      "Chỉ giá trị thập phân (tối đa 96 ký tự, 24 chữ số phần thập phân). SI dùng 1000; IEC dùng 1024. Kết quả có dấu ≈ bị cắt sau 24 chữ số thập phân. Giá trị âm chỉ có ý nghĩa toán học, không phải kích thước tệp hợp lệ.",
      "Chỉ chạy trong trình duyệt. Dữ liệu không bao giờ được gửi đến API hoặc lưu trong cài đặt, lịch sử hay URL."
    ]
  },
  "css-units": {
    "introduction": "So sánh đơn vị độ dài CSS bằng kích thước gốc, phần tử và vùng nhìn được chỉ định rõ.",
    "steps": [
      "Nhập giá trị hoặc dùng nút ví dụ. Chọn dạng chuyển đổi và ngữ cảnh liên quan nếu có.",
      "Kiểm tra đầu ra và bảng chi tiết; dùng Sao chép hoặc Tải xuống để xuất kết quả đã tạo."
    ],
    "exampleInput": "16 px; root font 16 px, element font 16 px, viewport 1440 × 900 px",
    "exampleResult": "16 px = 1 rem = 1 em; 16 px ≈ 1.111111 vw ở kích thước vùng nhìn này.",
    "limitations": [
      "Nhập độ dài, cỡ chữ gốc và phần tử giả định, cùng chiều rộng/cao vùng nhìn, tất cả tính bằng px CSS. em dựa trên cỡ chữ phần tử đã chỉ định. Phần thập phân được làm tròn đến sáu chữ số; không bao gồm % và truy vấn vùng chứa.",
      "Chỉ chạy trong trình duyệt. Dữ liệu không bao giờ được gửi đến API hoặc lưu trong cài đặt, lịch sử hay URL."
    ]
  },
  "radix": {
    "introduction": "Chuyển đổi chính xác số nguyên có dấu giữa các hệ nhị phân, bát phân, thập phân, thập lục phân và cơ số 36.",
    "steps": [
      "Nhập giá trị hoặc dùng nút mẫu. Chọn định dạng chuyển đổi và ngữ cảnh liên quan nếu có.",
      "Kiểm tra kết quả đầu ra và bảng chi tiết; sử dụng Sao chép hoặc Tải xuống để xuất kết quả đã tạo."
    ],
    "exampleInput": "9007199254740993 (base 10)",
    "exampleResult": "Cơ số 2: 100000000000000000000000000000000000000000000000000001; cơ số 8: 400000000000000001; cơ số 16: 20000000000001; cơ số 36: 2GOSA7PA2GX.",
    "limitations": [
      "Tối đa 4 KiB. Chọn cơ số đầu vào; các chữ số không phân biệt hoa thường. Chỉ cho phép dấu cộng/trừ tùy chọn: không chấp nhận tiền tố, khoảng trắng, dấu phân tách, phần thập phân hay diễn giải độ rộng bit.",
      "Chỉ chạy trong trình duyệt. Dữ liệu không bao giờ được gửi tới API hay lưu vào phần cài đặt, lịch sử hoặc URL."
    ]
  },
  "unicode-normalize": {
    "introduction": "So sánh điểm mã NFC, NFD, NFKC và NFKD mà không thay đổi nguồn.",
    "steps": [
      "Nhập giá trị hoặc dùng nút ví dụ. Chọn dạng chuyển đổi và ngữ cảnh liên quan nếu có.",
      "Kiểm tra đầu ra và bảng chi tiết; dùng Sao chép hoặc Tải xuống để xuất kết quả đã tạo."
    ],
    "exampleInput": "é (e plus U+0301 COMBINING ACUTE ACCENT)",
    "exampleResult": "NFC tạo é (U+00E9); NFD giữ U+0065 U+0301. Các dạng tương thích có thể thay đổi ký tự khác.",
    "limitations": [
      "Tối đa 16 KiB văn bản UTF-8. Bảng xem trước hiển thị tối đa 32 điểm mã mỗi dạng. Chuẩn hóa tương thích có thể xóa khác biệt; JavaScript giữ nguyên surrogate UTF-16 không ghép cặp.",
      "Chỉ chạy trong trình duyệt. Dữ liệu không bao giờ được gửi đến API hoặc lưu trong cài đặt, lịch sử hay URL."
    ]
  },
  "slug": {
    "introduction": "Tạo slug ASCII hoặc Unicode ổn định từ các dòng văn bản, thêm hậu tố khi trùng.",
    "steps": [
      "Nhập giá trị hoặc dùng nút ví dụ. Chọn dạng chuyển đổi và ngữ cảnh liên quan nếu có.",
      "Kiểm tra đầu ra và bảng chi tiết; dùng Sao chép hoặc Tải xuống để xuất kết quả đã tạo."
    ],
    "exampleInput": "Hello World\nHello World",
    "exampleResult": "hello-world và hello-world-2. Các trường hợp trùng được xử lý trên toàn bộ dòng không trống đã cung cấp.",
    "limitations": [
      "Tối đa 16 KiB, 100 dòng không trống. Dùng NFKD rồi chuyển chữ thường và thay dấu phân cách. Chế độ ASCII loại bỏ dấu kết hợp nhưng không chuyển tự chữ Nhật, Trung hay hệ chữ khác. Slug trùng nhận hậu tố -2 / _2.",
      "Chỉ chạy trong trình duyệt. Dữ liệu không bao giờ được gửi đến API hoặc lưu trong cài đặt, lịch sử hay URL."
    ]
  },
  "unicode-escape": {
    "introduction": "Mã hóa và giải mã điểm mã U+ cùng chuỗi thoát Unicode JavaScript mà không thực thi mã.",
    "steps": [
      "Nhập giá trị hoặc dùng nút ví dụ. Chọn dạng chuyển đổi và ngữ cảnh liên quan nếu có.",
      "Kiểm tra đầu ra và bảng chi tiết; dùng Sao chép hoặc Tải xuống để xuất kết quả đã tạo."
    ],
    "exampleInput": "A😀",
    "exampleResult": "Ở chế độ U+, mã hóa cho U+0041 U+1F600; giải mã nghiêm ngặt khôi phục A😀.",
    "limitations": [
      "Tối đa 16 KiB. Giải mã chỉ chấp nhận token U+XXXX hoặc token chuỗi thoát JS hoàn chỉnh, không nhận mã JavaScript tùy ý. Surrogate UTF-16 đơn lẻ, chuỗi thoát sai định dạng và giá trị ngoài phạm vi sẽ báo lỗi.",
      "Chỉ chạy trong trình duyệt. Dữ liệu không bao giờ được gửi đến API hoặc lưu trong cài đặt, lịch sử hay URL."
    ]
  },
  "ndjson": {
    "introduction": "Kiểm tra độc lập từng dòng JSONL, kiểu dữ liệu, khóa và lỗi.",
    "steps": [
      "Dán ví dụ mẫu hoặc nhập tệp; điều chỉnh các tùy chọn riêng của công cụ nếu có.",
      "Kiểm tra số lượng, bản xem trước từng dòng, cảnh báo và chủ động sao chép hoặc tải xuống báo cáo đã tạo. Không có yêu cầu API nào được gửi đi."
    ],
    "exampleInput": "{\"id\":1}\n{\"id\":2}\n{bad}",
    "exampleResult": "Trình kiểm tra NDJSON: Kiểm tra độc lập từng dòng JSONL, kiểu dữ liệu, khóa và lỗi.",
    "limitations": [
      "Tối đa 64 KiB / 2,000 dòng. Các dòng không hợp lệ vẫn được giữ lại trong số lượng lỗi.",
      "Đầu vào: 64 KiB (khôi phục JSON Pointer: 128 KiB), 2,000 dòng/bản ghi/nút khi áp dụng, 100 dòng xem trước, xuất tối đa 128 KiB. Không lưu trữ hay truyền tải dữ liệu đầu vào."
    ]
  },
  "json-pointer": {
    "introduction": "Bảo toàn mảng JSON và các cấu trúc chứa rỗng bằng các nút định kiểu theo RFC 6901.",
    "steps": [
      "Dán ví dụ mẫu hoặc nhập tệp; điều chỉnh các tùy chọn riêng của công cụ nếu có.",
      "Kiểm tra số lượng, bản xem trước từng dòng, cảnh báo và chủ động sao chép hoặc tải xuống báo cáo đã tạo. Không có yêu cầu API nào được gửi đi."
    ],
    "exampleInput": "{\"a/b\":[1,{}],\"~\":null}",
    "exampleResult": "Làm phẳng / khôi phục JSON Pointer: Bảo toàn mảng JSON và các cấu trúc chứa rỗng bằng các nút định kiểu theo RFC 6901.",
    "limitations": [
      "Các nút định kiểu giúp bảo toàn cấu trúc: đầu vào làm phẳng tối đa 64 KiB, đầu vào khôi phục tối đa 128 KiB, 2,000 nút, độ sâu 64.",
      "Đầu vào: 64 KiB (khôi phục JSON Pointer: 128 KiB), 2,000 dòng/bản ghi/nút khi áp dụng, 100 dòng xem trước, xuất tối đa 128 KiB. Không lưu trữ hay truyền tải dữ liệu đầu vào."
    ]
  },
  "csv-insert": {
    "introduction": "Tạo các câu lệnh SQL INSERT đã thoát ký tự ngay tại máy cục bộ mà không thực thi chúng.",
    "steps": [
      "Dán ví dụ mẫu hoặc nhập tệp; điều chỉnh các tùy chọn riêng của công cụ nếu có.",
      "Kiểm tra số lượng, bản xem trước từng dòng, cảnh báo và chủ động sao chép hoặc tải xuống báo cáo đã tạo. Không có yêu cầu API nào được gửi đi."
    ],
    "exampleInput": "id,value\n1,\"O'Reilly\"\n2,<NULL>",
    "exampleResult": "Chuyển CSV sang SQL INSERT: Tạo các câu lệnh SQL INSERT đã thoát ký tự ngay tại máy cục bộ mà không thực thi chúng.",
    "limitations": [
      "Chỉ chấp nhận tên định danh hợp lệ nghiêm ngặt, bắt buộc có tiêu đề CSV, đầu vào tối đa 64 KiB. Các ô được giữ dưới dạng chuỗi trừ khi khớp với token NULL.",
      "Đầu vào: 64 KiB (khôi phục JSON Pointer: 128 KiB), 2,000 dòng/bản ghi/nút khi áp dụng, 100 dòng xem trước, xuất tối đa 128 KiB. Không lưu trữ hay truyền tải dữ liệu đầu vào."
    ]
  },
  "sqlite-plan": {
    "introduction": "Xem các nút SCAN / SEARCH / TEMP B-TREE từ đầu ra của EXPLAIN QUERY PLAN.",
    "steps": [
      "Dán ví dụ mẫu hoặc nhập tệp; điều chỉnh các tùy chọn riêng của công cụ nếu có.",
      "Kiểm tra số lượng, bản xem trước từng dòng, cảnh báo và chủ động sao chép hoặc tải xuống báo cáo đã tạo. Không có yêu cầu API nào được gửi đi."
    ],
    "exampleInput": "2|0|0|SCAN orders\n4|2|0|SEARCH orders USING INDEX i_orders",
    "exampleResult": "Trình kiểm tra kế hoạch truy vấn SQLite: Xem các nút SCAN / SEARCH / TEMP B-TREE từ đầu ra của EXPLAIN QUERY PLAN.",
    "limitations": [
      "Chấp nhận các dòng 4 cột phân tách bằng dấu gạch đứng (pipe) / TSV hoặc mảng JSON. Không có truy vấn SQL nào được thực thi.",
      "Đầu vào: 64 KiB (khôi phục JSON Pointer: 128 KiB), 2,000 dòng/bản ghi/nút khi áp dụng, 100 dòng xem trước, xuất tối đa 128 KiB. Không lưu trữ hay truyền tải dữ liệu đầu vào."
    ]
  },
  "jsonl-logs": {
    "introduction": "Tổng hợp theo mức log và dịch vụ, lọc theo request ID và xem dòng thời gian.",
    "steps": [
      "Dán ví dụ mẫu hoặc nhập tệp; điều chỉnh các tùy chọn riêng của công cụ nếu có.",
      "Kiểm tra số lượng, bản xem trước từng dòng, cảnh báo và chủ động sao chép hoặc tải xuống báo cáo đã tạo. Không có yêu cầu API nào được gửi đi."
    ],
    "exampleInput": "{\"timestamp\":\"2024-02-01T00:00:00Z\",\"level\":\"info\",\"service\":\"web\",\"requestId\":\"abc\"}",
    "exampleResult": "Phân tích log JSONL có cấu trúc: Tổng hợp theo mức log và dịch vụ, lọc theo request ID và xem dòng thời gian.",
    "limitations": [
      "Sử dụng level/service, requestId/traceId dạng chuỗi hoặc số, và mốc thời gian Unix ms số nguyên hoặc RFC 3339 có múi giờ tường minh (độ chính xác mili-giây). Các dòng hoặc thời gian không hợp lệ đều được đếm.",
      "Đầu vào: 64 KiB (khôi phục JSON Pointer: 128 KiB), 2,000 dòng/bản ghi/nút khi áp dụng, 100 dòng xem trước, xuất tối đa 128 KiB. Không lưu trữ hay truyền tải dữ liệu đầu vào."
    ]
  },
  "stack-trace": {
    "introduction": "Nhóm các chữ ký ngăn xếp (stack signature) của JavaScript, Python, Java và .NET.",
    "steps": [
      "Dán ví dụ mẫu hoặc nhập tệp; điều chỉnh các tùy chọn riêng của công cụ nếu có.",
      "Kiểm tra số lượng, bản xem trước từng dòng, cảnh báo và chủ động sao chép hoặc tải xuống báo cáo đã tạo. Không có yêu cầu API nào được gửi đi."
    ],
    "exampleInput": "TypeError: sample\n at handle (/app/a.js:10:2)\n at run (/app/b.js:20:4)",
    "exampleResult": "Nhóm dấu vết ngăn xếp (Stack trace): Nhóm các chữ ký ngăn xếp của JavaScript, Python, Java và .NET.",
    "limitations": [
      "Phân tích heuristic: dấu vân tay (fingerprint) không phải là định danh mật mã; đường dẫn tệp và thông báo ngoại lệ được lược bỏ khi xuất báo cáo.",
      "Đầu vào: 64 KiB (khôi phục JSON Pointer: 128 KiB), 2,000 dòng/bản ghi/nút khi áp dụng, 100 dòng xem trước, xuất tối đa 128 KiB. Không lưu trữ hay truyền tải dữ liệu đầu vào."
    ]
  },
  "robots": {
    "introduction": "So sánh các quy tắc Allow / Disallow với một đường dẫn và user agent mô phỏng.",
    "steps": [
      "Dán ví dụ mẫu hoặc nhập tệp; điều chỉnh các tùy chọn riêng của công cụ nếu có.",
      "Kiểm tra số lượng, bản xem trước từng dòng, cảnh báo và chủ động sao chép hoặc tải xuống báo cáo đã tạo. Không có yêu cầu API nào được gửi đi."
    ],
    "exampleInput": "User-agent: *\nDisallow: /private/\nAllow: /private/public/",
    "exampleResult": "Trình kiểm tra quy tắc robots.txt: So sánh các quy tắc Allow / Disallow với một đường dẫn và user agent mô phỏng.",
    "limitations": [
      "Mô phỏng ngoại tuyến gần đúng theo RFC 9309; không tải qua mạng, không chạy trình thu thập dữ liệu (crawler) và không chuẩn hóa đường dẫn đã mã hóa.",
      "Đầu vào: 64 KiB (khôi phục JSON Pointer: 128 KiB), 2,000 dòng/bản ghi/nút khi áp dụng, 100 dòng xem trước, xuất tối đa 128 KiB. Không lưu trữ hay truyền tải dữ liệu đầu vào."
    ]
  },
  "sitemap": {
    "introduction": "Đếm số URL trong sitemap, các mục trùng lặp, tên miền và các mục sai định dạng.",
    "steps": [
      "Dán ví dụ mẫu hoặc nhập tệp; điều chỉnh các tùy chọn riêng của công cụ nếu có.",
      "Kiểm tra số lượng, bản xem trước từng dòng, cảnh báo và chủ động sao chép hoặc tải xuống báo cáo đã tạo. Không có yêu cầu API nào được gửi đi."
    ],
    "exampleInput": "<urlset xmlns=\"http://www.sitemaps.org/schemas/sitemap/0.9\"><url><loc>https://example.com/</loc></url></urlset>",
    "exampleResult": "Trình kiểm tra sitemap.xml: Đếm số URL trong sitemap, các mục trùng lặp, tên miền và các mục sai định dạng.",
    "limitations": [
      "Hỗ trợ không gian tên sitemap index / URL set; không thu thập dữ liệu, không xử lý DTD, tài nguyên bên ngoài hay yêu cầu liên trang (cross-site).",
      "Đầu vào: 64 KiB (khôi phục JSON Pointer: 128 KiB), 2,000 dòng/bản ghi/nút khi áp dụng, 100 dòng xem trước, xuất tối đa 128 KiB. Không lưu trữ hay truyền tải dữ liệu đầu vào."
    ]
  },
  "iso-duration": {
    "introduction": "Tách biệt số tháng theo lịch khỏi số giây cố định và cộng vào một thời điểm UTC.",
    "steps": [
      "Dán ví dụ mẫu hoặc nhập tệp; điều chỉnh các tùy chọn riêng của công cụ nếu có.",
      "Kiểm tra số lượng, bản xem trước từng dòng, cảnh báo và chủ động sao chép hoặc tải xuống báo cáo đã tạo. Không có yêu cầu API nào được gửi đi."
    ],
    "exampleInput": "P1M",
    "exampleResult": "Trình kiểm tra khoảng thời gian ISO 8601: Tách biệt số tháng theo lịch khỏi số giây cố định và cộng vào một thời điểm UTC.",
    "limitations": [
      "Năm/tháng theo lịch không phải là số giây cố định. Phép tính theo chuẩn UTC, hỗ trợ tối đa 3 chữ số thập phân của giây; không tính giờ mùa hè (DST) cục bộ, giây nhuận hay khoảng thời gian (interval).",
      "Đầu vào: 64 KiB (khôi phục JSON Pointer: 128 KiB), 2,000 dòng/bản ghi/nút khi áp dụng, 100 dòng xem trước, xuất tối đa 128 KiB. Không lưu trữ hay truyền tải dữ liệu đầu vào."
    ]
  },
  "pg-dsn": {
    "introduction": "Phân tích cú pháp URL PostgreSQL và chuỗi DSN dạng từ khóa với mật khẩu được che.",
    "steps": [
      "Dán ví dụ mẫu hoặc nhập tệp; điều chỉnh các tùy chọn riêng của công cụ nếu có.",
      "Kiểm tra số lượng, bản xem trước từng dòng, cảnh báo và chủ động sao chép hoặc tải xuống báo cáo đã tạo. Không có yêu cầu API nào được gửi đi."
    ],
    "exampleInput": "postgresql://user:example@localhost:5432/app?sslmode=require",
    "exampleResult": "Trình kiểm tra chuỗi kết nối PostgreSQL: Phân tích cú pháp URL PostgreSQL và chuỗi DSN dạng từ khóa với mật khẩu được che.",
    "limitations": [
      "Không bao giờ kết nối tới máy chủ. Các trường và tùy chọn bí mật được đặt tên sẽ bị che trong báo cáo; các giá trị khác vẫn hiển thị. Không lưu trữ thông tin đăng nhập.",
      "Đầu vào: 64 KiB (khôi phục JSON Pointer: 128 KiB), 2,000 dòng/bản ghi/nút khi áp dụng, 100 dòng xem trước, xuất tối đa 128 KiB. Không lưu trữ hay truyền tải dữ liệu đầu vào."
    ]
  },
  "csv": {
    "introduction": "Kiểm tra bảng trước khi nhập: xem giá trị thiếu, kiểu dữ liệu lẫn lộn và tiêu đề lặp lại mà không ghi lại ô. Thống kê cột và bản xem trước hàng giúp xác định vấn đề chất lượng dữ liệu.",
    "steps": [
      "Dán văn bản CSV hoặc TSV, hoặc mở tệp UTF-8. Chọn dấu phân cách và xác định hàng đầu có chứa tiêu đề hay không.",
      "Xem số hàng và cột, ô trống cùng các kiểu dữ liệu được suy luận. Nhấn Chạy nếu đã tắt tự động áp dụng."
    ],
    "exampleResult": "Khi chọn dấu phẩy và bật tiêu đề, dữ liệu có 3 hàng và 2 cột. Cột score có 1 ô trống; các giá trị còn lại được suy luận là số nguyên.",
    "limitations": [
      "Tối đa 16 MiB, 100.000 bản ghi và 256 cột. Kiểu dữ liệu được suy luận; giá trị ô vẫn là văn bản. Bản xem trước hàng và việc theo dõi giá trị riêng biệt có giới hạn hiển thị hoặc theo dõi."
    ],
    "exampleInput": "name,score\nAda,98\nLinus,\nGrace,99"
  },
  "logs": {
    "introduction": "Thu hẹp nhật ký lớn xuống các dòng liên quan, xem số lượng theo mức độ và tìm thông báo lặp lại. Điều này giúp nhận ra dấu hiệu xuất hiện thường xuyên khi điều tra sự cố.",
    "steps": [
      "Dán nhật ký hoặc mở tệp UTF-8. Có thể nhập biểu thức chính quy như ERROR|WARN.",
      "Xem số dòng khớp, mức độ, dòng lặp và bản xem trước. Bật khớp không phân biệt hoa/thường nếu cần."
    ],
    "exampleResult": "Bộ lọc ERROR|WARN khớp 3 dòng. ERROR database timeout xuất hiện hai lần với văn bản giống hệt, và có 1 dòng WARN.",
    "limitations": [
      "Nhật ký và bộ lọc cộng lại hỗ trợ tối đa 16 MiB, với tối đa 100.000 dòng nhật ký. Bộ lọc dùng cú pháp regex của Rust, không có lookaround hoặc tham chiếu ngược. Mức độ được suy đoán theo quy tắc và bản xem trước có giới hạn."
    ],
    "exampleInput": "INFO server ready\nERROR database timeout\nWARN retrying\nERROR database timeout"
  },
  "sets": {
    "introduction": "So sánh danh sách theo dòng như tập hợp để lấy mục chung, mục chỉ có ở một danh sách hoặc nội dung gộp. Kết quả đã loại trùng giữ nguyên thứ tự đầu vào.",
    "steps": [
      "Nhập mỗi dòng một mục trong danh sách A và B. Dấu A: và B: trong ví dụ chỉ để tách hai đầu vào; không dán các dấu này.",
      "Chọn giao, hợp hoặc phép hiệu. Xem các tùy chọn dòng trống, khoảng trắng hai đầu và phân biệt hoa/thường."
    ],
    "exampleResult": "Giao là Rust. Hợp là Vue, Rust, Go theo đúng thứ tự đó; Vue chỉ xuất hiện một lần dù bị lặp trong A.",
    "limitations": [
      "Hai danh sách cộng lại hỗ trợ tối đa 16 MiB và 100.000 dòng. Mỗi dòng đầy đủ là một mục. Chế độ không phân biệt hoa/thường dùng phép chuyển chữ thường Unicode thay vì chuẩn hóa hoa/thường toàn phần. Bản xem trước hiển thị 1.000 mục đầu; sao chép và tải xuống bao gồm toàn bộ kết quả."
    ],
    "exampleInput": "A:\nVue\nRust\nVue\n\nB:\nRust\nGo"
  },
  "cidr": {
    "introduction": "Tính dải mạng IPv4 và IPv6, mặt nạ và số địa chỉ chính xác từ ký pháp CIDR. Bạn cũng có thể xem địa chỉ đã nhập có các bit phần máy chủ được đặt hay không.",
    "steps": [
      "Nhập địa chỉ IP và độ dài tiền tố, chẳng hạn 192.0.2.130/26.",
      "Kiểm tra địa chỉ mạng, địa chỉ cuối, mặt nạ và số địa chỉ. Dải máy chủ IPv4 cũng được hiển thị khi áp dụng được."
    ],
    "exampleResult": "Mạng là 192.0.2.128/26, địa chỉ cuối là 192.0.2.191 và mặt nạ là 255.255.255.192. Có 64 địa chỉ; dải máy chủ IPv4 thông thường là từ .129 đến .190.",
    "limitations": [
      "Chỉ tính toán dải địa chỉ: không truy vấn DNS, gửi yêu cầu mạng hoặc quét. Không áp dụng quảng bá IPv4 và cách đếm máy chủ dùng được cho IPv6."
    ],
    "exampleInput": "192.0.2.130/26"
  },
  "unicode": {
    "introduction": "Kiểm tra các chuỗi nhìn giống nhau nhưng không khớp, hoặc tìm ký tự vô hình trong mã được dán. Kết quả xác định điểm mã và vị trí, kèm hình hiển thị có nhãn cho ký tự ẩn.",
    "steps": [
      "Dán văn bản gốc. Có thể đưa khoảng trắng và xuống dòng thông thường vào kiểm tra.",
      "Xem điểm mã, dòng, cột, danh mục và hình hiển thị. Xác định từng ký tự có được dùng có chủ đích hay không trước khi xóa."
    ],
    "exampleResult": "Có 1 U+200B ZERO WIDTH SPACE giữa user và Name. Chuỗi trông giống userName, nhưng bản gốc chứa thêm một ký tự.",
    "limitations": [
      "Tối đa 512 KiB và 1.000 mục phát hiện được hiển thị. Công cụ chẩn đoán văn bản mà không tự sửa. Ký tự nối và dấu chỉ hướng có thể được dùng có chủ đích trong ngôn ngữ hoặc emoji."
    ],
    "exampleInput": "user​Name"
  },
  "json-diff": {
    "introduction": "So sánh cấu trúc và giá trị JSON, bỏ qua khoảng trắng và thứ tự khóa đối tượng. Giá trị thêm, xóa và thay đổi được xác định bằng đường dẫn JSON Pointer.",
    "steps": [
      "Nhập JSON trước và sau vào hai ô. Dấu A: và B: trong ví dụ tách hai đầu vào và không thuộc JSON.",
      "Xem từng loại thay đổi và đường dẫn. Cấu trúc và giá trị giống hệt sẽ được báo là bằng nhau dù định dạng khác."
    ],
    "exampleResult": "/count thay đổi từ 1 thành 2, và /tag được thêm với giá trị new. Di chuyển khóa active không tạo khác biệt vì giá trị của nó không đổi.",
    "limitations": [
      "Mỗi đầu vào giới hạn 512 KiB và độ sâu 64. Thứ tự phần tử mảng có ý nghĩa. Từ chối khóa trùng lặp và số mất độ chính xác; khi đạt giới hạn thay đổi, công cụ trả kết quả một phần có đánh dấu."
    ],
    "exampleInput": "A:\n{\"count\":1,\"active\":true}\n\nB:\n{\"active\":true,\"count\":2,\"tag\":\"new\"}"
  },
  "json-format": {
    "introduction": "Kiểm tra cú pháp JSON và tạo đầu ra thụt lề dễ đọc hoặc thu gọn. Công cụ thay đổi định dạng nhưng giữ nguyên khóa và giá trị.",
    "steps": [
      "Dán JSON hoặc mở tệp UTF-8.",
      "Chọn thụt lề 2, 4 hoặc 8 dấu cách, hoặc chọn Thu gọn. Xem đầu ra đã định dạng, rồi sao chép hoặc tải xuống."
    ],
    "exampleResult": "Với thụt lề 2 dấu cách, name, scores và active được hiển thị có xuống dòng và thụt lề. Thu gọn loại khoảng trắng không cần thiết nhưng giữ nguyên thứ tự mảng và giá trị.",
    "limitations": [
      "Tối đa 512 KiB và độ sâu 64. Từ chối khóa trùng lặp và số mất độ chính xác. Không hỗ trợ chú thích JSONC và dấu phẩy cuối."
    ],
    "exampleInput": "{\"name\":\"Ada\",\"scores\":[98,99],\"active\":true}"
  },
  "contrast": {
    "introduction": "Tính tỷ lệ tương phản giữa màu tiền cảnh và màu nền, rồi so sánh với ngưỡng WCAG 2.x. Bản xem trước giúp kiểm tra cặp màu đã chọn.",
    "steps": [
      "Nhập màu chữ và nền bằng giá trị hex 3 hoặc 6 chữ số, như #000000. Ví dụ dùng chữ đen trên nền trắng.",
      "Xem tỷ lệ và kết quả cho chữ cỡ thường, chữ cỡ lớn và thành phần giao diện. Đổi hoặc hoán đổi màu để tính lại."
    ],
    "exampleResult": "Đen và trắng có tỷ lệ tương phản 21:1. Tỷ lệ này đạt ngưỡng AA và AAA cho chữ cỡ thường và chữ cỡ lớn, cùng ngưỡng cho thành phần giao diện.",
    "limitations": [
      "Chỉ màu sRGB dạng hex không trong suốt. Không mô phỏng độ trong suốt, nền ảnh và dải màu. Chỉ phép kiểm tra này không đủ xác định tuân thủ khả năng tiếp cận tổng thể."
    ],
    "exampleInput": "#000000\n#FFFFFF"
  },
  "har": {
    "introduction": "Đọc HAR xuất từ DevTools của trình duyệt để xem trạng thái HTTP, nhóm máy chủ và kiểu phương tiện, cùng các yêu cầu chậm. Công cụ phân tích lưu lượng đã ghi ngay trên thiết bị.",
    "steps": [
      "Dán HAR JSON hoặc mở tệp HAR UTF-8. Ví dụ này là dữ liệu tổng hợp với một yêu cầu.",
      "Xem số yêu cầu, lỗi HTTP, số byte phản hồi đã biết và thời lượng. Chuyển giữa nhóm theo máy chủ và kiểu phương tiện."
    ],
    "exampleResult": "Yêu cầu duy nhất được tính là lỗi HTTP 503. Thời lượng đã ghi là 250 ms, và kích thước phản hồi đã biết là 120 byte: headersSize cộng bodySize.",
    "limitations": [
      "Tối đa 16 MiB và 100.000 mục. Không bao giờ truy cập URL đã ghi. Kích thước và thời gian chưa biết vẫn được giữ là chưa biết. Tổng thời lượng của các yêu cầu đồng thời không phải thời gian tải trang."
    ],
    "exampleInput": "{\"log\":{\"version\":\"1.2\",\"entries\":[{\"request\":{\"method\":\"GET\",\"url\":\"https://example.test/api\"},\"response\":{\"status\":503,\"headersSize\":100,\"bodySize\":20,\"content\":{\"mimeType\":\"application/json\"}},\"time\":250}]}}"
  },
  "env": {
    "introduction": "So sánh hai cấu hình .env theo khóa để tìm giá trị thay đổi, khóa thiếu, định nghĩa trùng lặp và dòng sai định dạng. Các giá trị mặc định được ẩn trong bảng.",
    "steps": [
      "Nhập .env A và .env B. Dấu A: và B: trong ví dụ tách hai đầu vào và cần được bỏ đi.",
      "Xem khóa khác nhau và chẩn đoán. Có thể hiện giá trị hoặc bao gồm khóa không thay đổi."
    ],
    "exampleResult": "LOG_LEVEL thay đổi từ debug thành info. OLD_FLAG chỉ có trong A, và CACHE chỉ có trong B. APP_NAME không đổi và được bỏ khỏi chế độ xem thay đổi mặc định.",
    "limitations": [
      "Mỗi đầu vào hỗ trợ tối đa 256 KiB, 10.000 dòng và 2.000 định nghĩa. Không thực hiện khai triển biến hoặc lệnh; định nghĩa hợp lệ cuối cùng được dùng. Các triển khai dotenv khác có thể khác. Sao chép và tải xuống bao gồm giá trị bị ẩn."
    ],
    "exampleInput": "A:\nAPP_NAME=demo\nLOG_LEVEL=debug\nOLD_FLAG=true\n\nB:\nAPP_NAME=demo\nLOG_LEVEL=info\nCACHE=true"
  },
  "url": {
    "introduction": "Kiểm tra lược đồ, máy chủ, đường dẫn và phân đoạn của URL, rồi sửa từng mục truy vấn. Trình sửa giữ khóa trùng lặp và thứ tự mục, đồng thời hiển thị URL kết quả.",
    "steps": [
      "Nhập URL tuyệt đối có lược đồ và máy chủ. Công cụ không mở trang đích.",
      "Xem các thành phần, rồi sửa, thêm hoặc xóa khóa và giá trị truy vấn. Sao chép URL kết quả khi sẵn sàng."
    ],
    "exampleResult": "Máy chủ là example.test, đường dẫn là /search và phân đoạn là results. tag có hai mục, vue và rust; q trở thành hello world vì + được giải mã thành khoảng trắng.",
    "limitations": [
      "Tối đa 16 KiB và 200 mục truy vấn. Bộ phân tích URL tiêu chuẩn có thể chuẩn hóa địa chỉ. Chỉnh sửa truy vấn mã hóa khoảng trắng thành + và dấu cộng thành %2B, đồng thời bỏ các đoạn & rỗng. Không gửi yêu cầu đến URL."
    ],
    "exampleInput": "https://example.test/search?tag=vue&tag=rust&q=hello+world#results"
  },
  "shortcuts": {
    "introduction": "Tra cứu phím tắt ứng dụng mặc định được ghi trong tài liệu bằng tổ hợp hoặc chuỗi phím trong từ điển cục bộ. Lọc theo hệ điều hành, ứng dụng và thao tác, rồi xem ngữ cảnh và nguồn của từng phím tắt.",
    "steps": [
      "Gõ phím tắt trong ô nhập thủ công, hoặc đặt tiêu điểm vào ô ghi nhận và nhấn phím tắt. Ngăn các tổ hợp nối tiếp bằng then; hỗ trợ tối đa 4 tổ hợp.",
      "Chọn hệ điều hành và ứng dụng, rồi chọn khớp chính xác hoặc chứa chuỗi. Xem thao tác, điều kiện tiêu điểm, phạm vi tài liệu và nguồn cho từng kết quả."
    ],
    "exampleResult": "Khi chọn Windows, Visual Studio Code và khớp chính xác, công cụ tìm thấy phím tắt hai tổ hợp để thêm chú thích dòng trong trình soạn thảo. Nhấn Ctrl+K rồi Ctrl+C; không nhấn K và C cùng lúc.",
    "limitations": [
      "Công cụ không phát hiện ứng dụng hoặc tiến trình đang dùng một phím. Không có kết quả trong từ điển không chứng minh phím tắt chưa được dùng hoặc không có xung đột. Cài đặt tùy chỉnh, phiên bản, tiêu điểm và bố cục bàn phím có thể thay đổi hành vi.",
      "Chỉ ghi nhận phím khi ô chuyên dụng có tiêu điểm. Tab chuyển tiêu điểm và Escape rời chế độ ghi nhận. Nhập thủ công các phím dành riêng cho hệ điều hành hoặc trình duyệt. Ctrl và Command là các phím bổ trợ khác nhau."
    ],
    "exampleInput": "Ctrl+K then Ctrl+C"
  },
  "explain": {
    "introduction": "Đọc đầu ra PostgreSQL EXPLAIN FORMAT JSON để xem nút kế hoạch, so sánh số hàng ước tính và thực tế, cùng thời gian đã ghi. Không thực thi SQL và không kết nối cơ sở dữ liệu.",
    "steps": [
      "Dán EXPLAIN JSON có sẵn. Số hàng thực tế và thời gian có sẵn khi đầu ra gốc bao gồm dữ liệu ANALYZE.",
      "Xem danh sách nút, có thể lọc theo kiểu nút hoặc tên quan hệ. So sánh ước tính với số hàng thực tế."
    ],
    "exampleResult": "Có một nút Seq Scan cho users. Nút ước tính 1.000 hàng và ghi 10 hàng thực tế mỗi vòng lặp, tỷ lệ thực tế/ước tính là 0.01. Thời gian thực thi đã ghi là 0.3 ms.",
    "limitations": [
      "Tối đa 512 KiB, độ sâu 64, 20 câu lệnh và 1.000 nút. Actual Rows và thời gian nút là trung bình mỗi vòng lặp. Thời gian nút cha bao gồm nút con, nên không bao giờ cộng thời gian các nút."
    ],
    "exampleInput": "[{\"Plan\":{\"Node Type\":\"Seq Scan\",\"Relation Name\":\"users\",\"Plan Rows\":1000,\"Actual Rows\":10,\"Actual Loops\":1,\"Actual Total Time\":0.2},\"Execution Time\":0.3}]"
  },
  "html-accessibility": {
    "introduction": "Kiểm tra một đoạn mã hoặc tài liệu HTML để phát hiện một số lỗi trợ năng phổ biến. Mã đánh dấu được phân tích cú pháp trong một template tách biệt; các script không được thực thi và dữ liệu đầu vào không được chèn vào trang.",
    "steps": [
      "Dán một đoạn mã hoặc tài liệu HTML, hoặc tải dữ liệu mẫu. Với đầu vào lớn, hệ thống sẽ chờ một chút trước khi tự động phân tích; bạn có thể áp dụng hoặc hủy quá trình quét.",
      "Xem lại số lượng quy tắc vi phạm, vị trí của từng phần tử hoặc ID và ví dụ mã đánh dấu được khuyến nghị. Cập nhật mã nguồn rồi quét lại.",
      "Sử dụng các phát hiện như một danh sách kiểm tra rà soát. Hãy xác minh lại trang hoàn chỉnh bằng công nghệ hỗ trợ và quy trình đánh giá trợ năng đầy đủ."
    ],
    "exampleInput": "<main>\n  <h1>Profile</h1>\n  <h3>Contact</h3>\n  <img src=\"/portrait.png\">\n  <label for=\"email\">Email</label><input id=\"email\">\n  <button></button>\n</main>",
    "exampleResult": "Quá trình quét gắn cờ các lỗi: nhảy cấp thẻ h2, hình ảnh thiếu thuộc tính alt và nút không có tên. Nhãn Email được liên kết tường minh thì được chấp nhận.",
    "limitations": [
      "Đây là công cụ kiểm tra phỏng đoán tĩnh, không phải kết quả chứng nhận tuân thủ WCAG. Công cụ chỉ kiểm tra một tập hợp mẫu HTML giới hạn và không tính toán tên trợ năng của trình duyệt, khả năng hiển thị sau tính toán, CSS bên ngoài, phần tử giả hay nội dung được tạo tự động.",
      "Đầu vào giới hạn tối đa 64 KiB; quét tối đa 10.000 phần tử và trả về tối đa 500 dòng kết quả phát hiện. Kết quả bị giới hạn sẽ được đánh dấu là chưa đầy đủ. Đầu vào chỉ nằm trong bộ nhớ và không bị gửi đi, lưu lại, thực thi hay đưa vào URL."
    ]
  },
  "pkce": {
    "introduction": "Tạo cặp verifier/challenge S256 và state tùy chọn, hoặc kiểm tra cục bộ một verifier có sẵn.",
    "steps": [
      "Chọn Tạo mới (Generate), đặt độ dài verifier và tùy chọn độ dài state, sau đó tạo một cặp mới. Sao chép riêng từng trường khi cần.",
      "Để kiểm tra một verifier có sẵn, hãy chọn thao tác đó và dán giá trị vào, hoặc tải ví dụ kiểm thử RFC công khai. Giá trị challenge S256 sẽ cập nhật ngay lập tức."
    ],
    "exampleInput": "dBjftJeZ4CVP-mB92K27uhbUJU1p1r_wW1gFWFOEjXk",
    "exampleResult": "code_challenge: E9Melhoa2OwvFrEMTJguCHaoeK1t8URWbuGJSstw-cM; code_challenge_method: S256",
    "limitations": [
      "Chỉ hỗ trợ S256. Verifier: 43–128 ký tự ASCII không dành riêng (unreserved); chuỗi được tạo sử dụng bảng chữ cái base64url. State: bỏ qua hoặc 16–128 ký tự (chính sách của công cụ này). Mỗi thao tác tạo một cặp; băm tối đa 128 byte, thời gian chờ năm giây.",
      "Quá trình tạo sử dụng Web Crypto trong ngữ cảnh bảo mật. Hủy sẽ loại bỏ kết quả; hàm băm gốc bên dưới không thể bị ngắt giữa chừng. Chỉnh sửa, xóa, điều hướng và tải lại trang đều xóa các giá trị. Không gửi yêu cầu OAuth hay tự động xuất dữ liệu; không lưu đầu vào vào URL, bộ nhớ lưu trữ hay yêu cầu mạng.",
      "Giữ verifier ở chế độ riêng tư và tạo một cặp mới cho mỗi yêu cầu. Ứng dụng khách OAuth của bạn phải liên kết và so sánh state trả về. Công cụ này không thực hiện ủy quyền.",
      "Ví dụ RFC là dữ liệu kiểm thử công khai. Không bao giờ sử dụng nó làm khóa bí mật."
    ]
  }
} satisfies Record<ToolId, ToolGuide>;
