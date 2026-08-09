// Cycles through window.roles underneath the hero heading with a
// typewriter effect: types a word out, holds, deletes it, then moves on.
function initRoleCycle() {
  const textEl = document.getElementById("role-cycle-text");
  const roles = window.roles;
  if (!textEl || !roles || !roles.length) return;

  const TYPE_MS = 80;
  const DELETE_MS = 45;
  const HOLD_MS = 1400;
  const PAUSE_BEFORE_NEXT_MS = 300;

  let index = 0;

  function typeWord(word, i, callback) {
    textEl.textContent = word.slice(0, i);
    if (i < word.length) {
      setTimeout(() => typeWord(word, i + 1, callback), TYPE_MS);
    } else {
      setTimeout(callback, HOLD_MS);
    }
  }

  function deleteWord(word, i, callback) {
    textEl.textContent = word.slice(0, i);
    if (i > 0) {
      setTimeout(() => deleteWord(word, i - 1, callback), DELETE_MS);
    } else {
      setTimeout(callback, PAUSE_BEFORE_NEXT_MS);
    }
  }

  function cycle() {
    const word = roles[index];
    typeWord(word, 0, () => {
      deleteWord(word, word.length, () => {
        index = (index + 1) % roles.length;
        cycle();
      });
    });
  }

  cycle();
}

initRoleCycle();
