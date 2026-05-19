const SK = 'portfolio_files_v2';

function getFiles(cat) {
  try {
    const d = localStorage.getItem(SK);
    if (!d) return [];
    return Object.values(JSON.parse(d)).filter(f => f.cat === cat);
  } catch(e) { return []; }
}

function loadCategoryFiles(cat, galleryId, stripId, videoGridId, reelId) {
  const all  = getFiles(cat);
  const imgs = all.filter(f => f.type?.startsWith('image'));
  const vids = all.filter(f => f.type?.startsWith('video'));

  // --- Image gallery grid ---
  if (galleryId && galleryId !== 'webdevProjects') {
    const el = document.getElementById(galleryId);
    if (el && imgs.length) {
      el.innerHTML = imgs.map(f => `
        <div class="gallery-item" data-category="${f.tags?.[0] || 'all'}">
          <img src="${f.data}" alt="${f.name}" loading="lazy"/>
          <div class="gallery-item-overlay">
            <div class="gallery-item-info">
              <h4>${f.name.replace(/\.[^.]+$/, '')}</h4>
              <p>${(f.tags || [cat]).join(', ')}</p>
            </div>
          </div>
        </div>`).join('');
    }
  }

  // --- Horizontal strip (graphics page) ---
  if (stripId && cat === 'graphics' && imgs.length) {
    const el = document.getElementById(stripId);
    if (el) el.innerHTML = imgs.map(f => `
      <div class="g-strip-item">
        <img src="${f.data}" alt="${f.name}" loading="lazy"/>
      </div>`).join('');
  }

  // --- Film strip frames ---
  if (stripId && cat === 'film' && imgs.length) {
    const el = document.getElementById(stripId);
    if (el) el.innerHTML = imgs.map(f => `
      <div class="film-frame">
        <img src="${f.data}" alt="${f.name}" loading="lazy"/>
      </div>`).join('');
  }

  // --- Video grid ---
  if (videoGridId && vids.length) {
    const el = document.getElementById(videoGridId);
    if (el) {
      el.innerHTML = vids.map(f => `
        <div class="video-card" onclick="openVid('${f.id}','${cat}')">
          <div class="video-thumb">
            <video src="${f.data}" muted preload="metadata"></video>
            <div class="play-btn">
              <svg viewBox="0 0 24 24"><polygon points="5 3 19 12 5 21 5 3"/></svg>
            </div>
          </div>
          <div class="video-info">
            <h4>${f.name.replace(/\.[^.]+$/, '')}</h4>
            <p>${(f.tags || []).join(', ') || cat}</p>
            <div class="video-meta"><span class="video-tag">${cat}</span></div>
          </div>
        </div>`).join('');

      window.openVid = function(id, c) {
        const file = getFiles(c).find(x => x.id === id);
        if (!file) return;
        const vm = document.getElementById('videoModal');
        const mv = document.getElementById('modalVideo');
        if (vm && mv) { mv.src = file.data; vm.classList.add('open'); mv.play(); }
      };
    }
  }

  // --- Showreel ---
  if (reelId && vids.length) {
    const el = document.getElementById(reelId);
    if (el) {
      const sr = vids.find(f => (f.tags || []).includes('showreel')) || vids[0];
      el.innerHTML = `<video src="${sr.data}" controls style="width:100%;height:100%;object-fit:cover"></video>`;
      const ph = document.getElementById('reelPh');
      if (ph) ph.style.display = 'none';
    }
  }

  // --- Web dev project screenshots ---
  if (galleryId === 'webdevProjects' && imgs.length) {
    const el = document.getElementById(galleryId);
    if (el) el.innerHTML = imgs.map((f, i) => `
      <div class="project-card" data-num="0${i+1}">
        <div class="proj-url">// project_0${i+1}</div>
        <h3 class="proj-name">${f.name.replace(/\.[^.]+$/, '').replace(/[-_]/g,' ')}</h3>
        <div class="proj-tags">${(f.tags||[]).map(t=>`<span class="proj-tag">${t}</span>`).join('') || '<span class="proj-tag">web dev</span>'}</div>
        <div class="proj-screen"><img src="${f.data}" alt="${f.name}"/></div>
      </div>`).join('');
  }
}
