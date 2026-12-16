"use strict";

// ============ I18N ============
const I18N = {
  fil: {
    splash_sub:"Commerce OS para sa Pilipinas",
    demo_banner:"DEMO PRODUCTS — Mga produktong halimbawa lamang para sa demonstration",
    guest:"Bisita",guest_role:"Hindi naka-login",
    nav_shop:"TINDA",nav_store:"Tindahan",nav_categories:"Kategorya",nav_deals:"Mga Deal",
    nav_account:"AKAUNT",nav_cart:"Bakya",nav_orders:"Mga Order",nav_favorites:"Paborito",nav_address:"Address",
    nav_seller:"SELLER",nav_my_products:"Aking Produkto",nav_add_product:"Magdagdag",
    nav_more:"IBA PA",nav_compliance:"Compliance",nav_about:"Tungkol",
    search_ph:"Maghanap ng produkto...",
    store_title:"Tindahan",store_sub:"Mag-browse ng mga produkto mula sa mga lokal na seller",
    categories_title:"Lahat ng Kategorya",categories_sub:"Mag-explore ayon sa kategorya",
    deals_title:"🔥 Mga Deal",deals_sub:"Mga produktong may diskwento",
    cart_title:"Bakya",cart_sub:"I-review ang iyong order",cart_empty:"Walang laman ang bakya mo.",
    cart_channel:"Channel ng Checkout",cart_payment:"Paraan ng Bayad",
    cart_generate:"Gumawa ng Order Message",cart_copy:"I-copy at I-send",
    orders_title:"Mga Order",orders_sub:"Iyong kasaysayan ng order",orders_empty:"Wala kang order pa.",
    favorites_title:"❤️ Paborito",favorites_sub:"Mga produktong naka-save mo",favorites_empty:"Wala kang naka-save na produkto.",
    address_title:"Address (Barangay Model)",address_sub:"I-save ang iyong delivery address",
    address_name:"Buong Pangalan",address_phone:"Mobile Number",address_region:"Rehiyon",
    address_city:"Lungsod / Bayan",address_brgy:"Barangay (Mahalaga!)",
    address_purok:"Purok / Kalye / Subdivision",address_landmark:"Landmark",
    address_save:"I-save ang Address",address_saved:"Na-save na ang address!",
    address_required:"Pakipuno ang lahat ng required fields (*)",
    my_products_title:"Aking Produkto",my_products_sub:"I-manage ang iyong mga listing",
    my_products_empty:"Wala ka pang produkto. Magdagdag ngayon!",
    add_product:"➕ Magdagdag",add_product_title:"Magdagdag ng Produkto",
    add_product_sub:"I-publish ang iyong produkto sa ShopBridge",
    seller_required:"Kailangan ng seller account",
    seller_required_text:"Mag-login bilang seller o mag-register para makapagdagdag ng produkto.",
    start_adding:"Simulan ang pagdagdag",
    profile_title:"Aking Profile",profile_sub:"I-manage ang iyong impormasyon",
    profile_photo_url:"Photo URL",profile_photo_hint:"I-paste ang URL ng iyong larawan",
    profile_phone:"Telepono",profile_bio:"Bio / Deskripsyon",
    save_profile:"I-save ang Profile",profile_saved:"Na-update ang profile!",
    logout:"Mag-logout",logout_confirm:"Sigurado ka bang gusto mong mag-logout?",
    compliance_title:"Compliance (NPC & BIR)",compliance_sub:"Data Privacy Act 2012 (RA 10173) at BIR receipt",
    compliance_npc_title:"NPC Compliance",compliance_npc_text:"Walang central database. Ang data ng customer ay locally processed at ipinapadala lang sa seller via secure channel.",
    compliance_bir_title:"BIR Receipt",compliance_bir_text:"Bawat order ay may text-based receipt na may Serial Number, Date, Items, Total, at Seller TIN placeholder.",
    compliance_privacy_title:"Zero-Knowledge Architecture",compliance_privacy_text:"Lahat ng data ay nasa iyong device lamang. Walang server, walang tracking.",
    about_title:"Tungkol sa ShopBridge",about_sub:"Ang thesis at vision ng platform",
    about_native_title:"Native Stack para sa Pilipinas",about_native_text:"Checkout via Messenger/Viber/SMS. Payment: COD + GCash/Maya. Logistics: J&T/Ninja Van/LBC. Address: Barangay + Purok + Landmark.",
    about_lang_title:"Multi-Language Support",about_lang_text:"Buyer UI sa Filipino/Taglish. Seller/Contract sa English. Regional support para sa Cebuano (Bisaya).",
    about_gov_title:"Governance & Privacy",about_gov_text:"Compliant sa Data Privacy Act 2012 (RA 10173). Zero-knowledge architecture.",
    all_cat:"Lahat",cat_fashion:"Fashion",cat_food:"Pagkain",cat_accessories:"Accessories",cat_home:"Home",cat_electronics:"Electronics",
    add_to_cart:"Idagdag sa Cart",added_to_cart:"Idinagdag sa bakya!",
    product_detail:"Detalye ng Produkto",
    prod_images:"Mga Larawan (URL)",prod_images_hint:"Magdagdag ng 1-6 na larawan. Unang larawan ang cover.",
    add_image:"Idagdag ang larawan",prod_video:"Video URL (opsyonal)",
    prod_name:"Pangalan ng Produkto",prod_category:"Kategorya",
    prod_price:"Presyo (₱)",prod_stock:"Stock",prod_desc:"Deskripsyon",
    save:"I-save",cancel:"Kanselahin",
    auth_login:"Mag-login",auth_tab_login:"Login",auth_tab_register:"Mag-register",
    auth_email:"Email",auth_password:"Password",auth_name:"Pangalan",
    auth_role:"Gusto mo bang maging seller?",auth_role_buyer:"Buyer lang",auth_role_seller:"Gusto kong mag-sell",
    auth_submit_login:"Mag-login",auth_submit_register:"Mag-register",
    login_success:"Matagumpay na nag-login!",register_success:"Matagumpay na nag-register!",
    login_error:"Mali ang email o password",register_error:"May kulang o mali",
    email_taken:"Ginagamit na ang email na ito",
    reviews:"Mga Review",write_review:"Magsulat ng review",
    your_rating:"Ang iyong rating",your_comment:"Ang iyong komento",
    submit_review:"I-submit ang review",review_submitted:"Salamat sa iyong review!",
    no_reviews:"Wala pang review. Maging una!",
    likes:"gusto",reply:"sagot",
    seller:"Seller",verified:"Beripikado",
    stock_left:"natira",low_stock:"Mababa na ang stock!",
    qty:"Dami",total:"Kabuuan",
    order_generated:"Nagawa na ang order message!",order_copied:"Na-copy na! I-paste sa channel.",
    please_login_first:"Mag-login muna bago mag-order",
    please_save_address:"I-save muna ang iyong address",
    confirm_delete:"Sigurado ka bang gusto mong tanggalin?",
    deleted:"Natanggal na",
    fill_required:"Punan ang lahat ng required fields",
    invalid_price:"Mali ang presyo",
    product_saved:"Na-save ang produkto!",
    edit_product:"I-edit",delete_product:"Tanggalin",
    no_seller_access:"Kailangan ng seller account para dito",
    theme_light:"Liwanag",theme_dark:"Madilim",
    stock:"Stock",sold:"Naibenta",
    free_shipping:"Libreng shipping",
    official_store:"Opisyal na Tindahan",
    days_ago:"araw ang nakalipas",hours_ago:"oras ang nakalipas",just_now:"ngayon lang"
  },
  en: {
    splash_sub:"Commerce OS for the Philippines",
    demo_banner:"DEMO PRODUCTS — Example products for demonstration only",
    guest:"Guest",guest_role:"Not logged in",
    nav_shop:"SHOP",nav_store:"Store",nav_categories:"Categories",nav_deals:"Deals",
    nav_account:"ACCOUNT",nav_cart:"Cart",nav_orders:"Orders",nav_favorites:"Favorites",nav_address:"Address",
    nav_seller:"SELLER",nav_my_products:"My Products",nav_add_product:"Add Product",
    nav_more:"MORE",nav_compliance:"Compliance",nav_about:"About",
    search_ph:"Search products...",
    store_title:"Store",store_sub:"Browse products from local sellers",
    categories_title:"All Categories",categories_sub:"Explore by category",
    deals_title:"🔥 Deals",deals_sub:"Discounted products",
    cart_title:"Cart",cart_sub:"Review your order",cart_empty:"Your cart is empty.",
    cart_channel:"Checkout Channel",cart_payment:"Payment Method",
    cart_generate:"Generate Order Message",cart_copy:"Copy & Send",
    orders_title:"Orders",orders_sub:"Your order history",orders_empty:"No orders yet.",
    favorites_title:"❤️ Favorites",favorites_sub:"Products you saved",favorites_empty:"No saved products yet.",
    address_title:"Address (Barangay Model)",address_sub:"Save your delivery address",
    address_name:"Full Name",address_phone:"Mobile Number",address_region:"Region",
    address_city:"City / Municipality",address_brgy:"Barangay (Required!)",
    address_purok:"Purok / Street / Subdivision",address_landmark:"Landmark",
    address_save:"Save Address",address_saved:"Address saved!",
    address_required:"Please fill all required fields (*)",
    my_products_title:"My Products",my_products_sub:"Manage your listings",
    my_products_empty:"No products yet. Add your first one!",
    add_product:"➕ Add",add_product_title:"Add Product",
    add_product_sub:"Publish your product on ShopBridge",
    seller_required:"Seller account required",
    seller_required_text:"Login as seller or register to add products.",
    start_adding:"Start adding",
    profile_title:"My Profile",profile_sub:"Manage your information",
    profile_photo_url:"Photo URL",profile_photo_hint:"Paste your photo URL",
    profile_phone:"Phone",profile_bio:"Bio / Description",
    save_profile:"Save Profile",profile_saved:"Profile updated!",
    logout:"Logout",logout_confirm:"Are you sure you want to logout?",
    compliance_title:"Compliance (NPC & BIR)",compliance_sub:"Data Privacy Act 2012 (RA 10173) & BIR receipt",
    compliance_npc_title:"NPC Compliance",compliance_npc_text:"No central database. Customer data is processed locally and sent only to the seller via secure channel.",
    compliance_bir_title:"BIR Receipt",compliance_bir_text:"Every order generates a text-based receipt with Serial Number, Date, Items, Total, and Seller TIN placeholder.",
    compliance_privacy_title:"Zero-Knowledge Architecture",compliance_privacy_text:"All data stays on your device. No server, no tracking.",
    about_title:"About ShopBridge",about_sub:"The thesis and vision of the platform",
    about_native_title:"Native Stack for the Philippines",about_native_text:"Checkout via Messenger/Viber/SMS. Payment: COD + GCash/Maya. Logistics: J&T/Ninja Van/LBC. Address: Barangay + Purok + Landmark.",
    about_lang_title:"Multi-Language Support",about_lang_text:"Buyer UI in Filipino/Taglish. Seller/Contract in English. Regional support for Cebuano (Bisaya).",
    about_gov_title:"Governance & Privacy",about_gov_text:"Compliant with Data Privacy Act 2012 (RA 10173). Zero-knowledge architecture.",
    all_cat:"All",cat_fashion:"Fashion",cat_food:"Food",cat_accessories:"Accessories",cat_home:"Home",cat_electronics:"Electronics",
    add_to_cart:"Add to Cart",added_to_cart:"Added to cart!",
    product_detail:"Product Detail",
    prod_images:"Images (URL)",prod_images_hint:"Add 1-6 images. First image is the cover.",
    add_image:"Add image",prod_video:"Video URL (optional)",
    prod_name:"Product Name",prod_category:"Category",
    prod_price:"Price (₱)",prod_stock:"Stock",prod_desc:"Description",
    save:"Save",cancel:"Cancel",
    auth_login:"Login",auth_tab_login:"Login",auth_tab_register:"Register",
    auth_email:"Email",auth_password:"Password",auth_name:"Name",
    auth_role:"Want to be a seller?",auth_role_buyer:"Buyer only",auth_role_seller:"I want to sell",
    auth_submit_login:"Login",auth_submit_register:"Register",
    login_success:"Login successful!",register_success:"Registration successful!",
    login_error:"Wrong email or password",register_error:"Missing or invalid fields",
    email_taken:"Email already in use",
    reviews:"Reviews",write_review:"Write a review",
    your_rating:"Your rating",your_comment:"Your comment",
    submit_review:"Submit review",review_submitted:"Thanks for your review!",
    no_reviews:"No reviews yet. Be the first!",
    likes:"likes",reply:"reply",
    seller:"Seller",verified:"Verified",
    stock_left:"left",low_stock:"Low stock!",
    qty:"Qty",total:"Total",
    order_generated:"Order message generated!",order_copied:"Copied! Paste to channel.",
    please_login_first:"Please login first to order",
    please_save_address:"Please save your address first",
    confirm_delete:"Are you sure you want to delete?",
    deleted:"Deleted",
    fill_required:"Fill all required fields",
    invalid_price:"Invalid price",
    product_saved:"Product saved!",
    edit_product:"Edit",delete_product:"Delete",
    no_seller_access:"Seller account required for this",
    theme_light:"Light",theme_dark:"Dark",
    stock:"Stock",sold:"Sold",
    free_shipping:"Free shipping",
    official_store:"Official Store",
    days_ago:"days ago",hours_ago:"hours ago",just_now:"just now"
  },
  ceb: {
    splash_sub:"Commerce OS para sa Pilipinas",
    demo_banner:"DEMO PRODUCTS — Mga pananglitan lamang",
    guest:"Bisita",guest_role:"Wala'y login",
    nav_shop:"TINDA",nav_store:"Tindahan",nav_categories:"Kategoriya",nav_deals:"Mga Deal",
    nav_account:"AKAUNT",nav_cart:"Bakya",nav_orders:"Mga Order",nav_favorites:"Paborito",nav_address:"Address",
    nav_seller:"SELLER",nav_my_products:"Akong Produkto",nav_add_product:"Idugang",
    nav_more:"UBAN PA",nav_compliance:"Compliance",nav_about:"Bahin",
    search_ph:"Pangitaa ang produkto...",
    store_title:"Tindahan",store_sub:"Tan-awa ang mga produkto gikan sa lokal nga mga seller",
    categories_title:"Tanan nga Kategoriya",categories_sub:"I-explore sumala sa kategoriya",
    deals_title:"🔥 Mga Deal",deals_sub:"Mga produktong may diskwento",
    cart_title:"Bakya",cart_sub:"I-review ang imong order",cart_empty:"Walay sulod ang bakya.",
    cart_channel:"Channel sa Checkout",cart_payment:"Pamaagi sa Bayad",
    cart_generate:"Himoa ang Order Message",cart_copy:"I-copy ug I-send",
    orders_title:"Mga Order",orders_sub:"Imong kasaysayan sa order",orders_empty:"Wala pa kay order.",
    favorites_title:"❤️ Paborito",favorites_sub:"Mga produktong gi-save nimo",favorites_empty:"Wala pa kay gi-save.",
    address_title:"Address (Barangay Model)",address_sub:"I-save ang imong delivery address",
    address_name:"Tibuok Ngalan",address_phone:"Mobile Number",address_region:"Rehiyon",
    address_city:"Lungsod / Munisipyo",address_brgy:"Barangay (Importante!)",
    address_purok:"Purok / Kalsada",address_landmark:"Landmark",
    address_save:"I-save ang Address",address_saved:"Na-save na ang address!",
    address_required:"Palihug pun-a ang tanan nga required fields (*)",
    my_products_title:"Akong Produkto",my_products_sub:"I-manage ang imong mga listing",
    my_products_empty:"Wala pa kay produkto. Idugang karon!",
    add_product:"➕ Idugang",add_product_title:"Idugang ang Produkto",
    add_product_sub:"I-publish ang imong produkto sa ShopBridge",
    seller_required:"Kinahanglan og seller account",
    seller_required_text:"Mag-login isip seller o mag-register para makadugang og produkto.",
    start_adding:"Sugdan ang pagdugang",
    profile_title:"Akong Profile",profile_sub:"I-manage ang imong impormasyon",
    profile_photo_url:"Photo URL",profile_photo_hint:"I-paste ang URL sa imong hulagway",
    profile_phone:"Telepono",profile_bio:"Bio / Deskripsyon",
    save_profile:"I-save ang Profile",profile_saved:"Na-update ang profile!",
    logout:"Mag-logout",logout_confirm:"Sigurado ka ba nga gusto nimong mag-logout?",
    compliance_title:"Compliance (NPC & BIR)",compliance_sub:"Data Privacy Act 2012 (RA 10173) ug BIR receipt",
    compliance_npc_title:"NPC Compliance",compliance_npc_text:"Walay central database. Ang data sa customer locally processed ug ipadala lang sa seller.",
    compliance_bir_title:"BIR Receipt",compliance_bir_text:"Kada order may text-based receipt nga may Serial Number, Date, Items, Total.",
    compliance_privacy_title:"Zero-Knowledge Architecture",compliance_privacy_text:"Tanan nga data anaa ra sa imong device. Walay server, walay tracking.",
    about_title:"Bahin sa ShopBridge",about_sub:"Ang thesis ug vision sa platform",
    about_native_title:"Native Stack para sa Pilipinas",about_native_text:"Checkout via Messenger/Viber/SMS. Payment: COD + GCash/Maya. Logistics: J&T/Ninja Van/LBC.",
    about_lang_title:"Multi-Language Support",about_lang_text:"Buyer UI sa Filipino/Taglish. Seller/Contract sa English. Regional support para sa Cebuano.",
    about_gov_title:"Governance & Privacy",about_gov_text:"Compliant sa Data Privacy Act 2012 (RA 10173). Zero-knowledge architecture.",
    all_cat:"Tanan",cat_fashion:"Fashion",cat_food:"Pagkaon",cat_accessories:"Accessories",cat_home:"Home",cat_electronics:"Electronics",
    add_to_cart:"Idugang sa Cart",added_to_cart:"Gidugang sa bakya!",
    product_detail:"Detalye sa Produkto",
    prod_images:"Mga Hulagway (URL)",prod_images_hint:"Idugang og 1-6 ka hulagway. Una ang cover.",
    add_image:"Idugang ang hulagway",prod_video:"Video URL (opsyonal)",
    prod_name:"Ngalan sa Produkto",prod_category:"Kategoriya",
    prod_price:"Presyo (₱)",prod_stock:"Stock",prod_desc:"Deskripsyon",
    save:"I-save",cancel:"Kanselahon",
    auth_login:"Mag-login",auth_tab_login:"Login",auth_tab_register:"Mag-register",
    auth_email:"Email",auth_password:"Password",auth_name:"Ngalan",
    auth_role:"Gusto ka ba nga maging seller?",auth_role_buyer:"Buyer lang",auth_role_seller:"Gusto ko mag-sell",
    auth_submit_login:"Mag-login",auth_submit_register:"Mag-register",
    login_success:"Na-login na!",register_success:"Na-register na!",
    login_error:"Sayop ang email o password",register_error:"May kulang o sayop",
    email_taken:"Gigamit na kini nga email",
    reviews:"Mga Review",write_review:"Magsulat og review",
    your_rating:"Imong rating",your_comment:"Imong komento",
    submit_review:"I-submit ang review",review_submitted:"Salamat sa imong review!",
    no_reviews:"Wala pa'y review. Ikaw ang una!",
    likes:"gusto",reply:"tubag",
    seller:"Seller",verified:"Verified",
    stock_left:"nahibilin",low_stock:"Gamay na ang stock!",
    qty:"Dami",total:"Total",
    order_generated:"Nahimo na ang order message!",order_copied:"Na-copy na! I-paste sa channel.",
    please_login_first:"Mag-login una before mag-order",
    please_save_address:"I-save una ang imong address",
    confirm_delete:"Sigurado ka ba nga gusto nimong papason?",
    deleted:"Napapas na",
    fill_required:"Pun-a ang tanan nga required fields",
    invalid_price:"Sayop ang presyo",
    product_saved:"Na-save ang produkto!",
    edit_product:"I-edit",delete_product:"Papason",
    no_seller_access:"Kinahanglan og seller account para niini",
    theme_light:"Liwanag",theme_dark:"Ngitngit",
    stock:"Stock",sold:"Naibaligya",
    free_shipping:"Libreng shipping",
    official_store:"Opisyal nga Tindahan",
    days_ago:"ka adlaw ang nakalabay",hours_ago:"ka oras ang nakalabay",just_now:"karon lang"
  }
};

