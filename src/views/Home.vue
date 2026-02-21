<template>
  <div class="home">
    <div class="row">
      <div class="col-12">
        <div class="card shadow-sm">
          <div class="card-body text-center py-5">
            <h1 class="card-title display-4 mb-4">환영합니다!</h1>
            <p class="card-text lead mb-4">
              Vue3 + Bootstrap 최신 버전 + Router로 구성된 앱입니다.
            </p>
            <router-link to="/about" class="btn btn-primary btn-lg">
              About 페이지로 이동
            </router-link>
          </div>
        </div>
      </div>
    </div>

    <div class="row mt-4">
      <div class="col-md-4 mb-4">
        <div class="card h-100">
          <div class="card-body">
            <h5 class="card-title">Vue 3</h5>
            <p class="card-text">
              최신 Vue 3 Composition API를 사용하여 구축되었습니다.
            </p>
          </div>
        </div>
      </div>
      <div class="col-md-4 mb-4">
        <div class="card h-100">
          <div class="card-body">
            <h5 class="card-title">Bootstrap 5</h5>
            <p class="card-text">
              Bootstrap 최신 버전으로 반응형 UI를 제공합니다.
            </p>
          </div>
        </div>
      </div>
      <div class="col-md-4 mb-4">
        <div class="card h-100">
          <div class="card-body">
            <h5 class="card-title">Vue Router</h5>
            <p class="card-text">
              Vue Router로 SPA 라우팅을 구현했습니다.
            </p>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'Home'
}
</script>

<style scoped>
.home {
  padding: 20px 0;
}
</style>
