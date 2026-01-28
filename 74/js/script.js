const form = document.getElementById("weight-form");
const dateInput = document.getElementById("date");
const weightInput = document.getElementById("weight");
const list = document.getElementById("weight-list");
const currentWeight = document.getElementById("currentWeight");

let records = JSON.parse(localStorage.getItem("weights")) || [];

render();

form.addEventListener("submit", (e) => {
  e.preventDefault();

  const record = {
    date: dateInput.value,
    weight: parseFloat(weightInput.value)
  };

  records.push(record);
  save();
  render();
  form.reset();
});

function render() {
  list.innerHTML = "";

  if (records.length > 0) {
    const latest = records[records.length - 1];
    currentWeight.textContent = `${latest.weight} kg`;
  } else {
    currentWeight.textContent = "-- kg";
  }

  records.forEach((record, index) => {
    const li = document.createElement("li");
    li.innerHTML = `
      <span class="record">${record.date} / ${record.weight}kg</span>
      <span class="delete" onclick="removeRecord(${index})">削除</span>
    `;
    list.appendChild(li);
  });
}

function removeRecord(index) {
  records.splice(index, 1);
  save();
  render();
}

function save() {
  localStorage.setItem("weights", JSON.stringify(records));
}
