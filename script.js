const WEB_APP_URL = "https://script.google.com/macros/s/AKfycbwCS9kEjLZWwYFcyaIAs2wqer0NMqUtQADJmV8RdVNLrOQYoOYhmoV9Y1MT6wKR075c/exec";

let seconds = 1200; // 15 mins countdown
let timerInterval;
let selectedCell = null;

const puzzle = [
[5,3,"","","7","","","",2],
[6,"","","1","9","5",3,"",""],
["","9","8","","","","","6",7],

[8,"","","","6","",4,"","3"],
[4,"",6,"8","","3","","","1"],
[7,"","",9,"2","","","","6"],

[9,"6","","","","","2","8",""],
[2,"","","4","1","9","","","5"],
["","","",2,"8","","","7","9"]
];
const solution = [
[5,3,4,6,7,8,9,1,2],
[6,7,2,1,9,5,3,4,8],
[1,9,8,3,4,2,5,6,7],

[8,5,9,7,6,1,4,2,3],
[4,2,6,8,5,3,7,9,1],
[7,1,3,9,2,4,8,5,6],

[9,6,1,5,3,7,2,8,4],
[2,8,7,4,1,9,6,3,5],
[3,4,5,2,8,6,1,7,9]
];// START GAME
window.startGame = function(){

  const name = document.getElementById("name").value;
  const college = document.getElementById("college").value;
  const dept = document.getElementById("dept").value;

  if(!name || !college || !dept){
    alert("Please fill all details");
    return;
  }

  localStorage.setItem("name", name);
  localStorage.setItem("college", college);
  localStorage.setItem("dept", dept);

  document.getElementById("formPage").style.display = "none";
  document.getElementById("gamePage").style.display = "block";

  // 🔥 Hide extra headings
  document.querySelectorAll("h1")[1].style.display = "none";
  document.querySelector("h2").style.display = "none";

  // Show level title
  const levelTitle = document.createElement("h2");
  levelTitle.innerText = "Sudoku Level-2";
  document.getElementById("gamePage").prepend(levelTitle);

  document.getElementById("playerName").innerText = "👤 " + name;

  loadGrid();
  startTimer();
};

// LOAD GRID (NO MOBILE KEYBOARD 🔥)
function loadGrid(){
  const grid = document.getElementById("grid");
  grid.innerHTML = "";

  puzzle.forEach((row,i)=>{
    let tr = document.createElement("tr");

    row.forEach((cell,j)=>{
      let td = document.createElement("td");
      let input = document.createElement("input");

      input.type = "text";

      if(cell !== ""){
        input.value = cell;
        input.disabled = true;
      } else {
        input.setAttribute("readonly", true); // 🔥 disable mobile keyboard
      }

      // SELECT CELL
      input.onclick = () => {
        if(!input.disabled){
          selectedCell = input;
        }
      };

      td.appendChild(input);
      tr.appendChild(td);
    });

    grid.appendChild(tr);
  });
}

// TIMER
function startTimer(){
  timerInterval = setInterval(()=>{

    let m = Math.floor(seconds / 60);
    let s = seconds % 60;

    document.getElementById("timer").innerText =
      m + ":" + (s < 10 ? "0" + s : s);

    seconds--;

    if(seconds < 0){
      clearInterval(timerInterval);
      submitGame();
    }

  },1000);
}

// KEYPAD INPUT
function setNumber(num){
  if(selectedCell){
    selectedCell.value = String(num);
  }
}

// BACKSPACE
function backspace(){
  if(selectedCell){
    selectedCell.value = "";
  }
}

// CHECK SOLUTION
function checkSolution(){
  let inputs = document.querySelectorAll("#grid input");
  let index = 0;

  for(let i=0;i<9;i++){
    for(let j=0;j<9;j++){

      let val = inputs[index].value.trim();

      if(val === ""){
        return false;
      }

      if(parseInt(val) !== solution[i][j]){
        return false;
      }

      index++;
    }
  }

  return true;
}

window.submitGame = function(){

  clearInterval(timerInterval);

  const btn = document.getElementById("submitBtn");
  if(btn){
    btn.innerText = "Submitting...";
    btn.style.background = "linear-gradient(45deg, #43cea2, #185a9d)";
  }

  let isCorrect = checkSolution();
  let status = isCorrect ? "Correct" : "Wrong";

  // ✅ TIME CALCULATION (mm:ss format)
  let timeSpent = 1200 - seconds;

  let mins = Math.floor(timeSpent / 60);
  let secs = timeSpent % 60;

  let formattedTime = mins + ":" + (secs < 10 ? "0" + secs : secs);

  // ✅ SEND DATA
  fetch(WEB_APP_URL, {
    method: "POST",
    body: JSON.stringify({
      name: localStorage.getItem("name"),
      college: localStorage.getItem("college"),
      dept: localStorage.getItem("dept"),
      time: formattedTime,
      status: status
    }),
    mode: "no-cors"
  });

  // ✅ THANK YOU PAGE
  document.body.innerHTML = `
    <div style="
      height:60vh;
      display:flex;
      justify-content:center;
      align-items:center;
      flex-direction:column;
      text-align:center;
    ">
      <h1>🎉 Thank You for Participating! 🎉</h1>
      <p>Your response has been submitted successfully ✅</p>
      <h2>Great effort 💪🧠</h2>
    </div>
  `;
};