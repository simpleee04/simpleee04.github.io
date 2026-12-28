/* ============================================================
   NL LEATHER – DANH SÁCH SẢN PHẨM
   Muốn hiện giá: sửa price: null  ->  price: 259000
   Muốn hiện giá gạch ngang: thêm oldPrice: 350000
   Ảnh nằm trong assets/img/ (chỉ ghi tên file, bỏ .jpg)
   ============================================================ */

window.SHOP = {
  name: 'NL LEATHER',
  phone: '0348869543',
  phoneText: '0348 869 543',
  zalo: 'https://zalo.me/0348869543',
  tiktok: 'https://vt.tiktok.com/ZSt22C7Lt/?page=TikTokShop'
};

window.CATEGORIES = {
  'vi-nam':    { name: 'Ví nam',       sub: 'Ví da bò thật cho quý ông',            cats: ['vi-ngang', 'vi-dung', 'tai-loc'] },
  'vi-ngang':  { name: 'Ví ngang',     sub: 'Gọn gàng, đúng chuẩn ví tiêu chuẩn',   cats: ['vi-ngang'], img: 'f13' },
  'vi-dung':   { name: 'Ví đứng',      sub: 'Nhiều ngăn thẻ, cầm vừa tay',          cats: ['vi-dung'],  img: 'f08' },
  'tai-loc':   { name: 'Ví Tài Lộc',   sub: 'Phật Di Lặc dập nổi – món quà ý nghĩa', cats: ['tai-loc'], img: 'f19' },
  'that-lung': { name: 'Thắt lưng da', sub: 'Da bò thật, khóa hợp kim bền đẹp',     cats: ['that-lung'], img: 'c149' }
};

const DEN = '#161616';
const NAU = '#5a3426';

const BH_VI = [
  'Bảo hành 24 tháng về da do lỗi sản xuất: da bong tróc, nổ tự nhiên, tuột đường chỉ, hỏng khóa.',
  'Không bảo hành: rách, trầy xước, hao mòn, cháy hoặc hư hỏng do người dùng và môi trường.',
  'Thời hạn bảo hành tính từ ngày mua hàng trên hệ thống của shop.'
];

