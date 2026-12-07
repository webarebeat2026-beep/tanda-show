/* ─────────────────────────────────────────────────────────────────────────
   HỒ SƠ NGHỆ SĨ — mở khi bấm "Hồ sơ" trên thẻ nghệ sĩ (khóa = id trong ARTISTS, data.js).
   Mục nào để trống / không khai báo thì tab tương ứng tự ẩn.

   intro    : giới thiệu chung 2–3 câu (chỉ ghi điều có nguồn — xem ghi chú NGUỒN cuối mỗi hồ sơ)
   members  : thành viên ban nhạc  [{ name, role }]
   links    : kênh chính thức       [{ type: facebook|instagram|tiktok|youtube|spotify|soundcloud, url }]
   songs    : bài hát               [{ title, url, note, live }]  — live: true = đã hát tại Tán Đa
   photos   : ảnh biểu diễn tại Tán Đa, file trong public/artists/  [{ src, w, h, caption, credit, source }]
   (ảnh chân dung ở đầu tab Giới thiệu = ảnh thẻ nghệ sĩ `image` trong data.js)
   press    : báo chí nói về nghệ sĩ [{ outlet, title, date (YYYY-MM-DD), url }]
   ───────────────────────────────────────────────────────────────────────── */

const ND_TANDA_1 = 'https://nhandan.vn/nhung-sac-mau-am-nhac-duoi-tan-da-post989669.html'
const ND_TANDA_2 = 'https://nhandan.vn/anh-tan-da-so-thu-2-hen-nhau-giua-thu-do-thang-muoi-post994393.html'
const ND_TANDA_3 = 'https://nhandan.vn/anh-vinh-khuat-cung-nghich-va-sloth-chay-het-minh-tai-tan-da-show-post997855.html'
const ND_TANDA_5 = 'https://nhandan.vn/anh-hoang-thuy-linh-cung-cac-ca-si-tre-khuay-dong-tan-da-show-so-5-post1004558.html'
const ND_TANDA_6 = 'https://nhandan.vn/anh-tan-da-show-so-6-tiep-lua-tu-hao-qua-nhung-giai-dieu-viet-post1007881.html'

const yt = (id) => `https://www.youtube.com/watch?v=${id}`

/* Bài báo về Tán Đa có nhắc tới nghệ sĩ (dùng chung giữa các hồ sơ) */
const P = {
  ndSo5Dien: { outlet: 'Báo Nhân Dân', title: '“Tán Đa show” số 5: Âm nhạc đương đại lan tỏa giá trị văn hóa Việt', date: '2026-11-21', url: 'https://nhandan.vn/tan-da-show-so-5-am-nhac-duong-dai-lan-toa-gia-tri-van-hoa-viet-post1004523.html' },
  ndSo5Anh: { outlet: 'Báo Nhân Dân', title: 'Hoàng Thùy Linh cùng các ca sĩ trẻ khuấy động “Tán Đa show” số 5', date: '2026-11-22', url: ND_TANDA_5 },
  ndSo5Video: { outlet: 'Báo Nhân Dân', title: 'Bùng nổ cảm xúc, lan tỏa tình yêu văn hóa Việt tại Tán Đa Show 5', date: '2026-11-22', url: 'https://nhandan.vn/video-bung-no-cam-xuc-lan-toa-tinh-yeu-van-hoa-viet-tai-tan-da-show-5-post1004598.html' },
  hnmSo5: { outlet: 'Báo Hà Nội mới', title: '“Tán Đa Show” #5: Kết nối những sắc màu văn hóa bằng âm nhạc', date: '2026-11-21', url: 'https://hanoimoi.vn/tan-da-show-5-ket-noi-nhung-sac-mau-van-hoa-bang-am-nhac-1767100.html' },
  xayDungSo5: { outlet: 'Báo Xây dựng', title: 'Từ những bản rock mang âm hưởng dân gian đến câu chuyện văn hóa Việt trong Tán Đa show', date: '2026-11-22', url: 'https://baoxaydung.vn/tu-nhung-ban-rock-mang-am-huong-dan-gian-den-cau-chuyen-van-hoa-viet-trong-tan-da-show-192261122111854214.htm' },
  congLySo5: { outlet: 'Báo Công lý', title: 'Tán Đa Show 5: Hoàng Thùy Linh hát hit ‘See tình’', date: '2026-11-22', url: 'https://congly.vn/tan-da-show-5-hoang-thuy-linh-hat-hit-see-tinh-548703.html' },
  ndSo6: { outlet: 'Báo Nhân Dân', title: '“Tán Đa Show” số 6: Tiếp lửa tự hào qua những giai điệu Việt', date: '2026-12-06', url: ND_TANDA_6 },
  ndSo6Video: { outlet: 'Báo Nhân Dân', title: 'Một đêm nhạc dưới tán đa, cách người trẻ nói lời tự hào dân tộc', date: '2026-12-06', url: 'https://nhandan.vn/video-mot-dem-nhac-duoi-tan-da-cach-nguoi-tre-noi-loi-tu-hao-dan-toc-post1007929.html' },
  ndGuongMat6: { outlet: 'Báo Nhân Dân', title: 'Những gương mặt tham gia Tán Đa Show số 6', date: '2026-12-04', url: 'https://nhandan.vn/nhung-guong-mat-tham-gia-tan-da-show-so-6-post1007424.html' },
  hnmSo6: { outlet: 'Báo Hà Nội mới', title: '“Tán Đa Show” số 6: “Tiếp lửa tự hào” qua những giai điệu', date: '2026-12-06', url: 'https://hanoimoi.vn/tan-da-show-so-6-tiep-lua-tu-hao-qua-nhung-giai-dieu-1769187.html' },
  xayDungSo6: { outlet: 'Báo Xây dựng', title: 'Hà Myo mang xẩm, rap khuấy động đêm nhạc dưới tán đa bên Hồ Gươm', date: '2026-12-06', url: 'https://baoxaydung.vn/ha-myo-mang-xam-rap-khuay-dong-dem-nhac-duoi-tan-da-ben-ho-guom-192261206110000232.htm' },
  ndSo5: { outlet: 'Báo Nhân Dân', title: 'Ca sĩ Hoàng Thùy Linh sẽ xuất hiện trong “Tán Đa show” số 5', date: '2026-11-17', url: 'https://nhandan.vn/ca-si-hoang-thuy-linh-se-xuat-hien-trong-tan-da-show-so-5-post1003378.html' },
  ndSacMau: { outlet: 'Báo Nhân Dân', title: 'Những sắc màu âm nhạc dưới tán đa', date: '2026-09-19', url: ND_TANDA_1 },
  ndHenNhau: { outlet: 'Báo Nhân Dân', title: 'Tán Đa số thứ 2 - Hẹn nhau giữa Thủ đô tháng Mười', date: '2026-10-11', url: ND_TANDA_2 },
  nd2000: {
    outlet: 'Báo Nhân Dân',
    title: 'Gần 2.000 khán giả thưởng thức số thứ 2 của Tán Đa Show tại khuôn viên Báo Nhân Dân',
    date: '2026-10-10',
    url: 'https://nhandan.vn/gan-2000-khan-gia-thuong-thuc-so-thu-2-cua-tan-da-show-tai-khuon-vien-bao-nhan-dan-post994372.html',
  },
  nguoiHaNoi: {
    outlet: 'Tạp chí Người Hà Nội',
    title: '“Tán Đa Show #02”: Hà Nội tháng Mười ngân vang dưới tán cây trăm tuổi',
    date: '2026-10-11',
    url: 'https://nguoihanoi.vn/tan-da-show-02-ha-noi-thang-muoi-ngan-vang-duoi-tan-cay-tram-tuoi-102874.html',
  },
  ndChay: { outlet: 'Báo Nhân Dân', title: 'Vinh Khuất cùng Nghịch và Sloth “cháy” hết mình tại “Tán Đa” show', date: '2026-10-24', url: ND_TANDA_3 },
  xayDung: {
    outlet: 'Báo Xây dựng',
    title: 'Vinh Khuất đốt cháy sân khấu Tán Đa, ban nhạc Nghịch khuấy động phố đi bộ Hồ Gươm',
    date: '2026-10-25',
    url: 'https://baoxaydung.vn/vinh-khuat-dot-chay-san-khau-tan-da-ban-nhac-nghich-khuay-dong-pho-di-bo-ho-guom-19226102501465321.htm',
  },
  tienPhong: {
    outlet: 'Báo Tiền Phong',
    title: 'Từ sân khấu dưới tán đa đến cơ hội cho những tài năng âm nhạc trẻ',
    date: '2026-10-13',
    url: 'https://svvn.tienphong.vn/tu-san-khau-duoi-tan-da-den-co-hoi-cho-nhung-tai-nang-am-nhac-tre-post1884929.tpo',
  },
}

const ndPhoto = (src, w, h, caption, source = ND_TANDA_2, credit = 'Báo Nhân Dân') => ({ src, w, h, caption, credit, source })

