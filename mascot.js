/* Maskot Cinnamoroll-inspired yang melompat masuk setelah halaman pembuka dibuka (karakter buatan sendiri, bukan aset resmi) */
(() => {
  const M = CONTENT.mascot;
  if (!M.enabled || reduce) return;

  function play() {
    const dirs = ["right", "left", "bottom"], dir = JX.pick(dirs);
    const W = innerWidth, H = innerHeight;
    const from = dir === "right" ? { x: W * .7, y: H * .3 } : dir === "left" ? { x: -W * .7, y: H * .3 } : { x: 0, y: H * .8 };
    const exit = dir === "left" ? { x: W * .7, y: H * .15 } : { x: -W * .7, y: H * .15 };
    const el = document.createElement("div");
    el.className = "jx-mascot";
    el.setAttribute("aria-hidden", "true");
    el.innerHTML = `<div class="jx-say">${M.say}</div>${pupImg()}`;
    document.body.appendChild(el);
    const T = (x, y, sx = 1, sy = 1, r = 0) => `translate(${x}px,${y}px) rotate(${r}deg) scale(${sx},${sy})`;
    const k = [
      { offset: 0, transform: T(from.x, from.y, .8, 1.25, dir === "left" ? 25 : -25), opacity: 1 },
      { offset: .22, transform: T(from.x * .25, from.y * .1 - 60, .85, 1.25, dir === "left" ? 10 : -10), easing: "ease-in" },
      { offset: .3, transform: T(0, 0, 1.4, .65) },                 // mendarat: gepeng
      { offset: .38, transform: T(0, -120, .85, 1.2), easing: "ease-out" },   // lompat
      { offset: .46, transform: T(0, 0, 1.3, .72), easing: "ease-in" },
      { offset: .54, transform: T(0, -60, .92, 1.1), easing: "ease-out" },
      { offset: .6, transform: T(0, 0, 1.15, .85) },
      { offset: .68, transform: T(0, 0, 1, 1, -8) },                 // goyang kecil
      { offset: .74, transform: T(0, 0, 1, 1, 8) },
      { offset: .8, transform: T(0, 0, 1, 1, 0) },
      { offset: 1, transform: T(exit.x, exit.y, .6, .6, 0), opacity: 0, easing: "cubic-bezier(.5,0,.8,.4)" }
    ];
    const a = el.animate(k, { duration: 4600, easing: "cubic-bezier(.3,1.5,.5,1)", fill: "forwards" });
    setTimeout(() => el.classList.add("say-on"), 1500);
    setTimeout(() => el.classList.remove("say-on"), 3200);
    a.onfinish = () => el.remove();
  }
  const go = () => setTimeout(play, M.delay + 2200);      // setelah kuenya selesai berdiri
  if (document.body.classList.contains("opened")) go();
  else {
    const mo = new MutationObserver(() => { if (document.body.classList.contains("opened")) { mo.disconnect(); go(); } });
    mo.observe(document.body, { attributes: true, attributeFilter: ["class"] });
  }
})();
