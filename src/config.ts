// 블로그 이름, 소개 문구, 메뉴는 여기서 바꿉니다.
export const SITE = {
  title: 'moonstar97',
  description: '방탈출 기록과 공부한 내용을 정리하는 블로그',
  github: 'https://github.com/moonstar97',
  // 검색 등록용 HTML 태그의 content 값. 비워 두면 태그가 나오지 않습니다.
  googleVerification: '', // 구글 서치 콘솔
  naverVerification: '', // 네이버 서치어드바이저
};

export const NAV = [
  { href: '/life/', label: '일상/취미' },
  { href: '/study/', label: '공부' },
  { href: '/tags/', label: '태그' },
  { href: '/about/', label: '소개' },
];

// 아래 분류와 평점 항목을 바꾸면 관리자 페이지 설정(.pages.yml)도 똑같이 바꿔야 합니다.

// 공부 글의 분류. 늘리고 싶으면 배열에 추가하면 됩니다.
export const STUDY_CATEGORIES = ['개발', '데이터·AI', '기타'] as const;

// 일상/취미의 하위 분류. 방탈출은 전용 화면이 따로 있어 여기 적지 않습니다.
// 예: ['일상', '여행', '맛집']
export const LIFE_CATEGORIES = ['일상'] as const;

// 방탈출 세부 평점 항목. 추가하면 상세 화면에 자동으로 나타납니다.
export const SCORE_ITEMS = {
  difficulty: '난이도',
  horror: '공포도',
  activity: '활동성',
  story: '스토리',
  interior: '인테리어',
  puzzle: '문제',
} as const;
export type ScoreKey = keyof typeof SCORE_ITEMS;
