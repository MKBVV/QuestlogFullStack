<script setup lang="ts">
import { ref } from "vue";

const isRolling = ref(true);
</script>

<template>
  <div class="flex flex-col items-center justify-center gap-4">
    <!-- D20 Dice with rolling animation -->
    <div class="relative h-20 w-20 perspective" :class="{ 'animate-spin': isRolling }">
      <!-- D20 shape approximation with transform -->
      <div
        class="absolute inset-0 flex items-center justify-center rounded-lg bg-gradient-to-br from-blue-600 to-blue-800 text-2xl font-bold text-white shadow-lg"
        style="transform: rotateX(20deg) rotateY(20deg)"
      >
        d20
      </div>
    </div>
    <p class="text-sm text-muted-foreground">Loading...</p>
  </div>
</template>
