<script setup lang="ts">
defineOptions({
  name: 'GlobalFooter'
});
</script>

<template>
  <DarkModeContainer class="h-full flex-center">
    <span>Copyright MIT © {{ new Date().getFullYear() }}</span>
  </DarkModeContainer>
</template>

<style scoped></style>
