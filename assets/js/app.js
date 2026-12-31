const universe = document.getElementById('universe');

document.getElementById('enter').addEventListener('click', () => {
  universe.innerHTML = `
    <section class="welcome">
      <div class="stars">✧　⋆　✦　˚</div>
      <div class="orb">🌸</div>
      <p class="eyebrow">A SECRET GARDEN AWAITS</p>
      <h1>The Garden of<br><span>Little Wonders</span></h1>
      <p class="intro">Every flower holds a little surprise. Explore and discover yours.</p>
      <button id="explore">EXPLORE THE GARDEN 🦋</button>
      <p class="signature">Your adventure begins here ♡</p>
    </section>
  `;

  document.getElementById('explore').addEventListener('click', showGarden);
});

function showGarden() {
  universe.innerHTML = `
    <section class="welcome">
      <div class="stars">✦　✧　⋆　✦</div>
      <p class="eyebrow">WELCOME TO YOUR SECRET GARDEN</p>
      <h1>Little things,<br><span>beautiful surprises.</span></h1>
      <p class="intro">A new year, a fresh beginning, and a thousand beautiful moments still waiting for you. Welcome, Zannie. ✨🎊</p><p class="intro">Choose a flower to discover a hidden message. 🌷</p>
      <div class="flowers">
        <button class="flower">🌷</button>
        <button class="flower">🌹</button>
        <button class="flower">🌻</button>
        <button class="flower">🌸</button>
        <button class="flower">🪻</button>
      </div>
      <p id="flowerMessage" class="intro">Tap a flower ✨</p>
      <button id="secretDoor">FIND THE SECRET DOOR 🔐</button>
    </section>
  `;

  const messages = [
    'May 2027 bring you the kind of happiness that stays long after the moment has passed. 🌷',
    'Never underestimate the beauty you bring into the lives of people around you. 🌹',
    'You do not have to have everything figured out. Keep growing, keep believing, and trust your journey. 🌻',
    'I hope this new year gives you countless reasons to smile, even on days when smiling feels difficult. 🌸',
    'If you ever forget how much you matter, let this little garden remind you: you are valued, appreciated and truly special. ❤️'
  ];

  document.querySelectorAll('.flower').forEach((flower, index) => {
    flower.addEventListener('click', () => {
      document.getElementById('flowerMessage').textContent = messages[index];
    });
  });

  document.getElementById('secretDoor').addEventListener('click', showDoor);
}

function showDoor() {
  universe.innerHTML = `
    <section class="welcome">
      <div class="orb">🚪</div>
      <p class="eyebrow">A SECRET IS WAITING</p>
      <h1>The Secret<br><span>Door</span></h1>
      <p class="intro">What has a face and two hands, but no arms or legs?</p>
      <input id="answer" placeholder="Your answer..." />
      <p id="doorMessage" class="intro"></p>
      <button id="unlock">UNLOCK THE DOOR</button>
    </section>
  `;

  document.getElementById('unlock').addEventListener('click', () => {
    const answer = document.getElementById('answer').value.trim().toLowerCase();
    if (answer === 'clock' || answer === 'a clock') {
      showPuzzle();
    } else {
      document.getElementById('doorMessage').textContent = 'Not quite! Try again. 💜';
    }
  });
}



