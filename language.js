(() => {
  "use strict";

  const translations = {
    "FUSION — Beyond Ordinary": "FUSION — خارج المألوف",
    "Shop FUSION | Clothing, Accessories & Lifestyle": "متجر FUSION | أزياء وإكسسوارات وأسلوب حياة",
    "YOUR STYLE. YOUR RULES.": "أسلوبك. اختياراتك.",
    "WELCOME TO FUSION.": "مرحبًا بك في FUSION.",
    "Categories": "التصنيفات",
    "Featured": "مختاراتنا",
    "Our idea": "فكرتنا",
    "My account": "حسابي",
    "A different kind of everyday": "تفاصيل يومية بطابع مختلف",
    "BEYOND": "أبعد من",
    "ORDINARY.": "المألوف.",
    "Clothing, accessories and lifestyle pieces — brought together in one place. Explore the mix, find your direction, and make it yours.": "أزياء وإكسسوارات وقطع لنمط الحياة، تجمعها FUSION في مكان واحد. اكتشف التنوّع واختر ما يعبر عنك.",
    "Explore the collection": "اكتشف المجموعة",
    "Discover FUSION": "اكتشف FUSION",
    "THE NEXT CHAPTER": "الفصل القادم",
    "FUSION / NEW COLLECTION": "FUSION / المجموعة الجديدة",
    "COMING": "قريبًا",
    "SOON.": "",
    "COMING SOON.": "قريبًا.",
    "NEW ARRIVALS — ACCESSORIES — LIFESTYLE": "وصل حديثًا — إكسسوارات — أسلوب حياة",
    "New Arrivals": "وصل حديثًا",
    "Accessories": "إكسسوارات",
    "Lifestyle": "أسلوب الحياة",
    "Beyond Ordinary": "خارج المألوف",
    "Explore the mix": "اكتشف التنوّع",
    "ONE WORLD.": "عالم واحد.",
    "DIFFERENT SIDES.": "جوانب مختلفة.",
    "Different categories. One point of view. Find the pieces that fit the way you express yourself.": "تصنيفات مختلفة، برؤية واحدة. اختر القطع التي تعبّر عن أسلوبك.",
    "01 / JUST DROPPED": "01 / وصل حديثًا",
    "NEW ARRIVALS": "وصل حديثًا",
    "02 / THE FINISHING TOUCH": "02 / اللمسة الأخيرة",
    "ACCESSORIES": "الإكسسوارات",
    "03 / DETAILS OF DAILY LIFE": "03 / تفاصيل الحياة اليومية",
    "LIFESTYLE": "أسلوب الحياة",
    "A fresh start": "بداية جديدة",
    "THE NEXT FUSION DROP.": "إصدار FUSION القادم.",
    "We're preparing something new. The current collection has been cleared while we get the next pieces ready.": "نجهّز شيئًا جديدًا. أزلنا المجموعة الحالية مؤقتًا حتى تصبح القطع الجديدة جاهزة.",
    "FUSION / 01": "FUSION / 01",
    "NEW COLLECTION": "المجموعة الجديدة",
    "No products are available right now. Check back soon for the next collection.": "لا توجد منتجات متاحة حاليًا. عُد قريبًا لاكتشاف المجموعة القادمة.",
    "U.": "U.",
    "Style is personal. It can be simple, expressive, unexpected or all three. FUSION brings different worlds together so you can choose your own combination.": "الأسلوب شخصي؛ قد يكون بسيطًا أو جريئًا أو غير متوقع. تجمع FUSION عوالم مختلفة لتختار مزيجك الخاص.",
    "Find your mix": "اكتشف مزيجك",
    "More than a store": "أكثر من مجرد متجر",
    "THE FUSION IDENTITY.": "هوية FUSION.",
    "YOUR STYLE.": "أسلوبك.",
    "YOUR RULES.": "اختياراتك.",
    "Ready to find your next favourite piece?": "هل أنت مستعد لاكتشاف قطعتك المفضلة القادمة؟",
    "Shop FUSION": "تسوّق من FUSION",
    "FUSION.": "FUSION.",
    "Shop": "تسوّق",
    "About FUSION": "عن FUSION",
    "ALL RIGHTS RESERVED.": "جميع الحقوق محفوظة.",
    "BEYOND ORDINARY.": "خارج المألوف.",
    "HOME": "الرئيسية",
    "SHOP": "تسوّق",
    "CATEGORIES": "التصنيفات",
    "ABOUT": "عنّا",
    "MY ACCOUNT": "حسابي",
    "FUSION — COLLECTION 2026": "FUSION — مجموعة 2026",
    "DISCOVER A DIFFERENT WAY TO EXPRESS YOURSELF.": "اكتشف طريقة مختلفة للتعبير عن نفسك.",
    "EXPLORE COLLECTION ↗": "اكتشف المجموعة ↗",
    "NEW ARRIVALS ↗": "وصل حديثًا ↗",
    "ACCESSORIES ↗": "الإكسسوارات ↗",
    "LIFESTYLE ↗": "أسلوب الحياة ↗",
    "THE COLLECTION": "المجموعة",
    "STAND OUT. STAY DIFFERENT.": "تميّز. وابقَ مختلفًا.",
    "ALL": "الكل",
    "LESS, BUT BETTER.": "أقل، لكن أفضل.",
    "QUALITY OVER QUANTITY. STYLE WITHOUT LIMITS.": "الجودة قبل الكمية. أسلوب بلا حدود.",
    "SHOP NOW ↗": "تسوّق الآن ↗",
    "STAY IN THE LOOP.": "ابقَ على اطلاع.",
    "GET UPDATES ABOUT NEW COLLECTIONS AND EXCLUSIVE DROPS.": "احصل على آخر أخبار المجموعات والإصدارات الحصرية.",
    "JOIN ↗": "انضم ↗",
    "INSTAGRAM": "إنستجرام",
    "FACEBOOK": "فيسبوك",
    "ABOUT US": "من نحن",
    "© 2026 FUSION. ALL RIGHTS RESERVED.": "© 2026 FUSION. جميع الحقوق محفوظة.",
    "YOUR BAG": "حقيبتك",
    "CHECKOUT": "إتمام الطلب",
    "FULL NAME": "الاسم الكامل",
    "PHONE NUMBER": "رقم الهاتف",
    "Egyptian mobile number — 11 digits": "رقم هاتف مصري — 11 رقمًا",
    "GOVERNORATE": "المحافظة",
    "Choose your governorate": "اختر المحافظة",
    "Cairo": "القاهرة",
    "Giza": "الجيزة",
    "Alexandria": "الإسكندرية",
    "Qalyubia": "القليوبية",
    "Sharqia": "الشرقية",
    "Gharbia": "الغربية",
    "Other": "أخرى",
    "FULL ADDRESS": "العنوان بالتفصيل",
    "DELIVERY LOCATION *": "موقع التوصيل *",
    "📍 USE MY CURRENT LOCATION": "📍 استخدم موقعي الحالي",
    "Click anywhere on the map to select your delivery location.": "اضغط على أي مكان في الخريطة لتحديد موقع التوصيل.",
    "PAYMENT METHOD": "طريقة الدفع",
    "Cash on Delivery": "الدفع عند الاستلام",
    "Vodafone Cash": "فودافون كاش",
    "Send the exact order total to this Vodafone Cash wallet. Your order will be reviewed after you upload the transfer screenshot.": "حوّل إجمالي الطلب كما هو إلى محفظة فودافون كاش. سنراجع طلبك بعد رفع صورة التحويل.",
    "VODAFONE CASH WALLET NUMBER": "رقم محفظة فودافون كاش",
    "Number will be added soon": "سيُضاف الرقم قريبًا",
    "PAYMENT SCREENSHOT(S) *": "صورة أو صور إثبات الدفع *",
    "ATTACH": "إرفاق",
    "Upload up to 3 clear screenshots. Images are resized before upload.": "ارفع حتى 3 صور واضحة. سيتم تغيير حجم الصور قبل رفعها.",
    "ORDER NOTES (OPTIONAL)": "ملاحظات الطلب (اختياري)",
    "Vodafone Cash payments are checked manually. Your order stays pending until the transfer is verified.": "يتم التحقق من مدفوعات فودافون كاش يدويًا. سيظل طلبك قيد الانتظار حتى تأكيد التحويل.",
    "PLACE ORDER": "تأكيد الطلب",
    "Search products...": "ابحث عن المنتجات...",
    "Your email address": "بريدك الإلكتروني",
    "Your full name": "اسمك بالكامل",
    "Enter a valid Egyptian mobile number (11 digits)": "أدخل رقم هاتف مصري صحيحًا (11 رقمًا)",
    "Street, building, apartment...": "الشارع، المبنى، الشقة...",
    "Any special instructions...": "أي تعليمات إضافية...",
    "ADD TO BAG +": "أضف إلى الحقيبة +",
    "TEST PRODUCT": "منتج تجريبي",
    "YOUR BAG IS EMPTY": "حقيبتك فارغة",
    "CONTINUE SHOPPING": "متابعة التسوّق",
    "REMOVE": "إزالة",
    "Subtotal": "الإجمالي الفرعي",
    "Total": "الإجمالي",
    "CLOSE": "إغلاق",
    "FUSION · My Account": "FUSION · حسابي",
    "Customer account": "حساب العميل",
    "← Back to store": "← العودة إلى المتجر",
    "Welcome to FUSION.": "مرحبًا بك في FUSION.",
    "Sign in to view and track your orders.": "سجّل الدخول لمتابعة طلباتك وحالتها.",
    "Sign in": "تسجيل الدخول",
    "Create account": "إنشاء حساب",
    "Mobile number": "رقم الهاتف المحمول",
    "Password": "كلمة المرور",
    "Full name": "الاسم الكامل",
    "Create password": "إنشاء كلمة مرور",
    "Use at least 10 characters. Your password is stored as a secure hash, not plain text.": "استخدم 10 أحرف على الأقل. تُحفظ كلمة المرور بصورة مشفّرة آمنة، وليس كنص مكشوف.",
    "Your account lets you see only your own orders and their latest status. Your mobile number is not verified by SMS in this version.": "يتيح لك حسابك رؤية طلباتك أنت فقط ومتابعة حالتها. لا يتم التحقق من رقم الهاتف برسالة SMS في هذه النسخة.",
    "My orders": "طلباتي",
    "Your order history and status.": "سجل طلباتك وحالتها.",
    "Refresh": "تحديث",
    "Sign out": "تسجيل الخروج",
    "Order history": "سجل الطلبات",
    "0 orders": "0 طلبات",
    "Loading your orders…": "جارٍ تحميل طلباتك…",
    "FUSION · Your account and order tracking": "FUSION · حسابك ومتابعة الطلبات",
    "FUSION · Control": "FUSION · لوحة التحكم",
    "Order management": "إدارة الطلبات",
    "Welcome back.": "مرحبًا بعودتك.",
    "Sign in to manage store orders.": "سجّل الدخول لإدارة طلبات المتجر.",
    "Admin username": "اسم مستخدم المسؤول",
    "Admin password": "كلمة مرور المسؤول",
    "Orders overview": "نظرة عامة على الطلبات",
    "Review incoming orders and update their status.": "راجع الطلبات الجديدة وحدّث حالتها.",
    "↻ Refresh orders": "↻ تحديث الطلبات",
    "Total orders": "إجمالي الطلبات",
    "New · Pending": "جديدة · قيد الانتظار",
    "In progress": "قيد التنفيذ",
    "Delivered": "تم التوصيل",
    "All orders": "كل الطلبات",
    "All statuses": "كل الحالات",
    "Pending": "قيد الانتظار",
    "Confirmed": "تم التأكيد",
    "Shipped": "تم الشحن",
    "Cancelled": "ملغي",
    "Loading orders…": "جارٍ تحميل الطلبات…",
    "FUSION · Private admin area": "FUSION · منطقة الإدارة الخاصة",
    "Payment screenshots": "صور إثبات الدفع",
    "Close": "إغلاق",
    "Search name, phone, order ID": "ابحث بالاسم أو الهاتف أو رقم الطلب",
    "📍 Open customer location": "📍 افتح موقع العميل على الخريطة",
    "Open customer delivery location in Google Maps": "افتح موقع توصيل العميل على خرائط Google",
    "View screenshots": "عرض صور الإثبات",
    "Cancel & delete order": "إلغاء وحذف الطلب",
    "Cancelled (old order)": "ملغي (طلب قديم)",
    "No orders found.": "لم يتم العثور على طلبات.",
    "No valid screenshots were found for this order.": "لم يتم العثور على صور صالحة لهذا الطلب.",
    "Incorrect username or password.": "اسم المستخدم أو كلمة المرور غير صحيحة.",
    "Please sign in.": "يرجى تسجيل الدخول.",
    "Please create an account or sign in before placing an order.": "يرجى إنشاء حساب أو تسجيل الدخول قبل تأكيد الطلب.",
    "Please enter your full name.": "يرجى إدخال اسمك بالكامل.",
    "Enter a valid Egyptian mobile number.": "أدخل رقم هاتف مصري صحيحًا.",
    "Please enter your name.": "يرجى إدخال اسمك.",
    "Please enter a valid Egyptian mobile number.": "يرجى إدخال رقم هاتف مصري صحيح.",
    "Please enter your delivery address.": "يرجى إدخال عنوان التوصيل.",
    "Please choose a valid payment method.": "يرجى اختيار طريقة دفع صحيحة.",
    "Your order has been received.": "تم استلام طلبك.",
    "Could not place your order.": "تعذّر إرسال طلبك.",
    "Your order has been sent to FUSION.": "تم إرسال طلبك إلى FUSION.",
    "ADDED TO YOUR BAG!": "تمت إضافة المنتج إلى حقيبتك!",
    "ORDER RECEIVED!": "تم استلام طلبك!",
    "PLEASE SELECT YOUR DELIVERY LOCATION!": "يرجى تحديد موقع التوصيل!",
    "PLEASE ENTER YOUR NAME!": "يرجى إدخال اسمك!",
    "PLEASE ENTER A VALID PHONE NUMBER!": "يرجى إدخال رقم هاتف صحيح!",
    "PLEASE ENTER YOUR ADDRESS!": "يرجى إدخال عنوانك!",
    "PLEASE ADD AT LEAST ONE PRODUCT!": "يرجى إضافة منتج واحد على الأقل!",
    "PLEASE CHOOSE A PAYMENT METHOD!": "يرجى اختيار طريقة الدفع!",
    "Order status updated.": "تم تحديث حالة الطلب.",
    "Order cancelled and deleted.": "تم إلغاء الطلب وحذفه.",
    "Cancel and permanently delete this order? This cannot be undone.": "هل تريد إلغاء هذا الطلب وحذفه نهائيًا؟ لا يمكن التراجع عن هذا الإجراء.",
    "Please sign in to continue.": "يرجى تسجيل الدخول للمتابعة.",
    "Password must be at least 10 characters.": "يجب أن تتكون كلمة المرور من 10 أحرف على الأقل.",
    "An account with this phone number already exists. Please sign in instead.": "يوجد حساب بالفعل بهذا الرقم. يرجى تسجيل الدخول.",
    "Could not load orders. Check that the latest database migration has been applied.": "تعذّر تحميل الطلبات. تحقق من تطبيق آخر تحديث لقاعدة البيانات.",
    "Could not load your orders. Please check that the customer database migration has been applied.": "تعذّر تحميل طلباتك. تحقق من تحديث قاعدة بيانات العملاء.",
    "Your customer account could not be found. Please sign in again.": "تعذّر العثور على حسابك. يرجى تسجيل الدخول مجددًا.",
    "Upload 1 to 3 Vodafone Cash payment screenshots.": "ارفع من صورة واحدة إلى 3 صور لإثبات دفع فودافون كاش.",
    "Payment screenshots are only accepted for Vodafone Cash orders.": "تُقبل صور إثبات الدفع لطلبات فودافون كاش فقط.",
    "One of the order items is invalid.": "أحد منتجات الطلب غير صالح.",
    "Your order must contain between 1 and 30 items.": "يجب أن يحتوي الطلب على منتج واحد إلى 30 منتجًا.",
    "Could not update order.": "تعذّر تحديث الطلب.",
    "Order not found.": "لم يتم العثور على الطلب.",
    "No products are available right now. Check back soon for the next collection.": "لا توجد منتجات متاحة حاليًا. عُد قريبًا لاكتشاف المجموعة القادمة."
  };

  const reverse = Object.fromEntries(Object.entries(translations).map(([english, arabic]) => [arabic, english]));
  const nodeOriginals = new WeakMap();
  const attributeOriginals = new WeakMap();
  const titleOriginal = document.title;
  let language = "en";
  try {
    language = localStorage.getItem("fusion_language") === "ar" ? "ar" : "en";
  } catch (_) {}

  function translated(original) {
    const value = String(original);
    const trimmed = value.trim();
    if (!trimmed) return value;
    let result = trimmed;
    if (language === "ar") {
      result = translations[trimmed] ?? trimmed;
      if (result === trimmed) {
        let match = trimmed.match(/^Request failed \((\d+)\)\.?$/);
        if (match) result = "فشل الطلب (" + match[1] + ").";
        match = trimmed.match(/^Hello, (.+)\. Follow your orders here\.$/);
        if (match) result = "مرحبًا، " + match[1] + ". تابع طلباتك هنا.";
        match = trimmed.match(/^Payment: (.+)$/);
        if (match) result = "طريقة الدفع: " + match[1];
        match = trimmed.match(/^View screenshots \((\d+)\)$/);
        if (match) result = "عرض صور الإثبات (" + match[1] + ")";
        match = trimmed.match(/^(\d+) order$/);
        if (match) result = match[1] + " طلب";
        match = trimmed.match(/^(\d+) orders$/);
        if (match) result = match[1] + " طلبات";
      }
    } else {
      result = reverse[trimmed] ?? trimmed;
    }
    return value.replace(trimmed, result);
  }

  function shouldSkip(node) {
    const parent = node.parentElement;
    return !parent || parent.closest("script, style, noscript, #fusion-language-toggle");
  }

  function translateNode(node) {
    if (shouldSkip(node)) return;
    if (!nodeOriginals.has(node)) nodeOriginals.set(node, node.nodeValue || "");
    node.nodeValue = translated(nodeOriginals.get(node));
  }

  function translateAttributes(element) {
    if (!element || element.id === "fusion-language-toggle") return;
    for (const name of ["placeholder", "title", "aria-label", "alt"]) {
      if (!element.hasAttribute(name)) continue;
      let originals = attributeOriginals.get(element);
      if (!originals) {
        originals = {};
        attributeOriginals.set(element, originals);
      }
      if (!(name in originals)) originals[name] = element.getAttribute(name);
      element.setAttribute(name, translated(originals[name]));
    }
  }

  function translateSubtree(root) {
    if (!root) return;
    if (root.nodeType === Node.TEXT_NODE) {
      translateNode(root);
      return;
    }
    if (root.nodeType !== Node.ELEMENT_NODE && root !== document.body) return;
    if (root.nodeType === Node.ELEMENT_NODE) translateAttributes(root);
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    let node;
    while ((node = walker.nextNode())) translateNode(node);
    if (root.querySelectorAll) root.querySelectorAll("*").forEach(translateAttributes);
  }

  const style = document.createElement("style");
  style.textContent = [
    "#fusion-language-toggle{position:fixed;inset-inline-end:18px;bottom:18px;z-index:99999;display:inline-flex;align-items:center;justify-content:center;gap:9px;min-width:116px;min-height:46px;padding:0 17px;border:1px solid rgba(255,255,255,.2);border-radius:999px;background:#315CF5;color:#fff;box-shadow:0 8px 28px rgba(9,10,12,.24);font:800 13px/1.2 Inter,Tahoma,Arial,sans-serif;letter-spacing:.01em;cursor:pointer;transition:transform .2s ease,background .2s ease,box-shadow .2s ease}",
    "#fusion-language-toggle:hover{background:#2549D8;transform:translateY(-2px);box-shadow:0 12px 32px rgba(9,10,12,.3)}",
    "#fusion-language-toggle:focus-visible{outline:3px solid #F5F1E8;outline-offset:3px}",
    "#fusion-language-toggle .fusion-language-globe{font-size:16px}",
    "html[dir=rtl] body{direction:rtl;font-family:Tahoma,Arial,sans-serif!important}",
    "html[dir=rtl] body *{letter-spacing:normal!important}",
    "html[dir=rtl] input,html[dir=rtl] textarea,html[dir=rtl] select{direction:rtl;text-align:right}",
    "html[dir=rtl] .announcement span{margin-left:0;margin-right:6px}",
    "html[dir=rtl] .category-arrow{right:auto;left:18px}",
    "html[dir=rtl] .product-tag{left:auto;right:12px}",
    "html[dir=rtl] .art-note{right:auto;left:7%}",
    "html[dir=rtl] .menu-toggle{margin-left:0;margin-right:auto}",
    "html[dir=rtl] .cart-count{right:auto;left:-10px}",
    "@media(max-width:680px){#fusion-language-toggle{inset-inline-end:14px;bottom:14px;min-width:108px;min-height:43px}}"
  ].join("\n");
  document.head.appendChild(style);

  const toggleButton = document.createElement("button");
  toggleButton.type = "button";
  toggleButton.id = "fusion-language-toggle";
  toggleButton.innerHTML = '<span class="fusion-language-globe" aria-hidden="true">🌐</span><span class="fusion-language-label"></span>';
  toggleButton.addEventListener("click", () => {
    language = language === "en" ? "ar" : "en";
    try { localStorage.setItem("fusion_language", language); } catch (_) {}
    applyLanguage();
  });
  document.body.appendChild(toggleButton);

  function applyLanguage() {
    document.documentElement.lang = language;
    document.documentElement.dir = language === "ar" ? "rtl" : "ltr";
    document.title = translated(titleOriginal);
    translateSubtree(document.body);
    const label = language === "en" ? "العربية" : "English";
    toggleButton.querySelector(".fusion-language-label").textContent = label;
    toggleButton.setAttribute("aria-label", language === "en" ? "Switch language to Arabic" : "غيّر اللغة إلى الإنجليزية");
    toggleButton.title = toggleButton.getAttribute("aria-label");
    toggleButton.setAttribute("aria-pressed", language === "ar" ? "true" : "false");
  }

  applyLanguage();
  const observer = new MutationObserver(records => {
    for (const record of records) {
      for (const added of record.addedNodes) translateSubtree(added);
    }
  });
  observer.observe(document.body, { childList: true, subtree: true });
})();