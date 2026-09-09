# Welcome to your Expo app 👋

# Portfolio App

An Expo Router portfolio with two pages:

- **Featured**: larger projects and detailed project highlights.
- **Side Projects**: smaller experiments and activities.

Project content is kept in one typed catalog so new work can usually be added by editing data instead of duplicating screen layout code.

## Run The App

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm.cmd run web
```

The app also supports the usual Expo targets:

```bash
npm.cmd run android
npm.cmd run ios
```

Run the focused lint check:

```bash
npm.cmd run lint
```

The project uses Expo SDK 57. Read [AGENTS.md](AGENTS.md) before making Expo configuration or dependency changes.

## Where Content Lives

The main content file is [src/data/projects.ts](src/data/projects.ts).

It exports two arrays:

```ts
export const featuredProjects: Project[] = [];
export const sideProjects: Project[] = [];
```

The routes consume these arrays here:

- [src/app/index.tsx](src/app/index.tsx) renders `featuredProjects`.
- [src/app/explore.tsx](src/app/explore.tsx) renders `sideProjects`.

The reusable layout is in [src/components/project-showcase.tsx](src/components/project-showcase.tsx). Avoid putting project-specific content directly in the route files.

## Add A Project

Add one object to either `featuredProjects` or `sideProjects`:

```ts
{
   id: 'terminal-dashboard',
   title: 'Terminal Dashboard',
   category: 'Systems / Developer Tools',
   description:
      'A concise explanation of what the project does and what problem it solves.',
   highlight:
      'The strongest portfolio takeaway: what this project demonstrates about your skills.',
   tags: ['TypeScript', 'CLI', 'Automation'],
}
```

Required fields:

- `id`: unique stable identifier used by React when rendering the list.
- `title`: project name shown on the card.
- `category`: short grouping such as `IoT / Home Automation`.
- `description`: what the project does.
- `highlight`: why the project matters or what it demonstrates.
- `tags`: an array of technologies, techniques, or themes.

Use a lowercase kebab-case `id`, such as `smart-light-remote`. Do not reuse an existing id.

## Add Tags

Tags are plain strings in the `tags` array:

```ts
tags: ['Python', 'REST API', 'Raspberry Pi', 'Data Visualization'],
```

Keep tags short enough to wrap cleanly on a phone. Prefer a small set of useful tags over a long list of every tool used.

## Add Or Update Descriptions

Use `description` for the project summary and `highlight` for the portfolio angle:

```ts
description:
   'A small service that collects sensor readings and presents them in a browser dashboard.',
highlight:
   'Shows the full path from device communication to a usable data interface.',
```

Descriptions can be replaced without changing any component or route code.

## Add Links

Add an optional `links` array to provide demos, repositories, documentation, or related pages:

```ts
links: [
   { label: 'Live demo', href: 'https://example.com' },
   { label: 'View source', href: 'https://github.com/username/project' },
],
```

Links open through the shared [src/components/external-link.tsx](src/components/external-link.tsx) behavior. On native platforms, they use the in-app browser. Keep URLs public and verify them before publishing.

For AuraRank, the existing entry demonstrates the pattern:

```ts
links: [{ label: 'Visit aurarank.ca', href: 'https://aurarank.ca' }],
```

## Add Pictures

Each project supports optional media metadata:

```ts
media: [
   {
      kind: 'image',
      label: 'Prototype assembly photo',
      source: 'caliper-gauge/assembly.jpg',
   },
],
```

Recommended workflow for local images:

1. Add the file under `assets/images/projects/`, for example `assets/images/projects/assembly.jpg`.
2. Add a `media` entry to the project catalog.
3. Keep the label useful as fallback text, such as `CAD render` or `Prototype assembly photo`.
4. Keep images reasonably sized and use landscape images when possible so they fit the existing media frame.

**Current behavior:** local image sources registered in the `projectImages` map inside [src/components/project-showcase.tsx](src/components/project-showcase.tsx) render in the card. Missing image sources and all video sources fall back to a stable placeholder.

For a local asset, the renderer will need a static mapping because Metro cannot safely resolve arbitrary runtime strings:

```ts
const projectImages = {
   'caliper-gauge/assembly.jpg': require('@/assets/images/projects/assembly.jpg'),
};
```

The renderer passes `projectImages[media.source]` to `expo-image` when `media.kind === 'image'`. Add every new local image to that map as well as to the project catalog.

## Add Videos

Video metadata uses the same `media` array:

```ts
media: [
   {
      kind: 'video',
      label: 'Telemetry logger demo',
      source: 'https://example.com/telemetry-demo.mp4',
   },
],
```

**Current behavior:** video entries also render a stable placeholder. Native and web video playback has not been added yet. When video playback is needed, use the Expo SDK 57-compatible [`expo-video`](https://docs.expo.dev/versions/v57.0.0/sdk/video/) package and update `MediaSlot` to render a platform-compatible player. For a simple portfolio, an external YouTube or demo link in `links` is often lighter than bundling video files.

Do not commit large video files directly to the repository unless there is a strong reason. Prefer an optimized hosted video or a thumbnail plus external link.

## Multiple Media Items

The model supports multiple media entries:

```ts
media: [
   { kind: 'image', label: 'Front view', source: 'device/front.jpg' },
   { kind: 'image', label: 'Control board', source: 'device/board.jpg' },
   { kind: 'video', label: 'Demo clip', source: 'https://example.com/demo.mp4' },
],
```

The current card displays a carousel whenever a project has multiple media entries. Use the previous and next arrow controls to move through the media; the position indicator shows the active item. Projects with one media entry show the same media frame without carousel controls.

## Choose A Page

Add larger portfolio pieces to `featuredProjects` and smaller experiments to `sideProjects`:

```ts
export const featuredProjects: Project[] = [
   // Major work goes here.
];

