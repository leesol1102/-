/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Campaign, TarotCard, ReviewPost, CpaCampaign } from "./types";

export const initialCampaigns: Campaign[] = [
  {
    id: "camp-1",
    title: "청주 성안길 골목 감성 카페 '멜로우 블러썸' 디저트&음료 2인 시식단",
    companyName: "멜로우 블러썸",
    category: "카페",
    region: "청주 상당구",
    benefit: "음료 2잔 + 수제 스콘 1개 + 조각 케이크 1개 무료 제공",
    thumbnail: "https://images.unsplash.com/photo-1541167760496-1628856ab772?q=80&w=600&auto=format&fit=crop",
    recruitsCount: 10,
    appliedCount: 22,
    startDate: "2026.06.05",
    endDate: "2026.06.25",
    reviewDeadline: "방문 후 7일 이내",
    visitPeriod: "2026.06.26 ~ 2026.07.10",
    blogCondition: "네이버 블로그 일 방문자수 100명 이상 우대",
    reviewMission: [
      "네이버 블로그 사진 15장 이상 첨부 및 메인 키워드 3회 이상 언급",
      "성안길 카페, 청주 감성카페, 성안길 디저트 카페 하이라이팅 필수",
      "네이버 지도 정보 등록 및 매장의 감성 감각적 동영상 (15초 이상) 첨부"
    ],
    status: "모집중",
    description: "청주 성안길 조용한 주택가 골목길에 자리잡은 빈티지 유럽풍 베이커리 카페입니다. 정성스레 구운 영국식 스콘과 시그니처 크림라떼의 조화를 리뷰해 주실 블로거님들을 초청합니다."
  },
  {
    id: "camp-2",
    title: "청주 복대동 지웰시티 화로구이 '육즙의미학' 명품 짚불 삼겹살 체험단",
    companyName: "육즙의미학 지웰시티점",
    category: "맛집",
    region: "청주 흥덕구",
    benefit: "짚불 숙성 삼겹살 3인분 + 김치찌개 + 냉면 식사권 (6만원 상당)",
    thumbnail: "https://images.unsplash.com/photo-1432139548538-414e858db415?q=80&w=600&auto=format&fit=crop",
    recruitsCount: 8,
    appliedCount: 37,
    startDate: "2026.06.01",
    endDate: "2026.06.22",
    reviewDeadline: "방문 후 5일 이내",
    visitPeriod: "2026.06.23 ~ 2026.07.05",
    blogCondition: "네이버 맛집 전문 블로거 또는 인플루언서 탭 노출 가능자",
    reviewMission: [
      "직접 고기를 구워주는 육즙 가득한 그릴링 연출 가득 담아내기",
      "청주 지웰시티 맛집, 복대동 삼겹살, 청주 고기집 키워드 제목 노출",
      "제공되는 수제 보리쌈장과 갈치속젓의 특제 가성비를 강조하는 리뷰"
    ],
    status: "마감임박",
    description: "엄격히 선별된 국내산 암퇘지를 특허받은 볏짚 가마에서 초벌하여 내어갑니다. 고소한 불향과 촉촉한 육즙의 미학을 진정성 있게 리뷰해 주세요!"
  },
  {
    id: "camp-3",
    title: "가경동 프라이빗 모던 에스테틱 '스킨밸런스' 가을 물광 필링 관리",
    companyName: "스킨밸런스 테라피",
    category: "뷰티",
    region: "청주 흥덕구",
    benefit: "프리미엄 세라믹 아쿠아 필링 1회 투여 코스 체험 (12만원 상당)",
    thumbnail: "https://images.unsplash.com/photo-1519699047748-de8e457a634e?q=80&w=600&auto=format&fit=crop",
    recruitsCount: 5,
    appliedCount: 14,
    startDate: "2026.06.08",
    endDate: "2026.06.28",
    reviewDeadline: "마사지 후 3일 이내",
    visitPeriod: "2026.06.29 ~ 2026.07.15",
    blogCondition: "체형/뷰티케어 상세리뷰어 / 꼼꼼한 전후 사진 비교 필수",
    reviewMission: [
      "인테리어의 고급스러운 1:1 상담실 전경 포함하기",
      "시술 전후의 각질 관리 상태 촉촉한 수분감 초근접샷 필수",
      "청주 피부관리실, 청주 가경동 에스테틱, 가경동 피부관리 키워드 포함"
    ],
    status: "모집중",
    description: "100% 예약제로 진행되는 가경동 프라이빗 에스테틱입니다. 각 유저별 꼼꼼한 퍼스널 리포트를 기반으로 완벽한 세안 및 촉촉한 피지 필링 솔루션을 제공해드립니다."
  },
  {
    id: "camp-4",
    title: "오창 호수공원 전망 프라이빗 '루프 아티스트 호텔' 로열 스위트룸 숙박권",
    companyName: "루프 아티스트 호텔",
    category: "숙박",
    region: "청주 청원구",
    benefit: "주중 로열 스위트룸 1박 숙박권 (조식 2인 포함, 25만원 상당)",
    thumbnail: "https://images.unsplash.com/photo-1566073771259-6a8506099945?q=80&w=600&auto=format&fit=crop",
    recruitsCount: 3,
    appliedCount: 45,
    startDate: "2026.06.02",
    endDate: "2026.06.20",
    reviewDeadline: "퇴실 후 5일 이내",
    visitPeriod: "2026.06.21 ~ 2026.07.15",
    blogCondition: "고퀄리티 인테리어/숙박 파워블로거 방문자 500명 이상 필수",
    reviewMission: [
      "탁 트인 오창 호수공원 정경 및 테라스 뷰 감성 하이라이트",
      "킹 사이즈 이태리 가죽 침구의 포근함 및 스파 욕조 사진 5장 이상",
      "오창 호캉스, 청주 숙소 추천, 오창 호텔 키워드를 태그 및 장소 지정"
    ],
    status: "모집중",
    description: "오창 도심 한복판에서 완벽한 힐링을 보장하는 고품격 부티크 호텔입니다. 최고 스펙 패밀리 스위트 룸 무료 배정과 프리미엄 조식 뷔페 혜택을 받아보세요."
  },
  {
    id: "camp-5",
    title: "[전국 무료 택배] 제주 무농약 유기농 레몬 수제 원액 청 1box",
    companyName: "제주푸드빌",
    category: "제품",
    region: "전국 배송",
    benefit: "프리미엄 레몬청 원액 2병입 선물 세트 택배 지원 (3만5천원 상당)",
    thumbnail: "https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?q=80&w=600&auto=format&fit=crop",
    recruitsCount: 20,
    appliedCount: 78,
    startDate: "2026.06.04",
    endDate: "2026.06.22",
    reviewDeadline: "제품 수령 후 10일 이내",
    visitPeriod: "2026.06.24 ~ 2026.06.30",
    blogCondition: "홈카페 요리 레시피 블로거 우대 / 미니 삼각대 촬영 우대",
    reviewMission: [
      "패키지 언박싱부터 얼음물/토닉워터에 레몬 에이드 타 마시는 풀과정 기획",
      "탄산수와 칵테일 믹싱을 위한 레시피 사진 8장 이상 구체화",
      "수제레몬청, 홈카페 에이드, 비타민음료 추천 키워드"
    ],
    status: "모집중",
    description: "제주 청명한 서귀포 농장에서 손수 수확한 레몬을 저온 유기 숙성 전처리하여 쓴맛을 배제한 프리미엄 수제 원액 베이스입니다."
  },
  {
    id: "camp-6",
    title: "청주 현대미술 기획전 '컬러오브라이프' 2인 VIP권 및 전시회 체험단",
    companyName: "성안아트홀",
    category: "문화/전시",
    region: "청주 상당구",
    benefit: "인당 1만8천원 상당 초대권 2매 + 미니 브로슈어 패키지",
    thumbnail: "https://images.unsplash.com/photo-1543857778-c4a1a3e0b2eb?q=80&w=600&auto=format&fit=crop",
    recruitsCount: 15,
    appliedCount: 29,
    startDate: "2026.06.09",
    endDate: "2026.06.30",
    reviewDeadline: "관람 후 4일 이내",
    visitPeriod: "2026.07.01 ~ 2026.07.25",
    blogCondition: "서포터즈 마인드로 상세한 전시 해석 중심의 아티스틱 블로거",
    reviewMission: [
      "티켓 수령 모습과 대형 실내 미디어 월 전경 촬영",
      "작품의 의미를 자신의 라이프 스타일에 적용한 깊이 있는 감상문 기술",
      "청주 전시회, 청주 실내 데이트, 청주 문화행사 키워드 활용"
    ],
    status: "모집중",
    description: "올 프랑스 오르세 파트너 아티스트 군단이 내한하여 완성한 초대형 이머시브 프로젝션 페인팅 쇼케이스이자 인생샷 소생 스팟입니다."
  }
];

