<script setup lang="ts">
import type { HTMLAttributes } from "vue";
import type { RouteLocationRaw } from "vue-router";
import { RouterLink } from "vue-router";
import { type ButtonVariants, buttonVariants } from ".";
import { cn } from "@/lib/utils";

type Props = {
  to: RouteLocationRaw;
  variant?: ButtonVariants["variant"];
  size?: ButtonVariants["size"];
  class?: HTMLAttributes["class"];
};

const props = defineProps<Props>();
</script>

<template>
  <RouterLink :to="to" :class="cn(buttonVariants({ variant, size }), props.class)">
    <slot />
  </RouterLink>
</template>