function showPuzzle() {
  universe.innerHTML = `
    <section class="welcome" style="
      width:100%;max-width:460px;margin:auto;padding:14px;
      background:linear-gradient(145deg,#281638ee,#160e27f2);
      border:1px solid #dcb8ed66;border-radius:22px;
      box-shadow:0 0 35px #c17de344;
    ">
      <p class="eyebrow" style="margin-bottom:9px">A SPECIAL MOMENT FOR YOU</p>
      <h1 style="font-size:clamp(25px,7vw,34px)">
        A little picture puzzle <span>🧩</span>
      </h1>
      <p class="intro" style="font-size:12px;margin:8px auto 14px">
        Put the pieces together, Zannie. No wrong moves here. ❤️
      </p>

      <div id="puzzleBoard" style="
        display:grid;grid-template-columns:repeat(4,minmax(0,1fr));
        grid-template-rows:repeat(6,minmax(0,1fr));
        width:100%;gap:0;overflow:hidden;min-height:0;
        border:2px solid #e8c2ef;border-radius:9px;
        background:#e8c2ef;box-shadow:0 0 18px #d99af566;
      "></div>

      <div style="display:flex;align-items:center;gap:10px;margin:14px 2px 8px">
        <span id="puzzleProgress" style="font:12px Arial;color:#f5d9ff;white-space:nowrap">
          0 / 24
        </span>
        <div style="height:8px;flex:1;background:#ffffff20;border-radius:20px;overflow:hidden">
          <div id="puzzleBar" style="height:100%;width:0%;background:linear-gradient(90deg,#c77ad9,#ffe0a6);border-radius:20px;transition:width .25s"></div>
        </div>
      </div>

      <div id="puzzleTray" style="
        display:grid;grid-template-columns:repeat(8,minmax(0,1fr));
        gap:3px;width:100%;padding:6px;
        border:1px solid #dcb8ed66;border-radius:10px;
        background:#ffffff0d;
      "></div>

      <p id="puzzleMessage" style="
        color:#e9c9ed;font:11px Arial;line-height:1.5;
        margin:9px 0 3px;
      ">24 pieces waiting to find their place. ❤️</p>
    </section>
  `;

  const picture = new Image();
  picture.src = 'assets/images/zannie-pencil.png';

  picture.onload = () => {
    const total = 24, cols = 4, rows = 6;
    const board = document.getElementById('puzzleBoard');
    const tray = document.getElementById('puzzleTray');
    const progress = document.getElementById('puzzleProgress');
    const bar = document.getElementById('puzzleBar');
    const message = document.getElementById('puzzleMessage');

    board.style.aspectRatio = `${picture.naturalWidth}/${picture.naturalHeight}`;

    const positions = Array(total).fill(null);
    let pieces = Array.from({length:total}, (_,i) => i);
    let selected = null;
    let finished = false;
    let suppressClick = false;

    for (let i = pieces.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [pieces[i], pieces[j]] = [pieces[j], pieces[i]];
    }

    function makeTile(piece, trayTile = false) {
      const x = piece % cols;
      const y = Math.floor(piece / cols);
      const tile = document.createElement('div');

      tile.style.cssText = `
        width:100%;${trayTile ? `aspect-ratio:${picture.naturalWidth * 3}/${picture.naturalHeight * 2};` : 'height:100%;'}
        background-image:url("assets/images/zannie-pencil.png");
        background-size:400% 600%;
        background-position:${x * 100 / 3}% ${y * 100 / 5}%;
        border-radius:2px;box-sizing:border-box;
        border:0;
        ${trayTile ? 'cursor:grab;' : ''}
      `;
      return tile;
    }

    function placePiece(piece, slot) {
      if (finished || positions[slot] !== null) return;

      if (piece !== slot) {
        message.textContent = 'Almost! Find the matching position for that piece. 💜';
        return;
      }

      positions[slot] = piece;
      pieces = pieces.filter(p => p !== piece);
      selected = null;
      render();
      checkComplete();
    }

    function render() {
      board.innerHTML = '';
      tray.innerHTML = '';

      positions.forEach((piece, slot) => {
        const cell = document.createElement('div');
        cell.style.cssText = `
          min-width:0;min-height:0;height:100%;overflow:hidden;
          background:#ffffff08;border:0;
          box-sizing:border-box;
        `;

        if (piece !== null) {
          cell.appendChild(makeTile(piece));
          cell.style.background = '#e8c2ef';
        }

        cell.onclick = () => {
          if (selected !== null) placePiece(selected, slot);
        };

        cell.ondragover = e => e.preventDefault();
        cell.ondrop = e => {
          e.preventDefault();
          const piece = Number(e.dataTransfer.getData('text/plain'));
          if (Number.isInteger(piece)) placePiece(piece, slot);
        };

        board.appendChild(cell);
      });

      pieces.forEach(piece => {
        const tile = makeTile(piece, true);
        tile.draggable = true;
        tile.style.border = selected === piece
          ? '2px solid #ffe5a8'
          : '1px solid #e8c2ef88';
        tile.style.opacity = selected === piece ? '0.7' : '1';

        tile.onclick = () => {
          if (suppressClick) {
            suppressClick = false;
            return;
          }
          selected = selected === piece ? null : piece;
          message.textContent = selected === null
            ? 'Choose a piece to continue. ❤️'
            : 'Now tap its matching place in the picture. ✨';
          render();
        };

        let startX = 0, startY = 0, moved = false;

        tile.style.touchAction = 'none';

        tile.onpointerdown = e => {
          e.preventDefault();
          startX = e.clientX;
          startY = e.clientY;
          moved = false;
          tile.setPointerCapture(e.pointerId);
        };

        tile.onpointermove = e => {
          if (!tile.hasPointerCapture(e.pointerId)) return;

          const dx = e.clientX - startX;
          const dy = e.clientY - startY;

          if (Math.abs(dx) + Math.abs(dy) > 8) moved = true;

          if (moved) {
            tile.style.transform = `translate(${dx}px,${dy}px) scale(1.12)`;
            tile.style.zIndex = '20';
          }
        };

        tile.onpointerup = e => {
          suppressClick = true;

          const target = document.elementFromPoint(e.clientX, e.clientY);
          const cell = target && target.closest('#puzzleBoard > div');

          tile.style.transform = '';
          tile.style.zIndex = '';

          if (cell && moved) {
            const slot = Array.from(board.children).indexOf(cell);
            if (slot >= 0) {
              placePiece(piece, slot);
              return;
            }
          }

          selected = piece;
          message.textContent = moved
            ? 'Choose the matching place for this piece. 💜'
            : 'Now tap its matching place in the picture. ✨';
          render();
        };

        tile.ondragstart = e => {
          e.dataTransfer.setData('text/plain', String(piece));
          e.dataTransfer.effectAllowed = 'move';
          selected = piece;
        };

        tray.appendChild(tile);
      });

      const count = positions.filter(p => p !== null).length;
      progress.textContent = `${count} / 24`;
      bar.style.width = `${count / total * 100}%`;
    }

    function checkComplete() {
      if (!positions.every((piece, i) => piece === i)) return;

      finished = true;
      tray.innerHTML = '';
      message.textContent = 'Beautiful! You brought the whole picture together. ❤️';

      const next = document.createElement('button');
      next.textContent = 'CONTINUE TO YOUR SURPRISE ✨';
      next.style.cssText = `
        margin:10px auto 2px;padding:14px 20px;
        border-radius:30px;border:1px solid #f5c6ec;
        background:linear-gradient(120deg,#bd82bd,#79518f);
        color:white;font-size:11px;letter-spacing:1px;
      `;
      next.onclick = showSurprise;
      message.after(next);
    }

    render();
  };

  picture.onerror = () => {
    document.getElementById('puzzleMessage').textContent =
      'Could not load Zannie’s picture. Please check the image file.';
  };
}
function showSurprise() {
  const sparks = Array.from({length: 36}, () => {
    const left = Math.random() * 100;
    const delay = Math.random() * 4;
    const duration = 3 + Math.random() * 4;
    const size = 5 + Math.random() * 7;
    return `<span class="newyear-spark" style="
      left:${left}%;animation-delay:${delay}s;
      animation-duration:${duration}s;width:${size}px;height:${size}px;
    "></span>`;
  }).join('');

  universe.innerHTML = `
    <style>
      .newyear-screen {
        position:relative;overflow:hidden;
        width:100%;max-width:460px;margin:auto;
        padding:30px 18px;
        border:1px solid #e9c58a88;border-radius:25px;
        background:radial-gradient(ellipse at top,#59345f,#21132f 65%,#130d20);
        box-shadow:0 0 40px #d99bce33;
      }
      .newyear-spark {
        position:absolute;top:-12px;border-radius:50%;
        background:#ffe5a6;box-shadow:0 0 12px #ffd477;
        pointer-events:none;
        animation:newyearFall linear infinite;
      }
      @keyframes newyearFall {
        0% {transform:translateY(-10px) rotate(0);opacity:0}
        15% {opacity:1}
        100% {transform:translateY(620px) rotate(360deg);opacity:0}
      }
      .firework-line {
        font-size:clamp(25px,8vw,38px);
        letter-spacing:5px;margin:12px 0;
        animation:fireworkGlow 2s ease-in-out infinite alternate;
      }
      @keyframes fireworkGlow {
        from {transform:scale(.96);filter:brightness(.9)}
        to {transform:scale(1.06);filter:brightness(1.4)}
      }
    </style>
    <section class="newyear-screen welcome">
      ${sparks}
      <p class="eyebrow" style="position:relative">A LITTLE CELEBRATION FOR YOU</p>
      <div class="firework-line">🎆 ✨ 🎇</div>
      <h1 style="position:relative;font-size:clamp(32px,9vw,46px)">
        Hello,<br><span>2027!</span>
      </h1>
      <p class="intro" style="position:relative;margin:18px auto">
        Zannie, may this year surprise you with beautiful opportunities,
        give you strength for every challenge, and fill your days with
        moments that make your heart genuinely happy.
      </p>
      <div class="firework-line">🥂 🎊 ❤️</div>
      <p style="position:relative;color:#f5d9ff;font-size:14px;line-height:1.7">
        You deserve a year as beautiful as the joy you bring into the world.
        Here's to new beginnings, unforgettable memories and dreams coming true.
      </p>
      <h2 style="position:relative;color:#ffe2a8;font-size:22px;margin:20px 0">
        Happy New Year, Zannie! ❤️
      </h2>
      <button id="letter" style="position:relative">
        OPEN YOUR LETTER 💌
      </button>
    </section>
  `;

  document.getElementById('letter').addEventListener('click', showLetter);
}

