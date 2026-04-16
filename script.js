let students = [];
let chart;

function getGrade(marks){
if(marks >= 80) return "A";
if(marks >= 60) return "B";
if(marks >= 40) return "C";
return "F";
}

function addStudent(){
const name = document.getElementById("name").value;
const marks = parseInt(document.getElementById("marks").value);

if(!name || isNaN(marks)){
alert("Enter valid data");
return;
}

students.push({name, marks});
renderTable();
updateChart();
}

function deleteStudent(index){
students.splice(index,1);
renderTable();
updateChart();
}

function renderTable(){
const tbody = document.querySelector("#table tbody");
tbody.innerHTML = "";

students.forEach((s, i)=>{
let row = `<tr>
<td>${s.name}</td>
<td>${s.marks}</td>
<td>${getGrade(s.marks)}</td>
<td><button onclick="deleteStudent(${i})">Delete</button></td>
</tr>`;
tbody.innerHTML += row;
});
}

function updateChart(){
const ctx = document.getElementById('chart').getContext('2d');

const names = students.map(s=>s.name);
const marks = students.map(s=>s.marks);

if(chart) chart.destroy();

chart = new Chart(ctx, {
type: 'bar',
data: {
labels: names,
datasets: [{
label: 'Marks',
data: marks
}]
}
});
}
