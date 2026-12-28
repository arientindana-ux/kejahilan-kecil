/* =====================================================================
   BLUE BUNNY / MOTION — emosi -> pose. Semua nilai mengejar targetnya,
   jadi pergantian emosi selalu menyambung dari pose terakhir.
   ===================================================================== */
window.BunnyMotion = (() => {
  const BASE = { earL: .2, earR: .2, bendL: .08, bendR: .08, headY: 0, tilt: 0, look: 0, happy: 0, sad: 0, smile: .7, open: 0, cheek: .4, sit: 0, flower: 0, sign: 0,
    hlx: -20, hly: -21, hrx: 20, hry: -21, hop: 0, float: 1, wag: 0, sway: 0 };
  const STATES = {
    idle: {},
    sad: { earL: .75, earR: .75, bendL: .95, bendR: .95, headY: 3, tilt: -.05, look: 2, sad: 1, smile: -.6, cheek: .2, sit: 1, float: 0, hlx: -8, hly: -20, hrx: 8, hry: -20 },
    happy: { earL: .3, earR: .3, bendL: 0, bendR: 0, happy: 1, open: 1, cheek: 1, hop: 14, float: 0, wag: 1, hlx: -31, hly: -48, hrx: 31, hry: -48 },
    warm: { earL: .28, earR: .5, bendL: .12, bendR: .5, tilt: .07, happy: 1, smile: 1, cheek: 1, flower: 1, sway: 1, hlx: -7, hly: -20, hrx: 7, hry: -20 },
    cheer: { earL: .62, earR: .62, bendL: -.12, bendR: -.12, smile: 1, open: .8, cheek: .9, hop: 8, float: 0, wag: .6, sign: 1, hlx: -34, hly: -62, hrx: 34, hry: -62 },
    believe: { earL: .62, earR: .62, bendL: -.12, bendR: -.12, happy: 1, smile: 1, cheek: 1, sway: .6, sign: 1, hlx: -34, hly: -62, hrx: 34, hry: -62 }
  };
  const EARS = ["earL", "earR", "bendL", "bendR"];
  const HOP = .74, LAND = .2;                                     // satu lompatan: .54 detik di udara (gravitasi), .2 detik mendarat

  return class {
    constructor(still) {
      this.still = still; this.state = "idle"; this.v = { ...BASE }; this.vel = {}; EARS.forEach(k => this.vel[k] = 0);
      this.t = 0; this.since = 0; this.hopT = 0; this.y = 0; this.sq = 0; this.blinkAt = 2; this.words = null; this.next = null;
      this.onLand = null;
    }
    set(state, words) {
      this.state = state; this.since = 0; if (words) this.next = words;
      if (this.still) { this.v = { ...BASE, ...STATES[state] }; if (words) { this.words = words; this.next = null; } }
    }
    step(dt) {
      const v = this.v, to = { ...BASE, ...STATES[this.state] }, t = this.t += dt; this.since += dt;
      if (this.next && (!this.words || v.sign < .08)) { this.words = this.next; this.next = null; }
      if (this.next && to.sign) to.sign = 0;                       // ganti tulisan: papan turun dulu, baru naik lagi
      // melompat ramai di awal, lalu sesekali saja
      const calm = this.since > 5 && (this.since % 5) > 1.5; if (calm) to.hop = 0;
      if (!this.still) {
        for (const k in BASE) if (!EARS.includes(k)) v[k] += (to[k] - v[k]) * (1 - Math.exp(-dt * (k === "sit" || k === "headY" ? 5 : k === "hop" ? 6 : 8.5)));
        // lompatan
        const was = this.hopT; let y = 0, sq = 0;
        if (v.hop > .4 || this.hopT > 0) {
          this.hopT = (this.hopT + dt) % HOP; if (v.hop <= .4 && this.hopT < was) this.hopT = 0;
          const h = this.hopT;
          if (h < LAND) sq = Math.sin(h / LAND * Math.PI) * .13; else { const p = (h - LAND) / (HOP - LAND); y = 4 * p * (1 - p); sq = -.05 * Math.sin(p * Math.PI); }
          if (h < was && this.onLand) this.onLand(v.hop);
          y *= v.hop; sq *= Math.min(1, v.hop / 7);
        }
        const dy = (y - this.y) / Math.max(dt, .001); this.y = y; this.sq = sq;
        // telinga: pegas, tertinggal oleh gerak badan
        EARS.forEach(k => {
          const drag = k.startsWith("bend") ? dy * .0042 : dy * .0022, idle = k === "earL" ? Math.sin(t * 1.1) * .035 : k === "earR" ? Math.sin(t * 1.1 + 1.3) * .035 : Math.sin(t * .9 + 2) * .05;
          const flick = this.state === "idle" && k === "bendR" && (t % 6.5) < .28 ? .5 : 0;
          this.vel[k] += ((to[k] + drag + idle + flick - v[k]) * 120 - this.vel[k] * 13) * dt; v[k] += this.vel[k] * dt;
        });
      }
      let blink = 0;
      if (!this.still) { const b = t - this.blinkAt; if (b > .2) this.blinkAt = t + 2.2 + (Math.sin(t * 7.3) * .5 + .5) * 2.6; else if (b > 0) blink = Math.sin(b / .2 * Math.PI); }
      const w = this.still ? 0 : 1, br = Math.sin(t * 2.1) * w;
      const wave = Math.sin(t * 9) * v.wag * w, sw = Math.sin(t * 1.7) * v.sway * w;
      return { ...v, breath: br, blink: Math.min(1, blink * 1.2), squash: this.sq, y: this.y + v.float * (1.5 + Math.sin(t * 1.3) * 1.500 * w), tilt: v.tilt + sw * .035 + wave * .012,
        hly: v.hly + wave * (v.sign > .3 ? 0 : 3), hry: v.hry - wave * (v.sign > .3 ? 0 : 3), words: this.words };
    }
  };
})();
