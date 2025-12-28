<script setup lang="ts">
//register view component allows users to create new accounts with validation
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

//handle form submission and create new user account
const onSubmit: SubmissionHandler<RegisterInput> = async (values) => {
  try {
    //attempt to register user with validated inputs
    await register(values.username, values.email, values.password, values.role);
    toast.success("Registered successfully! You can now login.");
    //redirect to login after successful registration
    router.push("/login");
  } catch (error: any) {
    //display error message from backend or generic error
    toast.error(error.response?.data?.message || "Failed to register");
  }
};
</script>

<template>
  <div
    class="flex min-h-screen items-center justify-center bg-gradient-to-b from-black via-red-950 to-black py-12"
  >
    <Card class="dnd-card w-full max-w-md border-2 border-amber-700">
      <CardHeader class="border-b-2 border-amber-700 pb-4">
        <CardTitle class="text-3xl text-amber-400 font-serif tracking-widest">⚔ REGISTER</CardTitle>
        <CardDescription class="text-amber-100"
          >Create a new account to begin your adventure</CardDescription
        >
      </CardHeader>
      <CardContent class="pt-6">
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
          <FormField
            name="username"
            label="Username"
            placeholder="Choose a username"
            class="bg-red-950 border-amber-700"
          />
          <FormField
            name="email"
            label="Email"
            type="email"
            placeholder="Enter your email"
            class="bg-red-950 border-amber-700"
          />
          <Field v-slot="{ field, errorMessage }" name="role">
            <div class="space-y-2">
              <Label for="role" class="text-amber-400 font-serif">Role</Label>
              <select
                id="role"
                v-bind="field"
                class="border-2 border-amber-700 h-9 w-full rounded-sm bg-red-950 px-3 py-1 text-base text-amber-100 outline-none transition-all focus:border-amber-400 focus:shadow-lg md:text-sm"
              >
                <option value="player" class="bg-red-900">Player</option>
                <option value="dm" class="bg-red-900">Dungeon Master</option>
              </select>
              <p v-if="errorMessage" class="text-red-400 text-sm">{{ errorMessage }}</p>
            </div>
          </Field>
          <FormField
            name="password"
            label="Password"
            type="password"
            placeholder="Choose a password"
            class="bg-red-950 border-amber-700"
          />
          <FormField
            name="confirmPassword"
            label="Confirm Password"
            type="password"
            placeholder="Confirm your password"
            class="bg-red-950 border-amber-700"
          />
          <Button type="submit" class="w-full btn-animated btn-primary py-3 text-base font-serif">
            REGISTER
          </Button>
        </Form>
        <div class="mt-4 text-center text-sm text-amber-100">
          Already have an account?
          <router-link to="/login" class="text-amber-400 hover:text-amber-300 underline font-serif"
            >Login</router-link
          >
        </div>
      </CardContent>
    </Card>
  </div>
</template>
