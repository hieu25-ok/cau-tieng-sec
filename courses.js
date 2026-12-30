// courses.js: mọi thứ khác nhau giữa khoá tiếng Séc và khoá tiếng Anh.
const WHY_ALL = {
  space: ['Ôn đúng lúc sắp quên', 'Thẻ được giãn dần: 1 ngày, vài ngày, vài tuần. Các phân tích tổng hợp đều cho thấy ôn cách quãng giúp nhớ từ ngoại ngữ lâu hơn học dồn.', 'https://ir.lib.uwo.ca/etd/8600/', 'Kim, Đại học Western Ontario'],
  recall: ['Tự nhớ ra rồi mới xem đáp án', 'App luôn hỏi trước, hiện nghĩa sau, và bắt gõ lại từ. Tự gợi nhớ rải ra nhiều ngày giữ được lâu hơn gợi nhớ dồn trong một buổi.', 'https://link.springer.com/10.1007/s10648-020-09572-8', 'Educational Psychology Review'],
  shadow: ['Shadowing cho nhịp và độ trôi chảy', 'Nói đuổi theo mẫu có dấu hiệu cải thiện ngữ điệu và độ lưu loát. Với từng âm riêng lẻ thì bằng chứng chưa rõ, nên app tách riêng phần luyện âm khó.', 'https://ora.ox.ac.uk/objects/uuid:3104cae1-3a6b-400a-b173-de44384238d2', 'Tổng quan hệ thống, Oxford'],
  subs: n => [`Video kèm phụ đề tiếng ${n}`, 'Xem video có phụ đề cùng thứ tiếng đang học cho hiệu quả học từ cao nhất trong các kiểu phụ đề. Vì thế bạn tắt được dòng tiếng Việt.', 'https://www.mdpi.com/2079-8954/10/5/133/htm', 'Tổng quan và phân tích gộp, Systems'],
  ear: ['Nghe âm khó qua nhiều giọng', 'Phân biệt cặp âm gần giống bằng nhiều người nói khác nhau là phương pháp có hẳn một phân tích gộp 79 nghiên cứu đánh giá hiệu quả.', 'https://doi.org/10.1017/S0272263125100879', 'Studies in Second Language Acquisition']
};
const COURSES = {
  cs: {
    name: 'Séc', people: 'người Séc', pk: '', code: 'cs', speech: 'cs-CZ', keys: 'áčďéěíňóřšťúůýž',
    hi: ['Čau! Hôm nay đi mấy bến?', 'Čau đọc gần như "chào". Bạn vừa biết từ tiếng Séc đầu tiên.', n => `Čau! Chuỗi ${n} ngày rồi đấy`, 'Výborně! Về đến bến rồi'],
    line: 'Đường tàu của bạn', praise: ['Správně! Đúng rồi.', 'Výborně! Xuất sắc.', 'Přesně tak! Chính xác.'], done: 'Hotovo! Xong rồi',
    legend: 'Màu cho biết giống: <b class="m">đực</b>, <b class="f">cái</b>, <b class="n">trung</b>.',
    pron: ['Tiếng Séc viết sao đọc vậy. Chỉ có khoảng mười điểm khó với người Việt, luyện hết là đọc được mọi từ.', 'Bắt đầu thật chậm. Người Séc cũng vấp những câu này.'],
    spelling: ' Có từ còn thiếu dấu, xem lại á, í, ů, ě.', ask: 'Napište česky... (bí quá thì gõ tiếng Việt)', std: 'tiếng Séc chuẩn',
    signs: { shop: 'POTRAVINY', office: 'Přepážka 5' },
    why: [WHY_ALL.space, WHY_ALL.recall, WHY_ALL.shadow, WHY_ALL.subs('Séc'), WHY_ALL.ear],
    video: [
      ['Easy Czech', 'https://www.youtube.com/channel/UC-va43n42YE5sBAekuQX8qg', 'Phỏng vấn trên phố, phụ đề Séc và Anh. Bản "Super Easy" nói chậm. Từ A2.'],
      ['Videokurz češtiny, CIC Praha', 'https://cicops.cz/en/45-czech-courses/495-videokurz-cestiny-a0-a1', 'Khoá video miễn phí A0 đến A1, điền mẫu để nhận đường dẫn.'],
      ['CzechClass101', 'https://www.youtube.com/channel/UCJUZWMFD1lQVSYkq47i6tGg', 'Nghe và đọc, từ mới bắt đầu đến nâng cao. Giải thích bằng tiếng Anh.'],
      ['EU Academy: tiếng Séc', 'https://academy.europa.eu/course/view.php?id=1980', 'Video ngắn theo tình huống: chào hỏi, nhà hàng, địa chỉ. A1 và A2.'],
      ['slowczech', 'https://podcasts.apple.com/podcast/id1466543587', 'Podcast nói chậm về đời sống thật. Hợp từ A2 đến B1.'],
      ['Đề mẫu A2 xin thường trú', 'https://cestina-pro-cizince.cz/trvaly-pobyt/zmena-zkousky-a2/', 'Trang chính thức. Kỳ thi đổi sang dạng mới từ ngày 11 tháng 4 năm 2026.']
    ]
  },
  en: {
    name: 'Anh', people: 'người Mỹ', pk: 'en-', code: 'en', speech: 'en-US', keys: '',
    hi: ['Hello! Hôm nay đi mấy bến?', 'Khoá tiếng Anh giọng Mỹ, từ A1 đến C1. Tiến độ tính riêng với tiếng Séc.', n => `Hello! Chuỗi ${n} ngày rồi đấy`, 'Great job! Về đến bến rồi'],
    line: 'Tuyến xe của bạn', praise: ['Correct! Đúng rồi.', 'Great! Xuất sắc.', 'Exactly! Chính xác.'], done: 'All done! Xong rồi',
    legend: 'Từ nào cũng có phiên âm giọng Mỹ, dấu ˈ đứng trước âm tiết được nhấn.',
    pron: ['Tiếng Anh viết một đằng đọc một nẻo, nên hãy tin tai hơn mắt. Mười điểm dưới đây là chỗ người Việt hay vướng nhất.', 'Bắt đầu thật chậm. Người bản xứ cũng vấp những câu này.'],
    spelling: '', ask: 'Write in English... (bí quá thì gõ tiếng Việt)', std: 'tiếng Anh Mỹ tự nhiên',
    signs: { shop: 'STORE', office: 'Counter 5' },
    why: [WHY_ALL.space, WHY_ALL.recall, WHY_ALL.shadow, WHY_ALL.subs('Anh'),
      ['Luyện riêng phụ âm cuối', 'Người Việt nói tiếng Anh hay bỏ phụ âm cuối, dễ gây hiểu lầm. Vì thế phần Phát âm có các cặp như bye và bike, eye và ice, nghe qua nhiều giọng.', 'https://doi.org/10.3390/languages9100327', 'Disney và Le, tạp chí Languages 2024']],
    video: [
      ['British Council LearnEnglish: video', 'https://learnenglish.britishcouncil.org/free-resources/general/video-series', 'Loạt video miễn phí, không cần tài khoản. Giọng Anh.'],
      ['British Council Video zone', 'https://learnenglish.britishcouncil.org/free-resources/general/video-zone', 'Video chọn lọc kèm bài tập cho mức B2 và C1.'],
      ['Easy Languages', 'https://www.youtube.com/channel/UCqcBu0YyEJH4vfKR--97cng', 'Mạng lưới kênh phỏng vấn trên phố nhiều thứ tiếng, có kênh tiếng Anh, kèm phụ đề.'],
      ['Kiểm tra trình độ của British Council', 'https://learnenglish.britishcouncil.org/test-your-english', 'Bài kiểm tra miễn phí, kèm tài liệu theo từng mức.']
    ]
  }
};
