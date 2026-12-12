function progressBar(value, max, color) {
  const percent = Math.round(Math.min(value, max) / max * 100);
  return `<div style="background:#ddd;border-radius:8px;height:16px;width:200px;margin:6px auto">
    <div style="background:${color};width:${percent}%;height:16px;border-radius:8px"></div>
  </div>`;
}