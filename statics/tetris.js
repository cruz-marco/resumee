(function () {
  "use strict";

  var KONAMI = [
    "ArrowUp", "ArrowUp",
    "ArrowDown", "ArrowDown",
    "ArrowLeft", "ArrowRight",
    "ArrowLeft", "ArrowRight",
    "b", "a"
  ];
  var konamiIndex = 0;

  var HIGH_SCORE_KEY = "mc_cv_tetris_highscore";
  var COLS = 10;
  var ROWS = 20;
  var BLOCK = 24;

  var COLORS = {
    I: "#38bdf8",
    O: "#facc15",
    T: "#a78bfa",
    S: "#4ade80",
    Z: "#f87171",
    J: "#60a5fa",
    L: "#fb923c"
  };

  var SHAPES = {
    I: [
      [0, 0, 0, 0],
      [1, 1, 1, 1],
      [0, 0, 0, 0],
      [0, 0, 0, 0]
    ],
    O: [
      [1, 1],
      [1, 1]
    ],
    T: [
      [0, 1, 0],
      [1, 1, 1],
      [0, 0, 0]
    ],
    S: [
      [0, 1, 1],
      [1, 1, 0],
      [0, 0, 0]
    ],
    Z: [
      [1, 1, 0],
      [0, 1, 1],
      [0, 0, 0]
    ],
    J: [
      [1, 0, 0],
      [1, 1, 1],
      [0, 0, 0]
    ],
    L: [
      [0, 0, 1],
      [1, 1, 1],
      [0, 0, 0]
    ]
  };

  var LABELS = {
    pt: {
      eyebrow: "Easter Egg Desbloqueado · ↑↑↓↓←→←→BA",
      title: "Tetris",
      closeAria: "Fechar Tetris",
      next: "Próxima",
      score: "Pontos",
      best: "Recorde",
      lines: "Linhas",
      level: "Nível",
      controls: "Controles",
      ctrlMove: "Mover",
      ctrlRotate: "Girar",
      ctrlSoft: "Descer",
      ctrlHard: "Queda rápida",
      ctrlPause: "Pausar",
      pause: "Pausar",
      resume: "Continuar",
      restart: "Reiniciar",
      pausedTitle: "Pausado",
      pausedSub: "Pressione P ou clique em Continuar.",
      gameOverTitle: "Fim de jogo",
      gameOverSub: "Pressione Enter ou clique em Reiniciar."
    },
    en: {
      eyebrow: "Easter Egg Unlocked · ↑↑↓↓←→←→BA",
      title: "Tetris",
      closeAria: "Close Tetris",
      next: "Next",
      score: "Score",
      best: "Best",
      lines: "Lines",
      level: "Level",
      controls: "Controls",
      ctrlMove: "Move",
      ctrlRotate: "Rotate",
      ctrlSoft: "Soft drop",
      ctrlHard: "Hard drop",
      ctrlPause: "Pause",
      pause: "Pause",
      resume: "Resume",
      restart: "Restart",
      pausedTitle: "Paused",
      pausedSub: "Press P or click Resume.",
      gameOverTitle: "Game Over",
      gameOverSub: "Press Enter or click Restart."
    }
  };

  function getLang() {
    if (window.CV_I18N && typeof window.CV_I18N.getLang === "function") {
      return window.CV_I18N.getLang() === "en" ? "en" : "pt";
    }
    return document.documentElement.getAttribute("data-lang") === "en" ? "en" : "pt";
  }

  function getLabels() {
    return LABELS[getLang()];
  }

  function loadHighScore() {
    try {
      var val = parseInt(localStorage.getItem(HIGH_SCORE_KEY), 10);
      return Number.isFinite(val) && val > 0 ? val : 0;
    } catch (e) {
      return 0;
    }
  }

  function saveHighScore(val) {
    try {
      localStorage.setItem(HIGH_SCORE_KEY, String(val));
    } catch (e) {
      // Ignore storage errors
    }
  }

  /* Estado do jogo */
  var overlayEl = null;
  var canvas = null;
  var ctx = null;
  var nextCanvas = null;
  var nextCtx = null;
  var isOpen = false;
  var lastFocusedEl = null;
  var rafId = null;
  var lastTime = 0;
  var dropCounter = 0;

  var board = [];
  var bag = [];
  var piece = null;
  var nextType = null;
  var score = 0;
  var highScore = loadHighScore();
  var lines = 0;
  var level = 1;
  var paused = false;
  var gameOver = false;

  function createBoard() {
    var grid = [];
    for (var r = 0; r < ROWS; r++) {
      grid.push(new Array(COLS).fill(null));
    }
    return grid;
  }

  function refillBag() {
    var types = ["I", "O", "T", "S", "Z", "J", "L"];
    for (var i = types.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var tmp = types[i];
      types[i] = types[j];
      types[j] = tmp;
    }
    bag = types;
  }

  function pullNextType() {
    if (!bag.length) refillBag();
    return bag.pop();
  }

  function cloneMatrix(m) {
    return m.map(function (row) { return row.slice(); });
  }

  function spawnPiece(type) {
    var matrix = cloneMatrix(SHAPES[type]);
    var x = Math.floor((COLS - matrix[0].length) / 2);
    var y = type === "I" ? -1 : 0;
    return { type: type, matrix: matrix, x: x, y: y };
  }

  function collide(matrix, ox, oy) {
    for (var y = 0; y < matrix.length; y++) {
      for (var x = 0; x < matrix[y].length; x++) {
        if (!matrix[y][x]) continue;
        var nx = ox + x;
        var ny = oy + y;
        if (nx < 0 || nx >= COLS || ny >= ROWS) return true;
        if (ny >= 0 && board[ny][nx]) return true;
      }
    }
    return false;
  }

  function rotateMatrix(matrix) {
    var h = matrix.length;
    var w = matrix[0].length;
    var res = [];
    for (var x = 0; x < w; x++) {
      var row = [];
      for (var y = h - 1; y >= 0; y--) {
        row.push(matrix[y][x]);
      }
      res.push(row);
    }
    return res;
  }

  function dropInterval() {
    return Math.max(90, 820 - (level - 1) * 70);
  }

  function updateStatsUI() {
    if (!overlayEl) return;
    if (score > highScore) {
      highScore = score;
      saveHighScore(highScore);
    }
    overlayEl.querySelector("#tetris-score").textContent = String(score);
    overlayEl.querySelector("#tetris-best").textContent = String(highScore);
    overlayEl.querySelector("#tetris-lines").textContent = String(lines);
    overlayEl.querySelector("#tetris-level").textContent = String(level);
  }

  function updateStatusUI() {
    if (!overlayEl) return;
    var t = getLabels();
    var box = overlayEl.querySelector("#tetris-status-overlay");
    var titleEl = overlayEl.querySelector("#tetris-status-text");
    var subEl = overlayEl.querySelector("#tetris-status-sub");
    var btn = overlayEl.querySelector("#tetris-status-btn");
    var pauseBtn = overlayEl.querySelector("#tetris-btn-pause");

    if (pauseBtn) {
      pauseBtn.textContent = paused ? t.resume : t.pause;
    }

    if (gameOver) {
      box.hidden = false;
      titleEl.textContent = t.gameOverTitle;
      subEl.textContent = t.gameOverSub;
      btn.textContent = t.restart;
    } else if (paused) {
      box.hidden = false;
      titleEl.textContent = t.pausedTitle;
      subEl.textContent = t.pausedSub;
      btn.textContent = t.resume;
    } else {
      box.hidden = true;
    }
  }

  function applyModalLabels() {
    if (!overlayEl) return;
    var t = getLabels();
    overlayEl.querySelector("#tetris-eyebrow").textContent = t.eyebrow;
    overlayEl.querySelector("#tetris-title").textContent = t.title;
    overlayEl.querySelector("#tetris-close").setAttribute("aria-label", t.closeAria);
    overlayEl.querySelector("#tetris-lbl-next").textContent = t.next;
    overlayEl.querySelector("#tetris-lbl-score").textContent = t.score;
    overlayEl.querySelector("#tetris-lbl-best").textContent = t.best;
    overlayEl.querySelector("#tetris-lbl-lines").textContent = t.lines;
    overlayEl.querySelector("#tetris-lbl-level").textContent = t.level;
    overlayEl.querySelector("#tetris-lbl-controls").textContent = t.controls;
    overlayEl.querySelector("#tetris-ctrl-move").textContent = t.ctrlMove;
    overlayEl.querySelector("#tetris-ctrl-rotate").textContent = t.ctrlRotate;
    overlayEl.querySelector("#tetris-ctrl-soft").textContent = t.ctrlSoft;
    overlayEl.querySelector("#tetris-ctrl-hard").textContent = t.ctrlHard;
    overlayEl.querySelector("#tetris-ctrl-pause").textContent = t.ctrlPause;
    overlayEl.querySelector("#tetris-btn-restart").textContent = t.restart;
    updateStatusUI();
  }

  function drawCell(context, x, y, size, color, alpha) {
    context.save();
    if (typeof alpha === "number") context.globalAlpha = alpha;
    var px = x * size;
    var py = y * size;
    context.fillStyle = color;
    context.fillRect(px + 1, py + 1, size - 2, size - 2);
    context.fillStyle = "rgba(255,255,255,0.22)";
    context.fillRect(px + 1, py + 1, size - 2, 3);
    context.fillStyle = "rgba(0,0,0,0.2)";
    context.fillRect(px + 1, py + size - 4, size - 2, 3);
    context.restore();
  }

  function drawNext() {
    if (!nextCtx || !nextType) return;
    nextCtx.clearRect(0, 0, nextCanvas.width, nextCanvas.height);
    var matrix = SHAPES[nextType];
    var size = 18;
    var w = matrix[0].length * size;
    var h = matrix.length * size;
    var ox = (nextCanvas.width - w) / 2;
    var oy = (nextCanvas.height - h) / 2;
    nextCtx.save();
    nextCtx.translate(ox, oy);
    for (var y = 0; y < matrix.length; y++) {
      for (var x = 0; x < matrix[y].length; x++) {
        if (matrix[y][x]) {
          drawCell(nextCtx, x, y, size, COLORS[nextType], 1);
        }
      }
    }
    nextCtx.restore();
  }

  function drawBoard() {
    if (!ctx) return;
    ctx.fillStyle = "#0d1218";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Grade sutil
    ctx.strokeStyle = "rgba(255,255,255,0.045)";
    ctx.lineWidth = 1;
    for (var c = 1; c < COLS; c++) {
      ctx.beginPath();
      ctx.moveTo(c * BLOCK + 0.5, 0);
      ctx.lineTo(c * BLOCK + 0.5, canvas.height);
      ctx.stroke();
    }
    for (var r = 1; r < ROWS; r++) {
      ctx.beginPath();
      ctx.moveTo(0, r * BLOCK + 0.5);
      ctx.lineTo(canvas.width, r * BLOCK + 0.5);
      ctx.stroke();
    }

    // Blocos fixados
    for (var y = 0; y < ROWS; y++) {
      for (var x = 0; x < COLS; x++) {
        if (board[y][x]) {
          drawCell(ctx, x, y, BLOCK, board[y][x], 1);
        }
      }
    }

    if (piece && !gameOver) {
      // Peça fantasma (projeção da queda)
      var ghostY = piece.y;
      while (!collide(piece.matrix, piece.x, ghostY + 1)) {
        ghostY++;
      }
      for (var gy = 0; gy < piece.matrix.length; gy++) {
        for (var gx = 0; gx < piece.matrix[gy].length; gx++) {
          if (piece.matrix[gy][gx] && ghostY + gy >= 0) {
            drawCell(ctx, piece.x + gx, ghostY + gy, BLOCK, COLORS[piece.type], 0.22);
          }
        }
      }

      // Peça ativa
      for (var py = 0; py < piece.matrix.length; py++) {
        for (var px = 0; px < piece.matrix[py].length; px++) {
          if (piece.matrix[py][px] && piece.y + py >= 0) {
            drawCell(ctx, piece.x + px, piece.y + py, BLOCK, COLORS[piece.type], 1);
          }
        }
      }
    }
  }

  function clearLines() {
    var cleared = 0;
    for (var y = ROWS - 1; y >= 0; y--) {
      var full = true;
      for (var x = 0; x < COLS; x++) {
        if (!board[y][x]) {
          full = false;
          break;
        }
      }
      if (full) {
        board.splice(y, 1);
        board.unshift(new Array(COLS).fill(null));
        cleared++;
        y++;
      }
    }
    if (cleared > 0) {
      var pointsTable = [0, 100, 300, 500, 800];
      score += pointsTable[cleared] * level;
      lines += cleared;
      level = Math.floor(lines / 10) + 1;
      updateStatsUI();
    }
  }

  function lockPiece() {
    for (var y = 0; y < piece.matrix.length; y++) {
      for (var x = 0; x < piece.matrix[y].length; x++) {
        if (!piece.matrix[y][x]) continue;
        var ny = piece.y + y;
        if (ny < 0) {
          gameOver = true;
          updateStatusUI();
          return;
        }
        board[ny][piece.x + x] = COLORS[piece.type];
      }
    }
    clearLines();
    piece = spawnPiece(nextType);
    nextType = pullNextType();
    drawNext();
    if (collide(piece.matrix, piece.x, piece.y)) {
      gameOver = true;
      updateStatusUI();
    }
  }

  function moveHorizontal(dir) {
    if (paused || gameOver || !piece) return;
    if (!collide(piece.matrix, piece.x + dir, piece.y)) {
      piece.x += dir;
      drawBoard();
    }
  }

  function rotatePiece() {
    if (paused || gameOver || !piece) return;
    var rotated = rotateMatrix(piece.matrix);
    var kicks = [0, -1, 1, -2, 2];
    for (var i = 0; i < kicks.length; i++) {
      var ox = piece.x + kicks[i];
      if (!collide(rotated, ox, piece.y)) {
        piece.matrix = rotated;
        piece.x = ox;
        drawBoard();
        return;
      }
    }
  }

  function softDrop(fromUser) {
    if (paused || gameOver || !piece) return;
    if (!collide(piece.matrix, piece.x, piece.y + 1)) {
      piece.y++;
      if (fromUser) {
        score += 1;
        updateStatsUI();
      }
    } else {
      lockPiece();
    }
    dropCounter = 0;
    drawBoard();
  }

  function hardDrop() {
    if (paused || gameOver || !piece) return;
    var dist = 0;
    while (!collide(piece.matrix, piece.x, piece.y + 1)) {
      piece.y++;
      dist++;
    }
    if (dist > 0) {
      score += dist * 2;
      updateStatsUI();
    }
    lockPiece();
    dropCounter = 0;
    drawBoard();
  }

  function togglePause() {
    if (gameOver) return;
    paused = !paused;
    lastTime = 0;
    updateStatusUI();
  }

  function resetGame() {
    board = createBoard();
    bag = [];
    score = 0;
    lines = 0;
    level = 1;
    paused = false;
    gameOver = false;
    dropCounter = 0;
    lastTime = 0;
    piece = spawnPiece(pullNextType());
    nextType = pullNextType();
    updateStatsUI();
    updateStatusUI();
    drawNext();
    drawBoard();
  }

  function loop(time) {
    if (!isOpen) return;
    if (!lastTime) lastTime = time;
    var delta = time - lastTime;
    lastTime = time;
    if (!paused && !gameOver) {
      dropCounter += delta;
      if (dropCounter > dropInterval()) {
        softDrop(false);
      }
    }
    rafId = window.requestAnimationFrame(loop);
  }

  function ensureModal() {
    if (overlayEl) return;

    overlayEl = document.createElement("div");
    overlayEl.className = "tetris-overlay";
    overlayEl.id = "tetris-overlay";
    overlayEl.setAttribute("role", "dialog");
    overlayEl.setAttribute("aria-modal", "true");
    overlayEl.setAttribute("aria-labelledby", "tetris-title");
    overlayEl.hidden = true;

    overlayEl.innerHTML =
      '<div class="tetris-modal">' +
        '<div class="tetris-header">' +
          '<div>' +
            '<div class="tetris-eyebrow" id="tetris-eyebrow"></div>' +
            '<h2 class="tetris-title" id="tetris-title">Tetris</h2>' +
          '</div>' +
          '<button type="button" class="tetris-close-btn" id="tetris-close" aria-label="Fechar">&times;</button>' +
        '</div>' +
        '<div class="tetris-layout">' +
          '<div class="tetris-board-wrap">' +
            '<canvas id="tetris-canvas" width="' + (COLS * BLOCK) + '" height="' + (ROWS * BLOCK) + '"></canvas>' +
            '<div class="tetris-status-overlay" id="tetris-status-overlay" hidden>' +
              '<p class="tetris-status-text" id="tetris-status-text"></p>' +
              '<p class="tetris-status-sub" id="tetris-status-sub"></p>' +
              '<button type="button" class="tetris-btn primary" id="tetris-status-btn"></button>' +
            '</div>' +
          '</div>' +
          '<aside class="tetris-sidebar">' +
            '<div class="tetris-card">' +
              '<span class="tetris-stat-label" id="tetris-lbl-next"></span>' +
              '<div class="tetris-next-wrap">' +
                '<canvas id="tetris-next-canvas" width="96" height="72"></canvas>' +
              '</div>' +
            '</div>' +
            '<div class="tetris-card">' +
              '<div class="tetris-stats-grid">' +
                '<div><span class="tetris-stat-label" id="tetris-lbl-score"></span><span class="tetris-stat-value" id="tetris-score">0</span></div>' +
                '<div><span class="tetris-stat-label" id="tetris-lbl-best"></span><span class="tetris-stat-value" id="tetris-best">0</span></div>' +
                '<div><span class="tetris-stat-label" id="tetris-lbl-lines"></span><span class="tetris-stat-value" id="tetris-lines">0</span></div>' +
                '<div><span class="tetris-stat-label" id="tetris-lbl-level"></span><span class="tetris-stat-value" id="tetris-level">1</span></div>' +
              '</div>' +
            '</div>' +
            '<div class="tetris-actions">' +
              '<button type="button" class="tetris-btn" id="tetris-btn-pause"></button>' +
              '<button type="button" class="tetris-btn primary" id="tetris-btn-restart"></button>' +
            '</div>' +
            '<div class="tetris-card">' +
              '<span class="tetris-stat-label" id="tetris-lbl-controls"></span>' +
              '<ul class="tetris-controls-list">' +
                '<li><kbd>←</kbd> <kbd>→</kbd> <span id="tetris-ctrl-move"></span></li>' +
                '<li><kbd>↑</kbd> <span id="tetris-ctrl-rotate"></span></li>' +
                '<li><kbd>↓</kbd> <span id="tetris-ctrl-soft"></span></li>' +
                '<li><kbd>Space</kbd> <span id="tetris-ctrl-hard"></span></li>' +
                '<li><kbd>P</kbd> <span id="tetris-ctrl-pause"></span></li>' +
              '</ul>' +
            '</div>' +
          '</aside>' +
        '</div>' +
        '<div class="tetris-touch-controls">' +
          '<button type="button" class="tetris-touch-btn" data-tact="left" aria-label="Left">←</button>' +
          '<button type="button" class="tetris-touch-btn" data-tact="rotate" aria-label="Rotate">↻</button>' +
          '<button type="button" class="tetris-touch-btn" data-tact="right" aria-label="Right">→</button>' +
          '<button type="button" class="tetris-touch-btn" data-tact="down" aria-label="Down">↓</button>' +
          '<button type="button" class="tetris-touch-btn" data-tact="drop" aria-label="Drop">⤓</button>' +
        '</div>' +
      '</div>';

    document.body.appendChild(overlayEl);

    canvas = overlayEl.querySelector("#tetris-canvas");
    ctx = canvas.getContext("2d");
    nextCanvas = overlayEl.querySelector("#tetris-next-canvas");
    nextCtx = nextCanvas.getContext("2d");

    overlayEl.querySelector("#tetris-close").addEventListener("click", closeTetris);
    overlayEl.addEventListener("click", function (e) {
      if (e.target === overlayEl) closeTetris();
    });
    overlayEl.querySelector("#tetris-btn-pause").addEventListener("click", togglePause);
    overlayEl.querySelector("#tetris-btn-restart").addEventListener("click", resetGame);
    overlayEl.querySelector("#tetris-status-btn").addEventListener("click", function () {
      if (gameOver) resetGame();
      else togglePause();
    });

    overlayEl.querySelectorAll("[data-tact]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var act = btn.getAttribute("data-tact");
        if (act === "left") moveHorizontal(-1);
        else if (act === "right") moveHorizontal(1);
        else if (act === "rotate") rotatePiece();
        else if (act === "down") softDrop(true);
        else if (act === "drop") hardDrop();
      });
    });

    document.addEventListener("cv:langchange", applyModalLabels);
  }

  function openTetris() {
    ensureModal();
    if (isOpen) return;
    lastFocusedEl = document.activeElement;
    isOpen = true;
    overlayEl.hidden = false;
    applyModalLabels();
    resetGame();
    window.requestAnimationFrame(function () {
      overlayEl.classList.add("is-open");
      overlayEl.querySelector("#tetris-close").focus();
    });
    rafId = window.requestAnimationFrame(loop);
  }

  function closeTetris() {
    if (!isOpen || !overlayEl) return;
    isOpen = false;
    if (rafId !== null) {
      window.cancelAnimationFrame(rafId);
      rafId = null;
    }
    overlayEl.classList.remove("is-open");
    window.setTimeout(function () {
      if (!isOpen && overlayEl) overlayEl.hidden = true;
    }, 220);
    if (lastFocusedEl && typeof lastFocusedEl.focus === "function") {
      lastFocusedEl.focus();
    }
  }

  function isTypingTarget(el) {
    if (!el) return false;
    var tag = (el.tagName || "").toLowerCase();
    return tag === "input" || tag === "textarea" || tag === "select" || el.isContentEditable;
  }

  document.addEventListener("keydown", function (e) {
    if (isOpen) {
      if (e.key === "Escape") {
        e.preventDefault();
        closeTetris();
        return;
      }
      if (e.key === "ArrowLeft") {
        e.preventDefault();
        moveHorizontal(-1);
      } else if (e.key === "ArrowRight") {
        e.preventDefault();
        moveHorizontal(1);
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        rotatePiece();
      } else if (e.key === "ArrowDown") {
        e.preventDefault();
        softDrop(true);
      } else if (e.code === "Space" || e.key === " ") {
        e.preventDefault();
        hardDrop();
      } else if (e.key.toLowerCase() === "p") {
        e.preventDefault();
        togglePause();
      } else if (e.key === "Enter" && gameOver) {
        e.preventDefault();
        resetGame();
      }
      return;
    }

    if (e.repeat || e.ctrlKey || e.metaKey || e.altKey || isTypingTarget(e.target)) {
      return;
    }

    var pressed = e.key.length === 1 ? e.key.toLowerCase() : e.key;
    var expected = KONAMI[konamiIndex];

    if (pressed === expected) {
      konamiIndex++;
      if (konamiIndex === KONAMI.length) {
        konamiIndex = 0;
        openTetris();
      }
    } else if (pressed === "ArrowUp") {
      // Mantém prefixo válido caso usuário aperte ↑ extra antes de continuar
      konamiIndex = konamiIndex >= 2 ? 2 : 1;
    } else {
      konamiIndex = 0;
    }
  });
})();
