import React, { useState } from 'react';

function Counter() {
    const [count, setCount] = useState(0);

    return (
        <div className="text-center mt-10">
  <p className="text-2xl font-bold mb-4">
    Count: {count}
  </p>

  <button
    onClick={() => setCount(count + 2)}
    className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
  >
    Incremen
  </button>
</div>
    );
}
export default Counter