import fs from 'fs';
import path from 'path';

console.log('====================================================');
console.log('🤖 SRI CATERERS QA AGENT SQUAD: INTEGRITY TEST SUITE');
console.log('====================================================\n');

let totalTests = 0;
let passedTests = 0;
let failedTests = 0;
const issues = [];

function assert(condition, testName, errorDetails = '') {
  totalTests++;
  if (condition) {
    passedTests++;
    console.log(`  ✅ PASS: ${testName}`);
  } else {
    failedTests++;
    console.log(`  ❌ FAIL: ${testName}`);
    if (errorDetails) {
      console.log(`     -> ${errorDetails}`);
      issues.push({ testName, errorDetails });
    }
  }
}

// ----------------------------------------------------
// AGENT 1: ASSET & MEDIA INTEGRITY AGENT
// ----------------------------------------------------
console.log('----------------------------------------------------');
console.log('🕵️ AGENT 1: Asset & Media Integrity Auditor');
console.log('----------------------------------------------------');

const publicDir = path.resolve('public');
const srcDir = path.resolve('src');

function getAllFiles(dir, extensions = ['.ts', '.tsx', '.json', '.html']) {
  let results = [];
  const list = fs.readdirSync(dir);
  for (const file of list) {
    const fullPath = path.join(dir, file);
    const stat = fs.statSync(fullPath);
    if (stat && stat.isDirectory()) {
      if (file !== 'node_modules' && file !== '.git' && file !== 'dist') {
        results = results.concat(getAllFiles(fullPath, extensions));
      }
    } else {
      const ext = path.extname(file);
      if (extensions.includes(ext)) {
        results.push(fullPath);
      }
    }
  }
  return results;
}

// Check flyer images exist
const requiredFlyers = [
  'public/assets/images/wood-fire-mutton-biryani-350.jpeg',
  'public/assets/images/wood-fire-chicken-biryani-250.jpeg',
  'public/assets/images/complimentary-event-offers.jpeg',
  'public/assets/images/WhatsApp Image 2026-11-29 at 9.32.20 AM (2).jpeg'
];

requiredFlyers.forEach(flyerPath => {
  const exists = fs.existsSync(path.resolve(flyerPath));
  assert(exists, `Required Flyer Exists: ${path.basename(flyerPath)}`, `Missing file at ${flyerPath}`);
});

// Scan all src files for '/assets/images/...' references
const srcFiles = getAllFiles(srcDir);
const assetRegex = /['"](\/assets\/images\/[^'"]+)['"]/g;
const referencedAssets = new Set();

for (const filePath of srcFiles) {
  const content = fs.readFileSync(filePath, 'utf-8');
  let match;
  while ((match = assetRegex.exec(content)) !== null) {
    referencedAssets.add(match[1]);
  }
}

