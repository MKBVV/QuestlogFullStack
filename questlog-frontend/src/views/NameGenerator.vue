<script setup lang="ts">
import { ref, computed, onMounted } from "vue";
import axios from "axios";
import { useToast } from "vue-toastification";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/card";
import { Button } from "@/components/button";
import { Label } from "@/components/label";
import { Input } from "@/components/input";

const toast = useToast();

const races = ref<string[]>([]);
const selectedRace = ref<string>("");
const selectedGender = ref<string>("neutral");
const nameCount = ref<number>(1);
const generationMode = ref<"single" | "multiple">("single");
const loading = ref(false);
const generatedNames = ref<
  Array<{
    firstName: string;
    lastName: string;
    fullName: string;
  }>
>([]);

const genders = ["male", "female", "neutral"];

const isValidCount = computed(() => {
  return nameCount.value >= 1 && nameCount.value <= 20;
});

onMounted(async () => {
  try {
    const API_BASE = import.meta.env.VITE_API_BASE_URL || "";
    const response = await axios.get(`${API_BASE}/api/names/races`);
    races.value = response.data.races;
    if (races.value.length > 0) {
      selectedRace.value = races.value[0];
    }
  } catch (error) {
    if (axios.isAxiosError(error)) {
      toast.error(error.response?.data?.error || "Failed to load races");
    } else {
      toast.error("Failed to load races");
    }
  }
});

const generateNames = async () => {
  if (!selectedRace.value) {
    toast.error("Please select a race");
    return;
  }

  if (generationMode.value === "multiple" && !isValidCount.value) {
    toast.error("Name count must be between 1 and 20");
    return;
  }

  try {
    loading.value = true;
    let response;
    const API_BASE = import.meta.env.VITE_API_BASE_URL || "";

    if (generationMode.value === "single") {
      response = await axios.get(`${API_BASE}/api/names/generate`, {
        params: {
          race: selectedRace.value,
          gender: selectedGender.value,
        },
      });
      generatedNames.value = [
        {
          firstName: response.data.firstName,
          lastName: response.data.lastName,
          fullName: response.data.fullName,
        },
      ];
      toast.success(`Generated name for ${selectedRace.value}`);
    } else {
      response = await axios.get(`${API_BASE}/api/names/generate/multiple`, {
        params: {
          race: selectedRace.value,
          gender: selectedGender.value,
          count: nameCount.value,
        },
      });
      generatedNames.value = response.data.names;
      toast.success(`Generated ${nameCount.value} names for ${selectedRace.value}`);
    }
  } catch (error) {
    if (axios.isAxiosError(error)) {
      toast.error(error.response?.data?.error || "Failed to generate names");
    } else {
      toast.error("Failed to generate names");
    }
  } finally {
    loading.value = false;
  }
};

const clearResults = () => {
  generatedNames.value = [];
};
</script>

<template>
  <div class="container mx-auto p-6">
    <h1 class="text-3xl font-bold mb-6">Fantasy Name Generator</h1>

    <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <!-- Generator Card -->
      <Card>
        <CardHeader>
          <CardTitle>Generate Names</CardTitle>
        </CardHeader>
        <CardContent class="space-y-6">
          <!-- Mode Selection -->
          <div class="space-y-3">
            <Label>Generation Mode</Label>
            <div class="flex gap-3">
              <Button
                :variant="generationMode === 'single' ? 'default' : 'outline'"
                @click="generationMode = 'single'"
                class="flex-1"
              >
                Single Name
              </Button>
              <Button
                :variant="generationMode === 'multiple' ? 'default' : 'outline'"
                @click="generationMode = 'multiple'"
                class="flex-1"
              >
                Multiple Names
              </Button>
            </div>
          </div>

          <!-- Race Selection -->
          <div class="space-y-3">
            <Label for="race">Race</Label>
            <select
              id="race"
              v-model="selectedRace"
              class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="">Select a race...</option>
              <option v-for="race in races" :key="race" :value="race">
                {{ race }}
              </option>
            </select>
          </div>

          <!-- Gender Selection -->
          <div class="space-y-3">
            <Label>Gender</Label>
            <div class="flex gap-2 flex-wrap">
              <Button
                v-for="gender in genders"
                :key="gender"
                :variant="selectedGender === gender ? 'default' : 'outline'"
                @click="selectedGender = gender"
                class="capitalize"
              >
                {{ gender }}
              </Button>
            </div>
          </div>

          <!-- Name Count (for multiple mode) -->
          <div v-if="generationMode === 'multiple'" class="space-y-3">
            <Label for="count">Number of Names</Label>
            <div class="flex gap-2">
              <Button
                variant="outline"
                @click="nameCount = Math.max(1, nameCount - 1)"
                class="px-3"
              >
                −
              </Button>
              <Input
                id="count"
                v-model.number="nameCount"
                type="number"
                min="1"
                max="20"
                class="flex-1 text-center"
              />
              <Button
                variant="outline"
                @click="nameCount = Math.min(20, nameCount + 1)"
                class="px-3"
              >
                +
              </Button>
            </div>
            <p v-if="!isValidCount" class="text-sm text-red-600">
              {{ nameCount < 1 ? "Minimum 1 name" : "Maximum 20 names" }}
            </p>
          </div>

          <!-- Generate Button -->
          <Button @click="generateNames" :disabled="loading || !selectedRace" class="w-full">
            {{ loading ? "Generating..." : "Generate Names" }}
          </Button>
        </CardContent>
      </Card>

      <!-- Results Card -->
      <Card v-if="generatedNames.length > 0">
        <CardHeader>
          <CardTitle>Generated Names</CardTitle>
        </CardHeader>
        <CardContent class="space-y-4">
          <div
            v-for="(name, index) in generatedNames"
            :key="index"
            class="p-3 bg-gray-50 rounded-md"
          >
            <div class="font-semibold text-gray-900">{{ name.fullName }}</div>
            <div class="text-sm text-gray-600">
              <span class="inline-block mr-4">
                First: <span class="font-medium">{{ name.firstName }}</span>
              </span>
              <span class="inline-block">
                Last: <span class="font-medium">{{ name.lastName }}</span>
              </span>
            </div>
          </div>

          <Button variant="outline" @click="clearResults" class="w-full mt-4">
            Clear Results
          </Button>
        </CardContent>
      </Card>

      <!-- Empty State -->
      <div v-else class="lg:col-span-2 flex items-center justify-center p-12 bg-gray-50 rounded-md">
        <p class="text-gray-500">Select a race and click "Generate Names" to see results here</p>
      </div>
    </div>
  </div>
</template>
