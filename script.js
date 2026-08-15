const wrap = document.getElementById('candles');
const count = 40;
let last = 28;
let html = '';

for (let i = 0; i < count; i++) {
  const move = (Math.random() - 0.48) * 13;
  const next = Math.max(7, Math.min(50, last + move));
  const isBuy = next >= last;
  const bodyH = Math.max(4, Math.abs(next - last) + Math.random() * 5);
  const wickH = bodyH + 5 + Math.random() * 8;
  const delay = (Math.random() * 2.7).toFixed(2);
  const dur = (2.2 + Math.random() * 1.2).toFixed(2);

  html += `<div class="candle ${isBuy ? 'buy' : 'sell'}" style="height:${wickH}px; animation-delay:-${delay}s; animation-duration:${dur}s;">
    <div class="wick" style="height:${wickH}px;"></div>
    <div class="body" style="height:${bodyH}px; top:${(wickH - bodyH) / 2}px;"></div>
  </div>`;

  last = next;
}

wrap.innerHTML = html;
