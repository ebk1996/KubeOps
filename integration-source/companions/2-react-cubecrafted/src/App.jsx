import React, { useState } from "react";
export default function App({ contract }) {
  const [idx, setIdx] = useState(0);
  const routes = contract?.routes || [];
  return (
    <main>
      <h2>CubeCrafted React Adapter</h2>
      <button onClick={() => setIdx((i) => i + 1)}>Cycle ({idx})</button>
      <pre>{JSON.stringify(routes, null, 2)}</pre>
    </main>
  );
}
