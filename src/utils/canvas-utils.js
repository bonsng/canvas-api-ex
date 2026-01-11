/**
 * Canvas 유틸리티 함수들
 * 컬러 변환, 좌표 계산, 클리핑 등 공통 함수 제공
 */

/**
 * RGB 값을 16진수 색상 문자열로 변환
 * @param {number} r - Red (0-255)
 * @param {number} g - Green (0-255)
 * @param {number} b - Blue (0-255)
 * @returns {string} #RRGGBB 형식의 색상 문자열
 */
export function rgbToHex(r, g, b) {
  return `#${[r, g, b]
    .map((x) => {
      const hex = Math.round(x).toString(16);
      return hex.length === 1 ? "0" + hex : hex;
    })
    .join("")}`;
}

/**
 * 16진수 색상 문자열을 RGB 객체로 변환
 * @param {string} hex - #RRGGBB 또는 RRGGBB 형식의 색상 문자열
 * @returns {{r: number, g: number, b: number}} RGB 객체
 */
export function hexToRgb(hex) {
  const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
  return result
    ? {
        r: parseInt(result[1], 16),
        g: parseInt(result[2], 16),
        b: parseInt(result[3], 16),
      }
    : null;
}

/**
 * HSL 값을 RGB로 변환
 * @param {number} h - Hue (0-360)
 * @param {number} s - Saturation (0-100)
 * @param {number} l - Lightness (0-100)
 * @returns {{r: number, g: number, b: number}} RGB 객체
 */
export function hslToRgb(h, s, l) {
  h /= 360;
  s /= 100;
  l /= 100;

  let r, g, b;

  if (s === 0) {
    r = g = b = l;
  } else {
    const hue2rgb = (p, q, t) => {
      if (t < 0) t += 1;
      if (t > 1) t -= 1;
      if (t < 1 / 6) return p + (q - p) * 6 * t;
      if (t < 1 / 2) return q;
      if (t < 2 / 3) return p + (q - p) * (2 / 3 - t) * 6;
      return p;
    };

    const q = l < 0.5 ? l * (1 + s) : l + s - l * s;
    const p = 2 * l - q;
    r = hue2rgb(p, q, h + 1 / 3);
    g = hue2rgb(p, q, h);
    b = hue2rgb(p, q, h - 1 / 3);
  }

  return {
    r: Math.round(r * 255),
    g: Math.round(g * 255),
    b: Math.round(b * 255),
  };
}

/**
 * 랜덤 색상 생성
 * @returns {string} #RRGGBB 형식의 랜덤 색상
 */
export function randomColor() {
  return rgbToHex(
    Math.floor(Math.random() * 256),
    Math.floor(Math.random() * 256),
    Math.floor(Math.random() * 256)
  );
}

/**
 * 두 점 사이의 거리 계산
 * @param {number} x1 - 첫 번째 점의 X 좌표
 * @param {number} y1 - 첫 번째 점의 Y 좌표
 * @param {number} x2 - 두 번째 점의 X 좌표
 * @param {number} y2 - 두 번째 점의 Y 좌표
 * @returns {number} 두 점 사이의 거리
 */
export function distance(x1, y1, x2, y2) {
  return Math.sqrt(Math.pow(x2 - x1, 2) + Math.pow(y2 - y1, 2));
}

/**
 * 두 점 사이의 각도 계산 (라디안)
 * @param {number} x1 - 첫 번째 점의 X 좌표
 * @param {number} y1 - 첫 번째 점의 Y 좌표
 * @param {number} x2 - 두 번째 점의 X 좌표
 * @param {number} y2 - 두 번째 점의 Y 좌표
 * @returns {number} 각도 (라디안)
 */
export function angle(x1, y1, x2, y2) {
  return Math.atan2(y2 - y1, x2 - x1);
}

/**
 * 각도를 도(degree)로 변환
 * @param {number} radians - 라디안 값
 * @returns {number} 도(degree) 값
 */
export function radiansToDegrees(radians) {
  return radians * (180 / Math.PI);
}

/**
 * 도(degree)를 라디안으로 변환
 * @param {number} degrees - 도(degree) 값
 * @returns {number} 라디안 값
 */
