const vis = document.querySelector(".visualization");
const newBtn = document.querySelector("#new-button");
const worstBtn = document.querySelector("#worstcase-button");
const startBtn = document.querySelector("#start-button");
const algoSelect = document.querySelector("#algorithm-selector");
const speedSlider = document.querySelector("#speed");
const compText = document.querySelector("#comparisons");
const swapText = document.querySelector("#swaps");

let heights = [];
let swapCount = 0;

function sleep(ms) {
  return new Promise((res) => setTimeout(res, ms));
}

function speed() {
  return 2200 - speedSlider.value * 200;
}

function updateStats() {
  compText.textContent = comparisonCount;
  swapText.textContent = swapCount;
}

let comparisonCount = 0;

function resetStats() {
  comparisonCount = 0;
  swapCount = 0;
  updateStats();
}
resetStats();

function randomArray(n, max, min) {
  let a = [];
  for (let i = 0; i < n; i++) {
    a.push(Math.floor(Math.random() * (max - min + 1)) + min);
  }
  return a;
}

function worstArray(n, max, min) {
  let a = [];
  let step = Math.max(1, Math.floor((max - min) / n));
  for (let v = max; v >= min && a.length < n; v -= step) {
    a.push(v);
  }
  return a;
}

function draw(arr) {
  vis.innerHTML = "";
  const baseColor = "#d4a5f0";
  const maxH = Math.max(...arr);
  const h = vis.clientHeight - 40;

  arr.forEach((val) => {
    const bar = document.createElement("div");
    bar.className = "box";
    bar.style.height = `${(val / maxH) * h}px`;
    bar.style.backgroundColor = baseColor;
    vis.appendChild(bar);
  });
}

function recolor() {
  document.querySelectorAll(".box").forEach((b) => {
    b.style.backgroundColor = "#d4a5f0";
  });
}

function resizeBar(i) {
  const bars = document.querySelectorAll(".box");
  const maxH = Math.max(...heights);
  const h = vis.clientHeight - 40;
  bars[i].style.height = `${(heights[i] / maxH) * h}px`;
}

function lockUI(x) {
  newBtn.disabled = x;
  worstBtn.disabled = x;
  startBtn.disabled = x;
  algoSelect.disabled = x;
  isAnimating = x;
}

//bubble sort
async function bubbleSort() {
  const bars = document.querySelectorAll(".box");
  const y = "#ffeb3b",
    r = "#f44336",
    g = "#4caf50";

  for (let i = 0; i < heights.length - 1; i++) {
    for (let j = 0; j < heights.length - i - 1; j++) {
      bars[j].style.backgroundColor = y;
      bars[j + 1].style.backgroundColor = y;

      comparisonCount++;
      updateStats();
      await sleep(speed());

      if (heights[j] > heights[j + 1]) {
        bars[j].style.backgroundColor = r;
        bars[j + 1].style.backgroundColor = r;

        let t = heights[j];
        heights[j] = heights[j + 1];
        heights[j + 1] = t;

        swapCount++;
        updateStats();

        resizeBar(j);
        resizeBar(j + 1);
        await sleep(speed() / 2);
      }

      bars[j].style.backgroundColor = "#d4a5f0";
      bars[j + 1].style.backgroundColor = "#d4a5f0";
    }
    bars[heights.length - i - 1].style.backgroundColor = g;
  }
  bars[0].style.backgroundColor = g;
}

//insertion sort
async function insertionSort() {
  const bars = document.querySelectorAll(".box");
  const y = "#ffeb3b",
    g = "#4caf50";

  for (let i = 1; i < heights.length; i++) {
    let key = heights[i];
    let j = i - 1;

    bars[i].style.backgroundColor = y;
    await sleep(speed());

    while (j >= 0 && heights[j] > key) {
      comparisonCount++;
      updateStats();

      heights[j + 1] = heights[j];
      resizeBar(j + 1);
      swapCount++;
      updateStats();

      j--;
      await sleep(speed());
    }

    heights[j + 1] = key;
    resizeBar(j + 1);

    for (let k = 0; k <= i; k++) {
      bars[k].style.backgroundColor = g;
    }
  }
}

