# questlog-frontend

dungeons and dragons campaign management frontend built with vue 3 and typescript

deployed on netlify

developed using node.js visual studio code vite and typescript

## features

- responsive d&d themed user interface with custom color palette
- user authentication and session management
- campaign creation and browsing
- character creation with dnd stats and customization
- quest tracking and status management
- interactive dice roller with standard dnd notation
- fantasy name generator for character names
- searchable d&d 5e reference for spells monsters classes rules and equipment
- form validation with vee-validate and zod
- toast notifications for user feedback
- role based views for players and dungeon masters

## prerequisites

### node.js version 18 or higher

**windows**

- download lts version from https://nodejs.org
- run installer with default settings
- restart terminal
- verify with `node --version` and `npm --version`

**mac**

- download lts version from https://nodejs.org
- run installer with default settings
- restart terminal
- verify with `node --version` and `npm --version`

### questlog backend api

ensure the questlog backend is running and accessible. the frontend connects to the backend api for all data operations.

- backend repository: https://github.com/MatthewDent03/questlog
- default backend url: http://localhost:5000
- can be configured via environment variables

### git

**windows**

- download from https://git-scm.com/download/win
- run installer with default settings
- restart terminal
- verify with `git --version`

**mac**

- usually pre-installed
- verify with `git --version`

## installation

### clone repository

```bash
git clone https://github.com/MatthewDent03/QuestlogFullStack.git
cd questlog-frontend
```

### install dependencies

```bash
npm install
```

### configure environment variables

create `.env.local` file in root directory

```
VITE_API_BASE_URL=http://localhost:5000
```

replace `http://localhost:5000` with your backend api url if running on different server

### development server

start development server with hot reload

```bash
npm run dev
```

server will run on http://localhost:5173 by default

open browser and navigate to http://localhost:5173

## building

### production build

create optimized production build

```bash
npm run build
```

build artifacts will be stored in `dist/` directory

### preview production build

preview production build locally before deployment

```bash
npm run preview
```

## testing

### run unit and integration tests

```bash
npm run test
```

tests use vitest and are located in `tests/` directory

### run tests with coverage

```bash
npm run test:coverage
```

## linting and formatting

### check code with eslint

```bash
npm run lint
```

reports any code quality issues

### fix linting issues automatically

```bash
npm run lint:fix
```

## project structure

```
src/
├── components/          # reusable ui components
│   ├── button/         # button component variants
│   ├── card/           # card components for layouts
│   ├── form/           # form related components
│   └── ...             # other ui components
├── views/              # page components for routes
│   ├── Home.vue        # landing page
│   ├── Login.vue       # user login
│   ├── Register.vue    # user registration
│   ├── Campaigns.vue   # campaign list
│   ├── Campaign.vue    # campaign detail
│   ├── Characters.vue  # character list
│   ├── Character.vue   # character detail
│   ├── Quests.vue      # quest list
│   ├── Quest.vue       # quest detail
│   ├── DiceRoller.vue  # dice rolling tool
│   ├── NameGenerator.vue # fantasy name generator
│   ├── DnDReference.vue # d&d 5e reference
│   └── ...             # other views
├── router/             # vue router configuration
├── stores/             # pinia state management
├── services/           # api service layer
│   ├── auth.ts         # authentication api calls
│   ├── campaigns.ts    # campaign api calls
│   ├── characters.ts   # character api calls
│   ├── quests.ts       # quest api calls
│   └── users.ts        # user api calls
├── schemas/            # zod validation schemas
├── types/              # typescript type definitions
├── utils/              # utility functions and constants
├── App.vue             # root component
└── main.ts             # application entry point
```

## environment variables

| variable            | description          | example                 |
| ------------------- | -------------------- | ----------------------- |
| `VITE_API_BASE_URL` | backend api base url | `http://localhost:5000` |

## technology stack

- **framework**: vue 3 with composition api
- **language**: typescript 5
- **bundler**: vite 7
- **router**: vue router 4
- **state management**: pinia
- **styling**: tailwind css 4
- **form validation**: vee-validate with zod
- **http client**: axios
- **notifications**: vue-toastification
- **icons**: lucide-vue-next

## browser support

- chrome (latest)
- firefox (latest)
- safari (latest)
- edge (latest)

## deployment

### netlify deployment

1. push code to github repository
2. connect repository to netlify
3. set build command to `npm run build`
4. set publish directory to `dist`
5. add environment variables in netlify dashboard
6. deploy button will trigger on push to main branch

### vercel deployment

1. push code to github repository
2. import project on vercel
3. select vue as framework preset
4. add environment variables
5. click deploy

## troubleshooting

### api connection issues

- verify backend server is running
- check `VITE_API_BASE_URL` environment variable
- ensure backend cors is configured to allow frontend url
- check browser console for network errors

### authentication issues

- ensure session cookies are enabled in browser
- verify backend session secret is configured
- check that backend database is accessible

### build errors

- clear `node_modules` and `dist` directories
- run `npm install` again
- ensure node.js version is 18 or higher

## additional resources