export const tarotCardPool: TarotCard[] = [
  {
    id: "t0",
    name: "The Fool",
    koreanName: "광대",
    image: "🃏",
    uprightKeywords: ["새로운 시작", "자유분방함", "모험심", "순수함", "끝없는 가능성"],
    reversedKeywords: ["무모함", "경솔함", "책임감 결여", "준비 부족", "계획 무산"]
  },
  {
    id: "t1",
    name: "The Magician",
    koreanName: "마법사",
    image: "🪄",
    uprightKeywords: ["창조력", "설득력", "준비된 능력", "아이디어 구체화", "새출발"],
    reversedKeywords: ["속임수", "미숙한 재능", "말만 앞섬", "자신감 과잉", "불안정"]
  },
  {
    id: "t2",
    name: "The High Priestess",
    koreanName: "여사제",
    image: "🌙",
    uprightKeywords: ["직관력", "내면의 비밀", "통찰", "학구열", "정신적 탐구"],
    reversedKeywords: ["이중성", "지나친 냉혹함", "편협함", "지적 오만", "겉치레"]
  },
  {
    id: "t3",
    name: "The Empress",
    koreanName: "여황제",
    image: "👑",
    uprightKeywords: ["풍요로움", "모성애", "가시적인 번영", "아름다움", "안정감"],
    reversedKeywords: ["지나친 간섭", "창작 정체", "낭비벽", "나태함", "소유욕"]
  },
  {
    id: "t4",
    name: "The Emperor",
    koreanName: "황제",
    image: "🏰",
    uprightKeywords: ["권위", "의지력", "조직 통제", "독립심", "현실적 타협"],
    reversedKeywords: ["독단적 태도", "고집", "과도한 힘", "무력감", "내부분란"]
  },
  {
    id: "t5",
    name: "The Hierophant",
    koreanName: "교황",
    image: "📜",
    uprightKeywords: ["귀인의 가르침", "도덕적 신조", "전통성", "용서", "성실한 중개"],
    reversedKeywords: ["독선", "보수성의 덫", "낡은 사상", "소통 부재", "방종"]
  },
  {
    id: "t6",
    name: "The Lovers",
    koreanName: "연인",
    image: "💖",
    uprightKeywords: ["사랑의 결실", "올바른 선택", "강한 이끌림", "정열", "협력성공"],
    reversedKeywords: ["불화", "유혹에 빠짐", "잘못된 선택", "신뢰 하락", "분열"]
  },
  {
    id: "t7",
    name: "The Chariot",
    koreanName: "전차",
    image: "🦁",
    uprightKeywords: ["강인한 전진", "역경 극복", "승리의 주도력", "자기 제어", "집중투입"],
    reversedKeywords: ["폭주", "사고 우려", "조급한 패배", "방향성 상실", "무기력"]
  },
  {
    id: "t10",
    name: "Wheel of Fortune",
    koreanName: "운명의 수레바퀴",
    image: "🎡",
    uprightKeywords: ["필연적 기회", "중대한 반전", "우연한 해법", "터닝 포인트", "운명의 부름"],
    reversedKeywords: ["나쁜 시퀀스", "원치 않는 지연", "회피 불허", "악순환", "타성"]
  },
  {
    id: "t19",
    name: "The Sun",
    koreanName: "태양",
    image: "☀️",
    uprightKeywords: ["생명력", "낙천주의", "확실한 성공", "따스한 행복", "어둠의 종지부"],
    reversedKeywords: ["체력 갈망", "착오적 기쁨", "오만함의 대가", "성과 유보", "슬럼프"]
  },
  {
    id: "t21",
    name: "The World",
    koreanName: "세계",
    image: "🌍",
    uprightKeywords: ["완벽한 완성", "성공적 성취", "안정적 결실", "목표의 달성", "해외/확장성"],
    reversedKeywords: ["미완성 상태", "정체 상황", "타협에 그침", "마무리의 부실", "목표 상실"]
  }
];

