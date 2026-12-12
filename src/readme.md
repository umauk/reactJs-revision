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


# 12-12-2026
# Episode -8  - class components

## Q: What is a class component?

**A:** A class component is a React component declared with a JavaScript class that extends `React.Component`. It defines its UI in a `render()` method. In this episode, `About` is the parent class component and `UserClass` is its child.

```jsx
class UserClass extends React.Component {
  render() {
    return <h3>User details</h3>;
  }
}
```

## Q: How does the parent pass props to a class child component?

**A:** The parent passes props in the child's JSX. In `About.js`, `name`, `email`, and `age` are passed to `UserClass`:

```jsx
<UserClass name="Uday" email="uday@example.com" age={25} />
```

React supplies these values to the child's constructor as `props`. The constructor calls `super(props)` so the `React.Component` base class receives the props and initializes `this.props`. The JSX passes props from parent to child; the constructor does not do the forwarding.

```jsx
class UserClass extends React.Component {
  constructor(props) {
    super(props);
  }

  render() {
    const { name, email, age } = this.props;
    return <p>{name} — {email} — {age}</p>;
  }
}
```

## Q: What are props in a class component, and how are they used?

**A:** Props are inputs supplied by the parent. A class component reads them from `this.props`. `UserClass` extracts `name`, `email`, and `age` in `render()` and displays them. A child treats props as read-only; the parent controls their values.

## Q: How is state declared and displayed in `UserClass`?

**A:** State is data owned by the component that can change over time. The constructor initializes it on `this.state`:

```jsx
this.state = {
  count: 0,
  count2: 2,
};
```

The `render()` method reads the current values from `this.state` and displays them. This state belongs to `UserClass`, unlike props, which come from its parent.

## Q: How does the Increment button update class component state?

**A:** The button calls `this.setState()` in its click handler. In this example, it increments `count` and sets `count2` to the previous `count` minus one:

```jsx
<button onClick={() => this.setState({
  count: count + 1,
  count2: count - 1,
})}>
  Increment
</button>
```

`setState` asks React to update the state and render the component again. It merges the supplied fields into the existing state object. When an update depends on previous state, use the updater form:

```jsx
this.setState((previousState) => ({
  count: previousState.count + 1,
  count2: previousState.count - 1,
}));
```

## Q: What is a lifecycle method?

**A:** Lifecycle methods are methods React calls at particular points in a class component's lifetime. This episode logs from constructors, `render()`, and `componentDidMount()` to observe construction, rendering, and mounting.

## Q: In what order do the parent and child logs appear on the initial mount?

**A:** For the `About` → `UserClass` tree in this branch, the expected sequence is:

```text
Parent constructor
Parent render
Child constructor
Child render
Child componentDidMount
Parent componentDidMount
```

React constructs and renders the parent before it can construct and render the child returned by the parent. After React commits the UI, mount methods run from child to parent, so the child's `componentDidMount()` log appears first. Development settings such as Strict Mode may add extra logs.

## Q: When does `componentDidMount()` run?

**A:** `componentDidMount()` runs after the component has mounted into the DOM. It is commonly used to start work such as a subscription or data request. Here it only logs a message. It runs on mount, not on every state update.

## Q: What is the difference between `render()` and `componentDidMount()`?

**A:** `render()` describes the UI React should display and can run again when props or state change. `componentDidMount()` runs after the initial UI has been committed to the DOM. It is a lifecycle callback, not where the component returns its UI.

## Q: What is a concise interview answer for class components, props, state, and lifecycle?

**A:** “A class component extends `React.Component` and returns its UI from `render()`. A parent passes props through JSX, and the child reads them from `this.props`; its constructor calls `super(props)`. The component stores its own state in `this.state` and updates it with `this.setState()`, which triggers a re-render. Lifecycle methods such as `componentDidMount()` run at points such as after the component mounts.”

## Q: What happens to the logs when `About` renders two `UserClass` children?

**A:** `About` first runs its constructor and then its `render()` method. While React processes the returned children, it constructs and renders the first `UserClass` (`Uday`), then constructs and renders the second (`yeswanth`). Once React commits the UI, it calls each child's `componentDidMount()` in tree order, followed by the parent's `componentDidMount()`.

The expected initial log order in this example is:

```text
Parent constructor
Parent render
Uday Child constructor
Uday Child render
yeswanth Child constructor
yeswanth Child render
Uday Child componentDidMount
yeswanth Child componentDidMount
Parent componentDidMount
```

## Q: Why do both child constructors and renders run before either `componentDidMount()`?

