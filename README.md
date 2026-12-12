# ReactJS Revision: Interview Preparation

Namaste React — question-and-answer notes for revision.

## React performance

### Q: Why is React considered fast?

**A:** React helps build fast, responsive user interfaces by updating the parts of the UI that need to change instead of requiring us to manually rebuild the whole page. When state or props change, React renders the affected component tree, compares the result with the previous render, and commits the necessary changes to the browser DOM. React can also batch updates to avoid doing redundant work. This approach is often efficient, though actual performance depends on the app and how it is written.

### Q: What is the Virtual DOM, and how does it relate to React's performance?

**A:** The Virtual DOM is a common way to describe React's in-memory UI representation. React uses render results to determine what changed and then applies the required updates to the real DOM. Comparing render results is part of the process; it is not automatically faster than every direct DOM operation. React's benefit is that it provides a predictable declarative model and handles update coordination for us.

### Q: Does React update only one DOM node whenever state changes?

**A:** Not necessarily. React may render multiple components to determine the next UI, then commit the DOM changes it determines are needed. A component render does not always mean every element it returns is rewritten in the DOM. Good component structure and avoiding unnecessary work help maintain performance.

### Q: Is React always fast?

**A:** No library makes every app automatically fast. Large or unnecessary renders, expensive calculations, huge lists, and slow network or browser work can still cause delays. Measure performance and use tools and techniques such as React DevTools Profiler, list virtualization, memoization when it helps, and code splitting where appropriate.

## npm, npx, and Parcel

### Q: What is `npm`?

**A:** `npm` (Node Package Manager) is used to install and manage packages, and to run scripts defined in `package.json`.

```bash
npm install
npm install parcel --save-dev
npm run start
```

### Q: What is `npx`?

**A:** `npx` runs a package's command-line executable without requiring you to type its path inside `node_modules/.bin`. It is included with modern npm versions.

### Q: What is the difference between `npm` and `npx`?

**A:** `npm` manages packages and project scripts; `npx` runs package executables. For example, `npx parcel` invokes Parcel's command-line tool.

### Q: What does `npx parcel index.html` do?

**A:** It runs Parcel with `index.html` as the entry file. Parcel builds the app as needed and starts a local development server. The terminal prints the local URL. Keep the command running while developing; press `Ctrl+C` to stop the server.

```bash
npx parcel index.html
```

> Make sure the entry file is named `index.html` (ending in `l`). Use `index.htm` only if that is the actual filename.

### Q: Why use `npx parcel` if Parcel is already installed?

**A:** Parcel is listed as a development dependency in this project. `npx` finds and runs the project-local Parcel executable, so the project uses its installed version. If a command's package is not installed locally, `npx` may obtain a temporary copy to run, depending on npm version and options.

## What Parcel does

### Q: What is Parcel?

**A:** Parcel is a web application bundler. It follows the files imported or referenced by an entry file, transforms them when needed (for example JSX, TypeScript, CSS, and images), and creates bundles the browser can load. Parcel provides a development server and production build commands.

### Q: What happens when I run `npx parcel index.html`?

**A:** This starts Parcel's development server (the default `serve` command). Parcel processes the HTML entry and its dependencies, serves the app locally, watches for edits, and rebuilds affected output as files change. The default address is usually `http://localhost:1234`; Parcel prints the actual address in the terminal.

### Q: What does Parcel do in development mode?

**A:** Development mode is intended for local work. Parcel serves the app, rebuilds changed files, and supports fast feedback through browser reloads or Hot Module Replacement. Development output prioritizes quick iteration over production size optimizations.

### Q: What is HMR?

**A:** HMR means **Hot Module Replacement**. It lets Parcel update changed modules in the browser without reloading the entire page when the code and framework support it. This can preserve the app's current state. CSS updates are commonly applied without a full page reload; React projects can use React Fast Refresh through Parcel's framework support. If HMR is unavailable for a change, Parcel may reload the page instead.

### Q: What does Parcel's file watcher do?

**A:** The watcher monitors project files for changes. When a file changes, Parcel uses the dependency graph to figure out what is affected and rebuilds the necessary parts, then updates the browser. Parcel uses a native C++ watcher integrated with operating system file-watching features; you generally do not configure a separate watcher yourself.

### Q: What is Parcel's cache used for?

**A:** Parcel caches build results on disk (by default in `.parcel-cache`). On later builds, it can reuse valid results and rebuild only what needs updating, which can speed up development and restarts. The cache is invalidated when relevant source files, configuration, plugins, or build dependencies change. The cache directory should generally be ignored by Git.

