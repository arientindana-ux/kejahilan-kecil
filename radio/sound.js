/* =====================================================================
   THE LITTLE RADIO / SOUND — efek klik kecil dan pemutar Spotify resmi.
   Spotify didaftarkan ke AudioHub, jadi lagu lain di website berhenti
   saat playlist diputar, dan sebaliknya. Tidak pernah autoplay.
   ===================================================================== */
window.RadioSfx = (() => {
  let ctx, on = true; try { on = localStorage.getItem("lrSfx") !== "off"; } catch {}
  const NOTES = { tap: [660, 880], open: [523, 659, 784], close: [659, 523], flip: [440, 494], secret: [784, 988, 1175, 1568] };
  return {
    get on() { return on; },
    toggle() { on = !on; try { localStorage.setItem("lrSfx", on ? "on" : "off"); } catch {} return on; },
    play(name) {
      if (!on) return; try {
        ctx = ctx || new AudioContext(); if (ctx.state === "suspended") ctx.resume();
        NOTES[name].forEach((f, i) => { const o = ctx.createOscillator(), g = ctx.createGain(), t = ctx.currentTime + i * .065; o.type = "triangle"; o.frequency.value = f; g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(.05, t + .008); g.gain.exponentialRampToValueAtTime(.0001, t + .16); o.connect(g).connect(ctx.destination); o.start(t); o.stop(t + .18); });
      } catch {}
    }
  };
})();

window.RadioSpotify = (box, cfg, onChange) => {
  const uri = "spotify:playlist:" + cfg.playlistId, H = 352; let ctl = null, started = false, settled = false;
  /* wakil pemutar Spotify di AudioHub: cukup punya paused, pause(), dan event play */
  const proxy = Object.assign(new EventTarget(), { paused: true, muted: false, pause() { if (ctl && !this.paused) ctl.pause(); } });
  AudioHub.register("spotify", proxy);
  const plain = () => {                                            // cadangan: iframe embed biasa, tetap berfungsi tanpa API
    if (settled) return; settled = true;
    box.innerHTML = `<iframe title="Playlist Spotify" src="https://open.spotify.com/embed/playlist/${cfg.playlistId}" width="100%" height="${H}" allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"></iframe>`;
  };
  return {
    start() {
      if (started) return; started = true;
      const slot = document.createElement("div"); box.replaceChildren(slot);
      window.onSpotifyIframeApiReady = api => {
        if (settled) return; settled = true;
        api.createController(slot, { uri, width: "100%", height: H }, c => {
          ctl = c; onChange(proxy.paused, true);
          c.addListener("playback_update", e => { const p = e.data.isPaused; if (p === proxy.paused) return; proxy.paused = p; if (!p) proxy.dispatchEvent(new Event("play")); onChange(p, true); });
        });
      };
      const s = document.createElement("script"); s.src = "https://open.spotify.com/embed/iframe-api/v1"; s.async = true; s.onerror = plain; document.head.append(s); setTimeout(plain, 6000);
    },
    toggle() { if (ctl) ctl.togglePlay(); }
  };
};
