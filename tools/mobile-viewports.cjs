'use strict';

// GOLD / 637408 / ZEN MICRO. The first profile is the primary phone.
const mobileViewports = Object.freeze([
  Object.freeze({width: 360, height: 802}),
  Object.freeze({width: 390, height: 844}),
  Object.freeze({width: 412, height: 915}),
]);

function viewportHeight(width, desktopHeight) {
  if (Number.isInteger(width) && width >= 768) return desktopHeight;
  const phone = mobileViewports.find(size => size.width === width);
  if (!phone) throw new RangeError('Unsupported phone width: ' + width);
  return phone.height;
}

// Measure the complete interactive region, independent of the surrounding article.
async function assertSingleScreen(lab, label) {
  const size = await lab.evaluate(async element => {
    await document.fonts.ready;
    const rect = element.getBoundingClientRect();
    return {width: innerWidth, height: innerHeight, left: rect.left, right: rect.right,
      content: Math.max(rect.height, element.scrollHeight)};
  });
  if (size.width >= 768) return;
  if (size.height !== viewportHeight(size.width) || size.content > size.height + 1 ||
      size.left < -1 || size.right > size.width + 1 || !size.content) {
    throw new Error(label + ' does not fit one screen: ' + JSON.stringify(size));
  }
}

module.exports = {mobileViewports, viewportHeight, assertSingleScreen};