// ============ STATE ============
const LS = {
  lang:'sb_lang',theme:'sb_theme',cart:'sb_cart',address:'sb_address',
  users:'sb_users',currentUser:'sb_currentUser',orders:'sb_orders',favorites:'sb_favorites'
};
let state = {
  lang: localStorage.getItem(LS.lang) || 'fil',
  theme: localStorage.getItem(LS.theme) || 'light',
  cart: JSON.parse(localStorage.getItem(LS.cart) || '[]'),
  address: JSON.parse(localStorage.getItem(LS.address) || '{}'),
  users: JSON.parse(localStorage.getItem(LS.users) || '[]'),
  currentUser: JSON.parse(localStorage.getItem(LS.currentUser) || 'null'),
  orders: JSON.parse(localStorage.getItem(LS.orders) || '[]'),
  favorites: JSON.parse(localStorage.getItem(LS.favorites) || '[]'),
  currentCategory: 'all',
  searchTerm: '',
  pageHistory: ['store'],
  editingProductId: null,
  productImages: [],
  reviewRating: 0,
  selectedChannel: 'messenger'
};

// ============ DEMO DATA ============
const DEMO_SELLER = {id:'demo_seller',name:'ShopBridge Demo Store',email:'demo@shopbridge.ph',role:'seller',photo:'',bio:'Official demo store',phone:'+63 900 000 0000'};

