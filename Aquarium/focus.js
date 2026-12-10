'use strict';
(function(root, factory) {
  const api = factory();
  if (typeof module === 'object' && module.exports) module.exports = api;
  else root.ReefFocus = api;
})(typeof window !== 'undefined' ? window : globalThis, function() {
  function handleRemoveClick(button, activeElement, keyboardActivation, target, remove) {
    if (!button || typeof remove !== 'function') return false;
    const wasFocused = activeElement === button;
    remove();
    if (!target || !wasFocused || !keyboardActivation || (button.isConnected && !button.disabled)) return false;
    target.focus({ preventScroll: true });
    return true;
  }
  return { handleRemoveClick };
});