**A:** React first performs the render phase for the component tree. It calls the relevant constructors and `render()` methods to work out the next UI, including both children. It then performs the commit phase: React applies the necessary changes to the DOM and runs mount lifecycle methods such as `componentDidMount()`. This is why both child render logs appear before the mount logs.

## Q: Does React update the DOM during the render phase?

**A:** No. The render phase calculates the next UI and reconciles it with the previous UI to determine what needs to change. The commit phase applies those changes to the DOM. So it is clearer to say that a component's `render()` describes the UI; React commits the required DOM updates afterward.

## Q: Where do reconciliation and diffing fit into these phases?

**A:** Reconciliation happens as React processes the render work: React compares the new element tree with the previous one and determines what can be reused and what needs to change. The commit phase then applies the required DOM changes and runs commit lifecycle methods. “Diffing” is a common informal name for the comparison work; it is not the DOM update itself.

## Q: Does `componentDidMount()` run after every render?

**A:** No. `componentDidMount()` runs after the component mounts for the first time. If a `UserClass` button calls `this.setState()`, React renders that child again and commits its update, but the constructor and `componentDidMount()` do not run again. The parent and the other child do not need to render for that child-only state update.

## Q: What does `UserClass` do in `componentDidMount()` to load user data?

**A:** After the component mounts, `componentDidMount()` fetches a user from the API and converts the response to JSON. The response is first held in the local `userData` variable, then saved in the component's state as `userinfo`:

```jsx
async componentDidMount() {
  const response = await fetch("https://dummyjson.com/users/1");
  const userData = await response.json();
  this.setState({ userinfo: userData });
}
```

The data in a local variable only exists while that method runs. Putting it in state makes it available to `render()` and lets React update the UI when it arrives. In the current example, both `UserClass` instances request user 1, because each child runs its own `componentDidMount()` with the same URL.

## Q: What is the update sequence after the API data is saved to state?

**A:** For each child, the sequence is: its initial mount and `componentDidMount()`, the API response arrives, `this.setState({ userinfo: userData })` queues a state update, React renders that child again, React commits the updated UI, and then `componentDidUpdate()` runs. The user details appear in the UI after the response is stored in state.

```text
API response resolves
→ setState({ userinfo: userData })
→ child render
→ React commits DOM updates
→ child componentDidUpdate
```

The two requests can resolve at different times, so one child's update logs may appear before the other's. Clicking **Increment** also updates that child and causes another `render()` followed by `componentDidUpdate()`; it does not call the constructor or `componentDidMount()` again.

## Q: When does `componentDidUpdate()` run, and what should we be careful about?

**A:** `componentDidUpdate()` runs after an already mounted component updates because its props or state changed. In this example, it logs after the API result is saved and after a button state update. Avoid calling `setState()` unconditionally inside `componentDidUpdate()`, because that can trigger another update repeatedly. If an update is needed there, compare the current props or state with the previous values first.

## Q: What does unmounting mean for these class components?

**A:** A component unmounts when React removes it from the rendered tree, such as when navigation changes from the About route to Home and the About route is no longer rendered. React calls `componentWillUnmount()` on each mounted `UserClass` instance as it is removed, so the current console message should appear once per child. The parent can also define its own `componentWillUnmount()` if it needs cleanup.

## Q: What happens to the fetched data when a `UserClass` unmounts?

**A:** `userinfo` is held in that component instance's state. When the instance unmounts, that instance and its state are discarded. If the route mounts a new `UserClass` later, it starts with the constructor's initial state and runs `componentDidMount()` again, so this example fetches the data again. The data would persist across unmounts only if it were stored elsewhere, such as in a parent, context, or external data cache.

## Q: What is `componentWillUnmount()` used for?

**A:** `componentWillUnmount()` runs just before React removes a mounted component. Use it to clean up work started by the component, such as clearing a timer, unsubscribing from an event source, or aborting an in-flight request. In this example it logs that the child is being removed. It does not run for a component that never mounted.

## Q: What is the lifecycle sequence from mount through an API-driven update and unmount?

**A:** For one `UserClass` instance, the high-level sequence is:

```text
constructor
render (initial UI)
componentDidMount
API resolves and setState is called
render (updated UI)
componentDidUpdate
...more updates can repeat render → componentDidUpdate...
componentWillUnmount
```

`componentDidMount()` runs once after the first commit, `componentDidUpdate()` runs after later updates, and `componentWillUnmount()` runs as the component is removed. With two children, this lifecycle occurs independently for each instance.