const DEFAULT_CATALOG = [
  {id:1,name:"Barong Tagalog Premium",price:1500,oldPrice:2000,stock:10,category:"fashion",
   images:["https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=800","https://images.unsplash.com/photo-1507679799987-c73779587ccf?w=400","https://images.unsplash.com/photo-1617137968427-85924c800a22?w=400"],
   video:"",description:"Traditional Filipino formal shirt made from piña fiber. Perfect for weddings and formal events. Hand-woven by local artisans in the Philippines.\n\n• Material: 100% Piña fiber\n• Sizes: S, M, L, XL\n• Care: Dry clean only\n• Origin: Philippines",
   sellerId:'demo_seller',rating:4.8,reviewCount:24,sold:156,createdAt:Date.now()-86400000*5},
  {id:2,name:"Dried Mangoes Cebu (500g)",price:250,oldPrice:300,stock:50,category:"food",
   images:["https://images.unsplash.com/photo-1553279768-865429fa0078?w=800","https://images.unsplash.com/photo-1601493700631-2b16ec4b4716?w=400"],
   video:"",description:"Premium dried mangoes from Cebu. Sweet, chewy, and naturally preserved. A favorite Filipino snack worldwide.\n\n• Weight: 500g\n• No added sugar\n• Export quality\n• Shelf life: 12 months",
   sellerId:'demo_seller',rating:4.9,reviewCount:89,sold:423,createdAt:Date.now()-86400000*3},
  {id:3,name:"South Sea Pearl Earrings",price:450,oldPrice:0,stock:20,category:"accessories",
   images:["https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=800","https://images.unsplash.com/photo-1617038260897-41a1f14a8ca0?w=400","https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=400"],
   video:"",description:"South Sea pearl earrings from Palawan. Elegant and timeless. Perfect gift for special occasions.\n\n• Pearl size: 8-9mm\n• Metal: Sterling silver\n• Origin: Palawan, Philippines",
   sellerId:'demo_seller',rating:4.7,reviewCount:31,sold:78,createdAt:Date.now()-86400000*7},
  {id:4,name:"Banana Chips Crunchy (250g)",price:120,oldPrice:150,stock:100,category:"food",
   images:["https://images.unsplash.com/photo-1603569283847-aa295f0d016a?w=800"],
   video:"",description:"Crispy banana chips made from Saba bananas. Lightly sweetened and perfectly fried. A healthy snack option.\n\n• Weight: 250g\n• No preservatives\n• Gluten-free",
   sellerId:'demo_seller',rating:4.6,reviewCount:52,sold:289,createdAt:Date.now()-86400000*2},
  {id:5,name:"Abaca Woven Bag",price:800,oldPrice:1000,stock:15,category:"fashion",
   images:["https://images.unsplash.com/photo-1590874103328-eac38a683ce7?w=800","https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=400"],
   video:"",description:"Handwoven bag made from abaca fiber. Eco-friendly and durable. Supports local weavers in the Philippines.\n\n• Material: 100% Abaca\n• Size: 30x25x10 cm\n• Handmade in Bicol",
   sellerId:'demo_seller',rating:4.9,reviewCount:18,sold:45,createdAt:Date.now()-86400000*10},
  {id:6,name:"Capiz Shell Pendant Lamp",price:1200,oldPrice:1500,stock:8,category:"home",
   images:["https://images.unsplash.com/photo-1513506003901-1e6a229e2d15?w=800","https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=400"],
   video:"",description:"Decorative lamp made from capiz shells. Creates a warm, ambient glow. Handcrafted by Filipino artisans.\n\n• Diameter: 40 cm\n• Bulb: E27 (not included)\n• Handcrafted in Capiz",
   sellerId:'demo_seller',rating:4.8,reviewCount:12,sold:23,createdAt:Date.now()-86400000*15}
];