export const PROFILES = {
  'hoang-yen-chibi': {
    intro:
      'Tên thật Nguyễn Hoàng Yến, sinh năm 1995 tại Hà Nội. Cô được khán giả biết đến từ năm 2014 với ngôi Á quân “Học viện Ngôi sao”, năm 2015 giành Quán quân “Tôi là diễn viên” và vào vai Hiểu Phương thời trẻ trong phim “Tháng năm rực rỡ”. Năm 2024 cô ra mắt EP “Duyệt” sau 4 năm thực hiện, đánh dấu 10 năm làm âm nhạc.',
    facts: [{ label: 'Sản phẩm', value: 'EP “Duyệt” (2024) — 4 ca khúc của nhạc sĩ Khắc Hưng: “Sốc nhiệt”, “Duyệt”, “Đào đâu ra người như anh”, “Ừ! Em xin lỗi”' }],
    links: [
      { type: 'facebook', url: 'https://www.facebook.com/hoangyenfan' },
      { type: 'instagram', url: 'https://www.instagram.com/hoangyenchibi812' },
      { type: 'tiktok', url: 'https://www.tiktok.com/@hoangyenchibi812' },
      { type: 'youtube', url: 'https://www.youtube.com/@hoangyenchibiofficial' },
      { type: 'spotify', url: 'https://open.spotify.com/artist/1Dd0DajYMxzu1Q6kuXLyJ3' },
    ],
    songs: [
      { title: 'Ngây ngô', url: yt('l5qNARXHSqQ'), note: 'Official MV' },
      { title: 'Đồi hoa mặt trời', url: yt('wi6ZEDJAlYE'), note: 'Live' },
      { title: 'Duyệt', url: yt('jV1XgqmOVCc'), note: 'EP “Duyệt” · Track 02' },
      { title: 'Sốc nhiệt', url: yt('47ogHo5zid4'), note: 'Official MV · EP “Duyệt”' },
    ],
    press: [
      { outlet: 'Báo Tiền Phong', title: '‘Chơi tất tay’ những gì đang có, Hoàng Yến Chibi: ‘Không phải là một cô gái ngây ngô như trước’', date: '2024-05-15', url: 'https://tienphong.vn/choi-tat-tay-nhung-gi-dang-co-hoang-yen-chibi-khong-phai-la-mot-co-gai-ngay-ngo-nhu-truoc-post1637166.tpo' },
      { outlet: 'Báo Hà Tĩnh (theo VnExpress)', title: 'Nàng “hạt tiêu” cao 1,55 m của phim “Tháng năm rực rỡ”', date: '2018-03-25', url: 'https://baohatinh.vn/nang-hat-tieu-cao-155-m-cua-phim-thang-nam-ruc-ro-post151304.html' },
    ],
    // NGUỒN: Báo Hà Tĩnh/VnExpress 25/03/2018 (tên thật, năm sinh, Học viện Ngôi sao, Tôi là diễn viên, phim) · Tiền Phong 15/05/2024 (EP "Duyệt") · link MXH lấy từ mục giới thiệu kênh YouTube chính thức. Giải Zing Music Awards 2019 theo hồ sơ Show #4.
  },

  'picker-band': {
    intro:
      'Picker Band — kết nối từ những cảm xúc trưởng thành. Giữa dòng chảy vội vã của nhịp sống đương đại, Picker Band tựa như một nốt lặng đầy thi vị — nơi âm nhạc không chỉ để nghe, mà để cảm nhận bằng cả tâm hồn của những người trưởng thành. Họ là những người “chắt lọc” (Pickers), tỉ mỉ lựa chọn từng âm sắc, từng nhịp điệu để dệt nên những câu chuyện tình tự, những chiêm nghiệm về cuộc đời. Âm nhạc của Picker Band không ồn ào vội vã, mà là sự giao thoa giữa dư vị hoài niệm và hơi thở hiện đại.',
    facts: [
      { label: 'Tôn chỉ', value: '“Lựa chọn những giai điệu, lưu giữ những khoảng lặng.”' },
      {
        label: 'Ra mắt',
        value:
          '15/04/2026 cùng EP đầu tay “Lạc mất bản đồ”. Đêm debut quy tụ hơn 400 khách mời và khán giả, ban nhạc trình diễn 6 bài hát (3 bài trong EP), có sự góp mặt của nhạc sĩ Anh Quân, nhạc sĩ Huy Tuấn, Anh tài Hà Lê, Anh tài Đinh Mạnh Ninh, diễn viên Doãn Quốc Đam, Pia Linh… MV và EP do đạo diễn Khánh Nguyễn (taichin creative) sản xuất.',
      },
      { label: 'Sản phẩm', value: 'EP “Lạc mất bản đồ” (2026) · single “Bức thư từ quá khứ”' },
      {
        label: '2 tuần đầu tiên',
        value:
          'MV “Lạc mất bản đồ” đạt 200.000 lượt xem trên YouTube; EP đạt 10.000 lượt stream, lọt vào các playlist như Viral 50 Vietnam, Rock Việt; hơn 20 đầu báo đăng bài về ban nhạc.',
      },
      {
        label: 'Dấu ấn',
        value:
          'Biểu diễn các ca khúc trong EP “Lạc mất bản đồ” tại bữa tối thân mật do Thủ tướng Lê Minh Hưng tổ chức tiếp đón Thủ tướng Nhật Bản Sanae Takaichi (cùng Bộ Ngoại giao). Trưởng nhóm Hùng Cường cùng Thủ tướng tặng Thủ tướng Nhật Bản một bộ trống dân tộc Việt Nam.',
      },
      {
        label: 'Định hướng',
        value: 'Trở thành biểu tượng đại diện cho dòng nhạc giàu chiều sâu, truyền cảm hứng và mang đậm tính tự sự của thế hệ trưởng thành.',
      },
    ],
    members: [
      { name: 'Hùng Cường', role: 'Trưởng nhóm · Trống' },
      { name: 'Dương Trần Nghĩa', role: 'Giọng ca chính · Visual' },
      { name: 'Hoàng Anh Minh', role: 'Keyboard chính' },
      { name: 'Hòa Ất', role: 'Guitar chính' },
      { name: 'Hữu Hoàng', role: 'Giọng phụ · Guitar phụ' },
      { name: 'An Thiện', role: 'Bass' },
    ],
    links: [
      { type: 'facebook', url: 'https://www.facebook.com/pickerband' },
      { type: 'instagram', url: 'https://www.instagram.com/pickerband' },
      { type: 'tiktok', url: 'https://www.tiktok.com/@pickerband' },
      { type: 'youtube', url: 'https://www.youtube.com/@PickerBand' },
    ],
    songs: [
      { title: 'Lạc mất bản đồ', url: yt('aH62f7rTdkg'), note: 'Official MV · EP “Lạc mất bản đồ”' },
      { title: 'Bức thư từ quá khứ', url: yt('Q3mUuOhjOlA'), note: 'Official Visualizer' },
      { title: 'Lời ru để lại', url: yt('DfPDCMBGDFg'), note: 'Official Live Performance' },
      { title: 'Kho báu tâm hồn', url: yt('cJJcjvuMzrk'), note: 'Official Lyric Video' },
      { title: 'Bộ phim không hồi kết', url: yt('HeITdwu3Sm8'), note: 'Official Lyrics Video' },
    ],
    press: [
      { outlet: 'Báo Văn hóa', title: 'Picker Band và câu chuyện 6 “gã” chơi nhạc hồi sinh đầy bản lĩnh sau những đau thương', date: '2026-04-16', url: 'https://baovanhoa.vn/nghe-thuat/picker-band-va-cau-chuyen-6-ga-choi-nhac-hoi-sinh-day-ban-linh-sau-nhung-dau-thuong-219840.html' },
    ],
    // NGUỒN: EPK chính thức "Picker Band EPK 062026 Vietver.pdf" (nhận 05/11/2026: triết lý, thành viên + vai trò, ra mắt, số liệu 2 tuần đầu, sự kiện Bộ Ngoại giao, tầm nhìn, link MXH) · Báo Văn hóa 16/04/2026 · bài hát = video kênh YouTube chính thức @PickerBand.
  },

  'joon-gio-ra-choi': {
    intro:
      'Joon&Giờrachơi là một dự án âm nhạc độc lập của Joon, nơi ba nghệ sĩ cùng tạo nên một không gian âm nhạc giàu tính cá nhân, tự do và giàu tính trình diễn. Âm nhạc của dự án lấy câu chuyện và cảm xúc làm điểm xuất phát, không bị giới hạn bởi một thể loại cố định. Pop là nền tảng, được mở rộng bằng Alternative, Electronic, Disco Funk, Synth Pop và những ảnh hưởng khác tùy theo tinh thần của từng ca khúc.',
    facts: [
      { label: 'Thể loại', value: 'Pop · Alternative · Electronic · Disco Funk · Synth Pop' },
      { label: 'Biểu diễn', value: '4 người trên sân khấu · full band + backing track, có một số bài chơi acoustic' },
      {
        label: 'Về Joon',
        value:
          'Dũng Joon (tên thật Nguyễn Việt Dũng) là trưởng nhóm ban nhạc rock Re-Cycle (Tái sinh) của Hà Nội, đồng thời là họa sĩ tranh 3D. Dự án Joon&Giờrachơi ra mắt từ năm 2023 với tinh thần “Chơi nhạc đừng để nhạc chơi”.',
      },
    ],
    members: [
      { name: 'Joon', role: 'Vocal · Guitar · Sáng tác · Producer' },
      { name: 'Vũ Hiệp', role: 'Guitar' },
      { name: 'Chu Đức Anh', role: 'Guitar · Keyboard · Hát bè' },
      { name: 'Tay trống', role: 'Biểu diễn live cùng ban nhạc' },
    ],
    links: [
      { type: 'facebook', url: 'https://www.facebook.com/joon.giorachoi' },
      { type: 'youtube', url: 'https://www.youtube.com/@joon.giorachoi' },
    ],
    songs: [
      { title: 'Hoa ra lá', url: 'https://drive.google.com/file/d/1i0Wcah1emcRnl-Ut8DgT-vg0eGNbIlZU/view', note: 'Dũng Joon · Audio' },
      { title: 'Đâu là lần cuối', url: yt('VtsIIXnyeYw'), note: 'Chu Đức Anh, Dũng Joon, Hali · Acoustic Live 2023' },
      { title: 'Ném điện thoại', url: '', note: 'Dũng Joon' },
      { title: 'Crazy', url: yt('qG1XlV5QuEU'), note: 'Dũng Joon · Live at KoFi Tour 9 of Us (cùng “Not Good”)' },
      { title: 'Not Good', url: 'https://open.spotify.com/album/4sHPzwoLRmDF4HCHmWTLbl', note: 'Dũng Joon' },
      { title: 'Mêgic', url: 'https://open.spotify.com/track/2h39tgeXHVc2ohoOLqXFNY', note: 'Dũng Joon, KraziNoyze' },
      { title: 'Qua cầu cởi áo', url: '', note: 'Phóng tác từ dân ca' },
      { title: 'Còn duyên', url: 'https://open.spotify.com/track/6p0ovErEf4hca2c1xqzTo3', note: 'Dân ca' },
    ],
    press: [
      { outlet: 'Việt Nam Mới', title: 'Dũng Joon: “Âm nhạc là một thú chơi kì công”', date: '2017-01-05', url: 'https://vietnammoi.vn/dung-joon-am-nhac-la-mot-thu-choi-ki-cong-16189.htm' },
    ],
    // NGUỒN: EPK chính thức "Joon_GioRaChoi_EPK.pdf" (nhận 05/11/2026: giới thiệu, thể loại, thành viên, hình thức biểu diễn, 8 ca khúc + tác giả, link nghe Drive/Spotify/YouTube) · Việt Nam Mới 05/01/2017 (tên thật, Re-Cycle, tranh 3D) · mô tả kênh YouTube @joon.giorachoi (2023, "Chơi nhạc đừng để nhạc chơi").
  },

  'lucy-tra-my-hoang-trung-hai': {
    intro:
      'Hai gương mặt nhí của Thủ đô mở màn Tán Đa #04. Lucy Trà My (Đỗ Trà My) học tại Học viện Âm nhạc Quốc gia Việt Nam, là MC – ca sĩ nhí, Á quân Ikids Việt Nam mùa 4 (2022), giải Vàng liên hoan nghệ thuật châu Á – Thái Bình Dương và là đại sứ của nhiều chương trình thiếu nhi. Hoàng Trung Hải (sinh năm 2013) là Quán quân “Tìm kiếm tài năng MC nhí toàn quốc 2023” và Quán quân “Sao nhí triệu view”, từng góp mặt trong concert “80 năm Hành trình Độc lập – Tự do – Hạnh phúc” (2/9/2025).',
    members: [
      { name: 'Lucy Trà My (Đỗ Trà My)', role: 'Ca sĩ · MC nhí · Đàn bầu' },
      { name: 'Hoàng Trung Hải', role: 'MC · Ca sĩ nhí' },
    ],
    links: [{ type: 'youtube', url: 'https://www.youtube.com/@LucyTraMyOffical' }],
    songs: [
      { title: 'Một vòng Việt Nam (độc tấu đàn bầu · Lucy Trà My)', url: '' },
      { title: 'Mash up “Ở trường cô dạy em thế” (Lucy Trà My & Hoàng Trung Hải)', url: '' },
    ],
    press: [
      { outlet: 'Kinh tế & Đô thị', title: 'Đôi nét phác họa Quán quân “Sao nhí triệu view” Hoàng Trung Hải', date: '2026-01-26', url: 'https://kinhtedothi.vn/doi-net-phac-hoa-quan-quan-sao-nhi-trieu-view-hoang-trung-hai.970536.html' },
      { outlet: 'Báo Dân trí', title: 'MC nhí Hoàng Trung Hải: Ngôi vị quán quân là bước đệm để theo đuổi ước mơ', date: '2025-01-08', url: 'https://dantri.com.vn/giai-tri/mc-nhi-hoang-trung-hai-ngoi-vi-quan-quan-la-buoc-dem-de-theo-duoi-uoc-mo-20250108165700613.htm' },
      { outlet: 'Tài chính Toàn diện', title: 'Lucy Trà My - Gương mặt Đại sứ', date: '2024-12-25', url: 'https://taichinhtoandien.vn/giai-tri/lucy-tra-my-guong-mat-dai-su.html' },
    ],
    // NGUỒN: hồ sơ Show #4 (danh hiệu, tiết mục) · Tài chính Toàn diện 25/12/2024 (Lucy Trà My) · Kinh tế & Đô thị 26/01/2026, Dân trí 08/01/2025 (Hoàng Trung Hải).
    // Nghệ sĩ nhí → chỉ gắn kênh YouTube chính thức của Lucy Trà My; Hoàng Trung Hải chưa có kênh chính thức nên không gắn link.
  },

  /* ── Show #6 · 05.12.2026 ── */
  'ha-myo': {
    intro:
      'Ca sĩ Nhà hát Ca Múa Nhạc Việt Nam, theo đuổi dòng nhạc dân gian đương đại: kết hợp hát xẩm, hát xoan với rap, âm nhạc điện tử và vũ đạo. “Xẩm Hà Nội” giúp cô giành giải Bài hát hay nhất về Hà Nội tại Giọng hát hay Hà Nội 2020; năm 2022 cô là Quán quân Sàn chiến giọng hát và Gương mặt trẻ Việt Nam tiêu biểu. Tại Tán Đa #06, lần đầu tiên khán giả được mời lên sân khấu cùng hát với nghệ sĩ.',
    facts: [
      { label: 'Giải thưởng', value: 'Gương mặt trẻ Việt Nam tiêu biểu 2022 · Quán quân Sàn chiến giọng hát 2022 · Bài hát hay nhất về Hà Nội 2020 (“Xẩm Hà Nội”) · 2 Bằng khen của Bộ trưởng Bộ VHTTDL 2021' },
    ],
    links: [
      { type: 'facebook', url: 'https://www.facebook.com/ngochavhntqd' },
      { type: 'youtube', url: 'https://www.youtube.com/@H%C3%A0MyoOfficial-q8p' },
    ],
    songs: [
      { title: 'Xẩm Hà Nội', url: yt('PEVzwms9Aao'), note: 'Official Music Video · Xẩm + Rap + EDM', live: true },
      { title: 'Giai điệu Việt Nam mình', url: yt('g70RIxyILus'), note: 'Theme song FPT “Tích Tịch Tình Tang”', live: true },
      { title: 'Nghiêng nước nghiêng thành', url: yt('Wb9Yldsa7a4'), note: 'Live · Hồn Việt VTV3, 14/11/2026', live: true },
      { title: 'Nụ cười 18 20', url: '', live: true },
    ],
    photos: [
      ndPhoto('artists/ha-myo-1.webp', 1280, 960, 'Hà Myo khuấy động Tán Đa Show bằng bản hit “Xẩm Hà Nội”.', ND_TANDA_6),
      ndPhoto('artists/ha-myo-2.webp', 1280, 854, 'Khán giả hòa nhịp cùng Hà Myo theo từng giai điệu.', ND_TANDA_6),
    ],
    press: [
      P.ndSo6,
      { outlet: 'Báo Nhân Dân', title: 'Ca sĩ Hà Myo mang “Xẩm Hà Nội” và “Giai điệu Việt Nam mình” đến Tán Đa show', date: '2026-12-06', url: 'https://nhandan.vn/ca-si-ha-myo-mang-xam-ha-noi-va-giai-dieu-viet-nam-minh-den-tan-da-show-post1007859.html' },
      { outlet: 'VTV', title: 'Hà Myo đưa “Xẩm Hà Nội” đến Tán đa show', date: '2026-12-06', url: 'https://vtv.vn/ha-myo-dua-xam-ha-noi-den-tan-da-show-100261206075521578.htm' },
      P.xayDungSo6,
      P.ndSo6Video,
      { outlet: 'Báo Nhân Dân', title: 'Ca sĩ Hà Myo sẽ góp mặt tại Tán Đa Show số 6', date: '2026-12-01', url: 'https://nhandan.vn/ca-si-ha-myo-se-gop-mat-tai-tan-da-show-so-6-post1006745.html' },
    ],
    // NGUỒN: mục giới thiệu kênh YouTube chính thức "Hà Myo Official" (đơn vị công tác, giải thưởng, link Facebook) · Báo Nhân Dân 01/12, 04/12, 06/12/2026 (tiết mục thực tế, mời khán giả lên sân khấu).
    // "Nụ cười 18 20" chưa có bản chính thức trên kênh Hà Myo → không gắn link.
  },

  'heather-band': {
    intro:
      'Heather là ca sĩ, đồng thời là nhạc sĩ sáng tác ở Hà Nội, từng có gần 7 năm sống tại Nhật Bản. Cô hát tiếng Anh cùng Raven x Rabbit, thể hiện sáng tác tiếng Nhật cùng ban nhạc Nhật–Việt FURO, và từng là giọng ca chính của ban nhạc rock Nhật–Việt KURROCK (“Lạnh”, “Si”). Về Việt Nam, cô ra mắt album đầu tay cùng Raven x Rabbit (12/2024) và phát triển các sáng tác tiếng Việt dưới nghệ danh Heather.',
    facts: [
      { label: 'Sản phẩm', value: 'Single “Màu xám tiêu điều”, “LUST4U” (2025) · “Có ai yêu được em đâu”, “Không đầu không cuối”' },
    ],
    links: [
      { type: 'facebook', url: 'https://www.facebook.com/adieuhang' },
      { type: 'instagram', url: 'https://www.instagram.com/adieuhang' },
      { type: 'tiktok', url: 'https://www.tiktok.com/@adieuhang' },
      { type: 'youtube', url: 'https://www.youtube.com/@adieuhang' },
    ],
    songs: [
      { title: 'Cơn mưa vội vã', url: '', live: true },
      { title: 'Gọi trăng', url: '', live: true },
      { title: 'Không đầu không cuối', url: yt('dtee7w0RM90'), note: 'Lyric Video', live: true },
      { title: 'Có ai yêu được em đâu', url: yt('_9LTrDY0gzo'), note: 'Lyric Video', live: true },
      { title: 'Sau khi em đi', url: '', live: true },
      { title: 'Màu xám tiêu điều (ft. datfitzx)', url: yt('zHfw0LCS3N4'), note: 'Official Lyric Video · 2025' },
      { title: 'LUST4U (ft. datfitzx)', url: yt('5qj0BE1a3_Y'), note: 'Official Lyric Video · 2025' },
    ],
    photos: [
      ndPhoto('artists/heather-band-1.webp', 1280, 854, 'Heather & Band mang đến những sắc thái âm nhạc giàu cảm xúc về tình yêu và rung động trong cuộc sống.', ND_TANDA_6),
      ndPhoto('artists/heather-band-2.webp', 1280, 854, 'Heather & Band với “Cơn mưa vội vã”, “Gọi trăng”, “Không đầu không cuối”...', ND_TANDA_6),
      ndPhoto('artists/heather-band-3.webp', 1280, 854, 'Giọng ca chính Heather đầy da diết qua từng tác phẩm.', ND_TANDA_6),
    ],
    press: [P.ndSo6, P.ndSo6Video, P.ndGuongMat6, P.xayDungSo6],
    // NGUỒN: Báo Nhân Dân 04/12/2026 "Những gương mặt tham gia Tán Đa Show số 6" (tiểu sử) · Báo Nhân Dân 06/12/2026 (tiết mục thực tế) ·
    //         link MXH từ mục giới thiệu kênh YouTube chính thức @adieuhang; bài hát kiểm bằng oEmbed. Chưa có nguồn ghi tên thành viên band → không có mục Thành viên.
  },

  'khau-band': {
    intro:
      'Ban nhạc rock có trụ sở tại Hà Nội, thành lập năm 2016 từ nhóm bạn bè, sinh viên khu vực Đại học Xây dựng Hà Nội. Kháu theo đuổi tinh thần rock trẻ trung, phóng khoáng, thử nghiệm nhiều sắc thái như alternative folk rock; từng mở màn liveshow “Trở về” của Bức Tường (2021) và góp mặt ở Hà Nội chốn đi về, VNLE Concert, Viet Rock Show.',
    links: [{ type: 'youtube', url: 'https://www.youtube.com/@khauofficial3012' }],
    songs: [
      { title: 'Cứ đi cứ yêu', url: '', live: true },
      { title: 'False Heaven (ft. Hoàng Huy)', url: yt('AoJBDJSzWx8'), note: 'KHÁU OFFICIAL', live: true },
      { title: 'Hỏa', url: yt('QCCtpZ8norQ'), note: 'Official Lyric Video', live: true },
      { title: 'Rơi', url: '', live: true },
      { title: 'Trôi', url: '', live: true },
    ],
    photos: [
      ndPhoto('artists/khau-band-1.webp', 1280, 853, 'Kháu Band mang tới tinh thần rock phóng khoáng với những sáng tác mang đậm dấu ấn cá nhân.', ND_TANDA_6),
      ndPhoto('artists/khau-band-2.webp', 1280, 854, 'Kháu Band thể hiện các ca khúc rock đầy năng lượng: “Cứ đi cứ yêu”, “Hỏa”, “Trôi”...', ND_TANDA_6),
      ndPhoto('artists/khau-band-3.webp', 1280, 854, 'Kháu Band trình diễn đầy năng lượng tại Tán Đa Show số 6.', ND_TANDA_6),
    ],
    press: [P.ndSo6, P.ndSo6Video, P.ndGuongMat6, P.xayDungSo6],
    // NGUỒN: Báo Nhân Dân 04/12/2026 "Những gương mặt tham gia Tán Đa Show số 6" (tiểu sử) · Báo Nhân Dân 06/12/2026 (setlist thực tế) ·
    //         kênh YouTube "KHÁU OFFICIAL" (mô tả "A Rock band from Hanoi"), video kiểm bằng oEmbed. Chưa có nguồn đủ tên thành viên → không có mục Thành viên.
  },

  'tea-band': {
    intro:
      'Nhóm nhạc trẻ mở màn Tán Đa #06 – “Tiếp lửa tự hào” với “Tinh hoa Việt Nam”, khơi dậy niềm tự hào về bản sắc văn hóa và vẻ đẹp đất nước, con người Việt Nam. Trên sân khấu có ca sĩ Ngọc Ánh và nghệ sĩ guitar Nguyễn Văn Thọ.',
    songs: [{ title: 'Tinh hoa Việt Nam', url: '', live: true }],
    photos: [
      ndPhoto('artists/tea-band-1.webp', 1280, 853, 'Tea Band tôn vinh bản sắc văn hóa và vẻ đẹp đất nước, con người Việt Nam qua “Tinh hoa Việt Nam”.', ND_TANDA_6),
    ],
    press: [P.ndSo6, P.ndSo6Video, P.hnmSo6],
    // NGUỒN: Báo Nhân Dân 06/12/2026 (post1007881 ảnh, post1007929 video: tên ca sĩ Ngọc Ánh, guitar Nguyễn Văn Thọ) · Hà Nội mới 06/12/2026.
    // Chưa tìm được kênh chính thức của Tea Band → không gắn link.
  },

  'hoang-thuy-linh': {
    intro:
      'Ca sĩ, diễn viên sinh ngày 11/8/1988. Album “Hoàng” (2019) với “Để Mị nói cho mà nghe” đưa cô tới giải Nghệ sĩ châu Á xuất sắc nhất Việt Nam tại MAMA 2019; album “LINK” với “See tình” thắng 5 hạng mục Làn Sóng Xanh 2022, trong đó có Nữ ca sĩ của năm và Album của năm. Âm nhạc của cô kết hợp chất liệu dân gian với âm nhạc hiện đại, đưa văn hóa Việt đến gần hơn với khán giả trẻ. Tháng 11/2026, hướng tới Ngày Văn hóa Việt Nam, cô ra mắt “Vô Lượng Kiếp” — single thứ hai của album phòng thu thứ năm.',
    facts: [
      { label: 'Giải thưởng', value: 'Nghệ sĩ châu Á xuất sắc nhất Việt Nam (MAMA 2019) · Nữ ca sĩ của năm, Album của năm, Ca khúc của năm (Làn Sóng Xanh 2022)' },
      { label: 'Sản phẩm', value: 'Album “Hoàng” (2019) · Album “LINK” (2022) · Album phòng thu vol. 5 (2026): “Thầy Dùi”, “Vô Lượng Kiếp”' },
    ],
    links: [
      { type: 'facebook', url: 'https://www.facebook.com/hoangthuylinh.singer' },
      { type: 'instagram', url: 'https://www.instagram.com/hoangthuylinhofficial' },
      { type: 'youtube', url: 'https://www.youtube.com/@HoangThuyLinh1108' },
      { type: 'spotify', url: 'https://open.spotify.com/artist/0r63ReVRjxrS4ATbLrdcrL' },
    ],
    songs: [
      { title: 'See tình', url: yt('gJHSDZfJrRY'), note: 'Official Music Video · album “LINK”', live: true },
      { title: 'Để Mị nói cho mà nghe', url: yt('JAhdeizXpaQ'), note: 'Official Music Video · album “Hoàng” · hát mashup tại Tán Đa', live: true },
      { title: 'Bo xì bo', url: yt('LxNzRN8EMcw'), note: 'Official Music Video · hát mashup tại Tán Đa', live: true },
      { title: 'Vô Lượng Kiếp', url: yt('JlmKqFJIp8k'), note: 'Music Gallery Video · 2026' },
    ],
    photos: [
      ndPhoto('artists/hoang-thuy-linh-1.webp', 1280, 829, 'Hoàng Thùy Linh gây ấn tượng với “See tình”, cùng bản mashup “Để Mị nói cho mà nghe” và “Bo xì bo”.', ND_TANDA_5),
      ndPhoto('artists/hoang-thuy-linh-2.webp', 1280, 854, 'Hoàng Thùy Linh — gương mặt nổi bật với hành trình theo đuổi âm nhạc đương đại mang đậm bản sắc dân tộc.', ND_TANDA_5),
      ndPhoto('artists/hoang-thuy-linh-3.webp', 1280, 721, 'Hoàng Thùy Linh cùng khán giả của Tán Đa show.', ND_TANDA_5),
    ],
    press: [
      P.ndSo5Dien,
      P.ndSo5Anh,
      { outlet: 'VnExpress', title: 'Hoàng Thùy Linh hát hit ‘See tình’ ở phố đi bộ Hồ Gươm', date: '2026-11-22', url: 'https://vnexpress.net/hoang-thuy-linh-hat-hit-see-tinh-o-pho-di-bo-ho-guom-5147533.html' },
      P.congLySo5,
      P.ndSo5,
      { outlet: 'Báo Sài Gòn Giải Phóng', title: 'Hoàng Thùy Linh “thắng lớn” 5 hạng mục Làn Sóng Xanh 2022, Mỹ Tâm nhận giải Biểu tượng của năm', date: '2023-01-06', url: 'https://www.sggp.org.vn/hoang-thuy-linh-thang-lon-5-hang-muc-lan-song-xanh-2022-my-tam-nhan-giai-bieu-tuong-cua-nam-post674688.html' },
    ],
    // NGUỒN: mục giới thiệu kênh YouTube chính thức @HoangThuyLinh1108 (ngày sinh, link MXH; mô tả "Vô Lượng Kiếp" — single thứ 2 album vol. 5) · Báo Nhân Dân 17/11/2026 (chất liệu dân gian + hiện đại) ·
    //         SGGP 06/01/2023 (Làn Sóng Xanh 2022) · Việt Nam News (MAMA 2019 Best Asian Artist Vietnam) · Canva kế hoạch Show #5. Link TikTok trên kênh là link rút gọn hỏng → không gắn.
  },

  'mun-go': {
    intro:
      'Ban nhạc rock trẻ của Hà Nội — kênh chính thức tự giới thiệu “tập chơi rock” — thành lập cuối năm 2021, hiện có sáu thành viên chính thức (có thể lên 11–12 người khi thêm nghệ sĩ nhạc cụ dân tộc và đội bè). Trưởng nhóm Nguyễn Nam Giang vốn là kỹ sư cầu đường; những chuyến công tác trên các tuyến quốc lộ miền núi phía Bắc cho anh nhiều câu chuyện của người dân bản địa để viết nhạc. Âm nhạc của Mủn Gỗ khai thác chất liệu văn hóa, âm hưởng dân gian và vẻ đẹp các vùng miền Việt Nam theo cách mới mẻ; trên sân khấu, nhóm đưa sáo, đàn tranh và dàn bè biểu diễn trực tiếp. Những bài được đón nhận có “Mị Châu”, “Ông Hoàng Bảy”, “Ô Quy Hồ” và OST phim “Cách em 1 milimet”.',
    facts: [
      { label: 'Sản phẩm', value: 'Album “Chuyện chàng Mủn Gỗ” (2022) · “Yêu và Đi” (2023) · “Cùng Em” (2026)' },
      { label: 'Sân khấu', value: 'Liveshow “Yêu và Đi” · Lễ hội âm nhạc quốc tế Hò Dô 2024 (TP.HCM) · minishow “Cùng Em” (01/2026)' },
    ],
    members: [
      { name: 'Quách Huy Hải', role: 'Giọng ca chính' },
      { name: 'Nguyễn Nam Giang', role: 'Trưởng nhóm, sáng lập · Bass · Sáng tác chính' },
    ],
    links: [
      { type: 'facebook', url: 'https://www.facebook.com/bannhac.mungo' },
      { type: 'instagram', url: 'https://www.instagram.com/bannhac.mungo' },
      { type: 'youtube', url: 'https://www.youtube.com/@bannhac.mungo21' },
      { type: 'spotify', url: 'https://open.spotify.com/artist/0b1nspkUgNsPxKjQaE3NWk' },
      { type: 'soundcloud', url: 'https://soundcloud.com/g-m-n-286260719' },
    ],
    songs: [
      { title: 'Ông Hoàng Bảy', url: yt('puHT4_eBRyU'), note: 'MV Lyrics · album “Yêu và Đi”', live: true },
      { title: 'Lời nguyền Quan họ', url: yt('qz6ZBI-kDHg'), note: 'MV Lyrics', live: true },
      { title: 'Thênh thênh đại ngàn', url: 'https://www.youtube.com/watch?v=KC7bGDvYsD8&t=568s', note: 'Live · Liveshow “Yêu và Đi”', live: true },
      { title: 'Ô Quy Hồ', url: yt('njVwnUdOCFg'), note: 'MV Lyrics · album “Chuyện chàng Mủn Gỗ”', live: true },
      { title: 'Anh có về cùng em', url: yt('vHv8rnPmGOQ'), note: 'MV Lyrics · album “Yêu và Đi”', live: true },
      { title: 'Hoa trắng Sơn La', url: '', live: true },
      { title: 'Mị Châu', url: yt('qUkVyKWTamE'), note: 'Audio' },
      { title: 'Cách em 1 milimet', url: yt('662hq9mxKlA'), note: 'OST phim “Cách em 1 milimet” · Official MV' },
    ],
    photos: [
      ndPhoto('artists/mun-go-1.webp', 1280, 836, 'Quách Huy Hải — giọng ca chính của ban nhạc Mủn Gỗ.', ND_TANDA_5),
      ndPhoto('artists/magma-mun-go-1.webp', 1280, 795, 'Màn phối hợp giữa The Magma và Mủn Gỗ.', ND_TANDA_5),
    ],
    press: [
      { outlet: 'Báo Dân Việt', title: 'Mủn Gỗ kể câu chuyện văn hóa dưới tán đa hơn 300 tuổi', date: '2026-11-24', url: 'https://danviet.vn/mun-go-ke-cau-chuyen-van-hoa-duoi-tan-da-hon-300-tuoi-d1477462.html' },
      P.xayDungSo5,
      P.ndSo5Dien,
      P.hnmSo5,
      P.ndSo5,
      { outlet: 'Báo Tuổi Trẻ', title: 'Rap giảm nhiệt, rock ấm lên', date: '2024-12-04', url: 'https://tuoitre.vn/rap-giam-nhiet-rock-am-len-20241204093350571.htm' },
    ],
    // NGUỒN: kênh YouTube chính thức @bannhac.mungo21 (mô tả "tập chơi rock", tham gia YouTube 16/12/2021, link MXH, mô tả MV + danh sách bài Full Liveshow "Yêu và Đi") ·
    //         Apple Music (album + năm) · Tuổi Trẻ 04/12/2024 (rocker trẻ, sáo/đàn tranh/dàn bè, Hò Dô, Mị Châu/Ông Hoàng Bảy) · Báo Nhân Dân 17/11/2026 (chất liệu văn hóa, âm hưởng dân gian).
    //         Thành viên + lai lịch Nam Giang: Báo Nhân Dân 21/11/2026, Công Lý 22/11/2026, Xây dựng 22/11/2026 (Nam Giang chơi bass, sáng tác chính, đồng thời là trưởng nhóm The Magma).
    //         Mới có nguồn ghi tên 2/6 thành viên → mục Thành viên chỉ liệt kê 2 người này. Tên bài "Hoa trắng Sơn La" theo Hà Nội mới + VietnamNet; chưa có bản chính thức trên kênh nên không gắn link.
  },

  'lucy-tra-my-nhat-anh': {
    intro:
      'Hai gương mặt nhí mở màn Tán Đa #05 – Ngày Văn hóa Việt Nam, ngay sau màn flashmob. Lucy Trà My (Đỗ Trà My) học tại Học viện Âm nhạc Quốc gia Việt Nam, là MC – ca sĩ nhí, Đại biểu Quốc hội Trẻ em, Cháu ngoan Bác Hồ cấp Trung ương 2025; cô từng mở màn Tán Đa #04 với tiết mục độc tấu đàn bầu, và ở đêm này giao lưu với khán giả hoàn toàn bằng tiếng Anh. Đỗ Nhật Anh là học sinh lớp 8 Trường THCS Tây Hồ, học chuyên ngành violin tại Học viện Âm nhạc Quốc gia Việt Nam, Cháu ngoan Bác Hồ cấp quận giai đoạn 2020–2025 — lần đầu biểu diễn tại Tán Đa.',
    members: [
      { name: 'Lucy Trà My (Đỗ Trà My)', role: 'Ca sĩ · MC nhí' },
      { name: 'Đỗ Nhật Anh', role: 'Ca sĩ nhí · học violin' },
    ],
    links: [{ type: 'youtube', url: 'https://www.youtube.com/@LucyTraMyOffical' }],
    songs: [
      { title: 'Việt Nam những chuyến đi', url: '', live: true },
      { title: 'Tựa như cơn gió', url: '', live: true },
    ],
    photos: [
      ndPhoto('artists/lucy-nhat-anh-1.webp', 1280, 812, 'Lucy Trà My cùng Đỗ Nhật Anh biểu diễn “Việt Nam những chuyến đi”.', ND_TANDA_5),
      ndPhoto('artists/lucy-nhat-anh-2.webp', 1280, 853, 'Lucy Trà My và Đỗ Nhật Anh giao lưu cùng khán giả.', ND_TANDA_5),
    ],
    press: [P.ndSo5Dien, P.ndSo5Video, P.hnmSo5, P.ndSo5],
    // NGUỒN: kế hoạch Show #5 trên Canva (danh hiệu, tiết mục) · Tài chính Toàn diện 25/12/2024 (Lucy Trà My học Học viện Âm nhạc Quốc gia) ·
    //         Báo Nhân Dân 21–22/11/2026 (họ tên Đỗ Nhật Anh, lớp 8 THCS Tây Hồ, học violin; Lucy giao lưu bằng tiếng Anh) · Hà Nội mới 21/11/2026 (2 ca khúc).
    // Nghệ sĩ nhí → chỉ gắn kênh YouTube chính thức của Lucy Trà My; Nhật Anh chưa có kênh chính thức nên không gắn link.
  },

  'lynk-lee': {
    intro:
      'Ca sĩ – nhạc sĩ với nhiều ca khúc tự sáng tác; MV “Buồn thì cứ khóc đi” đã vượt 96 triệu lượt xem trên YouTube. Năm 2023 cô tham gia “Chị đẹp đạp gió rẽ sóng”, năm 2025 thi Miss International Queen Vietnam, và năm 2026 trở lại với single R&B/pop tự sáng tác “Thì quá khứ”.',
    links: [
      { type: 'facebook', url: 'https://www.facebook.com/Singer.LynkLee' },
      { type: 'instagram', url: 'https://www.instagram.com/lynk_lee' },
      { type: 'tiktok', url: 'https://www.tiktok.com/@lynk_lee' },
      { type: 'youtube', url: 'https://www.youtube.com/@lynk_lee' },
      { type: 'spotify', url: 'https://open.spotify.com/artist/7H9jPV9qWyp6V629038aXU' },
    ],
    songs: [
      { title: 'Thì quá khứ', url: yt('DUT6U7rj6d4'), note: 'Official Music Visualizer', live: true },
      { title: 'Buồn thì cứ khóc đi', url: yt('X-GCJwz4PnY'), note: 'Official MV', live: true },
      { title: 'Tát nước đầu đình', url: yt('6vGvIqeGxPc'), note: 'ft. Binz · Audio', live: true },
      { title: 'Cho tôi xin một vé đi tuổi thơ', url: yt('I0y45gN36Vk'), note: 'Official MV' },
    ],
    photos: [
      ndPhoto('artists/lynk-lee-1.webp', 1280, 854, 'Điểm nhấn của Tán Đa 2 là sự xuất hiện của ca sĩ Lynk Lee.'),
      ndPhoto('artists/lynk-lee-2.webp', 1280, 854, 'Lynk Lee duyên dáng tại Tán Đa 2.'),
      ndPhoto('artists/lynk-lee-3.webp', 1280, 854, 'Lynk Lee trình diễn trước sự theo dõi của đông đảo khán giả và người hâm mộ.'),
    ],
    press: [
      { outlet: 'Báo Tiền Phong', title: 'Lynk Lee: ‘Tôi không còn áp lực phải chứng minh bản thân với bất kỳ ai’', date: '2026-09-23', url: 'https://tienphong.vn/lynk-lee-toi-khong-con-ap-luc-phai-chung-minh-ban-than-voi-bat-ky-ai-post1878715.tpo' },
      P.nd2000,
      P.nguoiHaNoi,
      { outlet: 'VTC News', title: 'Lynk Lee phẫu thuật giọng nói thành công, hoàn thành ước mơ được là chính mình', date: '2022-07-28', url: 'https://vtcnews.vn/lynk-lee-phau-thuat-giong-noi-thanh-cong-hoan-thanh-uoc-mo-duoc-la-chinh-minh-ar690681.html' },
    ],
    // NGUỒN: Tiền Phong 23/09/2026 · lượt xem MV trên kênh YouTube @lynk_lee (20/10/2026) · link MXH lấy từ mục giới thiệu kênh YouTube chính thức.
  },

  'pink-frog': {
    intro:
      'Pink Frog (tên thật Vũ Thành Lộc) là gương mặt quen thuộc của nhạc indie Việt, bắt đầu viết nhạc từ năm 2014 và được biết đến qua “Tôi và em”, “Ô cửa”, “Câu chuyện”. Nghệ danh ra đời từ nhóm nhạc thời sinh viên gồm anh và người bạn chơi violin Cóc Béo. Nhạc của anh kể chuyện đời thường giản dị, nhiều bài thấp thoáng âm hưởng dân ca Bắc Bộ.',
    facts: [{ label: 'Sản phẩm', value: 'Album “Chuyển cảnh” · EP “Không nhất quán” · Album “Viết nhạc cho tỉnh” (cùng Hào, Mạnh Ninh)' }],
    links: [
      { type: 'facebook', url: 'https://www.facebook.com/chu.ech.hong' },
      { type: 'youtube', url: 'https://www.youtube.com/@PINKFROGOFFICIAL' },
      { type: 'spotify', url: 'https://open.spotify.com/artist/3Z1ArowingijWbVesn0aON' },
    ],
    songs: [
      { title: 'Xa khỏi nơi bắt đầu', url: yt('4l3LNAViZmc'), note: 'EP “Không nhất quán”', live: true },
      { title: 'Người ơi', url: yt('oE-n6-qCfDE'), note: 'Live · Bật Lửa Show', live: true },
      { title: 'Ngày nào', url: yt('13QcBzNuVaE'), note: 'Official Lyrics Video', live: true },
      { title: 'Mong em', url: yt('DkeAZs239ys'), note: 'Album “Chuyển cảnh”', live: true },
      { title: 'Ô cửa', url: '', live: true },
      { title: 'Tôi và em', url: yt('k8_kR36GeS4'), note: 'Official MV' },
    ],
    photos: [
      ndPhoto('artists/pink-frog-1.webp', 1280, 854, 'Pink Frog trình diễn tại Tán Đa 2.'),
      ndPhoto('artists/pink-frog-2.webp', 1280, 914, 'Pink Frog mang đến chất nhạc nhẹ nhàng, chân thành cùng những câu chuyện rất đời.'),
      ndPhoto('artists/pink-frog-3.webp', 1280, 854, 'Các thành viên của Pink Frog trình diễn tại Tán Đa 2.'),
    ],
    press: [
      P.ndHenNhau,
      P.nguoiHaNoi,
      { outlet: 'Sóng Trẻ', title: 'Với Pink Frog: “Âm nhạc giúp chữa lành vết thương tâm hồn”', date: '2021-11-21', url: 'https://songtre.com.vn/voi-pink-frog-am-nhac-giup-chua-lanh-vet-thuong-tam-hon-p21283.html' },
    ],
    // NGUỒN: Sóng Trẻ 21/11/2021 · Người Hà Nội, Tạp chí Du lịch VN 11/10/2026 · tên album/EP theo kênh YouTube chính thức. "Ô cửa" chưa có bản chính thức trên YouTube nên không gắn link.
  },

  'the-magma': {
    intro:
      'Ban nhạc pop rock trẻ với tinh thần “MAGMA – Nham thạch cảm xúc”, trình diễn các ca khúc do chính nhóm sáng tác. EP đầu tay “Khong Mot...” phát hành năm 2026. Tại Tán Đa #02, MAGMA là nhóm mở màn phần Live Session — lần đầu nhóm hát sáng tác của mình trên một sân khấu lớn vào dịp đặc biệt của Thủ đô. Ngày 21.11 nhóm trở lại Tán Đa #05 và có màn song ca cùng Mủn Gỗ — ban nhạc cũng do trưởng nhóm Nguyễn Nam Giang sáng lập.',
    members: [
      { name: 'Nguyễn Nam Giang', role: 'Trưởng nhóm · Bass · Sáng tác' },
      { name: 'Thanh Hiền (Bí Đỏ)', role: 'Giọng ca chính' },
      { name: 'Đăng Duy', role: 'Trống' },
      { name: 'Trương Xuân Hoàng', role: 'Keyboard' },
      { name: 'Trần Minh Sang', role: 'Guitar điện' },
      { name: 'Nguyễn Đình Hoan', role: 'Guitar điện' },
    ],
    links: [
      { type: 'facebook', url: 'https://www.facebook.com/profile.php?id=61585070923819' },
      { type: 'youtube', url: 'https://www.youtube.com/@the.magmaband' },
      { type: 'spotify', url: 'https://open.spotify.com/artist/2teMQnHEzAMRXYBGedS3N3' },
    ],
    songs: [
      { title: 'Manifest', url: '', live: true },
      { title: 'A Song For You', url: yt('aofN-__y2gI'), note: 'Lyric Video · EP “Khong Mot...”', live: true },
      { title: 'Be Mine', url: '', live: true },
      { title: 'Hơi men đầu môi', url: yt('UX1nYTcGAsk'), note: 'Lyric Video · EP “Khong Mot...”', live: true },
      { title: 'Trái tim tự do', url: 'https://open.spotify.com/track/2IQRrJZzoJL4OyG9CxdErA', note: 'Spotify · từ phim “Đội bóng nữ làng Xuân”', live: true },
      { title: 'Cố chấp', url: yt('QPgkd3Ew7fk'), note: 'Lyric Video · EP “Khong Mot...”', live: true },
      { title: 'Can I Say Love You Today', url: '', live: true },
      { title: 'Chẳng thể níu đôi tay', url: yt('_Rydv778odE'), note: 'Lyric Video' },
    ],
    photos: [
      ndPhoto('artists/the-magma-1.webp', 1280, 854, 'Ban nhạc MAGMA trình diễn mở đầu Tán Đa 2.'),
      ndPhoto('artists/the-magma-2.webp', 1280, 854, 'Main vocal Thanh Hiền (Bí Đỏ) tại chương trình.'),
      ndPhoto('artists/the-magma-3.webp', 1280, 853, 'Các thành viên của MAGMA trình diễn tại Tán Đa 2.'),
      ndPhoto('artists/the-magma-4.webp', 1280, 857, 'The Magma trở lại với Tán Đa show số 5 (21.11).', ND_TANDA_5),
      ndPhoto('artists/the-magma-5.webp', 1280, 788, 'The Magma mang đến nguồn năng lượng trẻ trung, hiện đại tại Tán Đa số 5.', ND_TANDA_5),
      ndPhoto('artists/magma-mun-go-1.webp', 1280, 795, 'Màn phối hợp giữa The Magma và Mủn Gỗ tại Tán Đa số 5.', ND_TANDA_5),
    ],
    press: [P.ndSo5Dien, P.xayDungSo5, P.hnmSo5, P.ndSo5, P.nd2000, P.ndHenNhau, P.tienPhong],
    // NGUỒN: thành viên theo phần mô tả video "Cố Chấp" trên kênh YouTube chính thức The MAGMA · EP/năm theo Spotify · Báo Nhân Dân, Tiền Phong 10–13/10/2026 ·
    //         đêm 21.11: Hà Nội mới (5 bài), Báo Nhân Dân + Xây dựng (song ca cùng Mủn Gỗ). "Can I Say Love You Today" chưa có bản chính thức trên kênh → không gắn link.
  },

  'tuan-cry': {
    intro:
      'Gần một thập kỷ làm nhạc sĩ, nhà sản xuất, Tuấn Cry đứng sau nhiều ca khúc mang hơi thở dân gian như “Bắc Bling”, “Lá ngọc cành vàng”, “Kén cá chọn canh”. Tháng 8/2026 anh chính thức ra mắt với vai trò ca sĩ qua EP “Mối duyên vàng” gồm 5 ca khúc, kể trọn một mối nhân duyên từ rung động đầu đến ngày hỷ sự.',
    links: [
      { type: 'facebook', url: 'https://www.facebook.com/TuanCrydz' },
      { type: 'youtube', url: 'https://www.youtube.com/@tuancry' },
      { type: 'spotify', url: 'https://open.spotify.com/artist/1XeMw22FKMPIjQIkyV3yDN' },
    ],
    songs: [
      { title: 'Chim sa cá lặn', url: yt('JC0dktKMswg'), note: 'Official MV', live: true },
      { title: 'Liễu yếu đào tơ', url: yt('GebXFnPOR6A'), note: 'Visualizer', live: true },
      { title: 'Mối duyên vàng (ft. Võ Thu Hà)', url: yt('yszxOH4e5eA'), note: 'MV Animation', live: true },
    ],
    photos: [
      ndPhoto('artists/tuan-cry-1.webp', 1280, 806, 'Ca sĩ, nhạc sĩ Tuấn Cry với những ca khúc mang âm hưởng dân gian.', ND_TANDA_1, 'Khiếu Minh / Báo Nhân Dân'),
      ndPhoto('artists/tuan-cry-2.webp', 1280, 854, 'Tuấn Cry và Võ Thu Hà giao lưu với khán giả nhỏ tuổi.', ND_TANDA_1, 'Khiếu Minh / Báo Nhân Dân'),
    ],
    press: [
      P.ndSacMau,
      { outlet: 'Tuổi Trẻ Cười', title: '‘Hit-maker’ Tuấn Cry lấn sân làm ca sĩ', date: '2026-08-06', url: 'https://cuoi.tuoitre.vn/hit-maker-tuan-cry-lan-san-lam-ca-si-100260806141715608.htm' },
      { outlet: 'Báo Thanh Niên', title: 'Tác giả ‘Bắc Bling’ làm ca sĩ', date: '2026-08-06', url: 'https://thanhnien.vn/tac-gia-bac-bling-lam-ca-si-185260806090225782.htm' },
      { outlet: 'Thể thao & Văn hóa', title: 'Tuấn Cry ra mắt MV ‘Chim sa cá lặn’ đánh dấu cột mốc mới', date: '2026-08-07', url: 'https://thethaovanhoa.vn/tuan-cry-ra-mat-mv-chim-sa-ca-lan-danh-dau-cot-moc-moi-20260807142742299.htm' },
    ],
    // NGUỒN: Tuổi Trẻ Cười 06/08/2026 · Facebook trang nghệ sĩ (522K theo dõi) liên kết từ kênh YouTube chính thức.
  },

  'mac-mai-suong': {
    intro:
      'Nghệ sĩ indie hoạt động độc lập tại Hà Nội, bắt đầu viết nhạc từ năm 15 tuổi. Giọng hát ấm cùng những sáng tác giàu chất thơ như “Mơ”, “Vườn mây”, “Thu gọi”; cô từng biểu diễn cùng ban nhạc Mạc and the Odd Stones và góp giọng trong bản “Đá tan” cùng Ngọt.',
    links: [
      { type: 'facebook', url: 'https://www.facebook.com/blaaoi' },
      { type: 'instagram', url: 'https://www.instagram.com/blaaoi' },
      { type: 'youtube', url: 'https://www.youtube.com/@MacMaiSuong' },
      { type: 'spotify', url: 'https://open.spotify.com/artist/7fMznGrNJs6H2kZbiqDPgE' },
    ],
    songs: [
      { title: 'Thu gọi', url: yt('Ke-UcR4pfI4'), note: 'Official MV', live: true },
      { title: 'Tự do như cách em là', url: '', live: true },
      { title: 'Lời của cây', url: '', live: true },
      { title: 'Đá tan (Ngọt, Mạc Mai Sương)', url: yt('VbtVgQn_Zkk'), note: 'Audio' },
      { title: 'Luôn luôn', url: yt('aP8b4hgakGM'), note: 'Homemade Lyric Video' },
    ],
    photos: [
      ndPhoto('artists/mac-mai-suong-1.webp', 1280, 854, 'Mạc Mai Sương trên sân khấu Tán Đa số đầu tiên.', ND_TANDA_1, 'Khiếu Minh / Báo Nhân Dân'),
      ndPhoto('artists/mac-mai-suong-2.webp', 1000, 562, 'Tiết mục của ca sĩ Mạc Mai Sương trong chương trình.', ND_TANDA_1, 'Khiếu Minh / Báo Nhân Dân'),
    ],
    press: [
      P.ndSacMau,
      { outlet: 'Eva', title: 'Mạc Mai Sương: Chất nhạc “vừa đủ hiếm” sau 10 năm phiêu du với “miền đất” Indie', date: '2024-07-25', url: 'https://eva.vn/lang-sao/mac-mai-suong-chat-nhac-vua-du-hiem-sau-10-nam-phieu-du-voi-mien-dat-indie-c20a603220.html' },
      { outlet: 'Saigoneer', title: 'Mạc Mai Sương: Không chỉ mộc mạc và dịu dàng', date: '2021-10-28', url: 'https://saigoneer.com/vn/quang-8-octave/17072-m%E1%BA%A1c-mai-s%C6%B0%C6%A1ng-kh%C3%B4ng-ch%E1%BB%89-m%E1%BB%99c-m%E1%BA%A1c-v%C3%A0-d%E1%BB%8Bu-d%C3%A0ng' },
    ],
    // NGUỒN: Eva 25/07/2024, Saigoneer 28/10/2021 · tiết mục tại Tán Đa theo Báo Nhân Dân 19/09/2026 · "Đá tan" ghi Ngọt, Mạc Mai Sương trên Spotify.
  },

  '502-ocean': {
    intro:
      'Ban nhạc pop-rock trẻ, tên đọc là “Fifty to Ocean” — hành trình hướng ra biển lớn, rời khỏi sự chật chội của phố thị để tìm tự do. Âm nhạc của nhóm trẻ trung, giàu cảm xúc, pha chất indie-pop đương đại; album đầu tay “Quanh” phát hành ngày 04/11/2025.',
    members: [
      { name: 'Long Thành', role: 'Giọng ca chính · Sáng tác' },
      { name: 'Nguyễn Việt Hùng', role: 'Sản xuất · Keyboard' },
      { name: 'Tuấn Anh', role: 'Trống' },
    ],
    links: [
      { type: 'facebook', url: 'https://www.facebook.com/502Ocean.music' },
      { type: 'instagram', url: 'https://www.instagram.com/502ocean/' },
      { type: 'tiktok', url: 'https://www.tiktok.com/@502ocean' },
      { type: 'youtube', url: 'https://www.youtube.com/@502Ocean' },
      { type: 'spotify', url: 'https://open.spotify.com/artist/0Kt6VpEHduO4ONq6f8rSTg' },
    ],
    songs: [
      { title: 'Chờ em', url: yt('hh6XZL0G_aE'), note: 'Official MV', live: true },
      { title: 'Vội vàng', url: yt('_hz-CR-Zne0'), note: 'Official Lyric Video', live: true },
      { title: 'Chúng ta giữa đêm', url: yt('isMEEV3zoLU'), note: 'Official Lyric Video' },
      { title: 'Rời xa', url: yt('bD13SacPPhc'), note: 'Official MV' },
    ],
    press: [P.ndSacMau, P.tienPhong],
    // NGUỒN: mục giới thiệu kênh YouTube chính thức 502 Ocean (thành viên) · ngày phát hành album theo video "Quanh (Album Highlight Medley)" và vietnam.vn 13/12/2025.
    // Chưa có ảnh biểu diễn có chú thích rõ của 502 Ocean tại Tán Đa → tab Ảnh tự ẩn, BTC bổ sung sau.
  },

  'thien-kim': {
    intro:
      'Sinh năm 2012 tại Hà Nội, theo học hệ trung cấp ngành Nhạc cụ dân tộc tại Học viện Âm nhạc Việt Nam. Em từng giành Giải Nhất Giọng hát Họa Mi Hà Nội 2023, Giải Nhất Tài năng Thiếu nhi Thủ đô 2024 và biểu diễn tại concert quốc gia “Tổ quốc trong tim”.',
    links: [{ type: 'youtube', url: 'https://www.youtube.com/@%C4%90%E1%BA%B7ngKimThi%C3%AAnKimOfficial' }],
    songs: [{ title: 'Rằm rộ', url: yt('aS_1Kv_lhs8'), note: 'Bản gốc: Hà Myo · Official MV', live: true }],
    press: [
      P.ndSacMau,
      { outlet: 'Báo Nhân Dân', title: 'Giọng ca “Tài năng thiếu nhi thủ đô” ra MV về mẹ', date: '2025-03-09', url: 'https://nhandan.vn/giong-ca-tai-nang-thieu-nhi-thu-do-ra-mv-ve-me-post863951.html' },
    ],
    // NGUỒN: hồ sơ chương trình "SHOW tháng 9.pdf" · Báo Nhân Dân 09/03/2025. Nghệ sĩ nhí → chỉ gắn kênh YouTube chính thức, không gắn Facebook/TikTok cá nhân.
  },

  'vinh-khuat': {
    intro:
      'Nghệ sĩ người Đức gốc Việt (tên thật Khuất Duy Vinh), nổi tiếng với lối trình diễn loop station một mình như cả ban nhạc. Khán giả trong nước biết đến anh từ Gala Sao Mai 2019 với “Quá lâu”; cùng năm anh biểu diễn tại Monsoon Music Festival ở Hoàng thành Thăng Long.',
    links: [
      { type: 'facebook', url: 'https://www.facebook.com/vinhkhuatmusic' },
      { type: 'youtube', url: 'https://www.youtube.com/@vinhkhuatmusic' },
      { type: 'spotify', url: 'https://open.spotify.com/artist/0Hxo49G2Y9jzrRGqQeok1m' },
    ],
    songs: [
      { title: 'Quá lâu', url: yt('i6iSoGeo7_k'), note: 'Live · Gala Sao Mai' },
      { title: 'Em là ai', url: yt('paaQhrCaHC8'), note: 'Vinh Khuất x Sèn Hoàng Mỹ Lam x Benjamin' },
      { title: 'Em không thể đẹp hơn', url: yt('ZI-q1nUiaLk') },
    ],
    photos: [
      ndPhoto('artists/vinh-khuat-1.webp', 1280, 853, 'Ca sĩ Vinh Khuất trình diễn ca khúc “Quá lâu”.', ND_TANDA_3),
      ndPhoto('artists/vinh-khuat-2.webp', 1280, 853, 'Tác phẩm “Như bài tình ca” được Vinh Khuất thể hiện đầy cảm xúc.', ND_TANDA_3),
      ndPhoto('artists/vinh-khuat-3.webp', 1280, 853, 'Đan xen các ca khúc, ca sĩ Vinh Khuất nhiệt tình giao lưu với khán giả.', ND_TANDA_3),
      ndPhoto('artists/vinh-khuat-4.webp', 1280, 853, 'Ca khúc “Việt Nam” khuấy động sân khấu Tán Đa.', ND_TANDA_3),
    ],
    press: [
      P.ndChay,
      P.xayDung,
      { outlet: 'Báo Tuổi Trẻ', title: 'Vinh Khuất: Bị khán giả Việt chê xấu trai nhưng lại khen nhạc hay', date: '2019-11-01', url: 'https://tuoitre.vn/vinh-khuat-bi-khan-gia-viet-che-xau-trai-nhung-lai-khen-nhac-hay-20191031163747141.htm' },
      { outlet: 'VTV', title: 'Chàng trai gốc Việt “gây sốt” trên mạng xã hội khi mang cả “phòng thu” lên sân khấu Gala Sao Mai 2019', date: '2019-04-09', url: 'https://vtv.vn/truyen-hinh/chang-trai-goc-viet-gay-sot-tren-mang-xa-hoi-khi-mang-ca-phong-thu-len-san-khau-gala-sao-mai-2019-20190409154159477.htm' },
      { outlet: 'Báo Công an Nhân dân', title: 'Nghệ sĩ Vinh Khuất: Tôi có thể “chết” sau mỗi lần biểu diễn', date: '2019-11-14', url: 'https://cand.com.vn/Nhan-vat-hot/Nghe-si-Vinh-Khuat-Toi-co-the-chet-sau-moi-lan-bieu-dien-i543321/' },
    ],
    // NGUỒN: Tuổi Trẻ 01/11/2019, VTV 09/04/2019 · link bài hát theo hồ sơ "Chính.pdf" · ảnh tại Tán Đa theo Báo Nhân Dân 24/10/2026.
  },

  sloth: {
    intro:
      'Ban nhạc trẻ đến từ Hà Đông, Hà Nội, tự nhận là “tổ hợp các cháu trai gái trẻ Hà Đông”. Album đầu tay “Khi mà” phát hành cùng Sony Music Entertainment Vietnam; nhóm được biết đến qua “Tan biến”, “Vẫn vậy”, “Phất phơ”.',
    members: [
      { name: 'Nguyễn Vũ Minh Thu', role: 'Giọng ca chính' },
      { name: 'Phùng Mạnh Hùng', role: 'Sáng tác · Guitar' },
      { name: 'Nguyễn Trường Giang', role: 'Sản xuất · Guitar' },
    ],
    links: [
      { type: 'facebook', url: 'https://www.facebook.com/slothebend/' },
      { type: 'instagram', url: 'https://www.instagram.com/slothebend_' },
      { type: 'tiktok', url: 'https://www.tiktok.com/@slothebend_vn' },
      { type: 'youtube', url: 'https://www.youtube.com/@sloth6341' },
      { type: 'spotify', url: 'https://open.spotify.com/artist/0pZYFZp4sO1moiEvytkWGU' },
    ],
    songs: [
      { title: 'Vẫn vậy', url: yt('XnKm_v7iwLk'), note: 'Official MV' },
      { title: 'Khi mà', url: yt('lF2B2jBz5Yg'), note: 'Official MV' },
      { title: 'Tan biến', url: yt('XWzTOC-FIFk'), note: 'Official MV' },
    ],
    photos: [
      ndPhoto('artists/sloth-1.webp', 1280, 852, 'Nhóm nhạc Sloth trình diễn 5 bài hát: “Phất phơ”, “Ngủ quên”, “Về với tôi”, “Thuở mới tấm bé” và “Khi mà”.', ND_TANDA_3),
      ndPhoto('artists/sloth-2.webp', 1280, 862, 'Ca sĩ trẻ Minh Thu chìm đắm trong màn trình diễn.', ND_TANDA_3),
    ],
    press: [P.ndChay],
    // NGUỒN: mô tả kênh + credit album "Khi mà" trên kênh YouTube chính thức Sloth · ảnh + tiết mục tại Tán Đa theo Báo Nhân Dân 24/10/2026.
  },

  nghich: {
    intro:
      'Ban nhạc pop punk / alternative rock đến từ Hà Nội. Nhóm đã ra EP “Nghịch ngợm” và album đầu tay “Zòn Zã” (2024); năm 2025 lưu diễn trong và ngoài nước, từ Starnest Music Festival (Bangkok, Hong Kong), Beyond Borders – Asia Rock (Hà Nội, Sài Gòn) đến chuỗi diễn tại Đài Loan.',
    members: [
      { name: 'Huyền Anh', role: 'Vocal' },
      { name: 'Duy Đức', role: 'Guitar' },
      { name: 'Quang', role: 'Keyboard' },
      { name: 'Đạt', role: 'Bass' },
      { name: 'Hiếu', role: 'Trống' },
    ],
    links: [
      { type: 'facebook', url: 'https://www.facebook.com/bannhacNghich' },
      { type: 'instagram', url: 'https://www.instagram.com/toila.nghich/' },
      { type: 'youtube', url: 'https://www.youtube.com/@nghichofficial' },
      { type: 'spotify', url: 'https://open.spotify.com/artist/5Sxbs19fBAO3LohHU3j9ZB' },
      { type: 'soundcloud', url: 'https://soundcloud.com/nghichofficial' },
    ],
    songs: [
      { title: 'Chớp', url: yt('aH7QbuLSFaI'), note: 'Official MV Lyric' },
      { title: 'Xinh', url: yt('xyqoQiDCAFA'), note: 'Official MV' },
      { title: 'Ánh đèn đại lộ', url: yt('hM-vVlKJjBI'), note: 'EP “Nghịch ngợm”' },
    ],
    photos: [ndPhoto('artists/nghich-1.webp', 1280, 846, 'Huyền Anh, giọng ca chính của ban nhạc Nghịch.', ND_TANDA_3)],
    press: [
      P.ndChay,
      P.xayDung,
      { outlet: 'Báo Tuổi Trẻ', title: 'Các ban nhạc rock gen Z siêu hòa nhập', date: '2024-06-16', url: 'https://tuoitre.vn/cac-ban-nhac-rock-gen-z-sieu-hoa-nhap-20240616103428414.htm' },
    ],
    // NGUỒN: mục giới thiệu kênh YouTube chính thức Nghịch (thành viên, EP/album, lưu diễn 2025) · Tuổi Trẻ 16/06/2024.
  },
}

/* The Magma diễn cả đêm 10.10 lẫn 21.11 → thẻ đêm 21.11 (id 'the-magma-5') dùng chung hồ sơ */
PROFILES['the-magma-5'] = PROFILES['the-magma']
