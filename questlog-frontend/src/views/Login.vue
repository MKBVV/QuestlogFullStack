<script setup lang="ts">
import { Form } from "vee-validate";
import { toTypedSchema } from "@vee-validate/zod";
import { useRouter } from "vue-router";
import { useToast } from "vue-toastification";
import { loginSchema } from "@/schemas/auth";
import { login } from "@/stores/auth";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/card";
import { Button } from "@/components/button";
import { FormField } from "@/components/formfield";

const router = useRouter();
const toast = useToast();

async function onSubmit(values: any) {
  try {
    await login(values.username, values.password);
    toast.success("Logged in successfully!");
    router.push("/");
  } catch (error: any) {
    toast.error(error.response?.data?.message || "Failed to login");
  }
}
</script>

<template>
  <div class="flex min-h-screen items-center justify-center">
    <Card class="w-full max-w-md">
      <CardHeader>
        <CardTitle>Login</CardTitle>
        <CardDescription>Enter your credentials to access your account</CardDescription>
      </CardHeader>
      <CardContent>
        <Form
          :validation-schema="toTypedSchema(loginSchema)"
          :initial-values="{ username: '', password: '' }"
          @submit="onSubmit"
          class="space-y-4"
        >
          <FormField name="username" label="Username" placeholder="Enter your username" />
          <FormField
            name="password"
            label="Password"
            type="password"
            placeholder="Enter your password"
          />
          <Button type="submit" class="w-full">Login</Button>
        </Form>
        <div class="mt-4 text-center text-sm">
          Don't have an account?
          <router-link to="/register" class="text-primary underline">Register</router-link>
        </div>
      </CardContent>
    </Card>
  </div>
</template>
