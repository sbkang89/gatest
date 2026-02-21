import { createApp } from 'vue'
import { createVuetify } from 'vuetify'
import * as components from 'vuetify/components'
import * as directives from 'vuetify/directives'
import 'vuetify/styles'
import '@mdi/font/css/materialdesignicons.css'
import './assets/styles/variables.css'
import App from './App.vue'
import router from './router'
import { baseColor, themeColors } from './config/colors.js'

const vuetify = createVuetify({
  components,
  directives,
  theme: {
    defaultTheme: 'light',
    themes: {
      light: {
        colors: themeColors,
      },
    },
  },
  defaults: {
    global: {
      ripple: false,
    },
  },
})

// Vuetify의 기본 폰트를 나눔스퀘어라운드로 설정
const style = document.createElement('style')
style.textContent = `
  .v-application {
    font-family: 'NanumSquareRound', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif !important;
  }
  .v-application * {
    font-family: 'NanumSquareRound', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif !important;
  }
`
document.head.appendChild(style)

const app = createApp(App)

// 글로벌 속성으로 baseColor 추가
app.config.globalProperties.$baseColor = baseColor

app.use(vuetify)
app.use(router)

app.mount('#app')
