const ceremonies = {
  'thanh-hon': {
    id: 'thanh-hon',
    label: 'Lễ Thành Hôn',
    date: 'Thứ Ba · 21 tháng 07 năm 2026',
    dateShort: '21 · 07 · 2026',
    dateISO: '2026-07-21T10:00:00',
    time: '10:00 Sáng',
    timeNote: 'Đón khách từ 09:30',
    venue: 'Tư gia Nam',
    address: 'Quý Phước, Thăng Bình, Đà Nẵng',
    mapLink: 'https://maps.app.goo.gl/6uK274g643bXgLQ86',
    lunar: '08 tháng 06 năm Bính Ngọ',
    schedule: [
      { time: '09:00', event: 'Lễ thành hôn', note: 'Nghi lễ kết hôn chính thức' },
      { time: '10:00', event: 'Đón tiếp quý khách', note: 'Tiệc trà, chụp ảnh lưu niệm' },
      { time: '10:30', event: 'Tiệc mừng', note: 'Dùng bữa cùng gia đình và bạn bè' },
    ],
  },
  'vu-quy': {
    id: 'vu-quy',
    label: 'Lễ Vu Quy',
    brideFirst: true,
    date: 'Thứ Tư · 08 tháng 07 năm 2026',
    dateShort: '08 · 07 · 2026',
    dateISO: '2026-07-08T11:30:00',
    time: '11:30 Sáng',
    timeNote: 'Đón khách từ 11:00',
    venue: 'Nhà hàng tiệc cưới Ngọc Kim',             
    address: 'Thôn 3 - Xã Bảo Lâm 2 - Tỉnh Lâm Đồng',  
    mapLink: 'https://maps.app.goo.gl/zTfGUPKxaTABHtpt6', 
    lunar: '24 tháng 05 năm Bính Ngọ',
    schedule: [
      { time: '10:00', event: 'Lễ vu quy', note: 'Nghi lễ vu quy' },
      { time: '11:00', event: 'Đón tiếp quý khách', note: 'Tiệc trà, chụp ảnh lưu niệm' },
      { time: '11:30', event: 'Tiệc mừng', note: 'Dùng bữa cùng gia đình và bạn bè' },
    ],
  },
};

export default ceremonies;
