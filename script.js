
const days = ["Sh","Y","D","S","Ch","P","J"];
const tasks = ["Math","ML","University","English","Workout","Low Scroll"];
const table = document.getElementById("tracker");
const scoreText = document.getElementById("score");

let data = JSON.parse(localStorage.getItem("trackerData")) || 
tasks.reduce((acc,t)=>{acc[t]=Array(7).fill(false);return acc;},{});

function save() {
  localStorage.setItem("trackerData", JSON.stringify(data));
}

function render() {
  table.innerHTML = "";
  let header = "<tr><th>Task</th>" + days.map(d=>`<th>${d}</th>`).join("") + "</tr>";
  table.innerHTML += header;

  let total=0, done=0;

  tasks.forEach(task=>{
    let row = `<tr><td>${task}</td>`;
    data[task].forEach((val,i)=>{
      total++;
      if(val) done++;
      row += `<td class="${val?'checked':''}" onclick="toggle('${task}',${i})">${val?'✔':''}</td>`;
    });
    row += "</tr>";
    table.innerHTML += row;
  });

  let percent = Math.round((done/total)*100);
  scoreText.innerText = "Weekly Score: " + percent + "%";
  updateChart(percent);
}

function toggle(task,i){
  data[task][i] = !data[task][i];
  save();
  render();
}

document.getElementById("themeToggle").onclick = () => {
  document.body.classList.toggle("dark");
};

let chart;
function updateChart(percent){
  const ctx = document.getElementById('chart');
  if(chart) chart.destroy();
  chart = new Chart(ctx, {
    type: 'bar',
    data: {
      labels: ['Progress'],
      datasets: [{
        label: 'Weekly %',
        data: [percent]
      }]
    }
  });
}

render();
