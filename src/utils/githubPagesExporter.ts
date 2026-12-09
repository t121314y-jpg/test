import { Product } from '../types/shop';

/**
 * Generates a complete, self-contained single HTML file (index.html)
 * with Tailwind CSS via CDN, Vanilla JS (ES6+), and localStorage persistence
 * for direct upload to GitHub & GitHub Pages.
 */
export function buildStandaloneGitHubPagesHtml(seedProducts: Product[]): string {
  const safeJsonProducts = JSON.stringify(seedProducts).replace(/<\//g, '<\\/');

  return `<!doctype html>
<html lang="th">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>ARAYA Herbal Soap — สบู่สครับสมุนไพรธรรมชาติ ก้อนละ 49 บาท</title>
  <script src="https://cdn.tailwindcss.com"></script>
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@600;700&family=Prompt:wght@400;500;600;700&display=swap" rel="stylesheet" />
  <style>
    body { font-family: 'Prompt', system-ui, sans-serif; background-color: #FAF8F4; color: #1E2620; }
    .font-brand { font-family: 'Cormorant Garamond', 'Prompt', serif; }
    .tabular-nums { font-variant-numeric: tabular-nums; }
  </style>
</head>
<body class="min-h-screen flex flex-col">
  <!-- Header -->
  <header class="sticky top-0 z-40 border-b border-[#E3DFD7] bg-[#FAF8F4]/95 backdrop-blur-sm">
    <div class="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
      <button onclick="showStore()" class="font-brand text-2xl font-bold tracking-wide text-[#2D4A36] cursor-pointer">ARAYA</button>
      <nav class="hidden md:flex items-center gap-6 text-sm font-medium text-[#4A554C]">
        <a href="#catalog" onclick="showStore()" class="hover:text-[#2D4A36]">สินค้าทั้งหมด</a>
        <button onclick="openAdminGate()" class="hover:text-[#2D4A36] cursor-pointer">โหมดแอดมิน</button>
      </nav>
      <div class="flex items-center gap-2">
        <button onclick="openAdminGate()" class="md:hidden px-2 py-2 text-xs font-medium text-[#4A554C]">แอดมิน</button>
        <button id="memberNavBtn" onclick="openMemberModal()" class="rounded-lg border border-[#D4CFC4] bg-white px-3 py-2 text-xs font-medium text-[#4A554C] hover:bg-[#EFECE6] cursor-pointer">สมาชิก</button>
        <button onclick="toggleCart(true)" class="inline-flex items-center gap-2 rounded-lg bg-[#2D4A36] px-4 py-2 text-sm font-medium text-white hover:bg-[#233B2B] cursor-pointer">
          <span>ตะกร้า</span>
          <span id="cartBadge" class="rounded bg-white/20 px-1.5 py-0.5 text-xs font-semibold tabular-nums">0</span>
        </button>
      </div>
    </div>
  </header>

  <!-- Storefront View -->
  <main id="storeView" class="flex-1">
    <section class="border-b border-[#E3DFD7] bg-[#FAF8F4]">
      <div class="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <p class="text-xs font-medium text-[#556B5B]">ARAYA Natural Herbal Soap · สูตรสมุนไพรแท้ 100%</p>
        <h1 class="mt-2 text-3xl font-bold text-[#1E2620] sm:text-4xl">สบู่สครับสมุนไพรธรรมชาติ ก้อนละ 49 บาท</h1>
        <p class="mt-3 max-w-2xl text-sm text-[#4A554C]">
          สูตรมะเขือเทศ กาแฟ มะขาม และน้ำนมข้าว · ค่าจัดส่ง 40 บาท (ซื้อครบ 5 ก้อนขึ้นไป ส่งฟรีทั่วประเทศ)
        </p>
      </div>
    </section>

    <section id="catalog" class="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div class="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <h2 class="text-2xl font-bold">สินค้าทั้งหมด</h2>
        <input id="searchInput" type="search" oninput="renderCatalog()" placeholder="ค้นหาสูตรสบู่..." class="w-full sm:w-72 rounded-lg border border-[#D4CFC4] bg-white px-4 py-2 text-sm" />
      </div>
      <div id="categoryTabs" class="mt-5 flex flex-wrap gap-2"></div>
      <div id="productGrid" class="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4"></div>
    </section>
  </main>

  <!-- Admin View (Protected - araya42553@gmail.com ONLY, never persisted) -->
  <main id="adminView" class="hidden flex-1 mx-auto w-full max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
    <div class="flex flex-wrap items-center justify-between gap-4 border-b border-[#E3DFD7] pb-4">
      <div>
        <h2 class="text-2xl font-bold text-[#1E2620]">ระบบจัดการหลังบ้าน ARAYA</h2>
        <p id="adminEmailLabel" class="text-xs text-[#2D4A36] font-medium">ผู้ดูแลระบบ: araya42553@gmail.com</p>
      </div>
      <div class="flex flex-wrap gap-2">
        <button onclick="resetDefaultProducts()" class="rounded-lg border border-[#D4CFC4] bg-white px-4 py-2 text-xs font-medium hover:bg-[#EFECE6] cursor-pointer">รีเซ็ตเป็น 4 สูตรเริ่มต้น</button>
        <button onclick="logoutAdmin()" class="rounded-lg bg-[#2D4A36] px-4 py-2 text-xs font-semibold text-white cursor-pointer">ออกจากระบบแอดมิน</button>
      </div>
    </div>

    <div class="mt-6 flex gap-2">
      <button id="tabProductsBtn" onclick="switchAdminTab('products')" class="rounded-lg bg-[#2D4A36] px-4 py-2 text-xs font-semibold text-white cursor-pointer">จัดการสินค้า</button>
      <button id="tabOrdersBtn" onclick="switchAdminTab('orders')" class="rounded-lg bg-[#EFECE6] px-4 py-2 text-xs font-medium text-[#4A554C] cursor-pointer">จัดการคำสั่งซื้อ</button>
      <button id="tabMembersBtn" onclick="switchAdminTab('members')" class="rounded-lg bg-[#EFECE6] px-4 py-2 text-xs font-medium text-[#4A554C] cursor-pointer">รายชื่อสมาชิก</button>
    </div>

    <div id="adminProductsPanel" class="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12">
      <form onsubmit="saveAdminProduct(event)" class="lg:col-span-4 rounded-xl border border-[#E3DFD7] bg-white p-5 space-y-3 h-fit">
        <h3 id="formTitle" class="text-base font-bold">เพิ่มสินค้าใหม่</h3>
        <input type="hidden" id="prodId" />
        <input id="prodName" required placeholder="ชื่อสินค้า" class="w-full rounded-lg border border-[#D4CFC4] px-3 py-2 text-sm" />
        <input id="prodCategory" required placeholder="หมวดหมู่" class="w-full rounded-lg border border-[#D4CFC4] px-3 py-2 text-sm" />
        <div class="grid grid-cols-2 gap-2">
          <input id="prodPrice" type="number" required value="49" placeholder="ราคา (บาท)" class="w-full rounded-lg border border-[#D4CFC4] px-3 py-2 text-sm" />
          <input id="prodStock" type="number" required value="30" placeholder="คงเหลือ" class="w-full rounded-lg border border-[#D4CFC4] px-3 py-2 text-sm" />
        </div>
        <input id="prodImage" required placeholder="URL รูปภาพสินค้า" class="w-full rounded-lg border border-[#D4CFC4] px-3 py-2 text-sm" />
        <textarea id="prodDesc" required rows="3" placeholder="รายละเอียดสินค้า" class="w-full rounded-lg border border-[#D4CFC4] px-3 py-2 text-sm"></textarea>
        <div class="flex gap-2">
          <button type="submit" class="flex-1 rounded-lg bg-[#2D4A36] py-2.5 text-sm font-semibold text-white cursor-pointer">บันทึกสินค้า</button>
          <button type="button" onclick="clearProductForm()" class="rounded-lg border border-[#D4CFC4] px-3 py-2.5 text-xs cursor-pointer">ล้างค่า</button>
        </div>
      </form>
      <div id="adminProductList" class="lg:col-span-8 space-y-3"></div>
    </div>

    <div id="adminOrdersPanel" class="hidden mt-6 space-y-4"></div>
    <div id="adminMembersPanel" class="hidden mt-6 space-y-3"></div>
  </main>

  <!-- Product Detail Modal -->
  <div id="detailModal" class="hidden fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
    <div id="detailContent" class="w-full max-w-2xl rounded-2xl bg-white p-6 shadow-2xl"></div>
  </div>

  <!-- Cart Drawer -->
  <div id="cartDrawer" class="hidden fixed inset-0 z-50 flex justify-end bg-black/45">
    <div class="flex h-full w-full max-w-md flex-col bg-[#FAF8F4] shadow-2xl">
      <div class="flex items-center justify-between border-b border-[#E3DFD7] bg-white px-5 py-4">
        <h2 class="text-lg font-bold">ตะกร้าสินค้า</h2>
        <button onclick="toggleCart(false)" class="rounded px-2 py-1 text-sm text-[#4A554C] hover:bg-[#EFECE6] cursor-pointer">ปิด</button>
      </div>
      <div id="cartItemsContainer" class="flex-1 overflow-y-auto p-5 space-y-3"></div>
      <div id="cartFooter" class="border-t border-[#E3DFD7] bg-white p-5 space-y-2 text-sm"></div>
    </div>
  </div>

  <!-- Checkout Modal -->
  <div id="checkoutModal" class="hidden fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
    <div class="max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-2xl bg-white p-6 shadow-2xl">
      <div class="flex items-center justify-between border-b pb-3">
        <h2 class="text-lg font-bold">ชำระเงินและจัดส่ง</h2>
        <button onclick="closeCheckout()" class="text-sm text-[#6B766D] cursor-pointer">ปิด</button>
      </div>
      <form id="checkoutForm" onsubmit="submitOrder(event)" class="mt-4 space-y-4">
        <input id="custName" required placeholder="ชื่อ-นามสกุล" class="w-full rounded-lg border border-[#D4CFC4] px-3 py-2 text-sm" />
        <input id="custPhone" required placeholder="เบอร์โทรศัพท์" class="w-full rounded-lg border border-[#D4CFC4] px-3 py-2 text-sm" />
        <textarea id="custAddress" required rows="2" placeholder="ที่อยู่จัดส่ง" class="w-full rounded-lg border border-[#D4CFC4] px-3 py-2 text-sm"></textarea>
        <select id="paymentMethodSelect" onchange="renderPaymentFields()" class="w-full rounded-lg border border-[#D4CFC4] px-3 py-2 text-sm">
          <option value="bank_transfer">โอนเงินผ่านธนาคาร / PromptPay QR</option>
          <option value="cod">เก็บเงินปลายทาง (COD)</option>
          <option value="credit_card">บัตรเครดิต / บัตรเดบิต</option>
        </select>
        <div id="paymentDynamicBox" class="rounded-xl border border-[#DCE4DD] bg-[#F7FAF7] p-4 text-xs"></div>
        <button type="submit" class="w-full rounded-xl bg-[#2D4A36] py-3 text-sm font-semibold text-white cursor-pointer">ยืนยันคำสั่งซื้อ</button>
      </form>
      <div id="receiptBox" class="hidden mt-4 text-center space-y-3"></div>
    </div>
  </div>

  <!-- Member Modal -->
  <div id="memberModal" class="hidden fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
    <div id="memberModalContent" class="max-h-[90vh] w-full max-w-md overflow-y-auto rounded-2xl bg-white p-6 shadow-2xl"></div>
  </div>

  <!-- Admin Email & PIN Modal -->
  <div id="adminPinModal" class="hidden fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
    <form onsubmit="verifyAdminLogin(event)" class="w-full max-w-sm rounded-2xl bg-white p-6 shadow-2xl space-y-4">
      <h2 class="text-lg font-bold text-[#1E2620]">ลงชื่อเข้าใช้ระบบแอดมิน</h2>
      <p class="text-xs text-[#556B5B]">จำกัดสิทธิ์เฉพาะอีเมล <strong>araya42553@gmail.com, tassanaitongyong99@gmail.com</strong> (PIN ทดสอบ: <strong>110353</strong>)</p>
      <input id="adminEmailInput" type="email" required placeholder="อีเมลผู้ดูแลระบบ" class="w-full rounded-lg border border-[#D4CFC4] px-3 py-2.5 text-sm" />
      <input id="adminPinInput" type="password" required placeholder="รหัส PIN 6 หลัก หรือรหัสผ่านบัญชี" class="w-full rounded-lg border border-[#D4CFC4] px-3 py-2.5 text-center text-sm" />
      <p id="adminPinError" class="hidden text-xs text-[#B91C1C]"></p>
      <div class="flex gap-2">
        <button type="button" onclick="closeAdminGate()" class="flex-1 rounded-lg border border-[#D4CFC4] py-2 text-sm cursor-pointer">ยกเลิก</button>
        <button type="submit" class="flex-1 rounded-lg bg-[#2D4A36] py-2 text-sm font-semibold text-white cursor-pointer">เข้าสู่ระบบ</button>
      </div>
    </form>
  </div>

  <footer class="border-t border-[#E3DFD7] bg-white py-6 text-center text-xs text-[#6B766D]">
    © 2026 ARAYA Natural Herbal Soap · สบู่สครับสมุนไพรธรรมชาติ ก้อนละ 49 บาท
  </footer>

  <script>
    const DEFAULT_PRODUCTS = ${safeJsonProducts};
    const ADMIN_EMAILS = ['araya42553@gmail.com', 'tassanaitongyong99@gmail.com'];
    const ADMIN_PIN = '110353';
    function isAdminEmail(email) { return ADMIN_EMAILS.includes((email || '').trim().toLowerCase()); }
    const KEYS = {
      PRODUCTS: 'araya_soap_products_v1',
      CART: 'araya_soap_cart_v1',
      ORDERS: 'araya_soap_orders_v1',
      MEMBERS: 'araya_soap_members_v1',
      CURRENT_MEMBER: 'araya_soap_current_member_v1'
    };

    let products = JSON.parse(localStorage.getItem(KEYS.PRODUCTS) || 'null') || structuredClone(DEFAULT_PRODUCTS);
    let cart = JSON.parse(localStorage.getItem(KEYS.CART) || '[]');
    let orders = JSON.parse(localStorage.getItem(KEYS.ORDERS) || '[]');
    let members = JSON.parse(localStorage.getItem(KEYS.MEMBERS) || '[]');
    let currentMember = JSON.parse(localStorage.getItem(KEYS.CURRENT_MEMBER) || 'null');
    let selectedCategory = 'ทั้งหมด';
    let authenticatedAdminEmail = null;
    let uploadedSlip = '';
    let memberTab = 'register';

    function hashPassword(pwd) {
      let h1 = 0x811c9dc5, h2 = 0x9e3779b9;
      const salted = 'araya::' + pwd + '::herbal';
      for (let i = 0; i < salted.length; i++) {
        const c = salted.charCodeAt(i);
        h1 ^= c; h1 = Math.imul(h1, 0x01000193);
        h2 ^= c + i; h2 = Math.imul(h2, 0x85ebca6b);
      }
      return (h1 >>> 0).toString(16).padStart(8, '0') + '-' + (h2 >>> 0).toString(16).padStart(8, '0');
    }

    function saveState() {
      localStorage.setItem(KEYS.PRODUCTS, JSON.stringify(products));
      localStorage.setItem(KEYS.CART, JSON.stringify(cart));
      localStorage.setItem(KEYS.ORDERS, JSON.stringify(orders));
      localStorage.setItem(KEYS.MEMBERS, JSON.stringify(members));
      if (currentMember) localStorage.setItem(KEYS.CURRENT_MEMBER, JSON.stringify(currentMember));
      else localStorage.removeItem(KEYS.CURRENT_MEMBER);
    }

    function updateMemberNav() {
      const btn = document.getElementById('memberNavBtn');
      if (currentMember) {
        btn.textContent = (currentMember.fullName || 'สมาชิก').split(' ')[0];
      } else {
        btn.textContent = 'สมาชิก';
      }
    }

    function openMemberModal() {
      renderMemberModal();
      document.getElementById('memberModal').classList.remove('hidden');
    }
    function closeMemberModal() {
      document.getElementById('memberModal').classList.add('hidden');
    }

    function renderMemberModal() {
      const el = document.getElementById('memberModalContent');
      if (currentMember) {
        const isAdm = isAdminEmail(currentMember.email);
        el.innerHTML = \`
          <div class="flex items-center justify-between border-b pb-3">
            <h2 class="text-lg font-bold">บัญชีสมาชิก ARAYA</h2>
            <button onclick="closeMemberModal()" class="text-sm text-[#6B766D] cursor-pointer">ปิด</button>
          </div>
          <div class="mt-4 space-y-3 text-sm">
            <div class="rounded-xl border border-[#DCE4DD] bg-[#F7FAF7] p-4">
              <div class="font-bold">\${currentMember.fullName}</div>
              <div class="text-xs text-[#556B5B]">\${currentMember.email} · \${currentMember.phone}</div>
              <div class="mt-1 text-xs font-semibold text-[#2D4A36]">\${isAdm ? 'ผู้ดูแลระบบ (' + currentMember.email + ')' : 'สมาชิกทั่วไป'}</div>
            </div>
            \${isAdm ? '<button onclick="closeMemberModal();openAdminGate()" class="w-full rounded-xl bg-[#2D4A36] py-2.5 text-xs font-semibold text-white cursor-pointer">เข้าสู่โหมดแอดมิน</button>' : ''}
            <button onclick="logoutMember()" class="w-full rounded-xl border border-[#D4CFC4] py-2.5 text-xs font-medium text-[#B91C1C] cursor-pointer">ออกจากระบบ</button>
          </div>
        \`;
        return;
      }

      el.innerHTML = \`
        <div class="flex items-center justify-between border-b pb-3">
          <h2 class="text-lg font-bold">สมาชิก ARAYA</h2>
          <button onclick="closeMemberModal()" class="text-sm text-[#6B766D] cursor-pointer">ปิด</button>
        </div>
        <div class="mt-3 grid grid-cols-2 gap-2 rounded-lg bg-[#EFECE6] p-1 text-xs font-semibold">
          <button onclick="memberTab='register';renderMemberModal()" class="rounded py-2 cursor-pointer \${memberTab==='register'?'bg-white text-[#2D4A36]':'text-[#4A554C]'}">สมัครสมาชิก</button>
          <button onclick="memberTab='login';renderMemberModal()" class="rounded py-2 cursor-pointer \${memberTab==='login'?'bg-white text-[#2D4A36]':'text-[#4A554C]'}">เข้าสู่ระบบ</button>
        </div>
        \${memberTab === 'register' ? \`
          <form onsubmit="submitRegister(event)" class="mt-4 space-y-3 text-sm">
            <input id="regName" required placeholder="ชื่อ-นามสกุล *" class="w-full rounded-lg border border-[#D4CFC4] px-3 py-2" />
            <input id="regEmail" type="email" required placeholder="อีเมล *" class="w-full rounded-lg border border-[#D4CFC4] px-3 py-2" />
            <input id="regPhone" required placeholder="เบอร์โทรศัพท์ *" class="w-full rounded-lg border border-[#D4CFC4] px-3 py-2" />
            <textarea id="regAddress" rows="2" placeholder="ที่อยู่จัดส่ง (ไม่บังคับ)" class="w-full rounded-lg border border-[#D4CFC4] px-3 py-2"></textarea>
            <input id="regPass" type="password" required minlength="6" placeholder="รหัสผ่าน (อย่างน้อย 6 ตัว) *" class="w-full rounded-lg border border-[#D4CFC4] px-3 py-2" />
            <p id="memberError" class="hidden text-xs text-[#B91C1C]"></p>
            <button type="submit" class="w-full rounded-xl bg-[#2D4A36] py-2.5 text-sm font-semibold text-white cursor-pointer">สมัครสมาชิก</button>
          </form>
        \` : \`
          <form onsubmit="submitLogin(event)" class="mt-4 space-y-3 text-sm">
            <input id="loginEmail" type="email" required placeholder="อีเมล *" class="w-full rounded-lg border border-[#D4CFC4] px-3 py-2" />
            <input id="loginPass" type="password" required placeholder="รหัสผ่าน *" class="w-full rounded-lg border border-[#D4CFC4] px-3 py-2" />
            <p id="memberError" class="hidden text-xs text-[#B91C1C]"></p>
            <button type="submit" class="w-full rounded-xl bg-[#2D4A36] py-2.5 text-sm font-semibold text-white cursor-pointer">เข้าสู่ระบบ</button>
          </form>
        \`}
      \`;
    }

    function submitRegister(e) {
      e.preventDefault();
      const email = document.getElementById('regEmail').value.trim().toLowerCase();
      const errEl = document.getElementById('memberError');
      if (members.some(m => m.email.toLowerCase() === email)) {
        errEl.textContent = 'อีเมลนี้สมัครสมาชิกแล้ว กรุณาเข้าสู่ระบบ';
        errEl.classList.remove('hidden');
        return;
      }
      const account = {
        id: 'MEM-' + Date.now().toString(36),
        email,
        passwordHash: hashPassword(document.getElementById('regPass').value),
        fullName: document.getElementById('regName').value.trim(),
        phone: document.getElementById('regPhone').value.trim(),
        address: document.getElementById('regAddress').value.trim(),
        role: isAdminEmail(email) ? 'admin' : 'member',
        createdAt: new Date().toISOString()
      };
      members.unshift(account);
      currentMember = { id: account.id, email: account.email, fullName: account.fullName, phone: account.phone, address: account.address, role: account.role, createdAt: account.createdAt };
      saveState(); updateMemberNav(); closeMemberModal();
    }

    function submitLogin(e) {
      e.preventDefault();
      const email = document.getElementById('loginEmail').value.trim().toLowerCase();
      const pwdHash = hashPassword(document.getElementById('loginPass').value);
      const found = members.find(m => m.email.toLowerCase() === email && m.passwordHash === pwdHash);
      const errEl = document.getElementById('memberError');
      if (!found) {
        errEl.textContent = 'อีเมลหรือรหัสผ่านไม่ถูกต้อง';
        errEl.classList.remove('hidden');
        return;
      }
      currentMember = { id: found.id, email: found.email, fullName: found.fullName, phone: found.phone, address: found.address, role: isAdminEmail(email) ? 'admin' : 'member', createdAt: found.createdAt };
      saveState(); updateMemberNav(); closeMemberModal();
    }

    function logoutMember() {
      currentMember = null;
      authenticatedAdminEmail = null;
      saveState(); updateMemberNav(); closeMemberModal(); showStore();
    }

    function calcCart() {
      const items = cart.map(c => {
        const p = products.find(x => x.id === c.productId);
        return p ? { product: p, quantity: c.quantity, lineTotal: p.price * c.quantity } : null;
      }).filter(Boolean);
      const totalBars = items.reduce((s, x) => s + x.quantity, 0);
      const subtotal = items.reduce((s, x) => s + x.lineTotal, 0);
      const shippingFee = totalBars === 0 ? 0 : totalBars >= 5 ? 0 : 40;
      return { items, totalBars, subtotal, shippingFee, grandTotal: subtotal + shippingFee };
    }

    function renderCatalog() {
      const cats = ['ทั้งหมด', ...new Set(products.map(p => p.category))];
      document.getElementById('categoryTabs').innerHTML = cats.map(c => \`
        <button onclick="selectedCategory='\${c}';renderCatalog()" class="rounded-lg px-4 py-2 text-xs font-medium cursor-pointer \${selectedCategory===c ? 'bg-[#2D4A36] text-white' : 'bg-[#EFECE6] text-[#4A554C]'}">\${c}</button>
      \`).join('');

      const q = (document.getElementById('searchInput').value || '').toLowerCase();
      const filtered = products.filter(p => (selectedCategory === 'ทั้งหมด' || p.category === selectedCategory) && (p.name + p.category + p.description).toLowerCase().includes(q));
      document.getElementById('productGrid').innerHTML = filtered.map(p => \`
        <article class="flex flex-col overflow-hidden rounded-2xl border border-[#E3DFD7] bg-white">
          <img src="\${p.image}" alt="\${p.name}" class="aspect-[4/3] w-full object-cover cursor-pointer" onclick="openDetail('\${p.id}')" />
          <div class="flex flex-1 flex-col p-4">
            <div class="text-xs text-[#556B5B]">\${p.category} · คงเหลือ \${p.stock}</div>
            <h3 class="mt-1 font-semibold text-base">\${p.name}</h3>
            <p class="mt-1 text-xs text-[#6B766D] line-clamp-2">\${p.description}</p>
            <div class="mt-auto pt-3 flex items-center justify-between border-t border-[#EFECE6]">
              <span class="font-bold text-[#A8385D] tabular-nums">\${p.price} บาท</span>
              <button onclick="addToCart('\${p.id}')" \${p.stock<=0?'disabled':''} class="rounded-lg bg-[#2D4A36] px-3 py-1.5 text-xs font-semibold text-white disabled:opacity-40 cursor-pointer">ใส่ตะกร้า</button>
            </div>
          </div>
        </article>
      \`).join('');
      document.getElementById('cartBadge').textContent = calcCart().totalBars;
    }

    function addToCart(id) {
      const existing = cart.find(c => c.productId === id);
      if (existing) existing.quantity += 1;
      else cart.push({ productId: id, quantity: 1 });
      saveState();
      renderCatalog();
      renderCart();
    }

    function openDetail(id) {
      const p = products.find(x => x.id === id);
      if (!p) return;
      document.getElementById('detailContent').innerHTML = \`
        <div class="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <img src="\${p.image}" alt="\${p.name}" class="w-full rounded-xl object-cover" />
          <div>
            <div class="text-xs text-[#556B5B]">\${p.category}</div>
            <h3 class="text-xl font-bold mt-1">\${p.name}</h3>
            <div class="mt-2 text-lg font-bold text-[#A8385D]">\${p.price} บาท</div>
            <p class="mt-3 text-xs leading-relaxed text-[#4A554C]">\${p.description}</p>
            <div class="mt-5 flex gap-2">
              <button onclick="addToCart('\${p.id}');closeDetail();toggleCart(true)" class="flex-1 rounded-lg bg-[#2D4A36] py-2.5 text-xs font-semibold text-white cursor-pointer">เพิ่มลงตะกร้า</button>
              <button onclick="closeDetail()" class="rounded-lg border border-[#D4CFC4] px-4 py-2.5 text-xs cursor-pointer">ปิด</button>
            </div>
          </div>
        </div>
      \`;
      document.getElementById('detailModal').classList.remove('hidden');
    }
    function closeDetail() { document.getElementById('detailModal').classList.add('hidden'); }

    function renderCart() {
      const c = calcCart();
      document.getElementById('cartBadge').textContent = c.totalBars;
      document.getElementById('cartItemsContainer').innerHTML = c.items.length === 0
        ? '<p class="text-center text-sm text-[#6B766D] py-12">ตะกร้าของคุณยังว่างอยู่</p>'
        : c.items.map(item => \`
          <div class="flex items-center justify-between rounded-xl border border-[#E3DFD7] bg-white p-3 text-xs">
            <div>
              <div class="font-semibold">\${item.product.name}</div>
              <div class="text-[#6B766D]">\${item.product.price} บาท × \${item.quantity}</div>
            </div>
            <div class="flex items-center gap-2">
              <button onclick="updateQty('\${item.product.id}', -1)" class="h-6 w-6 rounded border cursor-pointer">-</button>
              <span class="tabular-nums font-semibold">\${item.quantity}</span>
              <button onclick="updateQty('\${item.product.id}', 1)" class="h-6 w-6 rounded border cursor-pointer">+</button>
            </div>
          </div>
        \`).join('');
      document.getElementById('cartFooter').innerHTML = c.items.length === 0 ? '' : \`
        <div class="flex justify-between"><span>ยอดสินค้า (\${c.totalBars} ก้อน)</span><span class="tabular-nums">\${c.subtotal} บาท</span></div>
        <div class="flex justify-between"><span>ค่าจัดส่ง</span><span class="tabular-nums">\${c.shippingFee === 0 ? 'ฟรี' : c.shippingFee + ' บาท'}</span></div>
        <div class="flex justify-between font-bold text-base pt-2 border-t"><span>รวมสุทธิ</span><span class="text-[#A8385D] tabular-nums">\${c.grandTotal} บาท</span></div>
        <button onclick="openCheckout()" class="mt-3 w-full rounded-xl bg-[#2D4A36] py-3 font-semibold text-white cursor-pointer">ดำเนินการสั่งซื้อ</button>
      \`;
    }

    function updateQty(id, delta) {
      const idx = cart.findIndex(c => c.productId === id);
      if (idx === -1) return;
      cart[idx].quantity += delta;
      if (cart[idx].quantity <= 0) cart.splice(idx, 1);
      saveState(); renderCart();
    }

    function toggleCart(open) {
      renderCart();
      document.getElementById('cartDrawer').classList.toggle('hidden', !open);
    }

    function openCheckout() {
      toggleCart(false);
      uploadedSlip = '';
      if (currentMember) {
        document.getElementById('custName').value = currentMember.fullName || '';
        document.getElementById('custPhone').value = currentMember.phone || '';
        document.getElementById('custAddress').value = currentMember.address || '';
      }
      document.getElementById('checkoutForm').classList.remove('hidden');
      document.getElementById('receiptBox').classList.add('hidden');
      renderPaymentFields();
      document.getElementById('checkoutModal').classList.remove('hidden');
    }
    function closeCheckout() { document.getElementById('checkoutModal').classList.add('hidden'); }

    function renderPaymentFields() {
      const method = document.getElementById('paymentMethodSelect').value;
      const box = document.getElementById('paymentDynamicBox');
      if (method === 'bank_transfer') {
        box.innerHTML = '<p class="font-semibold">กสิกรไทย 142-8-90531-9 (บจก. อารยา เนเชอรัล โซป)</p><input type="file" accept="image/*" onchange="handleSlipFile(event)" class="mt-2 block w-full text-xs" />';
      } else if (method === 'cod') {
        box.innerHTML = '<p>ชำระเงินสดกับพนักงานจัดส่งเมื่อได้รับสินค้า</p>';
      } else {
        box.innerHTML = '<input placeholder="หมายเลขบัตร 16 หลัก" class="w-full rounded border bg-white px-2 py-1.5 mb-2" /><div class="grid grid-cols-2 gap-2"><input placeholder="MM/YY" class="rounded border bg-white px-2 py-1.5" /><input placeholder="CVV" class="rounded border bg-white px-2 py-1.5" /></div>';
      }
    }

    function handleSlipFile(e) {
      const file = e.target.files[0];
      if (!file) return;
      const r = new FileReader();
      r.onload = () => { uploadedSlip = r.result; };
      r.readAsDataURL(file);
    }

    function submitOrder(e) {
      e.preventDefault();
      const c = calcCart();
      const method = document.getElementById('paymentMethodSelect').value;
      if (method === 'bank_transfer' && !uploadedSlip) { return; }
      const order = {
        id: 'ARY-' + Date.now().toString().slice(-6),
        createdAt: new Date().toISOString(),
        memberId: currentMember ? currentMember.id : undefined,
        memberEmail: currentMember ? currentMember.email : undefined,
        customer: {
          fullName: document.getElementById('custName').value,
          phone: document.getElementById('custPhone').value,
          address: document.getElementById('custAddress').value
        },
        items: c.items.map(i => ({ productId: i.product.id, name: i.product.name, price: i.product.price, quantity: i.quantity })),
        totalBars: c.totalBars,
        subtotal: c.subtotal,
        shippingFee: c.shippingFee,
        grandTotal: c.grandTotal,
        paymentMethod: method,
        slipDataUrl: uploadedSlip || undefined,
        status: 'รอตรวจสอบ'
      };
      orders.unshift(order);
      cart = [];
      saveState();
      renderCatalog();
      document.getElementById('checkoutForm').classList.add('hidden');
      const rb = document.getElementById('receiptBox');
      rb.classList.remove('hidden');
      rb.innerHTML = \`<h3 class="text-xl font-bold text-[#2D4A36]">สั่งซื้อสำเร็จ!</h3><p class="text-sm">รหัสคำสั่งซื้อ: <strong>\${order.id}</strong></p><p class="text-sm">ยอดชำระ: \${order.grandTotal} บาท</p><button onclick="closeCheckout()" class="rounded-lg bg-[#2D4A36] px-6 py-2.5 text-sm font-semibold text-white cursor-pointer">ปิดหน้าต่าง</button>\`;
    }

    function openAdminGate() {
      if (isAdminEmail(authenticatedAdminEmail)) { showAdmin(); return; }
      document.getElementById('adminEmailInput').value = (currentMember && isAdminEmail(currentMember.email)) ? currentMember.email : '';
      document.getElementById('adminPinInput').value = '';
      document.getElementById('adminPinError').classList.add('hidden');
      document.getElementById('adminPinModal').classList.remove('hidden');
    }
    function closeAdminGate() { document.getElementById('adminPinModal').classList.add('hidden'); }

    function verifyAdminLogin(e) {
      e.preventDefault();
      const email = document.getElementById('adminEmailInput').value.trim().toLowerCase();
      const secret = document.getElementById('adminPinInput').value;
      const errEl = document.getElementById('adminPinError');
      if (!isAdminEmail(email)) {
        errEl.textContent = 'ปฏิเสธการเข้าถึง: โหมดแอดมินอนุญาตเฉพาะอีเมล ' + ADMIN_EMAILS.join(', ') + ' เท่านั้น';
        errEl.classList.remove('hidden');
        return;
      }
      const adminMember = members.find(m => m.email.toLowerCase() === email);
      const validPin = secret.trim() === ADMIN_PIN;
      const validPwd = Boolean(adminMember && adminMember.passwordHash === hashPassword(secret));
      if (validPin || validPwd) {
        authenticatedAdminEmail = email;
        document.getElementById('adminEmailLabel').textContent = 'ผู้ดูแลระบบ: ' + email;
        closeAdminGate();
        showAdmin();
      } else {
        errEl.textContent = 'รหัส PIN แอดมิน หรือรหัสผ่านไม่ถูกต้อง';
        errEl.classList.remove('hidden');
      }
    }

    function showStore() {
      authenticatedAdminEmail = null;
      document.getElementById('adminView').classList.add('hidden');
      document.getElementById('storeView').classList.remove('hidden');
      renderCatalog();
    }

    function logoutAdmin() { showStore(); }

    function showAdmin() {
      document.getElementById('storeView').classList.add('hidden');
      document.getElementById('adminView').classList.remove('hidden');
      renderAdminProducts();
      renderAdminOrders();
      renderAdminMembers();
    }

    function switchAdminTab(tab) {
      document.getElementById('adminProductsPanel').classList.toggle('hidden', tab !== 'products');
      document.getElementById('adminOrdersPanel').classList.toggle('hidden', tab !== 'orders');
      document.getElementById('adminMembersPanel').classList.toggle('hidden', tab !== 'members');
    }

    function renderAdminProducts() {
      document.getElementById('adminProductList').innerHTML = products.map(p => \`
        <div class="flex items-center justify-between gap-4 rounded-xl border border-[#E3DFD7] bg-white p-4">
          <div class="flex items-center gap-3">
            <img src="\${p.image}" class="h-14 w-14 rounded-lg object-cover" />
            <div>
              <div class="font-semibold text-sm">\${p.name}</div>
              <div class="text-xs text-[#6B766D]">\${p.category} · \${p.price} บาท · คงเหลือ \${p.stock}</div>
            </div>
          </div>
          <div class="flex gap-2 text-xs">
            <button onclick="editAdminProduct('\${p.id}')" class="rounded border px-3 py-1.5 cursor-pointer">แก้ไข</button>
            <button onclick="deleteAdminProduct('\${p.id}')" class="rounded bg-[#FDECEC] px-3 py-1.5 text-[#B91C1C] cursor-pointer">ลบ</button>
          </div>
        </div>
      \`).join('');
    }

    function saveAdminProduct(e) {
      e.preventDefault();
      const id = document.getElementById('prodId').value;
      const item = {
        id: id || 'araya-' + Date.now(),
        name: document.getElementById('prodName').value,
        subtitle: 'ARAYA Body Scrub Soap',
        category: document.getElementById('prodCategory').value,
        price: Number(document.getElementById('prodPrice').value),
        stock: Number(document.getElementById('prodStock').value),
        weight: '80 กรัม',
        image: document.getElementById('prodImage').value,
        description: document.getElementById('prodDesc').value,
        ingredients: [], benefits: []
      };
      if (id) products = products.map(p => p.id === id ? item : p);
      else products.unshift(item);
      saveState(); clearProductForm(); renderAdminProducts();
    }

    function editAdminProduct(id) {
      const p = products.find(x => x.id === id);
      if (!p) return;
      document.getElementById('prodId').value = p.id;
      document.getElementById('prodName').value = p.name;
      document.getElementById('prodCategory').value = p.category;
      document.getElementById('prodPrice').value = p.price;
      document.getElementById('prodStock').value = p.stock;
      document.getElementById('prodImage').value = p.image;
      document.getElementById('prodDesc').value = p.description;
      document.getElementById('formTitle').textContent = 'แก้ไขสินค้า';
    }

    function deleteAdminProduct(id) {
      products = products.filter(p => p.id !== id);
      saveState(); renderAdminProducts();
    }

    function clearProductForm() {
      document.getElementById('prodId').value = '';
      document.getElementById('prodName').value = '';
      document.getElementById('prodCategory').value = '';
      document.getElementById('prodPrice').value = '49';
      document.getElementById('prodStock').value = '30';
      document.getElementById('prodImage').value = '';
      document.getElementById('prodDesc').value = '';
      document.getElementById('formTitle').textContent = 'เพิ่มสินค้าใหม่';
    }

    function resetDefaultProducts() {
      products = structuredClone(DEFAULT_PRODUCTS);
      saveState(); renderAdminProducts();
    }

    function renderAdminOrders() {
      document.getElementById('adminOrdersPanel').innerHTML = orders.length === 0
        ? '<p class="text-sm text-[#6B766D]">ยังไม่มีคำสั่งซื้อ</p>'
        : orders.map(o => \`
          <div class="rounded-xl border border-[#E3DFD7] bg-white p-4 text-xs space-y-2">
            <div class="flex justify-between font-bold"><span>\${o.id} · \${o.customer.fullName} (\${o.customer.phone})</span><span class="text-[#A8385D]">\${o.grandTotal} บาท</span></div>
            <p class="text-[#6B766D]">\${o.customer.address}</p>
            <div class="flex items-center justify-between pt-2 border-t">
              <span>สถานะ:</span>
              <select onchange="updateOrderStatus('\${o.id}', this.value)" class="rounded border px-2 py-1">
                \${['รอตรวจสอบ','กำลังจัดส่ง','จัดส่งสำเร็จ','ยกเลิก'].map(s => \`<option value="\${s}" \${o.status===s?'selected':''}>\${s}</option>\`).join('')}
              </select>
            </div>
          </div>
        \`).join('');
    }

    function renderAdminMembers() {
      document.getElementById('adminMembersPanel').innerHTML = members.length === 0
        ? '<p class="text-sm text-[#6B766D]">ยังไม่มีสมาชิกที่ลงทะเบียน</p>'
        : members.map(m => \`
          <div class="rounded-xl border border-[#E3DFD7] bg-white p-4 text-xs flex justify-between items-center">
            <div>
              <div class="font-bold">\${m.fullName} (\${m.email})</div>
              <div class="text-[#6B766D]">โทร: \${m.phone}</div>
            </div>
            <span class="font-semibold text-[#2D4A36]">\${isAdminEmail(m.email) ? 'Admin' : 'สมาชิก'}</span>
          </div>
        \`).join('');
    }

    function updateOrderStatus(id, status) {
      orders = orders.map(o => o.id === id ? { ...o, status } : o);
      saveState(); renderAdminOrders();
    }

    updateMemberNav();
    renderCatalog();
  </script>
</body>
</html>`;
}
