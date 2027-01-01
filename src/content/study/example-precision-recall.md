---
title: "[예시] 정밀도와 재현율"
description: 데이터·AI 글이 어떻게 보이는지 확인하는 예시
date: 2026-12-28
category: 데이터·AI
tags: [머신러닝, 평가지표]
---

**정밀도(precision)**는 양성이라고 예측한 것 중 실제 양성의 비율이고, **재현율(recall)**은 실제 양성 중 찾아낸 비율입니다.

$$
\text{Precision} = \frac{TP}{TP + FP}, \qquad \text{Recall} = \frac{TP}{TP + FN}
$$

| | 예측 양성 | 예측 음성 |
|---|---|---|
| 실제 양성 | TP | FN |
| 실제 음성 | FP | TN |
