<script setup lang="ts">
import { Skeleton } from "@/components/skeleton";
</script>

<template>
  <div class="space-y-4">
    <div v-for="i in 3" :key="i" class="space-y-3">
      <!-- Title skeleton -->
      <Skeleton class="h-6 w-3/4" />
      <!-- Description skeleton -->
      <Skeleton class="h-4 w-full" />
      <Skeleton class="h-4 w-2/3" />
      <!-- Action buttons skeleton -->
      <div class="flex gap-2 pt-2">
        <Skeleton class="h-9 w-20" />
        <Skeleton class="h-9 w-20" />
      </div>
    </div>
  </div>
</template>
