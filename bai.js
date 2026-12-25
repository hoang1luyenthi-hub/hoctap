/* DANH SÁCH BÀI. Thêm bài mới thì chỉ sửa file này.
   Mỗi mục: lop, mon ("Toán" hoặc "Lý"), ten, mota, bai.
   Mỗi bài: ten, phu (dòng nhỏ), link, de (ID file đề trên Drive, không có thì bỏ),
            key (KEY trong trang làm bài), cau (số câu từng phần).
   Hạn nộp KHÔNG ghi ở đây mà ghi theo key trong cauhinh.js của toan12. */
const T12 = "../toan12/";
window.MUC = [
  {
    lop: 12, mon: "Toán", ten: "Đề sở học kì 1",
    mota: "Đề của các Sở, năm học 2026–2027. Làm câu nào máy chấm câu đó, có lời giải và mô hình ngay. Làm hết các câu thì tải được bài giải PDF. Đề có hạn thì nhớ bấm Nộp điểm, nộp sau hạn vẫn được và ghi là trễ.",
    bai: [
      { ten: "Tuyên Quang", phu: "Mã đề 1205", link: T12 + "tuyen-quang-1205/", de: "1FK_a8eUd3x0ooGidBY5dyBnkcFzvnBWY", key: "tq1205-v1", cau: [12, 2, 4, 3] },
      { ten: "Tây Ninh", phu: "Mã đề 204, thi 24/12/2026", link: T12 + "tay-ninh-204/", de: "1paaPXuJq1GYzkmx-1tBXajRjgcSLUjbK", key: "tn204-v1", cau: [12, 2, 4, 3] },
      { ten: "Hà Tĩnh", phu: "Thi 23/12/2026", link: T12 + "ha-tinh/", de: "1IOlhRT4JYp2cTyd15_P0GJXqpZ8LGxlm", key: "ht2026-v1", cau: [12, 2, 4, 3] },
      { ten: "TP. Hồ Chí Minh", phu: "Mã đề 2601, thi 22/12/2026", link: T12 + "tp-hcm-2601/", de: "1DSnJTJcpDN6RJ1ZbFzx--XsI-BVAWMY_", key: "hcm2601-v1", cau: [12, 4, 6] },
      { ten: "Hà Nội", phu: "Mã đề 1205, thi 18/12/2026", link: T12 + "ha-noi-1205/", de: "1JJsrjbx3Ly9EyMWV3oUKHz4iuPLsTJRh", key: "hn1205-v1", cau: [12, 4, 6] },
      { ten: "Quảng Ninh", phu: "Mã đề 0101, thi 17/12/2026", link: T12 + "quang-ninh-0101/", de: "1pjJAJK1fcee2VJt-kMhaKXwvhOmC5-Z6", key: "qn0101-v1", cau: [12, 4, 6] },
      { ten: "Đồng Nai", phu: "Mã đề 1202", link: T12 + "dong-nai-1202/", de: "13wQ2Nj6KXijMHxlfYP-obl2VRNm3_CBG", key: "dn1202-v1", cau: [12, 4, 4, 2] },
      { ten: "Lạng Sơn", phu: "Mã đề 255", link: T12 + "lang-son-255/", de: "1TUpAWVwBI-moLvqUdzQiqUkR6SzlMW-q", key: "ls255-v1", cau: [12, 4, 6] },
      { ten: "Khánh Hòa", phu: "Mã đề 1201", link: T12 + "khanh-hoa-1201/", de: "1Bhfri7Uk2YzUZrfHOJvv5Bnog8eo2rdB", key: "kh1201-v1", cau: [12, 4, 6] },
      { ten: "Phú Thọ", phu: "Mã đề 1203", link: T12 + "phu-tho-1203/", de: "1ZGaeaM0XCExsxOCdFl1AkW2dE2rXoRol", key: "pt1203-v1", cau: [20, 2, 2] }
    ]
  }
];
