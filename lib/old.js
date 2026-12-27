// 旧平板没有圆角矩形，补一个。
if (!CanvasRenderingContext2D.prototype.roundRect) CanvasRenderingContext2D.prototype.roundRect = function (x, y, w, h, r) {
  r = Array.isArray(r) ? r : [r || 0]; const m = Math.min(Math.abs(w), Math.abs(h)) / 2, c = (v) => Math.max(0, Math.min(m, +v || 0));
  const a = c(r[0]), b = c(r[1] ?? r[0]), d = c(r[2] ?? r[0]), e = c(r[3] ?? r[1] ?? r[0]);
  this.moveTo(x + a, y); this.arcTo(x + w, y, x + w, y + h, b); this.arcTo(x + w, y + h, x, y + h, d); this.arcTo(x, y + h, x, y, e); this.arcTo(x, y, x + w, y, a); this.closePath();
};
