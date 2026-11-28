/* VUON SOM - Website Nông Sản Sạch Địa Phương */
'use strict';

const $ = s => document.querySelector(s);
const $$ = s => document.querySelectorAll(s);
const esc = value => String(value ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

// Keep previously shared basket links working after moving checkout to its own page.
function redirectLegacyBasket() {
  if (location.hash === '#basket' && /\/(products|account)\.html$/.test(location.pathname)) location.replace('cart.html');
}
redirectLegacyBasket();
window.addEventListener('hashchange', redirectLegacyBasket);
function say(s) {
  const st = $('#status');
  if (st) {
    st.textContent = s;
    st.style.display = 'block';
    setTimeout(() => { if (st.textContent === s) st.style.display = ''; }, 6000);
  }
  const d = $('#detail[open] #dialog-status');
  if (d) d.textContent = s;
}

const money = n => new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(n);

const items = CONFIG.items;
let cart = [];
try { Store.migrate(); cart = Store.cart(); } catch { say('Không thể chuyển đổi hoặc đọc bộ nhớ. Dữ liệu cũ được giữ lại; hãy cho phép lưu trữ và tải lại trang.'); }
const suggestions = CONFIG.buyingSuggestions || [];
const normalizeSearch = value => String(value || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/gi, 'd').toLowerCase().trim();
const matchesSearch = (p, q) => normalizeSearch([p.name, p.origin, p.category, p.description].join(' ')).includes(normalizeSearch(q));
const suggestionLink = q => 'suggest.html?' + new URLSearchParams({q});
document.addEventListener('error', e => { if (e.target.tagName === 'IMG' && !e.target.dataset.fallback) { e.target.dataset.fallback = 'true'; e.target.src = 'images/placeholder.svg'; } }, true);
// Cập nhật số lượng giỏ hàng trên thanh header
function updateCartBadge() {
  const totalQty = cart.reduce((sum, item) => sum + (item.qty || 0), 0);
  $$('.cart-count-badge').forEach(el => {
    el.textContent = totalQty;
    el.style.display = totalQty > 0 ? 'inline-flex' : 'none';
  });
  $$('.badge-count').forEach(el => { el.textContent = totalQty; });
}

// Tạo thẻ hiển thị danh sách sản phẩm nông sản
function cards(list, target) {
  const el = $(target);
  if (!el) return;
  if (!list.length) {
    el.innerHTML = `<div class="empty"><p>Chưa có nông sản phù hợp với tìm kiếm của bạn.</p><a class="button" href="${esc(suggestionLink($('#search')?.value || ''))}">Đề xuất nông sản này</a></div>`;
    return;
  }
  el.innerHTML = list.map((p, i) => `
    <article class="item" data-id="${p.id}">
      <div class="item-thumb">
        <img src="${esc(p.image)}" alt="${esc(p.name)}" loading="lazy">
        ${p.origin ? `<span class="badge-origin">${esc(p.origin.split(',')[0])}</span>` : ''}
        ${p.badge ? `<span class="badge-cert">${esc(p.badge)}</span>` : (p.cert ? `<span class="badge-cert">${esc(p.cert)}</span>` : '')}
      </div>
      <div class="item-body">
        <small class="item-meta">${esc(p.category)} · <strong>${esc(p.unit || 'Quy cách chuẩn')}</strong></small>
        <h3 class="item-title" title="${esc(p.name)}">${esc(p.name)}</h3>
        <p class="item-desc">${esc((p.description || '').slice(0, 95))}${(p.description || '').length > 95 ? '…' : ''}</p>
        <div class="item-foot">
          <span class="price">${money(p.price)}</span>
          <div class="item-actions">
            <button type="button" class="btn-detail secondary" data-open="${p.id}" title="Xem chi tiết nguồn gốc và công dụng">Chi tiết</button>
            <button type="button" class="btn-add" data-add="${p.id}" title="Thêm vào giỏ đi chợ">+ Mua</button>
          </div>
        </div>
      </div>
    </article>
  `).join('');
}

// Tạo thẻ hiển thị các "GỢI Ý NÊN MUA MÓN GÌ" (Shopping Combos / Recommendations)
function renderBuyingSuggestions(list, target) {
  const el = $(target);
  if (!el) return;
  el.innerHTML = list.map(sugg => {
    const prods = (sugg.productIds || []).map(pid => items.find(p => p.id === pid)).filter(Boolean);
    const comboTotal = prods.reduce((sum, p) => sum + p.price, 0);

    return `
      <article class="sugg-card">
        <div class="sugg-card-thumb combo-images">
          ${prods.map(p => `<img src="${esc(p.image)}" alt="${esc(p.name)}" loading="lazy">`).join('')}
          <span class="sugg-badge">${esc(sugg.tag)}</span>
        </div>
        <div class="sugg-card-body">
          <h3 class="sugg-card-title">${esc(sugg.title)}</h3>
          <p class="sugg-card-reason">${esc(sugg.reason)}</p>

          <div class="sugg-prods-list">
            <strong>Các món nông sản gợi ý trong gói:</strong>
            ${prods.map(p => `
              <div class="sugg-prod-item">
                <img src="${esc(p.image)}" alt="${esc(p.name)}">
                <div class="sugg-prod-info">
                  <span>${esc(p.name)}</span>
                  <small>${esc(p.unit)} · <strong>${money(p.price)}</strong></small>
                </div>
                <button type="button" class="btn-add-mini" data-add="${p.id}">+ Mua</button>
              </div>
            `).join('')}
          </div>

          <div class="sugg-card-foot">
            <div class="sugg-total-box">
              <small>Tổng mua cả bộ:</small>
              <strong>${money(comboTotal)}</strong>
            </div>
            <button type="button" class="button btn-buy-combo" data-buy-combo="${sugg.productIds.join(',')}">
              Mua trọn bộ này →
            </button>
          </div>
        </div>
      </article>
    `;
  }).join('');
}

// Hiển thị sản phẩm và gợi ý mua hàng ở trang chủ
cards(items.slice(0, 8), '#featured');
renderBuyingSuggestions(suggestions.slice(0, 4), '#buying-suggestions');

// Danh mục sản phẩm (Catalogue) & Lọc / Tìm kiếm
function catalog() {
  const searchVal = ($('#search')?.value || '').trim().toLowerCase();
  const catVal = $('#filter')?.value || '';
  const sortVal = $('#sort')?.value || 'default';

  let list = items.filter(p => {
    const matchSearch = matchesSearch(p, searchVal);
    const matchCat = !catVal || p.category === catVal;
    return matchSearch && matchCat;
  });

  if (sortVal === 'asc') list.sort((a, b) => a.price - b.price);
  if (sortVal === 'desc') list.sort((a, b) => b.price - a.price);

  cards(list, '#catalog');
  if ($('#result-count')) {
    $('#result-count').textContent = `Tìm thấy ${list.length} mặt hàng nông sản`;
  }
}

if ($('#catalog')) {
  const params = new URLSearchParams(location.search);
  const q = params.get('q');
  if (q && $('#search')) $('#search').value = q;
  const category = params.get('category');
  if (category && $('#filter')) $('#filter').value = category;
  catalog();
  ['#search', '#filter', '#sort'].forEach(s => $(s)?.addEventListener('input', catalog));
  renderBuyingSuggestions(suggestions, '#buying-suggestions-catalog');
}

// ==========================================
// TÍNH NĂNG: GỢI Ý HÔM NAY MUA MÓN GÌ KHI ẤN SEARCH
// ==========================================
function initSearchSuggestions() {
  const searchForms = $$('.header-search, .toolbar');

  searchForms.forEach(container => {
    const input = container.querySelector('input[type="search"]');
    if (!input) return;

    // Tạo hộp dropdown gợi ý mua hàng nếu chưa có
    let dropdown = container.querySelector('.search-suggestions-dropdown');
    if (!dropdown) {
      dropdown = document.createElement('div');
      dropdown.className = 'search-suggestions-dropdown';
      dropdown.style.display = 'none';
      container.style.position = 'relative';
      container.appendChild(dropdown);
    }

    const renderDropdownContent = (keyword = '') => {
      const q = keyword.trim().toLowerCase();

      // Các món nông sản gợi ý mua nhiều nhất hôm nay
      const recommendedItems = q
        ? items.filter(p => matchesSearch(p, q))
        : [
            items.find(p => p.id === 1), // Cải thìa Đà Lạt
            items.find(p => p.id === 2), // Cà chua bi Đơn Dương
            items.find(p => p.id === 3), // Cam sành Cái Bè
            items.find(p => p.id === 4), // Gạo lứt Điện Biên
            items.find(p => p.id === 6), // Khoai mật Langbiang
            items.find(p => p.id === 7), // Bưởi da xanh Bến Tre
            items.find(p => p.id === 5)  // Mật ong Gia Lai
          ].filter(Boolean);

      dropdown.innerHTML = `
        <div class="sugg-header">
          <span><strong>Gợi ý chọn mua hôm nay</strong></span>
          <small class="sugg-hint">${q ? `Kết quả cho "${esc(keyword)}"` : 'Mặt hàng phổ biến trong ngày'}</small>
        </div>
        <div class="sugg-items-list">
          ${recommendedItems.length ? recommendedItems.map(p => `
            <div class="sugg-item-row" data-search-item="${p.id}">
              <img src="${esc(p.image)}" alt="${esc(p.name)}" class="sugg-item-thumb">
              <div class="sugg-item-info">
                <a href="products.html?item=${p.id}" data-open="${p.id}"><strong>${esc(p.name)}</strong></a>
                <small>${esc(p.origin || '')} · <span class="sugg-price">${money(p.price)} / ${esc(p.unit)}</span></small>
              </div>
              <button type="button" class="btn-sugg-buy" data-add="${p.id}" title="Thêm vào giỏ">+ Mua ngay</button>
            </div>
          `).join('') : `<p class="sugg-empty">Không tìm thấy nông sản phù hợp.</p><a href="${esc(suggestionLink(keyword))}">Đề xuất nông sản này</a>`}
        </div>

        <div class="sugg-header" style="margin-top: 14px;">
          <span><strong>Chọn nhanh theo nhu cầu:</strong></span>
        </div>
        <div class="sugg-tags-cloud">
          ${[
            { label: 'Rau nấu canh', query: 'cải thìa' },
            { label: 'Rau trộn salad', query: 'cà chua' },
            { label: 'Cam vắt nước', query: 'cam sành' },
            { label: 'Gạo lứt ăn kiêng', query: 'gạo lứt' },
            { label: 'Khoai bắp ăn sáng', query: 'khoai' },
            { label: 'Mật ong rừng', query: 'mật ong' },
            { label: 'Nấm khô nấu canh', query: 'nấm hương' },
            { label: 'Bưởi tráng miệng', query: 'bưởi' }
          ].map(tag => `
            <button type="button" class="sugg-tag-btn" data-search-tag="${esc(tag.query)}">${esc(tag.label)}</button>
          `).join('')}
        </div>
      `;
    };

    container.addEventListener('keydown', e => { if (e.key === 'Escape') { dropdown.style.display = 'none'; input.focus(); } });
    container.addEventListener('focusout', () => setTimeout(() => { if (!container.contains(document.activeElement)) dropdown.style.display = 'none'; }, 0));
    // Khi người dùng bấm vào ô search
    input.addEventListener('focus', () => {
      renderDropdownContent(input.value);
      dropdown.style.display = 'block';
    });

    // Khi người dùng gõ tìm kiếm
    input.addEventListener('input', () => {
      renderDropdownContent(input.value);
      dropdown.style.display = 'block';
    });

    // Bắt sự kiện chọn từ khóa hoặc mua hàng trong dropdown
    dropdown.addEventListener('click', e => {
      // Bấm vào tag nhu cầu
      const tagBtn = e.target.closest('[data-search-tag]');
      if (tagBtn) {
        input.value = tagBtn.dataset.searchTag;
        dropdown.style.display = 'none';
        if (location.pathname.endsWith('products.html')) {
          if ($('#search')) $('#search').value = tagBtn.dataset.searchTag;
          catalog();
        } else {
          location.href = 'products.html?q=' + encodeURIComponent(tagBtn.dataset.searchTag);
        }
        return;
      }

      // Bấm vào hàng sản phẩm để xem chi tiết
      const rowItem = e.target.closest('[data-search-item]');
      if (rowItem && !e.target.closest('[data-add], [data-open]')) {
        openItem(rowItem.dataset.searchItem);
        dropdown.style.display = 'none';
      }
    });
  });

  // Đóng dropdown khi click ra ngoài
  document.addEventListener('click', e => {
    if (!e.target.closest('.header-search') && !e.target.closest('.toolbar')) {
      $$('.search-suggestions-dropdown').forEach(d => d.style.display = 'none');
    }
  });
}
initSearchSuggestions();

function changeCart(transform, message) {
  try { cart = Store.setCart(transform(Store.cart())); updateCartBadge(); basket(); if (message) say(message); return true; }
  catch { say('Không thể lưu giỏ hàng. Dữ liệu đã lưu vẫn được giữ lại.'); return false; }
}
function add(id, qty = 1) {
  id = Number(id);
  if (!items.some(p=>p.id===id) || !Number.isInteger(qty) || qty<1 || qty>50) { say('Số lượng phải là số nguyên từ 1 đến 50.'); return; }
  changeCart(current => [...current, {id,qty}], 'Đã lưu sản phẩm vào giỏ (tối đa 50 mỗi loại).');
}
function addCombo(ids) {
  changeCart(current => [...current, ...[...new Set(ids.split(',').map(Number))].map(id=>({id,qty:1}))], 'Đã lưu combo vào giỏ đi chợ.');
}
// Giao diện giỏ hàng và Đặt hàng
function basket() {
  const b = $('#basket');
  if (!b || CONFIG.kind !== 'shop') return;

  const {subtotal, shipping, total:grandTotal} = Store.totals(cart);
  const user = Store.user();

  b.innerHTML = `
    <section class="panel basket-panel" id="cart-section">
      <div class="basket-head">
        <h2>Giỏ hàng của bạn</h2>
        <span class="basket-count-tag">${cart.length} mặt hàng</span>
      </div>
      ${cart.length ? `
        <div class="basket-items-table">
          ${cart.map(x => {
            const p = items.find(item => item.id === x.id);
            if (!p) return '';
            const lineTotal = p.price * x.qty;
            return `
              <div class="basket-row">
                <img src="${esc(p.image)}" alt="${esc(p.name)}" class="basket-img">
                <div class="basket-info">
                  <strong>${esc(p.name)}</strong>
                  <small>${esc(p.unit || '')} · Đơn giá: ${money(p.price)}</small>
                </div>
                <div class="basket-qty-ctrl">
                  <button type="button" class="btn-qty" data-qty="${x.id}" data-delta="-1" aria-label="Giảm số lượng">−</button>
                  <span class="qty-num">${x.qty}</span>
                  <button type="button" class="btn-qty" data-qty="${x.id}" data-delta="1" aria-label="Tăng số lượng">+</button>
                </div>
                <div class="basket-price">
                  <strong>${money(lineTotal)}</strong>
                </div>
                <button type="button" class="basket-remove" data-remove="${x.id}" title="Bỏ mặt hàng này">✕</button>
              </div>
            `;
          }).join('')}
        </div>

        <div class="basket-summary">
          <div class="sum-line">
            <span>Tiền nông sản:</span>
            <strong>${money(subtotal)}</strong>
          </div>
          <div class="sum-line">
            <span>Phí giao hàng:</span>
            <span>${shipping === 0 ? '<strong class="free-ship">Miễn phí (Đơn từ 200.000 ₫)</strong>' : money(shipping)}</span>
          </div>
          <div class="sum-line grand-total">
            <span>Tổng thanh toán:</span>
            <strong class="total-amount">${money(grandTotal)}</strong>
          </div>
        </div>

        ${user ? `<div class="checkout-box">
          <h3>Thông tin giao hàng tận nhà</h3>
          <form data-form="checkout" class="checkout-form">
            <div class="form-grid">
              <label>Họ và tên người nhận *
                <input name="name" type="text" value="${esc(user?.name || '')}" maxlength="100" placeholder="Ví dụ: Nguyễn Văn An" required>
              </label>
              <label>Số điện thoại liên hệ *
                <input name="phone" type="tel" pattern="[0-9]{10,11}" placeholder="Ví dụ: 0912345678" required>
              </label>
            </div>
            <label>Địa chỉ nhận hàng chi tiết *
              <textarea name="address" rows="2" placeholder="Số nhà, tên đường, phường/xã, quận/huyện..." required></textarea>
            </label>
            <div class="form-grid">
              <label>Khung giờ nhận hàng
                <select name="timeslot">
                  <option value="Giao nhanh 2H">Giao nhanh trong 2 giờ</option>
                  <option value="Buổi sáng (08:00 - 11:30)">Buổi sáng (08:00 - 11:30)</option>
                  <option value="Buổi chiều (14:00 - 17:30)">Buổi chiều (14:00 - 17:30)</option>
                </select>
              </label>
              <label>Hình thức thanh toán
                <select name="payment">
                  <option value="COD">Thanh toán khi nhận hàng (COD)</option>
                  <option value="Chuyển khoản QR">Chuyển khoản QR</option>
                </select>
              </label>
            </div>
            <label>Ghi chú cho nhà vườn (tùy chọn)
              <input name="note" type="text" placeholder="Ví dụ: Trái chín vừa, rau chọn lá non...">
            </label>
            <button type="submit" class="button btn-submit-order">Đặt hàng</button>
          </form>
        </div>` : `<a class="button" href="login.html?returnTo=cart.html">Đăng nhập để đặt hàng</a>`}
      ` : `
        <div class="basket-empty">
          <p>Giỏ đi chợ của bạn đang trống.</p>
          <a href="products.html" class="button">Xem danh mục nông sản</a>
        </div>
      `}
    </section>
  `;
}

basket();
updateCartBadge();

// Mở hộp thoại Chi tiết Nông sản (Dialog Modal)
function openItem(id) {
  const p = items.find(x => x.id === Number(id));
  if (!p) return;
  const detailEl = $('#detail');
  const bodyEl = $('#detail-body');
  if (!detailEl || !bodyEl) { location.href = 'products.html?item=' + p.id; return; }

  // Tìm các combo gợi ý có chứa sản phẩm này
  const relatedCombos = suggestions.filter(s => (s.productIds || []).includes(p.id));

  bodyEl.innerHTML = `
    <div class="detail-container">
      <div class="detail-gallery">
        <img src="${esc(p.image)}" alt="${esc(p.name)}">
        <div class="detail-tags">
          <span class="tag-origin">${esc(p.origin || 'Nông sản Việt Nam')}</span>
          ${p.cert ? `<span class="tag-cert">✓ Chuẩn ${esc(p.cert)}</span>` : ''}
        </div>
      </div>
      <div class="detail-content">
        <span class="eyebrow">${esc(p.category)}</span>
        <h2>${esc(p.name)}</h2>
        <p class="detail-price">${money(p.price)} <small>/ ${esc(p.unit || 'Quy cách chuẩn')}</small></p>

        <p class="detail-desc">${esc(p.description)}</p>

        <div class="detail-highlights">
          <h4>Thông tin nguồn gốc & bảo quản:</h4>
          <ul>
            <li><strong>Nhà vườn / Vùng trồng:</strong> ${esc(p.origin || 'Hợp tác xã địa phương')}</li>
            <li><strong>Tiêu chuẩn canh tác:</strong> ${esc(p.cert || 'Tự nhiên, không hóa chất')}</li>
            <li><strong>Quy cách đóng gói:</strong> ${esc(p.unit || 'Theo khối lượng niêm yết')}</li>
            ${p.specs ? p.specs.map(s => `<li>${esc(s)}</li>`).join('') : ''}
          </ul>
        </div>

        ${p.detail ? `
          <div class="detail-extra">
            <h4>Gợi ý sử dụng & chế biến ngon miệng:</h4>
            <p>${esc(p.detail)}</p>
          </div>
        ` : ''}

        ${relatedCombos.length ? `
          <div class="detail-combo-hint">
            <strong>Gợi ý mua kèm:</strong>
            <p>${esc(relatedCombos[0].title)} - <em>${esc(relatedCombos[0].note)}</em></p>
          </div>
        ` : ''}

        <div class="detail-buy-row">
          <div class="qty-picker">
            <button type="button" id="modal-qty-minus" aria-label="Giảm">−</button>
            <input type="number" id="modal-qty" value="1" min="1" max="50">
            <button type="button" id="modal-qty-plus" aria-label="Tăng">+</button>
          </div>
          <button type="button" class="button btn-add-modal" data-add-modal="${p.id}">Thêm vào giỏ hàng</button>
        </div>
        <p id="dialog-status" role="status" class="message"></p>
      </div>
    </div>
  `;

  $('#modal-qty-minus')?.addEventListener('click', () => {
    const input = $('#modal-qty');
    if (input && Number(input.value) > 1) input.value = Number(input.value) - 1;
  });
  $('#modal-qty-plus')?.addEventListener('click', () => {
    const input = $('#modal-qty');
    if (input) input.value = Math.min(50, (Number(input.value) || 1) + 1);
  });

  detailEl.showModal();
}

// Bắt sự kiện click toàn trang
document.addEventListener('click', e => {
  const b = e.target.closest('button') || e.target.closest('a');
  if (!b) return;

  // Mở chi tiết nông sản
  if (b.dataset.open) {
    e.preventDefault();
    openItem(b.dataset.open);
  }

  // Thêm nhanh 1 sản phẩm vào giỏ
  if (b.dataset.add) {
    add(b.dataset.add, 1);
  }

  // Mua trọn bộ combo gợi ý
  if (b.dataset.buyCombo) {
    addCombo(b.dataset.buyCombo);
  }

  // Thêm từ modal chi tiết
  if (b.dataset.addModal) {
    const qty = Number($('#modal-qty')?.value);
    add(b.dataset.addModal, qty);
    $('#detail')?.close();
  }

  if (b.dataset.qty) changeCart(current => current.map(x=>x.id===Number(b.dataset.qty) ? {...x, qty:Math.min(50,x.qty+Number(b.dataset.delta))} : x));
  if (b.dataset.remove) changeCart(current => current.filter(x=>x.id!==Number(b.dataset.remove)), 'Đã xóa mặt hàng khỏi giỏ.');
});

// Đóng modal chi tiết
$('#close-detail')?.addEventListener('click', () => $('#detail')?.close());

// Tự động mở chi tiết nếu có query param ?item=ID
if ($('#detail')) {
  const itemId = Number(new URLSearchParams(location.search).get('item'));
  if (itemId) openItem(itemId);
}

// Hiển thị danh sách đánh giá tại trang Feedback
function renderFeedbacks() {
  const container = $('#feedback-list');
  if (!container) return;

  const defaultFeedbacks = [
    {
      name: "Chị Minh Anh (Quận 1, TP.HCM)",
      rating: "5",
      message: "Rau cải thìa và cà chua bi giao đến còn rất tươi, bọc giấy cẩn thận không bị dập lá. Nấu canh ngọt tự nhiên.",
      date: "2026-11-20T08:30:00Z"
    },
    {
      name: "Anh Hoàng Nam (Quận 7, TP.HCM)",
      rating: "5",
      message: "Cam sành vỏ mỏng, vắt được nhiều nước. Gạo lứt đỏ hạt đều, nấu dẻo và thơm, đóng túi hút chân không sạch sẽ.",
      date: "2026-11-18T14:15:00Z"
    },
    {
      name: "Cô Thanh Trúc (Bình Thạnh, TP.HCM)",
      rating: "5",
      message: "Mật ong rừng Gia Lai chất lượng tốt, sánh đặc. Giao hàng trong buổi sáng đúng hẹn, đóng thùng carton chắc chắn.",
      date: "2026-11-15T09:40:00Z"
    }
  ];

  const stored = Store.array('feedback').filter(f=>f && typeof f.message==='string');
  const allFeedbacks = [...stored, ...defaultFeedbacks];

  container.innerHTML = `
    <h2>Đánh giá & Góp ý</h2>
    <div class="reviews-grid">
      ${allFeedbacks.map(f => `
        <div class="review-card">
          <div class="review-stars">${'★'.repeat(Math.max(1, Math.min(5, Math.trunc(Number(f.rating)) || 5)))}${'☆'.repeat(5 - (Math.max(1, Math.min(5, Math.trunc(Number(f.rating)) || 5))))}</div>
          <p class="review-msg">"${esc(f.message)}"</p>
          <div class="review-meta">
            <strong>${esc(f.name)}</strong>
            <small class="muted">${new Date(f.date).toLocaleDateString('vi-VN')}</small>
          </div>
        </div>
      `).join('')}
    </div>
  `;
}
renderFeedbacks();

// Account UI and order history follow the current local account.
function renderAccount() {
  const u = Store.user();
  $$('[data-account-link]').forEach(a => { a.href = u ? 'account.html' : 'login.html'; a.textContent = u ? `Chào, ${u.name}` : 'Tài khoản'; });
  const path = location.pathname.split('/').pop();
  if (['account.html','change-password.html'].includes(path) && !u) {
    $('#main').hidden = true;
    location.replace('login.html?returnTo=' + encodeURIComponent(path === 'account.html' ? path : 'account.html'));
    return;
  }
  if (['login.html','register.html'].includes(path) && u) {
    $('#main').hidden = true;
    location.replace(Store.returnTo(new URLSearchParams(location.search).get('returnTo')));
    return;
  }
  if (path === 'change-password.html' && u?.demo) {
    $('#main').hidden = true;
    location.replace('account.html');
    return;
  }
  const el = $('#account');
  if (el) el.innerHTML = u ? `<div class="user-profile-badge"><p>Họ tên: <strong>${esc(u.name)}</strong></p><p>${u.demo ? 'Tài khoản' : 'Email'}: ${esc(u.email)}</p><div class="actions">${u.demo ? '' : '<a class="button secondary" href="change-password.html">Đổi mật khẩu</a>'}<button type="button" id="logout">Đăng xuất</button></div></div>` : '';
  $('#logout')?.addEventListener('click', () => {
    try { Store.logout(); cart = Store.cart(); updateCartBadge(); basket(); renderAccount(); renderOrderHistory(); }
    catch { say('Không thể đăng xuất vì bộ nhớ đang bị chặn.'); }
  });
  renderOrderHistory();
}
  function renderOrderSuccess(order) {
    const el = $('#cart-section');
    if (!el) return;
    el.innerHTML = `<div class="order-success-card">
      <div class="success-icon" aria-hidden="true">✓</div>
      <h2 id="order-success-title" tabindex="-1">Đặt đơn hàng nông sản thành công!</h2>
      <p class="order-code">Mã đơn hàng của bạn: <strong>#${esc(order.code)}</strong></p>
      <div class="order-summary-box">
        <p><strong>Người nhận:</strong> ${esc(order.name)} - ${esc(order.phone)}</p>
        <p><strong>Địa chỉ nhận:</strong> ${esc(order.address)}</p>
        <p><strong>Khung giờ giao:</strong> ${esc(order.timeslot)}</p>
        <p><strong>Phương thức:</strong> ${esc(order.payment)}</p>
        <p class="order-success-total"><strong>Tổng thanh toán:</strong> <span>${money(order.total)}</span></p>
      </div>
      <p class="order-thanks">Cảm ơn bạn đã ủng hộ nông sản địa phương!</p>
      <div class="order-success-actions">
        <a class="button" href="products.html">Tiếp tục đi chợ</a>
        <a class="button outline" href="account.html">Xem lịch sử đơn hàng</a>
      </div>
    </div>`;
    $('#order-success-title')?.focus({preventScroll:true});
    el.scrollIntoView({block:'start'});
  }

  function renderOrderHistory() {
  const el = $('#order-history');
  if (!el) return;
  const u = Store.user();
  const orders = u ? Store.array('orders').filter(o => o && o.userId === u.id) : [];
  el.innerHTML = '<h2>Lịch sử đơn hàng</h2>' + (orders.length ? orders.map(o=>`<article class="order-item-card"><div class="order-head"><strong>Đơn #${esc(o.code)}</strong><time>${esc(new Date(o.date).toLocaleString('vi-VN'))}</time></div><p>Trạng thái: Đã đặt hàng</p><p>${esc(o.name)} · ${esc(o.phone)}<br>${esc(o.address)}</p><ul>${(Array.isArray(o.itemsDetail) ? o.itemsDetail : []).filter(Boolean).map(x=>`<li>${esc(x.name)}: ${esc(x.qty)} × ${money(x.price)} = ${money(x.qty*x.price)}</li>`).join('')}</ul><p>Tiền sản phẩm: ${money(o.subtotal)} · Phí vận chuyển: ${money(o.shipping)}</p><p><strong>Tổng: ${money(o.total)}</strong></p><p>${esc(o.timeslot)} · ${esc(o.payment)}</p></article>`).join('') : '<p>Bạn chưa có đơn hàng nào.</p>');
}
renderAccount();

// Preserve the checkout destination when switching between login and registration.
if (/\/(login|register)\.html$/.test(location.pathname)) {
  const destination = new URLSearchParams(location.search).get('returnTo');
  if (destination && Store.returnTo(destination) === destination) {
    $$('#main a[href="login.html"], #main a[href="register.html"]').forEach(a => {
      a.href = a.getAttribute('href') + '?' + new URLSearchParams({returnTo:destination});
    });
  }
}

const validEmail = s => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(s) && s.length<=254;
const validPhone = s => /^(?:0\d{9,10}|\+84\d{9,10})$/.test(s);
const suggestionForm = $('[data-form="suggestion"]');
if (suggestionForm) {
  suggestionForm.elements.category.innerHTML = '<option value="">Chọn danh mục</option>' + [...CONFIG.categories,'Khác'].map(c=>`<option>${esc(c)}</option>`).join('');
  suggestionForm.elements.productName.value = (new URLSearchParams(location.search).get('q') || '').slice(0,120);
  const u = Store.user();
  if (u) { suggestionForm.elements.name.value = u.name; if (validEmail(u.email)) suggestionForm.elements.email.value = u.email; }
}
function textField(data, field, max, required = false) {
  const value = String(data[field] || '').trim();
  if ((required && !value) || value.length>max) throw Error('Vui lòng điền đầy đủ thông tin và đúng giới hạn độ dài.');
  return value;
}
function syncUI() {
  try { cart = Store.cart(); } catch { cart = []; say('Không thể khôi phục bộ nhớ; vui lòng cho phép lưu trữ và tải lại.'); }
  updateCartBadge(); basket(); renderAccount();
}
window.addEventListener('storage', e => { if (!e.key || e.key.startsWith(Store.prefix)) syncUI(); });
window.addEventListener('pageshow', syncUI);

document.addEventListener('submit', async e => {
  const f = e.target;
  const type = f.dataset.form;
  if (!type) return;
  e.preventDefault();
  if (f.dataset.busy === 'true') return;
  f.dataset.busy = 'true';
  const buttons = [...f.querySelectorAll('[type="submit"]')];
  buttons.forEach(b=>b.disabled=true);
  const data = Object.fromEntries(new FormData(f));
  const ownerBefore = Store.user()?.id;
  try {
    if (!f.checkValidity()) { f.reportValidity(); return; }
    if (type === 'login') {
      const identifier = textField(data, 'email', 254, true);
      if (!data.password || data.password.length > 256) throw Error('Vui lòng nhập mật khẩu (tối đa 256 ký tự).');
      Store.loginDemo(identifier);
      location.assign(Store.returnTo(new URLSearchParams(location.search).get('returnTo')));
    } else if (['register','password'].includes(type)) {
      if (!window.isSecureContext || !crypto.subtle) throw Error('Hãy mở website bằng HTTPS hoặc localhost để sử dụng tài khoản.');
      const users = Store.users();
      const email = String(data.email || '').trim().toLowerCase();
      let u;
      if (type==='register') {
        const name = textField(data,'name',100,true);
        if (!validEmail(email)) throw Error('Email không hợp lệ.');
        if (users.some(x=>x.email===email)) throw Error('Email đã đăng ký. Vui lòng đăng nhập.');
        if (data.password.length<8 || data.password.length>256) throw Error('Mật khẩu cần từ 8 đến 256 ký tự.');
        if (data.password!==data.confirm) throw Error('Mật khẩu xác nhận không khớp.');
        u = {id:Store.uuid(),name,email,createdAt:new Date().toISOString()};
        await Store.setPassword(u,data.password);
        if (Store.user()?.id!==ownerBefore) throw Error('Phiên đăng nhập đã thay đổi. Vui lòng thử lại.');
        // Re-read after hashing to preserve concurrent changes in other tabs.
        const latest = Store.users();
        if (latest.some(x=>x.email===email)) throw Error('Email đã đăng ký.');
        Store.write('users',[...latest,u]);
      } else {
        u = Store.user();
        if (!u || u.demo || u.hash!==await Store.digest(data.old,u.salt,u.passwordVersion)) throw Error('Mật khẩu hiện tại không chính xác.');
        if (Store.user()?.id!==ownerBefore) throw Error('Phiên đăng nhập đã thay đổi. Vui lòng thử lại.');
        if (data.password.length<8 || data.password.length>256) throw Error('Mật khẩu cần từ 8 đến 256 ký tự.');
        if (data.password!==data.confirm) throw Error('Mật khẩu xác nhận không khớp.');
        await Store.setPassword(u,data.password);
        const latest = Store.users();
        const index = latest.findIndex(x=>x.id===u.id);
        if (index<0 || Store.user()?.id!==ownerBefore) throw Error('Tài khoản hoặc phiên đã thay đổi.');
        latest[index]=u; Store.write('users',latest);
      }
      if (type==='password') { f.reset(); say('Đã lưu mật khẩu mới.'); }
      else {
        Store.login(u);
        location.assign(Store.returnTo(new URLSearchParams(location.search).get('returnTo')));
      }
    } else if (type==='suggestion') {
      const value = {id:Store.uuid(),userId:Store.user()?.id || null,status:'pending',createdAt:new Date().toISOString()};
      for (const [field,max,required] of [['productName',120,true],['category',80,true],['origin',160],['unit',40],['message',2000],['name',100,true],['email',254],['phone',20]]) value[field]=textField(data,field,max,required);
      if (![...CONFIG.categories,'Khác'].includes(value.category)) throw Error('Vui lòng chọn danh mục hợp lệ.');
      if ((!value.email && !value.phone) || (value.email && !validEmail(value.email)) || (value.phone && !validPhone(value.phone))) throw Error('Vui lòng cung cấp email hoặc số điện thoại hợp lệ.');
      for (const field of ['quantity','desiredPrice']) {
        value[field]=String(data[field]).trim()==='' ? null : Number(data[field]);
        if (value[field]!==null && (!Number.isFinite(value[field]) || value[field]<0 || value[field]>(field==='quantity'?1000000:1000000000))) throw Error('Số lượng hoặc mức giá không hợp lệ.');
      }
      Store.write('suggestions',[...Store.array('suggestions'),value]);
      f.reset(); say('Đã lưu đề xuất của bạn.');
    } else if (['contact','feedback'].includes(type)) {
      const name = textField(data,'name',100,true);
      const message = textField(data,'message',2000,true);
      if (message.length<10) throw Error('Nội dung cần ít nhất 10 ký tự.');
      const value = {name,message,date:new Date().toISOString()};
      if (type==='contact') {
        value.email=textField(data,'email',254,true); value.phone=textField(data,'phone',20);
        if (!validEmail(value.email) || (value.phone && !validPhone(value.phone))) throw Error('Email hoặc điện thoại không hợp lệ.');
      } else {
        value.rating=Number(data.rating);
        if (!Number.isInteger(value.rating) || value.rating<1 || value.rating>5) throw Error('Mức đánh giá không hợp lệ.');
      }
      Store.write(type,[value,...Store.array(type)]);
      f.reset(); renderFeedbacks(); say('Đã lưu thông tin của bạn.');
    } else if (type==='checkout') {
      const u=Store.user();
      if (!u) throw Error('Vui lòng đăng nhập tài khoản để tiếp tục đặt hàng.');
      // If the previous order was saved but cart clearing failed, recover and stop this submit.
      const pending=Store.array('orders').find(o=>o && o.userId===u.id && o.cartCleared===false);
        if (pending) { Store.cart(u); syncUI(); renderOrderSuccess(pending); say('Đặt hàng thành công! Mã đơn: #' + pending.code); return; }
      const value={};
      for (const [field,max,required] of [['name',100,true],['phone',20,true],['address',500,true],['timeslot',80,true],['payment',80,true],['note',1000]]) value[field]=textField(data,field,max,required);
      if (!validPhone(value.phone)) throw Error('Số điện thoại không hợp lệ.');
      if (!['Giao nhanh 2H','Buổi sáng (08:00 - 11:30)','Buổi chiều (14:00 - 17:30)'].includes(value.timeslot) || !['COD','Chuyển khoản QR'].includes(value.payment)) throw Error('Khung giờ hoặc phương thức thanh toán không hợp lệ.');
      const current=Store.cart(u);
      if (!current.length) throw Error('Giỏ hàng của bạn đang trống.');
      const orders=Store.array('orders');
      const id=Store.uuid(); let code;
      do { code='VS-'+Store.uuid().replace(/-/g,'').slice(0,12).toUpperCase(); } while (orders.some(o=>o && o.code===code));
      const order={...value,id,code,userId:u.id,userEmail:u.email,cart:current,itemsDetail:current.map(x=>{ const p=items.find(p=>p.id===x.id); return {id:p.id,name:p.name,qty:x.qty,price:p.price}; }),...Store.totals(current),status:'created',date:new Date().toISOString(),cartCleared:false};
      Store.write('orders',[order,...orders]);
      try { Store.cart(u); } catch { say('Đơn hàng đã lưu; chưa thể dọn giỏ. Hãy cho phép lưu trữ và tải lại để khôi phục, không cần đặt lại.'); return; }
      syncUI();
        renderOrderSuccess(order);
        say('Đặt hàng thành công! Mã đơn: #' + code);
    }
  } catch (err) {
    say(err.name==='QuotaExceededError' || err.name==='SecurityError' ? 'Không thể lưu dữ liệu: bộ nhớ đầy hoặc bị chặn. Thông tin đã nhập được giữ lại.' : err.message || 'Không thể xử lý yêu cầu.');
  } finally {
    f.dataset.busy='false'; buttons.forEach(b=>b.disabled=false);
  }
});
