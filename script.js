const birthdayButton = document.getElementById("birthdayButton");
const heroImage = document.getElementById("heroImage");
const carrotContainer = document.getElementById("carrotContainer");
const carrotCallout = document.getElementById("carrotCallout");

const NORMAL_IMG = "assets/james.png";
const CARROT_IMG = "assets/carrot-james-2.png";
const CARROT_PARTICLE = "assets/single-carrot.png";

let isCarrotMode = false;
let animating = false;
let activeCarrots = [];

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function heroCenter() {
  const rect = heroImage.getBoundingClientRect();
  return {
    x: rect.left + rect.width / 2,
    y: rect.top + rect.height / 2,
  };
}

function spawnBurstCarrot() {
  const center = heroCenter();
  const angle = Math.random() * Math.PI * 2;
  const distance = 140 + Math.random() * 680;
  const duration = 360 + Math.random() * 460;
  const rotation = (Math.random() > 0.5 ? 1 : -1) * (1080 + Math.random() * 1800);

  const carrot = document.createElement("img");
  carrot.className = "carrot";
  carrot.src = CARROT_PARTICLE;
  carrot.alt = "";
  carrot.decoding = "async";
  carrot.style.left = `${center.x}px`;
  carrot.style.top = `${center.y}px`;
  carrot.style.opacity = `${0.75 + Math.random() * 0.25}`;
  carrot.style.width = `${36 + Math.random() * 62}px`;
  carrotContainer.appendChild(carrot);

  const x = Math.cos(angle) * distance;
  const y = Math.sin(angle) * distance;
  carrot.animate(
    [
      { transform: "translate(-50%, -50%) scale(0.22) rotate(0deg)", opacity: 1 },
      {
        transform: `translate(calc(-50% + ${x}px), calc(-50% + ${y}px)) scale(1) rotate(${rotation}deg)`,
        opacity: 0.98,
      },
    ],
    { duration, easing: "cubic-bezier(.1,.8,.15,1)", fill: "forwards" }
  );

  activeCarrots.push(carrot);
}

function carrotBurst(total = 85) {
  for (let i = 0; i < total; i += 1) {
    setTimeout(spawnBurstCarrot, i * 14);
  }
}

function clearHeroAnimations() {
  heroImage.classList.remove("hero-pop", "hero-shake");
  void heroImage.offsetWidth;
}

function showCallout() {
  carrotCallout.classList.remove("show");
  void carrotCallout.offsetWidth;
  carrotCallout.classList.add("show");
}

async function partyMode() {
  animating = true;
  showCallout();
  clearHeroAnimations();
  heroImage.classList.add("hero-pop");
  await sleep(430);

  carrotBurst();
  await sleep(260);

  clearHeroAnimations();
  heroImage.classList.add("hero-shake");
  await sleep(680);

  heroImage.src = CARROT_IMG;
  heroImage.alt = "James transformed into a giant carrot";
  birthdayButton.textContent = "RETURN";
  isCarrotMode = true;
  animating = false;
}

async function returnMode() {
  animating = true;
  const center = heroCenter();
  const carrotsToReturn = [...activeCarrots];
  activeCarrots = [];

  carrotsToReturn.forEach((carrot, index) => {
    carrot.animate(
      [
        { transform: getComputedStyle(carrot).transform, opacity: 1 },
        {
          transform: `translate(-50%, -50%) scale(0.22) rotate(${540 + index * 4}deg)`,
          left: `${center.x}px`,
          top: `${center.y}px`,
          opacity: 0.1,
        },
      ],
      {
        duration: 420 + Math.random() * 220,
        easing: "cubic-bezier(.5,0,.7,.4)",
        fill: "forwards",
      }
    );
  });

  await sleep(500);
  carrotsToReturn.forEach((carrot) => carrot.remove());

  clearHeroAnimations();
  heroImage.classList.add("hero-shake");
  await sleep(600);

  heroImage.src = NORMAL_IMG;
  heroImage.alt = "James birthday portrait";
  birthdayButton.textContent = "PARTY TIME!";
  isCarrotMode = false;
  animating = false;
}

birthdayButton.addEventListener("click", async () => {
  if (animating) return;
  if (!isCarrotMode) {
    await partyMode();
  } else {
    await returnMode();
  }
});