const DEFAULT_REVIEWS = {
  1:[
    {id:1,userId:'user1',userName:'Maria Santos',userPhoto:'',rating:5,text:'Ang ganda ng barong! Perfect for my wedding. Sulit na sulit!',date:Date.now()-86400000*2,likes:12},
    {id:2,userId:'user2',userName:'Jose Reyes',userPhoto:'',rating:5,text:'High quality piña fiber. Fast shipping from Manila.',date:Date.now()-86400000*1,likes:8},
    {id:3,userId:'user3',userName:'Ana Cruz',userPhoto:'',rating:4,text:'Maganda pero medyo malaki ang size. Order smaller size next time.',date:Date.now()-86400000*3,likes:5}
  ],
  2:[
    {id:4,userId:'user4',userName:'Pedro Lim',userPhoto:'',rating:5,text:'Best dried mangoes! Authentic Cebu taste.',date:Date.now()-86400000*1,likes:24}
  ]
};

// Initialize demo data
function initDemoData(){
  if(!localStorage.getItem(LS.users)){
    const users = [DEMO_SELLER];
    localStorage.setItem(LS.users, JSON.stringify(users));
    state.users = users;
  }
  if(!localStorage.getItem('sb_catalog')){
    localStorage.setItem('sb_catalog', JSON.stringify(DEFAULT_CATALOG));
  }
  if(!localStorage.getItem('sb_reviews')){
    localStorage.setItem('sb_reviews', JSON.stringify(DEFAULT_REVIEWS));
  }
}

// ============ UTILS ============
const t = k => I18N[state.lang][k] || I18N.en[k] || k;
const formatPHP = n => '₱' + Number(n).toLocaleString('en-PH',{minimumFractionDigits:2,maximumFractionDigits:2});
const save = (k,v) => localStorage.setItem(k, JSON.stringify(v));
const load = k => JSON.parse(localStorage.getItem(k) || 'null');

function showToast(msg, type='success'){
  const c = document.getElementById('toast-container');
  const el = document.createElement('div');
  el.className = `toast ${type}`;
  const icons = {success:'✅',error:'❌',warning:'⚠️',info:'ℹ️'};
  el.innerHTML = `<span>${icons[type]||'ℹ️'}</span><span>${msg}</span>`;
  c.appendChild(el);
  setTimeout(()=>{el.style.opacity='0';el.style.transform='translateX(100%)';setTimeout(()=>el.remove(),300)},3000);
}

function timeAgo(ts){
  const diff = Date.now() - ts;
  const mins = Math.floor(diff/60000);
  const hrs = Math.floor(diff/3600000);
  const days = Math.floor(diff/86400000);
  if(days>0) return `${days} ${t('days_ago')}`;
  if(hrs>0) return `${hrs} ${t('hours_ago')}`;
  return t('just_now');
}

function getCatalog(){ return JSON.parse(localStorage.getItem('sb_catalog') || '[]'); }
function saveCatalog(c){ localStorage.setItem('sb_catalog', JSON.stringify(c)); }
function getReviews(){ return JSON.parse(localStorage.getItem('sb_reviews') || '{}'); }
function saveReviews(r){ localStorage.setItem('sb_reviews', JSON.stringify(r)); }

// ============ NAVIGATION ============
function navigateTo(page, pushHistory=true){
  if(pushHistory && state.pageHistory[state.pageHistory.length-1] !== page){
    state.pageHistory.push(page);
  }
  document.querySelectorAll('.page').forEach(p=>p.classList.remove('active'));
  document.querySelectorAll('.nav-item').forEach(n=>n.classList.remove('active'));
  const target = document.getElementById(`page-${page}`);
  if(target) target.classList.add('active');
  const navItem = document.querySelector(`[data-page="${page}"]`);
  if(navItem) navItem.classList.add('active');
  document.getElementById('backBtn').classList.toggle('show', state.pageHistory.length > 1 && page !== 'store');
  closeSidebar();
  window.scrollTo({top:0,behavior:'smooth'});
  // Page-specific renders
  if(page==='store') renderProducts();
  if(page==='categories') renderCategories();
  if(page==='deals') renderDeals();
  if(page==='cart') renderCart();
  if(page==='orders') renderOrders();
  if(page==='favorites') renderFavorites();
  if(page==='my-products') renderMyProducts();
  if(page==='profile') renderProfile();
}

function goBack(){
  if(state.pageHistory.length > 1){
    state.pageHistory.pop();
    const prev = state.pageHistory[state.pageHistory.length-1];
    navigateTo(prev, false);
  } else {
    navigateTo('store', false);
  }
}

function openSidebar(){
  document.getElementById('sidebar').classList.add('open');
  document.getElementById('overlay').classList.add('show');
  document.getElementById('menuBtn').classList.add('active');
  updateSidebarUser();
}
function closeSidebar(){
  document.getElementById('sidebar').classList.remove('open');
  document.getElementById('overlay').classList.remove('show');
  document.getElementById('menuBtn').classList.remove('active');
}

