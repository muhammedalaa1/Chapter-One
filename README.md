# Task Manager

A simple Task Manager built with React Native and Expo (SDK 58). You can add tasks, mark them as complete, and delete them.

## Features

- **Add a task.** Type a short description and tap **Add** (or press the keyboard's return key). Blank input is ignored, and the Add button is disabled until you type something.
- **Mark as complete.** Tap a task to toggle it. A completed task gets a filled checkmark, a strikethrough and muted text. Tap it again to undo.
- **Edit a task.** Tap the blue **✎** to rename a task in place. Press return or tap anywhere else to save. If you clear the text, the old title is kept.
- **Filter tasks.** Use the **All / Active / Completed** tabs above the list. Each tab shows how many tasks it holds.
- **Delete a task.** Tap the red **✕** on the right of a task.
- **Task list.** Complete and incomplete tasks are shown together under **All**, newest first. The header shows a "2 of 5 done" summary, and an empty-state message appears when there are no tasks.
- **Feedback.** New tasks fade in, deleted tasks slide out, the list animates to its new layout, the filter highlight slides to the selected tab, and buttons dim while pressed. On a phone you also feel a short vibration when you add, edit, complete or delete a task.
- Light and dark mode follow the system setting.

> Tasks live in memory only (local state, as the brief asks), so they reset when the app restarts.

## Setup and running

You need **Node.js 22.18 or newer** (for the test runner) and the **Expo Go** app on your phone. Expo Go must support SDK 58, so update it from the App Store or Play Store.

```bash
git clone https://github.com/muhammedalaa1/Chapter-One.git
cd Chapter-One
npm install
npx expo start
```

Scan the QR code with Expo Go (Android) or the Camera app (iOS). Press `a` for an Android emulator, `i` for an iOS simulator, or `w` for web.

**Stuck on "Opening project…"?** Your phone can't reach your computer. This happens on a different Wi-Fi network, a VPN or a corporate network. Use a tunnel instead:

```bash
npx expo start --tunnel
```

### Scripts

| Command | What it does |
| --- | --- |
| `npm start` | Start the Expo dev server |
| `npm test` | Run the task reducer unit tests (Node's built-in test runner) |
| `npm run lint` | Lint with ESLint (`eslint-config-expo`) |
| `npx tsc --noEmit` | Type-check |

## Architecture

```
src/
  app/                      # Expo Router routes (screens only)
    _layout.tsx             # Root Stack + light/dark navigation theme
    index.tsx               # Tasks screen: owns state, passes it down as props
  features/tasks/
    task.ts                 # Task type
    tasks-reducer.ts        # Pure reducer (add / edit / toggle / delete) + filterTasks
    tasks-reducer.test.ts   # Unit tests for the reducer
    use-tasks.ts            # useReducer + filter state + actions + haptic feedback
    components/             # Presentational components (props only; the only local state is text being typed)
      tasks-header.tsx
      task-input.tsx
      task-filter.tsx
      task-list.tsx
      task-item.tsx
  components/               # Shared themed primitives (ThemedText, ThemedView)
  constants/theme.ts        # Colors, spacing, fonts
  hooks/                    # useTheme, useColorScheme
```

**State management.** All task state is local component state. `useTasks()` wraps React's `useReducer` around a pure `tasksReducer` and keeps the selected filter in `useState`. The filtered list is calculated on each render, not stored. The screen calls the hook and passes the tasks and the callbacks (`onAdd`, `onEdit`, `onToggle`, `onDelete`, `onChange`) down to the presentational components as props. The only other state is text being typed: the new-task input in `TaskInput`, and the edit draft in `TaskItem`. The app uses no Context, Redux or storage. Because the reducer is a plain function, it can be unit-tested without React Native.

The React Compiler is enabled in `app.json`, so there are no manual `useMemo` or `useCallback` calls.

## Third-party libraries

| Library | Purpose |
| --- | --- |
| `expo` | App runtime, dev server and tooling |
| `expo-router` | File-based navigation (`src/app/`) and the theme provider |
| `react-native-reanimated` (+ `react-native-worklets`) | Enter, exit and layout animations for task rows |
| `react-native-safe-area-context` | Keeps content clear of the notch and status bar |
| `expo-haptics` | Vibration feedback when you add, edit, complete or delete a task |
| `expo-splash-screen`, `expo-status-bar`, `expo-system-ui`, `expo-font`, `expo-constants`, `expo-linking`, `react-native-screens`, `react-native-gesture-handler`, `react-native-web` | Expo template infrastructure that Expo Router and the app shell need |

Dev: `typescript`, `eslint` + `eslint-config-expo`, `@types/node` (types for the Node test runner).
