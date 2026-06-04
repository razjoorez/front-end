import React, { useCallback, useState } from "react";

function Parent() {
  const [count, setCount] = useState(0);
  const [text, setText] = useState("");

  // Without useCallback — new function reference created on EVERY render
  const handleSubmit = () => {
    console.log("submitted");
  };

  // With useCallback — same function reference unless dependencies change
//   const handleSubmit = useCallback(() => {
//     console.log("submitted");
//   }, []); // no deps = created once, never changes

  return (
    <>
      <input onChange={e => setText(e.target.value)} />
      <button onClick={() => setCount(c => c + 1)}>Count: {count}</button>

      {/* Child won't re-render when count changes, because handleSubmit is stable */}
      <ExpensiveChild onSubmit={handleSubmit} />
    </>
  );
}

const ExpensiveChild = React.memo(({ onSubmit }) => {
  console.log("ExpensiveChild rendered");
  return <button onClick={onSubmit}>Submit</button>;
});

function ParentWithcallback() {
  const [count, setCount] = useState(0);
  const [text, setText] = useState("");

  // Without useCallback — new function reference created on EVERY render
//   const handleSubmit = () => {
//     console.log("submitted");
//   };

  // With useCallback — same function reference unless dependencies change
  const handleSubmit = useCallback(() => {
    console.log("submitted");
  }, []); // no deps = created once, never changes

  return (
    <>
      <input onChange={e => setText(e.target.value)} />
      <button onClick={() => setCount(c => c + 1)}>Count: {count}</button>

      {/* Child won't re-render when count changes, because handleSubmit is stable */}
      <ExpensiveChild onSubmit={handleSubmit} />
    </>
  );
}

// const ExpensiveChild = React.memo(({ onSubmit }) => {
//   console.log("ExpensiveChild rendered");
//   return <button onClick={onSubmit}>Submit</button>;
// });