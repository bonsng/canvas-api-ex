import { clearCanvas } from "../utils/canvas-utils";

export const name = "기본 도형";
export const description = "직사각형, 원, 선 그리기";

/**
 * 예제 초기화 및 실행
 * @param {HTMLCanvasElement} canvas - Canvas 요소
 * @param {CanvasRenderingContext2D} ctx - Canvas 컨텍스트
 */
export function init(canvas, ctx) {
  // ctx.scale(dpr, dpr)가 적용된 상태이므로 CSS 픽셀 단위를 사용해야 합니다
  const container = document.getElementById("canvas-container");
  const containerRect = container.getBoundingClientRect();

  const width = containerRect.width;
  const height = containerRect.height;

  clearCanvas(ctx, width, height, "#f5f5f5");

  const centerX = width / 2;
  const centerY = height / 2;

  ctx.fillStyle = "#3498db";
  ctx.fillRect(centerX - 50, centerY - 50, 100, 100);
}
