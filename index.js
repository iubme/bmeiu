const express = require('express');
const session = require('express-session');
const bcrypt = require('bcryptjs');
const multer = require('multer');
const yaml = require('js-yaml');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;
const DATA = path.join(__dirname, '../data');
const PUBLIC = path.join(__dirname, '../public');
const UPLOADS = path.join(PUBLIC, 'uploads');

if (!fs.existsSync(UPLOADS)) fs.mkdirSync(UPLOADS, { recursive: true });

app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true }));
app.use(express.static(PUBLIC));
app.use(session({
  secret: process.env.SESSION_SECRET || 'iu-bme-2024-secret-key-change-in-production',
  resave: false, saveUninitialized: false,
  cookie: { maxAge: 8 * 60 * 60 * 1000 }
}));

const upload = multer({
  storage: multer.diskStorage({
    destination: (_, __, cb) => cb(null, UPLOADS),
    filename: (_, file, cb) => cb(null, Date.now() + '-' + Math.random().toString(36).slice(2) + path.extname(file.originalname))
  }),
  limits: { fileSize: 8 * 1024 * 1024 },
  fileFilter: (_, file, cb) => cb(null, /image\/(jpeg|jpg|png|gif|webp|svg\+xml)/.test(file.mimetype))
});

// ── helpers
const load = f => yaml.load(fs.readFileSync(path.join(DATA, f), 'utf8'));
const save = (f, d) => fs.writeFileSync(path.join(DATA, f), yaml.dump(d, { lineWidth: -1, quotingType: '"' }), 'utf8');
const nextId = arr => arr.length ? Math.max(...arr.map(x => x.id || 0)) + 1 : 1;

// ── auto-hash plain passwords
async function hashPlains() {
  const { users } = load('users.yml');
  let changed = false;
  for (const u of users) {
    if (u.password?.startsWith('PLAIN:')) {
      u.password = await bcrypt.hash(u.password.slice(6), 10);
      changed = true;
    }
  }
  if (changed) save('users.yml', { users });
}

// ── auth guard
const auth = (req, res, next) => req.session?.user ? next() : res.status(401).json({ ok: false, msg: 'লগইন করুন' });
const superAdmin = (req, res, next) => req.session?.user?.role === 'superadmin' ? next() : res.status(403).json({ ok: false, msg: 'শুধু Super Admin' });

// ════════════════════════
//  PUBLIC — main site
// ════════════════════════
app.get('/', (_, res) => res.sendFile(path.join(PUBLIC, 'index.html')));
app.get('/api/content', (_, res) => { try { res.json(load('content.yml')); } catch(e) { res.status(500).json({ error: e.message }); }});

// ════════════════════════
//  AUTH
// ════════════════════════
app.get('/admin/login', (req, res) => req.session?.user ? res.redirect('/admin') : res.sendFile(path.join(PUBLIC, 'admin', 'login.html')));

app.post('/api/auth/login', async (req, res) => {
  const { username, password } = req.body;
  const { users } = load('users.yml');
  const user = users.find(u => u.username === username && u.active !== false);
  if (!user) return res.json({ ok: false, msg: 'ইউজারনেম বা পাসওয়ার্ড ভুল।' });
  if (!await bcrypt.compare(password, user.password)) return res.json({ ok: false, msg: 'ইউজারনেম বা পাসওয়ার্ড ভুল।' });
  req.session.user = { id: user.id, name: user.name, username: user.username, role: user.role, email: user.email };
  res.json({ ok: true, user: req.session.user });
});

app.post('/api/auth/logout', (req, res) => { req.session.destroy(); res.json({ ok: true }); });
app.get('/api/auth/me', auth, (req, res) => res.json(req.session.user));

app.post('/api/auth/change-password', auth, async (req, res) => {
  const { old_password, new_password } = req.body;
  if (!new_password || new_password.length < 6) return res.json({ ok: false, msg: 'পাসওয়ার্ড কমপক্ষে ৬ অক্ষর হতে হবে।' });
  const { users } = load('users.yml');
  const i = users.findIndex(u => u.id === req.session.user.id);
  if (!await bcrypt.compare(old_password, users[i].password)) return res.json({ ok: false, msg: 'পুরানো পাসওয়ার্ড ভুল।' });
  users[i].password = await bcrypt.hash(new_password, 10);
  save('users.yml', { users });
  res.json({ ok: true });
});

