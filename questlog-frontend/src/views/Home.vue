<script setup lang="ts">
//home view component displays main landing page with feature carousel for the app
import { ref, computed } from "vue";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/card";
import { Button } from "@/components/button";
import { RouterLink } from "vue-router";
import { BookOpen, Users, Sword, Scroll, Zap } from "lucide-vue-next";

//features list defines all available app features for carousel display
const features = [
  {
    title: "Campaigns",
    description: "Create and manage D&D campaigns",
    icon: BookOpen,
    path: "/campaigns",
    color: "from-amber-700 to-amber-600",
  },
  {
    title: "Characters",
    description: "Build and track your characters",
    icon: Users,
    path: "/characters",
    color: "from-red-700 to-red-600",
  },
  {
    title: "Quests",
    description: "Plan and manage adventures",
    icon: Scroll,
    path: "/quests",
    color: "from-amber-600 to-yellow-600",
  },
  {
    title: "Dice Roller",
    description: "Roll dice for your games",
    icon: Zap,
    path: "/dice",
    color: "from-red-800 to-red-700",
  },
  {
    title: "D&D Reference",
    description: "Browse D&D 5e data",
    icon: BookOpen,
    path: "/dnd",
    color: "from-amber-800 to-amber-700",
  },
  {
    title: "Name Generator",
    description: "Generate fantasy names",
    icon: Sword,
    path: "/names",
    color: "from-red-900 to-red-800",
  },
];

//tracks current position in carousel for displaying 3 items per view
const currentFeatureIndex = ref(0);
const itemsPerView = ref(3);

//compute visible features based on current index and items to display
const visibleFeatures = computed(() => {
  const start = currentFeatureIndex.value;
  const end = start + itemsPerView.value;
  return features.slice(start, end);
});

//check if user can navigate to previous carousel view
const canPrevious = computed(() => currentFeatureIndex.value > 0);
//check if user can navigate to next carousel view
const canNext = computed(() => currentFeatureIndex.value < features.length - itemsPerView.value);

//navigate carousel to previous set of features
const previousSlide = () => {
  if (canPrevious.value) {
    currentFeatureIndex.value--;
  }
};

//navigate carousel to next set of features
const nextSlide = () => {
  if (canNext.value) {
    currentFeatureIndex.value++;
  }
};
</script>

<template>
  <div class="min-h-screen bg-gradient-to-b from-black via-red-950 to-black">
    <!-- Hero Section -->
    <div class="container mx-auto px-4 py-20 text-center fade-in">
      <h1 class="text-6xl font-bold text-amber-400 mb-4 font-serif tracking-widest drop-shadow-lg">
        ⚔ QUESTLOG ⚔
      </h1>
      <p class="text-xl text-amber-100 max-w-2xl mx-auto mb-8 font-serif">
        Your ultimate companion for Dungeons & Dragons campaigns. Manage characters, track quests,
        roll dice, and explore the D&D 5e universe.
      </p>
      <div class="flex gap-4 justify-center">
        <RouterLink to="/campaigns">
          <Button class="btn-animated btn-primary px-8 py-3 text-lg"> Begin Your Journey </Button>
        </RouterLink>
        <RouterLink to="/dnd">
          <Button class="btn-animated btn-secondary px-8 py-3 text-lg"> Explore D&D Lore </Button>
        </RouterLink>
      </div>
    </div>

    <!-- Feature Carousel Section -->
    <div class="container mx-auto px-4 py-16">
      <div class="text-center mb-12">
        <h2 class="text-4xl font-bold text-amber-400 mb-4 font-serif">Features & Tools</h2>
        <p class="text-amber-100 font-serif">Discover all the tools available in your adventure</p>
      </div>

      <div class="relative">
        <!-- Carousel Container -->
        <div class="flex gap-4 mb-8 overflow-hidden">
          <div v-for="feature in visibleFeatures" :key="feature.path" class="flex-1 fade-in-up">
            <RouterLink :to="feature.path">
              <Card
                class="dnd-card h-full hover:shadow-xl hover:border-amber-400 transition-all cursor-pointer group"
              >
                <CardHeader>
                  <div :class="`bg-gradient-to-r ${feature.color} p-4 rounded-sm mb-4 w-fit`">
                    <component :is="feature.icon" class="w-6 h-6 text-amber-100" />
                  </div>
                  <CardTitle class="text-amber-400 font-serif">{{ feature.title }}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription class="text-amber-100">{{
                    feature.description
                  }}</CardDescription>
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
            class="btn-secondary w-10 h-10 p-0"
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
                  ? 'bg-amber-400'
                  : 'bg-amber-700'
              "
            />
          </div>
          <Button @click="nextSlide" :disabled="!canNext" class="btn-secondary w-10 h-10 p-0">
            →
          </Button>
        </div>
      </div>
    </div>

    <!-- About Section -->
    <div
      class="bg-gradient-to-r from-red-950 via-red-900 to-red-950 py-16 border-t-4 border-amber-700"
    >
      <div class="container mx-auto px-4">
        <div class="grid md:grid-cols-2 gap-12 items-center fade-in-up">
          <div>
            <h2 class="text-3xl font-bold text-amber-400 mb-4 font-serif">About Questlog</h2>
            <p class="text-amber-100 mb-4 font-serif">
              Questlog is a comprehensive D&D campaign management tool designed for Dungeon Masters
              and players. Whether you're running a single quest or an epic multi-campaign saga,
              Questlog has you covered.
            </p>
            <p class="text-amber-100 mb-6 font-serif">
              With integrated character builders, quest trackers, dice rollers, and access to the
              complete D&D 5e ruleset, you have everything you need to run amazing games.
            </p>
            <ul class="space-y-2 text-amber-100">
              <li class="flex gap-2">
                <span class="text-amber-400">⚔</span>
                <span>Create and manage campaigns</span>
              </li>
              <li class="flex gap-2">
                <span class="text-amber-400">⚔</span>
                <span>Track characters and progression</span>
              </li>
              <li class="flex gap-2">
                <span class="text-amber-400">⚔</span>
                <span>Organize quests and adventures</span>
              </li>
              <li class="flex gap-2">
                <span class="text-amber-400">⚔</span>
                <span>Access D&D 5e reference data</span>
              </li>
              <li class="flex gap-2">
                <span class="text-amber-400">⚔</span>
                <span>Roll dice with integrated roller</span>
              </li>
            </ul>
          </div>
          <div class="grid grid-cols-2 gap-4">
            <Card class="dnd-card fade-in-up">
              <CardHeader>
                <CardTitle class="text-2xl text-amber-400 font-serif">100+</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription class="text-amber-100">D&D 5e Spells</CardDescription>
              </CardContent>
            </Card>
            <Card class="dnd-card fade-in-up">
              <CardHeader>
                <CardTitle class="text-2xl text-amber-400 font-serif">∞</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription class="text-amber-100">Campaigns</CardDescription>
              </CardContent>
            </Card>
            <Card class="dnd-card fade-in-up">
              <CardHeader>
                <CardTitle class="text-2xl text-amber-400 font-serif">100+</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription class="text-amber-100">Monsters</CardDescription>
              </CardContent>
            </Card>
            <Card class="dnd-card fade-in-up">
              <CardHeader>
                <CardTitle class="text-2xl text-amber-400 font-serif">∞</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription class="text-amber-100">Adventures</CardDescription>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