### Q: How do I make a production build with Parcel?

**A:** Run the `build` command with the entry file. Parcel builds once and exits, writing deployable output to `dist/` by default.

```bash
npx parcel build index.html
```

### Q: How is a production build different from a development build?

**A:** A production build is optimized for deployment. Parcel enables optimizations such as minification, tree shaking (removing unused code), scope hoisting, and content-hashed output filenames. The development server is for local iteration; `parcel build` creates files to deploy.

### Q: What does `parcel watch` do?

**A:** `npx parcel watch index.html` rebuilds when files change but does not serve the app over Parcel's development HTTP server. It is useful when another server already serves the files or when building a library.

### Q: How is `npm run start` different from `npx parcel index.html`?

**A:** `npm run start` runs the `start` script configured in `package.json`. `npx parcel index.html` directly runs Parcel's executable with `index.html` as an argument. A project can define a start script such as `"start": "parcel index.html"`, then start the server with `npm run start`.

## Project files and dependencies

### Q: What is `package.json`?

**A:** It stores project metadata, scripts, and dependency declarations, including the packages the project needs.

### Q: What is `package-lock.json`?

**A:** It records the exact dependency versions and dependency tree installed for the project. This helps different installs use a consistent dependency set.

### Q: What is `node_modules`?

**A:** It is the directory containing packages installed for the project, including their files and dependencies.

### Q: What are transitive dependencies?

**A:** They are packages that a dependency uses. For example, if Parcel depends on another package, that package is a transitive dependency of this project.



### 15-11-2026

## JSX and React

### Q: Is JSX part of React?

**A:** No. JSX and React are separate things. React is a JavaScript library for building user interfaces; JSX is a syntax extension for JavaScript that lets us write markup-like code inside JavaScript. They are often used together, but React does not require JSX.

### Q: What is JSX?

**A:** JSX stands for **JavaScript XML**. It is a JavaScript syntax extension that looks similar to HTML and describes the UI elements a component should return. JSX is not HTML: it is written in a JavaScript file and must be transformed into regular JavaScript before browsers can run it.

```jsx
const heading = <h1>Hello, React!</h1>;
```

### Q: Can we write a React project without JSX?

**A:** Yes. We can create React elements by calling `createElement` from React directly. JSX is optional; it mainly makes UI code easier to read and write, especially when the markup is nested.

```js
import { createElement } from 'react';

const heading = createElement('h1', null, 'Hello, React!');
```

### Q: How does JSX become something the browser can run?

**A:** A build tool such as Parcel uses a JSX transform to convert JSX into JavaScript calls that create React elements. The browser does not understand JSX syntax by itself. With the modern JSX transform, we usually do not need to import React just to write JSX, though we still import React APIs that our code uses.

### Q: What is the interview answer for “Is JSX required to use React?”

**A:** “No. JSX is optional syntax that is commonly used with React. It makes UI descriptions readable, and a build tool transforms it into JavaScript. We can write React without JSX by using `createElement`.”

### Q: Is writing JSX inside a JavaScript file correct?

**A:** Yes, when the project uses a tool that understands and transforms JSX. JSX is a JavaScript syntax extension, so a browser cannot parse raw JSX as ordinary JavaScript on its own.

### Q: If the browser does not understand JSX, why does JSX render in the UI?

**A:** Parcel processes the source before the browser runs it. Its built-in JavaScript transformer compiles JSX into JavaScript that creates React elements. Parcel then serves the transformed bundle. In the browser, React DOM takes the React elements and updates the actual DOM, which is what appears in the page.

```text
JSX source → Parcel transforms it → browser runs JavaScript → React DOM updates the page
```

### Q: Does Parcel use Babel to transform JSX?

**A:** Parcel supports JSX out of the box. In Parcel 2, its built-in transformer handles JSX by default; Babel can be added for custom transforms or plugins, but it is not necessarily the default tool doing the JSX transformation. Parcel's documentation describes its built-in JavaScript compiler as SWC-based.

### Q: What is the difference between transforming JSX and rendering the UI?

**A:** **Transforming** is a build-time step: Parcel converts JSX syntax into JavaScript. **Rendering** happens in the browser: React DOM reads the React elements produced by that JavaScript and applies updates to the browser DOM. Parcel prepares the code; React and React DOM create and update the UI at runtime.

## React components

### Q: What is a component in React?

