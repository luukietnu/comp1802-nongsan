/* VUON SOM - Website Nông Sản Sạch Địa Phương */
'use strict';

const $ = s => document.querySelector(s);
const $$ = s => document.querySelectorAll(s);
const esc = value => String(value ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const key = n => 'comp1802:' + CONFIG.slug + ':' + n;

function read(n, fallback) {
  try {
    return JSON.parse(localStorage.getItem(key(n))) ?? fallback;
  } catch {
    return fallback;
  }
}

function save(n, v) {
  try {
    localStorage.setItem(key(n), JSON.stringify(v));
    return true;
  } catch {
    say('Không thể lưu dữ liệu: bộ nhớ đầy hoặc bị chặn.');
    return false;
  }
}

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

// Cập nhật bộ sản phẩm & gợi ý mua hàng phiên bản mới nhất
(() => {
  const v = localStorage.getItem(key('data-version'));
  if (v !== 'vi-v4') {
    localStorage.setItem(key('items'), JSON.stringify(CONFIG.items));
    localStorage.setItem(key('data-version'), 'vi-v4');
  }
})();

let items = read('items', CONFIG.items);
let cart = read('cart', []);
const suggestions = CONFIG.buyingSuggestions || [];

// Cập nhật số lượng giỏ hàng trên thanh header
function updateCartBadge() {
  const totalQty = cart.reduce((sum, item) => sum + (item.qty || 0), 0);
  $$('.cart-count-badge').forEach(el => {
    el.textContent = totalQty;
    el.style.display = totalQty > 0 ? 'inline-flex' : 'none';
  });
  $$('.cart-link-text').forEach(el => {
    el.innerHTML = `Giỏ đi chợ <span class="badge-count">${totalQty}</span> →`;
  });
}

// Tạo thẻ hiển thị danh sách sản phẩm nông sản
function cards(list, target) {
  const el = $(target);
  if (!el) return;
  if (!list.length) {
    el.innerHTML = '<p class="empty">Chưa có nông sản phù hợp với tìm kiếm của bạn. Hãy thử từ khóa khác hoặc lọc theo danh mục.</p>';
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
        <div class="sugg-card-thumb">
          <img src="${esc(sugg.image)}" alt="${esc(sugg.title)}" loading="lazy">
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
    const matchSearch = !searchVal || 
      p.name.toLowerCase().includes(searchVal) || 
      (p.origin && p.origin.toLowerCase().includes(searchVal)) || 
      (p.category && p.category.toLowerCase().includes(searchVal)) ||
      (p.description && p.description.toLowerCase().includes(searchVal));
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
        ? items.filter(p => p.name.toLowerCase().includes(q) || (p.origin && p.origin.toLowerCase().includes(q)) || p.category.toLowerCase().includes(q))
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
          <span>🛒 <strong>GỢI Ý HÔM NAY MUA MÓN GÌ?</strong></span>
          <small class="sugg-hint">${q ? `Món phù hợp với "${esc(keyword)}"` : 'Top nông sản tươi hái sớm hôm nay'}</small>
        </div>
        <div class="sugg-items-list">
          ${recommendedItems.length ? recommendedItems.map(p => `
            <div class="sugg-item-row" data-search-item="${p.id}">
              <img src="${esc(p.image)}" alt="${esc(p.name)}" class="sugg-item-thumb">
              <div class="sugg-item-info">
                <strong>${esc(p.name)}</strong>
                <small>${esc(p.origin || '')} · <span class="sugg-price">${money(p.price)} / ${esc(p.unit)}</span></small>
              </div>
              <button type="button" class="btn-sugg-buy" data-add="${p.id}" title="Thêm vào giỏ">+ Mua ngay</button>
            </div>
          `).join('') : '<p class="sugg-empty">Không tìm thấy món nông sản phù hợp. Bạn hãy thử từ khóa khác nhé!</p>'}
        </div>

        <div class="sugg-header" style="margin-top: 14px;">
          <span>💡 <strong>GỢI Ý MUA THEO NHU CẦU BỮA ĂN:</strong></span>
        </div>
        <div class="sugg-tags-cloud">
          ${[
            { label: '🥗 Nấu canh thanh mát', query: 'Rau cải' },
            { label: '🍅 Trộn salad tươi giòn', query: 'Cà chua' },
            { label: '🍊 Trái cây vắt nước', query: 'Cam sành' },
            { label: '🌾 Ăn kiêng Eat Clean', query: 'Gạo lứt' },
            { label: '🍠 Điểm tâm ăn sáng', query: 'Khoai lang' },
            { label: '🍯 Bồi bổ sức khỏe', query: 'Mật ong' },
            { label: '🍲 Nấu lẩu & canh hầm', query: 'Nấm hương' },
            { label: '🍈 Tráng miệng ngọt mát', query: 'Bưởi da xanh' }
          ].map(tag => `
            <button type="button" class="sugg-tag-btn" data-search-tag="${esc(tag.query)}">${esc(tag.label)}</button>
          `).join('')}
        </div>
      `;
    };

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
          catalog();
        } else {
          location.href = 'products.html?q=' + encodeURIComponent(tagBtn.dataset.searchTag);
        }
        return;
      }

      // Bấm vào hàng sản phẩm để xem chi tiết
      const rowItem = e.target.closest('[data-search-item]');
      if (rowItem && !e.target.closest('[data-add]')) {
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

// Thêm vào giỏ hàng
function add(id, qty = 1) {
  const numId = Number(id);
  const prod = items.find(x => x.id === numId);
  if (!prod) return;
  let entry = cart.find(x => x.id === numId);
  if (entry) {
    entry.qty += qty;
  } else {
    cart.push({ id: numId, qty: qty });
  }
  save('cart', cart);
  updateCartBadge();
  basket();
  say(`Đã thêm "${prod.name}" (${qty}) vào giỏ đi chợ.`);
}

// Thêm trọn bộ combo vào giỏ hàng
function addCombo(productIdsStr) {
  const ids = productIdsStr.split(',').map(Number);
  let count = 0;
  ids.forEach(id => {
    const prod = items.find(p => p.id === id);
    if (prod) {
      let entry = cart.find(x => x.id === id);
      if (entry) entry.qty++;
      else cart.push({ id, qty: 1 });
      count++;
    }
  });
  save('cart', cart);
  updateCartBadge();
  basket();
  say(`Đã thêm trọn bộ ${count} món nông sản vào giỏ đi chợ.`);
}

// Giao diện giỏ hàng và Đặt hàng
function basket() {
  const b = $('#basket');
  if (!b || CONFIG.kind !== 'shop') return;

  const subtotal = cart.reduce((s, x) => s + (items.find(p => p.id === x.id)?.price || 0) * x.qty, 0);
  const shipping = subtotal >= 200000 || subtotal === 0 ? 0 : 25000;
  const grandTotal = subtotal + shipping;

  b.innerHTML = `
    <section class="panel basket-panel" id="cart-section">
      <div class="basket-head">
        <h2>🧺 Giỏ đi chợ của bạn</h2>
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
            <span>${shipping === 0 ? '<strong class="free-ship">Miễn phí (Đơn trên 200k)</strong>' : money(shipping)}</span>
          </div>
          <div class="sum-line grand-total">
            <span>Tổng thanh toán:</span>
            <strong class="total-amount">${money(grandTotal)}</strong>
          </div>
        </div>

        <div class="checkout-box">
          <h3>Thông tin giao hàng tận nhà</h3>
          <p class="notice">Nông sản sạch được đóng gói cẩn thận và giao tận nơi trong ngày.</p>
          <form data-form="checkout" class="checkout-form">
            <div class="form-grid">
              <label>Họ và tên người nhận *
                <input name="name" type="text" placeholder="Ví dụ: Nguyễn Văn An" required>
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
                  <option value="Chuyển khoản QR">Chuyển khoản qua mã QR Ngân hàng</option>
                </select>
              </label>
            </div>
            <label>Ghi chú cho nhà vườn (tùy chọn)
              <input name="note" type="text" placeholder="Ví dụ: Trái chín vừa, rau chọn lá non...">
            </label>
            <button type="submit" class="button btn-submit-order">Hoàn tất đặt đơn hàng nông sản</button>
          </form>
        </div>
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
  if (!detailEl || !bodyEl) return;

  // Tìm các combo gợi ý có chứa sản phẩm này
  const relatedCombos = suggestions.filter(s => (s.productIds || []).includes(p.id));

  bodyEl.innerHTML = `
    <div class="detail-container">
      <div class="detail-gallery">
        <img src="${esc(p.image)}" alt="${esc(p.name)}">
        <div class="detail-tags">
          <span class="tag-origin">📍 ${esc(p.origin || 'Nông trại Việt Nam')}</span>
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
            <strong>💡 Gợi ý mua kèm:</strong>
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
    if (input) input.value = Number(input.value) + 1;
  });

  detailEl.showModal();
}

// Bắt sự kiện click toàn trang
document.addEventListener('click', e => {
  const b = e.target.closest('button') || e.target.closest('a');
  if (!b) return;

  // Mở chi tiết nông sản
  if (b.dataset.open) {
    if (!$('#detail')) {
      location.href = 'products.html?item=' + b.dataset.open;
    } else {
      openItem(b.dataset.open);
    }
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
    const qty = Number($('#modal-qty')?.value) || 1;
    add(b.dataset.addModal, qty);
    $('#detail')?.close();
  }

  // Tăng giảm số lượng giỏ hàng
  if (b.dataset.qty) {
    const x = cart.find(x => x.id === Number(b.dataset.qty));
    if (x) {
      x.qty += Number(b.dataset.delta);
      cart = cart.filter(x => x.qty > 0);
      save('cart', cart);
      updateCartBadge();
      basket();
    }
  }

  // Xóa khỏi giỏ hàng
  if (b.dataset.remove) {
    cart = cart.filter(x => x.id !== Number(b.dataset.remove));
    save('cart', cart);
    updateCartBadge();
    basket();
    say('Đã xóa mặt hàng khỏi giỏ.');
  }

  // Xóa sản phẩm ở trang quản lý
  if (b.dataset.deleteProduct) {
    const id = Number(b.dataset.deleteProduct);
    if (confirm('Bạn có chắc chắn muốn xóa mặt hàng nông sản này không?')) {
      items = items.filter(x => x.id !== id);
      save('items', items);
      renderManageProducts();
      say('Đã xóa mặt hàng.');
    }
  }
});

// Đóng modal chi tiết
$('#close-detail')?.addEventListener('click', () => $('#detail')?.close());

// Tự động mở chi tiết nếu có query param ?item=ID
if ($('#detail')) {
  const itemId = Number(new URLSearchParams(location.search).get('item'));
  if (itemId) openItem(itemId);
}

// Xử lý Tài khoản & Phiên đăng nhập
async function digest(password, salt) {
  const bytes = new TextEncoder().encode(salt + password);
  return Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256', bytes)))
    .map(x => x.toString(16).padStart(2, '0')).join('');
}

function renderAccount() {
  const accEl = $('#account');
  const user = read('session', null);
  
  // Cập nhật góc header nếu có
  const headerAcc = $('.market-account a[href="login.html"]');
  if (headerAcc) {
    headerAcc.textContent = user ? `Chào, ${user.name.split(' ')[0]}` : 'Tài khoản';
  }

  if (!accEl) return;
  accEl.innerHTML = user ? `
    <div class="user-profile-badge">
      <p>Xin chào, <strong>${esc(user.name)}</strong> (${esc(user.email)})</p>
      <p class="muted">Thành viên thân thiết của Vườn Sớm</p>
      <div class="actions">
        <a href="change-password.html" class="button secondary">Đổi mật khẩu</a>
        <button type="button" id="logout" class="secondary">Đăng xuất</button>
      </div>
    </div>
  ` : '<p class="muted">Bạn chưa đăng nhập tài khoản.</p>';

  $('#logout')?.addEventListener('click', () => {
    save('session', null);
    renderAccount();
    say('Bạn đã đăng xuất.');
  });
}
renderAccount();

// Xử lý các Form Submit
document.addEventListener('submit', async e => {
  const f = e.target;
  if (!f.dataset.form) return;
  e.preventDefault();
  const data = Object.fromEntries(new FormData(f));
  const type = f.dataset.form;

  try {
    // Tài khoản
    if (['register', 'login', 'password'].includes(type)) {
      if (!crypto.subtle) throw Error('Hãy mở website qua Live Server hoặc localhost để sử dụng tính năng bảo mật tài khoản.');
      let users = read('users', []);
      const email = (data.email || '').trim().toLowerCase();

      if (type === 'register') {
        if (data.password !== data.confirm) throw Error('Mật khẩu xác nhận không khớp.');
        if (users.some(x => x.email === email)) throw Error('Email này đã được đăng ký. Vui lòng chọn đăng nhập.');
        const salt = crypto.randomUUID();
        users.push({ name: data.name.trim(), email, salt, hash: await digest(data.password, salt) });
        if (!save('users', users)) return;
        save('session', { email, name: data.name.trim() });
        renderAccount();
        say('Đăng ký tài khoản thành công! Đã tự động đăng nhập.');
        f.reset();
      }

      if (type === 'login') {
        const u = users.find(x => x.email === email);
        if (!u || u.hash !== await digest(data.password, u.salt)) throw Error('Email hoặc mật khẩu chưa chính xác.');
        if (!save('session', { email: u.email, name: u.name })) return;
        renderAccount();
        say(`Đăng nhập thành công! Chào mừng ${u.name} trở lại Vườn Sớm.`);
        f.reset();
      }

      if (type === 'password') {
        const session = read('session', null);
        if (!session) throw Error('Vui lòng đăng nhập trước khi đổi mật khẩu.');
        const u = users.find(x => x.email === session.email);
        if (!u || u.hash !== await digest(data.old, u.salt)) throw Error('Mật khẩu hiện tại không đúng.');
        if (data.password !== data.confirm) throw Error('Mật khẩu mới xác nhận không khớp.');
        u.salt = crypto.randomUUID();
        u.hash = await digest(data.password, u.salt);
        if (!save('users', users)) return;
        say('Đã đổi mật khẩu thành công.');
        f.reset();
      }
    }

    // Liên hệ & Góp ý
    else if (type === 'contact') {
      const contacts = read('contact', []);
      contacts.push({ ...data, date: new Date().toISOString() });
      if (!save('contact', contacts)) return;
      say('Cảm ơn bạn! Lời nhắn của bạn đã được ghi nhận. Nhà vườn sẽ liên hệ lại sớm nhất.');
      f.reset();
    }

    else if (type === 'feedback') {
      const feedbacks = read('feedback', []);
      feedbacks.unshift({ ...data, date: new Date().toISOString() });
      if (!save('feedback', feedbacks)) return;
      say('Cảm ơn bạn đã gửi đánh giá quý báu về chất lượng nông sản Vườn Sớm!');
      f.reset();
      renderFeedbacks();
    }

    // Quản lý: Thêm sản phẩm mới
    else if (type === 'manage') {
      const file = f.elements.image.files[0];
      if (!file) throw Error('Vui lòng chọn hình ảnh cho nông sản.');
      if (!['image/jpeg', 'image/png', 'image/webp'].includes(file.type) || file.size > 2097152) {
        throw Error('Vui lòng chọn ảnh JPG, PNG hoặc WebP dung lượng dưới 2 MB.');
      }

      const image = await new Promise((resolve, reject) => {
        const r = new FileReader();
        r.onload = () => resolve(r.result);
        r.onerror = reject;
        r.readAsDataURL(file);
      });

      const next = [
        ...items,
        {
          id: Date.now(),
          name: data.name.trim(),
          price: Number(data.price),
          unit: data.unit ? data.unit.trim() : 'Quy cách chuẩn',
          origin: data.origin ? data.origin.trim() : 'Đà Lạt, Lâm Đồng',
          cert: data.cert ? data.cert.trim() : 'VietGAP',
          category: data.category,
          description: data.description.trim(),
          specs: [data.unit, data.origin, data.cert].filter(Boolean),
          detail: data.detail ? data.detail.trim() : 'Nông sản địa phương canh tác tự nhiên, an toàn cho sức khỏe gia đình.',
          image
        }
      ];

      if (!save('items', next)) return;
      items = next;
      say('Đã thêm sản phẩm nông sản mới thành công! Mở trang Sản phẩm để kiểm tra.');
      f.reset();
      renderManageProducts();
    }

    // Đặt hàng (Checkout)
    else if (type === 'checkout') {
      if (!cart.length) throw Error('Giỏ hàng của bạn đang trống.');
      const subtotal = cart.reduce((s, x) => s + (items.find(p => p.id === x.id)?.price || 0) * x.qty, 0);
      const shipping = subtotal >= 200000 || subtotal === 0 ? 0 : 25000;
      const total = subtotal + shipping;
      const orderCode = 'VS' + Date.now().toString().slice(-6);

      const orderData = {
        code: orderCode,
        ...data,
        cart: [...cart],
        itemsDetail: cart.map(x => ({
          name: items.find(p => p.id === x.id)?.name || 'Nông sản',
          qty: x.qty,
          price: items.find(p => p.id === x.id)?.price || 0
        })),
        subtotal,
        shipping,
        total,
        date: new Date().toISOString()
      };

      const orders = read('orders', []);
      orders.unshift(orderData);
      if (!save('orders', orders)) return;

      cart = [];
      save('cart', []);
      updateCartBadge();
      basket();

      // Hiển thị thông báo đặt hàng thành công
      const cartSec = $('#cart-section');
      if (cartSec) {
        cartSec.innerHTML = `
          <div class="order-success-card">
            <div class="success-icon">✓</div>
            <h2>Đặt đơn hàng nông sản thành công!</h2>
            <p>Mã đơn hàng của bạn: <strong>#${orderCode}</strong></p>
            <div class="order-summary-box">
              <p><strong>Người nhận:</strong> ${esc(orderData.name)} - ${esc(orderData.phone)}</p>
              <p><strong>Địa chỉ nhận:</strong> ${esc(orderData.address)}</p>
              <p><strong>Khung giờ giao:</strong> ${esc(orderData.timeslot)}</p>
              <p><strong>Phương thức:</strong> ${esc(orderData.payment)}</p>
              <p><strong>Tổng thanh toán:</strong> <span class="total-amount">${money(total)}</span></p>
            </div>
            <p class="notice">Nhà vườn sẽ liên hệ xác nhận và giao hàng đúng hẹn. Cảm ơn bạn đã ủng hộ nông sản địa phương!</p>
            <a href="products.html" class="button">Tiếp tục đi chợ</a>
          </div>
        `;
      }
      say(`Đặt hàng thành công! Mã đơn: #${orderCode}`);
    }

  } catch (err) {
    say(err.message || 'Không thể xử lý yêu cầu. Vui lòng kiểm tra lại thông tin.');
  }
});