function showLetter() {
  universe.innerHTML = `
    <section class="welcome">
      <div class="orb">💌</div>
      <p class="eyebrow">A MESSAGE FROM THE HEART</p>
      <h1>Dear <span>Zannie</span></h1>
      <p class="intro">As we welcome 2027, I wish you more than just a happy new year. I wish you peace on the difficult days, strength when life gets heavy, laughter that comes from deep within, and dreams that finally become reality. Thank you for being you. The world is a little brighter with you in it. ❤️</p>
      <p class="signature">Here's to a beautiful new chapter. Happy New Year, Zannie! 🎊❤️
Made with love, just for you ♡</p>
    </section>
  `;
}

// Zannie's background music
const zannieMusic = new Audio('assets/zannie-theme.mp3');
zannieMusic.loop = true;
zannieMusic.volume = 0.55;

let musicStarted = false;

function startZannieMusic() {
  if (musicStarted) return;

  zannieMusic.play().then(() => {
    musicStarted = true;
    showMusicButton();
  }).catch(() => {
    musicStarted = false;
  });
}

function showMusicButton() {
  let control = document.getElementById('musicControl');

  if (!control) {
    control = document.createElement('button');
    control.id = 'musicControl';
    control.className = 'music-control';
    document.body.appendChild(control);
    control.addEventListener('click', () => {
      if (zannieMusic.paused) {
        zannieMusic.play();
        control.textContent = '♫ MUSIC ON';
      } else {
        zannieMusic.pause();
        control.textContent = '♫ MUSIC OFF';
      }
    });
  }

  control.textContent = '♫ MUSIC ON';
}

document.getElementById('enter').addEventListener(
  'click',
  startZannieMusic,
  { once: true }
);
