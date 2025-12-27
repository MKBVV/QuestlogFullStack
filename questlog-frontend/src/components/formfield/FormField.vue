<script setup lang="ts">
import type { HTMLAttributes } from "vue";
import { Field } from "vee-validate";
import { cn } from "@/lib/utils";
import { Label } from "@/components/label";
import { Input } from "@/components/input";

const props = defineProps<{
  name: string;
  label: string;
  type?: string;
  placeholder?: string;
  class?: HTMLAttributes["class"];
}>();
</script>

<template>
  <Field v-slot="{ field, errorMessage }" :name="name">
    <div :class="cn('space-y-2', props.class)">
      <Label :for="name">{{ label }}</Label>
      <Input
        :id="name"
        v-bind="field"
        :type="type || 'text'"
        :placeholder="placeholder"
        :aria-invalid="!!errorMessage"
      />
      <p v-if="errorMessage" class="text-destructive text-sm">
        {{ errorMessage }}
      </p>
    </div>
  </Field>
</template>
