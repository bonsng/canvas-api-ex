// 예제 목록 (동적으로 로드될 예제들)
const examples = [
  // 예제들이 추가되면 여기에 등록됩니다
  {
    name: "기본 도형",
    value: "basic-shapes",
    module: () => import("./examples/basic-shapes.js"),
  },
];

// Canvas 요소 및 컨텍스트
let canvas;
let ctx;
let currentExample = null;

// 초기화
function init() {
  canvas = document.getElementById("canvas");
  ctx = canvas.getContext("2d");

  const exampleSelect = document.getElementById("example-select");

  // 드롭다운에 예제 옵션 추가
  populateExampleSelector(exampleSelect);

  // 예제 선택 이벤트 리스너
  exampleSelect.addEventListener("change", handleExampleChange);

  // Canvas 크기 조정
  resizeCanvas();
  window.addEventListener("resize", resizeCanvas);

  // 초기 메시지 표시
  showInitialMessage();
}

// 예제 선택 드롭다운 채우기
function populateExampleSelector(selectElement) {
  // 기본 옵션은 유지하고, 예제들 추가
  examples.forEach((example) => {
    const option = document.createElement("option");
    option.value = example.value;
    option.textContent = example.name;
    selectElement.appendChild(option);
  });
}

// 예제 변경 핸들러
async function handleExampleChange(event) {
  const selectedValue = event.target.value;

  if (!selectedValue) {
    clearCanvas();
    showInitialMessage();
    return;
  }

  try {
    // 이전 예제 정리
    if (currentExample && currentExample.cleanup) {
      currentExample.cleanup();
    }

    clearCanvas();

    // 예제 모듈 동적 로드
    const exampleConfig = examples.find((ex) => ex.value === selectedValue);
    if (!exampleConfig) {
      throw new Error("예제를 찾을 수 없습니다.");
    }

    const exampleModule = await exampleConfig.module();

    // 예제 초기화 및 실행
    if (typeof exampleModule.init === "function") {
      currentExample = {
        init: exampleModule.init,
        cleanup: exampleModule.cleanup || null,
      };
      exampleModule.init(canvas, ctx);
    } else {
      throw new Error("예제에 init 함수가 없습니다.");
    }
  } catch (error) {
    console.error("예제 로드 오류:", error);
    showErrorMessage(error.message);
  }
}

// Canvas 초기화 메시지 표시
function showInitialMessage() {
  const container = document.getElementById("canvas-container");
  const containerRect = container.getBoundingClientRect();

  // CSS 크기를 기준으로 좌표 계산 (스케일 적용 후 실제 표시 크기)
  const centerX = containerRect.width / 2;
  const centerY = containerRect.height / 2;

  ctx.save();
  ctx.fillStyle = "#666";
  ctx.font = "12px sans-serif";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText("위에서 예제를 선택하세요", centerX, centerY);
  ctx.restore();
}

// 오류 메시지 표시
function showErrorMessage(message) {
  const container = document.getElementById("canvas-container");
  const containerRect = container.getBoundingClientRect();

  const centerX = containerRect.width / 2;
  const centerY = containerRect.height / 2;

  ctx.save();
  ctx.fillStyle = "#ff4444";
  ctx.font = "20px sans-serif";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText(`오류: ${message}`, centerX, centerY);
  ctx.restore();
}

// Canvas 지우기
function clearCanvas() {
  const container = document.getElementById("canvas-container");
  const containerRect = container.getBoundingClientRect();
  // 스케일이 적용된 상태이므로 CSS 픽셀 단위로 지워야 함
  ctx.clearRect(0, 0, containerRect.width, containerRect.height);
}

// Canvas 크기 조정
function resizeCanvas() {
  const container = document.getElementById("canvas-container");
  const containerRect = container.getBoundingClientRect();

  // 고해상도 디스플레이 대응
  const dpr = window.devicePixelRatio || 1;

  // canvas.width/height를 설정하면 컨텍스트 변환이 리셋되므로,
  // 먼저 크기를 설정한 후 스케일을 적용해야 합니다
  canvas.width = containerRect.width * dpr;
  canvas.height = containerRect.height * dpr;

  // 스케일 적용 (이제 모든 좌표는 CSS 픽셀 단위로 그리면 됩니다)
  ctx.scale(dpr, dpr);

  canvas.style.width = `${containerRect.width}px`;
  canvas.style.height = `${containerRect.height}px`;

  // 현재 예제가 있으면 다시 그리기
  if (currentExample && currentExample.init) {
    // canvas.width/height 설정 시 이미 변환이 리셋되었으므로 다시 스케일 적용
    currentExample.init(canvas, ctx);
  } else {
    showInitialMessage();
  }
}

// DOM이 로드되면 초기화
if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", init);
} else {
  init();
}