**A:** A component is a reusable, self-contained part of a user interface. It is usually a JavaScript function that returns a description of what React should display. Components can receive data through props and can be combined or nested to build larger parts of a page. Component names must start with a capital letter.

```jsx
function Welcome() {
  return <h1>Welcome!</h1>;
}
```

### Q: How many main types of React components are there?

**A:** The two main types traditionally taught are **function components** and **class components**. Function components are the recommended choice for new code. Class components are still supported, and you may see them in older codebases.

### Q: What is a function component?

**A:** A function component is a JavaScript function whose name starts with a capital letter and which returns React elements (often written with JSX). It can use Hooks, such as `useState`, to handle state and other React features.

```jsx
function Counter() {
  return <button>Count</button>;
}
```

### Q: What is a class component?

**A:** A class component is a JavaScript class that extends React's `Component` class and defines a `render()` method that returns React elements. Class components can use `this.state` and `this.setState()` for state. Hooks are not used inside class components.

```jsx
import { Component } from 'react';

class Welcome extends Component {
  render() {
    return <h1>Welcome!</h1>;
  }
}
```

### Q: Which type of component should I use in a new React project?

**A:** Use function components. They work with Hooks and are the current recommended style. Learn class components so you can understand and maintain older React code.

### Q: What is a concise interview answer for “What are React components?”

**A:** “Components are reusable building blocks of a React UI. The two main types are function components and class components. Function components are preferred in modern React; class components remain supported, mainly for existing code.”

### Q: What is component composition in React?

**A:** Component composition means building a larger UI by combining smaller components. A parent component can render child components, pass them data through props, and arrange them into a page. This encourages reuse and keeps each component focused on a clear part of the interface.

```jsx
function Header() {
  return <h1>My Shop</h1>;
}

function ProductCard({ name }) {
  return <p>Product: {name}</p>;
}

function App() {
  return (
    <main>
      <Header />
      <ProductCard name="Tea" />
      <ProductCard name="Coffee" />
    </main>
  );
}
```

Here, `App` composes `Header` and `ProductCard` to form a larger UI. The `name` prop lets the same `ProductCard` component display different products.

### Q: What is a concise interview answer for “What is component composition?”

**A:** “Component composition is the practice of assembling a user interface from smaller components. Parent components render child components and can pass them data through props, which makes the UI easier to reuse and maintain.”


### 16-11-2026

## Babel

### Q: What is Babel?

**A:** Babel is a JavaScript compiler and toolchain. It can transform newer JavaScript syntax into syntax supported by the environments we target, and it can transform JSX into regular JavaScript. Babel applies transformations through plugins and presets.

### Q: Why is Babel used?

**A:** Babel helps developers write modern JavaScript or JSX while supporting build targets that may not understand that source syntax. It can also apply custom code transformations through plugins. The exact output depends on the configured targets, plugins, and presets.

### Q: How does Babel transform JSX?

**A:** A JSX transform converts JSX markup into JavaScript calls that create React elements. For example, JSX such as `<h1>Hello</h1>` is transformed into JavaScript using the React JSX runtime. The browser runs the resulting JavaScript, not the original JSX syntax.

### Q: What are Babel plugins and presets?

**A:** A **plugin** performs a specific transformation. A **preset** is a reusable collection of plugins and configuration for a common set of transformations. For example, `@babel/preset-react` configures transformations for React JSX.

### Q: Does this project need Babel for Parcel to understand JSX?

**A:** No separate Babel setup is required for the project's basic JSX use. Parcel supports JSX out of the box using its built-in JavaScript transformer. Babel can be configured with Parcel when a project needs custom Babel plugins or transformations.

### Q: Does Babel make every JavaScript feature work in every browser?

**A:** No. Babel can transform syntax, but some newer JavaScript APIs need runtime polyfills if the target environment does not provide them. Which transformations or polyfills are needed depends on the project's browser targets and configuration.

### Q: What is a concise interview answer for “What is Babel?”

**A:** “Babel is a JavaScript compiler that transforms modern JavaScript and JSX into code suited to configured environments. It uses plugins and presets to decide which transformations to apply. Tools such as Parcel can provide JSX transformation without requiring a separate Babel setup.”

## Web security: Cross-Site Scripting (XSS)

### Q: What is a Cross-Site Scripting attack?

**A:** Cross-Site Scripting (**XSS**) is a security vulnerability where an attacker gets a website to run unwanted script in another user's browser. It often happens when untrusted input is inserted into a page as executable HTML or JavaScript instead of being treated safely as data. The script runs in the context of the vulnerable site and may be able to act as that user or access data available to the page.

