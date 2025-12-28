# questlog-frontend design document

## project overview

questlog-frontend is a vue 3 typescript single page application for managing dungeons and dragons campaigns. it connects to the questlog backend api to fetch and manage game data. the application features a d&d themed dark fantasy design with amber gold and red colors inspired by medieval manuscripts. core features include campaign management character creation quest tracking dice rolling and a searchable d&d 5e reference.

## visual design

the application uses a carefully selected d&d inspired color palette with a dark theme that reduces eye strain during extended gaming sessions. key colors include deep black `#0f0e0b` backgrounds bright gold `#d4af37` accents and muted deep red `#8b3a3a` for secondary elements. typography uses cinzel serif for headers with wide letter spacing and crimson text serif for body text creating an immersive fantasy aesthetic.

components follow a modular design pattern: cards provide containers with d&d themed borders buttons have primary and secondary variants with animations form fields include labels and error messages and a spinner shows loading states.

### wireframe

the following wireframe illustrates the application layout and structure:

![Questlog Wireframe](QuestLogWireframe.png)

## architecture

the frontend uses a layered architecture separating concerns across views components stores services and types:

**views layer**: page level components representing routes including Home Login Register Campaigns Campaign Characters Character Quests Quest DiceRoller NameGenerator DnDReference User and create/edit forms. views orchestrate data fetching and user interactions.

**components layer**: reusable ui components built with tailwind css including Button Card FormField Input Label Spinner and Empty state displays.

**stores layer**: pinia manages global authentication state with isLoggedIn user isLoading and hasCheckedAuth. on app mount checkAuth verifies the session by calling the backend ensuring users remain logged in across refreshes.

**services layer**: api services handle backend communication via axios. auth.ts campaigns.ts characters.ts quests.ts and users.ts encapsulate api calls with consistent error handling.

**types & schemas**: typescript interfaces in types/ and zod validation schemas in schemas/ ensure type safety across forms and api responses.

## routing and authentication

vue router handles client side navigation with lazy loaded components. public routes are home login and register. protected routes require authentication and redirect to login if unauthorized. the authentication flow is: user enters credentials on login form validates with zod schema service calls backend /api/auth/login endpoint backend returns user and sets session cookie auth store updates state and router navigates to home page.

on subsequent loads checkAuth validates the session by fetching /api/auth/me. if 401 is returned the session expired and user is logged out. axios includes credentials in all requests to transmit session cookies.

## state management and data fetching

authentication state lives in auth.ts store using reactive refs. all other data (campaigns characters quests) is loaded in components using services and stored in local component state keeping the store lightweight.

components use onMounted lifecycle hook to fetch data with loading and error handling:

```typescript
onMounted(async () => {
  try {
    campaigns.value = await campaignsService.getAllCampaigns();
  } catch (error) {
    toast.error("Failed to load campaigns");
  } finally {
    isLoading.value = false;
  }
});
```

## form handling and validation

vee-validate handles form validation with zod schemas defining required fields types and custom rules. validation occurs on blur and submit with error messages displaying below fields. form submission calls appropriate service functions and displays success or error toast notifications.

## security and accessibility

session cookies are httpOnly and secure. csrf protection uses session management. input validation prevents injection attacks. no sensitive data is stored in local storage.

accessibility includes semantic html aria labels keyboard navigation wcag color contrast standards and linked form validation messages.

## responsive design and performance

tailwind css breakpoints ensure responsive layouts with mobile first design. sm: breakpoint for tablets lg: breakpoint for desktops. grid layouts adapt column counts and navigation collapses on mobile.

performance optimizations include lazy loading route components component code splitting image optimization css minification in production and unused style purging with tailwind.

## technology stack

- **framework**: vue 3 composition api
- **language**: typescript 5
- **bundler**: vite 7
- **router**: vue router 4
- **state**: pinia with reactive refs
- **styling**: tailwind css 4
- **forms**: vee-validate with zod
- **http**: axios
- **notifications**: vue-toastification
- **icons**: lucide-vue-next

## future improvements

planned enhancements include dark/light theme toggle character spell books and inventory management, uploading a character portrait, advanced searches and filtering.
QuestCreateEdit.vue
├── DiceRoller.vue (utility tools)
├── NameGenerator.vue
└── DnDReference.vue

````

views fetch data on mount using service functions and render components with the loaded data. they handle loading error and empty states gracefully. form views use vee-validate for validation and submission.

## service layer design

api calls are centralized in service files under `src/services/` one service per resource type:

- `auth.ts`: login register logout getProfile
- `campaigns.ts`: get all get one create update delete add quests
- `characters.ts`: get all get one create update delete
- `quests.ts`: get all get one create update delete
- `users.ts`: get profile update profile

each service exports functions that return typed promises. functions use axios with credentials enabled for session cookie handling. axios interceptors are configured in the api base setup to handle errors consistently.

example service:

```typescript
// src/services/campaigns.ts
const BASE_URL = `${import.meta.env.VITE_API_BASE_URL}/api/campaigns`;

const getAllCampaigns = async (): Promise<Campaign[]> => {
  const response = await axios.get(BASE_URL);
  return response.data;
};

const getCampaign = async (id: string): Promise<Campaign> => {
  const response = await axios.get(`${BASE_URL}/${id}`);
  return response.data;
};
````

services are imported directly in components and called on mount or form submission. error handling uses try-catch with axios error checking. toast notifications display success and error messages to users.

## form validation design

forms use vee-validate library with zod schemas for runtime validation. schemas are defined in `src/schemas/` one per entity:

```typescript
// src/schemas/campaign.ts
export const campaignSchema = z.object({
  title: z.string().min(1).max(100),
  description: z.string().optional(),
  players: z.array(z.string()).optional(),
});

export type CampaignInput = z.infer<typeof campaignSchema>;
```

the FormField component wraps vee-validate Field with custom styling and error display. validation occurs on blur and submit preventing submission of invalid data. error messages appear inline below inputs.

create/edit forms use the same pattern: load data on mount with service call set form values with `setFieldValue` and submit via service create/update. this pattern is consistent across campaigns characters and quests.

## routing design

vue router handles all navigation in `src/router/index.ts`. routes are organized by feature:

```typescript
const routes = [
  { path: "/", component: Home },
  { path: "/login", component: Login },
  { path: "/register", component: Register },
  { path: "/user", component: User },
  { path: "/campaigns", component: Campaigns },
  { path: "/campaigns/new", component: CampaignCreateEdit },
  { path: "/campaigns/:id", component: Campaign },
  { path: "/campaigns/:id/edit", component: CampaignCreateEdit },
  // ... similar patterns for characters and quests
  { path: "/dice", component: DiceRoller },
  { path: "/names", component: NameGenerator },
  { path: "/dnd", component: DnDReference },
];
```

the router guard on beforeEach checks `hasCheckedAuth` from auth store ensuring initial auth check completes. if not checked it waits for checkAuth() to finish. this prevents flash of login screen on app load.

protected routes check `isLoggedIn` and redirect to login if not authenticated. public routes are accessible without login.

## styling and theming

the frontend uses tailwind css 4 with a custom d&d themed color palette. tailwind config extends colors with css variables for d&d colors:

```
--dnd-black: #0f0e0b          (primary background)
--dnd-dark-red: #5c2e2a       (secondary background)
--dnd-deep-red: #8b3a3a       (card borders and accents)
--dnd-gold: #d4af37           (highlights and icons)
--dnd-light-gold: #e6c547     (heading text)
--dnd-cream: #f5e6d3          (body text)
--dnd-stone: #4a4a48          (muted text)
```

typography uses google fonts: crimson text (serif body) and cinzel (serif headings). font sizes and weights create visual hierarchy.

all components use d&d styled cards with:

- background: gradient from dark-red to black
- border: 2px solid amber
- padding: space with 1.5 units
- shadows: drop-shadow for depth

buttons have animated hover states and use primary (amber) and secondary (dark) variants. forms have styled inputs with amber borders and focus states. loading states use spinners and skeleton screens.

the overall aesthetic is dark medieval with amber gold highlights creating an immersive d&d themed experience.

## api integration patterns

the frontend communicates with the backend rest api at `http://localhost:3000/api`. all requests include session cookies via axios credentials configuration.

request flow:

1. user action triggers component event handler
2. component calls service function
3. service makes axios request to backend
4. axios handles credentials (session cookie) automatically
5. backend validates session and processes request
6. response returned to component
7. component state updated with response data
8. ui re-renders with new data

error handling:

- 401 responses mean session expired; auth guard redirects to login
- 4xx responses show validation or not found errors in toasts
- 5xx responses indicate server errors displayed as generic message
- network errors handled in catch blocks with user notification

all api responses follow consistent format with data property containing the resource or array of resources.

## type safety

typescript provides static type checking throughout the codebase. entity types are defined in `src/types/`:

```typescript
export interface Campaign {
  id: string;
  title: string;
  description?: string;
  dm: User;
  players: User[];
  quests: Quest[];
}

export interface Character {
  id: string;
  name: string;
  class: string;
  race: string;
  level: number;
  campaign: Campaign | string;
  player?: User | string;
}
```

service functions have explicit return types ensuring type safety. form inputs use zod schemas with `z.infer` for type inference. components use `ref<Type>()` for typed state and `computed<Type>()` for computed properties.

the tsconfig enables strict mode for rigorous type checking. volar extension in vs code provides real-time type hints and autocomplete.

## performance considerations

lazy loading reduces initial bundle size by loading views on demand via router dynamic imports. components are small and focused limiting re-renders. computed properties cache expensive operations. axios requests are made only when needed on mount or form submission not continuously.

virtual scrolling could be added for large lists like campaigns with many items. pagination is implemented in the dnd reference to avoid loading thousands of items at once.

## extra mile feature

the d&d reference view provides an interactive browser for d&d 5e game content. users can browse spells monsters classes rules and equipment from the official d&d api. each item has detailed information and search functionality to find specific rules or content. this integrated reference eliminates the need to leave the app to look up rules creating a seamless gaming experience within the questlog interface.

the fantasy name generator creates unique character names by race and gender. it supports all d&d races and genders with bulk generation of up to 20 names. users paste a generated name directly into character creation saving time and ensuring thematic consistency.

## future improvements

add character sheet exports as pdf. implement file uploads for campaign maps and character artwork. add advanced search with filters across all resources.
