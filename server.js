const express = require('express');
const bodyParser = require('body-parser');
const cookieParser = require('cookie-parser');
const session = require('express-session');
const path = require('path');
const multer = require('multer');

const app = express();
const PORT = process.env.PORT || 3000;

// Configure file upload
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, 'uploads/')
  },
  filename: function (req, file, cb) {
    cb(null, Date.now() + '-' + file.originalname)
  }
});
const upload = multer({ storage: storage });

// Middleware
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));
app.use(cookieParser());
app.use(session({
  secret: 'qa-demo-secret-key',
  resave: false,
  saveUninitialized: true,
  cookie: { maxAge: 3600000 }
}));

// Set view engine
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// Static files
app.use(express.static('public'));

// In-memory data store
let users = [
  { id: 1, username: 'testuser', password: 'password123', email: 'test@example.com' },
  { id: 2, username: 'admin', password: 'admin123', email: 'admin@example.com' }
];

let products = [
  { id: 1, name: 'Laptop', price: 999.99, stock: 15, category: 'Electronics' },
  { id: 2, name: 'Mouse', price: 29.99, stock: 50, category: 'Electronics' },
  { id: 3, name: 'Keyboard', price: 79.99, stock: 30, category: 'Electronics' },
  { id: 4, name: 'Monitor', price: 299.99, stock: 20, category: 'Electronics' },
  { id: 5, name: 'Desk Chair', price: 199.99, stock: 10, category: 'Furniture' }
];

// Authentication middleware
const isAuthenticated = (req, res, next) => {
  if (req.session.user) {
    next();
  } else {
    res.redirect('/login');
  }
};

// Routes
app.get('/', (req, res) => {
  res.render('index', { user: req.session.user });
});

app.get('/login', (req, res) => {
  res.render('login', { error: null });
});

app.post('/login', (req, res) => {
  const { username, password } = req.body;
  const user = users.find(u => u.username === username && u.password === password);
  
  if (user) {
    req.session.user = { id: user.id, username: user.username };
    res.redirect('/dashboard');
  } else {
    res.render('login', { error: 'Invalid credentials' });
  }
});

app.get('/logout', (req, res) => {
  req.session.destroy();
  res.redirect('/');
});

app.get('/dashboard', isAuthenticated, (req, res) => {
  res.render('dashboard', { user: req.session.user });
});

app.get('/forms', (req, res) => {
  res.render('forms');
});

app.post('/forms/submit', (req, res) => {
  res.json({ success: true, data: req.body, message: 'Form submitted successfully!' });
});

app.get('/dynamic-content', (req, res) => {
  res.render('dynamic-content');
});

app.get('/ajax', (req, res) => {
  res.render('ajax');
});

// API endpoints for AJAX
app.get('/api/products', (req, res) => {
  setTimeout(() => {
    res.json({ success: true, products: products });
  }, 1000); // Simulate delay
});

app.get('/api/products/:id', (req, res) => {
  const product = products.find(p => p.id === parseInt(req.params.id));
  if (product) {
    res.json({ success: true, product: product });
  } else {
    res.status(404).json({ success: false, message: 'Product not found' });
  }
});

app.post('/api/products', (req, res) => {
  const newProduct = {
    id: products.length + 1,
    ...req.body
  };
  products.push(newProduct);
  res.json({ success: true, product: newProduct });
});

app.get('/tables', (req, res) => {
  res.render('tables', { products: products });
});

app.get('/iframes', (req, res) => {
  res.render('iframes');
});

app.get('/iframe-content', (req, res) => {
  res.render('iframe-content');
});

app.get('/nested-iframe', (req, res) => {
  res.render('nested-iframe');
});

app.get('/alerts', (req, res) => {
  res.render('alerts');
});

app.get('/drag-drop', (req, res) => {
  res.render('drag-drop');
});

app.get('/windows', (req, res) => {
  res.render('windows');
});

app.get('/new-window', (req, res) => {
  res.render('new-window');
});

app.get('/file-upload', (req, res) => {
  res.render('file-upload');
});

app.post('/upload', upload.single('file'), (req, res) => {
  if (req.file) {
    res.json({ 
      success: true, 
      message: 'File uploaded successfully!',
      filename: req.file.filename,
      size: req.file.size
    });
  } else {
    res.status(400).json({ success: false, message: 'No file uploaded' });
  }
});

app.get('/challenges', (req, res) => {
  res.render('challenges');
});

// Start server
app.listen(PORT, () => {
  console.log(`🚀 QA Automation Demo Site running on http://localhost:${PORT}`);
  console.log(`📝 Features included:`);
  console.log(`   - Dynamic IDs and elements`);
  console.log(`   - Iframes (nested and multiple)`);
  console.log(`   - AJAX/Async operations`);
  console.log(`   - Alerts, Confirms, Prompts`);
  console.log(`   - Drag and Drop`);
  console.log(`   - Multiple Windows/Tabs`);
  console.log(`   - Forms and File Uploads`);
  console.log(`\n🎯 Perfect for Playwright and Cypress automation!`);
});
