/**
 * Renders public/apple-touch-icon.png (180×180).
 *
 * The share card is the /og.html artboard. Open it on the dev server and export #og-card.
 *
 * Paste into the browser console, then save the returned data URL:
 *   const { icon } = renderTouchIcon();
 */
function renderTouchIcon() {
  const icon = document.createElement("canvas");
  icon.width = 180;
  icon.height = 180;
  const i = icon.getContext("2d");
  i.fillStyle = "#0B0D10";
  i.fillRect(0, 0, 180, 180);
  // The header logo: a square outline with an accent square on its bottom-right corner.
  i.strokeStyle = "#E7E9ED";
  i.lineWidth = 14;
  i.strokeRect(52, 52, 70, 70);
  i.fillStyle = "#C5F04A";
  i.fillRect(96, 96, 36, 36);

  return { icon: icon.toDataURL("image/png") };
}
