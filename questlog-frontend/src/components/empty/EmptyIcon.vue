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
      cn(
        'bg-muted text-muted-foreground flex h-20 w-20 items-center justify-center rounded-full',
        props.class
      )
    "
  >
    <slot />
  </div>
</template>
