/* =====================================================
   PART 1: HOISTING
   ===================================================== */

function runHoistingTest() {
  const output = document.getElementById("output");
  output.innerHTML = "";

  // var is hoisted and initialized as undefined
  output.innerHTML += "var value: " + myVar + "<br>";

  // let is in Temporal Dead Zone
  try {
    output.innerHTML += myLet;
  } catch (e) {
    output.innerHTML += "let error: " + e.message + "<br>";
  }

  // const is also in Temporal Dead Zone
  try {
    output.innerHTML += myConst;
  } catch (e) {
    output.innerHTML += "const error: " + e.message + "<br>";
  }

  // Declarations happen here
  var myVar = 10;
  let myLet = 20;
  const myConst = 30;
}

/* =====================================================
   PART 2: BUGGY BUTTONS (var issue)
   ===================================================== */

// All buttons share the same 'i' variable
for (var i = 1; i <= 5; i++) {
  const btn = document.createElement("button");
  btn.textContent = "Button " + i;

  // i becomes 6 after loop finishes
  btn.onclick = function () {
    alert("Button " + i);
  };

  document.getElementById("buggy").appendChild(btn);
}

/* =====================================================
   PART 2 FIX: CLOSURE
   ===================================================== */

// Closure captures the value of num
function createButton(num) {
  return function () {
    alert("Button " + num);
  };
}

// Each button gets its own stored value
for (var j = 1; j <= 5; j++) {
  const btn = document.createElement("button");
  btn.textContent = "Button " + j;

  // createButton runs immediately and stores j
  btn.onclick = createButton(j);

  document.getElementById("fixed").appendChild(btn);
}

/* =====================================================
   PART 3: PRIVATE COUNTER (CLOSURE)
   ===================================================== */

// count is private and not accessible globally
function createCounter() {
  let count = 0;

  return {
    increment() { count++; },
    decrement() { count--; },
    getValue() { return count; }
  };
}

const counter = createCounter();
const display = document.getElementById("count");

// Increase counter
document.getElementById("inc").onclick = () => {
  counter.increment();
  display.textContent = counter.getValue();
};

// Decrease counter
document.getElementById("dec").onclick = () => {
  counter.decrement();
  display.textContent = counter.getValue();
};

/* =====================================================
   EXTRA: BLOCK SCOPE
   ===================================================== */

function blockTest() {
  try {
    {
      let x = 100; // block scoped
    }
    console.log(x); // error
  } catch (e) {
    alert("Block scope error: " + e.message);
  }
}

/* =====================================================
   EXTRA: EXECUTION TIMER (CLOSURE)
   ===================================================== */

// start time stored once when script loads
const showTime = (function () {
  const start = Date.now();

  // function remembers start time
  return function () {
    const seconds = Math.floor((Date.now() - start) / 1000);
    alert(seconds + " seconds passed");
  };
})();
