// Floating hearts
for (let i = 0; i < 25; i++) {
  let heart = document.createElement("div");
  heart.className = "heart";
  heart.innerHTML = "❤";
  heart.style.left = Math.random() * 100 + "vw";
  heart.style.animationDuration = (6 + Math.random() * 5) + "s";
  document.body.appendChild(heart);
}

// Countdown (غير التاريخ هنا)
const startDate = new Date("2026-01-01");

setInterval(() => {
  const now = new Date();
  const days = Math.floor((now - startDate) / (1000 * 60 * 60 * 24));
  document.getElementById("countdown").innerText =
    `احلى 23 سنه يا قمر ❤️`;
}, 1000);

// Message typewriter
const text = `كل سنة وأنتى طيبة يا اجمل دودا فى الكون يا أغلى وأحن أخت في الدنيا..

متاخره شوية بس امبارح كان عيد ميلاد القمر اللي في بيتنا بس البيت ملهوش طعم من غيرك والله 

عارفة وجودك في حياتنا ده نعمة كبيرة من ربنا انتي البركة بتاعة العيلة وقلبك الأبيض ده هو اللي بيخلي الدنيا لسه بخير.

وطيبتك اللي مفيش زيها نفسي في سنتك الجديدة دي تشوفي كل خير وتوصلي لكل أحلامك وتجيبلنا نونو صغنن كدا باذن الله ويقولى يا خالو ويارب تفضلي دايماً ناجحة ومنورة حياتنا بضحكتك اللي بتفرحنا كلنا.

خليكي دايماً فاكرة إن ليكي أخواتك فى ضهرك بيحبكوكى اوى اوى اوى اوى ودايما نعمل أي حاجة عشان نشوفك مبسوطة وإنك دايماً هتفضلي الأميرة في عيوننا كلنا.

كل سنة وأنتى طيبة يا قمر بيتنا وعقبال مليون سنة وأحنا سوا ومع بعض دايماً. ❤️`;

let index = 0;
let musicStarted = false;

function showMessage() {
  const box = document.getElementById("message");
  const music = document.getElementById("music");

  // تشغيل الموسيقى أول مرة بس
  if (!musicStarted) {
    music.play().catch(() => {});
    musicStarted = true;
  }

  // إظهار الرسالة
  box.style.display = "block";
  box.innerHTML = "";
  index = 0;

  let typing = setInterval(() => {
    box.innerHTML += text.charAt(index);
    index++;
    if (index >= text.length) clearInterval(typing);
  }, 35);
}