export function degreesToRadians(degrees) {
  return degrees * (Math.PI / 180);
}

/**
 * 값이 범위 내에 있는지 확인
 * @param {number} value - 확인할 값
 * @param {number} min - 최소값
 * @param {number} max - 최대값
 * @returns {boolean} 범위 내에 있으면 true
 */
export function clamp(value, min, max) {
  return Math.min(Math.max(value, min), max);
}

/**
 * 값을 한 범위에서 다른 범위로 선형 매핑
 * @param {number} value - 매핑할 값
 * @param {number} inMin - 입력 범위 최소값
 * @param {number} inMax - 입력 범위 최대값
 * @param {number} outMin - 출력 범위 최소값
 * @param {number} outMax - 출력 범위 최대값
 * @returns {number} 매핑된 값
 */
export function map(value, inMin, inMax, outMin, outMax) {
  return ((value - inMin) * (outMax - outMin)) / (inMax - inMin) + outMin;
}

/**
 * 점이 사각형 영역 내에 있는지 확인
 * @param {number} x - 점의 X 좌표
 * @param {number} y - 점의 Y 좌표
 * @param {number} rectX - 사각형의 X 좌표
 * @param {number} rectY - 사각형의 Y 좌표
 * @param {number} rectWidth - 사각형의 너비
 * @param {number} rectHeight - 사각형의 높이
 * @returns {boolean} 영역 내에 있으면 true
 */
export function pointInRect(x, y, rectX, rectY, rectWidth, rectHeight) {
  return (
    x >= rectX &&
    x <= rectX + rectWidth &&
    y >= rectY &&
    y <= rectY + rectHeight
  );
}

/**
 * 점이 원 내에 있는지 확인
 * @param {number} x - 점의 X 좌표
 * @param {number} y - 점의 Y 좌표
 * @param {number} centerX - 원의 중심 X 좌표
 * @param {number} centerY - 원의 중심 Y 좌표
 * @param {number} radius - 원의 반지름
 * @returns {boolean} 원 내에 있으면 true
 */
export function pointInCircle(x, y, centerX, centerY, radius) {
  return distance(x, y, centerX, centerY) <= radius;
}

/**
 * Canvas 컨텍스트에 원형 그라데이션 생성
 * @param {CanvasRenderingContext2D} ctx - Canvas 컨텍스트
 * @param {number} x - 그라데이션 중심 X 좌표
 * @param {number} y - 그라데이션 중심 Y 좌표
 * @param {number} radius - 그라데이션 반지름
 * @returns {CanvasGradient} 그라데이션 객체
 */
export function createRadialGradient(ctx, x, y, radius) {
  const gradient = ctx.createRadialGradient(x, y, 0, x, y, radius);
  return gradient;
}

/**
 * Canvas 컨텍스트에 선형 그라데이션 생성
 * @param {CanvasRenderingContext2D} ctx - Canvas 컨텍스트
 * @param {number} x0 - 시작점 X 좌표
 * @param {number} y0 - 시작점 Y 좌표
 * @param {number} x1 - 끝점 X 좌표
 * @param {number} y1 - 끝점 Y 좌표
 * @returns {CanvasGradient} 그라데이션 객체
 */
export function createLinearGradient(ctx, x0, y0, x1, y1) {
  const gradient = ctx.createLinearGradient(x0, y0, x1, y1);
  return gradient;
}

/**
 * Canvas를 지우고 배경색으로 채우기
 * @param {CanvasRenderingContext2D} ctx - Canvas 컨텍스트
 * @param {number} width - Canvas 너비 (CSS 픽셀 단위, ctx.scale 적용 후 기준)
 * @param {number} height - Canvas 높이 (CSS 픽셀 단위, ctx.scale 적용 후 기준)
 * @param {string} color - 배경색 (기본값: '#ffffff')
 */
export function clearCanvas(ctx, width, height, color = "#ffffff") {
  ctx.save();
  ctx.fillStyle = color;
  // ctx.scale이 적용된 상태이므로 CSS 픽셀 단위로 그리면 됩니다
  ctx.fillRect(0, 0, width, height);
  ctx.restore();
}