### Q: What are common types of XSS?

**A:** The common categories are:

- **Stored XSS:** Malicious content is saved by the application (for example, in a comment) and runs when other users view it.
- **Reflected XSS:** Untrusted input from a request is immediately included in the response page unsafely.
- **DOM-based XSS:** Client-side JavaScript puts untrusted data into an unsafe DOM location, causing the browser to interpret it as code or markup.

### Q: How does React help prevent XSS?

**A:** React escapes text rendered through normal JSX expressions, so a string is treated as text rather than parsed as HTML. This helps prevent many injection issues, but it does not make every use of untrusted data safe. Avoid inserting untrusted HTML with `dangerouslySetInnerHTML`; if displaying user-authored HTML is required, sanitize it with a trusted HTML sanitizer and handle URLs and other contexts safely.

```jsx
function Comment({ text }) {
  // React renders text as text by default
  return <p>{text}</p>;
}
```

### Q: Is React alone enough to prevent XSS?

**A:** No. React's default escaping is helpful, but unsafe HTML insertion, unsafe URL handling, or other direct DOM APIs can still create vulnerabilities. Use context-appropriate output encoding or sanitization, avoid dangerous injection points, and consider Content Security Policy as an extra layer rather than the main fix.

### Q: What is a concise interview answer for “What is XSS?”

**A:** “XSS is a vulnerability that lets an attacker cause their script to run in another user's browser through a trusted website. React escapes normal text expressions by default, but developers must still avoid unsafe HTML insertion and sanitize untrusted HTML when it is necessary.”


### 17-11-2026

## React props

### Q: What are props in React?

**A:** Props (short for **properties**) are inputs that a parent component passes to a child component. They let the parent provide data or behavior so the child can render or respond accordingly. Props can hold strings, numbers, objects, arrays, functions, and other JavaScript values.

```jsx
function Greeting({ name }) {
  return <h1>Hello, {name}!</h1>;
}

function App() {
  return <Greeting name="Uday" />;
}
```

Here, `App` passes the `name` prop to `Greeting`.

### Q: How does a function component receive props?

**A:** A function component receives one props object as its argument. We commonly use object destructuring to read individual props, as in `function Greeting({ name })`. The equivalent without destructuring is `function Greeting(props)` and then using `props.name`.

### Q: Are props read-only?

**A:** Yes. A component should treat its props as read-only and must not change them. If a value needs to change, the component that owns the value should update its state and pass the new value down as a prop.

### Q: Can we pass a function as a prop?

**A:** Yes. A parent can pass a function to a child as a prop. This is commonly used to let a child notify the parent about an event, such as a button click.

```jsx
function SaveButton({ onSave }) {
  return <button onClick={onSave}>Save</button>;
}
```

### Q: What is the difference between props and state?

**A:** Props are inputs received from a parent component; the receiving component reads them but does not change them. State is data managed by a component that can change over time, usually through a state setter such as `setCount`. When state changes, React renders again, and the component may then receive updated props from its parent.

### Q: What is the `children` prop?

**A:** When JSX is nested inside a component's opening and closing tags, React passes that nested content to the component in a prop named `children`.

```jsx
function Card({ children }) {
  return <section className="card">{children}</section>;
}

<Card><p>Card content</p></Card>
```

### Q: What is a concise interview answer for “What are props?”

**A:** “Props are read-only inputs passed from a parent component to a child. They allow components to be configured with data, nested content, or callback functions, which supports reusable component design.”

## Config-driven UI

### Q: What is a config-driven UI?

**A:** A config-driven UI is an approach where some UI choices—such as which components to show, their order, labels, or options—come from configuration data instead of being individually hard-coded in the component. React still renders the UI; the configuration tells the application which of its existing components to use and how to configure them.

```jsx
const sections = [
  { type: 'heading', text: 'Featured products' },
  { type: 'product', name: 'Tea' },
  { type: 'product', name: 'Coffee' },
];

function Page() {
  return (
    <main>
      {sections.map((section, index) => {
        if (section.type === 'heading') {
          return <h2 key={index}>{section.text}</h2>;
        }
        if (section.type === 'product') {
          return <p key={index}>Product: {section.name}</p>;
        }
        return null;
      })}
    </main>
  );
}
```

Here, the `sections` configuration controls which items appear and in what order. In a larger application, the configuration might come from a local file, an API, or a content management system.

### Q: Why use a config-driven UI?

**A:** It can make repeated screens easier to reuse and allow certain content or layout choices to change through configuration. It is useful for things such as navigation menus, product lists, forms, and dashboards that follow a known set of component patterns.

