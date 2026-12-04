(() => {
  "use strict";

  const LAUNCH_AT = new Date("2026-12-04T15:00:00+06:00").getTime();
  const VIDEO_URL = "https://three-idiots-hometown.github.io/opening-video.mp4";

  const style = document.createElement("style");
  style.textContent = `
    #tih-launch-lock {
      position:fixed; inset:0; z-index:2147483647;
      display:grid; place-items:center; padding:15px;
      background:radial-gradient(circle at top,#302443,#090910 75%);
      color:white; font-family:Arial,sans-serif;
      text-align:center;
    }
    #tih-launch-lock .card {
      width:min(100%,700px); padding:25px 18px;
      border:1px solid #b99b62; border-radius:22px;
      background:linear-gradient(145deg,#211b30,#100f18);
      box-shadow:0 20px 70px #0009;
    }
    #tih-launch-lock h1 {
      color:#f2d49a; font-size:clamp(28px,7vw,46px);
    }
    #tih-launch-lock p {color:#d0c8dc;line-height:1.6}
    #tih-launch-lock .timer {
      display:grid;grid-template-columns:repeat(4,1fr);
      gap:8px;margin:25px 0;
    }
    #tih-launch-lock .unit {
      padding:12px 3px;border:1px solid #ffffff25;
      border-radius:12px;background:#ffffff0c;
    }
    #tih-launch-lock .num {
      display:block;color:#f2d49a;
      font-size:clamp(22px,6vw,34px);font-weight:bold;
    }
    #tih-launch-lock button {
      padding:14px 25px;border:0;border-radius:30px;
      background:linear-gradient(100deg,#f4dfb3,#c49a50);
      color:#17111d;font-weight:bold;cursor:pointer;
      margin:8px;
    }
    #tih-opening-video {
      width:100%;max-height:75vh;
      border-radius:14px;background:#000;
    }
  `;
  document.head.appendChild(style);

  function start() {
    const root = document.createElement("div");
    root.id = "tih-launch-lock";
    document.body.appendChild(root);

    function showCountdown() {
      root.innerHTML = `
        <div class="card">
          <div style="color:#e6c98e;letter-spacing:4px">
            THREE IDIOTS HOMETOWN
          </div>
          <h1>Grand Opening</h1>
          <p>আমাদের ছোট্ট জগৎ সবার জন্য খুলে যাচ্ছে!</p>
          <div class="timer">
            <div class="unit"><span class="num" id="d">00</span><small>Days</small></div>
            <div class="unit"><span class="num" id="h">00</span><small>Hours</small></div>
            <div class="unit"><span class="num" id="m">00</span><small>Minutes</small></div>
            <div class="unit"><span class="num" id="s">00</span><small>Seconds</small></div>
          </div>
          <p>04 DECEMBER 2026 · 3:00 PM</p>
          <small>FRIENDSHIP • MEMORIES • MADNESS</small>
        </div>
      `;
    }

    function showVideo() {
      root.innerHTML = `
        <div class="card">
          <div style="color:#e6c98e;letter-spacing:3px;margin-bottom:15px">
            THREE IDIOTS HOMETOWN
          </div>
          <video id="tih-opening-video"
            src="${VIDEO_URL}"
            autoplay playsinline controls>
          </video>
          <p id="video-message">আমাদের Grand Opening দেখুন</p>
          <button id="sound-button">SOUND ON</button>
          <button id="skip-video">SKIP VIDEO</button>
        </div>
      `;

      const video = root.querySelector("#tih-opening-video");
      const message = root.querySelector("#video-message");

      video.muted = true;

      video.play().catch(() => {
        message.textContent = "ভিডিও চালু করতে নিচের বোতাম চাপুন";
        const playButton = document.createElement("button");
        playButton.textContent = "PLAY VIDEO";
        playButton.onclick = () => {
          video.play();
          playButton.remove();
        };
        message.after(playButton);
      });

      root.querySelector("#sound-button").onclick = () => {
        video.muted = false;
        video.volume = 1;
        video.play();
        message.textContent = "Enjoy the opening!";
      };

      video.onended = showLive;
      root.querySelector("#skip-video").onclick = showLive;
    }

    function showLive() {
      root.innerHTML = `
        <div class="card">
          <h1>WE ARE LIVE!</h1>
          <p>অবশেষে অপেক্ষার অবসান!<br>
          Three Idiots Hometown-এ আপনাকে স্বাগতম।</p>
          <button id="enter">ENTER WEBSITE →</button>
        </div>
      `;
      root.querySelector("#enter").onclick = () => root.remove();
    }

    function update() {
      const left = LAUNCH_AT - Date.now();

      if (left <= 0) {
        clearInterval(timer);
        showVideo();
        return;
      }

      const values = [
        Math.floor(left / 86400000),
        Math.floor(left / 3600000) % 24,
        Math.floor(left / 60000) % 60,
        Math.floor(left / 1000) % 60
      ];

      ["d","h","m","s"].forEach((id,i) => {
        const el = root.querySelector("#" + id);
        if (el) el.textContent = String(values[i]).padStart(2,"0");
      });
    }

    showCountdown();
    const timer = setInterval(update,1000);
    update();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded",start);
  } else {
    start();
  }
})();