function updateSidebarUser(){
  const u = state.currentUser;
  document.getElementById('sidebarUserName').textContent = u ? u.name : t('guest');
  document.getElementById('sidebarUserRole').textContent = u ? (u.role==='seller'?t('seller'):'Buyer') : t('guest_role');
  const imgEl = document.getElementById('sidebarUserImg');
  if(u && u.photo){
    imgEl.innerHTML = `<img src="${u.photo}" alt="">`;
  } else {
    imgEl.textContent = u ? u.name.charAt(0).toUpperCase() : '?';
  }
}

// ============ PRODUCTS ============
function renderProducts(){
  const grid = document.getElementById('productGrid');
  const cats = document.getElementById('categories');
  const catalog = getCatalog();
  const cats_list = ['all','fashion','food','accessories','home','electronics'];
  cats.innerHTML = cats_list.map(c=>`<div class="cat-pill ${state.currentCategory===c?'active':''}" data-cat="${c}">${t('cat_'+(c==='all'?'all':c))}</div>`).join('');
  cats.querySelectorAll('.cat-pill').forEach(p=>p.addEventListener('click',()=>{state.currentCategory=p.dataset.cat;renderProducts();}));
  
  let filtered = catalog;
  if(state.currentCategory!=='all') filtered = filtered.filter(p=>p.category===state.currentCategory);
  if(state.searchTerm) filtered = filtered.filter(p=>p.name.toLowerCase().includes(state.searchTerm.toLowerCase()));
  
  if(filtered.length===0){
    grid.innerHTML = `<div class="empty-state" style="grid-column:1/-1"><div class="empty-icon">🔍</div><div class="empty-text">Walang nakitang produkto</div></div>`;
    return;
  }
  grid.innerHTML = filtered.map(p=>{
    const reviews = getReviews();
    const prodReviews = reviews[p.id] || [];
    const avgRating = prodReviews.length ? (prodReviews.reduce((s,r)=>s+r.rating,0)/prodReviews.length).toFixed(1) : (p.rating||0);
    return `
    <div class="product-card" data-id="${p.id}">
      <div class="product-img-wrap">
        <img class="product-img" src="${p.images[0]}" alt="${p.name}" onerror="this.src='data:image/svg+xml,<svg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 100 100%22><rect width=%22100%22 height=%22100%22 fill=%22%236366f1%22/><text x=%2250%22 y=%2260%22 font-size=%2240%22 text-anchor=%22middle%22>📦</text></svg>'">
        ${p.oldPrice?`<div class="product-badge">-${Math.round((1-p.price/p.oldPrice)*100)}%</div>`:''}
      </div>
      <div class="product-info">
        <div class="product-name">${p.name}</div>
        <div class="product-price">${formatPHP(p.price)}${p.oldPrice?`<span style="font-size:11px;color:var(--text-3);text-decoration:line-through;margin-left:6px;font-weight:500">${formatPHP(p.oldPrice)}</span>`:''}</div>
        <div class="product-rating">${'★'.repeat(Math.round(avgRating))}${'☆'.repeat(5-Math.round(avgRating))} <span>(${prodReviews.length||p.reviewCount||0})</span></div>
        <div class="product-seller">${t('free_shipping')} • ${t('sold')}: ${p.sold||0}</div>
        <button class="add-btn" data-add="${p.id}">${t('add_to_cart')}</button>
      </div>
    </div>`;
  }).join('');
  grid.querySelectorAll('[data-add]').forEach(b=>b.addEventListener('click',e=>{e.stopPropagation();addToCart(+b.dataset.add);}));
  grid.querySelectorAll('.product-card').forEach(c=>c.addEventListener('click',()=>openProductDetail(+c.dataset.id)));
}

function renderCategories(){
  const grid = document.getElementById('catGrid');
  const catalog = getCatalog();
  const cats = ['fashion','food','accessories','home','electronics'];
  grid.innerHTML = cats.map(cat=>{
    const items = catalog.filter(p=>p.category===cat);
    return `<div class="card" style="cursor:pointer" data-cat="${cat}">
      <div style="font-size:32px;margin-bottom:8px">${{fashion:'👔',food:'🥭',accessories:'💎',home:'💡',electronics:'📱'}[cat]}</div>
      <div style="font-weight:800;font-size:16px;margin-bottom:4px">${t('cat_'+cat)}</div>
      <div style="font-size:12px;color:var(--text-3)">${items.length} products</div>
    </div>`;
  }).join('');
  grid.querySelectorAll('.card').forEach(c=>c.addEventListener('click',()=>{state.currentCategory=c.dataset.cat;navigateTo('store');}));
}

function renderDeals(){
  const grid = document.getElementById('dealsGrid');
  const catalog = getCatalog().filter(p=>p.oldPrice && p.oldPrice > p.price);
  if(catalog.length===0){grid.innerHTML=`<div class="empty-state" style="grid-column:1/-1"><div class="empty-icon">🔥</div><div class="empty-text">Walang deal ngayon</div></div>`;return;}
  grid.innerHTML = catalog.map(p=>renderProductCard(p)).join('');
  attachProductCardEvents(grid);
}

function renderProductCard(p){
  const reviews = getReviews();
  const prodReviews = reviews[p.id] || [];
  const avgRating = prodReviews.length ? (prodReviews.reduce((s,r)=>s+r.rating,0)/prodReviews.length).toFixed(1) : (p.rating||0);
  return `
  <div class="product-card" data-id="${p.id}">
    <div class="product-img-wrap">
      <img class="product-img" src="${p.images[0]}" alt="${p.name}" onerror="this.src='data:image/svg+xml,<svg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 100 100%22><rect width=%22100%22 height=%22100%22 fill=%22%236366f1%22/><text x=%2250%22 y=%2260%22 font-size=%2240%22 text-anchor=%22middle%22>📦</text></svg>'">
      ${p.oldPrice?`<div class="product-badge">-${Math.round((1-p.price/p.oldPrice)*100)}%</div>`:''}
    </div>
    <div class="product-info">
      <div class="product-name">${p.name}</div>
      <div class="product-price">${formatPHP(p.price)}${p.oldPrice?`<span style="font-size:11px;color:var(--text-3);text-decoration:line-through;margin-left:6px;font-weight:500">${formatPHP(p.oldPrice)}</span>`:''}</div>
      <div class="product-rating">${'★'.repeat(Math.round(avgRating))}${'☆'.repeat(5-Math.round(avgRating))} <span>(${prodReviews.length||p.reviewCount||0})</span></div>
      <div class="product-seller">${t('free_shipping')} • ${t('sold')}: ${p.sold||0}</div>
      <button class="add-btn" data-add="${p.id}">${t('add_to_cart')}</button>
    </div>
  </div>`;
}

function attachProductCardEvents(grid){
  grid.querySelectorAll('[data-add]').forEach(b=>b.addEventListener('click',e=>{e.stopPropagation();addToCart(+b.dataset.add);}));
  grid.querySelectorAll('.product-card').forEach(c=>c.addEventListener('click',()=>openProductDetail(+c.dataset.id)));
}

