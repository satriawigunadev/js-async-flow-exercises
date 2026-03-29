// --- Step 1: Synchronous Execution ---
const runSync = () => {
  console.log("--- Step 1: Sync ---");
  console.log("A");
  console.log("B");
  console.log("C");
};

// --- Step 5: Async/Await Flow ---
async function testAsyncFlow() {
  console.log("--- Step 5: Async ---");
  console.log("3"); // Synchronous
  await Promise.resolve(); // Pauses async function, moves to Microtask queue
  console.log("2"); // Runs after Microtask
}

// --- Step 6: Advanced Flow Challenge ---
const runChallenge = () => {
  console.log("--- Step 6: Challenge ---");
  console.log("A"); // 1. Synchronous

  setTimeout(() => {
    console.log("B"); // 4. Macrotask (Runs last)
  }, 0);

  Promise.resolve().then(() => {
    console.log("C"); // 3. Microtask (Runs after sync, before macrotask)
  });

  console.log("D"); // 2. Synchronous
};

// --- Event Listeners ---
document.getElementById("run-sync").addEventListener("click", runSync);

document.getElementById("run-async").addEventListener("click", () => {
  testAsyncFlow();
  console.log("4"); // This runs while testAsyncFlow is "awaiting"
});

document
  .getElementById("run-challenge")
  .addEventListener("click", runChallenge);
