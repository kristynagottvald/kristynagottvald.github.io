/* Per-tool walkthrough scripts (see demo.js). Each plays a short sequence on the tool's real controls and ends with the tool back
   in its starting state, because it loops. Every action skips quietly if its control is missing. */
window.DEMOS = window.DEMOS || {};
const D = window.DEMOS;


D['hero-banner-engine'] = async (d) => {
  const was = (k) => d.$('.seg[data-key="' + k + '"] button[aria-pressed="true"]');
  const layout = was('layout'), aspect = was('aspect'), anchor = was('anchor'), fmt = was('fmt');
  const h = d.$('#heading'), hv = h ? h.value : '';
  const eb = d.$('#eyebrow'), ev = eb ? eb.value : '';
  const sd = d.$('#seed'), sv = sd ? sd.value : '';
  const motion = (m) => { if (typeof state !== 'undefined') { state.motion = m; if (typeof schedule === 'function') schedule(); } };
  motion('off');   // the layouts stay still until the final export, which is the one place the motion plays
  d.say('Pick a format');
  await d.click('.seg[data-key="aspect"] button[data-v="16x9"]'); await d.wait(1200);
  d.say('Change the layout');
  await d.click('.seg[data-key="layout"] button[data-v="around"]'); await d.wait(1300);
  await d.click('.seg[data-key="layout"] button[data-v="band"]'); await d.wait(1300);
  d.say('Or go vertical');
  await d.click('.seg[data-key="aspect"] button[data-v="9x16"]'); await d.wait(1500);
  await d.click('.seg[data-key="aspect"] button[data-v="16x9"]'); await d.wait(1000);
  d.say('Try a theme');
  const th = d.$$('#themes > *');
  await d.click(th[2]); await d.wait(1200);   // Lavender
  d.say('Edit the copy');
  await d.type('#heading', 'Build it once.', 80);
  d.setValue('#eyebrow', "Lób's No-Code Design Suite"); await d.wait(1000);
  d.say('Shuffle the visuals');
  await d.click('#shuffle'); await d.wait(1200);
  await d.click('#shuffle'); await d.wait(1600);
  // the finale: the Lób No-Code banner on Indigo, square, exported as an MP4 with the motion playing in the preview
  d.say('Back to the Lób No-Code banner on Indigo');
  d.setValue('#heading', hv); d.setValue('#eyebrow', ev);
  await d.click(th[0]); await d.click('.seg[data-key="aspect"] button[data-v="1x1"]');
  if (layout) await d.click(layout);
  d.setValue('#seed', 11); motion('on'); await d.wait(900);
  d.say('Export a 1:1 MP4');
  await d.click('.seg[data-key="fmt"] button[data-v="mp4"]'); await d.wait(500);
  await d.click('#dl', 900);   // untrusted click: a dry run that shows the progress and downloads nothing
  d.say('The preview plays the motion as it exports');
  await d.wait(9500);          // the progress runs, then the preview holds for a few beats on the animated banner
  motion('off');
  if (fmt) await d.click(fmt);
  if (aspect) await d.click(aspect);
  if (anchor) await d.click(anchor);
  d.setValue('#seed', sv);
  motion('auto');
  await d.wait(1200);   // let the reset banner settle before the loop starts again
};


D['brand-audit-engine'] = async (d) => {
  d.hide();   // the tool draws its own cursor
  for (let i = 0; i < 160; i++) {
    const t = typeof T !== 'undefined' ? T : 0;
    d.say(t < 5400 ? 'Browse the library' : t < 16500 ? 'Run an audit' : 'Request changes');
    await d.wait(200);
  }
};

D['nocode-template-generator-sketch.html'] = D['hero-banner-engine'];
D['nocode-audit-engine-sketch.html'] = D['brand-audit-engine'];
