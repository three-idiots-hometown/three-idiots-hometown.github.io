(() => {
  "use strict";
  
const LAUNCH_AT = new Date("2026-12-04T15:00:00+06:00").getTime();

  document.documentElement.style.visibility = "hidden";

  const style = document.createElement("style");
  style.textContent = `
    #tih-launch-lock {
      position:fixed; inset:0; z-index:2147483647;
      display:grid; place-items:center; padding:20px;
      color:#fff; text-align:center;
      font-family:Arial,sans-serif;
      background:radial-gradient(circle at top,#302443,#090910 70%);
    }
    #tih-launch-lock .card {
      width:min(100%,580px); padding:35px 22px;
      border:1px solid #b99b62; border-radius:25px;
      background:linear-gradient(145deg,#211b30,#100f18);
      box-shadow:0 20px 70px #0009;
    }
    #tih-launch-lock h1 {
      color:#f2d49a; font-size:clamp(30px,7vw,48px);
    }
    #tih-launch-lock p { color:#d0c8dc; line-height:1.7; }
    #tih-launch-lock .timer {
      display:grid; grid-template-columns:repeat(4,1fr); gap:8px;
      margin:25px 0;
    }
    #tih-launch-lock .unit {
      padding:13px 3px; border:1px solid #ffffff25;
      border-radius:12px; background:#ffffff0c;
    }
    #tih-launch-lock .num {
      display:block; color:#f2d49a;
      font-size:clamp(23px,6vw,35px); font-weight:bold;
    }
    #tih-launch-lock small { color:#aaa; }
    #tih-launch-lock button {
      padding:15px 28px; border:0; border-radius:30px;
      background:linear-gradient(100deg,#f4dfb3,#c49a50);
      color:#17111d; font-weight:bold; cursor:pointer;
    }
  `;

  
  document.head.appendChild(style);

  function start() {
    const root = document.createElement("div");
    root.id = "tih-launch-lock";
    root.innerHTML = `
      <div class="card">
        <div style="color:#e6c98e;letter-spacing:4px">
          THREE IDIOTS HOMETOWN
        </div>
        <h1>Grand Opening</h1>
        <p>আমাদের ছোট্ট জগৎ সবার জন্য খুলে যাচ্ছে। অপেক্ষা আর মাত্র কিছুক্ষণ!</p>
        <div class="timer">
          <div class="unit"><span class="num" id="d">00</span><small>Days</small></div>
          <div class="unit"><span class="num" id="h">00</span><small>Hours</small></div>
          <div class="unit"><span class="num" id="m">00</span><small>Minutes</small></div>
          <div class="unit"><span class="num" id="s">00</span><small>Seconds</small></div>
        </div>
        <p>05 DECEMBER 2026 · 3:00 PM</p>
        <small style="letter-spacing:3px;color:#aaa">FRIENDSHIP • MEMORIES • MADNESS</small>
      </div>
    `;

    document.body.appendChild(root);
    document.documentElement.style.visibility = "visible";

    let opened = false;

    function update() {
      const left = LAUNCH_AT - Date.now();

      if (left <= 0) {
        if (opened) return;
        opened = true;

        root.querySelector(".card").innerHTML = `
          <h1>WE ARE LIVE!</h1>
          <p>অবশেষে অপেক্ষার অবসান! Three Idiots Hometown-এ আপনাকে স্বাগতম।</p>
          <button id="enter">ENTER WEBSITE →</button>
        `;

        root.querySelector("#enter").onclick = () => root.remove();
        return;
      }

      const values = [
        Math.floor(left / 86400000),
        Math.floor(left / 3600000) % 24,
        Math.floor(left / 60000) % 60,
        Math.floor(left / 1000) % 60
      ];

      ["d","h","m","s"].forEach((id,i) => {
        root.querySelector("#"+id).textContent =
          String(values[i]).padStart(2,"0");
      });
    }

    update();
    setInterval(update,1000);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded",start);
  } else {
    start();
  }
})();
