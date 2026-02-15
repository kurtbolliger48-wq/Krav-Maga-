(() => {

  if ("serviceWorker" in navigator) {
    navigator.serviceWorker.register("./sw.js");
  }

  const gridNums = [5,1,8,3,"C",4,7,2,6];
  const numToIndex = { 1:1, 2:7, 3:3, 4:5, 5:0, 6:8, 7:6, 8:2 };

  const elArena = document.getElementById("arena");
  const elTarget = document.getElementById("target");
  const elHit = document.getElementById("hit");
  const elMiss = document.getElementById("miss");
  const elRun = document.getElementById("run");
  const elMsg = document.getElementById("msg");

  const btnStart = document.getElementById("btnStart");
  const btnStop = document.getElementById("btnStop");
  const btnReset = document.getElementById("btnReset");

  const slider = document.getElementById("speed");
  const speedVal = document.getElementById("speedVal");
  const chkShowTarget = document.getElementById("chkShowTarget");
  const chkNoRepeat = document.getElementById("chkNoRepeat");

  let target = null;
  let lastTarget = null;
  let hit = 0;
  let miss = 0;
  let timer = null;
  let speed = Number(slider.value);

  function buildGrid(){
    elArena.innerHTML = "";
    for (let i = 0; i < 9; i++) {
      const v = gridNums[i];
      const cell = document.createElement("div");
      cell.className = "cell";

      if (v === "C") {
        cell.classList.add("center");
        cell.textContent = "Mitte";
      } else {
        cell.textContent = String(v);
        cell.addEventListener("click", () => {
          if (target === null) return;
          handleAnswer(v, cell);
        });
      }
      elArena.appendChild(cell);
    }
  }

  function setStats(){
    elHit.textContent = String(hit);
    elMiss.textContent = String(miss);
    elRun.textContent = timer ? "läuft" : "stop";
  }

  function clearMarks(){
    [...elArena.children].forEach(c =>
      c.classList.remove("targetMark","ok","bad")
    );
  }

  function markTarget(){
    if (!chkShowTarget.checked) return;
    if (target === null) return;
    const idx = numToIndex[target];
    const cell = elArena.children[idx];
    if (
