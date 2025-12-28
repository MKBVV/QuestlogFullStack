<script setup lang="ts">
//campaigns list view displays all campaigns created by and assigned to the user
import { ref, onMounted } from "vue";
import { useRouter } from "vue-router";
import campaignsService from "@/services/campaigns";
import type { Campaign } from "@/types";
import axios from "axios";
import { useToast } from "vue-toastification";
import { LoadingSpinner } from "@/components/spinner";
import { Empty, EmptyHeader, EmptyTitle, EmptyDescription } from "@/components/empty";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/card";
import { Button } from "@/components/button";
import { RouterLink } from "vue-router";

const toast = useToast();
const router = useRouter();
const isLoading = ref(true);
const campaigns = ref<Campaign[]>([]);

//fetch all campaigns on component mount
onMounted(async () => {
  try {
    campaigns.value = await campaignsService.getAllCampaigns();
  } catch (error) {
    //display error message if campaign fetch fails
    if (axios.isAxiosError(error)) {
      toast.error(error.response?.data?.message || "Failed to load campaigns");
    } else {
      toast.error("Failed to load campaigns");
    }
  } finally {
    isLoading.value = false;
  }
});

//extract user label from user object which can be string or object with properties
function userLabel(user: any): string {
  if (!user) return "Unknown";
  if (typeof user === "string") return user;
  return user.username || user.email || "Unknown";
}

//count the number of quests in a campaign
function questCount(campaign: Campaign): number {
  return ((campaign as any).quests || []).length;
}
</script>

<template>
  <div class="min-h-screen bg-gradient-to-b from-black via-red-950 to-black">
    <div class="container mx-auto p-6">
      <div class="flex items-center justify-between mb-6">
        <h1 class="text-4xl font-bold text-amber-400 font-serif tracking-widest">⚔ CAMPAIGNS</h1>
        <Button @click="router.push('/campaigns/new')" class="btn-animated btn-primary">
          + NEW CAMPAIGN
        </Button>
      </div>

      <div v-if="isLoading" class="flex items-center justify-center py-20">
        <LoadingSpinner />
      </div>

      <div v-else-if="campaigns.length === 0">
        <Empty>
          <EmptyHeader>
            <EmptyTitle class="text-amber-400 font-serif">No Campaigns Yet</EmptyTitle>
            <EmptyDescription class="text-amber-100">
              There are no campaigns to display. Create one as a Dungeon Master.
            </EmptyDescription>
          </EmptyHeader>
        </Empty>
      </div>

      <div v-else class="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <Card
          v-for="c in campaigns"
          :key="c.id"
          class="dnd-card fade-in-up hover:shadow-xl transition-all"
        >
          <CardHeader>
            <CardTitle class="text-amber-400 font-serif">
              <RouterLink :to="`/campaigns/${c.id}`" class="hover:text-amber-300 transition-colors">
                {{ c.title }}
              </RouterLink>
            </CardTitle>
          </CardHeader>
          <CardContent class="text-sm text-amber-100 space-y-2">
            <p v-if="c.description" class="line-clamp-3">{{ c.description }}</p>
            <p class="text-amber-200">
              DM: <span class="text-amber-400">{{ userLabel((c as any).dm) }}</span>
            </p>
            <p class="text-amber-200">
              Players: <span class="text-amber-400">{{ ((c as any).players || []).length }}</span> ·
              Quests: <span class="text-amber-400">{{ questCount(c) }}</span>
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  </div>
</template>
