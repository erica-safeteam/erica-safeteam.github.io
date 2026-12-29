// 사이트 내용은 이 파일만 고치면 바뀝니다. 따옴표(" ")와 쉼표(,)는 지우지 마세요.

// 0) 첫 화면 사진: 자동으로 넘어갑니다. images 폴더에 사진을 넣고 한 줄 추가하면 됩니다.
//    간단히 { src: "images/사진.jpg", caption: "장소 이름" } 만 적어도 됩니다.
//    position은 사진에서 보여줄 위치(가로 세로), credit·license·source는 출처입니다.
//    출처는 페이지 맨 아래에 작게 나옵니다. 이용 조건이므로 credit, license, source는 지우지 마세요.
const PHOTO_SECONDS = 7; // 사진 한 장을 보여주는 시간(초)
const PHOTOS = [
  { src: "images/gate.jpg", caption: "정문", position: "30% 100%", credit: "Roci xu", license: "CC BY-SA 4.0", source: "https://commons.wikimedia.org/wiki/File:Erica_campus_main_gate.jpg" },
  { src: "images/cherry.jpg", caption: "벚꽃길", position: "50% 50%", credit: "VN.NguyenDucDuy", license: "CC BY-SA 4.0", source: "https://commons.wikimedia.org/wiki/File:Cherry_blossoms_at_Hanyang_University_ERICA_Campus,_South_Korea.jpg" },
  { src: "images/lake.jpg", caption: "호수공원", position: "70% 50%", credit: "Gayeong2133", license: "CC0", source: "https://commons.wikimedia.org/wiki/File:Lake_Park_at_Hanyang_University_ERICA_Campus.jpg" },
  { src: "images/ginkgo.jpg", caption: "은행나무길", position: "50% 40%", credit: "CHENG SHIYI", license: "CC0", source: "https://commons.wikimedia.org/wiki/File:Hanyang_University_ERICA.jpg" },
  { src: "images/avenue.jpg", caption: "가을 가로수길", position: "50% 50%", credit: "Capoco1234", license: "CC BY-SA 4.0", source: "https://commons.wikimedia.org/wiki/File:Hanyang_university_erica_cross_road.jpg" },
];

// 1) 긴급 연락처: number가 비어 있으면 화면에 "추가 예정"으로 나옵니다.
const CONTACTS = [
  { name: "화재·구조·구급", number: "119" },
  { name: "범죄 신고", number: "112" },
  { name: "교내 비상연락처", number: "" },
  { name: "캠퍼스안전팀", number: "" },
];

// 2) 카드: 앞에서부터 4개가 첫 화면의 흰 타일에 나옵니다.
//    새 카드는 { } 한 덩어리를 복사해서 붙여 넣고 고치면 됩니다.
//    fields에 쓸 수 있는 분야: "소방", "연구실", "산업안전", "산업보건", "위험물", "방사선", "공통"
//    ("공통" 카드는 어느 분야를 눌러도 함께 나옵니다)
//    audience: "누구나", "연구실 사용자", "담당자용" 등
//    status: "운영중" 또는 "준비중" ("준비중"이면 눌리지 않습니다)
const CARDS = [
  {
    title: "위험물 저장소 관리",
    desc: "위험물 반출입을 신청하고 신청 현황과 보관 현황을 확인합니다.",
    fields: ["위험물", "연구실"],
    tags: ["반출입", "재고", "신청", "실험실"],
    audience: "연구실 사용자",
    status: "운영중",
    url: "https://calm-starburst-d42f0d.netlify.app/",
  },
  {
    title: "ERICA 캠퍼스맵",
    desc: "건물 위치와 내부 구조도, AED 같은 안전정보를 지도에서 찾습니다.",
    fields: ["공통"],
    tags: ["지도", "건물", "AED", "비상전화", "구조도"],
    audience: "누구나",
    status: "운영중",
    url: "https://erakeun.github.io/erica-campus-map/",
  },
  {
    title: "소방 물품 반출 신청",
    desc: "소화기 등 물품 반출을 신청하고 신청 내역을 조회합니다.",
    fields: ["소방"],
    tags: ["소화기", "반출", "배부", "신청"],
    audience: "누구나",
    status: "운영중",
    url: "https://fireproject-e54d6.web.app/",
  },
];

// 3) 공지: 예) { date: "2027-01-04", title: "제목", url: "" }
const NOTICES = [];

// 4) 담당자 안내: name과 phone을 채우면 됩니다. 비워 두면 "등록 예정"으로 나옵니다.
const STAFF = [
  { field: "소방", name: "", phone: "" },
  { field: "연구실", name: "", phone: "" },
  { field: "산업안전", name: "", phone: "" },
  { field: "산업보건", name: "", phone: "" },
  { field: "위험물", name: "", phone: "" },
  { field: "방사선", name: "", phone: "" },
];
