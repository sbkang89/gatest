<template>
  <div class="about">
    <div class="row">
      <div class="col-12">
        <div class="card shadow-sm">
          <div class="card-body">
            <h1 class="card-title display-5 mb-4">About 페이지</h1>
            <p class="card-text">
              이것은 Vue Router를 사용하여 생성된 About 페이지입니다.
            </p>
            <hr>
            <h3 class="mb-3">사용된 기술 스택</h3>
            <ul class="list-group list-group-flush">
              <li class="list-group-item">
                <strong>Vue 3</strong> - 최신 버전의 Vue.js 프레임워크
              </li>
              <li class="list-group-item">
                <strong>Bootstrap 5.3.3</strong> - 최신 버전의 Bootstrap CSS 프레임워크
              </li>
              <li class="list-group-item">
                <strong>Vue Router 4</strong> - Vue.js 공식 라우터
              </li>
              <li class="list-group-item">
                <strong>Vite</strong> - 빠른 빌드 도구
              </li>
            </ul>
            <div class="mt-4">
              <router-link to="/" class="btn btn-outline-primary">
                Home으로 돌아가기
              </router-link>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'About'
}
</script>

<style scoped>
.about {
  padding: 20px 0;
}
</style>