export const bloggerReviews: ReviewPost[] = [
  {
    id: "rev-1",
    campaignTitle: "청주 성안길 감성 카페 '멜로우 블러썸'",
    bloggerName: "블로거 초코쿠키",
    benefit: "음료 2잔 + 스콘 & 케이크",
    title: "성안길 카페 멜로우 블러썸 다녀왔어요! 수제 스콘과 크림라떼 맛집 발견",
    excerpt: "성안길 골목길에 이렇게 포근한 카페가 생긴 걸 왜 이제서야 매칭을 통해 발견했는지 몰라요!! 정말 인생 인스타 갬성 사진을 백장 넘게 건지고 왔답니다. 특히...",
    reviewUrl: "https://blog.naver.com/sample/101",
    rating: 5,
    imageUrl: "https://images.unsplash.com/photo-1498804103079-a6351b050096?q=80&w=400&auto=format&fit=crop"
  },
  {
    id: "rev-2",
    campaignTitle: "오창 호수공원 전망 '루프 아티스트 호텔'",
    bloggerName: "해피투어리스트_정현",
    benefit: "스위트룸 1박 숙박권",
    title: "[오창 호캉스] 호수공원이 한눈에 내려다보이는 스위트룸 투숙 솔직후기",
    excerpt: "고스펙 침구로 유명하대서 기대했는데 누워보니까 왜 로열인지 체감했어요... 오창 호수공원이 통유리로 펼쳐져서 저녁에 와인 한잔 하면서 야경 보기 딱인...",
    reviewUrl: "https://blog.naver.com/sample/102",
    rating: 5,
    imageUrl: "https://images.unsplash.com/photo-1540555700478-4be289fbecef?q=80&w=400&auto=format&fit=crop"
  }
];

