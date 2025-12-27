import { createRouter, createWebHistory } from "vue-router";
import Home from "@/views/Home.vue";
import Login from "@/views/Login.vue";
import Register from "@/views/Register.vue";
import Campaigns from "@/views/Campaigns.vue";
import Campaign from "@/views/Campaign.vue";
import CampaignCreateEdit from "@/views/CampaignCreateEdit.vue";
import Characters from "@/views/Characters.vue";
import Character from "@/views/Character.vue";
import CharacterCreateEdit from "@/views/CharacterCreateEdit.vue";
import Quests from "@/views/Quests.vue";
import Quest from "@/views/Quest.vue";
import QuestCreateEdit from "@/views/QuestCreateEdit.vue";
import DiceRoller from "@/views/DiceRoller.vue";
import NameGenerator from "@/views/NameGenerator.vue";
import DnDReference from "@/views/DnDReference.vue";
import User from "@/views/User.vue";
import { checkAuth, hasCheckedAuth, isLoggedIn } from "@/stores/auth";

const routes = [
  { path: "/", component: Home },
  { path: "/login", component: Login },
  { path: "/register", component: Register },
  { path: "/campaigns", component: Campaigns, meta: { requiresAuth: true } },
  { path: "/campaigns/new", component: CampaignCreateEdit, meta: { requiresAuth: true } },
  { path: "/campaigns/:id", component: Campaign, meta: { requiresAuth: true }, props: true },
  {
    path: "/campaigns/:id/edit",
    component: CampaignCreateEdit,
    meta: { requiresAuth: true },
    props: true,
  },
  { path: "/characters", component: Characters, meta: { requiresAuth: true } },
  { path: "/characters/new", component: CharacterCreateEdit, meta: { requiresAuth: true } },
  { path: "/characters/:id", component: Character, meta: { requiresAuth: true }, props: true },
  {
    path: "/characters/:id/edit",
    component: CharacterCreateEdit,
    meta: { requiresAuth: true },
    props: true,
  },
  { path: "/quests", component: Quests, meta: { requiresAuth: true } },
  { path: "/quests/new", component: QuestCreateEdit, meta: { requiresAuth: true } },
  { path: "/quests/:id", component: Quest, meta: { requiresAuth: true }, props: true },
  {
    path: "/quests/:id/edit",
    component: QuestCreateEdit,
    meta: { requiresAuth: true },
    props: true,
  },
  { path: "/dice", component: DiceRoller, meta: { requiresAuth: true } },
  { path: "/names", component: NameGenerator, meta: { requiresAuth: true } },
  { path: "/dnd", component: DnDReference, meta: { requiresAuth: true } },
  { path: "/user", component: User, meta: { requiresAuth: true } },
];

export const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
});

router.beforeEach(async (to) => {
  // Check auth once per session on first navigation
  if (!hasCheckedAuth.value) {
    try {
      await checkAuth();
    } catch (error) {
      console.error("Error checking authentication status:", error);
    }
  }

  // Redirect to login if trying to access protected route while not authenticated
  if (to.meta.requiresAuth && !isLoggedIn.value) {
    return "/login";
  }
});

export default router;
