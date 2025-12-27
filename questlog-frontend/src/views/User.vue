<script setup lang="ts">
import { useRouter } from "vue-router";
import { useToast } from "vue-toastification";
import { user, logout } from "@/stores/auth";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/card";
import { Button } from "@/components/button";
import { User as UserIcon } from "lucide-vue-next";

const router = useRouter();
const toast = useToast();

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
  <div class="container mx-auto py-8">
    <Card class="max-w-2xl mx-auto">
      <CardHeader>
        <div class="flex items-center gap-4">
          <div
            class="bg-muted text-muted-foreground flex h-16 w-16 items-center justify-center rounded-full"
          >
            <UserIcon :size="32" />
          </div>
          <div>
            <CardTitle>User Profile</CardTitle>
            <CardDescription>Manage your account information</CardDescription>
          </div>
        </div>
      </CardHeader>
      <CardContent class="space-y-6">
        <div v-if="user" class="space-y-4">
          <div>
            <h3 class="text-sm font-medium text-muted-foreground">Username</h3>
            <p class="text-lg">{{ user.username }}</p>
          </div>
          <div>
            <h3 class="text-sm font-medium text-muted-foreground">Email</h3>
            <p class="text-lg">{{ user.email }}</p>
          </div>
          <div>
            <h3 class="text-sm font-medium text-muted-foreground">Role</h3>
            <p class="text-lg capitalize">{{ user.role }}</p>
          </div>
          <div class="pt-4">
            <Button @click="handleLogout" variant="destructive">Logout</Button>
          </div>
        </div>
        <div v-else class="text-center text-muted-foreground">
          <p>No user information available</p>
        </div>
      </CardContent>
    </Card>
  </div>
</template>