export const cpaCampaignsList: CpaCampaign[] = [
  {
    id: "cpa-1",
    title: "내 연애 성향 기반 소개팅 매칭 앱 가입 프로모션",
    advertiser: "(주)글로벌데이트",
    payout: "신규 가입 완료 건당 3,500원 지급",
    category: "디지털 서비스",
    trackingLink: "https://reevely-cpa.link/v/date-329874",
    guide: "자신의 연애 타로 테스트 결과 링크를 블로그에 함께 공유하며 해당 소개팅 서비스 가입 링크를 소개하면 높은 성과를 얻을 수 있습니다.",
    totalStats: "현재 참가 블로거 128명 | 누적 정산금액 1,280,000원"
  },
  {
    id: "cpa-2",
    title: "직장인 전용 AI 맞춤 스타일 컨설팅 구독 프로모션",
    advertiser: "올스타일 오리지널티",
    payout: "첫 달 체험 신청 완료 건당 5,000원",
    category: "패션/뷰티테크",
    trackingLink: "https://reevely-cpa.link/v/style-102947",
    guide: "리빌리의 AI 체형 스타일링 추천 진단 화면 후기를 포스팅하고, 아래 스타일 컨설팅 첫 달 무료 이벤트 링크를 추천인 코드로 걸어두시면 수익이 발생합니다.",
    totalStats: "현재 참가 블로거 86명 | 누적 정산금액 2,150,000원"
  }
];
