/* Portrait idle-head and blink motion, ported from the 2026 livestream cards.
   Eye geometry uses the original 1122 x 1402 artwork coordinates. */
(function (global) {
  const PORTRAIT_EYES = {"何欣純":[{"x":410,"y":469,"w":116,"h":52,"colors":["#fcb476","#fcb376","#fab47d"]},{"x":614,"y":462,"w":118,"h":55,"colors":["#f9b480","#fdb477","#fdb476"]}],"劉建國":[{"x":455,"y":473,"w":121,"h":49,"colors":["#fcb06a","#fcb06b","#fbb272"]},{"x":657,"y":475,"w":116,"h":50,"colors":["#fbaf6c","#fcb06a","#fbb16d"]}],"吳品叡":[{"x":428,"y":458,"w":122,"h":56,"colors":["#fdb472","#fdb371","#fdb373"]},{"x":631,"y":473,"w":114,"h":52,"colors":["#fdb373","#fdb271","#fdb270"]}],"吳宗憲":[{"x":382,"y":478,"w":108,"h":48,"colors":["#fcae6f","#fcb070","#fcb070"]},{"x":573,"y":478,"w":123,"h":47,"colors":["#fcb071","#fcaf70","#fcb171"]}],"吳淑瑾":[{"x":445,"y":473,"w":119,"h":55,"colors":["#fcb679","#fdb679","#fcb87e"]},{"x":650,"y":490,"w":110,"h":49,"colors":["#fcb67a","#fdb577","#fdb57a"]}],"吳秀華":[{"x":510,"y":448,"w":124,"h":58,"colors":["#fcb372","#fcb272","#fcb474"]},{"x":707,"y":432,"w":108,"h":64,"colors":["#fcb273","#fcb374","#fcb476"]}],"周春米":[{"x":407,"y":456,"w":121,"h":56,"colors":["#fdb573","#fcb575","#fdb777"]},{"x":610,"y":467,"w":118,"h":52,"colors":["#fcb677","#fdb876","#fdb676"]}],"張啓楷":[{"x":404,"y":440,"w":113,"h":58,"colors":["#f9b276","#fcb272","#fab276"]},{"x":599,"y":432,"w":115,"h":58,"colors":["#fab277","#fcb272","#fab276"]}],"張善政":[{"x":457,"y":471,"w":108,"h":44,"colors":["#fdb171","#fcb476","#fcb071"]},{"x":657,"y":460,"w":106,"h":49,"colors":["#fbb176","#f7a86d","#fcb172"]}],"張嘉郡":[{"x":435,"y":445,"w":125,"h":58,"colors":["#fdb478","#fdb477","#fdb478"]},{"x":642,"y":461,"w":117,"h":53,"colors":["#fdb67a","#fdb477","#fcb477"]}],"徐欣瑩":[{"x":434,"y":477,"w":115,"h":52,"colors":["#fbb77b","#fcb77b","#fbb67a"]},{"x":650,"y":463,"w":113,"h":57,"colors":["#fbb67b","#fcb77c","#fbb67a"]}],"曹爾元":[{"x":460,"y":483,"w":122,"h":52,"colors":["#fdaf6e","#fdb16e","#fcb072"]},{"x":665,"y":468,"w":107,"h":56,"colors":["#fcaf71","#fdaf6e","#fdb271"]}],"李四川":[{"x":458,"y":455,"w":113,"h":48,"colors":["#fdb579","#feb578","#fdb478"]},{"x":653,"y":464,"w":107,"h":48,"colors":["#feb77b","#fdb57a","#fdb478"]}],"李文良":[{"x":392,"y":442,"w":107,"h":50,"colors":["#fbb072","#fcb172","#fbb275"]},{"x":587,"y":458,"w":119,"h":57,"colors":["#fbb073","#fbb072","#fab075"]}],"林國漳":[{"x":373,"y":473,"w":120,"h":51,"colors":["#fcb172","#fdb172","#fcb173"]},{"x":571,"y":449,"w":121,"h":56,"colors":["#fcb173","#fcb071","#fcaf70"]}],"柯志恩":[{"x":461,"y":471,"w":110,"h":53,"colors":["#febb81","#fdba82","#fdbb84"]},{"x":652,"y":480,"w":103,"h":52,"colors":["#febc84","#fdb981","#fdb97f"]}],"江啓臣":[{"x":452,"y":462,"w":110,"h":47,"colors":["#feb16d","#feb371","#feb16f"]},{"x":646,"y":472,"w":107,"h":48,"colors":["#feb372","#feaf6d","#feb16f"]}],"沈伯洋":[{"x":390,"y":453,"w":100,"h":40,"colors":["#feb26e","#feaf6a","#feb16d"]},{"x":568,"y":438,"w":111,"h":45,"colors":["#fdb474","#feaf6a","#feb16b"]}],"游淑貞":[{"x":394,"y":481,"w":115,"h":52,"colors":["#fcb884","#fdb883","#fbb887"]},{"x":590,"y":468,"w":121,"h":55,"colors":["#fab686","#fdb781","#fdb781"]}],"温世政":[{"x":450,"y":454,"w":118,"h":57,"colors":["#fab37d","#fcb67d","#fbb47b"]},{"x":652,"y":464,"w":112,"h":50,"colors":["#fcb57c","#fcb67d","#fcb57c"]}],"王忠銘":[{"x":390,"y":431,"w":106,"h":47,"colors":["#fdb06d","#fdaf6d","#fcb170"]},{"x":568,"y":434,"w":113,"h":47,"colors":["#fdaf6d","#fdb06c","#fcaf6d"]}],"王美惠":[{"x":443,"y":487,"w":117,"h":48,"colors":["#fdb271","#fdb271","#fcb173"]},{"x":652,"y":481,"w":109,"h":52,"colors":["#fcb172","#fdb372","#fdb372"]}],"童子瑋":[{"x":449,"y":468,"w":119,"h":49,"colors":["#f8b078","#f8b179","#f7af77"]},{"x":650,"y":477,"w":113,"h":50,"colors":["#f8b079","#f7b079","#f7af78"]}],"莊競程":[{"x":448,"y":464,"w":120,"h":52,"colors":["#fdb270","#fdb370","#fcb272"]},{"x":648,"y":473,"w":112,"h":51,"colors":["#fdb171","#fdb271","#fdb271"]}],"蔡易餘":[{"x":397,"y":486,"w":117,"h":47,"colors":["#fcb173","#fcb173","#fab17a"]},{"x":595,"y":469,"w":123,"h":53,"colors":["#fab078","#fdb070","#fcaf71"]}],"蔣萬安":[{"x":434,"y":453,"w":129,"h":55,"colors":["#fcaf74","#fdb074","#fcb076"]},{"x":641,"y":465,"w":118,"h":52,"colors":["#fcb178","#fbad72","#fcaf71"]}],"蘇巧慧":[{"x":397,"y":486,"w":113,"h":61,"colors":["#f7aa72","#f8ac73","#f8ac74"]},{"x":609,"y":494,"w":110,"h":49,"colors":["#f8ad76","#f8ae76","#f8ab72"]}],"蘇清泉":[{"x":372,"y":445,"w":114,"h":50,"colors":["#fdb673","#fdb471","#fcb471"]},{"x":578,"y":428,"w":122,"h":53,"colors":["#fdb471","#fdb471","#fcb36f"]}],"許淑華":[{"x":463,"y":453,"w":123,"h":55,"colors":["#fdb473","#fdb575","#fdb574"]},{"x":659,"y":472,"w":115,"h":52,"colors":["#fcb575","#fdb575","#fdb473"]}],"謝國樑":[{"x":451,"y":433,"w":119,"h":55,"colors":["#feb477","#feb276","#feb67c"]},{"x":662,"y":447,"w":110,"h":51,"colors":["#fdb67b","#fdb377","#fcb47a"]}],"謝龍介":[{"x":464,"y":444,"w":112,"h":50,"colors":["#fdb47b","#f7a971","#fdb177"]},{"x":660,"y":464,"w":105,"h":45,"colors":["#fdb37a","#fbae73","#fdb074"]}],"賴瑞隆":[{"x":457,"y":471,"w":119,"h":53,"colors":["#fdb16f","#fdb16f","#fdb372"]},{"x":660,"y":483,"w":119,"h":49,"colors":["#fdb170","#fdb16f","#fdb270"]}],"邱建富":[{"x":365,"y":482,"w":110,"h":50,"colors":["#fcb071","#fcb171","#fbb174"]},{"x":547,"y":475,"w":121,"h":49,"colors":["#fbb174","#fcb171","#fcb170"]}],"鄭朝方":[{"x":428,"y":435,"w":123,"h":55,"colors":["#fdb777","#fdb979","#fdb879"]},{"x":621,"y":449,"w":114,"h":51,"colors":["#fdb878","#fdb877","#fdb979"]}],"鍾東錦":[{"x":392,"y":458,"w":123,"h":51,"colors":["#fcb371","#fcb472","#fcb270"]},{"x":600,"y":448,"w":120,"h":55,"colors":["#fcb36f","#fdb471","#fcb371"]}],"陳亭妃":[{"x":437,"y":454,"w":130,"h":57,"colors":["#fdb778","#fdb979","#fdb77a"]},{"x":651,"y":468,"w":122,"h":54,"colors":["#fdb677","#fdb777","#fdb777"]}],"陳品安":[{"x":369,"y":449,"w":109,"h":58,"colors":["#f9b47b","#fab47a","#f9b37a"]},{"x":566,"y":462,"w":132,"h":54,"colors":["#f9b379","#fbb276","#fab377"]}],"陳振中":[{"x":394,"y":439,"w":117,"h":48,"colors":["#fdaf6c","#fdb06c","#fcaf6d"]},{"x":575,"y":426,"w":122,"h":52,"colors":["#fcaf6b","#fcae6b","#fdaf6b"]}],"陳玉珍":[{"x":454,"y":461,"w":126,"h":55,"colors":["#fdb374","#fdb576","#fdb374"]},{"x":659,"y":442,"w":110,"h":64,"colors":["#fcb579","#fdb577","#fdb476"]}],"陳瑩":[{"x":466,"y":435,"w":110,"h":46,"colors":["#fcb87d","#fdba7e","#fdb97e"]},{"x":646,"y":429,"w":103,"h":50,"colors":["#fdba80","#fcb980","#fdba7e"]}],"陳素月":[{"x":501,"y":482,"w":111,"h":46,"colors":["#fcb476","#fcb478","#fcb375"]},{"x":695,"y":485,"w":102,"h":47,"colors":["#fcb577","#fcb476","#fcb375"]}],"高虹安":[{"x":431,"y":440,"w":125,"h":62,"colors":["#fdb87a","#fdb77a","#fdb77b"]},{"x":647,"y":454,"w":112,"h":58,"colors":["#fdba7d","#fdb77a","#fdb77a"]}],"魏嘉賢":[{"x":442,"y":461,"w":124,"h":50,"colors":["#fdb271","#fdb576","#fdb374"]},{"x":645,"y":450,"w":119,"h":55,"colors":["#fdb474","#fdb373","#fdb371"]}],"魏平政":[{"x":442,"y":457,"w":113,"h":49,"colors":["#fdb270","#fdb271","#fcb172"]},{"x":638,"y":464,"w":113,"h":48,"colors":["#fcb06f","#fdb171","#f4aa75"]}],"黃世杰":[{"x":404,"y":446,"w":113,"h":50,"colors":["#fcb173","#fbb275","#f9b277"]},{"x":608,"y":453,"w":114,"h":50,"colors":["#fab277","#fcb172","#f9b175"]}]};

  const portraitMotionEpoch = performance.now();
  let blinkSeq = 0;
  const visibleArts = new Set();
  let io = null;
  let watchStarted = false;

  function escapeHtml(value) {
    return String(value ?? "")
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;")
      .replaceAll("'", "&#39;");
  }

  function normalizePortraitName(name) {
    return String(name || "").normalize("NFKC").trim().replace(/啟/g, "啓").replace(/溫/g, "温");
  }

  function nameSeed(name) {
    let seed = 0;
    for (const character of normalizePortraitName(name)) seed = ((seed * 31) + character.codePointAt(0)) >>> 0;
    return seed;
  }

  function hasPortraitMotion(candidate) {
    if (!candidate || !candidate.portrait || candidate.portrait.kind !== "provided") return false;
    return !!PORTRAIT_EYES[normalizePortraitName(candidate.name)];
  }

  function portraitMotionStyle(name) {
    const seed = nameSeed(name);
    const duration = 4 + (seed % 7) * 0.35;
    const elapsed = Math.max(0, performance.now() - portraitMotionEpoch) / 1000;
    const delay = -((elapsed + (seed % 1000) / 1000 * duration) % duration);
    return `--portrait-duration:${duration.toFixed(2)}s;--portrait-delay:${delay.toFixed(3)}s`;
  }

  function renderPortraitBlink(candidate) {
    const name = normalizePortraitName(candidate.name);
    const eyes = candidate.portrait && candidate.portrait.kind === "provided" && PORTRAIT_EYES[name];
    if (!eyes) return "";
    const seed = nameSeed(name);
    const duration = 4.5 + (seed % 33) / 10;
    const elapsed = Math.max(0, performance.now() - portraitMotionEpoch) / 1000;
    const delay = -((elapsed + ((seed >>> 4) % 997) / 997 * duration) % duration);
    const id = `blink-${seed}-${++blinkSeq}`;
    const defs = eyes.map((eye, i) =>
      `<linearGradient id="${id}-${i}"><stop stop-color="${eye.colors[0]}"/><stop offset=".5" stop-color="${eye.colors[1]}"/><stop offset="1" stop-color="${eye.colors[2]}"/></linearGradient>`
    ).join("");
    const lids = eyes.map((eye, i) => {
      const { x, y, w, h } = eye;
      const cy = h * 0.63;
      const left = (x / 1122) * 100;
      const top = (y / 1402) * 100;
      const width = (w / 1122) * 100;
      const height = (h / 1402) * 100;
      return `<span class="portrait-eyelid" style="left:${left}%;top:${top}%;width:${width}%;height:${height}%"><svg viewBox="0 0 ${w} ${h}" width="100%" height="100%" preserveAspectRatio="none" aria-hidden="true"><rect width="${w}" height="${h}" rx="7" fill="url(#${id}-${i})"/><path d="M 5 ${cy-2} Q ${w/2} ${cy+h*.21} ${w-5} ${cy-2}" fill="none" stroke="#241a18" stroke-width="5" stroke-linecap="round"/></svg></span>`;
    }).join("");
    /* HTML eyelids (not inner <svg>) so clip-path keyframes apply in Chromium. Geometry is the same 1122x1402 artwork. */
    return `<div class="portrait-blink-overlay" aria-hidden="true" style="--blink-duration:${duration.toFixed(2)}s;--blink-delay:${delay.toFixed(3)}s"><svg width="0" height="0" focusable="false">${defs}</svg>${lids}</div>`;
  }

  function art(candidate, imgAttrs) {
    const file = candidate && candidate.portrait && candidate.portrait.file ? candidate.portrait.file : "";
    const motion = hasPortraitMotion(candidate);
    const cls = motion ? "portrait-art is-animated" : "portrait-art";
    const style = motion ? portraitMotionStyle(candidate.name) : "";
    const attrs = imgAttrs ? " " + imgAttrs : "";
    return `<div class="${cls}"${style ? ` style="${style}"` : ""}><img src="${escapeHtml(file)}" alt=""${attrs}>${motion ? renderPortraitBlink(candidate) : ""}</div>`;
  }

  function syncMotionState(el) {
    const running = !document.hidden && visibleArts.has(el);
    el.style.setProperty("--portrait-motion-state", running ? "running" : "paused");
  }

  function ensureWatch() {
    if (watchStarted) return;
    watchStarted = true;
    io = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) visibleArts.add(entry.target);
        else visibleArts.delete(entry.target);
        syncMotionState(entry.target);
      }
    }, { threshold: 0.01, rootMargin: "32px" });
    document.addEventListener("visibilitychange", () => {
      document.querySelectorAll(".portrait-art.is-animated").forEach(syncMotionState);
    });
  }

  function watch(root) {
    ensureWatch();
    const scope = root && root.querySelectorAll ? root : document;
    scope.querySelectorAll(".portrait-art.is-animated").forEach((el) => io.observe(el));
  }

  global.PortraitMotion = {
    hasPortraitMotion,
    portraitMotionStyle,
    renderPortraitBlink,
    art,
    watch,
    normalizePortraitName,
    eyesCount: Object.keys(PORTRAIT_EYES).length
  };
})(window);
