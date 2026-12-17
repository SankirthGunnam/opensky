// Electron accelerators. A bare letter would steal typing, so the microphone
// shortcut needs Ctrl, Alt, Command, or the Windows key, or a function key.
// Ctrl+Shift+Space is reserved on Windows, so the microphone key cannot use it.
const defaultMicShortcut = "Control+Shift+M";
const micShortcutFallbacks = [
  "Control+Shift+M",
  "Alt+Shift+M",
  "Control+Alt+M",
  "F8",
];
const showShortcuts = new Set([
  "Control+Space",
  "Alt+Space",
  "Command+Space",
  "CommandOrControl+Space",
]);
const modifierOrder = [
  "Command",
  "CommandOrControl",
  "Control",
  "Alt",
  "Shift",
  "Super",
];

function keyFromCode(code) {
  if (typeof code !== "string") return;
  const letter = /^Key([A-Z])$/.exec(code);
  if (letter) return letter[1];
  const digit = /^Digit([0-9])$/.exec(code);
  if (digit) return digit[1];
  const fn = /^F([1-9]|1\d|2[0-4])$/.exec(code);
  if (fn) return "F" + fn[1];
  return {
    Space: "Space",
    Enter: "Enter",
    Tab: "Tab",
    Home: "Home",
    End: "End",
    PageUp: "PageUp",
    PageDown: "PageDown",
    ArrowUp: "Up",
    ArrowDown: "Down",
    ArrowLeft: "Left",
    ArrowRight: "Right",
  }[code];
}

function micAccelerator(
  { ctrl = false, alt = false, shift = false, meta = false, code } = {},
  platform = process.platform,
) {
  const key = keyFromCode(code);
  if (!key) return;
  const parts = [];
  if (meta) parts.push(platform === "darwin" ? "Command" : "Super");
  if (ctrl) parts.push("Control");
  if (alt) parts.push("Alt");
  if (shift) parts.push("Shift");
  const strong = parts.some((part) => part !== "Shift");
  if (!strong && !key.startsWith("F")) return;
  parts.push(key);
  return parts.join("+");
}

function savedMicShortcut(value) {
  return typeof value === "string" ? value : defaultMicShortcut;
}

function displayAccelerator(accelerator, platform = process.platform) {
  if (!accelerator) return "";
  const names = {
    CommandOrControl: platform === "darwin" ? "Cmd" : "Ctrl",
    Command: "Cmd",
    Control: "Ctrl",
    Alt: platform === "darwin" ? "Option" : "Alt",
    Shift: "Shift",
    Super: platform === "darwin" ? "Cmd" : "Win",
  };
  return accelerator
    .split("+")
    .map((part) => names[part] || part)
    .join(" + ");
}

function acceptsMicShortcut(accelerator) {
  if (accelerator === "") return true;
  if (typeof accelerator !== "string" || showShortcuts.has(accelerator))
    return false;
  const parts = accelerator.split("+");
  const key = parts.pop();
  if (!key || parts.length > 4) return false;
  if (
    !/^(?:Space|Enter|Tab|Home|End|PageUp|PageDown|Up|Down|Left|Right|[A-Z0-9])$/.test(
      key,
    ) &&
    !/^F(?:[1-9]|1\d|2[0-4])$/.test(key)
  )
    return false;
  if (new Set(parts).size !== parts.length) return false;
  if (!parts.every((part) => modifierOrder.includes(part))) return false;
  const strong = parts.some((part) => part !== "Shift");
  return strong || key.startsWith("F");
}

module.exports = {
  defaultMicShortcut,
  micShortcutFallbacks,
  micAccelerator,
  savedMicShortcut,
  displayAccelerator,
  acceptsMicShortcut,
  showShortcuts,
};
