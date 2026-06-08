# React Context Glossary

Key terms for understanding and using React's built-in state-sharing mechanism.

## Terms

**Prop drilling**:
Passing a value through multiple intermediate components that don't need it themselves, just to get it to a deeply nested consumer.
_Avoid_: Threading props, hand-me-down props

**Context**:
A mechanism in React that lets a parent make a value available to *any* descendant in its subtree without passing it as props through every level.

**`createContext(defaultValue)`**:
A function that creates a Context object. The `defaultValue` is used when a component reads the context but has no matching Provider ancestor above it.

**`SomeContext.Provider`**:
A React component that wraps a subtree and supplies a `value` to all consumers below it. If the `value` changes, all consumers re-render.

**`useContext(SomeContext)`**:
A React Hook that reads the current value of a context from the nearest matching Provider above the calling component in the tree. Returns the `defaultValue` if no Provider is found.

**Consumer**:
Any component that calls `useContext(SomeContext)` to read a context's value. A component can be both a provider (parent) and a consumer (child) of different contexts simultaneously.
