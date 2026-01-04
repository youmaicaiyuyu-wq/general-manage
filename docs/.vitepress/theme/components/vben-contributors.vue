<script setup lang="ts"></script>

<template>
  <div class="vp-doc general-contributors">
    <p>Contributors</p>
    <a href="https://github.com/generaljs/vue-general-manage/graphs/contributors">
      <img
        alt="Contributors"
        src="https://opencollective.com/generaljs/contributors.svg?button=false"
      />
    </a>
  </div>
</template>

<style scoped>
.general-contributors {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding-top: 60px;

  p {
    margin-bottom: 50px;
    font-size: 30px;
    font-weight: 700;
  }
}
</style>
