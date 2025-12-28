<script setup lang="ts">
//user profile view displays current user information and logout functionality
import { useRouter } from "vue-router";
import { useToast } from "vue-toastification";
import { user, logout } from "@/stores/auth";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/card";
import { Button } from "@/components/button";
import { User as UserIcon } from "lucide-vue-next";

const router = useRouter();
const toast = useToast();

//logout user and clear session
async function handleLogout() {
  try {
    await logout();
    toast.success("Logged out successfully");
    router.push("/login");
  } catch (error: any) {
    toast.error(error.response?.data?.message || "Failed to logout");
  }
}
</script>

<template>
  <div class="min-h-screen bg-gradient-to-b from-black via-red-950 to-black">
    <div class="container mx-auto py-8 px-6">
      <h1 class="text-4xl font-bold mb-8 text-amber-400 font-serif tracking-widest">
        ⚔ USER PROFILE
      </h1>

      <Card class="max-w-2xl mx-auto dnd-card">
        <CardHeader class="border-b-2 border-amber-700">
          <div class="flex items-center gap-4">
            <div
              class="bg-amber-900 border-2 border-amber-700 text-amber-400 flex h-16 w-16 items-center justify-center rounded-full"
            >
              <UserIcon :size="32" />
            </div>
            <div>
              <CardTitle class="text-amber-400 font-serif text-2xl">USER PROFILE</CardTitle>
              <CardDescription class="text-amber-100"
                >Manage your adventurer's information</CardDescription
              >
            </div>
          </div>
        </CardHeader>
        <CardContent class="space-y-6 pt-6">
          <div v-if="user" class="space-y-6">
            <div class="dnd-card p-4 border-2 border-amber-700">
              <h3 class="text-sm font-serif uppercase text-amber-400 tracking-wide mb-2">
                Username
              </h3>
              <p class="text-xl text-amber-100 font-serif">{{ user.username }}</p>
            </div>
            <div class="dnd-card p-4 border-2 border-amber-700">
              <h3 class="text-sm font-serif uppercase text-amber-400 tracking-wide mb-2">Email</h3>
              <p class="text-xl text-amber-100 font-serif">{{ user.email }}</p>
            </div>
            <div class="dnd-card p-4 border-2 border-amber-700">
              <h3 class="text-sm font-serif uppercase text-amber-400 tracking-wide mb-2">Role</h3>
              <p class="text-xl text-amber-100 font-serif capitalize">{{ user.role }}</p>
            </div>
            <div class="pt-4">
              <Button
                @click="handleLogout"
                class="btn-danger btn-animated font-serif uppercase w-full py-3"
              >
                🚪 LOGOUT
              </Button>
            </div>
          </div>
          <div v-else class="text-center text-amber-100 py-8">
            <p class="font-serif text-lg">No adventurer information available</p>
          </div>
        </CardContent>
      </Card>
    </div>
  </div>
</template>