### Q: Does config-driven UI mean the configuration can create any UI or run code?

**A:** No. Configuration normally selects from components and behaviors that the application has explicitly implemented. Keep the allowed component types defined in code, validate configuration data, and do not execute arbitrary code or unsanitized HTML from a configuration source.

### Q: What is a concise interview answer for “What is config-driven UI?”

**A:** “Config-driven UI means describing UI choices in data and using React components to render that data. Instead of hard-coding every repeated screen, the app maps a validated configuration to a known set of components, which improves reuse and makes supported layouts easier to change.”

## Rendering lists

### Q: What is the `key` prop when rendering a list?

**A:** `key` is a special value React uses to identify each item in a rendered list. It helps React match items between renders when the list changes. Pass a stable, unique value such as an item's ID:

```jsx
{restaurants.map((restaurant) => (
  <RestaurantCard
    key={restaurant.id}
    id={restaurant.id}
    restaurant={restaurant}
  />
))}
```

React uses `key` internally and does not pass it to `RestaurantCard` as a prop. The component can read `id` and `restaurant`, because those are regular props. If the component needs the ID, pass it separately as `id`, then read it with `const { id, restaurant } = props` or `function RestaurantCard({ id, restaurant })`.

### Q: Why is `props.key` undefined?

**A:** React reserves `key` for its own list rendering. Even though we write `key={restaurant.id}`, the component cannot access it through `props.key`. Pass the same value using another prop name, such as `id={restaurant.id}`, if the component needs it.

### Q: Why should we use keys on components rendered from a list?

**A:** A key gives each list item a stable identity among its siblings. When items are added, removed, or reordered, React uses the keys to match each new item with the corresponding item from the previous render and update the right component and DOM. This also helps React preserve the correct component state for each item.

In this app, `key={restaurant.id}` is a good choice because each restaurant has a stable ID. The key belongs on the top-level element returned for each item inside `restaurants.map()`—here, that is `<RestaurantCard />`.

### Q: Can I use the array index as a key?

**A:** Prefer a stable ID from the data. An array index may work for a list that never changes order and never has items inserted or removed. But when a list changes, indexes can point to different items, which may cause React to reuse the wrong component or preserve state on the wrong row. Avoid generating a new key on every render, such as with `Math.random()`, because React will treat each item as new each time.

### Q: Do keys need to be unique everywhere in the app?

**A:** No. Keys need to be unique among siblings in the same rendered list. The same key can appear in a different list elsewhere.


### 19-11-2026

## Named exports and default exports

### Q: What is an export in JavaScript?

**A:** An export makes a value from one JavaScript module available for another module to import. In a React project, this lets us keep components, data, and constants in separate files and reuse them elsewhere.

### Q: What is a default export?

**A:** A default export marks one main value as the default value provided by a module. A module can have only one default export. The importing file can choose its own local name, and the import does not use braces.

```js
// RestaurantCard.js
function RestaurantCard() {
  return <div>Restaurant</div>;
}

export default RestaurantCard;
```

```js
// Body.js
import RestaurantCard from './RestaurantCard';
```

### Q: What is a named export?

**A:** A named export exports a value by its declared name. A module can have multiple named exports. To import one, use braces and refer to the exported name (or explicitly rename it with `as`).

```js
// constants.js
export const LOGO_URL = 'https://example.com/logo.png';
export const APP_NAME = 'Restaurant App';
```

```js
// HeadingComponent.js
import { LOGO_URL, APP_NAME } from './constants';
```

### Q: What is the difference between named and default exports?

**A:** A default export is the module's single default value and can be given any local name when imported. Named exports are identified by their exported names; import them in braces, matching those names or providing an explicit alias. A module can contain named exports and one default export together.

### Q: Which export styles does this project use?

**A:** The components such as `Body` and `RestaurantCard` use default exports. `constants.js` uses a named export for `LOGO_URL`, which is imported using braces: `import { LOGO_URL } from '../utils/constants';`.

### Q: What is a concise interview answer for “What is the difference between named and default exports?”

**A:** “A module can have multiple named exports, which are imported by name inside braces. It can have one default export, imported without braces and assigned any local name. Both styles let us share code between modules.”

## What happens when state changes?

### Q: What happens when state changes in React?

**A:** When we call a state setter such as `setCount`, React queues a state update and schedules a re-render. React calls the component again using the new state to produce a new UI description. It compares that result with the previous one, then commits only the necessary changes to the DOM. The browser paints the updated screen. The page is not reloaded from scratch.