let missingAssets = [];
for (const assetUrl of referencedAssets) {
  // Strip leading slash
  const relativePath = assetUrl.replace(/^\//, '');
  const physicalPath = path.resolve(publicDir, relativePath.replace(/^assets\//, 'assets/'));
  if (!fs.existsSync(physicalPath)) {
    missingAssets.push({ assetUrl, physicalPath });
  }
}

assert(
  missingAssets.length === 0,
  `All ${referencedAssets.size} Referenced Assets Physically Exist in public/`,
  missingAssets.map(m => `Not found: ${m.assetUrl}`).join('; ')
);

// ----------------------------------------------------
// AGENT 2: PRICING & DATA CONSISTENCY AGENT
// ----------------------------------------------------
console.log('\n----------------------------------------------------');
console.log('💰 AGENT 2: Pricing & Menu Tariff Auditor');
console.log('----------------------------------------------------');

const menuTsPath = path.resolve('src/data/menu.ts');
const menuContent = fs.readFileSync(menuTsPath, 'utf-8');

// Verify Mutton Biryani is ₹350
const muttonHas350 = menuContent.includes("perLeafPrice: 350") || menuContent.includes("priceTag: '₹350 / Leaf'");
assert(muttonHas350, "Menu Package Mutton Biryani is configured with ₹350 / Leaf");

// Verify Chicken Biryani is ₹250
const chickenHas250 = menuContent.includes("perLeafPrice: 250") || menuContent.includes("priceTag: '₹250 / Leaf'");
assert(chickenHas250, "Menu Package Chicken Biryani is configured with ₹250 / Leaf");

// Check for obsolete legacy prices (149 or 269) inside active menu package definitions
const obsolete149Match = menuContent.match(/perLeafPrice:\s*149/);
assert(!obsolete149Match, "No legacy ₹149 perLeafPrice found in menu.ts", "Found obsolete perLeafPrice: 149");

const obsolete269Match = menuContent.match(/perLeafPrice:\s*269/);
assert(!obsolete269Match, "No legacy ₹269 perLeafPrice found in menu.ts", "Found obsolete perLeafPrice: 269");

// Check Complimentary Offers in menu.ts
const complimentaryHasTiers = menuContent.includes("COMPLIMENTARY_OFFERS") && menuContent.includes("100 Members") && menuContent.includes("Ice Cream");
assert(complimentaryHasTiers, "COMPLIMENTARY_OFFERS has multi-tier benefits including Ice Cream for 100+ members");

// ----------------------------------------------------
// AGENT 3: ROUTING & LINK INTEGRITY AGENT
// ----------------------------------------------------
console.log('\n----------------------------------------------------');
console.log('🧭 AGENT 3: Navigation & Routing Integrity Auditor');
console.log('----------------------------------------------------');

const routesTsxPath = path.resolve('src/routes/AppRoutes.tsx');
const routesContent = fs.readFileSync(routesTsxPath, 'utf-8');

const publicRoutes = [
  '/',
  '/about',
  '/services',
  '/services/:slug',
  '/menu',
  '/gallery',
  '/contact',
  '/enquiry',
  '/privacy-policy',
  '/admin/login'
];

publicRoutes.forEach(r => {
  const routeFound = routesContent.includes(`path="${r}"`) || routesContent.includes(`path='${r}'`);
  assert(routeFound, `Route Registered in AppRoutes.tsx: ${r}`);
});

const adminNestedRoutes = ['dashboard', 'enquiries', 'enquiries/:id', 'settings'];
adminNestedRoutes.forEach(r => {
  const routeFound = routesContent.includes(`path="${r}"`) || routesContent.includes(`path='${r}'`);
  assert(routeFound, `Admin Nested Route Registered in AppRoutes.tsx: ${r}`);
});

// Check Navbar links resolve to valid routes
const navbarTsxPath = path.resolve('src/components/common/Navbar.tsx');
const navbarContent = fs.readFileSync(navbarTsxPath, 'utf-8');
const navbarLinks = ['/', '/about', '/services', '/menu', '/gallery', '/contact', '/enquiry', '/admin/login'];

navbarLinks.forEach(link => {
  const linkFound = navbarContent.includes(`to="${link}"`) || navbarContent.includes(`path: '${link}'`);
  assert(linkFound, `Navbar Link Target Exists: ${link}`);
});

// ----------------------------------------------------
// AGENT 4: FORM & SECURITY VALIDATION AGENT
// ----------------------------------------------------
console.log('\n----------------------------------------------------');
console.log('🔒 AGENT 4: Form Validation & Security Auditor');
console.log('----------------------------------------------------');

const firestoreRulesPath = path.resolve('firestore.rules');
const firestoreRulesExist = fs.existsSync(firestoreRulesPath);
assert(firestoreRulesExist, "firestore.rules file exists and is present");

if (firestoreRulesExist) {
  const rulesContent = fs.readFileSync(firestoreRulesPath, 'utf-8');
  const hasEnquiryProtection = rulesContent.includes("match /enquiries");
  assert(hasEnquiryProtection, "firestore.rules explicitly protects the /enquiries collection");
}

const storageRulesPath = path.resolve('storage.rules');
const storageRulesExist = fs.existsSync(storageRulesPath);
assert(storageRulesExist, "storage.rules file exists and is present");

// ----------------------------------------------------
// AGENT 5: WHATSAPP LINK & CONTEXT AUDITOR
// ----------------------------------------------------
console.log('\n----------------------------------------------------');
console.log('💬 AGENT 5: WhatsApp Contextual Link Auditor');
console.log('----------------------------------------------------');

const whatsappUtilPath = path.resolve('src/utils/whatsapp.ts');
assert(fs.existsSync(whatsappUtilPath), "src/utils/whatsapp.ts utility exists");

const whatsappComponents = [
  'src/components/common/FloatingWhatsApp.tsx',
  'src/components/common/ComplimentaryOffersSection.tsx',
  'src/pages/public/ServiceDetailPage.tsx',
  'src/pages/public/ContactPage.tsx',
  'src/pages/public/EnquiryPage.tsx',
  'src/pages/public/MenuPage.tsx',
  'src/components/common/Navbar.tsx',
  'src/components/common/Footer.tsx'
];

whatsappComponents.forEach(cmpPath => {
  const fullPath = path.resolve(cmpPath);
  const exists = fs.existsSync(fullPath);
  if (exists) {
    const code = fs.readFileSync(fullPath, 'utf-8');
    const usesUtil = code.includes('getWhatsAppUrl') || code.includes('openWhatsAppWithContext');
    assert(usesUtil, `${path.basename(cmpPath)} includes contextual page/product link for WhatsApp`);
  } else {
    assert(false, `Component exists: ${cmpPath}`);
  }
});

// ----------------------------------------------------
// FINAL SUMMARY REPORT
// ----------------------------------------------------
console.log('\n====================================================');
console.log(`📊 TEST SUITE SUMMARY: ${passedTests}/${totalTests} PASSED (${failedTests} FAILED)`);
console.log('====================================================');

if (failedTests > 0) {
  console.log('\n⚠️ ISSUES DETECTED:');
  issues.forEach((iss, i) => {
    console.log(`  ${i + 1}. [${iss.testName}] - ${iss.errorDetails}`);
  });
  process.exit(1);
} else {
  console.log('\n🎉 ALL AGENT AUDIT CHECKS PASSED WITH ZERO ERRORS!');
  process.exit(0);
}
