# Episode 7: `useEffect`

`useEffect` runs its callback after React commits a render. The dependency array controls when the Effect runs again.

## 1. No dependency array

```jsx
useEffect(() => {
  console.log("useEffect called");
});
```

The callback runs after every committed render of the component. If the component renders again, the log runs again.

## 2. Empty dependency array

```jsx
useEffect(() => {
  console.log("useEffect called");
}, []);
```

The callback runs after the component's initial commit, and does not run again on ordinary updates. In development, React Strict Mode may run an extra setup cycle to help find bugs.

## 3. Dependency array with a value

```jsx
useEffect(() => {
  console.log("Button name changed:", btnName);
}, [btnName]);
```

The callback runs after the initial commit and again whenever `btnName` changes. For example, toggling a button label from `"Login"` to `"Logout"` causes the Effect to run again after the update is committed.

> A component render and an Effect are related but different: the component function runs to calculate the UI, then React runs the Effect after committing that UI.
 

# 29-11-2026

## React Router: `<Link>` vs `<a>`

### Q: Why use React Router's `<Link>` instead of an anchor tag for internal navigation?

**A:** Your answer is correct. A normal internal anchor such as `<a href="/about">About</a>` asks the browser to navigate to `/about` as a new document. This usually reloads the page and starts the app again. React Router's `<Link>` intercepts an internal navigation, updates the URL through client-side routing, and renders the matching route without a full-page reload.

```jsx
import { Link } from "react-router-dom";

function Navigation() {
  return <Link to="/about">About</Link>;
}
```

In this project, `createBrowserRouter` defines the `/about` route, and `RouterProvider` makes that router available. Clicking `<Link to="/about">` asks React Router to navigate to that route.

### Q: Is `<Link>` completely different from an anchor element?

**A:** No. React Router's `<Link>` renders a real anchor element with an `href`, so it retains normal link semantics and keyboard accessibility. React Router adds client-side navigation behavior when JavaScript is running.

### Q: When should I use `<a>` instead of `<Link>`?

**A:** Use `<Link>` for navigation between routes handled by the app's router, such as `/`, `/about`, and `/contact`. Use a regular `<a href="...">` for external websites or for destinations that should use normal browser document navigation, such as a downloadable file or email link.

### Q: What is a concise interview answer for “Why use `<Link>` in React Router?”

**A:** “For internal routes, React Router's `<Link>` performs client-side navigation. It changes the URL and renders the matching route without requesting and reloading the whole document, while still rendering an accessible anchor element. I use a normal `<a>` for external links or when I want regular browser navigation.”

## Client-side routing and server-side routing

### Q: How many common approaches to routing are there?

**A:** Two broad approaches are commonly discussed: **client-side routing** and **server-side routing**. This is a useful basic distinction, though modern applications often combine the two approaches.

### Q: What is client-side routing?

**A:** With client-side routing, JavaScript running in the browser handles navigation between routes. The app changes the URL, chooses the matching page or component, and updates the UI without requesting a whole new HTML document. In this project, React Router's `createBrowserRouter`, `RouterProvider`, and `<Link>` are used for client-side routing.

```text
Click <Link> → React Router updates the URL → matching React route renders
```

### Q: What is server-side routing?

**A:** With traditional server-side routing, the browser requests a URL from the server, and the server decides which page or response to return. The browser then loads the response as a document. Each navigation commonly causes a full document request. Server-side rendering can also generate the page's HTML on the server before sending it to the browser.

```text
Request /about → server matches the route → server returns a document → browser loads it
```

### Q: What are the main differences between client-side and server-side routing?

**A:**

| Client-side routing | Server-side routing |
| --- | --- |
| Browser JavaScript/router matches the route and updates the current UI. | Server matches the requested URL and returns a response, often a new HTML document. |
| Internal navigation usually avoids a full document reload. | Traditional navigation usually requests and loads a new document. |
| Often used in single-page applications such as this React Router app. | Common in traditional multi-page websites; server-rendered React apps can also use server routing. |

### Q: Are client-side and server-side routing mutually exclusive?

**A:** No. A modern app can use the server to render the initial page or load route data, then use client-side routing for later navigations. The browser may also request data from the server while keeping the current document loaded.

### Q: What is a concise interview answer for “What are client-side and server-side routing?”

**A:** “In client-side routing, a browser-side router updates the URL and renders the matching UI without reloading the whole document. In server-side routing, the browser requests a URL and the server chooses and returns the response, often as a new document. Modern applications can combine both.”
