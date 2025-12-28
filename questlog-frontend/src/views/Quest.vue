<script setup lang="ts">
//quest detail view shows complete quest information and management options for creator
import { onMounted, ref, computed } from "vue";
import { useRoute, useRouter, RouterLink } from "vue-router";
import questsService from "@/services/quests";
import { user } from "@/stores/auth";
import type { Quest } from "@/types";
import axios from "axios";
import { useToast } from "vue-toastification";
import { Spinner } from "@/components/spinner";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/card";
import { Button } from "@/components/button";
import { ArrowLeft } from "lucide-vue-next";
import { Empty, EmptyHeader, EmptyTitle, EmptyDescription } from "@/components/empty";

const route = useRoute();
const router = useRouter();
const toast = useToast();
const id = computed(() => String(route.params.id));
const isLoading = ref(true);
const isDeleting = ref(false);
const quest = ref<Quest | null>(null);

//check if current logged in user is the creator of this quest
const isCurrentUserCreator = computed(() => {
  if (!quest.value || !user.value) return false;
  const creatorId =
    typeof quest.value.createdBy === "string" ? quest.value.createdBy : quest.value.createdBy?.id;
  return user.value.id === creatorId;
});

//load quest details on component mount
onMounted(async () => {
  try {
    quest.value = await questsService.getQuest(id.value);
  } catch (error) {
    if (axios.isAxiosError(error)) {
      toast.error(error.response?.data?.message || "Failed to load quest");
    } else {
      toast.error("Failed to load quest");
    }
  } finally {
    isLoading.value = false;
  }
});

//extract campaign label from campaign object which can be string or object with properties
function campaignLabel(campaign: any): string {
  if (!campaign) return "Unknown";
  if (typeof campaign === "string") return campaign;
  return campaign.title || "Unknown";
}

//extract creator label from creator object which can be string or object with properties
function creatorLabel(creator: any): string {
  if (!creator) return "Unknown";
  if (typeof creator === "string") return creator;
  return creator.username || creator.email || "Unknown";
}

//delete quest after user confirmation
async function deleteQuest() {
  if (!confirm("Are you sure you want to delete this quest? This cannot be undone.")) return;
  try {
    isDeleting.value = true;
    await questsService.deleteQuest(id.value);
    toast.success("Quest deleted successfully");
    router.push("/quests");
  } catch (error) {
    if (axios.isAxiosError(error)) {
      toast.error(error.response?.data?.message || "Failed to delete quest");
    } else {
      toast.error("Failed to delete quest");
    }
  } finally {
    isDeleting.value = false;
  }
}
</script>

<template>
  <div class="container mx-auto p-6">
    <div v-if="isLoading" class="flex items-center justify-center py-20">
      <Spinner class="size-8" />
    </div>
    <div v-else>
      <div class="mb-6">
        <Button variant="ghost">
          <RouterLink to="/quests" class="flex items-center gap-2"
            ><ArrowLeft />Back to Quests</RouterLink
          >
        </Button>
      </div>

      <Card v-if="quest">
        <CardHeader>
          <div class="flex items-center justify-between">
            <div class="flex items-center gap-4">
              <h2 class="text-2xl font-bold">{{ quest.title }}</h2>
              <span
                class="text-xs px-2 py-1 rounded-full border"
                :class="
                  quest.status === 'active'
                    ? 'border-blue-500 text-blue-500'
                    : 'border-green-500 text-green-500'
                "
              >
                {{ quest.status }}
              </span>
            </div>
            <div class="flex gap-2">
              <Button v-if="isCurrentUserCreator" @click="router.push(`/quests/${id}/edit`)"
                >Edit</Button
              >
              <Button
                v-if="isCurrentUserCreator"
                variant="destructive"
                :disabled="isDeleting"
                @click="deleteQuest"
              >
                {{ isDeleting ? "Deleting..." : "Delete" }}
              </Button>
            </div>
          </div>
        </CardHeader>
        <CardContent class="space-y-4">
          <div>
            <h3 class="text-sm font-medium text-muted-foreground">Description</h3>
            <p>{{ quest.description || "No description provided." }}</p>
          </div>
          <div>
            <h3 class="text-sm font-medium text-muted-foreground">Campaign</h3>
            <p>
              <template
                v-if="(quest as any).campaign && typeof (quest as any).campaign !== 'string'"
              >
                <RouterLink
                  class="hover:underline"
                  :to="`/campaigns/${(quest as any).campaign.id}`"
                >
                  {{ campaignLabel((quest as any).campaign) }}
                </RouterLink>
              </template>
              <template v-else>
                {{ campaignLabel((quest as any).campaign) }}
              </template>
            </p>
          </div>
        </CardContent>
      </Card>

      <Card v-else>
        <CardContent>
          <Empty>
            <EmptyHeader>
              <EmptyTitle>Quest does not exist</EmptyTitle>
              <EmptyDescription>Select a valid quest to view details.</EmptyDescription>
            </EmptyHeader>
          </Empty>
        </CardContent>
      </Card>
    </div>
  </div>
</template>
