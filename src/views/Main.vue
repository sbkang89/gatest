<template>
  <v-app>
    <v-navigation-drawer
      v-model="drawer"
      temporary
      location="left"
    >
      <v-list>
        <v-list-item
          prepend-avatar="https://randomuser.me/api/portraits/men/1.jpg"
          title="홍길동"
          subtitle="hong@example.com"
        ></v-list-item>
      </v-list>

      <v-divider></v-divider>

      <v-list density="compact" nav>
        <v-list-item
          prepend-icon="mdi-account"
          title="내 정보"
          value="profile"
        ></v-list-item>
        <v-list-item
          prepend-icon="mdi-cog"
          title="설정"
          value="settings"
        ></v-list-item>
        <v-list-item
          prepend-icon="mdi-logout"
          title="로그아웃"
          value="logout"
          @click="handleLogout"
        ></v-list-item>
      </v-list>
    </v-navigation-drawer>

    <v-main class="main-page">
      <v-app-bar :elevation="0" density="compact" style="background-color: #f5f5f5;">
        <v-app-bar-title style="font-size: 1rem; font-weight: 700;"><span class="user-name-text">홍길동</span>님</v-app-bar-title>
        <template v-slot:append>
          <v-icon icon="mdi-magnify"></v-icon>
          <v-app-bar-nav-icon @click.stop="drawer = !drawer"></v-app-bar-nav-icon>
        </template>
      </v-app-bar>

      

      <!-- 공지사항 섹션 -->
      <div class="notice-section">
        <v-card
          rounded="lg"
          min-height="200px"
          style="box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);"
         
        >
          <v-card-title class="d-flex justify-space-between align-center">
            <span>공지사항</span>
            <v-icon>mdi-chevron-right</v-icon>
          </v-card-title>
          <v-card-item class="py-1">
            공지사항1
          </v-card-item>
          <v-card-item class="py-1">
            공지사항1
          </v-card-item>
        </v-card>
      </div>

      <!-- 메인 메뉴 그리드 -->
      <div class="menu-grid">
        <div 
          v-for="(menu, index) in menuItems" 
          :key="index"
          class="menu-item"
          :class="{ 'add-menu': menu.isAdd }"
          @click="handleMenuClick(menu)"
        >
          <div class="menu-icon-wrapper">
            <v-icon 
              v-if="menu.icon" 
              :color="menu.iconColor"
              size="48"
            >
              {{ menu.icon }}
            </v-icon>
            <span v-else class="add-icon">+</span>
          </div>
          <div class="menu-label">{{ menu.label }}</div>
        </div>
      </div>

      <!-- 하단 네비게이션 바 -->
      <div class="bottom-nav">
        <div 
          v-for="(nav, index) in navItems" 
          :key="index"
          class="nav-item"
          :class="{ 'active': nav.active }"
          @click="handleNavClick(nav)"
        >
          <v-icon :color="nav.active ? 'var(--base-color)' : '#757575'" size="24">
            {{ nav.icon }}
          </v-icon>
          <span class="nav-label">{{ nav.label }}</span>
        </div>
      </div>
    </v-main>
  </v-app>
</template>

<script>
export default {
  name: 'Main',
  data() {
    return {
      drawer: false,
      menuItems: [
        { label: '장기 계약조회', icon: 'mdi-shield-check', iconColor: '#2196F3' },
        { label: '자동차 계약조회', icon: 'mdi-car', iconColor: '#F44336' },
        { label: '일반 계약조회', icon: 'mdi-home', iconColor: '#F44336' },
        { label: '당월 실적조회', icon: 'mdi-clipboard-check', iconColor: '#4CAF50' },
        { label: '소득명세', icon: 'mdi-file-document', iconColor: '#757575' },
        { label: '개인정보 이용동의', icon: 'mdi-file-check', iconColor: '#4CAF50' },
        { label: '긴급출동', icon: 'mdi-alert', iconColor: '#F44336' },
        { label: 'Recruiting', icon: 'mdi-calendar-search', iconColor: '#757575' },
        { label: '메뉴추가', isAdd: true }
      ],
      navItems: [
        { label: '홈', icon: 'mdi-home', active: true },
        { label: '상품비교', icon: 'mdi-file-compare', active: false },
        { label: 'MY', icon: 'mdi-account', active: false },
        { label: '설정', icon: 'mdi-cog', active: false }
      ]
    }
  },
  methods: {
    handleMenuClick(menu) {
      console.log('Menu clicked:', menu.label)
      // 여기에 각 메뉴 클릭 시 동작 추가
    },
    handleNavClick(nav) {
      // 네비게이션 활성화 상태 변경
      this.navItems.forEach(item => {
        item.active = item.label === nav.label
      })
      console.log('Nav clicked:', nav.label)
      // 여기에 각 네비게이션 클릭 시 동작 추가
    },
    handleLogout() {
      // 로그아웃 처리
      console.log('Logout clicked')
      this.drawer = false
      // 여기에 로그아웃 로직 추가
      // 예: this.$router.push('/login')
    }
  }
}
</script>

<style scoped>
.main-page {
  background-color: #f5f5f5;
  min-height: 100vh;
  padding-bottom: 80px;
}

.user-name-text {
  text-decoration: underline;
  text-underline-offset: 4px;  
}


/* 공지사항 섹션 */
.notice-section {
  padding: 16px 20px; 
}

.notice-card {
  background-color: #ffffff;
  border-radius: 12px;
  padding: 16px 20px;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
}

.notice-content {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.notice-title {
  font-size: 16px;
  font-weight: 600;
  color: #333;
}

.notice-arrow {
  color: #757575;
}

/* 메인 메뉴 그리드 */
.menu-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 12px;
  padding: 16px 20px;
}

.menu-item {
  background-color: #ffffff;
  border-radius: 12px;
  padding: 20px 12px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
  transition: all 0.2s ease;
  min-height: 120px;
}

.menu-item:active {
  transform: scale(0.95);
  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.1);
}

.menu-item.add-menu {
  background-color: #f5f5f5;
}

.menu-icon-wrapper {
  margin-bottom: 8px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.add-icon {
  font-size: 48px;
  font-weight: 300;
  color: #333;
}

.menu-label {
  font-size: 13px;
  font-weight: 500;
  color: #333;
  text-align: center;
  line-height: 1.3;
}

/* 하단 네비게이션 바 */
.bottom-nav {
  position: fixed;
  bottom: 0;
  left: 0;
  right: 0;
  display: flex;
  justify-content: space-around;
  align-items: center;
  background-color: #ffffff;
  padding: 8px 0;
  box-shadow: 0 -2px 8px rgba(0, 0, 0, 0.1);
  z-index: 1000;
}

.nav-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 4px;
  cursor: pointer;
  padding: 8px 16px;
  transition: all 0.2s ease;
}

.nav-item.active .nav-label {
  color: var(--base-color);
  font-weight: 600;
}

.nav-label {
  font-size: 12px;
  color: #757575;
  font-weight: 500;
}

/* 모바일 최적화 */
@media (max-width: 600px) {
  .menu-item {
    min-height: 100px;
    padding: 16px 8px;
  }
  
  .menu-label {
    font-size: 12px;
  }
}
</style>
