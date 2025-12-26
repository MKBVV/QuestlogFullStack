import { createRouter, createWebHistory } from "vue-router";
import Home from "@/views/Home.vue";
import Login from "@/views/Login.vue";
import Register from "@/views/Register.vue";
import Campaigns from "@/views/Campaigns.vue";
import Campaign from "@/views/Campaign.vue";
import Characters from "@/views/Characters.vue";
import Character from "@/views/Character.vue";
import Quests from "@/views/Quests.vue";
import Quest from "@/views/Quest.vue";
import User from "@/views/User.vue";

const routes = [
  { path: "/", component: Home },
  { path: "/login", component: Login },
  { path: "/register", component: Register },
  { path: "/campaigns", component: Campaigns, meta: { requiresAuth: true } },
  { path: "/campaigns/:id", component: Campaign, meta: { requiresAuth: true }, props: true },
  { path: "/characters", component: Characters, meta: { requiresAuth: true } },
  { path: "/characters/:id", component: Character, meta: { requiresAuth: true }, props: true },
  { path: "/quests", component: Quests, meta: { requiresAuth: true } },
  { path: "/quests/:id", component: Quest, meta: { requiresAuth: true }, props: true },
  { path: "/user", component: User, meta: { requiresAuth: true } },
];

export const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
});

router.beforeEach((to) => {});

export default router;
