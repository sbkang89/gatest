<template>
  <v-app>
    <v-main class="pin-page">
      <div class="pin-container">
        <!-- 상단 영역: 텍스트와 PIN 입력 표시 -->
        <div class="pin-input-section">
          <div class="pin-text">
            <template v-if="step === 'first'">
              새로운 PIN 번호를<br>입력해 주세요.
            </template>
            <template v-else>
              PIN 번호를<br>다시 입력해 주세요.
            </template>
          </div>
          <div class="pin-dots">
            <div 
              v-for="(dot, index) in 6" 
              :key="index"
              class="pin-dot"
              :class="{ 'filled': pinValue.length >= index + 1 }"
            ></div>
          </div>
        </div>

        <!-- 하단 영역: 숫자 키패드 -->
        <div class="pin-keypad">
          <div class="keypad-row" v-for="(row, rowIndex) in keypadLayout" :key="rowIndex">
            <button
              v-for="(key, keyIndex) in row"
              :key="keyIndex"
              class="keypad-button"
              :class="{ 'empty': key === null }"
              @click="handleKeypadClick(key)"
            >
              <span v-if="key === 'backspace'" class="backspace-icon">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <path d="M21 4H8l-7 8 7 8h13a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2z"/>
                  <path d="M18 9l-6 6M12 9l6 6"/>
                </svg>
              </span>
              <span v-else>{{ key }}</span>
            </button>
          </div>
        </div>
      </div>
    </v-main>
  </v-app>
</template>

<script>
export default {
  name: 'Newpin',
  data() {
    return {
      step: 'first', // 'first' 또는 'confirm'
      firstPin: '',
      pinValue: '',
      keypadLayout: [
        [1, 2, 3],
        [4, 5, 6],
        [7, 8, 9],
        [null, 0, 'backspace']
      ]
    }
  },
  methods: {
    handleKeypadClick(key) {
      if (key === 'backspace') {
        // 백스페이스: 마지막 숫자 제거
        if (this.pinValue.length > 0) {
          this.pinValue = this.pinValue.slice(0, -1)
        }
      } else if (key !== null && typeof key === 'number') {
        // 숫자 입력: 최대 6자리까지만
        if (this.pinValue.length < 6) {
          this.pinValue += key.toString()
          
          // 6자리가 모두 입력되면 약간의 시간차를 두고 확인 처리
          if (this.pinValue.length === 6) {
            setTimeout(() => {
              this.onPinComplete()
            }, 300) // 300ms 딜레이
          }
        }
      }
    },
    onPinComplete() {
      if (this.step === 'first') {
        // 첫 번째 PIN 입력 완료
        this.firstPin = this.pinValue
        this.pinValue = ''
        this.step = 'confirm'
      } else {
        // 두 번째 PIN 입력 완료 - 일치 여부 확인
        if (this.pinValue === this.firstPin) {
          // PIN 일치 - 성공 처리
          this.onPinSuccess()
        } else {
          // PIN 불일치 - 처음부터 다시
          this.onPinMismatch()
        }
      }
    },
    onPinSuccess() {
      // PIN 설정 성공
      console.log('PIN 설정 완료:', this.pinValue)
      // 여기에 다음 단계로 이동하는 로직 추가
      // 예: this.$router.push('/home')
      alert('PIN 번호가 설정되었습니다.\n핀번호로 로그인해주세요.')
      this.$router.push('/LoginPin');  // 로그인 페이지로 이동
    },
    onPinMismatch() {
      // PIN 불일치 - 처음부터 다시 시작
      alert('PIN 번호가 일치하지 않습니다. 다시 입력해 주세요.')
      this.step = 'first'
      this.firstPin = ''
      this.pinValue = ''
    }
  }
}
</script>

<style scoped>
.pin-page {
  height: 100vh;
  overflow: hidden;
}

.pin-container {
  margin: 0 auto;
  display: flex;
  max-width: 450px;
  flex-direction: column;
  height: 100vh;
}

/* 상단 영역: 텍스트와 PIN 입력 표시 */
.pin-input-section {
  flex: 1;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  background-color: #ffffff;
  padding: 40px 20px;
}

.pin-text {
  font-size: 1.5rem !important;
  font-weight: 800 !important;
  font-family: 'NanumSquareRound', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif !important;
  color: var(--base-color);
  margin-bottom: 40px;
  text-align: center;
}


.pin-dots {
  display: flex;
  gap: 16px;
  justify-content: center;
  align-items: center;
}

.pin-dot {
  width: 16px;
  height: 16px;
  border-radius: 50%;
  background-color: #bdbdbd;
  border: 2px solid #bdbdbd;
  transition: all 0.2s ease;
}

.pin-dot.filled {
  background-color: var(--base-color);
  border-color: var(--base-color);
}

/* 하단 영역: 숫자 키패드 */
.pin-keypad {
  background-color: var(--base-color);
  padding: 20px;
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.keypad-row {
  display: flex;
  gap: 40px;
  justify-content: center;
}

.keypad-button {
  flex: 1;
  max-width: 100px;
  aspect-ratio: 1.5;
  background-color: transparent;
  /* border: 1px solid rgba(255, 255, 255, 0.3); */
  border-radius: 8px;
  color: #ffffff;
  font-size: 24px;
  font-weight: 700;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.2s ease;
  user-select: none;
  -webkit-tap-highlight-color: transparent;
}

.keypad-button:active {
  background-color: rgba(255, 255, 255, 0.2);
  transform: scale(0.95);
}

.keypad-button.empty {
  border: none;
  cursor: default;
}

.keypad-button.empty:active {
  background-color: transparent;
  transform: none;
}

.backspace-icon {
  display: flex;
  align-items: center;
  justify-content: center;
  color: #ffffff;
}

/* 모바일 최적화 */
@media (max-width: 600px) {
  .pin-text {
    font-size: 16px;
  }
  
  .pin-dots {
    gap: 12px;
  }
  
  .pin-dot {
    width: 14px;
    height: 14px;
  }
  
  .keypad-button {
    max-width: 70px;
    font-size: 22px;
  }
}
</style>