<script setup lang="ts">
//login view component handles user authentication with username and password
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

//handle form submission and authenticate user
async function onSubmit(values: any) {
  try {
    //attempt to login user via auth store
    await login(values.username, values.password);
    toast.success("Logged in successfully!");
    //redirect to home on successful login
    router.push("/");
  } catch (error: any) {
    //display error message from backend or generic error
    toast.error(error.response?.data?.message || "Failed to login");
  }
}
</script>

<template>
  <div
    class="flex min-h-screen items-center justify-center bg-gradient-to-b from-black via-red-950 to-black py-12"
  >
    <Card class="dnd-card w-full max-w-md border-2 border-amber-700">
      <CardHeader class="border-b-2 border-amber-700 pb-4">
        <CardTitle class="text-3xl text-amber-400 font-serif tracking-widest">⚔ LOGIN</CardTitle>
        <CardDescription class="text-amber-100"
          >Enter your credentials to access your adventure</CardDescription
        >
      </CardHeader>
      <CardContent class="pt-6">
        <Form
          :validation-schema="toTypedSchema(loginSchema)"
          :initial-values="{ username: '', password: '' }"
          @submit="onSubmit"
          class="space-y-4"
        >
          <FormField
            name="username"
            label="Username"
            placeholder="Enter your username"
            class="bg-red-950 border-amber-700"
          />
          <FormField
            name="password"
            label="Password"
            type="password"
            placeholder="Enter your password"
            class="bg-red-950 border-amber-700"
          />
          <Button type="submit" class="w-full btn-animated btn-primary py-3 text-base font-serif">
            LOGIN
          </Button>
        </Form>
        <div class="mt-4 text-center text-sm text-amber-100">
          Don't have an account?
          <router-link
            to="/register"
            class="text-amber-400 hover:text-amber-300 underline font-serif"
            >Register</router-link
          >
        </div>
      </CardContent>
    </Card>
  </div>
</template>
