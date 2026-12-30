/* Optional Android affordances. The browser and PWA retain their normal UI. */
(() => {
  if (!window.Capacitor?.isNativePlatform?.()) return;
  // Capacitor injects Plugins directly into classic-script pages. The
  // registerPlugin helper exists only when the npm JS runtime is imported.
  const device = window.Capacitor.Plugins?.WarpDevice ??
    window.Capacitor.registerPlugin?.('WarpDevice');
  if (!device) return;
  const el = id => document.getElementById(id);
  const pulse = () => { device.haptic().catch(() => {}); };
  for (const id of ['mcWarp', 'mcBrake']) el(id)?.addEventListener('pointerdown', pulse);
  let exporting = false;
  async function exportFile(name, mime, data, success) {
    if (exporting) return;
    exporting = true;
    try {
      const result = await device.exportFile({name, mime, data});
      if (result.saved) toast(success);
    } catch (err) {
      toast('⚠ Could not save file');
    } finally {
      exporting = false;
    }
  }
  const save = el('btnExportSave'), shot = el('btnShot');
  if (save) save.onclick = () => {
    try {
      exportFile('warp-drive-save-' + new Date().toISOString().slice(0, 10) + '.json',
        'application/json', JSON.stringify(buildSaveObject(), null, 2), 'Save exported');
    } catch { toast('⚠ Could not export save'); }
  };
  if (shot) shot.onclick = () => {
    try {
      const data = canvas.toDataURL('image/png').split(',')[1];
      exportFile('stellar-voyage-' + G.systemId + '-' + Date.now() + '.png',
        'image/png', data, 'Screenshot saved');
    } catch { toast('⚠ Could not capture screenshot'); }
  };
})();
