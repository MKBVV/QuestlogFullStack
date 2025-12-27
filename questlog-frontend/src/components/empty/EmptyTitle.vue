<script setup lang="ts">
import type { HTMLAttributes } from "vue";
import { cn } from "@/lib/utils";

const props = defineProps<{
  class?: HTMLAttributes["class"];
}>();
</script>

<template>
  <h3 :class="cn('mt-4 text-lg font-semibold', props.class)">
    <slot />
  </h3>
</template>