```text
State setter called → React renders with new state → React commits needed DOM changes → browser paints
```

### Q: Does calling a state setter change the state variable immediately?

**A:** No. A state variable is a snapshot for the current render. Calling its setter requests a future render; it does not change the value already captured by the current function or its event handler. The next render receives the updated state value.

### Q: Does every state change update the whole DOM?

**A:** No. React may call components to calculate the next UI, but during the commit it updates only the DOM parts that need to change. If the state setter receives a value equal to the current state, React may skip rendering work.

### Q: What is a concise interview answer for “What happens when state changes?”

**A:** “A state setter queues an update. React re-renders the affected component with the new state, compares the new UI description with the previous one, and commits the necessary DOM updates. The current render keeps its original state snapshot; the new value is available in the next render.”


### 21-11-2026

## React Fiber

### Q: What is React Fiber?

**A:** React Fiber is the internal reconciliation architecture introduced in React 16. It represents work on the React component tree as units called **fibers**. React uses this architecture to track component work, updates, and the relationship between parts of the tree while deciding what needs to change.

### Q: Why was Fiber introduced?

**A:** Fiber was designed to give React more control over rendering work. It lets React break rendering work into smaller units and schedule that work, which supports prioritizing important updates and, when appropriate, pausing and resuming render work. This helps React stay responsive during complex updates.

### Q: Is Fiber the same as the Virtual DOM or the DOM?

**A:** No. The DOM is the browser's actual page structure. React elements (often called the Virtual DOM informally) describe the UI. Fiber is React's internal data structure and reconciliation architecture for working through the component tree and updates. A renderer such as React DOM applies committed changes to the browser DOM.

### Q: Does Fiber mean React renders on multiple threads?

**A:** No. Fiber's scheduling and interruptible rendering model does not mean React automatically uses multiple JavaScript threads. JavaScript in a page usually runs on the main thread; React can yield between units of render work so the browser can handle other tasks. The commit phase applies the finished changes to the host environment.

### Q: What is a concise interview answer for “What is React Fiber?”

**A:** “React Fiber is React's reconciliation architecture, introduced in React 16. It models rendering as units of work and gives React a way to schedule and prioritize that work, including pausing and resuming render work when appropriate. It helps React manage updates responsively; it is not the browser DOM or a separate package.”

## React reconciliation

### Q: What is React's reconciliation algorithm?

**A:** Reconciliation is the process React uses after a render to compare the new React element tree with the previous one and determine what needs to change. React uses those results to prepare the minimal necessary updates for the renderer to commit, instead of replacing the entire DOM tree each time.

### Q: How does reconciliation match elements?

**A:** React uses the elements' types, their positions in the tree, and keys to determine identity. If an element remains the same type in the same place, React can update its changed props and preserve its state. If the type changes, React generally replaces that part of the tree. For children rendered from a list, stable keys help React match each item when items move, are added, or are removed.

### Q: What is the relationship between Fiber and reconciliation?

**A:** Reconciliation is the work of figuring out how the rendered tree changed. Fiber is React's internal architecture for representing and scheduling that work. Fiber lets React manage the work in units; reconciliation determines which updates are needed.

### Q: What is a concise interview answer for “What is reconciliation?”

**A:** “Reconciliation is how React compares the UI description from the latest render with the previous one and determines the necessary updates. Element types and keys help React identify what can be reused, updated, or replaced; the renderer then commits the resulting changes.”

### Q: What is the diffing algorithm in React?

**A:** The **diffing algorithm** is the comparison step React uses to find differences between the UI tree from the previous render and the tree from the new render. React uses these differences to decide which parts can be reused, which need to be updated, and which need to be removed or created. The renderer then commits the required changes.

For example, if a component returns `<h1>Hello</h1>` and then returns `<h1>Hi</h1>`, the element type is still `h1`, so React can reuse that DOM element and update its text. If the element type changes, React may replace that part of the tree. Stable keys help it match items in lists when their order changes.

### Q: How is diffing different from reconciliation?

**A:** Diffing means comparing the previous and next UI descriptions to spot changes. Reconciliation is the broader process of deciding how React should handle those changes—what to reuse, update, replace, or remove—before the renderer commits the result.

### Q: Does React search for the mathematically smallest possible set of changes?

**A:** React uses practical heuristics based on element types and keys to make comparisons efficient. Its exact diffing details are implementation details and may change, so application code should rely on documented behavior such as stable keys and component identity rather than internal algorithm specifics.