// Hiển thị danh sách đánh giá tại trang Feedback
function renderFeedbacks() {
  const container = $('#feedback-list');
  if (!container) return;

  const defaultFeedbacks = [
    {
      name: "Chị Minh Anh (Quận 1, TP.HCM)",
      rating: "5",
      message: "Rau cải thìa và cà chua bi giao tới rất tươi giòn, rau còn đọng sương như mới hái tại vườn. Nấu canh thịt bằm ngọt thanh tự nhiên, cả nhà mình ai cũng khen!",
      date: "2026-11-20T08:30:00Z"
    },
    {
      name: "Anh Hoàng Nam (Quận 7, TP.HCM)",
      rating: "5",
      message: "Cam sành Cái Bè mọng nước, vỏ mỏng rám ngọt đậm đà. Gạo lứt đỏ Điện Biên nấu dẻo bùi không bị khô ráp như nơi khác. Rất an tâm về nguồn gốc nông sản.",
      date: "2026-11-18T14:15:00Z"
    },
    {
      name: "Cô Thanh Trúc (Bình Thạnh, TP.HCM)",
      rating: "5",
      message: "Mật ong rừng Gia Lai chuẩn xịn, thơm nức mùi hoa rừng. Giao hàng 2 tiếng rất đúng giờ, đóng gói bằng túi giấy thân thiện môi trường.",
      date: "2026-11-15T09:40:00Z"
    }
  ];

  const stored = read('feedback', []);
  const allFeedbacks = [...stored, ...defaultFeedbacks];

  container.innerHTML = `
    <h2>Đánh giá từ khách hàng đã mua nông sản</h2>
    <div class="reviews-grid">
      ${allFeedbacks.map(f => `
        <div class="review-card">
          <div class="review-stars">${'★'.repeat(Number(f.rating) || 5)}${'☆'.repeat(5 - (Number(f.rating) || 5))}</div>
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

// Quản lý sản phẩm & đơn hàng tại trang Manage
function renderManageProducts() {
  const container = $('#manage-products-list');
  if (!container) return;
  container.innerHTML = `
    <h2>Danh sách nông sản đang bày bán (${items.length} mặt hàng)</h2>
    <div class="manage-table-wrapper">
      <table class="manage-table">
        <thead>
          <tr>
            <th>Hình ảnh</th>
            <th>Tên nông sản</th>
            <th>Danh mục</th>
            <th>Xuất xứ</th>
            <th>Giá bán</th>
            <th>Hành động</th>
          </tr>
        </thead>
        <tbody>
          ${items.map(p => `
            <tr>
              <td><img src="${esc(p.image)}" alt="${esc(p.name)}" class="manage-thumb"></td>
              <td><strong>${esc(p.name)}</strong><br><small>${esc(p.unit || '')}</small></td>
              <td>${esc(p.category)}</td>
              <td>${esc(p.origin || '')}</td>
              <td><strong>${money(p.price)}</strong></td>
              <td>
                <button type="button" class="secondary btn-del" data-delete-product="${p.id}">Xóa</button>
              </td>
            </tr>
          `).join('')}
        </tbody>
      </table>
    </div>
  `;

  // Render danh sách đơn hàng đã nhận
  const ordersContainer = $('#manage-orders-list');
  if (ordersContainer) {
    const orders = read('orders', []);
    ordersContainer.innerHTML = `
      <h2>Đơn hàng đã tiếp nhận (${orders.length} đơn)</h2>
      ${orders.length ? `
        <div class="manage-orders-grid">
          ${orders.map(o => `
            <div class="order-item-card">
              <div class="order-head">
                <strong>Đơn #${esc(o.code || 'VS')}</strong>
                <span class="muted">${new Date(o.date).toLocaleString('vi-VN')}</span>
              </div>
              <p><strong>Khách hàng:</strong> ${esc(o.name)} - ${esc(o.phone)}</p>
              <p><strong>Địa chỉ:</strong> ${esc(o.address)}</p>
              <p><strong>Giao hàng:</strong> ${esc(o.timeslot || 'Tiêu chuẩn')} · ${esc(o.payment || 'COD')}</p>
              <div class="order-items-mini">
                ${(o.itemsDetail || []).map(it => `
                  <div>${esc(it.name)} x ${it.qty} = ${money(it.price * it.qty)}</div>
                `).join('')}
              </div>
              <p class="order-foot-total"><strong>Tổng tiền: ${money(o.total || 0)}</strong></p>
            </div>
          `).join('')}
        </div>
      ` : '<p class="muted">Chưa có đơn hàng nào được đặt.</p>'}
    `;
  }
}
renderManageProducts();