window.PRODUCTS = [
  {
    id: 'vi-ngang-nappa-k101', cat: 'vi-ngang', featured: true,
    name: 'Ví nam ngang da bò Nappa cao cấp K101', price: null, badge: 'Da Nappa',
    colors: [
      { name: 'Đen', hex: DEN, img: 'f13', hover: 'f11' },
      { name: 'Nâu', hex: NAU, img: 'f14', hover: 'f15' }
    ],
    images: ['f13', 'f14', 'f12', 'f11', 'f15'],
    specs: [
      ['Chất liệu', 'Da bò Nappa (da bò non): mềm, dẻo, dai, đàn hồi'],
      ['Lót ví', 'Da heo, không dùng lót vải'],
      ['Kích thước', '12,5 × 9,5 cm'],
      ['Ngăn chính', '3 ngăn, có 1 ngăn khóa kéo'],
      ['Ngăn phụ', '6 khe thẻ, 4 ngăn giấy tờ (đựng được giấy tờ xe cũ)'],
      ['Đóng gói', 'Đầy đủ hộp']
    ],
    desc: ['Ví ngang thiết kế theo kích thước tiêu chuẩn, da Nappa mềm tay, lót da heo sang trọng và bền hơn lót vải. Cam kết da thật, phát hiện giả da đền tiền gấp 10 lần.'],
    warranty: BH_VI
  },
  {
    id: 'vi-dung-da-bo', cat: 'vi-dung', featured: true,
    name: 'Ví nam đứng da bò cao cấp nhiều ngăn', price: null, badge: 'Da bò 100%',
    colors: [
      { name: 'Đen', hex: DEN, img: 'f05', hover: 'f06' },
      { name: 'Nâu vàng', hex: NAU, img: 'f09', hover: 'f07' }
    ],
    images: ['f08', 'f05', 'f06', 'f09', 'f10', 'f07'],
    specs: [
      ['Chất liệu', '100% da bò cao cấp, càng dùng càng mềm và bóng'],
      ['Kiểu dáng', 'Ví đứng'],
      ['Kích thước', '9,5 × 12 cm (khi gập)'],
      ['Ngăn ví', '1 ngăn khóa kéo, 2 ngăn tiền lớn, nhiều ngăn thẻ và giấy tờ'],
      ['Bộ sản phẩm', '1 ví da + 1 hộp']
    ],
    desc: [
      'Ví đứng gọn gàng, nhiều ngăn đựng thẻ và giấy tờ. Đổi trả miễn phí trong 7 ngày nếu lỗi do nhà sản xuất.',
      'Bảo quản: không nhồi ví quá đầy, tránh ẩm ướt, nếu bị ướt hãy để khô tự nhiên nơi thoáng gió; thỉnh thoảng dùng xi hoặc dưỡng da đúng màu.'
    ],
    warranty: ['Bảo hành sản phẩm 2 năm.', 'Đổi, trả miễn phí trong 7 ngày nếu do lỗi nhà sản xuất.', 'Cam kết 100% da bò thật, giả da 1 đền 10.']
  },
  {
    id: 'vi-tai-loc-ngang', cat: 'tai-loc', featured: true,
    name: 'Ví da bò Nappa Phật Di Lặc Tài Lộc – kiểu ngang', price: null, badge: 'Tài Lộc',
    colors: [
      { name: 'Đen', hex: DEN, img: 'f20', hover: 'f18' },
      { name: 'Nâu', hex: NAU, img: 'f19', hover: 'f17' }
    ],
    images: ['f20', 'f19', 'f18', 'f17'],
    specs: [
      ['Chất liệu', 'Da bò Nappa mềm mại, vân da tự nhiên'],
      ['Lót ví', 'Da heo, không dùng lót vải'],
      ['Họa tiết', 'Phật Di Lặc và chữ Tài Lộc dập nổi'],
      ['Kích thước', '12,5 × 9,5 cm'],
      ['Ngăn ví', '3 ngăn tiền (1 khóa kéo), 6 khe thẻ, 4 ngăn giấy tờ']
    ],
    desc: ['Sang trọng – lịch lãm – ý nghĩa tài lộc. Họa tiết Phật Di Lặc tượng trưng cho sự an vui, sung túc. Món quà phù hợp tặng bố, chồng, bạn trai, bạn bè hoặc đối tác dịp sinh nhật, lễ Tết.'],
    warranty: BH_VI
  },
  {
    id: 'vi-tai-loc-dung', cat: 'tai-loc', featured: true,
    name: 'Ví da bò Nappa Phật Di Lặc Tài Lộc – kiểu đứng', price: null, badge: 'Tài Lộc',
    colors: [
      { name: 'Đen', hex: DEN, img: 'f22' },
      { name: 'Nâu', hex: NAU }
    ],
    images: ['f22'],
    specs: [
      ['Chất liệu', 'Da bò Nappa mềm mại, vân da tự nhiên'],
      ['Lót ví', 'Da heo, không dùng lót vải'],
      ['Họa tiết', 'Phật Di Lặc và chữ Tài Lộc dập nổi'],
      ['Kích thước', '9,5 × 12,5 cm'],
      ['Ngăn ví', '3 ngăn tiền (1 khóa kéo), 6 khe thẻ, 4 ngăn giấy tờ']
    ],
    desc: ['Phiên bản ví đứng của dòng Tài Lộc, nhỏ gọn, dễ bỏ túi quần. Có đầy đủ hộp, thích hợp làm quà tặng.'],
    warranty: BH_VI
  },
  {
    id: 'that-lung-khoa-kim', cat: 'that-lung', featured: true,
    name: 'Thắt lưng nam da bò thật nguyên tấm – khóa kim', price: null, badge: 'Nguyên tấm',
    colors: [
      { name: 'Đen', hex: DEN, img: 'f04', hover: 'f02' },
      { name: 'Nâu', hex: NAU, img: 'f03', hover: 'c155' }
    ],
    images: ['f04', 'f03', 'f02', 'f00', 'c047', 'c042', 'c153', 'c021', 'c018', 'c035', 'c036', 'c050', 'c118', 'c154', 'c155', 'c149', 'c129', 'f01'],
    specs: [
      ['Chất liệu', 'Da bò thật nguyên tấm, 1 lớp dày dặn'],
      ['Kích thước', 'Dài 120 cm × rộng 3,5 cm, cắt chỉnh được'],
      ['Khóa', 'Hợp kim cao cấp'],
      ['Khối lượng', '400 g'],
      ['Màu sắc', 'Đen, Nâu']
    ],
    desc: ['Da nguyên tấm, không ghép nhiều lớp, càng dùng càng bóng mượt. Thiết kế cổ điển, dễ phối quần jeans, kaki, âu phục. Vết tự nhiên trên da thật không phải lỗi sản xuất.'],
    warranty: ['Bảo hành 12 tháng về lỗi sản xuất (khóa bong tróc, nứt nẻ da...).', 'Không bao gồm hao mòn do sử dụng thông thường.']
  },
  {
    id: 'that-lung-khoa-tu-dong', cat: 'that-lung', featured: true,
    name: 'Thắt lưng da nam khóa tự động', price: null, badge: 'Khóa tự động',
    colors: [
      { name: 'Đen', hex: DEN, img: 'c145', hover: 'c147' },
      { name: 'Nâu', hex: NAU, img: 'c146', hover: 'c148' }
    ],
    images: ['c145', 'c146', 'c147', 'c148', 'c142', 'c144', 'c141'],
    specs: [['Kiểu khóa', 'Khóa tự động, mặt khóa đen viền kim loại'], ['Màu sắc', 'Đen, Nâu']],
    desc: ['Đóng mở nhanh, không cần đục lỗ, hợp đi làm và dự tiệc. Nhắn Zalo để shop tư vấn chất liệu, kích thước và bảo hành.'],
    warranty: []
  },
  {
    id: 'vi-card-mini', cat: 'vi-dung', featured: true,
    name: 'Ví đứng mini đựng thẻ da bò thật', price: null, badge: 'Mini',
    colors: [
      { name: 'Đen', hex: DEN, img: 'c186', hover: 'c182' },
      { name: 'Nâu', hex: NAU, img: 'c187', hover: 'c183' }
    ],
    images: ['c186', 'c187', 'c184', 'c182', 'c183', 'c188', 'c190'],
    specs: [
      ['Chất liệu', 'Da bò thật'],
      ['Kích thước', '8,5 × 11 cm'],
      ['Sức chứa', '6 – 8 thẻ, 12 – 15 tờ tiền, để được CMND cũ']
    ],
    desc: ['Mỏng nhẹ, bỏ vừa túi trước, đủ cho thẻ và tiền dùng hằng ngày.'],
    warranty: ['Bảo hành 24 tháng.']
  },
  {
    id: 'vi-ngang-tron', cat: 'vi-ngang', featured: true,
    name: 'Ví ngang trơn cổ điển', price: null, badge: 'Kèm hộp',
    colors: [
      { name: 'Đen', hex: DEN, img: 'c175', hover: 'c194' },
      { name: 'Nâu', hex: NAU, img: 'c176', hover: 'c181' }
    ],
    images: ['c175', 'c176', 'c194', 'c132', 'c181', 'c180', 'c133', 'c195'],
    specs: [['Kiểu dáng', 'Ví ngang trơn'], ['Màu sắc', 'Đen, Nâu'], ['Đi kèm', 'Hộp và thẻ bảo hành']],
    desc: ['Kiểu dáng tối giản, lịch sự. Nhắn Zalo để shop tư vấn chi tiết chất liệu và kích thước.'],
    warranty: []
  },
  {
    id: 'vi-ngang-goc-boc', cat: 'vi-ngang',
    name: 'Ví ngang viền góc bọc da', price: null,
    colors: [
      { name: 'Đen', hex: DEN, img: 'c171', hover: 'c165' },
      { name: 'Nâu', hex: NAU, img: 'c166', hover: 'c170' }
    ],
    images: ['c171', 'c165', 'c166', 'c170', 'c173'],
    specs: [['Kích thước', '12 × 9,5 × 1,5 cm'], ['Màu sắc', 'Đen, Nâu']],
    desc: ['Hai góc bọc da tạo điểm nhấn, chắc form. Nhắn Zalo để shop tư vấn chi tiết.'],
    warranty: []
  },
  {
    id: 'vi-dung-mong', cat: 'vi-dung',
    name: 'Ví đứng mỏng nhỏ gọn', price: null,
    colors: [
      { name: 'Đen', hex: DEN, img: 'c082', hover: 'c197' },
      { name: 'Nâu', hex: NAU }
    ],
    images: ['c082', 'c085', 'c086', 'c197'],
    specs: [['Kích thước', '8,5 × 11 cm'], ['Ngăn ví', '1 ngăn đựng tiền + 1 ngăn khóa'], ['Lưu ý', 'Không để vừa giấy tờ cỡ cũ']],
    desc: ['Dành cho người thích ví mỏng, nhẹ. Nhắn Zalo để shop tư vấn chi tiết.'],
    warranty: []
  },
  {
    id: 'vi-dung-da-sap', cat: 'vi-dung',
    name: 'Ví đứng da bò phong cách vintage', price: null,
    colors: [
      { name: 'Nâu', hex: NAU, img: 'c087', hover: 'c090' },
      { name: 'Đen', hex: DEN }
    ],
    images: ['c087', 'c090'],
    specs: [['Chất liệu', 'Da bò thật 100%'], ['Kích thước', '9,5 × 11,5 cm'], ['Màu sắc', 'Đen, Nâu']],
    desc: ['Đường chỉ nổi, màu da đậm chất cổ điển. Nhắn Zalo để shop tư vấn chi tiết.'],
    warranty: []
  }
];
