<script setup lang="ts">
import { ref } from "vue";
import campaignsService from "@/services/campaigns";

const testResult = ref<string>("");
const isLoading = ref(false);

const testAPI = async () => {
  isLoading.value = true;
  testResult.value = "Testing API...";
  try {
    const campaigns = await campaignsService.getAllCampaigns();
    testResult.value = `✅ Success! Fetched ${campaigns.length} campaigns: ${JSON.stringify(
      campaigns,
      null,
      2
    )}`;
  } catch (error) {
    testResult.value = `❌ Error: ${error instanceof Error ? error.message : String(error)}`;
  } finally {
    isLoading.value = false;
  }
};
</script>

<template>
  <div>
    <h1>Home</h1>
    <p>Welcome to Questlog</p>

    <!-- Phase 2 Test -->
    <div style="margin-top: 2rem; padding: 1rem; border: 1px solid #666; border-radius: 0.5rem">
      <h3>Phase 2 API Test</h3>
      <button @click="testAPI" :disabled="isLoading" style="padding: 0.5rem 1rem; cursor: pointer">
        {{ isLoading ? "Testing..." : "Test API Connection" }}
      </button>
      <pre
        v-if="testResult"
        style="
          margin-top: 1rem;
          background: #222;
          padding: 1rem;
          border-radius: 0.25rem;
          overflow-x: auto;
        "
        >{{ testResult }}</pre
      >
    </div>
  </div>
</template>
