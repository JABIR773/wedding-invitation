/* =============================================
   ISLAMIC WEDDING INVITATION — script.js
   Ayishath Zabeena & Rizwan Aashir | 12 July 2026
   ============================================= */

/* ── 1. LOADING SCREEN ── */
window.addEventListener('load', () => {
  // Hide the loader after 2.2 seconds (matches the CSS load bar animation)
  setTimeout(() => {
    document.getElementById('loader').classList.add('hidden');
  }, 2200);
});


/* ── 2. LIVE COUNTDOWN TIMER ── */
(function () {
  // Target: Nikah ceremony date & time
  const target = new Date('2026-07-12T11:30:00');

  function updateCountdown() {
    const diff = target - Date.now();

    if (diff <= 0) {
      // Wedding day has arrived!
      document.getElementById('countdown').innerHTML =
        '<div style="color:var(--gold-light);font-family:\'Cinzel Decorative\',serif;font-size:1.4rem;">Alhamdulillah 🎉</div>';
      return;
    }

    const days    = Math.floor(diff / 86400000);
    const hours   = Math.floor((diff % 86400000) / 3600000);
    const minutes = Math.floor((diff % 3600000)  / 60000);
    const seconds = Math.floor((diff % 60000)    / 1000);

    document.getElementById('cd-days').textContent  = String(days).padStart(2, '0');
    document.getElementById('cd-hours').textContent = String(hours).padStart(2, '0');
    document.getElementById('cd-mins').textContent  = String(minutes).padStart(2, '0');
    document.getElementById('cd-secs').textContent  = String(seconds).padStart(2, '0');
  }

  updateCountdown();               // Run immediately
  setInterval(updateCountdown, 1000); // Update every second
})();


/* ── 3. SCROLL REVEAL (Intersection Observer) ── */
const revealElements = document.querySelectorAll('.reveal');

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      revealObserver.unobserve(entry.target); // Stop observing once revealed
    }
  });
}, { threshold: 0.12 });

revealElements.forEach(el => revealObserver.observe(el));


/* ── 4. FLOATING LANTERN ANIMATIONS ── */
function spawnLantern() {
  const hero = document.getElementById('hero');
  if (!hero) return;

  const lantern = document.createElement('div');
  lantern.className = 'lantern';

  const size = 28 + Math.random() * 22; // Random size: 28–50px

  lantern.style.cssText = [
    `left: ${5 + Math.random() * 90}%`,
    `bottom: -80px`,
    `width: ${size}px`,
    `height: ${size}px`,
    `animation-duration: ${12 + Math.random() * 10}s`,
    `animation-delay: ${Math.random() * 2}s`,
  ].join(';');

  // Inline SVG lantern drawing
  lantern.innerHTML = `
    <svg viewBox="0 0 40 60" width="${size}" height="${size}" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect x="12" y="10" width="16" height="30" rx="8" fill="#C9A84C" opacity=".85"/>
      <rect x="14" y="8"  width="12" height="4"  rx="2" fill="#E8C97A"/>
      <rect x="14" y="40" width="12" height="4"  rx="2" fill="#E8C97A"/>
      <line x1="20" y1="4" x2="20" y2="8" stroke="#C9A84C" stroke-width="2"/>
      <ellipse cx="20" cy="25" rx="5" ry="7" fill="#FFF9E6" opacity=".6"/>
    </svg>
  `;

  hero.appendChild(lantern);

  // Remove from DOM after animation completes
  setTimeout(() => lantern.remove(), 22000);
}

// Spawn a lantern every 2.2 seconds; start with two immediately
setInterval(spawnLantern, 2200);
spawnLantern();
spawnLantern();


/* ── 5. BACKGROUND MUSIC (MUTE / UNMUTE) ── */
const bgAudio = document.getElementById('bgAudio');
const muteBtn = document.getElementById('muteBtn');
let isPlaying = false;

muteBtn.addEventListener('click', () => {
  if (!isPlaying) {
    bgAudio.volume = 0.18;              // Gentle background volume
    bgAudio.play().catch(() => {});     // Catch autoplay block silently
    muteBtn.textContent = '🔊';
    isPlaying = true;
  } else {
    bgAudio.pause();
    muteBtn.textContent = '🔇';
    isPlaying = false;
  }
});