export const sideProjects: Project[] = [
   // Smaller experiments go here.
];
```

The page headings and introductions are controlled by the route components. Change those in [src/app/index.tsx](src/app/index.tsx) or [src/app/explore.tsx](src/app/explore.tsx), not inside individual project objects.

## Change Identity Or Navigation

The current header uses placeholder portfolio identity text. Navigation labels and branding are platform-specific:

- Native tabs: [src/components/app-tabs.tsx](src/components/app-tabs.tsx)
- Web tabs: [src/components/app-tabs.web.tsx](src/components/app-tabs.web.tsx)
- Global dark theme: [src/constants/theme.ts](src/constants/theme.ts) and [src/global.css](src/global.css)

Keep the two route names aligned across both tab implementations:

- Route `index` maps to `/`.
- Route `explore` maps to `/explore`.

## Add A New Section Or Content Type

For a new field, first add it to the `Project` type in `src/data/projects.ts`, then render it in `ProjectCard` inside `src/components/project-showcase.tsx`.

Example:

```ts
export type Project = {
   // Existing fields...
   year?: string;
};
```

Then render it conditionally:

```tsx
{project.year && (
   <ThemedText type="small" themeColor="textSecondary">
      {project.year}
   </ThemedText>
)}
```

This keeps the data model optional for older entries while allowing newer projects to include additional information.

## Before Publishing

1. Replace placeholder identity text with your name, headline, and contact links.
2. Replace draft descriptions with accurate project details.
3. Add real screenshots, CAD renders, or demo links where available.
4. Check that external links work on both web and native.
5. Avoid publishing private client information, credentials, vehicle identifiers, or restricted project material.
6. Run validation:

```bash
npm.cmd run lint
npx.cmd expo export --platform web
```

The static export should include both `/` and `/explore` routes.

## Get started

1. Install dependencies

   ```bash
   npm install
   ```

2. Start the app

   ```bash
   npx expo start
   ```

In the output, you'll find options to open the app in a

- [development build](https://docs.expo.dev/develop/development-builds/introduction/)
- [Android emulator](https://docs.expo.dev/workflow/android-studio-emulator/)
- [iOS simulator](https://docs.expo.dev/workflow/ios-simulator/)
- [Expo Go](https://expo.dev/go), a limited sandbox for trying out app development with Expo

You can start developing by editing the files inside the **app** directory. This project uses [file-based routing](https://docs.expo.dev/router/introduction).

## Get a fresh project

When you're ready, run:

```bash
npm run reset-project
```

This command will move the starter code to the **app-example** directory and create a blank **app** directory where you can start developing.

### Other setup steps

- To set up ESLint for linting, run `npx expo lint`, or follow our guide on ["Using ESLint and Prettier"](https://docs.expo.dev/guides/using-eslint/)
- If you'd like to set up unit testing, follow our guide on ["Unit Testing with Jest"](https://docs.expo.dev/develop/unit-testing/)
- Learn more about the TypeScript setup in this template in our guide on ["Using TypeScript"](https://docs.expo.dev/guides/typescript/)

## Learn more

To learn more about developing your project with Expo, look at the following resources:

- [Expo documentation](https://docs.expo.dev/): Learn fundamentals, or go into advanced topics with our [guides](https://docs.expo.dev/guides).
- [Learn Expo tutorial](https://docs.expo.dev/tutorial/introduction/): Follow a step-by-step tutorial where you'll create a project that runs on Android, iOS, and the web.

## Join the community

Join our community of developers creating universal apps.

- [Expo on GitHub](https://github.com/expo/expo): View our open source platform and contribute.
- [Discord community](https://chat.expo.dev): Chat with Expo users and ask questions.
