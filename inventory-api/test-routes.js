console.log("=== Testing Routes ===\n");

try {
  console.log("Loading auth route...");
  const auth = require('./routes/auth');
  console.log("✓ Auth route type:", typeof auth);
  console.log("  - Has stack:", !!auth.stack);
  console.log("  - Has _router:", !!auth._router);
} catch(e) {
  console.log("✗ Error in auth:", e.message);
  console.log(e.stack);
}

try {
  console.log("\nLoading products route...");
  const products = require('./routes/products');
  console.log("✓ Products route type:", typeof products);
  console.log("  - Has stack:", !!products.stack);
  console.log("  - Has _router:", !!products._router);
} catch(e) {
  console.log("✗ Error in products:", e.message);
  console.log(e.stack);
}

try {
  console.log("\nLoading categories route...");
  const categories = require('./routes/categories');
  console.log("✓ Categories route type:", typeof categories);
  console.log("  - Has stack:", !!categories.stack);
  console.log("  - Has _router:", !!categories._router);
} catch(e) {
  console.log("✗ Error in categories:", e.message);
  console.log(e.stack);
}

try {
  console.log("\nLoading suppliers route...");
  const suppliers = require('./routes/suppliers');
  console.log("✓ Suppliers route type:", typeof suppliers);
  console.log("  - Has stack:", !!suppliers.stack);
  console.log("  - Has _router:", !!suppliers._router);
} catch(e) {
  console.log("✗ Error in suppliers:", e.message);
  console.log(e.stack);
}

try {
  console.log("\nLoading transactions route...");
  const transactions = require('./routes/transactions');
  console.log("✓ Transactions route type:", typeof transactions);
  console.log("  - Has stack:", !!transactions.stack);
  console.log("  - Has _router:", !!transactions._router);
} catch(e) {
  console.log("✗ Error in transactions:", e.message);
  console.log(e.stack);
}
