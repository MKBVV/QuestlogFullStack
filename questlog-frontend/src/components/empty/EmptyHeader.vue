<script setup lang="ts">
import type { HTMLAttributes } from "vue";
import { cn } from "@/lib/utils";

const props = defineProps<{
  class?: HTMLAttributes["class"];
}>();
</script>

<template>
  <div
    :class="
      cn('mx-auto flex max-w-[420px] flex-col items-center justify-center text-center', props.class)
    "
  >
    <slot />
  </div>
</template>
