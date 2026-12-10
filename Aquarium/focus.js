'use strict';
(function(root, factory) {
  const api = factory();
  if (typeof module === 'object' && module.exports) module.exports = api;
  else root.ReefFocus = api;
})(typeof window !== 'undefined' ? window : globalThis, function() {
  function restoreAfterRemoval(button, wasFocused, keyboardActivation, target) {
    if (!button || !target || !wasFocused || !keyboardActivation || button.isConnected) return false;
    target.focus({ preventScroll: true });
    return true;
  }
  return { restoreAfterRemoval };
});
