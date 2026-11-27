# COIN SPIN 앱 파일

이 폴더 안의 파일을 **전부 그대로** GitHub 저장소에 올리면 돼요. 폴더 구조를 바꾸지 마세요.

```
index.html        게임 본체
manifest.json     앱 이름·아이콘·전체화면 설정
sw.js             인터넷 없이도 실행되게 해 주는 파일
icons/            앱 아이콘 3개
```

## 1. GitHub에 올리기
1. github.com 로그인 → 오른쪽 위 **+** → **New repository**
2. 이름에 `coin-spin` 입력, **Public** 선택 → **Create repository**
3. 화면의 **uploading an existing file** 링크 클릭
4. 이 폴더 안의 파일과 `icons` 폴더를 통째로 끌어다 놓기 → 아래 **Commit changes**
5. 저장소 위쪽 **Settings** → 왼쪽 **Pages**
6. Branch를 **main**, 폴더 **/(root)** 로 고르고 **Save**
7. 1~3분 뒤 같은 화면 위쪽에 `https://아이디.github.io/coin-spin/` 주소가 생김

## 2. 폰에 설치 (프로토타입)
1. 폰 크롬에서 위 주소 열기
2. 오른쪽 위 **⋮** → **앱 설치** (또는 **홈 화면에 추가**)
3. 홈 화면의 COIN SPIN 아이콘으로 실행 — 전체화면, 진동 OK, 한 번 열어 두면 인터넷 없이도 실행

## 3. APK 파일 만들기 (선택)
1. 컴퓨터에서 pwabuilder.com 접속 → 위 주소 입력 → **Start**
2. 분석이 끝나면 **Package for stores** → **Android** → **Generate** → 다운로드
3. 받은 압축 파일 안의 `.apk` 를 폰으로 옮겨 열기 → "출처를 알 수 없는 앱" 허용 → 설치

## 게임을 고친 뒤 다시 올릴 때
- 새 `index.html` 을 같은 저장소에 올려 덮어쓰기
- `sw.js` 첫 줄 근처의 `coinspin-v1` 을 `coinspin-v2` 처럼 숫자만 올려서 같이 올리기
  (이걸 안 하면 폰에 예전 버전이 남아 있을 수 있어요)

## 알아 둘 점
- 보관함은 그 폰 안에만 저장돼요. 앱을 지우거나 크롬 데이터를 지우면 사라져요.
- "83억 개 중 단 1개"는 지금은 폰 한 대 기준이에요. 모든 사람 사이에서 겹치지 않게 하려면 나중에 서버가 필요해요.
