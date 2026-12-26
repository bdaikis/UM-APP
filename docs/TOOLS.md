# Tools

What the project uses, what AI coding agents should have installed, and what is deliberately left out for now. GitHub star counts were read on 17 December 2026 and are a rough signal of adoption, not a guarantee of fit.

## App libraries for the POC

| Tool | Stars | Used for |
|------|-------|----------|
| [React Native](https://github.com/react/react-native) | 127k | The app, on iOS and Android |
| [Expo](https://github.com/expo/expo) | 54k | Building, updating and releasing the app |
| [Supabase](https://github.com/supabase/supabase) | 116k | Login, database, storage, access rules |
| [MapLibre GL](https://github.com/maplibre/maplibre-gl-js) and [MapLibre React Native](https://github.com/maplibre/maplibre-react-native) | 12k / 0.7k | The map and custom floor plans |
| [Turf](https://github.com/Turfjs/turf) | 11k | Distances and nearest-place calculations |
| [TanStack Query](https://github.com/TanStack/query) | 51k | Loading and caching data in the app |
| [Maestro](https://github.com/mobile-dev-inc/Maestro) | 17k | End-to-end tests |
| [Expo Router](https://docs.expo.dev/router/introduction/) | part of Expo | Screens and navigation |
| [i18next](https://github.com/i18next/i18next) and [react-i18next](https://github.com/i18next/react-i18next), with `expo-localization` | 8k / 10k | English and Bahasa Malaysia text, chosen from the phone's language |
| `expo-sqlite` | part of Expo | Keeps the sign-in session on the phone, as Expo's Supabase guide recommends |
| [Jest](https://github.com/jestjs/jest) with `jest-expo` and [React Native Testing Library](https://github.com/callstack/react-native-testing-library) | 45k / 3k | Unit and screen tests |
| [Supabase CLI](https://github.com/supabase/cli), with pgTAP and Mailpit | n/a | Local database and auth, database tests, and a local inbox for sign-in codes |

## 3D world

| Tool | Stars | Used for |
|------|-------|----------|
| [three.js](https://github.com/mrdoob/three.js) | 121k | Rendering the 3D world in a browser |
| [react-three-fiber](https://github.com/pmndrs/react-three-fiber) | 34k | Writing three.js scenes in React |
| [pmndrs xr](https://github.com/pmndrs/xr) | 2.6k | VR headset support |
| [Blender](https://github.com/blender/blender) | 24k | Modelling and optimising |
| [BlenderGIS](https://github.com/domlysz/BlenderGIS) or [Blosm](https://github.com/vvoovv/blosm) | 9.9k / 2.2k | Importing building outlines from open map data |
| [Higgsfield](https://higgsfield.ai/blog/higgsfield-blender-plugin) | hosted | Generating models, textures and composites inside Blender through its plugin |
| [Tripo](https://www.tripo3d.ai) | hosted | Generating 3D models from text and photos |

Higgsfield and Tripo are hosted services the project owner already has access to. They are allowed because the self-hosted rule covers AI inside the app, not asset creation. [Hunyuan3D](https://github.com/Tencent-Hunyuan/Hunyuan3D-2) (16k) and [TRELLIS](https://github.com/microsoft/TRELLIS) (15k) are open alternatives if a self-hosted option is ever needed.

Reference capture is done with an iPhone's LiDAR, using Apple RoomPlan or a scanning app such as Polycam.

## Tools for AI coding agents

### Install

| Tool | Stars | Why |
|------|-------|-----|
| [Expo skills](https://github.com/expo/skills) | 4.4k | Expo's official guidance for building, testing and releasing. The core of this project. |
| [Supabase plugin](https://github.com/supabase-community/supabase-plugin) | n/a | Official skills and database access, including Postgres best practices. |
| [Context7](https://github.com/upstash/context7) | 67k | Supplies current library documentation, which reduces outdated code. |
| [Frontend design skill](https://github.com/anthropics/claude-plugins-official) | 50k (whole collection) | Better-looking screens. Matters for a demo to UM. |
| [Blender MCP](https://github.com/ahujasid/mcp-for-blender) | 39k | Lets an agent control Blender. Install on the computer that runs Blender, when 3D work starts. |
| [Higgsfield connection for Claude](https://higgsfield.ai/blog/higgsfield-blender-plugin) | n/a | Lets an agent run Higgsfield generation and its Blender plugin. Install alongside Blender MCP. |
| [Tripo MCP](https://github.com/Tripo-Developer/tripo-mcp) | 0.3k | Lets an agent request Tripo models. Install alongside Blender MCP. |
| [Superpowers](https://github.com/obra/superpowers) | 339k | The one coding workflow for this project: plan before coding, tests first, small reviewed steps. Turned on for this repository in `.claude/settings.json`. How it fits the project rules is in [CLAUDE.md](../CLAUDE.md#coding-workflow-superpowers). |

### Keep

| Tool | Why |
|------|-----|
| Figma connector | Designing screens before building them, and turning designs into code. |
| Code review and security review skills | Checking every change before it merges. |
| Architecture, testing strategy and documentation skills | Keeping the design and these documents in step with the code. |
| Browser automation | Testing the 3D world web page. |

### Optional

| Tool | Stars | Note |
|------|-------|------|
| [Mobile MCP](https://github.com/mobile-next/mobile-mcp) | 11k | Lets an agent drive a simulator or phone. Needs a computer with a simulator. |

### Not now

These belong to work that is on hold. Do not add them until that work starts.

| Tool | Stars | Waiting for |
|------|-------|-------------|
| [vLLM](https://github.com/vllm-project/vllm), [Ollama](https://github.com/ollama/ollama), [llama.cpp](https://github.com/ggml-org/llama.cpp) | 99k / 190k / 139k | Chatbot phase |
| [Vercel AI SDK](https://github.com/vercel/ai), [pgvector](https://github.com/pgvector/pgvector), [Docling](https://github.com/docling-project/docling), [Crawl4AI](https://github.com/unclecode/crawl4ai) | 29k / 24k / 72k / 89k | Chatbot phase |
| [pgRouting](https://github.com/pgRouting/pgrouting) | 1.5k | Navigation, after the POC |
| [Formbricks](https://github.com/formbricks/formbricks) | 13k | Only if ready-made surveys are wanted |

## Rules for adding a tool

1. It solves a problem the project has now, not one it might have later.
2. It is open source and actively maintained, or there is a written reason for the exception. Higgsfield and Tripo are the current exceptions, for 3D asset creation.
3. It is recorded in this file.
