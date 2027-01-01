// 블로그 이름, 소개 문구, 메뉴는 여기서 바꿉니다.
export const SITE = {
  title: 'moonstar97',
  description: '방탈출 기록과 공부한 내용을 정리하는 블로그',
  github: 'https://github.com/moonstar97',
};

export const NAV = [
  { href: '/escape/', label: '방탈출' },
  { href: '/study/', label: '공부' },
  { href: '/tags/', label: '태그' },
  { href: '/about/', label: '소개' },
];

// 공부 글의 분류. 늘리고 싶으면 배열에 추가하면 됩니다.
export const STUDY_CATEGORIES = ['개발', '데이터·AI', '기타'] as const;

// 방탈출 세부 평점 항목. 추가하면 상세 화면에 자동으로 나타납니다.
export const SCORE_ITEMS = ['난이도', '공포도', '활동성', '스토리', '인테리어', '문제'] as const;