### Q: What is a concise interview answer for “What is React's diffing algorithm?”

**A:** “React's diffing algorithm compares the UI descriptions from two renders and identifies what changed. It uses element types and stable keys to determine what can be reused or needs to be replaced, and reconciliation uses that information to prepare the updates for the DOM.”

## Virtual DOM

### Q: What is the Virtual DOM in React?

**A:** “Virtual DOM” is a common informal term for React's in-memory descriptions of the UI, represented by React elements and related internal data. These descriptions are JavaScript values; they are not the browser's actual DOM nodes. When a component renders, React gets a new UI description and uses reconciliation to decide which changes, if any, should be committed to the real DOM.

### Q: How does the Virtual DOM relate to the real DOM?

**A:** The real DOM is the browser's tree of page nodes. React elements describe what the UI should look like. React compares the latest description with the previous one, then React DOM applies the necessary changes to the browser DOM. A re-render does not automatically mean the whole real DOM is replaced.

```text
Component render → React element descriptions → reconciliation → React DOM commits needed changes
```

### Q: Is the Virtual DOM always faster than directly updating the DOM?

**A:** Not automatically. React's main benefit is a declarative component model and a consistent way to calculate and coordinate UI updates. Performance depends on the application, the work components do, and the updates required; a comparison step by itself is not guaranteed to be faster than every direct DOM operation.

### Q: What is a concise interview answer for “What is the Virtual DOM?”

**A:** “The Virtual DOM is an informal name for React's in-memory UI descriptions. React uses the latest descriptions during reconciliation to determine the necessary changes, and React DOM commits those changes to the browser's real DOM. It doesn't mean React replaces the entire DOM on every render.”


### 22-11-2026

## Fetching data and rendering the UI

### Q: What are two common approaches to loading data for a page?

**A:** Two common patterns are:

1. **Fetch data before showing the page content:** The application waits for required data, then renders the data-filled UI. This can be useful when the page cannot be meaningfully displayed without that data, but waiting may leave the user looking at a blank screen unless a loading state is shown.
2. **Render a useful UI first, then fetch data:** The application quickly shows the page structure or a loading placeholder, starts the request, and updates the UI when data arrives. This provides immediate visual feedback, but the user may see loading or placeholder content while waiting.

### Q: Which approach does React use?

**A:** React does not mandate one data-fetching approach. In a client-rendered app, a common pattern is to render an initial loading state, fetch data after the component is added to the page (often with an Effect or a data-fetching library), save the result in state, and render again with the data. Frameworks can instead load or prefetch data before or during rendering, including on the server.

```text
Render loading UI → request data → store response → render UI with data
```

### Q: Why show the UI before the API response arrives?

**A:** Showing a meaningful page structure, skeleton, or loading message gives the user immediate feedback instead of a blank screen. When the response arrives, state is updated and React renders the UI with the new data. The app should also handle loading, error, and empty-result states.

### Q: Is “render first, fetch later” always faster or better?

**A:** Not always. It can improve perceived responsiveness by showing something quickly, but it does not make the network request itself faster. If the page requires data before it can be useful, or if server rendering and prefetching are available, loading data earlier may be a better choice. Choose based on the page and its user experience.

### Q: What is a concise interview answer for “How do you fetch and render API data in React?”

**A:** “I render an initial loading state, start the data request using the app's data-fetching approach, and store the response in state or a cache. When the data arrives, React renders again with the results. I also handle loading, error, and empty states. React does not require every app to fetch only after rendering; frameworks can load or prefetch data earlier.”

## `useEffect`

### Q: What is `useEffect`?

**A:** `useEffect` is a React Hook for synchronizing a component with something outside React, such as a network connection, browser event listener, timer, or third-party widget. It takes a setup callback and an optional dependency array. Call it at the top level of a function component or custom Hook.

### Q: When does the `useEffect` callback run?

**A:** React first renders the component and commits the UI update. Then it runs the Effect setup callback. When dependencies change, React runs the previous cleanup (if one was returned), then runs the setup with the new values. When the component is removed, React runs the final cleanup.

### Q: What does the dependency array control?

**A:**

- `useEffect(callback)` with no array: setup runs after every commit.
- `useEffect(callback, [])`: setup runs after the initial commit; cleanup runs when the component is removed. In development, Strict Mode can run an extra setup-and-cleanup cycle to help find bugs.
- `useEffect(callback, [value])`: setup runs after the initial commit and again after commits where `value` changes.

### Q: What happens to the two console messages in `src/components/Body.js`?

