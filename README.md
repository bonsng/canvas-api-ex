# Canvas API 연습 프로젝트

HTML5 Canvas API를 학습하고 연습하기 위한 프로젝트입니다. 다양한 예제를 통해 Canvas API의 기능을 탐색할 수 있습니다.

## 기술 스택

- **Vite**: 빠른 개발 환경과 빌드 도구
- **Canvas API**: HTML5 Canvas 2D 렌더링 컨텍스트
- **Vanilla JavaScript**: 프레임워크 없이 순수 JavaScript 사용

## 설치 방법

프로젝트를 클론한 후, 의존성을 설치합니다:

```bash
npm install
```

## 실행 방법

개발 서버를 실행합니다:

```bash
npm run dev
```

브라우저에서 `http://localhost:5173` (또는 Vite가 지정한 포트)로 접속하여 프로젝트를 확인할 수 있습니다.

## 빌드 방법

프로덕션 빌드를 생성합니다:

```bash
npm run build
```

빌드된 파일은 `dist/` 디렉토리에 생성됩니다. 빌드 결과를 미리보려면:

```bash
npm run preview
```

## 프로젝트 구조

```
canvas-api-ex/
├── index.html              # 메인 HTML 파일
├── package.json            # 프로젝트 설정 및 의존성
├── vite.config.js          # Vite 설정 파일
├── src/
│   ├── main.js             # 메인 애플리케이션 로직
│   ├── examples/           # Canvas 예제 모듈들
│   │   └── basic-shapes.js # 기본 도형 예제
│   ├── utils/              # 유틸리티 함수들
│   │   ├── canvas-utils.js # Canvas 관련 유틸리티
│   │   └── data-utils.js   # 데이터 처리 유틸리티
│   └── styles/
│       └── main.css        # 스타일시트
└── dist/                   # 빌드 출력 디렉토리 (생성됨)
```

## 주요 기능

- **동적 예제 로딩**: 예제를 모듈로 분리하여 필요할 때만 로드
- **고해상도 디스플레이 지원**: Device Pixel Ratio를 고려한 선명한 렌더링
- **반응형 Canvas**: 창 크기 변경에 자동으로 대응
- **유틸리티 함수**: 색상 변환, 좌표 계산, 클리핑 등 공통 기능 제공

## 예제 추가하기

새로운 예제를 추가하려면:

1. `src/examples/` 디렉토리에 새 예제 파일 생성
2. 예제 파일에서 `init(canvas, ctx)` 함수를 export
3. 필요시 `cleanup()` 함수를 export하여 정리 로직 구현
4. `src/main.js`의 `examples` 배열에 예제 등록

예제 등록 예시:

```javascript
{
  name: "예제 이름",
  value: "example-value",
  module: () => import("./examples/example-file.js"),
}
```

## 유틸리티 함수

`src/utils/canvas-utils.js`에서 제공하는 주요 함수들:

- 색상 변환: `rgbToHex()`, `hexToRgb()`, `hslToRgb()`, `randomColor()`
- 좌표 계산: `distance()`, `angle()`, `radiansToDegrees()`, `degreesToRadians()`
- 값 처리: `clamp()`, `map()`
- 충돌 감지: `pointInRect()`, `pointInCircle()`
- 그라데이션: `createRadialGradient()`, `createLinearGradient()`
- Canvas 관리: `clearCanvas()`

## 라이선스

이 프로젝트는 학습 목적으로 제작되었습니다.
