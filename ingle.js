const questions = [
      { q: "¿Cómo se dice 'programador' en inglés?", o: ["Programmer", "Designer", "Tester", "Manager"], a: "Programmer" },
      { q: "¿Cómo se dice 'depurar' en inglés?", o: ["Debug", "Delete", "Delay", "Deploy"], a: "Debug" },
      { q: "¿Cómo se dice 'código fuente' en inglés?", o: ["Source code", "Clean text", "Hard drive", "Main page"], a: "Source code" },
      { q: "¿Cómo se dice 'desplegar' en inglés?", o: ["Deploy", "Design", "Download", "Decode"], a: "Deploy" },
      { q: "¿Cómo se dice 'base de datos' en inglés?", o: ["Database", "Datafile", "Databox", "Datatype"], a: "Database" },
      { q: "¿Cómo se dice 'bucle' en inglés?", o: ["Loop", "Link", "List", "Lock"], a: "Loop" },
      { q: "¿Cómo se dice 'navegador' en inglés?", o: ["Browser", "Server", "Router", "Script"], a: "Browser" },
      { q: "¿Cómo se dice 'etiqueta' en HTML?", o: ["Tag", "Tab", "Tap", "Tip"], a: "Tag" },
      { q: "¿Cómo se dice 'servidor' en inglés?", o: ["Server", "Client", "Screen", "System"], a: "Server" },
      { q: "¿Cómo se dice 'ejecutar' un código?", o: ["Run", "Read", "Rest", "Rule"], a: "Run" }
    ];

    let index = 0;
    let hits = 0;
    let time = 10;
    let timerId = null;
    let audioCtx = null;

    const startCard = document.getElementById("start");
    const quizCard = document.getElementById("quiz");
    const endCard = document.getElementById("end");
    const opts = document.querySelectorAll(".opt");
    const msg = document.getElementById("msg");
    const nextBtn = document.getElementById("nextBtn");

    function beep(freq, ms) {
      try {
        if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();
        osc.frequency.value = freq;
        gain.gain.value = 0.09;
        osc.connect(gain);
        gain.connect(audioCtx.destination);
        osc.start();
        osc.stop(audioCtx.currentTime + ms / 1000);
      } catch (e) {}
    }

    function start() {
      index = 0;
      hits = 0;
      startCard.classList.add("hidden");
      endCard.classList.add("hidden");
      quizCard.classList.remove("hidden");
      beep(620, 80);
      loadQuestion();
    }

    function loadQuestion() {
      clearInterval(timerId);
      time = 10;
      const item = questions[index];
      document.getElementById("count").textContent = (index + 1) + " / " + questions.length;
      document.getElementById("question").textContent = item.q;
      msg.textContent = "";
      nextBtn.classList.add("hidden");

      const mixed = item.o.slice().sort(() => Math.random() - 0.5);
      opts.forEach((btn, i) => {
        btn.textContent = mixed[i];
        btn.disabled = false;
        btn.className = "opt";
      });

      updateTimer();
      timerId = setInterval(() => {
        time--;
        updateTimer();
        if (time <= 3 && time > 0) beep(850, 50);
        if (time <= 0) finishTurn(null);
      }, 1000);
    }

    function updateTimer() {
      document.getElementById("timer").textContent = time + "s";
      const bar = document.getElementById("bar");
      bar.style.width = (time * 10) + "%";
      bar.style.backgroundColor = time <= 3 ? "#FF6347" : "#7D9B76";
    }

    function finishTurn(chosenBtn) {
      clearInterval(timerId);
      const correct = questions[index].a;

      opts.forEach((btn) => {
        btn.disabled = true;
        if (btn.textContent === correct) btn.classList.add("ok");
      });

      if (chosenBtn && chosenBtn.textContent === correct) {
        hits++;
        msg.textContent = "¡Correcto!";
        msg.style.color = "#2D332D";
        beep(780, 150);
      } else {
        if (chosenBtn) chosenBtn.classList.add("bad");
        msg.textContent = chosenBtn ? "Era: " + correct : "¡Tiempo! Era: " + correct;
        msg.style.color = "#FF6347";
        beep(210, 220);
      }

      nextBtn.textContent = index + 1 < questions.length ? "Siguiente" : "Ver resultado";
      nextBtn.classList.remove("hidden");
    }

    opts.forEach((btn) => {
      btn.addEventListener("click", () => finishTurn(btn));
    });

    nextBtn.addEventListener("click", () => {
      index++;
      if (index < questions.length) {
        beep(620, 70);
        loadQuestion();
      } else {
        quizCard.classList.add("hidden");
        endCard.classList.remove("hidden");
        document.getElementById("result").textContent = "Acertaste " + hits + " de " + questions.length;
        beep(920, 240);
      }
    });

    document.getElementById("startBtn").addEventListener("click", start);
    document.getElementById("restartBtn").addEventListener("click", start);