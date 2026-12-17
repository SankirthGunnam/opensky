const { test } = require("node:test");
const assert = require("node:assert/strict");
const {
  defaultMicShortcut,
  micAccelerator,
  savedMicShortcut,
  displayAccelerator,
  acceptsMicShortcut,
} = require("../app/mic-shortcut");

test("microphone shortcuts need a real modifier and stay off the show keys", () => {
  assert.equal(
    micAccelerator({ ctrl: true, shift: true, code: "Space" }, "win32"),
    "Control+Shift+Space",
  );
  assert.equal(
    micAccelerator({ meta: true, shift: true, code: "KeyM" }, "darwin"),
    "Command+Shift+M",
  );
  assert.equal(
    micAccelerator({ meta: true, code: "KeyG" }, "win32"),
    "Super+G",
  );
  assert.equal(micAccelerator({ code: "F8" }, "win32"), "F8");
  assert.equal(
    micAccelerator({ shift: true, code: "KeyA" }, "win32"),
    undefined,
  );
  assert.equal(micAccelerator({ code: "KeyA" }, "win32"), undefined);
  assert.equal(
    micAccelerator({ ctrl: true, code: "Escape" }, "win32"),
    undefined,
  );
  assert.equal(acceptsMicShortcut("Control+Space"), false);
  assert.equal(acceptsMicShortcut(defaultMicShortcut), true);
  assert.equal(acceptsMicShortcut(""), true);
});

test("a saved shortcut is shown for this desktop and an unset one uses the default", () => {
  assert.equal(savedMicShortcut(undefined), defaultMicShortcut);
  assert.equal(savedMicShortcut(""), "");
  assert.equal(
    displayAccelerator(defaultMicShortcut, "win32"),
    "Ctrl + Shift + M",
  );
  assert.equal(
    displayAccelerator("Command+Shift+M", "darwin"),
    "Cmd + Shift + M",
  );
  assert.equal(displayAccelerator("Super+G", "win32"), "Win + G");
  assert.equal(displayAccelerator(""), "");
});