- [vue 3 documentation](https://vuejs.org)
- [typescript documentation](https://www.typescriptlang.org)
- [tailwind css documentation](https://tailwindcss.com)
- [vite documentation](https://vitejs.dev)
- [d&d 5e api](https://www.dnd5eapi.co)

dungeons and dragons campaign management web application built with vue 3 and typescript

modern responsive ui with d&d themed design using tailwind css

developed using vite typescript visual studio code and browser developer tools

## features

- user authentication with login and registration
- campaign creation and management dashboard
- character builder with race class and level selection
- quest tracking and filtering
- dice roller for standard d&d notation
- fantasy name generator by race and gender
- d&d 5e reference browser with spells monsters classes rules and equipment
- user profile management
- responsive design with d&d color scheme and medieval typography

## prerequisites

### node.js version 20.19.0 or higher

**windows**

- download lts version from https://nodejs.org
- run installer with default settings
- restart terminal
- verify with `node --version` and `npm --version`

**mac**

- download lts version from https://nodejs.org
- run installer with default settings
- restart terminal
- verify with `node --version` and `npm --version`

### backend server

the frontend requires a running backend server on `http://localhost:3000`

refer to the questlog backend readme for backend setup instructions

## installation

### clone repository

```bash
git clone https://github.com/MatthewDent03/questlog.git
cd questlog/questlog-frontend
```

### install dependencies

```bash
npm install
```

### configure environment variables

create `.env.local` file in questlog-frontend directory

```
VITE_API_BASE_URL=http://localhost:3000
```

this tells the frontend where to connect to the backend api

the frontend will use this base url for all api requests

## development

### start development server

hot module reloading enabled for instant updates

```bash
npm run dev
```

opens on `http://localhost:5173` by default

### lint and fix code

eslint with auto-fix enabled

```bash
npm run lint
```

### run tests

unit and integration tests with vitest

```bash
npm test
```

with ui for visual test results

```bash
npm run test:ui
```

### build for production

creates optimized bundle in dist folder

```bash
npm run build
```

preview production build locally

```bash
npm run preview
```

## project structure

```
src/
├── components/           # reusable vue components (buttons cards forms etc)
├── views/               # full page components (Home Campaigns Characters etc)
├── services/            # api client functions for each resource
├── stores/              # pinia state management for auth
├── router/              # vue router configuration and routes
├── schemas/             # zod validation schemas for forms
├── types/               # typescript type definitions
├── utils/               # constants and utility functions
└── App.vue              # root component
```

## technology stack

- **framework**: vue 3 with composition api
- **language**: typescript 5
- **build tool**: vite 7
- **routing**: vue router 4
- **styling**: tailwind css 4 with custom d&d theme
- **form validation**: vee-validate with zod schemas
- **state management**: pinia (simple reactive refs)
- **http client**: axios with credentials
- **notifications**: vue-toastification
- **icons**: lucide-vue-next
- **testing**: vitest with vue test utils
- **linting**: eslint with vue plugin

## authentication flow

1. user registers or logs in on login/register pages
2. credentials sent to backend and session created
3. auth store checks session on app load with `/api/auth/me`
4. if valid session continues; if 401 clears auth state
5. routes protected via router guards checking auth store
6. logout clears session and redirects to login

## api integration

all api calls go through service files in `src/services/`

services use axios with credentials enabled for session cookies

example:

```typescript
// src/services/campaigns.ts
const getAllCampaigns = async (): Promise<Campaign[]> => {
  const response = await axios.get(`${BASE_URL}/api/campaigns`);
  return response.data;
};
```

used in components via direct imports or store actions

## styling

d&d themed color palette applied via tailwind config

**colors**:

- `--dnd-black`: #0f0e0b (primary background)
- `--dnd-dark-red`: #5c2e2a (secondary)
- `--dnd-deep-red`: #8b3a3a (accent)
- `--dnd-gold`: #d4af37 (highlights)
- `--dnd-light-gold`: #e6c547 (text)
- `--dnd-cream`: #f5e6d3 (light text)

**typography**:

- body text: crimson text serif from google fonts
- headings: cinzel serif from google fonts

all components use d&d styled cards with amber borders and gradient backgrounds

## form validation

forms use vee-validate with zod schemas

schemas defined in `src/schemas/` for each entity

validation happens on blur and submit

error messages displayed inline on form fields

example:

```typescript
// src/schemas/campaign.ts
const campaignSchema = z.object({
  title: z.string().min(1).max(100),
  description: z.string().optional(),
  players: z.array(z.string()).optional(),
});
```

## troubleshooting

### backend connection error

ensure backend running on `http://localhost:3000`

check `VITE_API_BASE_URL` in `.env.local`

open browser console for detailed error messages

### login not working

check that backend is running and reachable

clear browser cookies and try again

ensure credentials match backend user database

### page refresh loses auth

this is expected; auth state loads from backend session on app mount

if session expired you will be redirected to login

## deployment

### build and preview

```bash
npm run build
npm run preview
```

### serve on a web server

dist folder contains static files

serve with any static server like http-server

example:

```bash
npm install -g http-server
http-server dist
```

### environment configuration

for production update `VITE_API_BASE_URL` to production backend url

rebuild with `npm run build`

## git workflow

- clone repository
- create feature branch `git checkout -b feature/description`
- make changes and test locally
- commit with descriptive messages
- push to origin and create pull request

## additional notes

visit backend readme for api endpoint documentation and database schema

all timestamps use iso 8601 format

user roles: admin dm (dungeon master) and player

characters are scoped to campaigns

quests can be added to campaigns by campaign creator