// ============ PRODUCT DETAIL ============
function openProductDetail(id){
  const catalog = getCatalog();
  const p = catalog.find(x=>x.id===id);
  if(!p) return;
  const reviews = getReviews();
  const prodReviews = reviews[p.id] || [];
  const avgRating = prodReviews.length ? (prodReviews.reduce((s,r)=>s+r.rating,0)/prodReviews.length).toFixed(1) : (p.rating||0);
  const seller = state.users.find(u=>u.id===p.sellerId) || DEMO_SELLER;
  
  // Rating distribution
  const dist = [5,4,3,2,1].map(n=>prodReviews.filter(r=>r.rating===n).length);
  const maxDist = Math.max(...dist, 1);
  
  const body = document.getElementById('productModalBody');
  body.innerHTML = `
    <div class="product-detail">
      <div>
        <div class="pd-gallery">
          <img class="pd-main-img" id="pdMainImg" src="${p.images[0]}" alt="${p.name}">
          ${p.video?`<video class="pd-video" controls style="margin-top:8px"><source src="${p.video}"></video>`:''}
          <div class="pd-thumbs">
            ${p.images.map((img,i)=>`<div class="pd-thumb ${i===0?'active':''}" data-img="${img}"><img src="${img}" alt=""></div>`).join('')}
          </div>
        </div>
        <div class="reviews-section">
          <div class="reviews-head">
            <div class="reviews-title">${t('reviews')} (${prodReviews.length})</div>
          </div>
          <div class="reviews-summary">
            <div class="reviews-avg">
              <div class="reviews-avg-num">${avgRating}</div>
              <div class="reviews-avg-stars">${'★'.repeat(Math.round(avgRating))}${'☆'.repeat(5-Math.round(avgRating))}</div>
              <div class="reviews-avg-count">${prodReviews.length} ${t('reviews').toLowerCase()}</div>
            </div>
            <div class="reviews-bars">
              ${[5,4,3,2,1].map((n,i)=>`
                <div class="review-bar-row">
                  <div class="review-bar-label">${n}★</div>
                  <div class="review-bar-track"><div class="review-bar-fill" style="width:${(dist[i]/maxDist)*100}%"></div></div>
                  <div class="review-bar-count">${dist[i]}</div>
                </div>
              `).join('')}
            </div>
          </div>
          <div id="reviewsList">
            ${prodReviews.length===0?`<div class="empty-state" style="padding:20px"><div class="empty-text">${t('no_reviews')}</div></div>`:
              prodReviews.map(r=>`
                <div class="review-item">
                  <div class="review-head">
                    <div class="review-user-img">${r.userPhoto?`<img src="${r.userPhoto}">`:r.userName.charAt(0).toUpperCase()}</div>
                    <div class="review-user-name">${r.userName}</div>
                    <div class="review-date">${timeAgo(r.date)}</div>
                  </div>
                  <div class="review-stars">${'★'.repeat(r.rating)}${'☆'.repeat(5-r.rating)}</div>
                  <div class="review-text">${r.text}</div>
                  <div class="review-actions">
                    <div class="review-action" data-like="${r.id}">👍 ${r.likes||0} ${t('likes')}</div>
                  </div>
                </div>
              `).join('')}
          </div>
          ${state.currentUser?`
            <div class="review-form">
              <div class="review-form-title">${t('write_review')}</div>
              <div class="review-stars-input" id="reviewStarsInput">
                ${[1,2,3,4,5].map(n=>`<span data-star="${n}">★</span>`).join('')}
              </div>
              <textarea class="form-textarea" id="reviewText" placeholder="${t('your_comment')}" style="min-height:70px"></textarea>
              <button class="btn btn-primary btn-block mt-2" id="submitReviewBtn">${t('submit_review')}</button>
            </div>
          `:`<div class="info-box info"><div class="info-box-text">${t('please_login_first')}</div></div>`}
        </div>
      </div>
      <div>
        <div class="pd-info">
          <h2 class="pd-title">${p.name}</h2>
          <div class="pd-rating">
            <div class="pd-stars">${'★'.repeat(Math.round(avgRating))}${'☆'.repeat(5-Math.round(avgRating))}</div>
            <span>${avgRating}</span>
            <span class="pd-rating-count">(${prodReviews.length||p.reviewCount||0} ${t('reviews').toLowerCase()})</span>
            <span class="pd-rating-count">• ${t('sold')}: ${p.sold||0}</span>
          </div>
          <div class="pd-price">${formatPHP(p.price)}${p.oldPrice?`<span class="pd-price-old">${formatPHP(p.oldPrice)}</span>`:''}</div>
          <div class="pd-seller">
            <div class="pd-seller-img">${seller.photo?`<img src="${seller.photo}">`:seller.name.charAt(0).toUpperCase()}</div>
            <div style="flex:1">
              <div class="pd-seller-name">${seller.name}</div>
              <div class="pd-seller-badge">✓ ${t('verified')} • ${t('official_store')}</div>
            </div>
          </div>
          <div class="pd-desc">${p.description||''}</div>
          <div class="pd-stock ${p.stock<10?'low':''}">${t('stock')}: ${p.stock} ${t('stock_left')} ${p.stock<10?'• ⚠️ '+t('low_stock'):''}</div>
          <div class="pd-qty">
            <div class="pd-qty-label">${t('qty')}:</div>
            <div class="pd-qty-ctrl">
              <button class="pd-qty-btn" id="qtyDec">−</button>
              <div class="pd-qty-val" id="qtyVal">1</div>
              <button class="pd-qty-btn" id="qtyInc">+</button>
            </div>
          </div>
          <div class="pd-actions">
            <button class="btn btn-primary" id="pdAddCart">${t('add_to_cart')}</button>
            <button class="btn btn-secondary" id="pdFav">${state.favorites.includes(p.id)?'❤️':'🤍'}</button>
          </div>
        </div>
      </div>
    </div>
  `;
  
  // Gallery thumbs
  body.querySelectorAll('.pd-thumb').forEach(th=>th.addEventListener('click',()=>{
    body.querySelectorAll('.pd-thumb').forEach(t2=>t2.classList.remove('active'));
    th.classList.add('active');
    document.getElementById('pdMainImg').src = th.dataset.img;
  }));
  
  // Qty
  let qty = 1;
  body.querySelector('#qtyDec').addEventListener('click',()=>{if(qty>1){qty--;body.querySelector('#qtyVal').textContent=qty;}});
  body.querySelector('#qtyInc').addEventListener('click',()=>{if(qty<p.stock){qty++;body.querySelector('#qtyVal').textContent=qty;}});
  
  // Add to cart
  body.querySelector('#pdAddCart').addEventListener('click',()=>{
    for(let i=0;i<qty;i++) addToCart(p.id, true);
    showToast(`${qty}x ${p.name} - ${t('added_to_cart')}`);
    closeModal('productModal');
  });
  
  // Favorite
  body.querySelector('#pdFav').addEventListener('click',()=>{
    toggleFavorite(p.id);
    body.querySelector('#pdFav').textContent = state.favorites.includes(p.id)?'❤️':'🤍';
  });
  
  // Review stars
  state.reviewRating = 0;
  body.querySelectorAll('#reviewStarsInput span').forEach(s=>{
    s.addEventListener('click',()=>{
      state.reviewRating = +s.dataset.star;
      body.querySelectorAll('#reviewStarsInput span').forEach((s2,i)=>{
        s2.classList.toggle('active', i < state.reviewRating);
      });
    });
  });
  
  // Submit review
  const submitBtn = body.querySelector('#submitReviewBtn');
  if(submitBtn){
    submitBtn.addEventListener('click',()=>{
      if(state.reviewRating===0){showToast('Pumili ng rating','warning');return;}
      const text = body.querySelector('#reviewText').value.trim();
      if(!text){showToast('Magsulat ng komento','warning');return;}
      const allReviews = getReviews();
      if(!allReviews[p.id]) allReviews[p.id] = [];
      allReviews[p.id].unshift({
        id: Date.now(),
        userId: state.currentUser.id,
        userName: state.currentUser.name,
        userPhoto: state.currentUser.photo||'',
        rating: state.reviewRating,
        text: text,
        date: Date.now(),
        likes: 0
      });
      saveReviews(allReviews);
      showToast(t('review_submitted'));
      openProductDetail(p.id); // Refresh
    });
  }
  
  // Like reviews
  body.querySelectorAll('[data-like]').forEach(btn=>{
    btn.addEventListener('click',()=>{
      const rid = +btn.dataset.like;
      const allReviews = getReviews();
      const rev = allReviews[p.id]?.find(r=>r.id===rid);
      if(rev){rev.likes=(rev.likes||0)+1;saveReviews(allReviews);btn.textContent=`👍 ${rev.likes} ${t('likes')}`;}
    });
  });
  
  document.getElementById('productModal').classList.add('active');
  document.body.style.overflow = 'hidden';
}

