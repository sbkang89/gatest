<template>
  <v-app>
    <v-main>
      <div class="login-page">
        <v-container>
          <v-row justify="center">
            <v-col cols="12" sm="10" md="8" lg="6" xl="4">
              <v-card class="login-card" elevation="0">
                <v-card-title class="text-center pa-6">
                  <span class="text-h5">여기는 에이원로고 들어갈 자리임</span>
                </v-card-title>
                
                <v-card-text>
                  <v-form @submit.prevent="onSubmit" v-if="show" class="mb-2">
                    <v-text-field
                      v-model="form.id"
                      label="사원번호 또는 휴대폰번호"
                      variant="underlined"
                      clearable     
                      class="mb-2"
                    />

                    <v-text-field
                      v-model="form.password"
                      label="비밀번호"
                      type="password"
                      variant="underlined"
                      clearable
                      class="mb-2"    
                    />

                    <v-text-field
                      v-model="form.birthday"
                      label="생년월일"
                      variant="underlined"  
                      class="mb-8"
                    />

                    <v-btn
                      type="submit"
                      color="primary"
                      block
                      size="large"
                      class="mt-10 rounded-0"
                    >
                      로그인
                    </v-btn>
                  </v-form>
                  <div class="text-center text-primary">
                    * 최초등록 이후 간편로그인 가능합니다.
                  </div>
                </v-card-text>
             
              </v-card>
            </v-col>
          </v-row>
        </v-container>
      </div>
    </v-main>
  </v-app>
</template>

<script>
export default {
  name: 'Login',
  data() {
    return {
      form: {
        id: '',
        password: '',
        birthday: '',
      },
      show: true
    }
  },
  methods: {
    onSubmit(event) {
      event.preventDefault()
      this.$router.push('/newpin')
    },
    onReset(event) {
      event.preventDefault()
      // Reset our form values
      this.form.id = ''
      this.form.password = ''
      this.form.birthday = ''
      // Trick to reset/clear native browser form validation state
      this.show = false
      this.$nextTick(() => {
        this.show = true
      })
    }
  }
}
</script>

<style scoped>
.login-page {
  padding: 40px 20px;
  min-height: 100vh;
  display: flex;
  
}

.login-card {
  margin: 0 auto;
  max-width: 450px;
}

/* v-text-field underlined variant 색상을 baseColor로 변경 */
:deep(.v-field--variant-outlined .v-field__outline),
:deep(.v-field--variant-underlined .v-field__outline) {
  color: var(--base-color) !important;
}

:deep(.v-field--variant-underlined .v-field__outline__start),
:deep(.v-field--variant-underlined .v-field__outline__notch),
:deep(.v-field--variant-underlined .v-field__outline__end) {
  border-color: var(--base-color) !important;
}

:deep(.v-field--focused .v-field__outline) {
  border-color: var(--base-color) !important;
}

:deep(.v-label--active) {
  color: var(--base-color) !important;
}

/* v-input__details 숨기기 */
:deep(.v-input__details) {
  display: none !important;
}
</style>