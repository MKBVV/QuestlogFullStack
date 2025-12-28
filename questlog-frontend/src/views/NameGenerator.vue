<script setup lang="ts">
//name generator view allows users to generate fantasy names for d&d characters based on race and gender
import { ref, computed, onMounted } from "vue";
import axios from "axios";
import { useToast } from "vue-toastification";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/card";
import { Button } from "@/components/button";
import { Label } from "@/components/label";
import { Input } from "@/components/input";

const toast = useToast();

//list of available character races for name generation
const races = ref<string[]>([]);
const selectedRace = ref<string>("");
const selectedGender = ref<string>("neutral");
const nameCount = ref<number>(1);
const generationMode = ref<"single" | "multiple">("single");
const loading = ref(false);
//stores generated fantasy names with first last and full name
const generatedNames = ref<
  Array<{
    firstName: string;
    lastName: string;
    fullName: string;
  }>
>([]);

//available gender options for name generation
const genders = ["male", "female", "neutral"];

//validate name count is within acceptable range
const isValidCount = computed(() => {
  return nameCount.value >= 1 && nameCount.value <= 20;
});

//fetch available races from backend on component mount
onMounted(async () => {
  try {
    const API_BASE = import.meta.env.VITE_API_BASE_URL || "";
    const response = await axios.get(`${API_BASE}/api/names/races`);
    races.value = response.data.races;
    if (races.value.length > 0 && races.value[0]) {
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

//generate fantasy names based on selected race and gender options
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
  <div class="min-h-screen bg-gradient-to-b from-black via-red-950 to-black">
    <div class="container mx-auto p-6">
      <h1 class="text-4xl font-bold mb-8 text-amber-400 font-serif tracking-widest">
        ⚔ NAME GENERATOR
      </h1>

      <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <!-- Generator Card -->
        <Card class="dnd-card">
          <CardHeader class="border-b-2 border-amber-700">
            <CardTitle class="text-amber-400 font-serif">✨ GENERATE NAMES</CardTitle>
          </CardHeader>
          <CardContent class="space-y-6 pt-6">
            <!-- Mode Selection -->
            <div class="space-y-3">
              <Label class="text-amber-400 font-serif uppercase">Generation Mode</Label>
              <div class="flex gap-3">
                <Button
                  :class="generationMode === 'single' ? 'btn-primary' : 'btn-secondary'"
                  @click="generationMode = 'single'"
                  class="flex-1 btn-animated font-serif uppercase"
                >
                  Single Name
                </Button>
                <Button
                  :class="generationMode === 'multiple' ? 'btn-primary' : 'btn-secondary'"
                  @click="generationMode = 'multiple'"
                  class="flex-1 btn-animated font-serif uppercase"
                >
                  Multiple Names
                </Button>
              </div>
            </div>

            <!-- Race Selection -->
            <div class="space-y-3">
              <Label for="race" class="text-amber-400 font-serif uppercase">Race</Label>
              <select
                id="race"
                v-model="selectedRace"
                class="w-full px-3 py-2 border-2 border-amber-700 rounded-md focus:outline-none focus:border-amber-400 bg-red-950 text-amber-100 font-serif"
              >
                <option value="" class="bg-red-950 text-amber-100">Select a race...</option>
                <option
                  v-for="race in races"
                  :key="race"
                  :value="race"
                  class="bg-red-950 text-amber-100"
                >
                  {{ race }}
                </option>
              </select>
            </div>

            <!-- Gender Selection -->
            <div class="space-y-3">
              <Label class="text-amber-400 font-serif uppercase">Gender</Label>
              <div class="flex gap-2 flex-wrap">
                <Button
                  v-for="gender in genders"
                  :key="gender"
                  :class="selectedGender === gender ? 'btn-primary' : 'btn-secondary'"
                  @click="selectedGender = gender"
                  class="capitalize btn-animated font-serif"
                >
                  {{ gender }}
                </Button>
              </div>
            </div>

            <!-- Name Count (for multiple mode) -->
            <div v-if="generationMode === 'multiple'" class="space-y-3">
              <Label for="count" class="text-amber-400 font-serif uppercase">Number of Names</Label>
              <div class="flex gap-2">
                <Button
                  @click="nameCount = Math.max(1, nameCount - 1)"
                  class="px-3 btn-secondary btn-animated"
                >
                  −
                </Button>
                <Input
                  id="count"
                  v-model.number="nameCount"
                  type="number"
                  min="1"
                  max="20"
                  class="flex-1 text-center border-2 border-amber-700 bg-red-950 text-amber-100 font-serif focus:outline-none focus:border-amber-400"
                />
                <Button
                  @click="nameCount = Math.min(20, nameCount + 1)"
                  class="px-3 btn-secondary btn-animated"
                >
                  +
                </Button>
              </div>
              <p v-if="!isValidCount" class="text-sm text-red-400">
                {{ nameCount < 1 ? "Minimum 1 name" : "Maximum 20 names" }}
              </p>
            </div>

            <!-- Generate Button -->
            <Button
              @click="generateNames"
              :disabled="loading || !selectedRace"
              class="w-full btn-primary btn-animated font-serif uppercase py-3"
            >
              {{ loading ? "⏳ GENERATING..." : "⚡ GENERATE NAMES" }}
            </Button>
          </CardContent>
        </Card>

        <!-- Results Card -->
        <Card v-if="generatedNames.length > 0" class="dnd-card">
          <CardHeader class="border-b-2 border-amber-700">
            <CardTitle class="text-amber-400 font-serif">📜 GENERATED NAMES</CardTitle>
          </CardHeader>
          <CardContent class="space-y-4 pt-6">
            <div
              v-for="(name, index) in generatedNames"
              :key="index"
              class="p-4 dnd-card border-2 border-amber-700"
            >
              <div class="font-serif font-semibold text-amber-400 text-lg">{{ name.fullName }}</div>
              <div class="text-sm text-amber-200 mt-2 space-y-1">
                <div class="inline-block mr-4">
                  <span class="text-amber-100">First:</span>
                  <span class="font-serif text-amber-300">{{ name.firstName }}</span>
                </div>
                <div class="inline-block">
                  <span class="text-amber-100">Last:</span>
                  <span class="font-serif text-amber-300">{{ name.lastName }}</span>
                </div>
              </div>
            </div>

            <Button
              @click="clearResults"
              class="w-full btn-danger btn-animated font-serif uppercase"
            >
              CLEAR RESULTS
            </Button>
          </CardContent>
        </Card>

        <!-- Empty State -->
        <div
          v-else
          class="lg:col-span-2 flex items-center justify-center p-12 dnd-card border-2 border-amber-700"
        >
          <p class="text-amber-100 text-center text-lg font-serif">
            Select a race and click "⚡ GENERATE NAMES" to reveal your character's destiny...
          </p>
        </div>
      </div>
    </div>
  </div>
</template>
