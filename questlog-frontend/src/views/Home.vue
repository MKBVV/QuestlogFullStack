<script setup lang="ts">
import { ref, computed } from "vue";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/card";
import { Button } from "@/components/button";
import { RouterLink } from "vue-router";
import { BookOpen, Users, Sword, Scroll, Zap, Settings } from "lucide-vue-next";

const features = [
  {
    title: "Campaigns",
    description: "Create and manage D&D campaigns",
    icon: BookOpen,
    path: "/campaigns",
    color: "from-blue-500 to-blue-600",
  },
  {
    title: "Characters",
    description: "Build and track your characters",
    icon: Users,
    path: "/characters",
    color: "from-purple-500 to-purple-600",
  },
  {
    title: "Quests",
    description: "Plan and manage adventures",
    icon: Scroll,
    path: "/quests",
    color: "from-amber-500 to-amber-600",
  },
  {
    title: "Dice Roller",
    description: "Roll dice for your games",
    icon: Zap,
    path: "/dice",
    color: "from-red-500 to-red-600",
  },
  {
    title: "D&D Reference",
    description: "Browse D&D 5e data",
    icon: BookOpen,
    path: "/dnd",
    color: "from-green-500 to-green-600",
  },
  {
    title: "Name Generator",
    description: "Generate fantasy names",
    icon: Sword,
    path: "/names",
    color: "from-pink-500 to-pink-600",
  },
];

const currentFeatureIndex = ref(0);
const itemsPerView = ref(3);

const visibleFeatures = computed(() => {
  const start = currentFeatureIndex.value;
  const end = start + itemsPerView.value;
  return features.slice(start, end);
});

const canPrevious = computed(() => currentFeatureIndex.value > 0);
const canNext = computed(() => currentFeatureIndex.value < features.length - itemsPerView.value);

const previousSlide = () => {
  if (canPrevious.value) {
    currentFeatureIndex.value--;
  }
};

const nextSlide = () => {
  if (canNext.value) {
    currentFeatureIndex.value++;
  }
};
</script>

<template>
  <div class="min-h-screen bg-gradient-to-b from-slate-900 via-slate-800 to-slate-900">
    <!-- Hero Section -->
    <div class="container mx-auto px-4 py-16 text-center fade-in">
      <h1 class="text-5xl font-bold text-white mb-4">Welcome to Questlog</h1>
      <p class="text-xl text-gray-300 max-w-2xl mx-auto mb-8">
        Your ultimate companion for Dungeons & Dragons campaigns. Manage characters, track quests,
        roll dice, and explore the D&D 5e universe.
      </p>
      <div class="flex gap-4 justify-center">
        <RouterLink to="/campaigns">
          <Button class="btn-animated bg-blue-600 hover:bg-blue-700 px-8 py-2">
            Get Started
          </Button>
        </RouterLink>
        <RouterLink to="/dnd">
          <Button variant="outline" class="btn-animated px-8 py-2"> Explore D&D Reference </Button>
        </RouterLink>
      </div>
    </div>

    <!-- Feature Carousel Section -->
    <div class="container mx-auto px-4 py-16">
      <div class="text-center mb-12">
        <h2 class="text-4xl font-bold text-white mb-4">Explore Features</h2>
        <p class="text-gray-300">Discover all the tools available in Questlog</p>
      </div>

      <div class="relative">
        <!-- Carousel Container -->
        <div class="flex gap-4 mb-8 overflow-hidden">
          <div v-for="feature in visibleFeatures" :key="feature.path" class="flex-1 fade-in-up">
            <RouterLink :to="feature.path">
              <Card class="h-full hover:shadow-lg transition-shadow cursor-pointer border-0">
                <CardHeader>
                  <div :class="`bg-gradient-to-r ${feature.color} p-4 rounded-lg mb-4 w-fit`">
                    <component :is="feature.icon" class="w-6 h-6 text-white" />
                  </div>
                  <CardTitle>{{ feature.title }}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription>{{ feature.description }}</CardDescription>
                </CardContent>
              </Card>
            </RouterLink>
          </div>
        </div>

        <!-- Carousel Controls -->
        <div class="flex justify-center gap-4 mb-8">
          <Button
            @click="previousSlide"
            :disabled="!canPrevious"
            variant="outline"
            class="w-10 h-10 p-0"
          >
            ←
          </Button>
          <div class="flex gap-2 items-center">
            <span
              v-for="(_, i) in features"
              :key="i"
              class="w-2 h-2 rounded-full"
              :class="
                i >= currentFeatureIndex && i < currentFeatureIndex + itemsPerView
                  ? 'bg-blue-500'
                  : 'bg-gray-600'
              "
            />
          </div>
          <Button @click="nextSlide" :disabled="!canNext" variant="outline" class="w-10 h-10 p-0">
            →
          </Button>
        </div>
      </div>
    </div>

    <!-- About Section -->
    <div class="bg-slate-800/50 py-16 border-t border-slate-700">
      <div class="container mx-auto px-4">
        <div class="grid md:grid-cols-2 gap-12 items-center fade-in-up">
          <div>
            <h2 class="text-3xl font-bold text-white mb-4">About Questlog</h2>
            <p class="text-gray-300 mb-4">
              Questlog is a comprehensive D&D campaign management tool designed for Dungeon Masters
              and players. Whether you're running a single quest or an epic multi-campaign saga,
              Questlog has you covered.
            </p>
            <p class="text-gray-300 mb-6">
              With integrated character builders, quest trackers, dice rollers, and access to the
              complete D&D 5e ruleset, you have everything you need to run amazing games.
            </p>
            <ul class="space-y-2 text-gray-300">
              <li class="flex gap-2">
                <span class="text-blue-400">✓</span>
                <span>Create and manage campaigns</span>
              </li>
              <li class="flex gap-2">
                <span class="text-blue-400">✓</span>
                <span>Track characters and progression</span>
              </li>
              <li class="flex gap-2">
                <span class="text-blue-400">✓</span>
                <span>Organize quests and adventures</span>
              </li>
              <li class="flex gap-2">
                <span class="text-blue-400">✓</span>
                <span>Access D&D 5e reference data</span>
              </li>
              <li class="flex gap-2">
                <span class="text-blue-400">✓</span>
                <span>Roll dice with integrated roller</span>
              </li>
            </ul>
          </div>
          <div class="grid grid-cols-2 gap-4">
            <Card class="bg-slate-700 border-slate-600 fade-in-up">
              <CardHeader>
                <CardTitle class="text-2xl">100+</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription>D&D 5e Spells</CardDescription>
              </CardContent>
            </Card>
            <Card class="bg-slate-700 border-slate-600 fade-in-up">
              <CardHeader>
                <CardTitle class="text-2xl">∞</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription>Campaigns</CardDescription>
              </CardContent>
            </Card>
            <Card class="bg-slate-700 border-slate-600 fade-in-up">
              <CardHeader>
                <CardTitle class="text-2xl">100+</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription>Monsters</CardDescription>
              </CardContent>
            </Card>
            <Card class="bg-slate-700 border-slate-600 fade-in-up">
              <CardHeader>
                <CardTitle class="text-2xl">∞</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription>Adventures</CardDescription>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