// ════════════════════════
//  ADMIN PANEL (protected)
// ════════════════════════
app.get('/admin', auth, (_, res) => res.sendFile(path.join(PUBLIC, 'admin', 'panel.html')));
app.get('/admin/*', auth, (_, res) => res.sendFile(path.join(PUBLIC, 'admin', 'panel.html')));

// ════════════════════════
//  IMAGE UPLOAD
// ════════════════════════
app.post('/api/upload', auth, upload.single('file'), (req, res) => {
  if (!req.file) return res.json({ ok: false, msg: 'ফাইল পাওয়া যায়নি বা ফরম্যাট সঠিক নয়।' });
  res.json({ ok: true, url: '/uploads/' + req.file.filename, filename: req.file.filename });
});

// ════════════════════════
//  SITE SETTINGS (full object update)
// ════════════════════════
app.put('/api/site', auth, (req, res) => {
  const d = load('content.yml');
  d.site = { ...d.site, ...req.body };
  save('content.yml', d);
  res.json({ ok: true });
});

// ════════════════════════
//  GENERIC CRUD for array sections
// ════════════════════════
const SECTIONS = ['notices','news','faculty','courses','labs','research_areas','collaborations','batches','alumni'];

SECTIONS.forEach(section => {
  app.get(`/api/${section}`, auth, (_, res) => { const d = load('content.yml'); res.json(d[section] || []); });

  app.post(`/api/${section}`, auth, (req, res) => {
    const d = load('content.yml');
    if (!d[section]) d[section] = [];
    const item = { ...req.body, id: nextId(d[section]) };
    // cast numbers
    ['publications','projects','citations','credits','count','order'].forEach(k => { if(item[k]!==undefined) item[k] = Number(item[k])||0; });
    d[section].unshift(item);
    save('content.yml', d);
    res.json({ ok: true, item });
  });

  app.put(`/api/${section}/:id`, auth, (req, res) => {
    const d = load('content.yml');
    const i = (d[section]||[]).findIndex(x => x.id == req.params.id);
    if (i === -1) return res.status(404).json({ ok: false, msg: 'পাওয়া যায়নি' });
    const updated = { ...d[section][i], ...req.body, id: d[section][i].id };
    ['publications','projects','citations','credits','count','order'].forEach(k => { if(updated[k]!==undefined) updated[k] = Number(updated[k])||0; });
    d[section][i] = updated;
    save('content.yml', d);
    res.json({ ok: true, item: updated });
  });

  app.delete(`/api/${section}/:id`, auth, (req, res) => {
    const d = load('content.yml');
    d[section] = (d[section]||[]).filter(x => x.id != req.params.id);
    save('content.yml', d);
    res.json({ ok: true });
  });
});

// ════════════════════════
//  USER MANAGEMENT (superadmin)
// ════════════════════════
app.get('/api/users', auth, superAdmin, (_, res) => {
  const { users } = load('users.yml');
  res.json(users.map(u => ({ ...u, password: '••••••••' })));
});

app.post('/api/users', auth, superAdmin, async (req, res) => {
  const { name, username, password, role, email } = req.body;
  if (!username || !password || password.length < 6) return res.json({ ok: false, msg: 'username ও কমপক্ষে ৬ অক্ষরের password আবশ্যক।' });
  const { users } = load('users.yml');
  if (users.find(u => u.username === username)) return res.json({ ok: false, msg: 'এই username আগেই আছে।' });
  users.push({ id: nextId(users), name: name||username, username, password: await bcrypt.hash(password, 10), role: role||'editor', email: email||'', active: true });
  save('users.yml', { users });
  res.json({ ok: true });
});

app.put('/api/users/:id', auth, superAdmin, async (req, res) => {
  const { users } = load('users.yml');
  const i = users.findIndex(u => u.id == req.params.id);
  if (i === -1) return res.json({ ok: false, msg: 'পাওয়া যায়নি।' });
  const { password, ...rest } = req.body;
  users[i] = { ...users[i], ...rest, id: users[i].id };
  if (password && password.length >= 6) users[i].password = await bcrypt.hash(password, 10);
  save('users.yml', { users });
  res.json({ ok: true });
});

app.delete('/api/users/:id', auth, superAdmin, (req, res) => {
  if (req.session.user.id == req.params.id) return res.json({ ok: false, msg: 'নিজেকে ডিলিট করা যাবে না।' });
  const { users } = load('users.yml');
  save('users.yml', { users: users.filter(u => u.id != req.params.id) });
  res.json({ ok: true });
});

// ════════════════════════
//  START
// ════════════════════════
hashPlains().then(() => app.listen(PORT, () => console.log(`✅ IU-BME running → http://localhost:${PORT}`)));
