/* Local demo database (localStorage). Mirrors the Django models. */
const DB_KEY = 'medstore_demo_db_v1';

const PLAN = { name: 'Standard', price: 6000, currency: 'PKR' };

function todayStr(offsetDays = 0) {
  const d = new Date();
  d.setDate(d.getDate() + offsetDays);
  return d.toISOString().slice(0, 10);
}

function seedDB() {
  return {
    session: null,
    tenants: [
      {
        id: 1, name: 'City Care Pharmacy', owner_email: 'owner@citycare.pk',
        subscription_status: 'active', subscription_end: todayStr(20),
        created: todayStr(-40)
      },
      {
        id: 2, name: 'Al-Shifa Medical Store', owner_email: 'owner@alshifa.pk',
        subscription_status: 'expired', subscription_end: todayStr(-5),
        created: todayStr(-90)
      }
    ],
    users: [
      { id: 1, tenant_id: null, email: 'admin@medstore.pk', password: 'admin123', role: 'super_admin', name: 'Super Admin' },
      { id: 2, tenant_id: 1, email: 'owner@citycare.pk', password: 'owner123', role: 'owner', name: 'Ali Raza' },
      { id: 3, tenant_id: 1, email: 'sales@citycare.pk', password: 'sales123', role: 'salesman', name: 'Usman Khan' },
      { id: 4, tenant_id: 2, email: 'owner@alshifa.pk', password: 'owner123', role: 'owner', name: 'Sara Ahmed' }
    ],
    plans: [{ id: 1, name: 'Standard', price: 6000, days: 30 }],
    payments: [
      { id: 1, tenant_id: 1, amount: 6000, method: 'JazzCash', status: 'approved', date: todayStr(-10) },
      { id: 2, tenant_id: 2, amount: 6000, method: 'Bank transfer', status: 'pending', date: todayStr(-2) }
    ],
    contacts: [
      { id: 1, name: 'Hamza', email: 'hamza@mail.pk', message: 'Do you support multiple branches?', date: todayStr(-1) }
    ],
    // inventory (per tenant)
    suppliers: [
      { id: 1, tenant_id: 1, name: 'Getz Pharma', phone: '0300-1111111', address: 'Lahore' },
      { id: 2, tenant_id: 1, name: 'Searle Pakistan', phone: '0321-2222222', address: 'Karachi' }
    ],
    medicines: [
      { id: 1, tenant_id: 1, name: 'Panadol 500mg', generic: 'Paracetamol', category: 'Tablet', price: 25, reorder_level: 20 },
      { id: 2, tenant_id: 1, name: 'Augmentin 625mg', generic: 'Amoxicillin+Clavulanic', category: 'Tablet', price: 180, reorder_level: 10 },
      { id: 3, tenant_id: 1, name: 'Brufen 400mg', generic: 'Ibuprofen', category: 'Tablet', price: 40, reorder_level: 15 },
      { id: 4, tenant_id: 1, name: 'Calpol Syrup', generic: 'Paracetamol', category: 'Syrup', price: 210, reorder_level: 8 }
    ],
    batches: [
      { id: 1, tenant_id: 1, medicine_id: 1, batch_no: 'PN-2401', quantity: 120, expiry: todayStr(300), purchase_price: 18, supplier_id: 1 },
      { id: 2, tenant_id: 1, medicine_id: 2, batch_no: 'AG-1190', quantity: 6, expiry: todayStr(200), purchase_price: 140, supplier_id: 2 },
      { id: 3, tenant_id: 1, medicine_id: 3, batch_no: 'BR-0912', quantity: 40, expiry: todayStr(-12), purchase_price: 28, supplier_id: 1 },
      { id: 4, tenant_id: 1, medicine_id: 4, batch_no: 'CS-3305', quantity: 14, expiry: todayStr(90), purchase_price: 160, supplier_id: 2 }
    ],
    purchases: [
      { id: 1, tenant_id: 1, supplier_id: 1, medicine_id: 1, batch_no: 'PN-2401', quantity: 150, unit_cost: 18, date: todayStr(-7) }
    ],
    sales: [
      { id: 1, tenant_id: 1, salesman_id: 3, medicine_id: 1, batch_id: 1, quantity: 10, unit_price: 25, total: 250, date: todayStr(-1) }
    ]
  };
}

const DB = {
  load() {
    const raw = localStorage.getItem(DB_KEY);
    if (!raw) { const s = seedDB(); this.save(s); return s; }
    return JSON.parse(raw);
  },
  save(db) { localStorage.setItem(DB_KEY, JSON.stringify(db)); },
  nextId(list) { return list.length ? Math.max(...list.map(x => x.id)) + 1 : 1; }
};