function closeModal(id){
  document.getElementById(id).classList.remove('active');
  document.body.style.overflow = '';
}

// ============ CART ============
window.addToCart = (id, silent=false) => {
  const catalog = getCatalog();
  const p = catalog.find(x=>x.id===id);
  if(!p) return;
  const existing = state.cart.find(i=>i.id===id);
  if(existing) existing.qty++;
  else state.cart.push({...p, qty:1, images:p.images, sellerId:p.sellerId});
  save(LS.cart, state.cart);
  updateCartBadge();
  if(!silent) showToast(t('added_to_cart'));
};

function updateCartBadge(){
  const total = state.cart.reduce((s,i)=>s+i.qty,0);
  document.getElementById('cartCount').textContent = total;
}

function renderCart(){
  const container = document.getElementById('cartItems');
  const totalEl = document.getElementById('cartTotal');
  const checkoutCard = document.getElementById('checkoutCard');
  if(state.cart.length===0){
    container.innerHTML = `<div class="empty-state"><div class="empty-icon">🛒</div><div class="empty-text">${t('cart_empty')}</div></div>`;
    totalEl.textContent = formatPHP(0);
    checkoutCard.style.display = 'none';
    return;
  }
  checkoutCard.style.display = 'block';
  let total = 0;
  container.innerHTML = state.cart.map(item=>{
    const sub = item.price * item.qty;
    total += sub;
    return `
    <div class="cart-item">
      <div class="cart-item-img"><img src="${item.images[0]}" alt="${item.name}"></div>
      <div class="cart-item-info">
        <div class="cart-item-name">${item.name}</div>
        <div class="cart-item-price">${formatPHP(sub)}</div>
        <div class="cart-item-qty">
          <button data-dec="${item.id}">−</button>
          <span>${item.qty}</span>
          <button data-inc="${item.id}">+</button>
        </div>
        <div class="cart-item-remove" data-rm="${item.id}">${t('delete_product')}</div>
      </div>
    </div>`;
  }).join('');
  totalEl.textContent = formatPHP(total);
  container.querySelectorAll('[data-dec]').forEach(b=>b.addEventListener('click',()=>updateQty(+b.dataset.dec,-1)));
  container.querySelectorAll('[data-inc]').forEach(b=>b.addEventListener('click',()=>updateQty(+b.dataset.inc,1)));
  container.querySelectorAll('[data-rm]').forEach(b=>b.addEventListener('click',()=>removeFromCart(+b.dataset.rm)));
}

window.updateQty = (id, delta) => {
  const item = state.cart.find(i=>i.id===id);
  if(!item) return;
  item.qty += delta;
  if(item.qty<=0) state.cart = state.cart.filter(i=>i.id!==id);
  save(LS.cart, state.cart);
  updateCartBadge();
  renderCart();
};

window.removeFromCart = id => {
  if(!confirm(t('confirm_delete'))) return;
  state.cart = state.cart.filter(i=>i.id!==id);
  save(LS.cart, state.cart);
  updateCartBadge();
  renderCart();
  showToast(t('deleted'));
};

// Checkout
document.getElementById('generateOrder').addEventListener('click',()=>{
  if(state.cart.length===0) return showToast(t('cart_empty'),'warning');
  if(!state.currentUser){showToast(t('please_login_first'),'error');navigateTo('profile');return;}
  if(!state.address.name || !state.address.brgy){showToast(t('please_save_address'),'error');navigateTo('address');return;}
  
  const channel = state.selectedChannel;
  const payment = document.getElementById('paymentMethod').value;
  const total = state.cart.reduce((s,i)=>s+(i.price*i.qty),0);
  const serial = 'SB-'+Date.now().toString(36).toUpperCase();
  const date = new Date().toLocaleString('en-PH');
  
  let msg = `🛍️ NEW ORDER\nSerial: ${serial}\nDate: ${date}\n\nITEMS:\n`;
  state.cart.forEach(i=>{msg+=`• ${i.qty}x ${i.name} - ${formatPHP(i.price*i.qty)}\n`;});
  msg += `\nTOTAL: ${formatPHP(total)}\nPAYMENT: ${payment.toUpperCase()}\nCHANNEL: ${channel.toUpperCase()}\n\nDELIVERY ADDRESS:\n${state.address.name}\n${state.address.phone}\n${state.address.brgy}, ${state.address.purok}\n${state.address.city}, ${state.address.region}\nLandmark: ${state.address.landmark}\n\n[ShopBridge v2]`;
  
  // Save order
  const order = {id:serial,date:Date.now(),items:[...state.cart],total,payment,channel,address:{...state.address},status:'pending'};
  state.orders.unshift(order);
  save(LS.orders, state.orders);
  
  // Clear cart
  state.cart = [];
  save(LS.cart, state.cart);
  updateCartBadge();
  
  document.getElementById('orderPreview').textContent = msg;
  document.getElementById('orderPreview').style.display = 'block';
  document.getElementById('copyOrder').style.display = 'block';
  showToast(t('order_generated'));
  renderCart();
});

document.getElementById('copyOrder').addEventListener('click',()=>{
  const msg = document.getElementById('orderPreview').textContent;
  navigator.clipboard.writeText(msg).then(()=>{
    showToast(t('order_copied'));
    if(state.selectedChannel==='messenger') window.open('https://m.me/','_blank');
    else if(state.selectedChannel==='viber') window.open('viber://','_blank');
    else if(state.selectedChannel==='sms') window.open('sms:','_blank');
  });
});

document.querySelectorAll('.channel-opt').forEach(opt=>{
  opt.addEventListener('click',()=>{
    document.querySelectorAll('.channel-opt').forEach(o=>o.classList.remove('selected'));
    opt.classList.add('selected');
    state.selectedChannel = opt.dataset.channel;
  });
});

// ============ ORDERS ============
function renderOrders(){
  const list = document.getElementById('ordersList');
  if(state.orders.length===0){list.innerHTML=`<div class="empty-state"><div class="empty-icon">📦</div><div class="empty-text">${t('orders_empty')}</div></div>`;return;}
  list.innerHTML = state.orders.map(o=>`
    <div class="card">
      <div class="flex justify-between items-center mb-2">
        <div style="font-weight:800;font-size:14px">#${o.id}</div>
        <div style="font-size:11px;color:var(--text-3)">${new Date(o.date).toLocaleDateString()}</div>
      </div>
      <div style="font-size:12px;color:var(--text-2);margin-bottom:8px">${o.items.length} items • ${o.channel.toUpperCase()} • ${o.payment.toUpperCase()}</div>
      <div style="font-size:18px;font-weight:900;color:var(--success)">${formatPHP(o.total)}</div>
      <div style="margin-top:8px;font-size:11px;color:var(--text-3)">Status: ${o.status}</div>
    </div>
  `).join('');
}

// ============ FAVORITES ============
function toggleFavorite(id){
  const idx = state.favorites.indexOf(id);
  if(idx>=0) state.favorites.splice(idx,1);
  else state.favorites.push(id);
  save(LS.favorites, state.favorites);
}

function renderFavorites(){
  const grid = document.getElementById('favGrid');
  const catalog = getCatalog();
  const favs = catalog.filter(p=>state.favorites.includes(p.id));
  if(favs.length===0){grid.innerHTML=`<div class="empty-state" style="grid-column:1/-1"><div class="empty-icon">❤️</div><div class="empty-text">${t('favorites_empty')}</div></div>`;return;}
  grid.innerHTML = favs.map(p=>renderProductCard(p)).join('');
  attachProductCardEvents(grid);
}

