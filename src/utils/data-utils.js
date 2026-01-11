/**
 * 데이터 처리 유틸리티 함수들
 * 샘플 데이터 생성, 데이터 정규화 등 제공
 */

/**
 * 랜덤 정수 생성
 * @param {number} min - 최소값
 * @param {number} max - 최대값
 * @returns {number} 랜덤 정수
 */
export function randomInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

/**
 * 랜덤 실수 생성
 * @param {number} min - 최소값
 * @param {number} max - 최대값
 * @returns {number} 랜덤 실수
 */
export function randomFloat(min, max) {
  return Math.random() * (max - min) + min;
}

/**
 * 배열의 최소값 찾기
 * @param {number[]} arr - 숫자 배열
 * @returns {number} 최소값
 */
export function min(arr) {
  return Math.min(...arr);
}

/**
 * 배열의 최대값 찾기
 * @param {number[]} arr - 숫자 배열
 * @returns {number} 최대값
 */
export function max(arr) {
  return Math.max(...arr);
}

/**
 * 배열의 합계 계산
 * @param {number[]} arr - 숫자 배열
 * @returns {number} 합계
 */
export function sum(arr) {
  return arr.reduce((acc, val) => acc + val, 0);
}

/**
 * 배열의 평균 계산
 * @param {number[]} arr - 숫자 배열
 * @returns {number} 평균값
 */
export function average(arr) {
  return arr.length > 0 ? sum(arr) / arr.length : 0;
}

/**
 * 데이터를 지정된 범위로 정규화
 * @param {number[]} data - 정규화할 데이터 배열
 * @param {number} min - 목표 최소값
 * @param {number} max - 목표 최대값
 * @returns {number[]} 정규화된 데이터 배열
 */
export function normalize(data, min = 0, max = 1) {
  const dataMin = Math.min(...data);
  const dataMax = Math.max(...data);
  const range = dataMax - dataMin;

  if (range === 0) {
    return data.map(() => (min + max) / 2);
  }

  return data.map(value => {
    const normalized = (value - dataMin) / range;
    return normalized * (max - min) + min;
  });
}

/**
 * 막대 차트용 샘플 데이터 생성
 * @param {number} count - 데이터 포인트 개수
 * @param {number} minValue - 최소값
 * @param {number} maxValue - 최대값
 * @param {string[]} labels - 레이블 배열 (선택사항)
 * @returns {Array<{label: string, value: number}>} 막대 차트 데이터
 */
export function generateBarChartData(count, minValue = 0, maxValue = 100, labels = null) {
  const data = [];
  for (let i = 0; i < count; i++) {
    data.push({
      label: labels && labels[i] ? labels[i] : `항목 ${i + 1}`,
      value: randomInt(minValue, maxValue)
    });
  }
  return data;
}

/**
 * 선 그래프용 샘플 데이터 생성
 * @param {number} count - 데이터 포인트 개수
 * @param {number} minValue - 최소값
 * @param {number} maxValue - 최대값
 * @param {number} startX - 시작 X 값
 * @param {number} stepX - X 값 증가량
 * @returns {Array<{x: number, y: number}>} 선 그래프 데이터
 */
export function generateLineChartData(count, minValue = 0, maxValue = 100, startX = 0, stepX = 1) {
  const data = [];
  for (let i = 0; i < count; i++) {
    data.push({
      x: startX + i * stepX,
      y: randomInt(minValue, maxValue)
    });
  }
  return data;
}

/**
 * 파이 차트용 샘플 데이터 생성
 * @param {number} count - 데이터 포인트 개수
 * @param {number} minValue - 최소값
 * @param {number} maxValue - 최대값
 * @param {string[]} labels - 레이블 배열 (선택사항)
 * @returns {Array<{label: string, value: number}>} 파이 차트 데이터
 */
export function generatePieChartData(count, minValue = 10, maxValue = 100, labels = null) {
  const data = [];
  for (let i = 0; i < count; i++) {
    data.push({
      label: labels && labels[i] ? labels[i] : `항목 ${i + 1}`,
      value: randomInt(minValue, maxValue)
    });
  }
  return data;
}

/**
 * 산점도용 샘플 데이터 생성
 * @param {number} count - 데이터 포인트 개수
 * @param {number} minX - X 최소값
 * @param {number} maxX - X 최대값
 * @param {number} minY - Y 최소값
 * @param {number} maxY - Y 최대값
 * @returns {Array<{x: number, y: number}>} 산점도 데이터
 */
export function generateScatterPlotData(count, minX = 0, maxX = 100, minY = 0, maxY = 100) {
  const data = [];
  for (let i = 0; i < count; i++) {
    data.push({
      x: randomFloat(minX, maxX),
      y: randomFloat(minY, maxY)
    });
  }
  return data;
}

/**
 * 시계열 데이터 생성 (시간에 따른 변화)
 * @param {number} count - 데이터 포인트 개수
 * @param {number} baseValue - 기준값
 * @param {number} variance - 변동폭
 * @param {number} trend - 추세 (양수면 증가, 음수면 감소)
 * @returns {Array<{x: number, y: number}>} 시계열 데이터
 */
export function generateTimeSeriesData(count, baseValue = 50, variance = 10, trend = 0) {
  const data = [];
  for (let i = 0; i < count; i++) {
    const trendValue = trend * i;
    const randomVariation = randomFloat(-variance, variance);
    data.push({
      x: i,
      y: baseValue + trendValue + randomVariation
    });
  }
  return data;
}

/**
 * 데이터를 그룹으로 분할
 * @param {Array} arr - 분할할 배열
 * @param {number} size - 그룹 크기
 * @returns {Array[]} 그룹으로 분할된 배열
 */
export function chunk(arr, size) {
  const chunks = [];
  for (let i = 0; i < arr.length; i += size) {
    chunks.push(arr.slice(i, i + size));
  }
  return chunks;
}

/**
 * 배열 셔플 (Fisher-Yates 알고리즘)
 * @param {Array} arr - 셔플할 배열
 * @returns {Array} 셔플된 새 배열
 */
export function shuffle(arr) {
  const shuffled = [...arr];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
}

/**
 * 배열에서 랜덤 요소 선택
 * @param {Array} arr - 배열
 * @returns {*} 랜덤 요소
 */
export function randomElement(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}

/**
 * 숫자 배열의 중앙값 계산
 * @param {number[]} arr - 숫자 배열
 * @returns {number} 중앙값
 */
export function median(arr) {
  const sorted = [...arr].sort((a, b) => a - b);
  const mid = Math.floor(sorted.length / 2);
  return sorted.length % 2 === 0
    ? (sorted[mid - 1] + sorted[mid]) / 2
    : sorted[mid];
}

/**
 * 숫자 배열의 표준편차 계산
 * @param {number[]} arr - 숫자 배열
 * @returns {number} 표준편차
 */
export function standardDeviation(arr) {
  const avg = average(arr);
  const squareDiffs = arr.map(value => Math.pow(value - avg, 2));
  const avgSquareDiff = average(squareDiffs);
  return Math.sqrt(avgSquareDiff);
}
