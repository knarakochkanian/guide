<template>
  <div class="pagination">
    <button 
      @click="$emit('prev-page')"
      :disabled="currentPage === 1"
    >
      Назад
    </button>
    <span class="pagination-info">
      Страница {{ currentPage }} из {{ totalPages }}
    </span>
    <button 
      @click="$emit('next-page')"
      :disabled="currentPage === totalPages"
    >
      Вперед
    </button>
  </div>
</template>

<script setup lang="ts">
interface Props {
  currentPage: number
  totalPages: number
}

defineProps<Props>()
defineEmits<{
  'prev-page': []
  'next-page': []
}>()
</script>