/* ── 6. WHATSAPP SHARE BUTTON ── */
const whatsappMessage = [
  '🌙✨ *Wedding Invitation*',
  '',
  '*بِسْمِ ٱللَّٰهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ*',
  '',
  'With the blessings of Allah (SWT), you are cordially invited to the wedding of',
  '',
  '💚 *Ayishath Zabeena* & *Rizwan Aashir* 💚',
  '',
  '🌿 *Mehendi* — 11 July 2026, 12:00 PM',
  'KMJM Hall, Kuloor',
  '',
  '🤍 *Nikah* — 12 July 2026, 11:30 AM',
  'Adka Community Hall, Baikampady',
  '',
  'Your presence and prayers will make our day truly special. آمين',
].join('\n');

document.getElementById('whatsappBtn').href =
  'https://wa.me/?text=' + encodeURIComponent(whatsappMessage);


/* ── 7. DOWNLOAD INVITATION (as HTML file) ── */
document.getElementById('pdfBtn').addEventListener('click', () => {
  const inviteStyle = `
    body {
      font-family: Georgia, serif;
      margin: 0; padding: 40px;
      background: #FAF7F0; color: #1A1A1A;
      text-align: center;
    }
    h1  { color: #1B5E3B; font-size: 28px; margin-bottom: 8px; }
    .gold { color: #C9A84C; }
    .sub  {
      font-size: 14px; letter-spacing: 3px;
      text-transform: uppercase; color: #C9A84C; margin-bottom: 24px;
    }
    .verse {
      font-style: italic; color: #3D3226; font-size: 15px;
      line-height: 1.9; max-width: 480px; margin: 24px auto;
      padding: 20px; border: 1px solid #C9A84C; border-radius: 8px;
    }
    .event {
      background: #fff; border: 1px solid #E8C97A;
      padding: 20px; border-radius: 8px;
      margin: 16px auto; max-width: 480px; text-align: left;
    }
    .event h3 { color: #1B5E3B; font-size: 16px; margin-bottom: 8px; }
    .event p  { font-size: 13px; color: #555; line-height: 1.7; margin: 0; }
    .footer   { margin-top: 32px; font-style: italic; color: #666; font-size: 13px; }
  `;

  const inviteHTML = `
    <!DOCTYPE html>
    <html lang="en">
    <head>
      <meta charset="UTF-8">
      <title>Wedding Invitation – Zabeena & Rizwan</title>
      <style>${inviteStyle}</style>
    </head>
    <body>
      <div class="gold" style="font-size:22px; margin-bottom:16px">
        بِسْمِ ٱللَّٰهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ
      </div>

      <h1>Ayishath Zabeena<br><span style="font-size:18px">&amp;</span><br>Rizwan Aashir</h1>
      <div class="sub">12 · 07 · 2026</div>

      <div class="verse">
        "And among His signs is that He created for you spouses from among yourselves
        that you may find tranquility in them; and He placed between you affection and mercy."
        <br><br><strong>— Quran 30:21</strong>
      </div>

      <div class="event">
        <h3>🌿 Mehendi Ceremony</h3>
        <p>
          <strong>Date:</strong> Saturday, 11 July 2026<br>
          <strong>Time:</strong> 12:00 PM<br>
          <strong>Venue:</strong> KMJM Hall, Kuloor<br><br>
          Join us for a joyful Mehendi celebration filled with colors, laughter, and traditions.
        </p>
      </div>

      <div class="event">
        <h3>🤍 Nikah Ceremony</h3>
        <p>
          <strong>Date:</strong> Sunday, 12 July 2026<br>
          <strong>Time:</strong> 11:30 AM<br>
          <strong>Venue:</strong> Adka Community Hall, Baikampady<br><br>
          Witness and celebrate the sacred Nikah of Zabeena &amp; Rizwan.
        </p>
      </div>

      <div class="footer">
        Your presence and prayers are the greatest gift to us.<br>
        We look forward to celebrating with you. آمين
      </div>
    </body>
    </html>
  `;

  // Create downloadable file
  const blob = new Blob([inviteHTML], { type: 'text/html' });
  const url  = URL.createObjectURL(blob);
  const a    = document.createElement('a');
  a.href     = url;
  a.download = 'Zabeena-Rizwan-Wedding-Invitation.html';
  a.click();
  URL.revokeObjectURL(url);
});
