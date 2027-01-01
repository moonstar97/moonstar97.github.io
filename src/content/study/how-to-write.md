---
title: 이 블로그에 글 쓰는 법
description: 코드, 수식, 이미지, 접는 글을 넣는 방법
date: 2027-01-01
category: 개발
tags: [블로그, 마크다운]
---

## 새 글 만들기

```bash
npm run new escape "테마명"
npm run new life "글 제목"
npm run new study "글 제목"
```

차례로 방탈출, 일상/취미, 공부 글입니다. `src/content/` 아래에 글 파일이 생깁니다. 새 글은 초안(`draft: true`)이라 배포되지 않습니다. 다 쓰면 그 줄을 지우세요.

## 이미지

`src/assets/uploads/`에 사진을 넣고 아래처럼 불러옵니다.

```markdown
![사진 설명](../../assets/uploads/photo.jpg)
```

방탈출 글의 대표 이미지는 맨 위 설정에 `poster: ../../assets/uploads/poster.jpg`로 적습니다.

## 코드

언어 이름을 적으면 색이 입혀지고, 오른쪽 위에 복사 버튼이 생깁니다.

```python
def escape_rate(results: list[bool]) -> float:
    """탈출 성공률을 계산한다."""
    return sum(results) / len(results) if results else 0.0
```

## 수식

문장 안에는 `$E = mc^2$`처럼 쓰면 $E = mc^2$로 나오고, 달러 기호 두 개로 감싸면 따로 보입니다.

$$
\hat{\beta} = (X^\top X)^{-1} X^\top y
$$

문장에서 달러 기호 자체를 쓰고 싶으면 `\$`로 적습니다.

## 접는 글

```html
<details>
<summary>스포일러 보기</summary>

숨길 내용

</details>
```