**A:** On the initial render, `console.log("useEffect did not called")` executes while the `Body` function is rendering. After React commits the UI, the Effect callback executes `console.log("useEffect called")`. So the render log appears first, followed by the Effect log.

Here is a small example of the same order:

```jsx
function Example() {
  const [count, setCount] = useState(0);

  useEffect(() => {
    console.log("useEffect called");
  }, []);

  console.log("Body rendered");

  return <button onClick={() => setCount(count + 1)}>Count: {count}</button>;
}
```

**On the first display, the console shows:**

```text
Body rendered
useEffect called
```

**After clicking the button, it shows:**

```text
Body rendered
```

The button changes state, so React calls the component again. The Effect does not run again because its dependency array is empty. In your `Body.js`, clicking **Filter** similarly changes `resList` and causes another render. The text `"useEffect did not called"` is only a message; it does not mean the Effect failed. `console.log("Body rendered")` is a clearer label. The example assumes the component is not wrapped in `StrictMode`, which can run an extra render and Effect setup/cleanup cycle in development.

### Q: What is a cleanup function in `useEffect`?

**A:** If an Effect starts something that needs to be stopped—such as a timer, subscription, or connection—the setup callback can return a cleanup function. React runs that cleanup before re-running the Effect with changed dependencies and when the component is removed.

### Q: What is a concise interview answer for “How does `useEffect` work?”

**A:** “`useEffect` runs a setup callback after React commits a render. Its dependency array controls when it runs again, and it can return cleanup logic for when dependencies change or the component unmounts. It is used to synchronize with external systems.”


### 23-11-2026

## State variables and component renders

### Q: Why use a state variable instead of a regular JavaScript variable in React?

**A:** Use state when a value affects what the component displays and needs to survive between renders. A regular local variable is recreated whenever the component function runs, and changing it does not tell React to render again. A state setter asks React to render with the updated value.

```jsx
function Counter() {
  let localCount = 0;
  const [count, setCount] = useState(0);

  return (
    <>
      <button onClick={() => { localCount += 1; }}>Local: {localCount}</button>
      <button onClick={() => setCount(count + 1)}>State: {count}</button>
    </>
  );
}
```

The local variable does not reliably update the UI: changing it does not trigger a render, and a later render starts it again at `0`. Updating `count` with `setCount` triggers a render that displays the new value.

### Q: If `resList` is declared with `const`, how can its value change?

**A:** `const` means the variable binding cannot be reassigned within one execution of the function. It does not mean React state can never change. Each time React renders `Body`, it calls the function again and creates a new `const` binding initialized with the latest state snapshot. React stores the state between calls; the setter requests a new render with the next value.

```js
const [resList, setResList] = useState([]);

// Later, in an event handler or Effect:
setResList(filtered);
```

The running render still sees its original `resList` snapshot. The next render sees `filtered` as the new `resList`.

### Q: Why does `console.log("Body Rendered")` appear twice when two state setters run?

**A:** In `Body.js`, the fetch callback calls `setAllRestaurants(restaurants)` and `setResList(restaurants)` one after the other. Your app uses `createRoot` and React 19, which automatically batches these updates. They are processed together and normally cause one re-render, not two. So the log generally appears once for the initial render and once after the fetch completes: **two times total**. Clicking **Filter** later updates `resList` and causes another render, so it logs again.

```js
setAllRestaurants(restaurants);
setResList(restaurants);
// Batched together: normally one follow-up render
```

This count assumes `<App />` is not wrapped in `StrictMode`. Strict Mode adds development-only render and Effect checks, which can make console logs appear extra times. `console.log("Body Rendered")` is also inside the component function, so it runs on every render—not only the first time the component mounts.

### Q: What is a concise interview answer for “Why does React state cause a component to render again?”

**A:** “A regular variable is local to one function call and changing it does not notify React. State is stored by React between renders. Calling its setter queues an update, and React calls the component again with a new state snapshot so the UI can reflect the change.”





linkdin interview questions:

1.Rate yourself out of 10 in React.js, JavaScript, HTML, CSS, and Bootstrap.
2.What are Semantic and Non-Semantic HTML elements? Give examples.
3.What is the difference between Local Storage and Session Storage?
4.Write code examples using useState and useRef in React.
5.What are the different data types in JavaScript?
6.What are Fragments in React, and why are they used?
7.How do you integrate charts into a React application?
8.Which version of React are you currently using?
9.What is a Pure Component in React?
10.What are Controlled and Uncontrolled Components in React?