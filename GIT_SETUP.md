# Git 설치 및 프로젝트 업로드 가이드

## 1. Git 설치

### Windows용 Git 다운로드
1. 다음 링크에서 Git for Windows를 다운로드하세요:
   - https://git-scm.com/download/win
   - 또는 https://github.com/git-for-windows/git/releases

2. 다운로드한 설치 파일을 실행하고 기본 설정으로 설치하세요.

3. 설치 완료 후 **새 터미널을 열어주세요** (설치 후 PATH가 적용되도록)

## 2. Git 저장소 초기화 및 커밋

터미널에서 다음 명령어를 순서대로 실행하세요:

```bash
# 현재 디렉토리로 이동 (이미 mobile-app 폴더에 있다면 생략)
cd c:\mobile-app

# Git 저장소 초기화
git init

# 모든 파일 추가
git add .

# 첫 커밋
git commit -m "Initial commit: Vue3 + Vuetify mobile app with PIN login"

# 사용자 정보 설정 (처음 한 번만)
git config --global user.name "Your Name"
git config --global user.email "your.email@example.com"
```

## 3. GitHub에 원격 저장소 연결

### GitHub에 새 저장소 생성
1. https://github.com 에 로그인
2. 우측 상단의 `+` 버튼 클릭 → `New repository`
3. 저장소 이름 입력 (예: `mobile-app`)
4. Public 또는 Private 선택
5. **"Initialize this repository with a README" 체크 해제** (이미 파일이 있으므로)
6. `Create repository` 클릭

### 원격 저장소 연결 및 푸시
```bash
# 원격 저장소 추가 (YOUR_USERNAME과 YOUR_REPO_NAME을 실제 값으로 변경)
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git

# 기본 브랜치를 main으로 설정
git branch -M main

# 원격 저장소에 푸시
git push -u origin main
```

## 4. 이후 변경사항 업로드

프로젝트를 수정한 후 다음 명령어로 업로드:

```bash
# 변경된 파일 추가
git add .

# 커밋
git commit -m "커밋 메시지"

# 원격 저장소에 푸시
git push
```

## 참고사항

- `.gitignore` 파일이 이미 설정되어 있어 `node_modules` 등은 자동으로 제외됩니다.
- GitHub 인증이 필요할 수 있습니다 (Personal Access Token 사용)
