/* Public website pages: Home, About, Features, Services, Contact, Sign up, Login */
const Public = {
  home() {
    return `
      <section class="hero">
        <h1>Run your Pharmacy smarter</h1>
        <p>Medicines, batches, expiry alerts, sales, purchases and reports in one simple cloud system for pharmacies and medical stores.</p>
        <a href="#signup" class="btn btn-primary" style="background:#fff;color:#0e7c66">Start free trial</a>
        <a href="#features" class="btn btn-outline" style="margin-left:8px;border-color:#fff;color:#fff">See features</a>
      </section>
      <section class="section">
        <h2>Why pharmacies choose MedStore Pro</h2>
        <p class="lead">Built for owners and salesmen who need speed, accuracy and zero expired-stock surprises.</p>
        <div class="grid">
          <div class="feature-card"><div class="icon">&#128138;</div><h3>Stock always correct</h3><p>Stock goes down automatically after every sale.</p></div>
          <div class="feature-card"><div class="icon">&#9888;</div><h3>Expiry alerts</h3><p>Expired and near-expiry batches are flagged in red and yellow.</p></div>
          <div class="feature-card"><div class="icon">&#128200;</div><h3>Dashboard & reports</h3><p>See totals and print a clean report in one click.</p></div>
        </div>
      </section>`;
  },

  about() {
    return `
      <section class="section">
        <h2>About MedStore Pro</h2>
        <p class="lead">We help small and medium medical businesses stop losing money to expired medicines and missing stock.</p>
        <div class="panel">
          <p>MedStore Pro is a multi-tenant SaaS platform. Each pharmacy gets its own private account. Owners manage the business, salesmen only see the sales screens they need, and a super admin manages tenants, plans and payments.</p>
          <br>
          <p>Our mission is simple: accurate stock, safe medicines and happy customers.</p>
        </div>
      </section>`;
  },

  features() {
    const items = [
      ['Medicines', 'Add, edit, delete and search medicines with generic name, category and price.'],
      ['Batches & expiry', 'Track batch numbers, quantities and expiry dates. Expired items are flagged.'],
      ['Suppliers', 'Keep a list of suppliers with phone and address.'],
      ['Purchases', 'Record stock coming in. Batches are created or topped up automatically.'],
      ['Sales', 'Fast billing. Stock decreases after each sale, taken from the earliest-expiring batch.'],
      ['Alerts', 'Low-stock and expiry alerts on the dashboard.'],
      ['Reports', 'Dashboard totals and a printable stock and sales report.'],
      ['Multi-tenant security', 'Every business sees only its own data.']
    ];
    return `
      <section class="section">
        <h2>Features</h2>
        <p class="lead">Everything a pharmacy needs, nothing it does not.</p>
        <div class="grid">
          ${items.map(([t, d]) => `<div class="feature-card"><h3>${t}</h3><p>${d}</p></div>`).join('')}
        </div>
      </section>`;
  },

  services() {
    return `
      <section class="section">
        <h2>Services</h2>
        <p class="lead">Choose the plan that fits your business. One simple price.</p>
        <div class="grid">
          <div class="feature-card price-card">
            <h3>Standard Plan</h3>
            <div class="price">PKR 6,000<small style="font-size:1rem">/month</small></div>
            <ul style="list-style:none;margin:10px 0 20px;color:var(--muted)">
              <li>Unlimited medicines & batches</li>
              <li>Owner & salesman accounts</li>
              <li>Alerts & printable reports</li>
            </ul>
            <p>Pay via JazzCash, EasyPaisa, card or bank transfer.</p>
            <br><a href="#signup" class="btn btn-primary btn-block">Sign up now</a>
          </div>
          <div class="feature-card">
            <h3>Setup & training</h3>
            <p>We help you import your medicine list and train your staff in one session.</p>
          </div>
        </div>
      </section>`;
  },

  contact() {
    return `
      <section class="section">
        <h2>Contact Us</h2>
        <p class="lead">Questions? Send us a message and we will reply within one working day.</p>
        <div class="panel" style="max-width:600px">
          <form id="contactForm">
            <div class="form-group"><label>Name</label><input name="name" required></div>
            <div class="form-group"><label>Email</label><input type="email" name="email" required></div>
            <div class="form-group"><label>Message</label><textarea name="message" rows="4" required></textarea></div>
            <button class="btn btn-primary" type="submit">Send message</button>
          </form>
        </div>
      </section>`;
  },

  signup() {
    return `
      <div class="form-card">
        <h2>Create your account</h2>
        <form id="signupForm">
          <div class="form-group"><label>Pharmacy / store name</label><input name="name" required></div>
          <div class="form-group"><label>Owner name</label><input name="owner" required></div>
          <div class="form-group"><label>Email</label><input type="email" name="email" required></div>
          <div class="form-group"><label>Password (min 8 characters)</label><input type="password" name="password" minlength="8" required></div>
          <div class="form-group"><label>Payment method</label>
            <select name="method">
              <option>JazzCash</option><option>EasyPaisa</option><option>Card</option><option>Bank transfer</option>
            </select>
          </div>
          <p class="form-foot">Plan: PKR 6,000 / month. Your trial starts after payment is confirmed.</p>
          <br>
          <button class="btn btn-primary btn-block" type="submit">Sign up & pay PKR 6,000</button>
        </form>
        <p class="form-foot">Already registered? <a href="#login">Login</a></p>
      </div>`;
  },

  login() {
    return `
      <div class="form-card">
        <h2>Login</h2>
        <div id="loginError" class="msg-error"></div>
        <form id="loginForm">
          <div class="form-group"><label>Email</label><input type="email" name="email" required></div>
          <div class="form-group"><label>Password</label><input type="password" name="password" required></div>
          <button class="btn btn-primary btn-block" type="submit">Login</button>
        </form>
        <div class="demo-box">
          <b>Demo accounts</b><br>
          Owner: owner@citycare.pk / owner123<br>
          Salesman: sales@citycare.pk / sales123<br>
          Expired tenant: owner@alshifa.pk / owner123<br>
          Super admin: admin@medstore.pk / admin123
        </div>
        <p class="form-foot">No account? <a href="#signup">Sign up</a></p>
      </div>`;
  },

  bindContact() {
    const f = document.getElementById('contactForm');
    if (!f) return;
    f.addEventListener('submit', e => {
      e.preventDefault();
      const d = Object.fromEntries(new FormData(f));
      const db = DB.load();
      db.contacts.push({ id: DB.nextId(db.contacts), ...d, date: todayStr() });
      DB.save(db);
      f.reset();
      Toast.show('Message saved. Thank you!');
    });
  },

  bindSignup() {
    const f = document.getElementById('signupForm');
    if (!f) return;
    f.addEventListener('submit', e => {
      e.preventDefault();
      const d = Object.fromEntries(new FormData(f));
      const db = DB.load();
      const tid = DB.nextId(db.tenants);
      db.tenants.push({ id: tid, name: d.name, owner_email: d.email, subscription_status: 'pending', subscription_end: null, created: todayStr() });
      db.users.push({ id: DB.nextId(db.users), tenant_id: tid, email: d.email, password: d.password, role: 'owner', name: d.owner });
      db.payments.push({ id: DB.nextId(db.payments), tenant_id: tid, amount: 6000, method: d.method, status: 'pending', date: todayStr() });
      DB.save(db);
      Toast.show('Account created. Payment pending approval.');
      location.hash = '#login';
    });
  },

  bindLogin() {
    const f = document.getElementById('loginForm');
    if (!f) return;
    f.addEventListener('submit', e => {
      e.preventDefault();
      const d = Object.fromEntries(new FormData(f));
      const db = DB.load();
      const u = db.users.find(x => x.email === d.email && x.password === d.password);
      if (!u) { document.getElementById('loginError').textContent = 'Wrong email or password.'; return; }
      if (u.role !== 'super_admin') {
        const t = db.tenants.find(x => x.id === u.tenant_id);
        if (t.subscription_status !== 'active') {
          document.getElementById('loginError').textContent = `Access blocked: subscription is ${t.subscription_status}. Pay PKR 6,000 to continue.`;
          return;
        }
      }
      db.session = { user_id: u.id };
      DB.save(db);
      location.hash = u.role === 'super_admin' ? '#admin' : '#app/dashboard';
    });
  }
};