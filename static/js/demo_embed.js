// Embedded CADTestBench viewer.
// The viewer fills whatever box it gets, and at this page's width it uses large type.
// So the iframe is laid out as if on a wider screen and scaled down to fit the frame.
// On phones it is not loaded at all; a preview with a link to open it is shown instead.

document.addEventListener('DOMContentLoaded', function() {
  const frame = document.querySelector('.demo-frame');
  if (!frame) return;
  const iframe = frame.querySelector('iframe');

  // Width the viewer is laid out at before scaling.
  const VIRTUAL_WIDTH = 1440;
  const desktop = window.matchMedia('(min-width: 769px)');
  // CSS zoom makes the browser render the viewer natively at the smaller size.
  // A scale transform instead draws it as a bitmap, which blurs text and in Chrome
  // misplaces some of the viewer's shaded layers (a grey strip over the middle column).
  const useZoom = CSS.supports('zoom', '0.5');

  function layout() {
    if (!desktop.matches) return;
    // Load only once a desktop-sized frame is shown.
    if (!iframe.src) iframe.src = iframe.dataset.src;
    const scale = Math.min(1, frame.clientWidth / VIRTUAL_WIDTH);
    iframe.style.width = (frame.clientWidth / scale) + 'px';
    iframe.style.height = (frame.clientHeight / scale) + 'px';
    if (useZoom) iframe.style.zoom = scale;
    else iframe.style.transform = `scale(${scale})`;
  }

  new ResizeObserver(layout).observe(frame);
  desktop.addEventListener('change', layout);
  layout();
});
