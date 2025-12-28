<script setup lang="ts">
import { ref, onMounted } from "vue";
import { useRouter } from "vue-router";
import campaignsService from "@/services/campaigns";
import type { Campaign } from "@/types";
import axios from "axios";
import { useToast } from "vue-toastification";
import { D20Spinner } from "@/components/spinner";
import { SkeletonCard } from "@/components/skeleton";
import { Empty, EmptyHeader, EmptyTitle, EmptyDescription } from "@/components/empty";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/card";
import { Button } from "@/components/button";
import { RouterLink } from "vue-router";

const toast = useToast();
const router = useRouter();
const isLoading = ref(true);
const campaigns = ref<Campaign[]>([]);

onMounted(async () => {
  try {
    campaigns.value = await campaignsService.getAllCampaigns();
  } catch (error) {
    if (axios.isAxiosError(error)) {
      toast.error(error.response?.data?.message || "Failed to load campaigns");
    } else {
      toast.error("Failed to load campaigns");
    }
  } finally {
    isLoading.value = false;
  }
});

function userLabel(user: any): string {
  if (!user) return "Unknown";
  if (typeof user === "string") return user;
  return user.username || user.email || "Unknown";
}

function questCount(campaign: Campaign): number {
  return ((campaign as any).quests || []).length;
}
</script>

<template>
  <div class="container mx-auto p-6">
    <div class="flex items-center justify-between mb-6">
      <h1 class="text-3xl font-bold">Campaigns</h1>
      <Button @click="router.push('/campaigns/new')">+ New Campaign</Button>
    </div>

    <div v-if="isLoading" class="flex items-center justify-center py-20">
      <D20Spinner />
    </div>

    <div v-else-if="campaigns.length === 0">
      <Empty>
        <EmptyHeader>
          <EmptyTitle>No campaigns yet</EmptyTitle>
          <EmptyDescription>
            There are no campaigns to display. Create one as a DM.
          </EmptyDescription>
        </EmptyHeader>
      </Empty>
    </div>

    <div v-else class="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <Card v-for="c in campaigns" :key="c.id">
          <CardHeader>
            <CardTitle>
              <RouterLink :to="`/campaigns/${c.id}`" class="hover:underline">{{
                c.title
              }}</RouterLink>
            </CardTitle>
          </CardHeader>
          <CardContent class="text-sm text-muted-foreground space-y-2">
            <p v-if="c.description" class="line-clamp-3">{{ c.description }}</p>
            <p>DM: {{ userLabel((c as any).dm) }}</p>
            <p>Players: {{ ((c as any).players || []).length }} · Quests: {{ questCount(c) }}</p>
          </CardContent>
        </Card>
      </div>
    </div>
  </div>
</template>
