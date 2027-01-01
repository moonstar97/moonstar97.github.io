// 사용법: npm run new escape "테마명" [주소]
//         npm run new life "글 제목" [주소]
//         npm run new study "글 제목" [주소]
import { existsSync, mkdirSync, writeFileSync } from 'node:fs';

const USAGE = `사용법: npm run new escape "테마명" [주소]
       npm run new life "글 제목" [주소]
       npm run new study "글 제목" [주소]`;
const [type, title, customSlug] = process.argv.slice(2);
if (!['escape', 'life', 'study'].includes(type) || !title) {
  console.error(USAGE);
  process.exit(1);
}

const now = new Date();
const date = [now.getFullYear(), now.getMonth() + 1, now.getDate()]
  .map((n) => String(n).padStart(2, '0'))
  .join('-');
const slug = (customSlug ?? title)
  .normalize('NFC')
  .toLowerCase()
  .replace(/[^\p{L}\p{N}]+/gu, '-')
  .replace(/^-|-$/g, '');
if (!slug) {
  console.error('제목으로 주소를 만들 수 없습니다. 세 번째 값으로 영문 주소를 적어 주세요.');
  process.exit(1);
}

// /life/escape/는 방탈출 목록 주소라 일반 글이 쓸 수 없다.
if (type === 'life' && slug === 'escape') {
  console.error('escape는 방탈출 목록 주소입니다. 다른 주소를 적어 주세요.');
  process.exit(1);
}

const post = (category) => `---
draft: true # 다 쓰면 이 줄을 지우세요
title: ${JSON.stringify(title)}
description: 한 줄 요약
date: ${date}
category: ${category}
tags: []
---

`;

const templates = {
  escape: `---
draft: true # 다 쓰면 이 줄을 지우세요
title: ${JSON.stringify(title)}
shop: 매장명
region: 지역
date: ${date}
cleared: true # 탈출 성공 true, 실패 false
rating: 3 # 모든 점수는 0~5
summary: 한줄평
scores:
  difficulty: 3
  horror: 0
  activity: 3
  story: 3
  interior: 3
  puzzle: 3
timeLimit: 60 # 분
timeLeft: "00:00" # 분:초, 실패했으면 줄을 지우세요
hints: 0
players: 2
companions: [] # 예: [닉네임1, 닉네임2]
price: 0 # 1인 가격(원)
# poster: ../../assets/uploads/poster.jpg
tags: []
---

## 스토리와 분위기

## 좋았던 점

## 아쉬웠던 점

<details>
<summary>스포일러 보기</summary>

</details>
`,
  life: post('일상 # 분류 목록은 src/config.ts의 LIFE_CATEGORIES'),
  study: post('개발 # 개발, 데이터·AI, 기타'),
};

const dir = `src/content/${type}`;
const file = `${dir}/${slug}.md`;
if (existsSync(file)) {
  console.error(`이미 있는 글입니다: ${file}`);
  process.exit(1);
}
mkdirSync(dir, { recursive: true });
writeFileSync(file, templates[type]);
console.log(`만들었습니다: ${file}\n미리보기: http://localhost:4321/${type === 'escape' ? 'life/escape' : type}/${slug}/ (npm run dev 실행 중일 때)`);
