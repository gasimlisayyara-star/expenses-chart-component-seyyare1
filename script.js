const data = [
  { day: "mon", amount: 17.45 },
  { day: "tue", amount: 34.91 },
  { day: "wed", amount: 52.36 },
  { day: "thu", amount: 31.07 },
  { day: "fri", amount: 23.39 },
  { day: "sat", amount: 43.28 },
  { day: "sun", amount: 25.48 },
];

const chart = document.getElementById("chart");

let maxAmount = 0;
for (const item of data) {
  if (item.amount > maxAmount) {
    maxAmount = item.amount;
  }
}

const maxHeight = 150;

for (const item of data) {
  const column = document.createElement("div");
  column.className = "column";

  const bar = document.createElement("div");
  bar.className = "bar";
  bar.tabIndex = 0;

  const height = (item.amount / maxAmount) * maxHeight;
  bar.style.height = height + "px";

  if (item.amount === maxAmount) {
    bar.classList.add("highest");
  }

  const tooltip = document.createElement("span");
  tooltip.className = "tooltip";
  tooltip.textContent = "$" + item.amount;
  bar.appendChild(tooltip);

  const dayLabel = document.createElement("span");
  dayLabel.className = "day";
  dayLabel.textContent = item.day;

  column.appendChild(bar);
  column.appendChild(dayLabel);
  chart.appendChild(column);
}
