function changeCount(count) {
  count = count + 1;
  console.log(count);
}

function Counter() {
  var count = 0;

  return (
    <div className="text-center mt-10">
      <p className="text-2xl font-bold mb-4">
        Count: {count}
      </p>

      <button
        onClick={() => changeCount(count)}
        className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
      >
        Increment
      </button>
    </div>
  );
}

export default Counter;