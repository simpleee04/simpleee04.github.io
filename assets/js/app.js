(function () {
  'use strict';

  const app = document.getElementById('app');
  const $ = (s, root = document) => root.querySelector(s);
  const $$ = (s, root = document) => [...root.querySelectorAll(s)];
  const src = name => `assets/img/${name}.jpg`;
  const byId = id => PRODUCTS.find(p => p.id === id);
  const money = n => n.toLocaleString('vi-VN') + '₫';
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const plain = s => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/gi, 'd').toLowerCase();

  const priceHtml = p => p.price
    ? `${money(p.price)}${p.oldPrice ? `<del>${money(p.oldPrice)}</del>` : ''}`
    : 'Giá: Liên hệ';

  /* ---------- Thành phần ---------- */
  function card(p) {
    const first = p.colors[0];
    const main = first.img || p.images[0];
    const hover = first.hover || p.images[1] || main;
    return `
      <article class="card" data-id="${p.id}">
        <a class="card-media" href="#/sp/${p.id}">
          ${p.badge ? `<span class="badge">${p.badge}</span>` : ''}
          <img class="main" src="${src(main)}" alt="${p.name}" loading="lazy">
          <img class="alt" src="${src(hover)}" alt="" loading="lazy">
        </a>
        <div class="price">${priceHtml(p)}</div>
        <h3><a href="#/sp/${p.id}">${p.name}</a></h3>
        <div class="swatches">
          ${p.colors.map((c, i) => `<button class="swatch ${i ? '' : 'on'}" data-swatch="${i}" title="${c.name}" aria-label="Màu ${c.name}"><i style="background:${c.hex}"></i></button>`).join('')}
        </div>
      </article>`;
  }

  const title = (h, sub, tag = 'h2') => `
    <div class="title">
      <${tag}>${h}</${tag}>
      <div class="mark"><svg viewBox="0 0 24 24"><path d="M7 3h10v18l-5-4-5 4V3z"/></svg></div>
      ${sub ? `<p>${sub}</p>` : ''}
    </div>`;

  const crumbs = items => `
    <div class="crumbs"><div class="wrap"><a href="#/">Trang chủ</a>
      ${items.map(([label, href]) => `<em>/</em>${href ? `<a href="${href}">${label}</a>` : label}`).join('')}
    </div></div>`;

  /* ---------- Trang chủ ---------- */
  function home() {
    const usp = [
      ['<path d="M5 4h4l2 5-2.500 1.500a12 12 0 005 5L15 13l5 2v4a1.500 1.500 0 01-1.500 1.500C10.500 20 4 13.500 3.500 5.500A1.500 1.500 0 015 4z"/>', 'Hotline / Zalo', SHOP.phoneText],
      ['<path d="M12 3l8 3v5c0 5-3.500 8.500-8 10-4.500-1.500-8-5-8-10V6l8-3z"/><path d="M8.500 12l2.500 2.500 4.500-5"/>', 'Bảo hành đến 24 tháng', 'Ví 24 tháng, thắt lưng da bò 12 tháng'],
      ['<circle cx="12" cy="9" r="6"/><path d="M8.500 14L7 22l5-3 5 3-1.500-8"/>', 'Cam kết da thật', 'Phát hiện giả da đền gấp 10 lần'],
      ['<path d="M3 8l9-5 9 5v9l-9 5-9-5V8z"/><path d="M3 8l9 5 9-5M12 13v9"/>', 'Đóng gói cẩn thận', 'Có hộp, giao hàng toàn quốc']
    ];
    const slides = [
      ['slide-dark', 'NL Leather', 'Ví da thật<br>cho quý ông', 'Da bò mềm, dẻo, càng dùng càng bóng đẹp. Đầy đủ hộp, sẵn sàng làm quà.', '#/danh-muc/vi-nam', 'Xem ví nam', 'c194'],
      ['slide-tet', 'Quà Tết ý nghĩa', 'Ví Phật Di Lặc<br>Tài Lộc', 'Da bò Nappa dập nổi sắc nét, gửi lời chúc an vui, sung túc đầu năm.', '#/danh-muc/tai-loc', 'Chọn quà Tết', 'f20'],
      ['slide-red', 'Nâng tầm phong cách', 'Thắt lưng<br>da bò thật', 'Khóa hợp kim bền đẹp, thiết kế cổ điển dễ phối cùng jeans, kaki, âu phục.', '#/danh-muc/that-lung', 'Xem thắt lưng', 'c147']
    ];
    const featured = PRODUCTS.filter(p => p.featured);

    app.innerHTML = `
      <section class="hero">
        <div class="hero-track">
          ${slides.map(([cls, small, h, p, href, btn, img]) => `
            <div class="slide ${cls}">
              <div class="slide-text"><small>${small}</small><h2>${h}</h2><p>${p}</p><a class="btn" href="${href}">${btn}</a></div>
              <div class="slide-img"><img src="${src(img)}" alt=""></div>
            </div>`).join('')}
        </div>
        <button class="hero-arrow prev" aria-label="Ảnh trước">‹</button>
        <button class="hero-arrow next" aria-label="Ảnh sau">›</button>
        <div class="dots">${slides.map((_, i) => `<button aria-label="Ảnh ${i + 1}"></button>`).join('')}</div>
      </section>

      <section class="usp"><ul class="wrap">
        ${usp.map(([icon, b, s]) => `<li><svg viewBox="0 0 24 24">${icon}</svg><div><b>${b}</b><span>${s}</span></div></li>`).join('')}
      </ul></section>

      <section class="section wrap">
        ${title('Sản phẩm nổi bật', 'Những mẫu ví và thắt lưng được chọn nhiều tại NL LEATHER')}
        <div class="grid">${featured.map(card).join('')}</div>
        <div class="center"><a class="btn btn-dark" href="#/bo-suu-tap">Xem tất cả sản phẩm</a></div>
      </section>

      <section class="section wrap">
        ${title('Danh mục', 'Chọn theo phong cách của bạn')}
        <div class="tiles">
          ${['vi-ngang', 'vi-dung', 'tai-loc', 'that-lung'].map(k => `
            <a class="tile" href="#/danh-muc/${k}"><img src="${src(CATEGORIES[k].img)}" alt="" loading="lazy"><span>${CATEGORIES[k].name}</span></a>`).join('')}
        </div>
      </section>

      <section class="promise">
        <img src="${src('c132')}" alt="Ví da NL LEATHER kèm thẻ bảo hành" loading="lazy">
        <div>
          <h2>Cam kết từ NL LEATHER</h2>
          <ul>
            <li>Sử dụng da thật, phát hiện giả da đền tiền gấp 10 lần</li>
            <li>Ví bảo hành 24 tháng, thắt lưng da bò 12 tháng với lỗi sản xuất</li>
            <li>Lót ví bằng da heo trên dòng Nappa, không dùng lót vải</li>
            <li>Đóng hộp đầy đủ, hỗ trợ nhanh khi hư hỏng do vận chuyển</li>
          </ul>
          <a class="btn" href="${SHOP.tiktok}" target="_blank" rel="noopener">Ghé TikTok Shop</a>
        </div>
      </section>`;

    startSlider();
  }

  let timer;
  function startSlider() {
    const hero = $('.hero');
    const track = $('.hero-track', hero);
    const dots = $$('.dots button', hero);
    let i = 0;
    const go = n => {
      i = (n + dots.length) % dots.length;
      track.style.transform = `translateX(-${i * 100}%)`;
      dots.forEach((d, k) => d.classList.toggle('on', k === i));
      $$('.slide', hero).forEach((s, k) => { s.inert = k !== i; });
      clearInterval(timer);
      timer = setInterval(() => go(i + 1), 6000);
    };
    $('.prev', hero).onclick = () => go(i - 1);
    $('.next', hero).onclick = () => go(i + 1);
    dots.forEach((d, k) => { d.onclick = () => go(k); });
    go(0);
  }

  /* ---------- Danh mục ---------- */
  function listing(key) {
    const cat = CATEGORIES[key];
    const base = cat ? PRODUCTS.filter(p => cat.cats.includes(p.cat)) : PRODUCTS;
    const name = cat ? cat.name : 'Tất cả sản phẩm';

    app.innerHTML = `
      ${crumbs([[name]])}
      <section class="section wrap">
        ${title(name, cat ? cat.sub : 'Ví và thắt lưng da NL LEATHER', 'h1')}
        <div class="filters">
          <label>Sắp xếp theo
            <select id="fSort">
              <option value="">Nổi bật</option>
              <option value="az">Tên A → Z</option>
              ${base.some(p => p.price) ? '<option value="up">Giá tăng dần</option><option value="down">Giá giảm dần</option>' : ''}
            </select>
          </label>
          <label>Loại sản phẩm
            <select id="fCat">
              <option value="">Tất cả</option>
              ${[...new Set(base.map(p => p.cat))].map(c => `<option value="${c}">${CATEGORIES[c].name}</option>`).join('')}
            </select>
          </label>
          <label>Màu sắc
            <select id="fColor">
              <option value="">Tất cả</option><option value="Đen">Đen</option><option value="Nâu">Nâu</option>
            </select>
          </label>
        </div>
        <div class="grid" id="list"></div>
      </section>`;

    const render = () => {
      const sort = $('#fSort').value, c = $('#fCat').value, color = $('#fColor').value;
      const list = base.filter(p => (!c || p.cat === c) && (!color || p.colors.some(x => x.name.startsWith(color))));
      if (sort === 'az') list.sort((a, b) => a.name.localeCompare(b.name, 'vi'));
      if (sort === 'up') list.sort((a, b) => (a.price || Infinity) - (b.price || Infinity));
      if (sort === 'down') list.sort((a, b) => (b.price || 0) - (a.price || 0));
      $('#list').innerHTML = list.map(card).join('') || '<p class="empty">Chưa có sản phẩm phù hợp.</p>';
    };
    $$('.filters select').forEach(s => { s.onchange = render; });
    render();
  }

  /* ---------- Chi tiết sản phẩm ---------- */
  function detail(p) {
    let color = 0, qty = 1;
    const catName = CATEGORIES[p.cat].name;
    const related = PRODUCTS.filter(x => x.id !== p.id)
      .sort((a, b) => (b.cat === p.cat) - (a.cat === p.cat))
      .slice(0, 4);
    const start = p.colors[0].img || p.images[0];

    app.innerHTML = `
      ${crumbs([[catName, `#/danh-muc/${p.cat}`], [p.name]])}
      <section class="wrap detail">
        <div>
          <div class="gallery-main"><img id="mainImg" src="${src(start)}" alt="${p.name}"></div>
          <div class="thumbs">
            ${p.images.map((im, i) => `<button data-img="${im}" class="${im === start ? 'on' : ''}" aria-label="Xem ảnh ${i + 1}"><img src="${src(im)}" alt="" loading="lazy"></button>`).join('')}
          </div>
        </div>
        <div class="info">
          <h1>${p.name}</h1>
          <div class="price">${priceHtml(p)}</div>
          <div class="option">
            <span>Màu sắc: <output id="colorName">${p.colors[0].name}</output></span>
            <div class="chips">
              ${p.colors.map((c, i) => `<button class="chip ${i ? '' : 'on'}" data-color="${i}"><i style="background:${c.hex}"></i>${c.name}</button>`).join('')}
            </div>
          </div>
          <div class="option">
            <span>Số lượng</span>
            <div class="qty"><button data-qty="-1" aria-label="Giảm">−</button><output id="qty">1</output><button data-qty="1" aria-label="Tăng">+</button></div>
          </div>
          <div class="buy">
            <button class="btn" id="addCart">Thêm vào giỏ</button>
            <button class="btn btn-red" id="buyNow">Mua ngay</button>
          </div>
          <div class="buy-links">
            <a class="btn" href="${SHOP.zalo}" target="_blank" rel="noopener">Tư vấn Zalo</a>
            <a class="btn btn-dark" href="${SHOP.tiktok}" target="_blank" rel="noopener">Mua trên TikTok</a>
          </div>
          <table class="specs"><tbody>${p.specs.map(([k, v]) => `<tr><th>${k}</th><td>${v}</td></tr>`).join('')}</tbody></table>
          <div class="text-block"><h2>Mô tả sản phẩm</h2>${p.desc.map(d => `<p>${d}</p>`).join('')}</div>
          ${p.warranty.length ? `<div class="text-block"><h2>Bảo hành</h2><ul>${p.warranty.map(w => `<li>${w}</li>`).join('')}</ul></div>` : ''}
        </div>
      </section>
      <section class="section wrap">
        ${title('Sản phẩm liên quan')}
        <div class="grid">${related.map(card).join('')}</div>
      </section>`;

    const show = name => {
      $('#mainImg').src = src(name);
      $$('.thumbs button').forEach(b => b.classList.toggle('on', b.dataset.img === name));
    };
    $$('.thumbs button').forEach(b => { b.onclick = () => show(b.dataset.img); });
    $$('[data-color]').forEach(b => {
      b.onclick = () => {
        color = +b.dataset.color;
        $$('[data-color]').forEach(x => x.classList.toggle('on', x === b));
        $('#colorName').textContent = p.colors[color].name;
        if (p.colors[color].img) show(p.colors[color].img);
        else toast(`Chưa có ảnh màu ${p.colors[color].name}, nhắn Zalo để shop gửi ảnh.`);
      };
    });
    $$('[data-qty]').forEach(b => {
      b.onclick = () => {
        qty = Math.max(1, Math.min(99, qty + +b.dataset.qty));
        $('#qty').textContent = qty;
      };
    });
    $('#addCart').onclick = () => { addToCart(p, color, qty); toast('Đã thêm vào giỏ hàng'); };
    $('#buyNow').onclick = () => { addToCart(p, color, qty); openPanel('cart'); };
  }

  /* ---------- Trang thông tin ---------- */
  const PAGES = {
    'gioi-thieu': ['Giới thiệu', `
      <p><b>NL LEATHER</b> chuyên ví nam và thắt lưng da thật: chất lượng từng đường may, tinh tế trong từng chi tiết.</p>
      <p>Thị trường có nhiều sản phẩm giả da, simili giá rẻ nhưng nhanh hỏng. NL LEATHER chỉ bán da thật, phát hiện gian dối xin đền tiền gấp 10 lần.</p>
      <h2>Liên hệ</h2>
      <p>Hotline / Zalo: <a href="tel:0348869543"><b>0348 869 543</b></a></p>`],
    'chinh-sach': ['Chính sách bảo hành, đổi trả', `
      <h2>Ví da</h2>
      <ul><li>Bảo hành 24 tháng về da do lỗi sản xuất: bong tróc, nổ tự nhiên, tuột đường chỉ, hỏng khóa.</li>
      <li>Ví đứng da bò: đổi trả miễn phí trong 7 ngày nếu lỗi do nhà sản xuất.</li></ul>
      <h2>Thắt lưng da bò nguyên tấm</h2>
      <ul><li>Bảo hành 12 tháng về lỗi sản xuất: khóa bong tróc, nứt nẻ da.</li></ul>
      <h2>Không áp dụng bảo hành</h2>
      <p>Sản phẩm bị rách, trầy xước, hao mòn, cháy hoặc hư hỏng do người sử dụng và môi trường.</p>
      <h2>Hàng hư hỏng khi vận chuyển hoặc giao nhầm</h2>
      <p>Vui lòng chụp ảnh sản phẩm và gửi qua Zalo 0348 869 543 để được xử lý nhanh nhất.</p>
      <p>Thời hạn bảo hành tính từ ngày mua hàng. Mẫu chưa ghi thời hạn bảo hành, vui lòng hỏi shop trước khi đặt.</p>`],
    'bao-quan': ['Hướng dẫn bảo quản đồ da', `
      <ul><li>Không để ví quá đầy, nhất là khi để ở túi sau và ngồi lên.</li>
      <li>Tránh nơi ẩm ướt. Nếu da bị ướt, để khô tự nhiên ở nơi thoáng gió.</li>
      <li>Thỉnh thoảng dùng chất dưỡng hoặc xi đánh bóng, chọn đúng màu da.</li>
      <li>Màu thực tế có thể khác nhẹ so với ảnh do ánh sáng màn hình; vân và vết tự nhiên là đặc trưng của da thật.</li></ul>`]
  };

  function page(key) {
    const [name, html] = PAGES[key];
    app.innerHTML = `${crumbs([[name]])}<section class="wrap page">${title(name, '', 'h1')}${html}</section>`;
  }

  /* ---------- Giỏ hàng ---------- */
  const KEY = 'nl-cart';
  let cart = [];
  try {
    const saved = JSON.parse(localStorage.getItem(KEY));
    if (Array.isArray(saved)) cart = saved.filter(i => byId(i.id) && byId(i.id).colors[i.color]);
  } catch (e) { /* giỏ hàng cũ không đọc được thì bỏ qua */ }

  function save() {
    try { localStorage.setItem(KEY, JSON.stringify(cart)); } catch (e) { /* trình duyệt chặn lưu */ }
    renderCart();
  }

  function addToCart(p, color, qty) {
    const found = cart.find(i => i.id === p.id && i.color === color);
    if (found) found.qty += qty;
    else cart.push({ id: p.id, color, qty });
    save();
  }

  function orderText() {
    const lines = cart.map((i, n) => {
      const p = byId(i.id);
      return `${n + 1}. ${p.name} - màu ${p.colors[i.color].name} x ${i.qty}${p.price ? ` (${money(p.price * i.qty)})` : ''}`;
    });
    const note = ($('#orderNote') || {}).value;
    return `Chào NL LEATHER, mình muốn đặt:\n${lines.join('\n')}${note ? `\nGhi chú: ${note}` : ''}`;
  }

  function renderCart() {
    $('#cartCount').textContent = cart.reduce((s, i) => s + i.qty, 0);
    const body = $('#cartBody');
    if (!cart.length) {
      body.innerHTML = '<p class="empty">Giỏ hàng đang trống.</p>';
      return;
    }
    const allPriced = cart.every(i => byId(i.id).price);
    const total = cart.reduce((s, i) => s + (byId(i.id).price || 0) * i.qty, 0);
    body.innerHTML = `
      ${cart.map((i, n) => {
        const p = byId(i.id), c = p.colors[i.color];
        return `<div class="cart-item">
          <img src="${src(c.img || p.images[0])}" alt="">
          <div><b>${p.name}</b><small>Màu ${c.name} · SL ${i.qty}</small><small>${priceHtml(p)}</small></div>
          <button class="remove" data-remove="${n}" aria-label="Xóa">×</button>
        </div>`;
      }).join('')}
      <div class="cart-foot">
        <p>${allPriced ? `<b>Tạm tính: ${money(total)}</b>` : 'Shop sẽ báo giá và phí giao hàng qua Zalo.'}</p>
        <input id="orderNote" placeholder="Ghi chú: địa chỉ, size, giờ nhận...">
        <button class="btn btn-red btn-block" id="sendOrder">Sao chép đơn &amp; mở Zalo</button>
        <p style="margin-top:10px">Khi Zalo mở ra, dán (Ctrl+V hoặc nhấn giữ) nội dung đơn vào khung chat rồi gửi.</p>
        <textarea id="orderPreview" readonly hidden></textarea>
      </div>`;

    $$('[data-remove]', body).forEach(b => {
      b.onclick = () => { cart.splice(+b.dataset.remove, 1); save(); };
    });
    $('#sendOrder').onclick = () => {
      const text = orderText();
      const fallback = () => {
        const box = $('#orderPreview');
        box.hidden = false; box.value = text; box.select();
        toast('Hãy sao chép nội dung đơn bên dưới rồi dán vào Zalo');
      };
      if (navigator.clipboard) navigator.clipboard.writeText(text).then(() => toast('Đã sao chép đơn hàng'), fallback);
      else fallback();
      window.open(SHOP.zalo, '_blank', 'noopener');
    };
  }

  /* ---------- Ngăn kéo, tìm kiếm, thông báo ---------- */
  function openPanel(id) {
    closePanels();
    document.getElementById(id).classList.add('open');
    $('#overlay').classList.add('show');
    document.body.classList.add('locked');
    if (id === 'search') setTimeout(() => $('#searchInput').focus(), 80);
  }
  function closePanels() {
    $$('.drawer, .search-panel').forEach(el => el.classList.remove('open'));
    $('#overlay').classList.remove('show');
    document.body.classList.remove('locked');
  }
  let toastTimer;
  function toast(msg) {
    const t = $('#toast');
    t.textContent = msg;
    t.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => t.classList.remove('show'), 2600);
  }

  $('#searchInput').addEventListener('input', e => {
    const q = plain(e.target.value.trim());
    const hits = q ? PRODUCTS.filter(p => plain(`${p.name} ${CATEGORIES[p.cat].name}`).includes(q)) : [];
    $('#searchResults').innerHTML = hits.map(p => `
      <a href="#/sp/${p.id}"><img src="${src(p.colors[0].img || p.images[0])}" alt=""><span>${p.name}</span></a>`).join('')
      || (q ? `<p class="empty">Không tìm thấy “${esc(e.target.value)}”.</p>` : '');
  });

  document.addEventListener('click', e => {
    const open = e.target.closest('[data-open]');
    if (open) return openPanel(open.dataset.open);
    if (e.target.closest('[data-close]') || e.target.id === 'overlay') return closePanels();
    if (e.target.closest('.drawer a, .search-panel a')) return closePanels();

    const sw = e.target.closest('[data-swatch]');
    if (sw) {
      const el = sw.closest('.card');
      const c = byId(el.dataset.id).colors[+sw.dataset.swatch];
      $$('.swatch', el).forEach(x => x.classList.toggle('on', x === sw));
      if (c.img) {
        $('.main', el).src = src(c.img);
        $('.alt', el).src = src(c.hover || c.img);
      }
    }
  });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') closePanels(); });

  /* ---------- Điều hướng ---------- */
  function route() {
    clearInterval(timer);
    closePanels();
    const [section, key] = location.hash.replace(/^#\/?/, '').split('/');
    if (section === 'danh-muc' && CATEGORIES[key]) listing(key);
    else if (section === 'bo-suu-tap') listing();
    else if (section === 'sp' && byId(key)) detail(byId(key));
    else if (PAGES[section]) page(section);
    else home();
    window.scrollTo({ top: 0, behavior: 'instant' });
  }

  $('#year').textContent = new Date().getFullYear();
  if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
  window.addEventListener('hashchange', route);
  renderCart();
  route();
})();