//selection sort
async function selectionSort() {
  const bars = document.querySelectorAll(".box");
  const y = "#ffeb3b",
    g = "#4caf50";

  for (let i = 0; i < heights.length - 1; i++) {
    let min = i;
    bars[min].style.backgroundColor = y;

    for (let j = i + 1; j < heights.length; j++) {
      bars[j].style.backgroundColor = y;
      comparisonCount++;
      updateStats();
      await sleep(speed());

      if (heights[j] < heights[min]) {
        bars[min].style.backgroundColor = "#d4a5f0";
        min = j;
        bars[min].style.backgroundColor = y;
      } else {
        bars[j].style.backgroundColor = "#d4a5f0";
      }
    }

    if (min !== i) {
      let t = heights[i];
      heights[i] = heights[min];
      heights[min] = t;

      swapCount++;
      updateStats();
      resizeBar(i);
      resizeBar(min);
    }

    bars[i].style.backgroundColor = g;
  }
  bars[heights.length - 1].style.backgroundColor = g;
}

//quick sort
async function quickSort(l, r) {
  if (l < r) {
    let p = await partition(l, r);
    await quickSort(l, p - 1);
    await quickSort(p + 1, r);
  }
}

async function partition(l, r) {
  const bars = document.querySelectorAll(".box");
  const y = "#ffeb3b",
    g = "#4caf50";

  let pivot = heights[r];
  let i = l - 1;
  bars[r].style.backgroundColor = y;

  for (let j = l; j < r; j++) {
    bars[j].style.backgroundColor = y;
    comparisonCount++;
    updateStats();
    await sleep(speed());

    if (heights[j] <= pivot) {
      i++;
      [heights[i], heights[j]] = [heights[j], heights[i]];
      swapCount++;
      updateStats();
      resizeBar(i);
      resizeBar(j);
    }
    bars[j].style.backgroundColor = "#d4a5f0";
  }

  [heights[i + 1], heights[r]] = [heights[r], heights[i + 1]];
  resizeBar(i + 1);
  resizeBar(r);
  bars[i + 1].style.backgroundColor = g;
  return i + 1;
}

//linear search
async function linearSearch(target) {
  const bars = document.querySelectorAll(".box");
  const y = "#ffeb3b",
    g = "#4caf50";

  for (let i = 0; i < heights.length; i++) {
    bars[i].style.backgroundColor = y;
    comparisonCount++;
    updateStats();
    await sleep(speed());

    if (heights[i] === target) {
      bars[i].style.backgroundColor = g;
      return;
    }
    bars[i].style.backgroundColor = "#d4a5f0";
  }
}
//binary search

async function binarySearch(target) {
  const bars = document.querySelectorAll(".box");
  let l = 0,
    r = heights.length - 1;
  const y = "#ffeb3b",
    g = "#4caf50";

  while (l <= r) {
    let m = Math.floor((l + r) / 2);
    bars[m].style.backgroundColor = y;
    comparisonCount++;
    updateStats();
    await sleep(speed());

    if (heights[m] === target) {
      bars[m].style.backgroundColor = g;
      return;
    }

    bars[m].style.backgroundColor = "#d4a5f0";
    heights[m] > target ? (r = m - 1) : (l = m + 1);
  }
}

let isAnimating = false;

heights = randomArray(10, 40, 4);
draw(heights);

newBtn.onclick = () => {
  if (isAnimating) return;
  heights = randomArray(10, 40, 4);
  draw(heights);
  resetStats();
};

worstBtn.onclick = () => {
  if (isAnimating) return;
  heights = worstArray(10, 40, 4);
  draw(heights);
  resetStats();
};

startBtn.onclick = async () => {
  if (isAnimating) return;

  lockUI(true);
  resetStats();
  recolor();

  const algo = algoSelect.value;

  if (algo === "bubble-sort") await bubbleSort();
  if (algo === "insertion-sort") await insertionSort();
  if (algo === "selection-sort") await selectionSort();
  if (algo === "quick-sort") await quickSort(0, heights.length - 1);
  if (algo === "linear-search")
    await linearSearch(heights[Math.floor(Math.random() * heights.length)]);
  if (algo === "binary-search")
    await binarySearch(heights[Math.floor(Math.random() * heights.length)]);

  lockUI(false);
};