// ============ ADDRESS ============
document.getElementById('saveAddress').addEventListener('click',()=>{
  const addr = {
    name:document.getElementById('addrName').value.trim(),
    phone:document.getElementById('addrPhone').value.trim(),
    region:document.getElementById('addrRegion').value.trim(),
    city:document.getElementById('addrCity').value.trim(),
    brgy:document.getElementById('addrBrgy').value.trim(),
    purok:document.getElementById('addrPurok').value.trim(),
    landmark:document.getElementById('addrLandmark').value.trim()
  };
  if(!addr.name||!addr.phone||!addr.brgy||!addr.city) return showToast(t('address_required'),'error');
  state.address = addr;
  save(LS.address, addr);
  showToast(t('address_saved'));
});

function loadAddressForm(){
  const a = state.address;
  if(a.name) document.getElementById('addrName').value = a.name;
  if(a.phone) document.getElementById('addrPhone').value = a.phone;
  if(a.region) document.getElementById('addrRegion').value = a.region;
  if(a.city) document.getElementById('addrCity').value = a.city;
  if(a.brgy) document.getElementById('addrBrgy').value = a.brgy;
  if(a.purok) document.getElementById('addrPurok').value = a.purok;
  if(a.landmark) document.getElementById('addrLandmark').value = a.landmark;
}

// ============ SELLER: MY PRODUCTS ============
function renderMyProducts(){
  const list = document.getElementById('myProductsList');
  if(!state.currentUser){list.innerHTML=`<div class="info-box warning"><div class="info-box-text">${t('please_login_first')}</div></div>`;return;}
  if(state.currentUser.role!=='seller'){list.innerHTML=`<div class="info-box warning"><div class="info-box-text">${t('no_seller_access')}</div></div>`;return;}
  const catalog = getCatalog();
  const mine = catalog.filter(p=>p.sellerId===state.currentUser.id);
  if(mine.length===0){list.innerHTML=`<div class="empty-state"><div class="empty-icon">📋</div><div class="empty-text">${t('my_products_empty')}</div></div>`;return;}
  list.innerHTML = mine.map(p=>`
    <div class="card flex gap-3 items-center">
      <img src="${p.images[0]}" style="width:70px;height:70px;border-radius:10px;object-fit:cover;flex-shrink:0">
      <div style="flex:1;min-width:0">
        <div style="font-weight:700;font-size:14px;margin-bottom:4px">${p.name}</div>
        <div style="color:var(--primary);font-weight:900;font-size:15px">${formatPHP(p.price)}</div>
        <div style="font-size:11px;color:var(--text-3)">${t('stock')}: ${p.stock} • ${t('sold')}: ${p.sold||0}</div>
      </div>
      <div style="display:flex;flex-direction:column;gap:6px">
        <button class="btn btn-secondary btn-sm" data-edit="${p.id}">${t('edit_product')}</button>
        <button class="btn btn-danger btn-sm" data-del="${p.id}">${t('delete_product')}</button>
      </div>
    </div>
  `).join('');
  list.querySelectorAll('[data-edit]').forEach(b=>b.addEventListener('click',()=>openProductForm(+b.dataset.edit)));
  list.querySelectorAll('[data-del]').forEach(b=>b.addEventListener('click',()=>{
    if(!confirm(t('confirm_delete'))) return;
    const id = +b.dataset.del;
    saveCatalog(getCatalog().filter(p=>p.id!==id));
    showToast(t('deleted'));
    renderMyProducts();
  }));
}

document.getElementById('addProductBtn').addEventListener('click',()=>openProductForm());
document.getElementById('openAddProduct').addEventListener('click',()=>{
  if(!state.currentUser){showToast(t('please_login_first'),'error');navigateTo('profile');return;}
  if(state.currentUser.role!=='seller'){showToast(t('no_seller_access'),'error');navigateTo('profile');return;}
  openProductForm();
});

function openProductForm(editId=null){
  state.editingProductId = editId;
  state.productImages = [];
  document.getElementById('productFormTitle').textContent = editId ? t('edit_product') : t('add_product_title');
  document.getElementById('prodFormError').classList.remove('show');
  
  if(editId){
    const p = getCatalog().find(x=>x.id===editId);
    if(p){
      document.getElementById('prodName').value = p.name;
      document.getElementById('prodCategory').value = p.category;
      document.getElementById('prodPrice').value = p.price;
      document.getElementById('prodStock').value = p.stock;
      document.getElementById('prodDesc').value = p.description||'';
      document.getElementById('prodVideo').value = p.video||'';
      state.productImages = [...p.images];
    }
  } else {
    document.getElementById('prodName').value = '';
    document.getElementById('prodPrice').value = '';
    document.getElementById('prodStock').value = '';
    document.getElementById('prodDesc').value = '';
    document.getElementById('prodVideo').value = '';
  }
  renderImageGrid();
  document.getElementById('productFormModal').classList.add('active');
}

function renderImageGrid(){
  const grid = document.getElementById('imgGrid');
  grid.innerHTML = state.productImages.map((url,i)=>`
    <div class="img-upload-box has-img">
      <img src="${url}" alt="">
      <div class="remove" data-rm="${i}">✕</div>
    </div>
  `).join('') + (state.productImages.length<6?`<div class="img-upload-box" id="imgUploadTrigger">+</div>`:'');
  grid.querySelectorAll('[data-rm]').forEach(b=>b.addEventListener('click',e=>{
    e.stopPropagation();
    state.productImages.splice(+b.dataset.rm,1);
    renderImageGrid();
  }));
  const trigger = grid.querySelector('#imgUploadTrigger');
  if(trigger) trigger.addEventListener('click',()=>{
    const url = document.getElementById('imgUrlInput').value.trim();
    if(!url) return showToast('Ilagay ang URL ng larawan','warning');
    state.productImages.push(url);
    document.getElementById('imgUrlInput').value = '';
    renderImageGrid();
  });
}

document.getElementById('saveProductBtn').addEventListener('click',()=>{
  const name = document.getElementById('prodName').value.trim();
  const category = document.getElementById('prodCategory').value;
  const price = parseFloat(document.getElementById('prodPrice').value);
  const stock = parseInt(document.getElementById('prodStock').value);
  const desc = document.getElementById('prodDesc').value.trim();
  const video = document.getElementById('prodVideo').value.trim();
  const errEl = document.getElementById('prodFormError');
  
  if(!name||!category||isNaN(price)||price<=0||isNaN(stock)||stock<0||!desc){
    errEl.textContent = t('fill_required');errEl.classList.add('show');return;
  }
  if(state.productImages.length===0){
    errEl.textContent = 'Magdagdag ng kahit 1 na larawan';errEl.classList.add('show');return;
  }
  
  const catalog = getCatalog();
  if(state.editingProductId){
    const idx = catalog.findIndex(p=>p.id===state.editingProductId);
    if(idx>=0){
      catalog[idx] = {...catalog[idx], name, category, price, stock, description:desc, video, images:[...state.productImages]};
    }
  } else {
    catalog.push({
      id: Date.now(),
      name, category, price, oldPrice:0, stock, description:desc, video,
      images:[...state.productImages],
      sellerId: state.currentUser.id,
      rating:0, reviewCount:0, sold:0,
      createdAt: Date.now()
    });
  }
  saveCatalog(catalog);
  closeModal('productFormModal');
  showToast(t('product_saved'));
  renderMyProducts();
  navigateTo('my-products');
});

// ============ PROFILE ============
function renderProfile(){
  if(!state.currentUser){
    document.getElementById('profileImg').textContent = '?';
    document.getElementById('profileName').textContent = t('guest');
    document.getElementById('profileEmail').textContent = '';
    document.getElementById('profileRole').textContent = t('guest_role');
    document.getElementById('profilePhotoUrl').value = '';
    document.getElementById('profilePhone').value = '';
    document.getElementById('profileBio').value = '';
    document.getElementById('logoutBtn').style.display = 'none';
