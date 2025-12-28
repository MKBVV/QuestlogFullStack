<script setup lang="ts">
//character detail view shows full character information and management options
import { onMounted, ref, computed } from "vue";
import { useRoute, useRouter, RouterLink } from "vue-router";
import charactersService from "@/services/characters";
import type { Character } from "@/types";
import axios from "axios";
import { useToast } from "vue-toastification";
import { Spinner } from "@/components/spinner";
import { Empty, EmptyHeader, EmptyTitle, EmptyDescription } from "@/components/empty";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/card";
import { Button } from "@/components/button";

const toast = useToast();
const route = useRoute();
const router = useRouter();
const id = computed(() => route.params.id as string);
const isLoading = ref(true);
const isDeleting = ref(false);
const character = ref<Character | null>(null);

//extract campaign label from campaign object which can be string or object with properties
function campaignLabel(campaign: any): string {
  if (!campaign) return "Unknown";
  if (typeof campaign === "string") return campaign;
  return campaign.title || campaign.id || "Unknown";
}

//delete character after user confirmation
async function deleteCharacter() {
  if (!confirm("Are you sure you want to delete this character? This cannot be undone.")) return;
  try {
    isDeleting.value = true;
    await charactersService.deleteCharacter(id.value);
    toast.success("Character deleted successfully");
    router.push("/characters");
  } catch (error) {
    if (axios.isAxiosError(error)) {
      toast.error(error.response?.data?.message || "Failed to delete character");
    } else {
      toast.error("Failed to delete character");
    }
  } finally {
    isDeleting.value = false;
  }
}

//load character details on component mount
onMounted(async () => {
  try {
    character.value = await charactersService.getCharacter(id.value);
  } catch (error) {
    //display error message; check for 401 auth errors specifically
    if (axios.isAxiosError(error)) {
      const msg =
        error.response?.status === 401
          ? "Please log in to view character"
          : error.response?.data?.message || "Failed to load character";
      toast.error(msg);
    } else {
      toast.error("Failed to load character");
    }
  } finally {
    isLoading.value = false;
  }
});
</script>

<template>
  <div class="container mx-auto p-6">
    <div class="flex items-center gap-2 mb-6">
      <Button variant="ghost" size="sm" @click="router.back()">← Back</Button>
      <h1 class="text-3xl font-bold">Character</h1>
    </div>

    <div v-if="isLoading" class="flex items-center justify-center py-20">
      <Spinner class="size-8" />
    </div>

    <div v-else>
      <div v-if="!character">
        <Empty>
          <EmptyHeader>
            <EmptyTitle>Character not found</EmptyTitle>
            <EmptyDescription>
              The requested character does not exist or requires login.
            </EmptyDescription>
          </EmptyHeader>
        </Empty>
      </div>

      <div v-else class="space-y-6">
        <div class="flex gap-2 mb-4">
          <Button @click="router.push(`/characters/${id}/edit`)">Edit</Button>
          <Button variant="destructive" :disabled="isDeleting" @click="deleteCharacter">
            {{ isDeleting ? "Deleting..." : "Delete" }}
          </Button>
        </div>
        <Card>
          <CardHeader>
            <CardTitle>{{ character.name }}</CardTitle>
          </CardHeader>
          <CardContent class="space-y-2 text-sm text-muted-foreground">
            <p>{{ character.race }} {{ character.class }} — Level {{ character.level }}</p>
            <p v-if="(character as any).player">
              Player:
              {{
                typeof (character as any).player === "string"
                  ? (character as any).player
                  : (character as any).player.username || (character as any).player.email
              }}
            </p>
            <p v-if="(character as any).campaign">
              Campaign:
              <RouterLink
                :to="`/campaigns/${typeof (character as any).campaign === 'string' ? (character as any).campaign : (character as any).campaign.id}`"
                class="text-primary hover:underline"
              >
                {{ campaignLabel((character as any).campaign) }}
              </RouterLink>
            </p>
            <p v-else>Campaign: Unknown</p>
          </CardContent>
        </Card>
      </div>
    </div>
  </div>
</template>
