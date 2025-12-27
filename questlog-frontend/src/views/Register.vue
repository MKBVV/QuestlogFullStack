<script setup lang="ts">
import { Form, Field, type SubmissionHandler } from "vee-validate";
import { toTypedSchema } from "@vee-validate/zod";
import { useRouter } from "vue-router";
import { useToast } from "vue-toastification";
import { registerSchema, type RegisterInput } from "@/schemas/auth";
import { register } from "@/stores/auth";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/card";
import { Button } from "@/components/button";
import { FormField } from "@/components/formfield";
import { Label } from "@/components/label";

const router = useRouter();
const toast = useToast();

const onSubmit: SubmissionHandler<RegisterInput> = async (values) => {
  try {
    await register(values.username, values.email, values.password, values.role);
    toast.success("Registered successfully! You can now login.");
    router.push("/login");
  } catch (error: any) {
    toast.error(error.response?.data?.message || "Failed to register");
  }
};
</script>

<template>
  <div class="flex min-h-screen items-center justify-center">
    <Card class="w-full max-w-md">
      <CardHeader>
        <CardTitle>Register</CardTitle>
        <CardDescription>Create a new account to get started</CardDescription>
      </CardHeader>
      <CardContent>
        <Form
          :validation-schema="toTypedSchema(registerSchema)"
          :initial-values="{
            username: '',
            email: '',
            password: '',
            confirmPassword: '',
            role: 'player',
          }"
          @submit="onSubmit as any"
          class="space-y-4"
        >
          <FormField name="username" label="Username" placeholder="Choose a username" />
          <FormField name="email" label="Email" type="email" placeholder="Enter your email" />
          <Field v-slot="{ field, errorMessage }" name="role">
            <div class="space-y-2">
              <Label for="role">Role</Label>
              <select
                id="role"
                v-bind="field"
                class="border-input h-9 w-full rounded-md border bg-transparent px-3 py-1 text-base shadow-xs outline-none transition-[color,box-shadow] focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px] md:text-sm"
              >
                <option value="player">Player</option>
                <option value="dm">Dungeon Master</option>
              </select>
              <p v-if="errorMessage" class="text-destructive text-sm">{{ errorMessage }}</p>
            </div>
          </Field>
          <FormField
            name="password"
            label="Password"
            type="password"
            placeholder="Choose a password"
          />
          <FormField
            name="confirmPassword"
            label="Confirm Password"
            type="password"
            placeholder="Confirm your password"
          />
          <Button type="submit" class="w-full">Register</Button>
        </Form>
        <div class="mt-4 text-center text-sm">
          Already have an account?
          <router-link to="/login" class="text-primary underline">Login</router-link>
        </div>
      </CardContent>
    </Card>
  </div>
</template>
