'use strict';
// key: [Bengali, English]
const T = {
  brand: ['সেলিমিয়া দাওয়াখানা', 'SALIMIYA DAWAKHANA'], tagline: ['বিশ্বস্ত আয়ুর্বেদিক পণ্যের অনলাইন সংগ্রহ।', 'A trusted online collection of Ayurvedic products.'],
  home: ['হোম', 'Home'], orders: ['অর্ডার', 'Orders'], search: ['খুঁজুন', 'Search'], searchHint: ['পণ্যের নাম বা ব্যবহার লিখুন…', 'Type a product name or use…'], language: ['ভাষা পরিবর্তন', 'Language'], settings: ['সেটিংস', 'Settings'], close: ['বন্ধ করুন', 'Close'],
  heroTitle: ['আপনার পছন্দের আয়ুর্বেদিক পণ্য পৌঁছে যাবে আপনার বাড়িতে।', 'Your favourite Ayurvedic products, delivered to your home.'], deliveryContact: ['ডেলিভারি যোগাযোগ', 'Delivery contact'], doctorContact: ['ডাক্তার যোগাযোগ', 'Doctor contact'], support: ['গ্রাহক সহায়তা', 'Customer support'], notSet: ['নম্বর শীঘ্রই যোগ করা হবে', 'Number coming soon'], shopNow: ['পণ্য দেখুন', 'Browse products'],
  b1: ['সহজ পেমেন্ট', 'Easy payment'], b2: ['তথ্য সুরক্ষিত', 'Data protected'], b3: ['বাড়িতে পৌঁছে দেওয়া', 'Home delivery'],
  ourProducts: ['আমাদের আয়ুর্বেদিক পণ্যসমূহ', 'Our Ayurvedic Products'], noProducts: ['কোনো পণ্য পাওয়া যায়নি।', 'No products found.'], sample: ['নমুনা', 'Sample'],
  uses: ['কী কাজে ব্যবহার হয়', 'Used for'], benefits: ['উপকারিতা', 'Benefits'], usage: ['ব্যবহারবিধি', 'How to use'], warnings: ['সতর্কতা', 'Precautions'], details: ['বিস্তারিত দেখুন', 'View details'], orderNow: ['অর্ডার করুন', 'Order now'],
  description: ['বিবরণ', 'Description'], ingredients: ['উপাদান', 'Ingredients'], manufacturer: ['প্রস্তুতকারকের তথ্য', 'Manufacturer'], claims: ['অনুমোদিত স্বাস্থ্যসংক্রান্ত দাবি', 'Approved health claims'], back: ['ফিরে যান', 'Back'],
  disclaimer: ['এই ওয়েবসাইটের তথ্য চিকিৎসকের পরামর্শের বিকল্প নয়।', 'Information on this website is not a substitute for medical advice.'],
  newOrder: ['নতুন অর্ডার করুন', 'Place a new order'], myOrders: ['আমার অর্ডার (এই ডিভাইস থেকে)', 'My orders (from this device)'], noOrders: ['এখনও কোনো অর্ডার নেই।', 'No orders yet.'], track: ['অর্ডার খুঁজুন', 'Track an order'], trackBtn: ['অবস্থা দেখুন', 'Check status'], orderId: ['অর্ডার আইডি', 'Order ID'],
  step1: ['ঠিকানা', 'Address'], step2: ['পণ্য', 'Product'], step3: ['নিশ্চিতকরণ', 'Confirm'], next: ['পরবর্তী ধাপ', 'Continue'],
  name: ['গ্রাহকের সম্পূর্ণ নাম', 'Customer full name'], mobile: ['মোবাইল নম্বর', 'Mobile number'], altPhone: ['বিকল্প / ল্যান্ডলাইন নম্বর (ঐচ্ছিক)', 'Alternate / landline number (optional)'], village: ['গ্রাম বা এলাকার নাম', 'Village or area'], address: ['বাড়ির সম্পূর্ণ ঠিকানা', 'Full house address'], postOffice: ['পোস্ট অফিস', 'Post office'], policeStation: ['থানা', 'Police station'], district: ['জেলা', 'District'], state: ['রাজ্য', 'State'], pin: ['পিন কোড', 'PIN code'], productId: ['পণ্যের নাম', 'Product name'], qty: ['পণ্যের পরিমাণ', 'Quantity'], choose: ['বেছে নিন', 'Choose'],
  price: ['দাম', 'Price'], subtotal: ['পণ্যের মূল্য', 'Subtotal'], fee: ['ডেলিভারি চার্জ', 'Delivery charge'], free: ['ফ্রি', 'Free'], total: ['মোট দাম', 'Total price'], payment: ['আমরা কখনো কোনো PIN, OTP, CVV বা ব্যাংক পাসওয়ার্ড চাই না।', 'We never ask for a PIN, OTP, CVV or bank password.'],
  consent: ['অর্ডার পৌঁছে দিতে আমার তথ্য ব্যবহারে আমি সম্মত (প্রাইভেসি পলিসি)', 'I agree that my details are used to deliver this order (Privacy Policy)'], confirm: ['অর্ডার নিশ্চিত করুন', 'Confirm order'], sending: ['পাঠানো হচ্ছে…', 'Sending…'],
  success: ['আপনার অর্ডার গৃহীত হয়েছে!', 'Your order has been received!'], saveId: ['অর্ডার আইডিটি লিখে রাখুন।', 'Please note down your Order ID.'], copy: ['আইডি কপি করুন', 'Copy ID'], copied: ['কপি হয়েছে', 'Copied'], seeOrders: ['আমার অর্ডার দেখুন', 'See my orders'],
  st_new: ['নতুন', 'New'], st_confirmed: ['অর্ডার গ্রহণ করা হয়েছে', 'Order accepted'], st_packed: ['প্যাকেজ প্রস্তুত হচ্ছে', 'Preparing package'], st_shipped: ['ডেলিভারির জন্য পাঠানো হয়েছে', 'Sent for delivery'], st_delivered: ['ডেলিভারি সম্পন্ন হয়েছে', 'Delivered'], st_cancelled: ['বাতিল', 'Cancelled'],
  dark: ['ডার্ক মোড', 'Dark mode'], light: ['লাইট মোড', 'Light mode'], adminLogin: ['অ্যাডমিন লগইন', 'Admin login'], locker: ['অ্যাডমিন লকার', 'Admin Locker'], privacy: ['প্রাইভেসি পলিসি', 'Privacy Policy'], terms: ['শর্তাবলি', 'Terms'], logout: ['লগআউট', 'Log out'], notLogged: ['আপনি লগইন করেননি।', 'You are not logged in.'], loggedOut: ['লগআউট হয়েছে।', 'Logged out.'],
  contactUs: ['যোগাযোগ করুন', 'Contact us'], deliveryInfo: ['ডেলিভারি তথ্য', 'Delivery information'],
  lockNow: ['লকার লক করুন', 'Lock the locker'], password: ['লকার পাসওয়ার্ড', 'Locker password'], unlock: ['লকার খুলুন', 'Unlock'], tabOrders: ['অর্ডার', 'Orders'], tabProducts: ['পণ্য', 'Products'], tabSettings: ['যোগাযোগ ও ডেলিভারি', 'Contacts & delivery'], tabSecurity: ['নিরাপত্তা', 'Security'],
  addProduct: ['নতুন প্রোডাক্ট যোগ করুন', 'Add new product'], editProduct: ['প্রোডাক্ট এডিট', 'Edit product'], edit: ['এডিট', 'Edit'], del: ['ডিলিট', 'Delete'], save: ['সেভ করুন', 'Save'], saved: ['সেভ হয়েছে।', 'Saved.'], cancel: ['বাতিল করুন', 'Cancel'], confirmDel: ['আবার চাপুন — স্থায়ীভাবে মুছবে', 'Tap again to delete permanently'],
  image: ['প্রোডাক্টের ছবি আপলোড করুন (JPG/PNG/WEBP)', 'Upload product image (JPG/PNG/WEBP)'], pName: ['ওষুধের নাম', 'Medicine name'], visible: ['হোমপেজে দেখান', 'Show on home page'], hidden: ['লুকানো', 'Hidden'], bnPart: ['বাংলা তথ্য', 'Bengali content'], enPart: ['ইংরেজি তথ্য', 'English content'], lineHint: ['প্রতি লাইনে একটি করে লিখুন — সেভ করলে সুন্দরভাবে সাজানো হবে। এক ভাষা খালি রাখলে অন্য ভাষার লেখা দেখাবে।', 'One point per line — tidied automatically on save. A blank language falls back to the other.'],
  status: ['অর্ডারের অবস্থা', 'Order status'], note: ['অ্যাডমিন নোট', 'Admin note'], viewDetails: ['অর্ডারের বিস্তারিত', 'Order details'], erased: ['গ্রাহকের তথ্য মুছে ফেলা হয়েছে', 'Customer data erased'], erase: ['গ্রাহকের তথ্য মুছুন', 'Erase customer data'], delReq: ['তথ্য মোছার অনুরোধ', 'Deletion requests'], all: ['সব', 'All'], refresh: ['রিফ্রেশ', 'Refresh'],
  deliveryPhone: ['ডেলিভারি নম্বর', 'Delivery number'], doctorPhone: ['ডাক্তারের নম্বর', 'Doctor number'], doctorName: ['ডাক্তারের নাম', 'Doctor name'], supportPhone: ['সহায়তা নম্বর', 'Support number'], email: ['ইমেল', 'Email'], shopAddress: ['দোকানের ঠিকানা', 'Shop address'], deliveryFee: ['ডেলিভারি চার্জ (₹)', 'Delivery charge (₹)'], freeAbove: ['এত টাকার বেশি হলে ফ্রি ডেলিভারি (০ = বন্ধ)', 'Free delivery above ₹ (0 = off)'], deliveryInfo_bn: ['ডেলিভারি তথ্য (বাংলা)', 'Delivery information (Bengali)'], deliveryInfo_en: ['ডেলিভারি তথ্য (ইংরেজি)', 'Delivery information (English)'],
  curPw: ['বর্তমান পাসওয়ার্ড', 'Current password'], newPw: ['নতুন পাসওয়ার্ড (কমপক্ষে ৮ অক্ষর)', 'New password (8+ characters)'], changePw: ['পাসওয়ার্ড বদলান', 'Change password'], backupNow: ['এখনই ব্যাকআপ নিন', 'Back up now'], backupDone: ['ব্যাকআপ তৈরি হয়েছে।', 'Backup created.'],
  delTitle: ['আমার তথ্য মোছার অনুরোধ', 'Request deletion of my data'], delSend: ['অনুরোধ পাঠান', 'Send request'], delDone: ['অনুরোধ গৃহীত হয়েছে।', 'Request received.'],
  payTitle: ['পেমেন্ট পদ্ধতি', 'Payment method'], tabPayment: ['পেমেন্ট', 'Payment'], pm_cod: ['ক্যাশ অন ডেলিভারি (নগদ)', 'Cash on Delivery'], pm_upi_delivery: ['ডেলিভারির সময় UPI', 'UPI at delivery'], pm_upi_online: ['আগে UPI-তে পেমেন্ট', 'Pay now by UPI'], paid: ['টাকা পাওয়া গেছে', 'Payment received'], markPaid: ['টাকা পাওয়া গেছে বলে চিহ্নিত করুন', 'Mark payment as received'],
  upiHow: ['নিচের UPI আইডিতে টাকা পাঠান এবং নোটে অর্ডার আইডি লিখুন। দোকান যাচাই করলে “টাকা পাওয়া গেছে” দেখাবে।', 'Pay to this UPI ID with your Order ID as the note. It shows as received after the shop verifies it.'], upiOpen: ['UPI অ্যাপ খুলুন', 'Open UPI app'], upiId: ['দোকানের UPI আইডি', 'Shop UPI ID'], upiName: ['UPI-তে নাম', 'Name on UPI'], upiWarn: ['UPI পেমেন্ট স্বয়ংক্রিয়ভাবে যাচাই হয় না। ব্যাংক স্টেটমেন্টে টাকা দেখে তবেই “পাওয়া গেছে” চিহ্নিত করুন; গ্রাহকের স্ক্রিনশটে ভরসা করবেন না।', 'UPI payments are not verified automatically. Check your bank statement before marking one received; do not rely on screenshots.'],
  deliveryBoy: ['ডেলিভারি বয় যোগাযোগ', 'Delivery rider contact'], deliveryBoyName: ['ডেলিভারি বয়ের নাম', 'Delivery rider name'], dropHint: ['এই বাক্সে চাপুন বা ছবি টেনে আনুন', 'Tap this box or drop a photo here'], uploaded: ['ছবি আপলোড হয়েছে।', 'Photo uploaded.'],
  notifications: ['নোটিফিকেশন', 'Notifications'], notifyMgmt: ['নোটিফিকেশন ম্যানেজমেন্ট', 'Notification Management'], newOrders: ['নতুন অর্ডার', 'New orders'], oldOrders: ['পুরোনো অর্ডার', 'Past orders'], accept: ['অর্ডার গ্রহণ', 'Accept order'], reject: ['বাতিল', 'Cancel order'], confirmCancel: ['আবার চাপুন — বাতিল হবে', 'Tap again to cancel'], orderedAt: ['অর্ডারের তারিখ ও সময়', 'Ordered at'],
  arrived: ['নতুন অর্ডার এসেছে', 'New order received'], view: ['পুরো অর্ডার দেখুন', 'View order'], loginToSee: ['বিস্তারিত দেখতে লকারে লগইন করুন', 'Log in to the locker to see details'],
  adminMobile: ['অ্যাডমিনের মোবাইল নম্বর', 'Admin mobile number'], swSms: ['SMS নোটিফিকেশন (অ্যাডমিন)', 'SMS notification (admin)'], swCustomerSms: ['গ্রাহককে অর্ডার কনফার্মেশন SMS', 'Order confirmation SMS to customer'], swPush: ['Push নোটিফিকেশন', 'Push notification'], swSound: ['সাউন্ড অ্যালার্ট', 'Sound alert'], swDetails: ['Push-এ গ্রাহকের পূর্ণ তথ্য দেখাও (লক স্ক্রিনেও দেখা যাবে)', 'Show full customer details in push (visible on lock screen)'],
  enablePush: ['এই ডিভাইসে Push চালু করুন', 'Enable push on this device'], pushOn: ['এই ডিভাইসে Push চালু হয়েছে।', 'Push enabled on this device.'], removeDevices: ['সব ডিভাইস থেকে Push বন্ধ করুন', 'Remove push from all devices'], devices: ['Push চালু ডিভাইস', 'Devices with push'], testBtn: ['টেস্ট নোটিফিকেশন', 'Test notification'], testResult: ['পরীক্ষার ফলাফল', 'Test result'], liveScreens: ['খোলা অ্যাডমিন স্ক্রিন', 'Open admin screens'],
  gateway: ['SMS গেটওয়ে', 'SMS gateway'], gatewayNone: ['যুক্ত করা হয়নি — সার্ভারে API কী না দিলে SMS যাবে না', 'Not connected. No SMS is sent until API keys are set on the server'], installHint: ['অ্যাপের মতো ব্যবহার করতে ব্রাউজার মেনু থেকে “হোম স্ক্রিনে যোগ করুন” বেছে নিন। iPhone-এ Push-এর জন্য এটি জরুরি।', 'To use it like an app, choose “Add to Home screen” in the browser menu. iPhone requires this for push.'],
  pushUnsupported: ['এই ব্রাউজারে Push চলে না (HTTPS ও সমর্থিত ব্রাউজার লাগবে)।', 'Push is not available in this browser (needs HTTPS and a supported browser).'], pushDenied: ['ব্রাউজার সেটিংসে নোটিফিকেশন অনুমতি দিন।', 'Allow notifications in your browser settings.'], pushFailed: ['Push চালু করা যায়নি। ইন্টারনেট ও ব্রাউজার দেখুন।', 'Could not enable push. Check your connection and browser.'],
  m_pending: ['অপেক্ষায়', 'waiting'], m_sending: ['পাঠানো হচ্ছে', 'sending'], m_sent: ['গেটওয়ে গ্রহণ করেছে', 'accepted by gateway'], m_failed: ['ব্যর্থ', 'failed'], m_unknown: ['নিশ্চিত নয়', 'unconfirmed'], m_skipped: ['পাঠানো হয়নি', 'not sent'], o_admin_sms: ['অ্যাডমিন SMS', 'Admin SMS'], o_customer_sms: ['গ্রাহক SMS', 'Customer SMS'], o_push: ['Push', 'Push'],
  e_invalid_fields: ['চিহ্নিত ঘরগুলো ঠিক করুন।', 'Please correct the highlighted fields.'], e_duplicate: ['এই অর্ডারটি আগেই নেওয়া হয়েছে।', 'This order was already placed.'], e_rate_limited: ['অনেকবার চেষ্টা হয়েছে। কিছুক্ষণ পরে আবার করুন।', 'Too many attempts. Please try later.'], e_locked: ['অনেক ভুল চেষ্টা। লকার সাময়িকভাবে বন্ধ।', 'Too many wrong attempts. Locker temporarily locked.'], e_wrong_password: ['ভুল পাসওয়ার্ড।', 'Wrong password.'], e_no_password: ['সার্ভারে অ্যাডমিন পাসওয়ার্ড সেট করা হয়নি।', 'Admin password has not been set on the server.'], e_not_found: ['মিল পাওয়া যায়নি।', 'No match found.'], e_login_required: ['সেশন শেষ হয়েছে। আবার লগইন করুন।', 'Session expired. Please log in again.'], e_bad_image: ['ছবিটি গ্রহণযোগ্য নয়।', 'That image cannot be used.'], e_too_large: ['ফাইল খুব বড়।', 'File is too large.'], e_weak_password: ['পাসওয়ার্ড কমপক্ষে ৮ অক্ষরের হতে হবে।', 'Password needs at least 8 characters.'], e_generic: ['সমস্যা হয়েছে। আবার চেষ্টা করুন।', 'Something went wrong. Please try again.'],
};
const PAGES = {
  privacy: [
    [['আমরা কী তথ্য নিই', 'অর্ডার পৌঁছে দিতে নাম, ফোন নম্বর ও ঠিকানা। কোনো ATM PIN, CVV বা ব্যাংক পাসওয়ার্ড নেওয়া হয় না।'], ['কীভাবে রক্ষা করি', 'গ্রাহকের নাম, ফোন ও ঠিকানা ডেটাবেসে এনক্রিপ্ট করে রাখা হয়। শুধু অনুমোদিত অ্যাডমিন দেখতে পান।'], ['কুকি', '“আমার অর্ডার” দেখাতে ও অ্যাডমিন লগইনের জন্য শুধু প্রয়োজনীয় কুকি ব্যবহার হয়। কোনো বিজ্ঞাপন ট্র্যাকার নেই।'], ['শেয়ার', 'অর্ডার পৌঁছে দেওয়া, অর্ডারের SMS পাঠানো (SMS সেবাদাতার মাধ্যমে) বা আইনি প্রয়োজন ছাড়া তথ্য কাউকে দেওয়া হয় না।'], ['তথ্য মোছা', 'নিচের ফর্মে অনুরোধ করুন। মোছার পরেও ব্যাকআপে সর্বোচ্চ প্রায় ১৪ দিন থাকতে পারে।']],
    [['What we collect', 'Your name, phone numbers and address, to deliver your order. We never collect an ATM PIN, CVV or bank password.'], ['How we protect it', 'Names, phone numbers and addresses are encrypted in the database. Only an authorised admin can view them.'], ['Cookies', 'Only essential cookies, for “My orders” and admin login. No advertising trackers.'], ['Sharing', 'Shared only to deliver your order, to send order SMS through an SMS provider, or where the law requires.'], ['Deletion', 'Use the form below. Erased data may remain in backups for up to about 14 days.']],
  ],
  terms: [
    [['অর্ডার', 'ফোনে যাচাইয়ের পর অর্ডার নিশ্চিত হয়। স্টক বা ডেলিভারি এলাকার কারণে অর্ডার বাতিল হতে পারে।'], ['পেমেন্ট', 'অর্ডার ফর্মে দেখানো পদ্ধতিতে (যেমন ক্যাশ অন ডেলিভারি বা UPI)।'], ['স্বাস্থ্য', 'এই সাইটের তথ্য চিকিৎসা পরামর্শ নয়। ওষুধ ব্যবহারের আগে যোগ্য চিকিৎসকের পরামর্শ নিন।'], ['বাতিল ও ফেরত', 'অর্ডার বাতিল বা ক্ষতিগ্রস্ত পণ্যের জন্য গ্রাহক সহায়তায় যোগাযোগ করুন।']],
    [['Orders', 'An order is confirmed after phone verification. It may be cancelled due to stock or delivery area.'], ['Payment', 'By the methods shown in the order form, such as Cash on Delivery or UPI.'], ['Health', 'Nothing on this site is medical advice. Consult a qualified doctor before using any medicine.'], ['Cancellation and returns', 'Contact customer support to cancel an order or report a damaged item.']],
  ],
};
Object.assign(T, {
  account: ['আমার অ্যাকাউন্ট', 'My account'], register: ['নতুন অ্যাকাউন্ট খুলুন', 'Create account'], login: ['লগইন', 'Log in'], customerPw: ['পাসওয়ার্ড (কমপক্ষে ৮ অক্ষর)', 'Password (8+ characters)'], deleteAccount: ['অ্যাকাউন্ট মুছুন', 'Delete account'], welcome: ['স্বাগতম', 'Welcome'], history: ['অর্ডার হিস্ট্রি', 'Order history'], changeMyPw: ['পাসওয়ার্ড বদলান', 'Change password'],
  acctNote: ['এই ডিভাইস থেকে আগে করা অর্ডার অ্যাকাউন্টে যুক্ত হবে। পাসওয়ার্ড ভুলে গেলে দোকানে ফোন করুন।', 'Earlier orders from this device are added to your account. If you forget your password, call the shop.'],
  quickTrack: ['অর্ডার ট্র্যাক করুন', 'Track order'], trackHelp: ['আপনার নিরাপত্তার জন্য অর্ডার আইডির সঙ্গে অর্ডারের মোবাইল নম্বরও লাগবে।', 'For your safety, the mobile number used on the order is needed with the Order ID.'],
  coupon: ['কুপন কোড', 'Coupon code'], couponHint: ['থাকলে লিখুন', 'If you have one'], apply: ['প্রয়োগ করুন', 'Apply'], discount: ['ছাড়', 'Discount'], offersTitle: ['বিশেষ অফার', 'Special offers'], useCode: ['কোড ব্যবহার করুন', 'Use code'], minOrder: ['ন্যূনতম অর্ডার', 'Minimum order'], off: ['ছাড়', 'off'],
  reviews: ['রিভিউ', 'Reviews'], writeReview: ['আপনার মতামত দিন', 'Write a review'], rating: ['রেটিং', 'Rating'], yourName: ['দেখানোর নাম', 'Display name'], reviewText: ['আপনার অভিজ্ঞতা', 'Your experience'], sendReview: ['রিভিউ পাঠান', 'Send review'], reviewPending: ['ধন্যবাদ! অনুমোদনের পর রিভিউ দেখা যাবে।', 'Thank you! Your review appears after approval.'], noReviews: ['এখনও কোনো রিভিউ নেই।', 'No reviews yet.'], reviewRule: ['পণ্য হাতে পাওয়া ক্রেতারাই রিভিউ দিতে পারেন।', 'Only buyers who have received the product can review.'], verified: ['যাচাইকৃত ক্রেতা', 'Verified buyer'],
  outOfStock: ['স্টকে নেই', 'Out of stock'], onlyLeft: ['মাত্র বাকি', 'Only left'], expired: ['এখন পাওয়া যাচ্ছে না', 'Currently unavailable'], stock: ['স্টক সংখ্যা', 'Stock quantity'], untracked: ['হিসাব রাখা হচ্ছে না', 'Not tracked'], expiry: ['মেয়াদ শেষ', 'Expiry'], batch: ['ব্যাচ নম্বর', 'Batch no.'], licenceNo: ['প্রস্তুতকারকের লাইসেন্স নম্বর', 'Manufacturing licence no.'], healthTitle: ['পণ্যের তথ্য', 'Product information'], notGiven: ['তথ্য দেওয়া হয়নি', 'Not provided'], consult: ['ব্যবহারের আগে লেবেল পড়ুন এবং যোগ্য চিকিৎসকের পরামর্শ নিন।', 'Read the label and consult a qualified doctor before use.'],
  askWa: ['WhatsApp-এ জিজ্ঞাসা করুন', 'Ask on WhatsApp'], waHello: ['নমস্কার, আমি জানতে চাই', 'Hello, I would like to ask about'], whatsapp: ['WhatsApp নম্বর', 'WhatsApp number'],
  returns: ['রিটার্ন ও রিফান্ড নীতি', 'Returns & refunds'], about: ['ব্যবসা ও লাইসেন্স তথ্য', 'Business & licence'], businessName: ['ব্যবসার আইনি নাম', 'Legal business name'], ownerName: ['মালিকের নাম', 'Owner name'], drugLicence: ['লাইসেন্স নম্বর', 'Licence number'], gstin: ['GSTIN', 'GSTIN'], grievanceName: ['অভিযোগ অফিসারের নাম', 'Grievance officer'], grievanceContact: ['অভিযোগ জানানোর ফোন/ইমেল', 'Grievance phone / email'], grievanceTitle: ['অভিযোগ নিষ্পত্তি', 'Grievance redressal'], grievanceTime: ['অভিযোগ ৪৮ ঘণ্টার মধ্যে গ্রহণ স্বীকার করা হবে এবং এক মাসের মধ্যে নিষ্পত্তির চেষ্টা করা হবে।', 'Complaints are acknowledged within 48 hours and addressed within one month.'], returnPolicy_bn: ['রিটার্ন ও রিফান্ড নীতি (বাংলা)', 'Return policy (Bengali)'], returnPolicy_en: ['রিটার্ন ও রিফান্ড নীতি (ইংরেজি)', 'Return policy (English)'], businessTitle: ['ব্যবসা, লাইসেন্স ও নীতি', 'Business, licence & policies'],
  claimRule: ['রোগ সারানো, গ্যারান্টি বা আইনে নিষিদ্ধ রোগের নাম দিয়ে দাবি সেভ হবে না। লেবেলে যা অনুমোদিত শুধু তাই লিখুন।', 'Cure or guarantee wording and legally restricted disease claims are rejected. Write only what the label is approved to say.'],
  dashboard: ['ড্যাশবোর্ড', 'Dashboard'], dTotal: ['মোট অর্ডার', 'Total orders'], dToday: ['আজকের অর্ডার', 'Orders today'], dSales: ['বিক্রয় (ডেলিভারি সম্পন্ন)', 'Sales (delivered)'], dMonth: ['এই মাসের বিক্রয়', 'Sales this month'], dOpen: ['চলমান অর্ডারের মূল্য', 'Value in progress'], dNewCust: ['নতুন গ্রাহক (৩০ দিন)', 'New customers (30 days)'], dAccounts: ['অ্যাকাউন্ট', 'Accounts'], dUnits: ['মোট স্টক', 'Units in stock'], dOut: ['স্টক শেষ', 'Out of stock'], dLow: ['কম স্টক', 'Low stock'], dWeek: ['গত ৭ দিনের অর্ডার', 'Orders, last 7 days'], dUntracked: ['স্টক হিসাব ছাড়া পণ্য', 'Products without stock count'],
  setStock: ['স্টক সেভ', 'Save stock'], trash: ['ট্র্যাশ', 'Trash'], restore: ['ফিরিয়ে আনুন', 'Restore'], purge: ['চিরতরে মুছুন', 'Delete forever'], movedTrash: ['ট্র্যাশে রাখা হয়েছে।', 'Moved to trash.'],
  tabCoupons: ['কুপন', 'Coupons'], code: ['কোড', 'Code'], ctype: ['ধরন', 'Type'], percent: ['শতাংশ (%)', 'Percent (%)'], flat: ['নির্দিষ্ট টাকা (₹)', 'Flat (₹)'], value: ['ছাড়ের পরিমাণ', 'Discount value'], maxDiscount: ['সর্বোচ্চ ছাড় ₹ (০ = সীমা নেই)', 'Max discount ₹ (0 = none)'], expires: ['শেষ তারিখ', 'Last date'], usageLimit: ['মোট কতবার (০ = সীমা নেই)', 'Total uses (0 = unlimited)'], once: ['এক ফোন নম্বরে একবার', 'Once per phone number'], showHome: ['হোমপেজে অফার হিসেবে দেখান', 'Show as offer on home page'], activeLbl: ['চালু', 'Active'], title_bn: ['অফারের লেখা (বাংলা)', 'Offer text (Bengali)'], title_en: ['অফারের লেখা (ইংরেজি)', 'Offer text (English)'], addCoupon: ['কুপন সেভ করুন', 'Save coupon'], used: ['ব্যবহার হয়েছে', 'Used'],
  tabDelivery: ['PIN চার্জ', 'PIN charges'], prefix: ['PIN বা PIN-এর শুরুর সংখ্যা', 'PIN or PIN prefix'], area: ['এলাকার নাম', 'Area name'], zoneFee: ['চার্জ (₹)', 'Charge (₹)'], addZone: ['এলাকা সেভ করুন', 'Save area'], zonesOnly: ['শুধু তালিকার PIN-এ ডেলিভারি দিন', 'Deliver only to listed PINs'], zoneHelp: ['যেমন 742 দিলে 742 দিয়ে শুরু সব PIN। সবচেয়ে দীর্ঘ মিলটি ধরা হয়; কিছু না মিললে সাধারণ ডেলিভারি চার্জ।', 'e.g. 742 covers every PIN starting 742. The longest match wins; otherwise the standard charge applies.'], lowStock: ['কম স্টকের সীমা', 'Low-stock level'],
  approve: ['অনুমোদন', 'Approve'], hide: ['লুকান', 'Hide'], rv_pending: ['অপেক্ষায়', 'Pending'], rv_approved: ['প্রকাশিত', 'Published'], rv_rejected: ['লুকানো', 'Hidden'], reviewGuide: ['গালাগাল, ব্যক্তিগত তথ্য বা চিকিৎসার দাবি থাকলে লুকান। শুধু কম রেটিং বলে লুকাবেন না।', 'Hide abuse, personal data or medical claims. Do not hide a review just for a low rating.'], flagged: ['চিকিৎসার দাবি থাকতে পারে', 'May contain a medical claim'],
  backups: ['ব্যাকআপ ও পুনরুদ্ধার', 'Backup & recovery'], recover: ['মুছে যাওয়া তথ্য ফেরান', 'Recover deleted data'], recoverHelp: ['শুধু যা এখন নেই তা ফিরবে; বর্তমান কোনো তথ্য বদলাবে না। লকার পাসওয়ার্ড লাগবে।', 'Only missing records come back; nothing current is changed. Needs the locker password.'], recovered: ['ফেরানো হয়েছে', 'Recovered'],
  resetCust: ['গ্রাহকের পাসওয়ার্ড রিসেট', 'Reset a customer password'], resetBtn: ['অস্থায়ী পাসওয়ার্ড তৈরি', 'Create temporary password'], resetNote: ['আগে ফোনে গ্রাহকের পরিচয় যাচাই করুন।', 'Verify the customer by phone first.'],
  e_claim: ['অনুমোদনহীন স্বাস্থ্য দাবি সরান:', 'Remove this unverified health claim:'], e_out_of_stock: ['এত পরিমাণ স্টকে নেই।', 'Not enough stock.'], e_not_deliverable: ['এই PIN-এ এখন ডেলিভারি নেই।', 'We do not deliver to this PIN yet.'], e_coupon_invalid: ['কুপন কোডটি সঠিক নয়।', 'That coupon code is not valid.'], e_coupon_expired: ['কুপনের মেয়াদ শেষ।', 'Coupon has expired.'], e_coupon_min: ['অর্ডারের মূল্য কুপনের জন্য কম।', 'Order is below the coupon minimum.'], e_coupon_used: ['কুপনটি আগেই ব্যবহার হয়েছে বা শেষ।', 'Coupon already used or finished.'], e_exists: ['এই নম্বরে অ্যাকাউন্ট আছে। লগইন করুন।', 'An account exists for this number. Please log in.'], e_bad_login: ['নম্বর বা পাসওয়ার্ড ভুল।', 'Wrong number or password.'], e_not_eligible: ['এই পণ্যের রিভিউ এখন দেওয়া যাবে না।', 'You cannot review this product yet.'], e_login_customer: ['আবার লগইন করুন।', 'Please log in again.'],
});
PAGES.privacy[0].push(['অ্যাকাউন্ট ও রিভিউ', 'অ্যাকাউন্ট খুললে নাম ও নম্বর এনক্রিপ্ট করে, পাসওয়ার্ড হ্যাশ করে রাখা হয়। অ্যাকাউন্ট যেকোনো সময় মুছতে পারেন; অর্ডারের তথ্য মুছতে আলাদা অনুরোধ করুন। রিভিউয়ে দেওয়া নাম ও লেখা সবাই দেখতে পারে।']);
PAGES.privacy[1].push(['Accounts and reviews', 'Account name and number are encrypted and the password is hashed. You can delete the account at any time; request order erasure separately. The name and text in a review are public.']);

;
'use strict';
/* Customer features: smart search, offers, reviews, account, tracking, policy pages, WhatsApp. */
let offerList = [], me = { loggedIn: false };
const FORMS = {};

/* ---------- smart search: both languages, spelling variants and small typos ---------- */
const fold = (s) => String(s || '').normalize('NFC').toLowerCase().replace(/ী/g, 'ি').replace(/ূ/g, 'ু').replace(/ণ/g, 'ন').replace(/[ষস]/g, 'শ').replace(/য(?!়)/g, 'জ').replace(/ৎ/g, 'ত').replace(/[ঁ়্]/g, '').replace(/[^\p{L}\p{M}\p{N}]+/gu, ' ').trim();
function distance(a, b) {
  let row = [...Array(b.length + 1).keys()];
  for (let i = 1; i <= a.length; i++) {
    const next = [i];
    for (let j = 1; j <= b.length; j++) next[j] = Math.min(next[j - 1] + 1, row[j] + 1, row[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
    row = next;
  }
  return row[b.length];
}
function score(p, words) {
  const name = fold(`${p.name_bn} ${p.name_en}`), rest = fold(`${p.uses_bn} ${p.uses_en} ${p.ingredients_bn} ${p.ingredients_en}`);
  let total = 0;
  for (const w of words) {
    const parts = name.split(' ');
    if (parts.some((x) => x.startsWith(w))) total += 10;
    else if (name.includes(w)) total += 7;
    else if (rest.includes(w)) total += 3;
    else if (w.length > 3 && parts.some((x) => distance(w, x.slice(0, w.length + 1)) <= (w.length > 6 ? 2 : 1))) total += 2;
    else return 0;
  }
  return total;
}
function searchProducts(q) {
  const words = fold(q).split(' ').filter(Boolean);
  if (!words.length) return products;
  return products.map((p) => [score(p, words), p]).filter((x) => x[0]).sort((a, b) => b[0] - a[0]).map((x) => x[1]);
}
function suggest(q) {
  const box = $('#suggest'), found = q.trim() && searchOpen ? searchProducts(q).slice(0, 5) : [];
  box.hidden = !found.length;
  box.style.top = $('#header').offsetHeight + 'px';
  box.innerHTML = found.map((p) => `<a href="#/product/${p.id}" data-pick><img src="${esc(p.image || 'data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxMDAgMTAwIj48Y2lyY2xlIGN4PSI1MCIgY3k9IjUwIiByPSI0OCIgZmlsbD0iIzE0NTMyZCIgc3Ryb2tlPSIjZDRhZjM3IiBzdHJva2Utd2lkdGg9IjQiLz48cGF0aCBkPSJNNTAgNTZDMjIgNTIgMjIgMjggMjQgMjJjMTggMiAzMCAxMiAyNiAzNFoiIGZpbGw9IiM4ZmNlN2EiLz48cGF0aCBkPSJNNTAgNTZDNzggNTIgNzggMjggNzYgMjJjLTE4IDItMzAgMTItMjYgMzRaIiBmaWxsPSIjYzZlOWE4Ii8+PHBhdGggZD0iTTI2IDU4aDQ4Yy0yIDE1LTEyIDIyLTI0IDIyUzI4IDczIDI2IDU4WiIgZmlsbD0iI2Q0YWYzNyIvPjxyZWN0IHg9IjM4IiB5PSI4MCIgd2lkdGg9IjI0IiBoZWlnaHQ9IjYiIHJ4PSIzIiBmaWxsPSIjZDRhZjM3Ii8+PC9zdmc+')}" alt=""><span>${esc(pick(p, 'name'))}</span><b>${money(p.price)}</b></a>`).join('');
}
document.addEventListener('click', (e) => { if (e.target.closest('[data-pick]')) { searchOpen = false; query = ''; setTimeout(() => { shell(); suggest(''); }); } }, true);

/* ---------- product extras ---------- */
const stars = (p) => (p.reviews ? `<div class="stars" aria-label="${p.rating}/5">${'★'.repeat(Math.round(p.rating))}${'☆'.repeat(5 - Math.round(p.rating))} <small>${num(p.rating)} (${num(p.reviews)})</small></div>` : '');
const stockNote = (p) => (p.expired ? `<div class="warn">${t('expired')}</div>` : !p.available ? `<div class="warn">${t('outOfStock')}</div>` : p.left ? `<div class="warn">${t('onlyLeft')}: ${num(p.left)}</div>` : '');
const orderButton = (p, cls) => (p.available ? `<a class="${cls}" href="#/order/${p.id}">🛒 ${t('orderNow')}</a>` : `<span class="${cls} off" aria-disabled="true">${t(p.expired ? 'expired' : 'outOfStock')}</span>`);
const waLink = (text) => (settings.whatsapp ? `https://wa.me/91${settings.whatsapp}?text=${encodeURIComponent(text || t('waHello'))}` : '');
const askButton = (p) => (settings.whatsapp ? `<a class="btn wa wide" target="_blank" rel="noopener" href="${waLink(`${t('waHello')}: ${pick(p, 'name')}`)}">💬 ${t('askWa')}</a>` : '');
function healthInfo(p) {
  const rows = [['licenceNo', p.licenceNo], ['batch', p.batch], ['expiry', p.expiry && new Date(p.expiry + '-01').toLocaleDateString(lang === 'bn' ? 'bn-IN' : 'en-IN', { month: 'long', year: 'numeric' })]];
  return `<section class="panel"><h3>${t('healthTitle')}</h3><dl>${rows.map(([k, v]) => `<dt>${t(k)}</dt><dd>${v ? esc(v) : `<span class="muted">${t('notGiven')}</span>`}</dd>`).join('')}</dl><p class="warn">⚕️ ${t('consult')}</p></section>`;
}
async function loadReviews() {
  const box = $('#reviews'); if (!box) return;
  const id = Number(box.dataset.id);
  const r = await api('/api/reviews?productId=' + id);
  box.innerHTML = `<section class="panel"><h3>${t('reviews')}</h3>${r.list.length ? r.list.map((x) => `<div class="review"><div class="stars">${'★'.repeat(x.rating)}${'☆'.repeat(5 - x.rating)}</div><b>${esc(x.name)}</b> <small class="muted">✔ ${t('verified')}</small><p>${esc(x.body)}</p></div>`).join('') : `<p class="muted">${t('noReviews')}</p>`}
    ${r.canReview ? `<form class="form" id="reviewForm"><h4 class="full">${t('writeReview')}</h4><input type="hidden" name="productId" value="${id}">
      <label>${t('rating')}<select name="rating">${[5, 4, 3, 2, 1].map((n) => `<option value="${n}">${'★'.repeat(n)}</option>`).join('')}</select></label>
      <label>${t('yourName')}<input name="name" required maxlength="40"></label><label class="full">${t('reviewText')}<textarea name="body" required maxlength="600" rows="3"></textarea></label><button class="btn full">${t('sendReview')}</button></form>` : `<p class="muted">${t('reviewRule')}</p>`}</section>`;
}
FORMS.reviewForm = async (f, body) => { await api('/api/reviews', 'POST', body); f.innerHTML = `<p class="note full">${t('reviewPending')}</p>`; };

/* ---------- home extras ---------- */
const quickLinks = () => `<div class="quick"><a href="#/track">📦 ${t('quickTrack')}</a><a href="#/account">👤 ${t('account')}</a></div>`;
function offers() {
  if (!offerList.length) return '';
  return `<h2 class="title">${t('offersTitle')}</h2><div class="offers">${offerList.map((o) => `<div class="offer"><b>${o.type === 'percent' ? num(o.value) + '%' : money(o.value)} ${t('off')}</b><p>${esc(pick(o, 'title'))}</p><button class="btn gold sm" data-act="usecode" data-v="${esc(o.code)}">${t('useCode')}: ${esc(o.code)}</button>${o.minOrder ? `<small>${t('minOrder')} ${money(o.minOrder)}</small>` : ''}</div>`).join('')}</div>`;
}

/* ---------- pages ---------- */
const input = (k, attrs = '', label = k) => `<label class="full">${t(label)}<input name="${k}" ${attrs}></label>`;
function trackPage() {
  return `<h1 class="title">📦 ${t('track')}</h1><form class="panel form narrow" id="trackForm">${input('orderId', 'required maxlength="30" autocapitalize="characters" placeholder="SD-000000-XXXXXXXX"')}${input('mobile', 'required inputmode="tel" maxlength="14"')}<p class="full muted">🔒 ${t('trackHelp')}</p><button class="btn full">${t('trackBtn')}</button><div class="full" id="trackOut"></div></form>`;
}
function accountPage() {
  if (!me.loggedIn) {
    return `<h1 class="title">👤 ${t('account')}</h1><form class="panel form narrow" id="custLogin"><h3 class="full">${t('login')}</h3>${input('mobile', 'required inputmode="tel" maxlength="14" autocomplete="tel"')}${input('password', 'type="password" required maxlength="128" autocomplete="current-password"', 'customerPw')}<button class="btn full">${t('login')}</button></form>
    <form class="panel form narrow" id="custRegister"><h3 class="full">${t('register')}</h3>${input('name', 'required maxlength="80" autocomplete="name"')}${input('mobile', 'required inputmode="tel" maxlength="14"')}${input('password', 'type="password" required minlength="8" maxlength="128" autocomplete="new-password"', 'customerPw')}
    <label class="full check"><input type="checkbox" name="consent"> <span>${t('consent')}</span></label><p class="full muted">${t('acctNote')}</p><button class="btn gold full">${t('register')}</button></form>`;
  }
  return `<h1 class="title">👤 ${t('welcome')}, ${esc(me.name)}</h1><p class="center">${esc(me.mobile)} · <button class="btn ghost sm" data-act="custlogout">${t('logout')}</button></p>
    <h2 class="title">${t('history')}</h2><div id="mine">…</div>
    <details class="panel narrow"><summary>⚙️ ${t('changeMyPw')} / ${t('deleteAccount')} ▾</summary>
    <form class="form" id="custPassword">${input('current', 'type="password" required', 'curPw')}${input('next', 'type="password" required minlength="8"', 'newPw')}<button class="btn full">${t('changeMyPw')}</button></form><hr>
    <form class="form" id="custDelete">${input('current', 'type="password" required', 'curPw')}<button class="btn danger full">${t('deleteAccount')}</button></form></details>`;
}
async function signedIn(profile) { me = profile; render(); }
FORMS.custLogin = async (f, body) => signedIn(await api('/api/account/login', 'POST', body));
FORMS.custRegister = async (f, body) => signedIn(await api('/api/account/register', 'POST', { ...body, consent: f.consent.checked }));
FORMS.custPassword = async (f, body) => { await api('/api/account/password', 'POST', body); f.reset(); toast(t('saved')); };
FORMS.custDelete = async (f, body) => signedIn(await api('/api/account/delete', 'POST', body));
const policy = (text) => `<section class="panel narrow">${text.split('\n').filter(Boolean).map((l) => `<p>• ${esc(l)}</p>`).join('')}</section>`;
function grievance() {
  return `<section class="panel narrow"><h3>${t('grievanceTitle')}</h3><p>${esc(settings.grievanceName) || t('notGiven')}<br>${esc(settings.grievanceContact)}</p><p class="muted">${t('grievanceTime')}</p></section>`;
}
const returnsPage = () => `<h1 class="title">${t('returns')}</h1>${policy(pick(settings, 'returnPolicy'))}${grievance()}<section class="panel narrow"><h3>${t('support')}</h3><p>${phone(settings.supportPhone)}</p></section>`;
function aboutPage() {
  const rows = ['businessName', 'ownerName', 'shopAddress', 'drugLicence', 'gstin', 'email'];
  return `<h1 class="title">${t('about')}</h1><section class="panel narrow"><dl>${rows.map((k) => `<dt>${t(k)}</dt><dd>${settings[k] ? esc(settings[k]) : `<span class="muted">${t('notGiven')}</span>`}</dd>`).join('')}</dl><p>${t('support')}: ${phone(settings.supportPhone)}</p></section>${grievance()}<p class="muted center">${t('disclaimer')}</p>`;
}
function prefill() {
  if (me.loggedIn) { draft.name ||= me.name; draft.mobile ||= me.mobile; }
  if (draft.coupon === undefined) draft.coupon = pickedCode;
}
let pickedCode = '';
function afterRender(route) {
  const wa = $('#wa'); wa.hidden = !settings.whatsapp; if (settings.whatsapp) wa.href = waLink();
  document.title = route === 'product' ? `${$('.detail h1')?.textContent || ''} | ${t('brand')}` : `${t('brand')} | SALIMIYA DAWAKHANA`;
  if (route === 'product') loadReviews().catch(() => {});
  if (route === 'account' && me.loggedIn) { clearInterval(poll); poll = setInterval(refreshMine, 10000); refreshMine(); }
}
const SHOP_ACTIONS = {
  usecode: (el) => { pickedCode = el.dataset.v; draft.coupon = pickedCode; toast(`${t('coupon')}: ${pickedCode}`); $('#products').scrollIntoView({ behavior: 'smooth' }); },
  applycoupon: () => { saveDraft(); totals(true); },
  custlogout: async () => { await api('/api/account/logout', 'POST'); pickedCode = ''; draft = {}; await signedIn({ loggedIn: false }); toast(t('loggedOut')); },
};

;
'use strict';
const $ = (s, r = document) => r.querySelector(s);
const store = { get(k) { try { return localStorage.getItem(k); } catch { return null; } }, set(k, v) { try { localStorage.setItem(k, v); } catch {} } };
let lang = store.get('sd_lang') === 'en' ? 'en' : 'bn';
let theme = store.get('sd_theme') || 'light';
let products = [], settings = {}, csrf = '', query = '', searchOpen = false;

const esc = (v) => String(v ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const t = (k) => (T[k] ? T[k][lang === 'bn' ? 0 : 1] : k);
const pick = (o, k) => o[`${k}_${lang}`] || o[`${k}_${lang === 'bn' ? 'en' : 'bn'}`] || '';
const num = (n) => Number(n).toLocaleString(lang === 'bn' ? 'bn-IN' : 'en-IN');
const money = (n) => '₹' + num(n);
const routeParts = () => (location.hash.startsWith('#/') ? location.hash.slice(2) : '').split('/');
const date = (ms) => new Date(ms).toLocaleString(lang === 'bn' ? 'bn-IN' : 'en-IN', { dateStyle: 'medium', timeStyle: 'short' });
const list = (text) => `<ul class="ticks">${text.split('\n').filter(Boolean).map((l) => `<li>${esc(l)}</li>`).join('')}</ul>`;

async function api(url, method = 'GET', body, opts) {
  try { return await LOCAL.handle(method, url, body, opts || {}); }
  catch (e) { if (e && e.__fail) throw Object.assign(new Error(e.code), e.extra || {}, { status: e.status }); throw e; }
}
function toast(msg) { const el = $('#toast'); el.textContent = msg; el.classList.add('show'); clearTimeout(el._t); el._t = setTimeout(() => el.classList.remove('show'), 3200); }
const errorText = (e) => (T['e_' + e.message] ? t('e_' + e.message) + (e.word ? ` “${e.word}”` : '') : t('e_generic'));

const phone = (p) => (p ? `<a class="tel" href="tel:${esc(p)}">📞 ${esc(p)}</a>` : `<span class="muted">${t('notSet')}</span>`);

/* ---------- shell ---------- */
function shell() {
  document.documentElement.lang = lang;
  document.documentElement.dataset.theme = theme;
  $('#header').innerHTML = `<div class="bar">
    <a class="logo" href="#/"><img src="data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxMDAgMTAwIj48Y2lyY2xlIGN4PSI1MCIgY3k9IjUwIiByPSI0OCIgZmlsbD0iIzE0NTMyZCIgc3Ryb2tlPSIjZDRhZjM3IiBzdHJva2Utd2lkdGg9IjQiLz48cGF0aCBkPSJNNTAgNTZDMjIgNTIgMjIgMjggMjQgMjJjMTggMiAzMCAxMiAyNiAzNFoiIGZpbGw9IiM4ZmNlN2EiLz48cGF0aCBkPSJNNTAgNTZDNzggNTIgNzggMjggNzYgMjJjLTE4IDItMzAgMTItMjYgMzRaIiBmaWxsPSIjYzZlOWE4Ii8+PHBhdGggZD0iTTI2IDU4aDQ4Yy0yIDE1LTEyIDIyLTI0IDIyUzI4IDczIDI2IDU4WiIgZmlsbD0iI2Q0YWYzNyIvPjxyZWN0IHg9IjM4IiB5PSI4MCIgd2lkdGg9IjI0IiBoZWlnaHQ9IjYiIHJ4PSIzIiBmaWxsPSIjZDRhZjM3Ii8+PC9zdmc+" alt="" width="42" height="42"><span><b>${t('brand')}</b><small>${lang === 'bn' ? 'SALIMIYA DAWAKHANA' : 'সেলিমিয়া দাওয়াখানা'}</small></span></a>
    <div class="icons">
      ${bell.show ? `<button data-act="bell" class="bell" aria-label="${t('notifications')}">🔔${bell.unseen.size ? `<i>${num(bell.unseen.size)}</i>` : ''}</button>` : ''}
      <button data-act="search" aria-label="${t('search')}">🔍</button>
      <button data-act="lang" aria-label="${t('language')}" class="langbtn">${lang === 'bn' ? 'EN' : 'বাং'}</button>
      <button data-act="drawer" aria-label="${t('settings')}">⚙️</button>
    </div></div>
    <div class="searchbar" ${searchOpen ? '' : 'hidden'}><input id="q" type="search" placeholder="${t('searchHint')}" aria-label="${t('search')}" value="${esc(query)}"></div>`;
  $('#fab').setAttribute('aria-label', t('settings'));
  const route = routeParts()[0];
  const ordersOn = route === 'orders' || route === 'order';
  const homeOn = route === '' || route === 'product';
  $('#bottom').innerHTML = `<a href="#/" class="${homeOn ? 'on' : ''}"><span>🏠</span>${t('home')}</a><a href="#/orders" class="${ordersOn ? 'on' : ''}"><span>🛒</span>${t('orders')}</a>`;
  $('#drawer').innerHTML = `<div class="dhead"><b>${t('settings')}</b><button data-act="close" aria-label="${t('close')}">✕</button></div>
    <p class="muted">${t('language')}</p><div class="seg"><button data-act="bn" class="${lang === 'bn' ? 'on' : ''}">বাংলা</button><button data-act="en" class="${lang === 'en' ? 'on' : ''}">English</button></div>
    <button class="row" data-act="theme">${theme === 'light' ? '🌙 ' + t('dark') : '☀️ ' + t('light')}</button>
    <a class="row" href="#/admin">🔑 ${t('adminLogin')}</a><a class="row" href="#/admin">🔐 ${t('locker')}</a><a class="row" href="#/admin/notify">🔔 ${t('notifyMgmt')}</a>
    <div class="row static">🏍️ ${t('deliveryContact')} ${esc(settings.deliveryBoyName)}<br>${phone(settings.deliveryPhone)}</div>
    <div class="row static">🩺 ${t('doctorContact')} ${esc(settings.doctorName)}<br>${phone(settings.doctorPhone)}</div>
    <div class="row static">🎧 ${t('support')}<br>${phone(settings.supportPhone)}</div>
    <a class="row" href="#/account">👤 ${t('account')}</a><a class="row" href="#/track">📦 ${t('track')}</a>
    <a class="row" href="#/returns">↩️ ${t('returns')}</a><a class="row" href="#/about">🏪 ${t('about')}</a>
    <a class="row" href="#/privacy">🛡️ ${t('privacy')}</a><a class="row" href="#/terms">📜 ${t('terms')}</a>
    <button class="row" data-act="logout">🚪 ${t('logout')}</button>`;
  $('#footer').innerHTML = `<div class="foot">
    <section><img src="data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxMDAgMTAwIj48Y2lyY2xlIGN4PSI1MCIgY3k9IjUwIiByPSI0OCIgZmlsbD0iIzE0NTMyZCIgc3Ryb2tlPSIjZDRhZjM3IiBzdHJva2Utd2lkdGg9IjQiLz48cGF0aCBkPSJNNTAgNTZDMjIgNTIgMjIgMjggMjQgMjJjMTggMiAzMCAxMiAyNiAzNFoiIGZpbGw9IiM4ZmNlN2EiLz48cGF0aCBkPSJNNTAgNTZDNzggNTIgNzggMjggNzYgMjJjLTE4IDItMzAgMTItMjYgMzRaIiBmaWxsPSIjYzZlOWE4Ii8+PHBhdGggZD0iTTI2IDU4aDQ4Yy0yIDE1LTEyIDIyLTI0IDIyUzI4IDczIDI2IDU4WiIgZmlsbD0iI2Q0YWYzNyIvPjxyZWN0IHg9IjM4IiB5PSI4MCIgd2lkdGg9IjI0IiBoZWlnaHQ9IjYiIHJ4PSIzIiBmaWxsPSIjZDRhZjM3Ii8+PC9zdmc+" alt="" width="54" height="54"><h3>${t('brand')}</h3><p>${t('tagline')}</p></section>
    <section><h4>${t('contactUs')}</h4><p>${t('support')}: ${phone(settings.supportPhone)}</p><p>${t('doctorContact')}: ${phone(settings.doctorPhone)}</p>${settings.email ? `<p><a href="mailto:${esc(settings.email)}">✉️ ${esc(settings.email)}</a></p>` : ''}${settings.shopAddress ? `<p>📍 ${esc(settings.shopAddress)}</p>` : ''}</section>
    <section><h4>${t('deliveryInfo')}</h4><p class="pre">${esc(pick(settings, 'deliveryInfo'))}</p><p>${t('deliveryContact')}: ${phone(settings.deliveryPhone)}</p></section>
    <section><p><a href="#/track">${t('track')}</a></p><p><a href="#/returns">${t('returns')}</a></p><p><a href="#/about">${t('about')}</a></p><p><a href="#/privacy">${t('privacy')}</a></p><p><a href="#/terms">${t('terms')}</a></p>${waLink() ? `<p><a href="${waLink()}" target="_blank" rel="noopener">💬 WhatsApp</a></p>` : ''}${settings.drugLicence ? `<p>${t('drugLicence')}: ${esc(settings.drugLicence)}</p>` : ''}<p class="muted">${t('disclaimer')}</p></section>
    </div><p class="copy">© ${new Date().getFullYear()} ${t('brand')}</p>`;
}

/* Original illustration of a delivery rider; animated with CSS. */
const RIDER = `<svg class="rider" viewBox="0 0 320 220" role="img" aria-label="delivery rider">
<g class="speed" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity=".7"><path d="M8 80h42"/><path d="M20 108h30"/><path d="M4 136h36"/></g>
<g class="bob">
 <rect x="58" y="62" width="66" height="58" rx="10" fill="#d4af37"/><rect x="58" y="76" width="66" height="7" fill="#a8861f"/><path d="M91 90c12 0 18 8 18 16-12 2-20-4-18-16Zm0 0c-12 0-18 8-18 16 12 2 20-4 18-16Z" fill="#14532d"/>
 <path d="M140 134l52-6 6 40" fill="none" stroke="#23415c" stroke-width="19" stroke-linecap="round" stroke-linejoin="round"/>
 <path d="M144 132l16-55q18-8 30 6l-14 52Z" fill="#2f9e5b"/>
 <path d="M172 88l24 28 36-6" fill="none" stroke="#258049" stroke-width="13" stroke-linecap="round" stroke-linejoin="round"/>
 <circle cx="183" cy="55" r="19" fill="#e0a878"/><path d="M162 56a22 22 0 0 1 44-6l-20 2-6 14q-15 0-18-10Z" fill="#fff"/><path d="M188 50h20l-2 9h-16Z" fill="#14532d"/><circle cx="196" cy="58" r="2.2" fill="#3b2415"/><path d="M190 67q6 3 11-1" fill="none" stroke="#8a4b2d" stroke-width="2"/>
 <path d="M70 150q6-30 44-28h62l18 38h20l18-52 20 4-4 24q22 8 28 30h-30l-14 12H118q-8-26-48-28Z" fill="#f7f7f2"/>
 <path d="M112 134h58l12 26h-62Z" fill="#14532d"/><path d="M232 108l-6-18h18" fill="none" stroke="#333" stroke-width="7" stroke-linecap="round"/><circle cx="252" cy="116" r="7" fill="#ffe27a"/><path d="M236 112l30 66" stroke="#555" stroke-width="7"/>
</g>
<g class="wheel w1"><circle cx="92" cy="178" r="30" fill="#222"/><circle cx="92" cy="178" r="17" fill="#cfd5d1"/><path d="M92 161v34M75 178h34M80 166l24 24M104 166l-24 24" stroke="#555" stroke-width="3"/></g>
<g class="wheel w2"><circle cx="264" cy="178" r="30" fill="#222"/><circle cx="264" cy="178" r="17" fill="#cfd5d1"/><path d="M264 161v34M247 178h34M252 166l24 24M276 166l-24 24" stroke="#555" stroke-width="3"/></g>
</svg>`;

/* ---------- pages ---------- */
const sampleTag = (p) => (p.sample ? `<em class="tag">${t('sample')}</em>` : '');
function card(p, i) {
  return `<article class="card" data-i="${i % 6}">
    <a class="pic" href="#/product/${p.id}"><img src="${esc(p.image || 'data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxMDAgMTAwIj48Y2lyY2xlIGN4PSI1MCIgY3k9IjUwIiByPSI0OCIgZmlsbD0iIzE0NTMyZCIgc3Ryb2tlPSIjZDRhZjM3IiBzdHJva2Utd2lkdGg9IjQiLz48cGF0aCBkPSJNNTAgNTZDMjIgNTIgMjIgMjggMjQgMjJjMTggMiAzMCAxMiAyNiAzNFoiIGZpbGw9IiM4ZmNlN2EiLz48cGF0aCBkPSJNNTAgNTZDNzggNTIgNzggMjggNzYgMjJjLTE4IDItMzAgMTItMjYgMzRaIiBmaWxsPSIjYzZlOWE4Ii8+PHBhdGggZD0iTTI2IDU4aDQ4Yy0yIDE1LTEyIDIyLTI0IDIyUzI4IDczIDI2IDU4WiIgZmlsbD0iI2Q0YWYzNyIvPjxyZWN0IHg9IjM4IiB5PSI4MCIgd2lkdGg9IjI0IiBoZWlnaHQ9IjYiIHJ4PSIzIiBmaWxsPSIjZDRhZjM3Ii8+PC9zdmc+')}" alt="${esc(pick(p, 'name'))}" loading="lazy">${sampleTag(p)}${(p.images || []).length > 1 ? `<span class="imgcount">🖼️ ${num(p.images.length)}</span>` : ''}</a>
    <div class="body"><h3><a href="#/product/${p.id}">${esc(pick(p, 'name'))}</a></h3><div class="price">${money(p.price)}</div>${stars(p)}${stockNote(p)}
    ${pick(p, 'description') ? `<p class="desc">${esc(pick(p, 'description'))}</p>` : ''}
    ${pick(p, 'uses') ? `<p><b>${t('uses')}:</b> ${esc(pick(p, 'uses'))}</p>` : ''}
    ${pick(p, 'benefits') ? `<p class="clamp"><b>${t('benefits')}:</b> ${esc(pick(p, 'benefits').split('\n').join(' • '))}</p>` : ''}
    ${pick(p, 'usage') ? `<p class="clamp"><b>${t('usage')}:</b> ${esc(pick(p, 'usage').split('\n').join(' • '))}</p>` : ''}
    ${pick(p, 'warnings') ? `<p class="warn clamp">⚠️ ${esc(pick(p, 'warnings').split('\n').join(' • '))}</p>` : ''}
    <div class="actions"><a class="btn ghost" href="#/product/${p.id}">${t('details')}</a>${orderButton(p, 'btn')}</div></div></article>`;
}
function grid() {
  const found = searchProducts(query);
  return found.length ? found.map(card).join('') : `<p class="empty">${t('noProducts')}</p>`;
}
function home() {
  return `<section class="hero">
    <div class="htext"><h1>${t('heroTitle')}</h1><p class="pre">${esc(pick(settings, 'deliveryInfo'))}</p><button class="btn gold" data-act="toproducts">${t('shopNow')}</button></div>
    <div class="scene">${RIDER}<div class="road"></div></div>
    <div class="contact glass"><span>🏍️ ${t('deliveryContact')}:</span> ${phone(settings.deliveryPhone)}</div></section>
    <ul class="chips"><li>💵 ${t('b1')}</li><li>🔒 ${t('b2')}</li><li>🏠 ${t('b3')}</li></ul>
    ${quickLinks()}${offers()}
    <h2 class="title" id="products">${t('ourProducts')}</h2><div class="grid" id="grid">${grid()}</div>`;
}
function productPage(id) {
  const p = products.find((x) => x.id === Number(id));
  if (!p) return `<p class="empty">${t('noProducts')}</p>`;
  const block = (k, asList) => (pick(p, k) ? `<section class="panel"><h3>${t(k)}</h3>${asList ? list(pick(p, k)) : `<p class="pre">${esc(pick(p, k))}</p>`}</section>` : '');
  return `<a class="back" href="#/">← ${t('back')}</a><div class="detail">
    ${gallery(p)}
    <div><h1>${esc(pick(p, 'name'))}</h1><div class="price xl">${money(p.price)}</div>${stars(p)}${stockNote(p)}<p>${esc(pick(p, 'uses'))}</p>
    ${orderButton(p, 'btn wide')}${askButton(p)}${healthInfo(p)}
    ${block('description')}${block('benefits', 1)}${block('ingredients')}${block('manufacturer')}${block('usage', 1)}${block('claims', 1)}${block('warnings', 1)}
    <p class="muted">${t('disclaimer')}</p><div id="reviews" data-id="${p.id}"></div></div></div>`;
}

const badge = (s) => `<span class="badge s-${esc(s)}">${t('st_' + s)}</span>`;
const FLOW = ['confirmed', 'packed', 'shipped', 'delivered'];
const timeline = (status) => (status === 'cancelled' ? '' : `<ol class="timeline">${FLOW.map((s, i) => `<li class="${FLOW.indexOf(status) >= i ? 'on' : ''}">${t('st_' + s)}</li>`).join('')}</ol>`);
function payInfo(o) {
  const upi = o.payment === 'upi_online' && !o.paid && o.status !== 'cancelled' && settings.upiId;
  const link = upi && 'upi://pay?' + new URLSearchParams({ pa: settings.upiId, pn: settings.upiName || 'SALIMIYA DAWAKHANA', am: String(o.total), cu: 'INR', tn: o.id });
  return `${o.discount ? `<p>🏷️ ${esc(o.coupon)}: −${money(o.discount)}</p>` : ''}<p>💳 ${t('pm_' + o.payment)}${o.paid ? ` · ✅ ${t('paid')}` : ''}</p>${upi ? `<div class="note upi"><p>${t('upiHow')}</p><p class="mono"><b>${esc(settings.upiId)}</b> ${esc(settings.upiName)}</p><a class="btn gold sm" href="${esc(link)}">${t('upiOpen')} · ${money(o.total)}</a></div>` : ''}`;
}
const orderCard = (o) => `<div class="panel order"><div class="between"><b class="mono">${esc(o.id)}</b>${badge(o.status)}</div>
  <p>${esc(lang === 'bn' ? o.product_bn : o.product_en)} × ${num(o.qty)} — <b>${money(o.total)}</b></p>${timeline(o.status)}${payInfo(o)}${liveBtn(o)}${typeof cancelBtn === 'function' ? cancelBtn(o) : ''}
  <p class="muted">${date(o.created)}${o.name ? ` · ${esc(o.name)} · ${esc(o.mobile)} · ${esc(o.pin)}` : ''}</p></div>`;
const field = (k, attrs = '', wide) => `<label class="${wide ? 'full' : ''}">${t(k)}<input name="${k}" ${attrs}></label>`;

let poll;
async function refreshMine() {
  const box = $('#mine');
  if (!box) return clearInterval(poll);
  if (document.hidden) return;
  try {
    const rows = await api('/api/my-orders');
    const html = rows.length ? rows.map(orderCard).join('') : `<p class="empty">${t('noOrders')}</p>`;
    if (box._html !== html) { box.innerHTML = html; box._html = html; } // the customer sees status changes without reloading
  } catch (e) { box.textContent = errorText(e); }
}
function ordersPage() {
  clearInterval(poll);
  poll = setInterval(refreshMine, 10000);
  setTimeout(refreshMine);
  return `<a class="btn big-cta" href="#/order">➕ ${t('newOrder')}</a>
    <h2 class="title">${t('myOrders')}</h2><div id="mine">…</div>
    <form class="panel form" id="trackForm"><h3 class="full">${t('track')}</h3>${field('orderId', 'required maxlength="30" autocapitalize="characters"')}${field('mobile', 'required inputmode="tel" maxlength="14"')}<button class="btn full">${t('trackBtn')}</button><div class="full" id="trackOut"></div></form>`;
}

const STATES = ['West Bengal', 'Assam', 'Tripura', 'Bihar', 'Jharkhand', 'Odisha', 'Andhra Pradesh', 'Arunachal Pradesh', 'Chhattisgarh', 'Delhi', 'Goa', 'Gujarat', 'Haryana', 'Himachal Pradesh', 'Jammu and Kashmir', 'Karnataka', 'Kerala', 'Ladakh', 'Madhya Pradesh', 'Maharashtra', 'Manipur', 'Meghalaya', 'Mizoram', 'Nagaland', 'Punjab', 'Rajasthan', 'Sikkim', 'Tamil Nadu', 'Telangana', 'Uttar Pradesh', 'Uttarakhand', 'Andaman and Nicobar Islands', 'Chandigarh', 'Dadra and Nagar Haveli and Daman and Diu', 'Lakshadweep', 'Puducherry'];
const STATE_BN = { 'West Bengal': 'পশ্চিমবঙ্গ', Assam: 'আসাম', Tripura: 'ত্রিপুরা', Bihar: 'বিহার', Jharkhand: 'ঝাড়খণ্ড', Odisha: 'ওড়িশা' };
let draft = {}, requestId = '';
const payOptions = () => [settings.payCod && 'cod', settings.payUpiDelivery && 'upi_delivery', settings.payUpiOnline && settings.upiId && 'upi_online'].filter(Boolean);
const newRequestId = () => [...crypto.getRandomValues(new Uint8Array(16))].map((b) => b.toString(16).padStart(2, '0')).join('');

function orderPage(pid) {
  if (pid) draft.productId = pid;
  requestId ||= newRequestId();
  setTimeout(() => { prefill(); restoreDraft(); totals(); });
  const steps = [1, 2, 3].map((n) => `<li data-step="${n}" class="${n === 1 ? 'on' : ''}"><b>${num(n)}</b>${t('step' + n)}</li>`).join('');
  return `<a class="back" href="#/orders">← ${t('back')}</a><ol class="steps">${steps}</ol>
  <form id="orderForm" novalidate>
    <fieldset class="panel form" data-pane="1">
      ${field('name', 'required maxlength="80" autocomplete="name"', 1)}
      ${field('mobile', 'required inputmode="tel" maxlength="14" autocomplete="tel"')}${field('altPhone', 'inputmode="tel" maxlength="14"')}
      ${field('village', 'required maxlength="100"')}
      <label class="full">${t('address')}<textarea name="address" required maxlength="300" rows="3" autocomplete="street-address"></textarea></label>
      <div class="full geo"><input type="hidden" name="lat"><input type="hidden" name="lng"><input type="hidden" name="acc"><button type="button" class="btn ghost wide" data-act="geo">📍 ${t('geoAdd')}</button><p class="muted" id="geoState">${t('geoWhy')}</p></div>
      ${field('postOffice', 'required maxlength="80"')}${field('policeStation', 'required maxlength="80"')}${field('district', 'required maxlength="80"')}
      <label>${t('state')}<select name="state">${STATES.map((s) => `<option value="${s}">${lang === 'bn' ? STATE_BN[s] || s : s}</option>`).join('')}</select></label>
      ${field('pin', 'required inputmode="numeric" maxlength="6" autocomplete="postal-code"')}
      <button type="button" class="btn full" data-act="step2">${t('next')} →</button>
    </fieldset>
    <fieldset class="panel form" data-pane="2" hidden>
      <label class="full">${t('productId')}<select name="productId" required><option value="">— ${t('choose')} —</option>${products.filter((p) => p.available).map((p) => `<option value="${p.id}">${esc(pick(p, 'name'))} — ${money(p.price)}</option>`).join('')}</select></label>
      <label class="full">${t('qty')}<span class="qty"><button type="button" data-act="minus" aria-label="−">−</button><input name="qty" type="number" min="1" max="20" value="1"><button type="button" data-act="plus" aria-label="+">+</button></span></label>
      <button type="button" class="btn ghost" data-act="step1">← ${t('back')}</button><button type="button" class="btn" data-act="step3">${t('next')} →</button>
    </fieldset>
    <fieldset class="panel form" data-pane="3" hidden>
      <div class="full" id="review"></div><label class="full">${t('coupon')}<span class="qty"><input name="coupon" maxlength="20" autocapitalize="characters" placeholder="${t('couponHint')}"><button type="button" class="btn ghost sm apply" data-act="applycoupon">${t('apply')}</button></span></label><div class="full pays"><b>${t('payTitle')}</b>${payOptions().map((k, i) => `<label class="check pay"><input type="radio" name="payment" value="${k}" ${i ? '' : 'checked'}> <span>${t('pm_' + k)}</span></label>`).join('')}</div>
      <p class="full note">🔒 ${t('payment')}</p>
      <label class="full check"><input type="checkbox" name="consent"> <span>${t('consent')} — <a href="#/privacy">${t('privacy')}</a></span></label>
      <button type="button" class="btn ghost" data-act="step2">← ${t('back')}</button><button class="btn gold" id="confirm">✔ ${t('confirm')}</button>
    </fieldset>
    <div class="summary glass" id="totals"></div>
  </form>`;
}
function saveDraft() { const f = $('#orderForm'); if (f) { draft = Object.fromEntries(new FormData(f)); draft.consent = f.consent.checked; } }
function restoreDraft() {
  const f = $('#orderForm'); if (!f) return;
  for (const [k, v] of Object.entries(draft)) if (f.elements[k]) { if (k === 'consent') f.elements[k].checked = v; else f.elements[k].value = v; }
  if (!f.state.value) f.state.value = STATES[0];
  if (!f.querySelector('[name=payment]:checked')) f.querySelector('[name=payment]')?.click();
}
function amounts() {
  const f = $('#orderForm'); const p = products.find((x) => x.id === Number(f.productId.value));
  const qty = Math.min(20, Math.max(1, parseInt(f.qty.value, 10) || 1));
  const sub = p ? p.price * qty : 0;
  const fee = !p || (settings.freeAbove > 0 && sub >= settings.freeAbove) ? 0 : settings.deliveryFee;
  return { p, qty, sub, fee, total: sub + fee };
}
let quoteSeq = 0, quoteTimer, lastQuote = null;
function totals(now) {
  clearTimeout(quoteTimer);
  quoteTimer = setTimeout(fetchQuote, now ? 0 : 350);
}
// The amount shown is the server's own calculation (delivery charge by PIN, coupon, stock).
async function fetchQuote() {
  const f = $('#orderForm'); if (!f) return;
  const a = amounts(), seq = ++quoteSeq;
  let q = { sub: 0, discount: 0, fee: 0, total: 0, deliverable: true };
  if (a.p) { try { q = await api('/api/quote', 'POST', { productId: a.p.id, qty: a.qty, pin: bnDigits(f.pin.value.trim()), coupon: f.coupon.value }); } catch (e) { return toast(errorText(e)); } }
  if (seq !== quoteSeq || !$('#totals')) return;
  lastQuote = q;
  const row = (k, v, cls = '') => `<div class="between ${cls}"><span>${k}</span><span>${v}</span></div>`;
  $('#totals').innerHTML = row(t('subtotal'), money(q.sub)) + (q.discount ? row(`${t('discount')} (${esc(q.coupon)})`, '−' + money(q.discount), 'save') : '')
    + row(t('fee') + (q.area ? ` (${esc(q.area)})` : ''), q.fee ? money(q.fee) : t('free')) + `<div class="between grand"><b>${t('total')}</b><b>${money(q.total)}</b></div>`
    + (q.couponError ? `<p class="warn">${t('e_coupon_' + q.couponError)}</p>` : '') + (q.deliverable ? '' : `<p class="warn">${t('e_not_deliverable')}</p>`) + (q.stockShort ? `<p class="warn">${t('e_out_of_stock')}</p>` : '');
}
function mark(fields) {
  const f = $('#orderForm') || $('#app');
  f.querySelectorAll('.bad').forEach((e) => e.classList.remove('bad'));
  fields.forEach((n) => f.querySelector(`[name="${n}"]`)?.classList.add('bad'));
}
const bnDigits = (v) => v.replace(/[০-৯]/g, (d) => '০১২৩৪৫৬৭৮৯'.indexOf(d));
function checkAddress() {
  const f = $('#orderForm'), v = (n) => f.elements[n].value.trim(), bad = [];
  for (const n of ['name', 'village', 'postOffice', 'policeStation', 'district']) if (v(n).length < 2) bad.push(n);
  if (v('address').length < 5) bad.push('address');
  if (!/^[6-9]\d{9}$/.test(bnDigits(v('mobile')).replace(/[\s-]/g, '').replace(/^(\+91|91(?=\d{10}$)|0(?=\d{10}$))/, ''))) bad.push('mobile');
  if (v('altPhone') && !/^\+?\d{8,13}$/.test(bnDigits(v('altPhone')).replace(/[\s-]/g, ''))) bad.push('altPhone');
  if (!/^[1-9]\d{5}$/.test(bnDigits(v('pin')))) bad.push('pin');
  return bad;
}
function showStep(n) {
  if (n > 1) { const bad = checkAddress(); if (bad.length) { mark(bad); toast(t('e_invalid_fields')); return showStep(1); } }
  if (n > 2 && !amounts().p) { mark(['productId']); toast(t('e_invalid_fields')); return showStep(2); }
  const f = $('#orderForm');
  f.querySelectorAll('[data-pane]').forEach((el) => (el.hidden = Number(el.dataset.pane) !== n));
  document.querySelectorAll('.steps li').forEach((li) => li.classList.toggle('on', Number(li.dataset.step) <= n));
  if (n === 3) {
    mark([]);
    const a = amounts(), v = (k) => esc(f.elements[k].value);
    $('#review').innerHTML = `<h3>${v('name')}</h3><p>${v('mobile')} ${v('altPhone')}</p><p>${v('address')}, ${v('village')}<br>${t('postOffice')}: ${v('postOffice')} · ${t('policeStation')}: ${v('policeStation')}<br>${v('district')}, ${esc(f.state.selectedOptions[0].textContent)} — ${v('pin')}</p><p><b>${esc(pick(a.p, 'name'))} × ${num(a.qty)}</b></p>`;
  }
  if (n === 3) totals(true);
  window.scrollTo({ top: 0, behavior: 'smooth' });
}
async function submitOrder() {
  saveDraft();
  const btn = $('#confirm');
  if (!draft.consent) { mark(['consent']); return toast(t('e_invalid_fields')); }
  btn.disabled = true; btn.textContent = t('sending');
  try {
    window.__mob = draft.mobile; const o = await api('/api/orders', 'POST', { ...draft, requestId });
    draft = {}; requestId = '';
    $('#app').innerHTML = `<div class="panel success"><div class="tick">✔</div><h2>${t('success')}</h2><p>${t('orderId')}</p><p class="mono idbox" id="oid">${esc(o.id)}</p><p class="muted">${t('saveId')}</p><p><b>${money(o.total)}</b></p>${payInfo(o)}${liveBtn(o)}<button class="btn ghost" data-act="copy">📋 ${t('copy')}</button> <a class="btn" href="#/orders">${t('seeOrders')}</a></div>`;
    window.scrollTo(0, 0);
  } catch (e) {
    btn.disabled = false; btn.textContent = '✔ ' + t('confirm');
    if (e.fields) { mark(e.fields); showStep(e.fields.some((x) => ['productId', 'qty'].includes(x)) ? 2 : e.fields.includes('coupon') || e.fields.includes('payment') ? 3 : 1); mark(e.fields); }
    toast(errorText(e) + (e.orderId ? ' ' + e.orderId : ''));
  }
}

function infoPage(key) {
  const body = PAGES[key][lang === 'bn' ? 0 : 1].map(([h, p]) => `<section class="panel"><h3>${esc(h)}</h3><p>${esc(p)}</p></section>`).join('');
  const del = key === 'privacy' ? `<form class="panel form" id="delForm"><h3 class="full">${t('delTitle')}</h3>${field('orderId', 'required maxlength="30"')}${field('mobile', 'required inputmode="tel" maxlength="14"')}<button class="btn full">${t('delSend')}</button></form>` : '';
  return `<h1 class="title">${t(key)}</h1>${body}${del}${grievance()}<section class="panel"><h3>${t('support')}</h3><p>${phone(settings.supportPhone)}</p></section>`;
}

/* ---------- router & events ---------- */
function render() {
  const [route = '', id] = routeParts();
  shell(); drawer(false); suggest('');
  const app = $('#app');
  if (route === 'admin') return adminPage();
  const pages = { product: () => productPage(id), orders: ordersPage, order: () => orderPage(id), privacy: () => infoPage('privacy'), terms: () => infoPage('terms'), returns: returnsPage, about: aboutPage, track: trackPage, account: accountPage };
  app.innerHTML = (pages[route] || home)();
  app.className = ''; void app.offsetWidth; app.className = 'enter';
  afterRender(route, id);
}
function go(path) { if (location.hash === '#' + path || (path === '/' && !location.hash)) { render(); window.scrollTo(0, 0); } else location.hash = '#' + path; }
async function load() { [products, settings, offerList, me] = await Promise.all([api('/api/products'), api('/api/settings'), api('/api/offers'), api('/api/account')]); }
function drawer(open) { $('#drawer').classList.toggle('open', open); $('#shade').classList.toggle('open', open); $('#drawer').inert = !open; }
function setLang(l) { saveDraft(); lang = l; store.set('sd_lang', l); const open = $('#drawer').classList.contains('open'); render(); drawer(open); }

const ACTIONS = {
  drawer: () => drawer(true), close: () => drawer(false),
  lang: () => setLang(lang === 'bn' ? 'en' : 'bn'), bn: () => setLang('bn'), en: () => setLang('en'),
  theme: () => { theme = theme === 'light' ? 'dark' : 'light'; store.set('sd_theme', theme); shell(); },
  search: () => { searchOpen = !searchOpen; if (!searchOpen) query = ''; if (routeParts()[0]) go('/'); shell(); suggest(query); if ($('#grid')) $('#grid').innerHTML = grid(); if (searchOpen) $('#q').focus(); },
  toproducts: () => $('#products').scrollIntoView({ behavior: 'smooth' }),
  step1: () => showStep(1), step2: () => showStep(2), step3: () => showStep(3),
  plus: () => stepQty(1), minus: () => stepQty(-1),
  copy: async () => { try { await navigator.clipboard.writeText($('#oid').textContent); toast(t('copied')); } catch { getSelection().selectAllChildren($('#oid')); } },
  logout: async () => {
    const s = await api('/api/admin/session');
    if (!s.admin && !s.device) return toast(t('notLogged'));
    if (!s.admin) { await api('/api/device/forget', 'POST'); bellState({}); shell(); drawer(false); return toast(t('loggedOut')); }
    csrf = s.csrf; await api('/api/admin/logout', 'POST'); csrf = ''; bellState({}); shell(); toast(t('loggedOut')); drawer(false);
    if (location.hash === '#/admin') render();
  },
};
function stepQty(d) { const i = $('#orderForm').qty; i.value = Math.min(20, Math.max(1, (parseInt(i.value, 10) || 1) + d)); totals(); }

document.addEventListener('click', (e) => {
  const el = e.target.closest('[data-act]');
  if (el && ACTIONS[el.dataset.act]) { e.preventDefault(); Promise.resolve(ACTIONS[el.dataset.act](el)).catch((err) => toast(errorText(err))); }
  else {
    // Real page addresses (good for search engines and sharing) are opened without a reload.
    const a = e.target.closest('a[href^="/"]');
    if (a && !a.target && !e.ctrlKey && !e.metaKey && /^\/(product\/\d+|privacy|terms|returns|about|track)?$/.test(a.getAttribute('href'))) { e.preventDefault(); go(a.getAttribute('href')); }
    else if (e.target.closest('#drawer a')) drawer(false);
  }
});
document.addEventListener('input', (e) => {
  if (e.target.id === 'q') { query = e.target.value; suggest(query); if ($('#grid')) $('#grid').innerHTML = grid(); }
  if (e.target.closest('#orderForm')) { e.target.classList.remove('bad'); saveDraft(); totals(); }
});
document.addEventListener('keydown', (e) => { if (e.key === 'Escape') drawer(false); });
document.addEventListener('submit', async (e) => {
  e.preventDefault();
  const f = e.target, body = Object.fromEntries(new FormData(f));
  try {
    if (f.id === 'orderForm') {
      const pane = f.querySelector('[data-pane]:not([hidden])').dataset.pane; // Enter key advances one step
      if (pane !== '3') showStep(Number(pane) + 1); else await submitOrder();
    } else if (f.id === 'trackForm') { $('#trackOut').innerHTML = ''; window.__mob = body.mobile; $('#trackOut').innerHTML = orderCard(await api('/api/track', 'POST', body)); }
    else if (f.id === 'delForm') { await api('/api/delete-request', 'POST', body); f.reset(); toast(t('delDone')); }
    else if (FORMS[f.id]) await FORMS[f.id](f, body);
    else if (typeof adminSubmit === 'function') await adminSubmit(f, body);
  } catch (err) { if (err.fields) mark(err.fields); toast(errorText(err)); }
});
window.addEventListener('popstate', () => { if (!location.hash) { render(); } });
window.addEventListener('hashchange', async () => { saveDraft(); try { await load(); } catch {} render(); window.scrollTo(0, 0); });
window.addEventListener('DOMContentLoaded', async () => { try { await load(); } catch { toast(t('e_generic')); } render(); });

;
'use strict';
/* Admin UI only. Every permission check happens on the server. */
const ADMIN_TABS = {}, ADMIN_FORMS = {};
let tab = 'orders', adminProducts = [], adminOrders = [], editing = null, orderFilter = 'all';
const TABICON = { dashboard: '📊', orders: '📦', products: '🛍️', settings: '📞', payment: '💳', coupons: '🏷️', desk: '', delivery: '📍', reviews: '⭐', notify: '🔔', security: '🛡️' };
const STATUS = ['new', 'confirmed', 'packed', 'shipped', 'delivered', 'cancelled'];
const FIELDS = [['name', 0], ['uses', 0], ['description', 1], ['benefits', 1], ['usage', 1], ['ingredients', 1], ['manufacturer', 1], ['claims', 1], ['warnings', 1]];

async function adminPage() {
  const app = $('#app');
  if (location.hash === '#/admin/notify') { tab = 'notify'; history.replaceState(null, '', '#/admin'); }
  const s = await api('/api/admin/session');
  bellState(s);
  if (!s.admin) {
    csrf = '';
    app.innerHTML = `<form class="panel locker" id="loginForm"><div class="lock">🔐</div><h2>${t('locker')}</h2>${s.needsSetup ? `<p class="note">${t('firstRun')}</p>` : ''}
      <label>${t('password')}<input type="password" name="password" required maxlength="128" autocomplete="current-password"></label><button class="btn wide">${t('unlock')}</button></form>`;
    return;
  }
  csrf = s.csrf;
  await syncBell();
  app.innerHTML = `<h1 class="title">🔓 ${t('locker')}</h1><p class="center"><button class="btn gold" data-act="logout">🔒 ${t('lockNow')}</button></p><div class="tabs wrap">${[['dashboard', 'dashboard'], ['orders', 'tabOrders'], ['products', 'tabProducts'], ['settings', 'tabSettings'], ['payment', 'tabPayment'], ['coupons', 'tabCoupons'], ['desk', 'tabDesk'], ['delivery', 'tabDelivery'], ['reviews', 'reviews'], ['notify', 'notifyMgmt'], ['security', 'tabSecurity']].map(([k, l]) => `<button data-act="tab" data-v="${k}" class="${tab === k ? 'on' : ''}">${TABICON[k] || ''} ${t(l)}</button>`).join('')}</div><div id="admin">…</div><p class="center"><button class="btn ghost" data-act="logout">🚪 ${t('logout')}</button></p>`;
  try { await drawTab(); } catch (e) { adminError(e); }
}
function adminError(e) { toast(errorText(e)); if (e.status === 401) { csrf = ''; adminPage(); } }

let orderView = 'new', openOrders = new Set();
async function drawTab(background) {
  const box = $('#admin');
  if (!box) return;
  const opts = background ? { background: true } : undefined;
  if (ADMIN_TABS[tab]) {
    await ADMIN_TABS[tab](box);
  } else if (tab === 'orders') {
    const [orders, reqs] = await Promise.all([api('/api/admin/orders', 'GET', null, opts), api('/api/admin/deletion-requests', 'GET', null, opts)]);
    // Keep whatever the admin has open or half typed when a live update redraws the list.
    const typed = {};
    box.querySelectorAll('details[open]').forEach((d) => { const f = d.querySelector('form'); typed[d.dataset.id] = f && f.dataset.dirty ? { status: f.status.value, note: f.note.value, paid: f.paid.checked } : null; });
    openOrders.forEach((id) => (typed[id] ??= null));
    openOrders.clear();
    adminOrders = orders;
    const pending = reqs.filter((r) => !r.done);
    const fresh = orders.filter((o) => o.status === 'new'), old = orders.filter((o) => o.status !== 'new');
    const shown = orderView === 'new' ? fresh : old.filter((o) => orderFilter === 'all' || o.status === orderFilter);
    box.innerHTML = `${pending.length ? `<div class="panel warnbox"><b>${t('delReq')}:</b> ${pending.map((r) => `<span class="mono">${esc(r.orderId)}</span>`).join(', ')}</div>` : ''}
      <div class="seg wide-seg"><button data-act="view" data-v="new" class="${orderView === 'new' ? 'on' : ''}">🆕 ${t('newOrders')} (${num(fresh.length)})</button><button data-act="view" data-v="old" class="${orderView === 'old' ? 'on' : ''}">🗂️ ${t('oldOrders')} (${num(old.length)})</button></div>
      ${orderView === 'old' ? `<div class="filters">${['all', ...STATUS.slice(1)].map((k) => `<button data-act="filter" data-v="${k}" class="${orderFilter === k ? 'on' : ''}">${k === 'all' ? t('all') : t('st_' + k)}</button>`).join('')}</div>` : ''}
      <p class="center-s"><button class="btn ghost sm" data-act="refresh">⟳ ${t('refresh')}</button></p>
      ${shown.length ? shown.map(adminOrder).join('') : `<p class="empty">${t('noOrders')}</p>`}`;
    for (const [id, v] of Object.entries(typed)) {
      const d = box.querySelector(`details[data-id="${id}"]`);
      if (!d) continue;
      d.open = true;
      if (v) { const f = d.querySelector('form'); f.status.value = v.status; f.note.value = v.note; f.paid.checked = v.paid; f.dataset.dirty = '1'; }
    }
  } else if (tab === 'products') {
    adminProducts = await api('/api/admin/products');
    box.innerHTML = editing !== null ? productForm(editing) : `<button class="btn wide" data-act="newprod">➕ ${t('addProduct')}</button>
      ${adminProducts.filter((p) => !p.deleted).map(productRow).join('')}${trashList(adminProducts.filter((p) => p.deleted))}`;
  } else if (tab === 'settings') {
    const s = await api('/api/settings');
    const inp = (k, type = 'text', extra = '') => `<label ${extra}>${t(k)}<input name="${k}" type="${type}" value="${esc(s[k])}"></label>`;
    const area = (k) => `<label class="full">${t(k)}<textarea name="${k}" rows="3" maxlength="800">${esc(s[k])}</textarea></label>`;
    box.innerHTML = `<div class="boxes">
      <form class="panel contactbox settingsForm"><div class="bigicon">🩺</div><h3>${t('doctorContact')}</h3>${inp('doctorName')}${inp('doctorPhone', 'tel')}<button class="btn wide">${t('save')}</button></form>
      <form class="panel contactbox settingsForm"><div class="bigicon">🏍️</div><h3>${t('deliveryBoy')}</h3>${inp('deliveryBoyName')}${inp('deliveryPhone', 'tel')}<button class="btn wide">${t('save')}</button></form></div>
      <form class="panel form settingsForm">${inp('supportPhone', 'tel')}${inp('email', 'email')}${inp('shopAddress', 'text', 'class="full"')}${inp('deliveryFee', 'number')}${inp('freeAbove', 'number')}${area('deliveryInfo_bn')}${area('deliveryInfo_en')}<button class="btn full">${t('save')}</button></form>${businessForm(s)}`;
  } else if (tab === 'payment') {
    const s = await api('/api/settings');
    const sw = (k, label) => `<label class="full check"><input type="checkbox" name="${k}" ${s[k] ? 'checked' : ''}> <span>${label}</span></label>`;
    box.innerHTML = `<form class="panel form" id="payForm"><h3 class="full">${t('payTitle')}</h3>${sw('payCod', t('pm_cod'))}${sw('payUpiDelivery', t('pm_upi_delivery'))}${sw('payUpiOnline', t('pm_upi_online'))}
      <label>${t('upiId')}<input name="upiId" value="${esc(s.upiId)}" placeholder="name@bank" autocapitalize="off"></label><label>${t('upiName')}<input name="upiName" value="${esc(s.upiName)}"></label>
      <p class="full note">⚠️ ${t('upiWarn')}</p><button class="btn full">${t('save')}</button></form>`;
  } else if (tab === 'notify') {
    await drawNotify(box);
  } else {
    box.innerHTML = `<form class="panel form" id="pwForm"><label>${t('curPw')}<input type="password" name="current" required autocomplete="current-password"></label><label>${t('newPw')}<input type="password" name="next" required minlength="8" autocomplete="new-password"></label><button class="btn full">${t('changePw')}</button></form>
      <div class="panel"><button class="btn gold" data-act="backup">💾 ${t('backupNow')}</button></div><div id="backups"></div>`;
    await drawBackups();
  }
}
const SENT = { admin_sms: 'o_admin_sms', customer_sms: 'o_customer_sms', push: 'o_push' };
function orderRows(o) {
  const c = o.customer;
  if (!c) return '';
  const rows = ['name', 'mobile', 'altPhone', 'address', 'village', 'postOffice', 'policeStation', 'district', 'state', 'pin'];
  return `${typeof geoLine === 'function' ? geoLine(c) : ''}<dl>${rows.filter((k) => c[k]).map((k) => `<dt>${t(k)}</dt><dd>${k === 'mobile' || k === 'altPhone' ? `<a href="tel:${esc(c[k])}">${esc(c[k])}</a>` : esc(c[k])}</dd>`).join('')}</dl>`;
}
const orderLine = (o) => `${o.discount ? `<p>🏷️ ${esc(o.coupon)}: −${money(o.discount)}</p>` : ''}<p><b>${esc(lang === 'bn' ? o.product_bn : o.product_en)} × ${num(o.qty)}</b> @ ${money(o.unitPrice)} + ${t('fee')} ${money(o.deliveryFee)} = <b>${money(o.total)}</b></p><p>💳 ${t('pm_' + o.payment)}${o.paid ? ` · ✅ ${t('paid')}` : ''}</p>`;
const decide = (o) => `<div class="actions"><button class="btn sm" data-act="accept" data-v="${esc(o.id)}">✔ ${t('accept')}</button><button class="btn danger sm" data-act="reject" data-v="${esc(o.id)}">✖ ${t('reject')}</button></div>`;
function adminOrder(o) {
  const unread = bell.unseen.has(o.id);
  return `<details class="panel order ${unread ? 'unread' : ''}" data-id="${esc(o.id)}"><summary><div class="between"><b class="mono">${unread ? '🔔 ' : ''}${esc(o.id)}</b>${badge(o.status)}</div><div>${esc(o.customer ? o.customer.name : t('erased'))} · ${money(o.total)}</div><small class="muted">${date(o.created)} — ${t('viewDetails')} ▾</small></summary>
    ${orderLine(o)}<p class="muted">${t('orderedAt')}: ${date(o.created)}</p>${orderRows(o)}
    ${o.status === 'new' ? decide(o) : timeline(o.status)}
    <form class="form statusForm"><label>${t('status')}<select name="status">${STATUS.map((s) => `<option value="${s}" ${s === o.status ? 'selected' : ''}>${t('st_' + s)}</option>`).join('')}</select></label><label>${t('note')}<input name="note" maxlength="300" value="${esc(o.note)}"></label><label class="full check"><input type="checkbox" name="paid" ${o.paid ? 'checked' : ''}> <span>${t('markPaid')}</span></label><button class="btn full">${t('save')}</button></form>
    ${o.messages.length ? `<p class="muted">${o.messages.map((m) => `${t(SENT[m.kind])}: ${t('m_' + m.status)}${m.error ? ` (${esc(m.error)})` : ''}`).join(' · ')}</p>` : ''}
    ${o.customer ? `<button class="btn danger sm" data-act="erase" data-v="${esc(o.id)}">${t('erase')}</button>` : ''}</details>`;
}
let prodImgs = [];
const SLOTNAMES = ['slotFront', 'slotBack', 'slotInside', 'slotExtra'];
function slotsHtml() {
  return `<b>📷 ${t('image')}</b><p class="muted">${t('slotsHint')}</p><label class="btn gold wide multi">🖼️ ${t('pickMany')}<input type="file" id="multifile" class="vh" multiple accept="image/jpeg,image/png,image/webp"></label><div class="slots">${[0, 1, 2, 3].map((i) => `<div class="slot ${prodImgs[i] ? 'has' : ''}"><label>${prodImgs[i] ? `<img src="${esc(prodImgs[i])}" alt="">` : '<span class="plus">＋</span>'}<small>${i + 1}. ${t(SLOTNAMES[i])}</small><input type="file" class="vh slotfile" data-slot="${i}" accept="image/jpeg,image/png,image/webp"></label>${prodImgs[i] ? `<button type="button" class="x" data-act="rmimg" data-v="${i}" aria-label="${t('remove')}">✕</button>` : ''}</div>`).join('')}</div>`;
}
function productForm(id) {
  const p = adminProducts.find((x) => x.id === id) || { active: true, image: '' };
  prodImgs = (Array.isArray(p.images) && p.images.length ? p.images : p.image ? [p.image] : []).slice(0, 4);
  const group = (l) => `<fieldset class="full form"><legend>${t(l === 'bn' ? 'bnPart' : 'enPart')}</legend>${FIELDS.map(([k, multi]) => {
    const label = k === 'name' ? t('pName') : t(k), val = esc(p[`${k}_${l}`]);
    return `<label class="full">${label}${multi ? `<textarea name="${k}_${l}" rows="3" maxlength="2000">${val}</textarea>` : `<input name="${k}_${l}" maxlength="${k === 'name' ? 120 : 200}" value="${val}">`}</label>`;
  }).join('')}</fieldset>`;
  return `<form class="panel form" id="productForm"><h3 class="full">${t(id ? 'editProduct' : 'addProduct')}</h3><p class="full note">${t('lineHint')}</p>
    <div class="full" id="slots">${slotsHtml()}</div>
    <label>${t('price')} (₹)<input name="price" type="number" min="1" required value="${esc(p.price)}"></label>
    <label>${t('stock')}<input name="stock" type="number" min="0" value="${esc(p.stock ?? '')}" data-was="${esc(p.stock ?? '')}" placeholder="${t('untracked')}"></label>
    <label>${t('expiry')}<input name="expiry" type="month" value="${esc(p.expiry)}" placeholder="2027-12"></label><label>${t('batch')}<input name="batch" maxlength="40" value="${esc(p.batch)}"></label>
    <label class="full">${t('licenceNo')}<input name="licenceNo" maxlength="60" value="${esc(p.licenceNo)}"></label><p class="full note">⚕️ ${t('claimRule')}</p>
    ${group('bn')}${group('en')}
    <label class="full check"><input type="checkbox" name="active" ${p.active ? 'checked' : ''}> <span>${t('visible')}</span></label>
    <button type="button" class="btn ghost" data-act="canceledit">${t('cancel')}</button><button class="btn" id="saveprod">${t('save')}</button></form>`;
}
/* Re-draw the photo on a canvas: shrinks it and strips location metadata before upload. */
async function shrink(file) {
  const bmp = await createImageBitmap(file);
  const k = Math.min(1, 1200 / Math.max(bmp.width, bmp.height));
  const c = document.createElement('canvas'); c.width = Math.round(bmp.width * k); c.height = Math.round(bmp.height * k);
  const g = c.getContext('2d'); g.fillStyle = '#fff'; g.fillRect(0, 0, c.width, c.height); g.drawImage(bmp, 0, 0, c.width, c.height);
  return c.toDataURL('image/jpeg', 0.85);
}
async function upload(file, slot) {
  const btn = $('#saveprod'); btn.disabled = true;
  try {
    let dataUrl;
    try { dataUrl = await shrink(file); } catch { throw new Error('bad_image'); }
    const r = await api('/api/admin/upload', 'POST', { dataUrl });
    prodImgs[slot] = r.image; $('#slots').innerHTML = slotsHtml(); toast(t('uploaded'));
  } catch (err) { adminError(err); }
  btn.disabled = false;
}
document.addEventListener('change', async (e) => {
  if (e.target.id !== 'multifile' || !e.target.files.length) return;
  const files = [...e.target.files].slice(0, 4); e.target.value = '';
  for (const f of files) { const slot = [0, 1, 2, 3].find((i) => !prodImgs[i]); if (slot === undefined) { toast(t('slotsFull')); break; } await upload(f, slot); }
});
document.addEventListener('change', (e) => { if (e.target.classList?.contains('slotfile') && e.target.files[0]) upload(e.target.files[0], Number(e.target.dataset.slot)); });
document.addEventListener('input', (e) => { const f = e.target.closest?.('.statusForm'); if (f) f.dataset.dirty = '1'; });
document.addEventListener('toggle', (e) => { const d = e.target; if (d.matches?.('details.order[open]') && bell.unseen.has(d.dataset.id)) markSeen(d.dataset.id); }, true);

async function adminSubmit(f, body) {
  try {
    if (ADMIN_FORMS[f.id]) { await ADMIN_FORMS[f.id](f, body); return; }
    if (f.id === 'loginForm') { const r = await api('/api/admin/login', 'POST', body); csrf = r.csrf; f.reset(); await adminPage(); return connectLive(true); }
    if (f.id === 'productForm') {
      body.active = f.active.checked; body.images = prodImgs.filter(Boolean); body.image = body.images[0] || '';
      // Send stock only if the admin changed it, so orders arriving meanwhile are not overwritten.
      if (editing && f.stock.value === f.stock.dataset.was) delete body.stock;
      await api('/api/admin/products' + (editing ? '/' + editing : ''), editing ? 'PUT' : 'POST', body);
      editing = null; await load(); toast(t('saved')); return drawTab();
    }
    if (f.classList.contains('settingsForm')) { settings = await api('/api/admin/settings', 'PUT', body); shell(); toast(t('saved')); return; }
    if (f.id === 'payForm') {
      for (const k of ['payCod', 'payUpiDelivery', 'payUpiOnline']) body[k] = f[k].checked;
      settings = await api('/api/admin/settings', 'PUT', body); toast(t('saved')); return;
    }
    if (f.id === 'notifyForm') {
      for (const k of ['sms', 'customerSms', 'push', 'sound', 'pushDetails']) body[k] = f[k].checked;
      bell.config = (await api('/api/admin/notify', 'PUT', body)).config; toast(t('saved')); return drawTab();
    }
    if (f.id === 'pwForm') { await api('/api/admin/password', 'POST', body); csrf = ''; bellState({}); toast(t('saved')); return adminPage(); }
    if (f.classList.contains('statusForm')) { body.paid = f.paid.checked; delete f.dataset.dirty; const id = f.closest('[data-id]').dataset.id; await api('/api/admin/orders/' + id, 'PUT', body); toast(t('saved')); await syncBell(); orderView = body.status === 'new' ? 'new' : 'old'; orderFilter = 'all'; openOrders.add(id); return drawTab(); }
  } catch (err) {
    if (f.id !== 'loginForm' && err.status === 401) return adminError(err);
    throw err;
  }
}
const guard = (fn) => async (el) => { try { await fn(el); } catch (e) { adminError(e); } };
function twoTap(el, label = 'confirmDel') {
  if (el.dataset.armed) return true;
  el.dataset.armed = '1'; const old = el.textContent; el.textContent = t(label);
  setTimeout(() => { delete el.dataset.armed; el.textContent = old; }, 4000);
  return false;
}
Object.assign(ACTIONS, {
  tab: guard((el) => { tab = el.dataset.v; editing = null; return adminPage(); }),
  view: guard((el) => { orderView = el.dataset.v; orderFilter = 'all'; return drawTab(); }),
  accept: guard((el) => setStatus(el.dataset.v, 'confirmed')),
  reject: guard((el) => (twoTap(el, 'confirmCancel') ? setStatus(el.dataset.v, 'cancelled') : null)),
  filter: guard((el) => { orderFilter = el.dataset.v; return drawTab(); }),
  refresh: guard(() => drawTab()),
  newprod: guard(() => { editing = 0; return drawTab(); }),
  editprod: guard((el) => { editing = Number(el.dataset.v); window.scrollTo(0, 0); return drawTab(); }),
  canceledit: guard(() => { editing = null; return drawTab(); }),
  delprod: guard(async (el) => { if (!twoTap(el)) return; await api('/api/admin/products/' + el.dataset.v, 'DELETE'); toast(t('movedTrash')); await load(); await drawTab(); }),
  erase: guard(async (el) => { if (!twoTap(el)) return; await api(`/api/admin/orders/${el.dataset.v}/erase`, 'POST'); await drawTab(); }),
  backup: guard(async () => { await api('/api/admin/backup', 'POST'); toast(t('backupDone')); await drawBackups(); }),
});

;
'use strict';
/* Admin screens: dashboard, stock and trash, coupons, PIN charges, reviews, business details, recovery. */
const adm = (url, method, body) => api('/api/admin/' + url, method, body);
const pname = (p) => (p ? esc(pick(p, 'name')) : '—');

ADMIN_TABS.dashboard = async (box) => {
  const d = await adm('dashboard');
  const tile = (k, v) => `<div class="tile"><span>${t(k)}</span><b>${v}</b></div>`;
  const max = Math.max(1, ...d.week.map((x) => x.n));
  const list = (k, items) => (items.length ? `<section class="panel"><h3>${t(k)}</h3>${items.map((p) => `<div class="between"><span>${pname(p)}</span><b>${num(p.stock)}</b></div>`).join('')}</section>` : '');
  box.innerHTML = `<div class="tiles">${tile('dTotal', num(d.orders))}${tile('dToday', num(d.today))}${tile('dSales', money(d.sales))}${tile('dMonth', money(d.monthSales))}${tile('dOpen', money(d.openValue))}${tile('dNewCust', num(d.newCustomers))}${tile('dAccounts', num(d.accounts))}${tile('dUnits', num(d.units))}${tile('dOut', num(d.out.length))}${tile('dLow', num(d.low.length))}${tile('dUntracked', num(d.untracked))}</div>
    <section class="panel"><h3>${t('dWeek')}</h3><div class="bars">${d.week.map((x) => `<div><small>${num(x.n)}</small><progress max="${max}" value="${x.n}"></progress><small>${new Date(x.day).toLocaleDateString(lang === 'bn' ? 'bn-IN' : 'en-IN', { day: 'numeric', month: 'short', timeZone: 'Asia/Kolkata' })}</small></div>`).join('')}</div></section>
    <section class="panel">${d.byStatus.map((x) => `<div class="between">${badge(x.status)}<b>${num(x.n)}</b></div>`).join('') || t('noOrders')}</section>${list('dOut', d.out)}${list('dLow', d.low)}`;
};

const productRow = (p) => `<div class="panel row-prod"><img src="${esc(p.image || 'data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxMDAgMTAwIj48Y2lyY2xlIGN4PSI1MCIgY3k9IjUwIiByPSI0OCIgZmlsbD0iIzE0NTMyZCIgc3Ryb2tlPSIjZDRhZjM3IiBzdHJva2Utd2lkdGg9IjQiLz48cGF0aCBkPSJNNTAgNTZDMjIgNTIgMjIgMjggMjQgMjJjMTggMiAzMCAxMiAyNiAzNFoiIGZpbGw9IiM4ZmNlN2EiLz48cGF0aCBkPSJNNTAgNTZDNzggNTIgNzggMjggNzYgMjJjLTE4IDItMzAgMTItMjYgMzRaIiBmaWxsPSIjYzZlOWE4Ii8+PHBhdGggZD0iTTI2IDU4aDQ4Yy0yIDE1LTEyIDIyLTI0IDIyUzI4IDczIDI2IDU4WiIgZmlsbD0iI2Q0YWYzNyIvPjxyZWN0IHg9IjM4IiB5PSI4MCIgd2lkdGg9IjI0IiBoZWlnaHQ9IjYiIHJ4PSIzIiBmaWxsPSIjZDRhZjM3Ii8+PC9zdmc+')}" alt=""><div><b>${pname(p)}</b><br>${money(p.price)} ${p.active ? '' : `<em class="muted">(${t('hidden')})</em>`}</div>
  <div class="rbtns"><button class="btn ghost sm" data-act="editprod" data-v="${p.id}">${t('edit')}</button><button class="btn danger sm" data-act="delprod" data-v="${p.id}">${t('del')}</button></div>
  <form class="stockform" id="stock-${p.id}" data-id="${p.id}"><label>${t('stock')}<input name="stock" type="number" min="0" value="${esc(p.stock ?? '')}" placeholder="${t('untracked')}"></label><button class="btn sm">${t('setStock')}</button></form></div>`;
const trashList = (items) => (items.length ? `<section class="panel"><h3>🗑️ ${t('trash')}</h3>${items.map((p) => `<div class="between trashrow"><span>${pname(p)}</span><span><button class="btn sm" data-act="restoreprod" data-v="${p.id}">${t('restore')}</button> <button class="btn danger sm" data-act="purgeprod" data-v="${p.id}">${t('purge')}</button></span></div>`).join('')}</section>` : '');
document.addEventListener('submit', async (e) => {
  const f = e.target;
  if (!f.classList.contains('stockform')) return;
  e.stopImmediatePropagation(); e.preventDefault();
  try { await adm(`products/${f.dataset.id}/stock`, 'POST', { stock: f.stock.value }); await load(); toast(t('saved')); } catch (err) { adminError(err); }
}, true);

let editCoupon = null;
ADMIN_TABS.coupons = async (box) => {
  const list = await adm('coupons');
  const c = list.find((x) => x.code === editCoupon) || { type: 'percent', once: 1, show: 1, active: 1 };
  const field = (k, label, v, type = 'text', extra = '') => `<label>${t(label)}<input name="${k}" type="${type}" value="${esc(v ?? '')}" ${extra}></label>`;
  const check = (k, label, on) => `<label class="full check"><input type="checkbox" name="${k}" ${on ? 'checked' : ''}> <span>${t(label)}</span></label>`;
  box.innerHTML = `<form class="panel form" id="couponForm">${field('code', 'code', c.code, 'text', 'required maxlength="20" autocapitalize="characters"')}
    <label>${t('ctype')}<select name="type"><option value="percent">${t('percent')}</option><option value="flat" ${c.type === 'flat' ? 'selected' : ''}>${t('flat')}</option></select></label>
    ${field('value', 'value', c.value, 'number', 'required min="1"')}${field('minOrder', 'minOrder', c.min_order, 'number', 'min="0"')}${field('maxDiscount', 'maxDiscount', c.max_discount, 'number', 'min="0"')}${field('usageLimit', 'usageLimit', c.usage_limit, 'number', 'min="0"')}${field('expires', 'expires', c.expires, 'date')}
    ${field('title_bn', 'title_bn', c.title_bn)}${field('title_en', 'title_en', c.title_en)}${check('once', 'once', c.once)}${check('show', 'showHome', c.show)}${check('active', 'activeLbl', c.active)}<button class="btn full">${t('addCoupon')}</button></form>
    ${list.map((x) => `<div class="panel between"><span><b class="mono">${esc(x.code)}</b> ${x.type === 'percent' ? num(x.value) + '%' : money(x.value)} · ${t('used')} ${num(x.used)}${x.active ? '' : ' · OFF'}</span><span><button class="btn ghost sm" data-act="editcoupon" data-v="${esc(x.code)}">${t('edit')}</button> <button class="btn danger sm" data-act="delcoupon" data-v="${esc(x.code)}">${t('del')}</button></span></div>`).join('')}`;
};
ADMIN_FORMS.couponForm = async (f, body) => {
  for (const k of ['once', 'show', 'active']) body[k] = f[k].checked;
  await adm('coupons', 'POST', body); editCoupon = null; await load(); toast(t('saved')); await drawTab();
};

ADMIN_TABS.delivery = async (box) => {
  const [zones, s] = await Promise.all([adm('zones'), api('/api/settings')]);
  box.innerHTML = `<form class="panel form" id="zoneForm"><p class="full note">${t('zoneHelp')}</p><label>${t('prefix')}<input name="prefix" required inputmode="numeric" maxlength="6"></label><label>${t('area')}<input name="label" required maxlength="60"></label><label class="full">${t('zoneFee')}<input name="fee" type="number" min="0" required></label><button class="btn full">${t('addZone')}</button></form>
    ${zones.map((z) => `<div class="panel between"><span><b class="mono">${esc(z.prefix)}</b> ${esc(z.label)} — ${money(z.fee)}</span><button class="btn danger sm" data-act="delzone" data-v="${esc(z.prefix)}">${t('del')}</button></div>`).join('')}
    <form class="panel form" id="zoneSettings"><label>${t('deliveryFee')}<input name="deliveryFee" type="number" min="0" value="${esc(s.deliveryFee)}"></label><label>${t('freeAbove')}<input name="freeAbove" type="number" min="0" value="${esc(s.freeAbove)}"></label><label>${t('lowStock')}<input name="lowStock" type="number" min="0" value="${esc(s.lowStock)}"></label><label class="full check"><input type="checkbox" name="zonesOnly" ${s.zonesOnly ? 'checked' : ''}> <span>${t('zonesOnly')}</span></label><button class="btn full">${t('save')}</button></form>`;
};
ADMIN_FORMS.zoneForm = async (f, body) => { await adm('zones', 'POST', body); toast(t('saved')); await drawTab(); };
ADMIN_FORMS.zoneSettings = async (f, body) => { body.zonesOnly = f.zonesOnly.checked; settings = await adm('settings', 'PUT', body); toast(t('saved')); };

ADMIN_TABS.reviews = async (box) => {
  const list = await adm('reviews');
  box.innerHTML = `<p class="note">${t('reviewGuide')}</p>${list.map((r) => `<div class="panel"><div class="between"><b>${pname(r.product)}</b><span class="badge">${t('rv_' + r.status)}</span></div><div class="stars">${'★'.repeat(r.rating)}${'☆'.repeat(5 - r.rating)}</div><p><b>${esc(r.name)}:</b> ${esc(r.body)}</p><p class="mono muted">${esc(r.order_id)}</p>${r.flagged ? `<p class="warn">⚠️ ${t('flagged')}</p>` : ''}<div class="actions"><button class="btn sm" data-act="rvok" data-v="${r.id}">${t('approve')}</button><button class="btn ghost sm" data-act="rvhide" data-v="${r.id}">${t('hide')}</button></div></div>`).join('') || `<p class="empty">${t('noReviews')}</p>`}`;
};

function businessForm(s) {
  const f = (k) => `<label>${t(k)}<input name="${k}" value="${esc(s[k])}" maxlength="120"></label>`;
  const a = (k) => `<label class="full">${t(k)}<textarea name="${k}" rows="6" maxlength="3000">${esc(s[k])}</textarea></label>`;
  return `<form class="panel form settingsForm"><h3 class="full">🏪 ${t('businessTitle')}</h3>${f('whatsapp')}${f('businessName')}${f('ownerName')}${f('drugLicence')}${f('gstin')}${f('grievanceName')}${f('grievanceContact')}${a('returnPolicy_bn')}${a('returnPolicy_en')}<button class="btn full">${t('save')}</button></form>`;
}

async function drawBackups() {
  const box = $('#backups'); if (!box) return;
  const list = await adm('backups');
  box.innerHTML = `<form class="panel form" id="recoverForm"><h3 class="full">♻️ ${t('backups')}</h3><p class="full note">${t('recoverHelp')}</p><label class="full">${t('backups')}<select name="name">${list.map((n) => `<option>${esc(n)}</option>`).join('')}</select></label><label class="full">${t('password')}<input type="password" name="password" required></label><button class="btn full">${t('recover')}</button></form>
    <form class="panel form" id="resetForm"><h3 class="full">${t('resetCust')}</h3><p class="full note">${t('resetNote')}</p><label class="full">${t('mobile')}<input name="mobile" required inputmode="tel" maxlength="14"></label><button class="btn ghost full">${t('resetBtn')}</button><p class="full mono center" id="temp"></p></form>`;
}
ADMIN_FORMS.recoverForm = async (f, body) => {
  const r = await adm('recover', 'POST', body); f.password.value = '';
  await load(); toast(`${t('recovered')}: ${num(Object.values(r).reduce((a, b) => a + b, 0))}`); await drawBackups();
};
ADMIN_FORMS.resetForm = async (f, body) => { $('#temp').textContent = (await adm('customer-reset', 'POST', body)).temporary; };

const after = (fn) => guard(async (el) => { await fn(el); await load(); await drawTab(); });
const SHOP_ADMIN_ACTIONS = {
  restoreprod: after((el) => adm(`products/${el.dataset.v}/restore`, 'POST')),
  purgeprod: guard(async (el) => { if (!twoTap(el)) return; await adm(`products/${el.dataset.v}/purge`, 'POST'); await drawTab(); }),
  editcoupon: guard((el) => { editCoupon = el.dataset.v; window.scrollTo(0, 0); return drawTab(); }),
  delcoupon: guard(async (el) => { if (!twoTap(el)) return; await adm('coupons/' + el.dataset.v, 'DELETE'); await load(); await drawTab(); }),
  delzone: guard(async (el) => { if (!twoTap(el)) return; await adm('zones/' + el.dataset.v, 'DELETE'); await drawTab(); }),
  rvok: after((el) => adm('reviews/' + el.dataset.v, 'PUT', { status: 'approved' })),
  rvhide: after((el) => adm('reviews/' + el.dataset.v, 'PUT', { status: 'rejected' })),
};
Object.assign(ACTIONS, SHOP_ACTIONS, SHOP_ADMIN_ACTIONS);

;
'use strict';
/* Admin alerts in the browser: bell, live stream, sound, popup and push registration. */
const bell = { show: false, admin: false, unseen: new Set(), known: new Set(), config: { sound: true } };
let source = null, audio = null;

function bellState(s) {
  bell.admin = !!s.admin; bell.show = !!(s.admin || s.device);
  if (!bell.show) { source?.close(); source = null; bell.unseen.clear(); $('#alertbox').innerHTML = ''; }
  if (!bell.admin) $('#alertbox').querySelectorAll('dl').forEach((e) => e.remove());
}
async function syncBell() {
  if (!bell.admin) return;
  const [n, s] = await Promise.all([api('/api/admin/notifications', 'GET', null, { background: true }), api('/api/admin/notify', 'GET', null, { background: true })]);
  bell.unseen = new Set(n.unseen); n.unseen.forEach((id) => bell.known.add(id)); bell.config = s.config;
  shell();
}
async function markSeen(id) {
  bell.unseen.delete(id); shell();
  document.querySelector(`details[data-id="${id}"]`)?.classList.remove('unread');
  try { await api(`/api/admin/notifications/${id}/seen`, 'POST'); } catch (e) { adminError(e); }
}
function beep() {
  if (!bell.config.sound || !audio) return;
  [880, 1175, 880, 1175].forEach((hz, i) => {
    const o = audio.createOscillator(), g = audio.createGain(), at = audio.currentTime + i * 0.22;
    o.frequency.value = hz; g.gain.setValueAtTime(0.0001, at); g.gain.exponentialRampToValueAtTime(0.35, at + 0.02); g.gain.exponentialRampToValueAtTime(0.0001, at + 0.2);
    o.connect(g).connect(audio.destination); o.start(at); o.stop(at + 0.21);
  });
  navigator.vibrate?.([200, 100, 200]);
}
// Browsers allow sound only after the user has touched the page once.
document.addEventListener('pointerdown', () => { try { audio ||= new AudioContext(); audio.resume(); } catch {} });

function popup(orderId, o) {
  $('#alertbox').innerHTML = `<div class="alert panel"><div class="between"><h3>🔔 ${t('arrived')}</h3><button data-act="dismiss" aria-label="${t('close')}">✕</button></div>
    <p class="mono"><b>${esc(orderId)}</b></p>
    ${o ? `${orderLine(o)}${typeof mapBox === 'function' ? mapBox(o.customer) : ''}${orderRows(o)}<p class="muted">${t('orderedAt')}: ${date(o.created)}</p>${decide(o)}` : `<p>${t('loginToSee')}</p>`}
    <button class="btn wide" data-act="openorder" data-v="${esc(orderId)}">${t('view')}</button></div>`;
}
async function onOrder(orderId, order) {
  if (bell.known.has(orderId)) return; // the stream and the push message can both report one order
  bell.known.add(orderId); bell.unseen.add(orderId);
  beep(); popup(orderId, order); shell();
  if (location.hash === '#/admin' && (tab === 'orders' || tab === 'desk')) drawTab(true).catch(adminError);
}
async function connectLive(restart) {
  if (restart) { source?.close(); source = null; }
  if (!bell.show || source) return;
  source = new EventSource('/api/admin/stream');
  source.onmessage = async (e) => {
    const m = JSON.parse(e.data);
    if (m.type === 'order') return onOrder(m.orderId, m.order);
    if (m.type === 'cancel' || m.type === 'cancelreq') {
      if (!bell.admin && !bell.show) return;
      beep(); bell.unseen.add(m.orderId); bell.known.add(m.orderId); const o = m.order;
      $('#alertbox').innerHTML = `<div class="alert panel"><div class="between"><h3>❌ ${t(m.type === 'cancel' ? 'cancelledAlert' : 'cancelReqAlert')}</h3><button data-act="dismiss" aria-label="${t('close')}">✕</button></div><p class="mono"><b>${esc(m.orderId)}</b></p>${o ? `${orderLine(o)}${orderRows(o)}` : ''}${m.type === 'cancelreq' ? `<button class="btn danger wide" data-act="reject" data-v="${esc(m.orderId)}">✖ ${t('cancelOrder')}</button>` : ''}<button class="btn wide" data-act="openorder" data-v="${esc(m.orderId)}">${t('view')}</button></div>`;
      navigator.vibrate?.([300, 100, 300]); shell();
      try { await syncBell(); } catch {}
      if (location.hash === '#/admin' && (tab === 'orders' || tab === 'desk')) drawTab(true).catch(() => {});
      return;
    }
    if (m.type === 'test') { beep(); return toast('🔔 ' + t('testBtn')); }
    if (m.type === 'change' && bell.admin) {
      try { await syncBell(); } catch { return; }
      if (location.hash === '#/admin' && (tab === 'orders' || tab === 'desk')) drawTab(true).catch(() => {});
    }
  };
  source.onopen = () => { if (bell.admin) syncBell().catch(() => {}); }; // catch up after a dropped connection
  source.onerror = () => { if (source?.readyState === EventSource.CLOSED) { source = null; setTimeout(checkBell, 15000); } };
}
async function checkBell() {
  try {
    const s = await api('/api/admin/session', 'GET', null, { background: true });
    bellState(s);
    if (s.admin) { csrf = s.csrf; await syncBell(); }
    shell(); connectLive();
  } catch {}
}
async function setStatus(id, status) {
  await api('/api/admin/orders/' + id, 'PUT', { status });
  $('#alertbox').innerHTML = ''; toast(t('st_' + status));
  openOrders.add(id); orderView = status === 'new' ? 'new' : 'old'; orderFilter = 'all';
  await syncBell();
  if (location.hash === '#/admin' && tab === 'orders') await drawTab();
}

async function drawNotify(box) {
  const s = await api('/api/admin/notify'), c = s.config;
  bell.config = c;
  const sw = (name, key, label) => `<label class="full switch"><span>${t(label)}</span><input type="checkbox" role="switch" name="${name}" ${c[key] ? 'checked' : ''}></label>`;
  box.innerHTML = `<form class="panel form" id="notifyForm"><h3 class="full">🔔 ${t('notifyMgmt')}</h3>
    <label class="full">${t('adminMobile')}<input name="adminMobile" inputmode="tel" maxlength="14" value="${esc(c.adminMobile)}"></label>
    ${sw('sms', 'sms', 'swSms')}${sw('customerSms', 'customerSms', 'swCustomerSms')}${sw('push', 'push', 'swPush')}${sw('sound', 'sound', 'swSound')}${sw('pushDetails', 'pushDetails', 'swDetails')}
    <p class="full note">📨 ${t('gateway')}: <b>${s.gateway ? esc(s.gateway) : t('gatewayNone')}</b></p><button class="btn full">${t('save')}</button></form>
    <div class="panel"><p>${t('devices')}: <b>${num(s.devices)}</b></p>
      <button class="btn wide" data-act="enablepush" data-v="${esc(s.publicKey)}">📲 ${t('enablePush')}</button>
      <button class="btn gold wide" data-act="testnotify">🧪 ${t('testBtn')}</button><div id="testout"></div>
      <button class="btn ghost sm" data-act="removepush">${t('removeDevices')}</button></div>`;
}

Object.assign(ACTIONS, {
  bell: () => { $('#alertbox').innerHTML = ''; tab = 'desk'; if (location.hash === '#/admin') return adminPage(); location.hash = '#/admin'; },
  dismiss: () => { $('#alertbox').innerHTML = ''; },
  openorder: async (el) => {
    const id = el.dataset.v; $('#alertbox').innerHTML = ''; tab = 'desk'; deskFocus = id;
    openOrders.add(id);
    if (bell.admin) {
      const o = (await api('/api/admin/orders')).find((x) => x.id === id);
      orderView = !o || o.status === 'new' ? 'new' : 'old'; orderFilter = 'all';
      await markSeen(id);
    }
    if (location.hash === '#/admin') await adminPage(); else location.hash = '#/admin';
  },
  enablepush: guard(async (el) => {
    if (!('serviceWorker' in navigator) || !('PushManager' in window)) return toast(t('pushUnsupported'));
    if ((await Notification.requestPermission()) !== 'granted') return toast(t('pushDenied'));
    let sub;
    try {
      await navigator.serviceWorker.register('/sw.js');
      const reg = await navigator.serviceWorker.ready;
      const raw = atob(el.dataset.v.replace(/-/g, '+').replace(/_/g, '/'));
      await (await reg.pushManager.getSubscription())?.unsubscribe();
      sub = await reg.pushManager.subscribe({ userVisibleOnly: true, applicationServerKey: Uint8Array.from(raw, (c) => c.charCodeAt(0)) });
    } catch { return toast(t('pushFailed')); }
    await api('/api/admin/push/subscribe', 'POST', sub.toJSON());
    toast(t('pushOn')); await drawTab();
  }),
  testnotify: guard(async () => {
    beep();
    const r = await api('/api/admin/notify/test', 'POST');
    $('#testout').innerHTML = `<p class="note"><b>${t('testResult')}</b><br>${t('liveScreens')}: ${num(r.live)}<br>Push: ${r.push ? `${num(r.push.sent)}/${num(r.push.devices)}` : 'OFF'}<br>SMS: ${esc(r.sms)}</p>`;
  }),
  removepush: guard(async () => { await api('/api/admin/push/remove-all', 'POST'); await drawTab(); }),
});

window.addEventListener('DOMContentLoaded', checkBell);

;
'use strict';
/* Customer location, live sharing, and the Delivery Desk in the locker.
   Location is only read after the customer taps the button and the browser asks permission. */
const GMAP = 'https://www.google.com/maps';
const geoOk = (c) => c && Number.isFinite(c.lat) && Number.isFinite(c.lng);
const mapEmbed = (c) => `${GMAP}?q=${c.lat},${c.lng}&z=17&output=embed`;
const navLink = (c) => (geoOk(c) ? `${GMAP}/dir/?api=1&destination=${c.lat},${c.lng}&travelmode=driving` : `${GMAP}/dir/?api=1&destination=${encodeURIComponent([c.address, c.village, c.postOffice, c.district, c.state, c.pin].filter(Boolean).join(', '))}`);
const ago = (ms) => { const m = Math.max(0, Math.round((Date.now() - ms) / 60000)); return m < 1 ? t('justNow') : m < 60 ? `${num(m)} ${t('minAgo')}` : `${num(Math.round(m / 60))} ${t('hrAgo')}`; };
function geoLine(c) {
  if (!geoOk(c)) return `<p class="muted">📍 ${t('geoNone')}</p>`;
  return `<p>📍 <a href="${GMAP}?q=${c.lat},${c.lng}" target="_blank" rel="noopener">${t('openMap')}</a>${c.geoAt ? ` · ${t('updated')} ${ago(c.geoAt)}` : ''}${c.acc ? ` · ±${num(c.acc)}m` : ''}</p>`;
}
const liveBtn = (o) => (['delivered', 'cancelled'].includes(o.status) || !navigator.geolocation ? '' : `<button class="btn ${liveWatch ? '' : 'ghost'} wide" data-act="sharelive" data-id="${esc(o.id)}">📡 ${t(liveWatch ? 'liveStop' : 'liveStart')}</button><p class="muted">${t('liveHelp')}</p>`);
let liveWatch = null, liveSent = 0;
function where(opts) {
  return new Promise((ok, no) => (navigator.geolocation ? navigator.geolocation.getCurrentPosition(ok, no, { enableHighAccuracy: true, timeout: 15000, maximumAge: 0, ...opts }) : no(new Error('nogeo'))));
}
const geoErr = (e) => toast(t(e && e.code === 1 ? 'geoDenied' : 'geoFail'));
Object.assign(ACTIONS, {
  geo: async () => {
    try {
      const p = await where(), f = $('#orderForm');
      f.lat.value = p.coords.latitude.toFixed(6); f.lng.value = p.coords.longitude.toFixed(6); f.acc.value = Math.round(p.coords.accuracy || 0);
      $('#geoState').innerHTML = `✅ ${t('geoSaved')} · ±${num(Math.round(p.coords.accuracy || 0))}m` + mapBox({ lat: p.coords.latitude, lng: p.coords.longitude }); saveDraft();
    } catch (e) { geoErr(e); }
  },
  sharelive: (el) => {
    if (liveWatch !== null) { navigator.geolocation.clearWatch(liveWatch); liveWatch = null; el.classList.add('ghost'); el.textContent = '📡 ' + t('liveStart'); return; }
    const id = el.dataset.id;
    liveWatch = navigator.geolocation.watchPosition(async (p) => {
      if (Date.now() - liveSent < 15000) return; liveSent = Date.now();
      try { await api('/api/order-location', 'POST', { orderId: id, mobile: window.__mob, lat: p.coords.latitude, lng: p.coords.longitude, acc: p.coords.accuracy }); el.classList.remove('ghost'); el.textContent = '📡 ' + t('liveStop') + ' ✓'; }
      catch (e) { if (e.message === 'order_closed') { navigator.geolocation.clearWatch(liveWatch); liveWatch = null; } }
    }, (e) => { liveWatch = null; geoErr(e); }, { enableHighAccuracy: true, maximumAge: 5000, timeout: 20000 });
    el.classList.remove('ghost'); el.textContent = '📡 ' + t('liveStop');
  },
  deskset: guard(async (el) => {
    const [id, status] = el.dataset.v.split('|'), o = deskOrders.find((x) => x.id === id);
    await api('/api/admin/orders/' + id, 'PUT', { status, note: o?.note || '', paid: status === 'delivered' ? true : !!o?.paid });
    toast(t('saved')); await drawTab();
  }),
  deskmap: (el) => { const box = el.nextElementSibling; box.hidden = !box.hidden; if (!box.hidden && !box.firstChild) box.innerHTML = `<iframe title="map" loading="lazy" referrerpolicy="no-referrer-when-downgrade" src="${esc(el.dataset.v)}" allowfullscreen></iframe>`; },
});
let deskOrders = [], deskTimer = null, deskFocus = null;
const mapBox = (c) => (geoOk(c) ? `<div class="mapbox"><iframe title="map" loading="lazy" referrerpolicy="no-referrer-when-downgrade" src="${esc(mapEmbed(c))}" allowfullscreen></iframe></div>` : '');
const collect = (o) => (o.paid ? `✅ ${t('paid')}` : o.payment === 'upi_online' ? `💳 ${t('deskUpiOnline')}` : o.payment === 'upi_delivery' ? `📲 ${t('deskUpiCollect')}: <b>${money(o.total)}</b>` : `💵 ${t('deskCash')}: <b>${money(o.total)}</b>`);
ADMIN_TABS.desk = async (box) => {
  const old = new Map([...box.querySelectorAll('.order[data-id] iframe')].map((f) => [f.closest('.order').dataset.id + '|' + f.getAttribute('src'), f]));
  deskOrders = (await api('/api/admin/orders')).filter((o) => !['delivered', 'cancelled'].includes(o.status) && o.customer);
  clearInterval(deskTimer); deskTimer = setInterval(() => { if (tab === 'desk' && $('#admin') && !document.hidden) drawTab(true).catch(() => {}); else if (tab !== 'desk') clearInterval(deskTimer); }, 30000);
  if (!deskOrders.length) { box.innerHTML = `<div class="panel center"><p>🛵 ${t('deskEmpty')}</p></div>`; return; }
  box.innerHTML = `<p class="note">🛵 ${t('deskHelp')}</p>` + deskOrders.map((o) => {
    const c = o.customer, next = o.status === 'new' ? ['confirmed'] : o.status === 'confirmed' ? ['packed', 'shipped'] : o.status === 'packed' ? ['shipped'] : [];
    return `<div class="panel order" data-id="${esc(o.id)}"><div class="between"><b class="mono">${esc(o.id)}</b>${badge(o.status)}</div>
      ${o.note && o.note.includes('[cancel-request]') ? `<p class="note">⚠️ ${t('cancelWarn')}</p>` : ''}<h3>${esc(c.name)}</h3><p><a class="tel" href="tel:${esc(c.mobile)}">📞 ${esc(c.mobile)}</a>${c.altPhone ? ` · <a href="tel:${esc(c.altPhone)}">${esc(c.altPhone)}</a>` : ''}</p>
      <p>🏠 ${esc(c.address)}, ${esc(c.village)}<br>${t('postOffice')}: ${esc(c.postOffice)} · ${t('policeStation')}: ${esc(c.policeStation)}<br>${esc(c.district)}, ${esc(c.state)} — ${esc(c.pin)}</p>
      <p><b>${esc(lang === 'bn' ? o.product_bn : o.product_en)} × ${num(o.qty)}</b> · ${money(o.total)}</p><p>${collect(o)}</p>${o.discount ? `<p>🏷️ ${esc(o.coupon)}: −${money(o.discount)}</p>` : ''}${geoLine(c)}
      <div class="actions"><a class="btn gold sm" href="${esc(navLink(c))}" target="_blank" rel="noopener">🧭 ${t('navigate')}</a></div>${mapBox(c)}
      <div class="actions">${next.map((s) => `<button class="btn sm" data-act="deskset" data-v="${esc(o.id)}|${s}">${t('st_' + s)}</button>`).join('')}${o.status === 'shipped' || o.status === 'packed' ? `<button class="btn sm" data-act="deskset" data-v="${esc(o.id)}|delivered">✅ ${t('markDelivered')}</button>` : ''}</div></div>`;
  }).join('');
  box.querySelectorAll('.order[data-id] iframe').forEach((f) => { const k = f.closest('.order').dataset.id + '|' + f.getAttribute('src'); if (old.has(k)) f.replaceWith(old.get(k)); });
  if (deskFocus) { const el = box.querySelector(`.order[data-id="${CSS.escape(deskFocus)}"]`); if (el) { el.classList.add('unread'); el.scrollIntoView({ block: 'start' }); markSeen?.(deskFocus); } deskFocus = null; }
};
Object.assign(T, {
  tabDesk: ['🛵 ডেলিভারি ডেস্ক', '🛵 Delivery desk'], deskHelp: ['চালু অর্ডারগুলোর সব তথ্য, কত টাকা নিতে হবে এবং গ্রাহকের লোকেশন এখানে। "নেভিগেট" চাপলে Google Maps-এ রাস্তা খুলবে।', 'All open orders with details, the amount to collect and the customer location. Tap Navigate to open directions in Google Maps.'],
  deskEmpty: ['এখন কোনো চালু অর্ডার নেই।', 'No open orders right now.'], navigate: ['নেভিগেট (Google Maps)', 'Navigate (Google Maps)'], showMap: ['ম্যাপ দেখুন', 'Show map'], markDelivered: ['ডেলিভারি হয়েছে (টাকা পেয়েছি)', 'Delivered (cash received)'],
  deskCash: ['নগদ নিতে হবে', 'Collect cash'], deskUpiCollect: ['UPI-তে নিন', 'Collect by UPI'], deskUpiOnline: ['অনলাইন UPI — পেমেন্ট যাচাই করুন', 'Online UPI — verify payment'],
  geoAdd: ['আমার বর্তমান লোকেশন যোগ করুন', 'Add my current location'], geoWhy: ['ঐচ্ছিক: ডেলিভারি বয় সহজে ঠিকানা খুঁজে পাবে। শুধু এই অর্ডারের জন্য ব্যবহার হবে।', 'Optional: helps the delivery person find you. Used only for this order.'],
  geoSaved: ['লোকেশন যোগ হয়েছে', 'Location added'], geoDenied: ['লোকেশনের অনুমতি দেওয়া হয়নি। ব্রাউজারের সেটিংস থেকে অনুমতি দিন।', 'Location permission was denied. Allow it in browser settings.'], geoFail: ['লোকেশন পাওয়া যায়নি। আবার চেষ্টা করুন।', 'Could not get your location. Try again.'],
  geoNone: ['লোকেশন দেওয়া হয়নি (ঠিকানা দিয়ে খুঁজুন)', 'No location shared (search by address)'], openMap: ['ম্যাপে দেখুন', 'Open in map'], updated: ['আপডেট', 'updated'], justNow: ['এইমাত্র', 'just now'], minAgo: ['মিনিট আগে', 'min ago'], hrAgo: ['ঘণ্টা আগে', 'h ago'],
  liveStart: ['লাইভ লোকেশন শেয়ার করুন', 'Share live location'], liveStop: ['লাইভ শেয়ার বন্ধ করুন', 'Stop live sharing'], liveHelp: ['এই পেজ খোলা থাকলে ডেলিভারি বয় আপনার সর্বশেষ অবস্থান দেখবে।', 'While this page stays open, the delivery person sees your latest position.'],
  e_order_closed: ['অর্ডার শেষ হয়ে গেছে।', 'This order is closed.'],
});

/* ---------- Cancel an order with an OTP ---------- */
const CANCELLABLE = ['new', 'confirmed', 'packed'];
const cancelBtn = (o) => (CANCELLABLE.includes(o.status) ? `<button type="button" class="btn danger wide" data-act="cancelopen" data-id="${esc(o.id)}">❌ ${t('cancelOrder')}</button><div class="cancelbox" hidden></div>` : '');
const cbox = (el) => el.closest('.order').querySelector('.cancelbox');
Object.assign(ACTIONS, {
  cancelopen: (el) => {
    const box = cbox(el); box.hidden = !box.hidden; if (box.hidden) return;
    box.innerHTML = `<p class="note">${t('cancelAsk')}</p><label>${t('mobile')}<input class="cmob" inputmode="tel" maxlength="14" value="${esc(window.__mob || '')}"></label><button type="button" class="btn wide" data-act="cancelsend" data-id="${esc(el.dataset.id)}">📩 ${t('sendOtp')}</button>`;
  },
  cancelsend: async (el) => {
    const box = cbox(el), mob = box.querySelector('.cmob').value; window.__mob = mob;
    const r = await api('/api/cancel/request', 'POST', { orderId: el.dataset.id, mobile: mob });
    box.innerHTML = r.mode === 'otp'
      ? `<p class="note">${t('otpSent')} ${esc(r.to)}</p><label>OTP<input class="cotp" inputmode="numeric" maxlength="6" autocomplete="one-time-code"></label><button type="button" class="btn danger wide" data-act="cancelconfirm" data-id="${esc(el.dataset.id)}">✔ ${t('confirmCancelOtp')}</button>`
      : `<p class="note">✅ ${t('cancelRequested')}</p>`;
  },
  cancelconfirm: async (el) => {
    const box = cbox(el), card = el.closest('.order');
    await api('/api/cancel/confirm', 'POST', { orderId: el.dataset.id, mobile: window.__mob, otp: box.querySelector('.cotp').value });
    toast(t('cancelDone'));
    card.outerHTML = orderCard(await api('/api/track', 'POST', { orderId: el.dataset.id, mobile: window.__mob }));
  },
});
Object.assign(T, {
  cancelOrder: ['অর্ডার বাতিল করুন', 'Cancel order'], cancelAsk: ['নিরাপত্তার জন্য অর্ডারের মোবাইল নম্বরে একটি OTP যাবে।', 'For safety, an OTP will be sent to the mobile number of the order.'],
  confirmCancelOtp: ['বাতিল নিশ্চিত করুন', 'Confirm cancellation'], sendOtp: ['OTP পাঠান', 'Send OTP'], otpSent: ['OTP পাঠানো হয়েছে:', 'OTP sent to:'],
  cancelRequested: ['বাতিলের অনুরোধ দোকানে পাঠানো হয়েছে। দোকান যাচাই করে অর্ডার বাতিল করবে।', 'Your cancel request was sent to the shop. They will verify and cancel the order.'], cancelDone: ['অর্ডার বাতিল হয়েছে।', 'Order cancelled.'],
  e_otp_wait: ['১ মিনিট পরে আবার OTP চাইুন।', 'Please wait a minute before asking for another OTP.'], e_sms_failed: ['OTP পাঠানো যায়নি। আবার চেষ্টা করুন।', 'Could not send the OTP. Try again.'],
  e_otp_expired: ['OTP-র মেয়াদ শেষ বা অনেকবার ভুল। নতুন OTP নিন।', 'OTP expired or too many wrong tries. Request a new one.'], e_otp_wrong: ['OTP ভুল।', 'Wrong OTP.'], e_cannot_cancel: ['এই অর্ডার আর বাতিল করা যাবে না (পাঠানো বা শেষ হয়ে গেছে)।', 'This order can no longer be cancelled (shipped or closed).'],
  cancelledAlert: ['অর্ডার বাতিল হয়েছে', 'Order cancelled'], cancelReqAlert: ['গ্রাহক বাতিল করতে চান', 'Customer wants to cancel'], cancelWarn: ['গ্রাহক বাতিলের অনুরোধ করেছেন', 'Customer asked to cancel'],
});

;
'use strict';
/* Product photo gallery (up to 4 photos): thumbnails at the side, swipe, arrows and full-screen view. */
let gal = { list: [], i: 0 };
const galList = (p) => { const l = (Array.isArray(p.images) && p.images.length ? p.images : [p.image || 'data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxMDAgMTAwIj48Y2lyY2xlIGN4PSI1MCIgY3k9IjUwIiByPSI0OCIgZmlsbD0iIzE0NTMyZCIgc3Ryb2tlPSIjZDRhZjM3IiBzdHJva2Utd2lkdGg9IjQiLz48cGF0aCBkPSJNNTAgNTZDMjIgNTIgMjIgMjggMjQgMjJjMTggMiAzMCAxMiAyNiAzNFoiIGZpbGw9IiM4ZmNlN2EiLz48cGF0aCBkPSJNNTAgNTZDNzggNTIgNzggMjggNzYgMjJjLTE4IDItMzAgMTItMjYgMzRaIiBmaWxsPSIjYzZlOWE4Ii8+PHBhdGggZD0iTTI2IDU4aDQ4Yy0yIDE1LTEyIDIyLTI0IDIyUzI4IDczIDI2IDU4WiIgZmlsbD0iI2Q0YWYzNyIvPjxyZWN0IHg9IjM4IiB5PSI4MCIgd2lkdGg9IjI0IiBoZWlnaHQ9IjYiIHJ4PSIzIiBmaWxsPSIjZDRhZjM3Ii8+PC9zdmc+']).slice(0, 4); return l; };
function gallery(p) {
  const list = galList(p); gal = { list, i: 0 };
  const names = ['slotFront', 'slotBack', 'slotInside', 'slotExtra'];
  return `<div class="gallery" data-n="${list.length}">
    ${list.length > 1 ? `<div class="thumbs">${list.map((s, i) => `<button type="button" class="${i ? '' : 'on'}" data-act="galpick" data-v="${i}" aria-label="${t(names[i])}"><img src="${esc(s)}" alt=""></button>`).join('')}</div>` : ''}
    <div class="big"><img id="galmain" src="${esc(list[0])}" alt="${esc(pick(p, 'name'))}" data-act="galzoom">${sampleTag(p)}
      ${list.length > 1 ? `<button type="button" class="nav prev" data-act="galprev" aria-label="‹">‹</button><button type="button" class="nav next" data-act="galnext" aria-label="›">›</button><span class="imgcount" id="galcount">1 / ${num(list.length)}</span>` : ''}</div></div>`;
}
function galShow(i) {
  const n = gal.list.length; if (!n) return;
  gal.i = (i + n) % n;
  const m = $('#galmain'); if (m) { m.classList.remove('flip'); void m.offsetWidth; m.src = gal.list[gal.i]; m.classList.add('flip'); }
  document.querySelectorAll('.thumbs button').forEach((b, k) => b.classList.toggle('on', k === gal.i));
  const c = $('#galcount'); if (c) c.textContent = `${num(gal.i + 1)} / ${num(n)}`;
  const z = $('#zoom img'); if (z) z.src = gal.list[gal.i];
}
Object.assign(ACTIONS, {
  galpick: (el) => galShow(Number(el.dataset.v)), galnext: () => galShow(gal.i + 1), galprev: () => galShow(gal.i - 1),
  galzoom: () => {
    const z = document.createElement('div'); z.id = 'zoom'; z.innerHTML = `<button class="close" data-act="zoomclose" aria-label="${t('close')}">✕</button><img src="${esc(gal.list[gal.i])}" alt="">${gal.list.length > 1 ? '<button class="nav prev" data-act="galprev">‹</button><button class="nav next" data-act="galnext">›</button>' : ''}`;
    document.body.append(z);
  },
  zoomclose: () => $('#zoom')?.remove(),
  rmimg: (el) => { prodImgs.splice(Number(el.dataset.v), 1); $('#slots').innerHTML = slotsHtml(); },
});
document.addEventListener('keydown', (e) => { if (!$('#galmain') && !$('#zoom')) return; if (e.key === 'ArrowRight') galShow(gal.i + 1); else if (e.key === 'ArrowLeft') galShow(gal.i - 1); else if (e.key === 'Escape') $('#zoom')?.remove(); });
let swipeX = null;
document.addEventListener('touchstart', (e) => { swipeX = e.target.closest('.gallery .big, #zoom') ? e.touches[0].clientX : null; }, { passive: true });
document.addEventListener('touchend', (e) => { if (swipeX === null) return; const d = e.changedTouches[0].clientX - swipeX; swipeX = null; if (Math.abs(d) > 45) galShow(gal.i + (d < 0 ? 1 : -1)); }, { passive: true });
Object.assign(T, {
  pickMany: ['একসাথে ৩-৪টি ছবি বাছুন', 'Pick 3-4 photos at once'], slotsFull: ['৪টি ঘরই ভরে গেছে। আগে একটি সরান।', 'All 4 slots are full. Remove one first.'],
  slotFront: ['সামনের দিক', 'Front'], slotBack: ['পেছনের দিক', 'Back'], slotInside: ['ভেতরে (বড়ি/গুঁড়ো)', 'Inside (tablets/powder)'], slotExtra: ['অতিরিক্ত', 'Extra'],
  slotsHint: ['সর্বোচ্চ ৪টি ছবি দিন (কমপক্ষে ১টি; ৩টি হলেও চলবে)। প্রথমটি কভার ছবি।', 'Add up to 4 photos (at least 1; 3 is fine). The first is the cover.'], remove: ['সরান', 'Remove'],
});

;
const { LOCAL, kv, today } = (() => {
/* ===== Offline engine: replaces the server when the page is opened as a file =====
   Data lives in this browser (IndexedDB). Nothing is sent anywhere. */
const STANDALONE = true;
class Fail extends Error { constructor(status, code, extra) { super(code); this.status = status; this.code = code; this.extra = extra; this.__fail = true; } }
const clean = (v, max, multiline) => String(typeof v === 'string' ? v : '')
  .replace(multiline ? /[\u0000-\u0009\u000B-\u001F\u007F]/g : /[\u0000-\u001F\u007F]/g, ' ')
  .replace(/[^\S\n]+/g, ' ').trim().slice(0, max);
const toDigits = (v) => String(v ?? '').replace(/[০-৯]/g, (d) => '০১২৩৪৫৬৭৮৯'.indexOf(d));
const mobile = (v) => toDigits(v).replace(/[\s-]/g, '').replace(/^(\+91|91(?=\d{10}$)|0(?=\d{10}$))/, '');
const intIn = (v, min, max) => { const n = Number(toDigits(v)); return Number.isInteger(n) && n >= min && n <= max ? n : null; };

function validateCustomer(b) {
  const c = {
    name: clean(b.name, 80), mobile: mobile(b.mobile), altPhone: toDigits(b.altPhone).replace(/[\s-]/g, ''),
    village: clean(b.village, 100), address: clean(b.address, 300), postOffice: clean(b.postOffice, 80),
    policeStation: clean(b.policeStation, 80), district: clean(b.district, 80), state: clean(b.state, 80), pin: toDigits(b.pin).trim(),
  };
  const bad = [];
  if (c.name.length < 2 || !/\p{L}/u.test(c.name)) bad.push('name');
  if (!/^[6-9]\d{9}$/.test(c.mobile)) bad.push('mobile');
  if (c.altPhone && !/^\+?\d{8,13}$/.test(c.altPhone)) bad.push('altPhone');
  for (const k of ['village', 'postOffice', 'policeStation', 'district', 'state']) if (c[k].length < 2) bad.push(k);
  if (c.address.length < 5) bad.push('address');
  if (!/^[1-9]\d{5}$/.test(c.pin)) bad.push('pin');
  if (bad.length) throw new Fail(422, 'invalid_fields', { fields: bad });
  const lat = Number(b.lat), lng = Number(b.lng);
  if (b.lat !== undefined && b.lat !== '' && Number.isFinite(lat) && Number.isFinite(lng) && Math.abs(lat) <= 90 && Math.abs(lng) <= 180) {
    c.lat = Math.round(lat * 1e6) / 1e6; c.lng = Math.round(lng * 1e6) / 1e6;
    const acc = Number(b.acc); c.acc = Number.isFinite(acc) && acc >= 0 ? Math.min(Math.round(acc), 100000) : 0; c.geoAt = Date.now();
  }
  return c;
}

/* ---------- automatic professional formatting of product text ---------- */
const capital = (s) => s.replace(/^[a-z]/, (c) => c.toUpperCase());
const tidy = (s) => capital(s.replace(/\s+([,.;:!?।])/g, '$1').replace(/([,;!?।])(?=[^\s\d)"'])/g, '$1 ').replace(/\s{2,}/g, ' ').trim());
const paragraph = (s) => s.split(/\n+/).map(tidy).filter(Boolean).map((l) => (/[.!?।:]$/.test(l) ? l : l + (/[ঀ-৿]/.test(l) ? '।' : '.'))).join('\n');
const bullets = (s) => s.split(/\n+|[;•●▪]+|।|(?<=[A-Za-z)]{2}[.!?])\s+/).map((l) => tidy(l.replace(/^\s*([-*–]|\(?[0-9০-৯]{1,2}[.)])\s+/, '').replace(/[.,]+$/, ''))).filter(Boolean).join('\n');


const LIST_FIELDS = ['benefits', 'usage', 'warnings', 'claims'];
const CLAIM = /guarantee[d]?|miracle|\bcures?\b|\bcuring\b|100\s*%\s*(cure|safe|effective|result)|no side[- ]effects?|cancer|tumou?r|diabet|blood pressure|heart disease|paralysis|epilep|kidney stone|gall ?stone|tubercul|leprosy|cataract|glaucoma|deafness|blindness|obesity|rheumati|impoten|sexual|infertil|sterility|menstrua|miscarriage|abortion|contracept|typhoid|pneumonia|\bfever\b|ulcer|hernia|piles cure|গ্যারান্টি|অলৌকিক|সম্পূর্ণ নিরাময়|রোগ সার|রোগ নিরাময়|১০০\s*%\s*(নিরাময়|নিরাপদ|কার্যকর)|পার্শ্বপ্রতিক্রিয়া নেই|পার্শ্বপ্রতিক্রিয়াহীন|ক্যান্সার|ক্যানসার|টিউমার|ডায়াবেটিস|মধুমেহ|রক্তচাপ|হৃদরোগ|প্যারালাইসিস|পক্ষাঘাত|মৃগী|কিডনি(র)? ?পাথর|পিত্ত ?পাথর|যক্ষ্মা|কুষ্ঠ|ছানি|বধিরতা|অন্ধত্ব|স্থূলতা|বাতরোগ|যৌন|পুরুষত্বহীন|বন্ধ্যাত্ব|ঋতুস্রাব|মাসিক|গর্ভপাত|জন্মনিরোধ|টাইফয়েড|নিউমোনিয়া|জ্বর|আলসার|হার্নিয়া/i;
const DEFAULT_SETTINGS = {
  deliveryPhone: '', doctorPhone: '', doctorName: '', supportPhone: '', email: '', shopAddress: '',
  deliveryBoyName: '', deliveryFee: 0, freeAbove: 0,
  whatsapp: '', businessName: '', ownerName: '', drugLicence: '', gstin: '', grievanceName: '', grievanceContact: '', zonesOnly: false, lowStock: 5,
  returnPolicy_bn: 'ভুল, ভাঙা, মেয়াদোত্তীর্ণ বা সিল খোলা পণ্য পেলে ডেলিভারির ৪৮ ঘণ্টার মধ্যে অর্ডার আইডিসহ জানান।\nযাচাইয়ের পর পণ্য বদল বা টাকা ফেরত দেওয়া হবে।\nঅনুমোদিত রিফান্ড ৭ কার্যদিবসের মধ্যে UPI বা ব্যাংকে পাঠানো হবে।\nঠিক অবস্থায় পাওয়া ওষুধ খোলার বা ব্যবহারের পর ফেরত নেওয়া হয় না।\nপাঠানোর আগে অর্ডার বাতিল করতে গ্রাহক সহায়তায় ফোন করুন।',
  returnPolicy_en: 'If you receive a wrong, damaged, expired or unsealed item, tell us with your Order ID within 48 hours of delivery.\nAfter verification we replace the item or refund you.\nApproved refunds are sent by UPI or bank within 7 working days.\nMedicines delivered in good condition cannot be returned once opened or used.\nTo cancel before dispatch, call customer support.',
  payCod: true, payUpiDelivery: false, payUpiOnline: false, upiId: '', upiName: '',
  deliveryInfo_bn: 'অর্ডার পাওয়ার পর আমরা ফোনে যোগাযোগ করব।',
  deliveryInfo_en: 'We will call you after receiving your order.',
};
const IMGS = {"churna":"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA0MDAgMzIwIj48ZGVmcz48bGluZWFyR3JhZGllbnQgaWQ9ImIiIHgxPSIwIiB5MT0iMCIgeDI9IjEiIHkyPSIxIj48c3RvcCBvZmZzZXQ9IjAiIHN0b3AtY29sb3I9IiNmNGZhZjEiLz48c3RvcCBvZmZzZXQ9IjEiIHN0b3AtY29sb3I9IiNjZmU2Y2IiLz48L2xpbmVhckdyYWRpZW50PjwvZGVmcz48cmVjdCB3aWR0aD0iNDAwIiBoZWlnaHQ9IjMyMCIgZmlsbD0idXJsKCNiKSIvPjxwYXRoIHRyYW5zZm9ybT0idHJhbnNsYXRlKDUwIDI1MCkgcm90YXRlKC0zNSkgc2NhbGUoMS4yKSIgZD0iTTAgMEMyMC0zMCA2MC0zMCA4MCAwQzYwIDMwIDIwIDMwIDAgMFoiIGZpbGw9IiM3ZmIwNjkiLz48cGF0aCB0cmFuc2Zvcm09InRyYW5zbGF0ZSgyOTAgMjYyKSByb3RhdGUoLTEwKSBzY2FsZSgxKSIgZD0iTTAgMEMyMC0zMCA2MC0zMCA4MCAwQzYwIDMwIDIwIDMwIDAgMFoiIGZpbGw9IiM0ZjhhNGMiLz48cGF0aCB0cmFuc2Zvcm09InRyYW5zbGF0ZSgzMDAgOTApIHJvdGF0ZSgtNTUpIHNjYWxlKDAuNykiIGQ9Ik0wIDBDMjAtMzAgNjAtMzAgODAgMEM2MCAzMCAyMCAzMCAwIDBaIiBmaWxsPSIjOWNjNThhIi8+PGVsbGlwc2UgY3g9IjIwMCIgY3k9IjI4MCIgcng9IjExMCIgcnk9IjEyIiBmaWxsPSIjMWQ0ZDJiIiBvcGFjaXR5PSIuMTIiLz48cmVjdCB4PSIxMjgiIHk9IjkyIiB3aWR0aD0iMTQ0IiBoZWlnaHQ9IjE4NiIgcng9IjI2IiBmaWxsPSIjYTY3YzNkIi8+PHJlY3QgeD0iMTQwIiB5PSI2MiIgd2lkdGg9IjEyMCIgaGVpZ2h0PSIzOCIgcng9IjEwIiBmaWxsPSIjMWY1YzMzIi8+PHJlY3QgeD0iMTUwIiB5PSIxNDUiIHdpZHRoPSIxMDAiIGhlaWdodD0iNzYiIHJ4PSIxMCIgZmlsbD0iI2ZmZmRmNiIgc3Ryb2tlPSIjYzlhMjI3IiBzdHJva2Utd2lkdGg9IjMiLz48cGF0aCB0cmFuc2Zvcm09InRyYW5zbGF0ZSgxNzIgMTgzKSByb3RhdGUoMCkgc2NhbGUoMC43KSIgZD0iTTAgMEMyMC0zMCA2MC0zMCA4MCAwQzYwIDMwIDIwIDMwIDAgMFoiIGZpbGw9IiMxZjZiM2EiLz48cGF0aCBkPSJNMTcyIDE4M0gyMjgiIHN0cm9rZT0iI2M5YTIyNyIgc3Ryb2tlLXdpZHRoPSIyIi8+PC9zdmc+","capsule":"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA0MDAgMzIwIj48ZGVmcz48bGluZWFyR3JhZGllbnQgaWQ9ImIiIHgxPSIwIiB5MT0iMCIgeDI9IjEiIHkyPSIxIj48c3RvcCBvZmZzZXQ9IjAiIHN0b3AtY29sb3I9IiNmNGZhZjEiLz48c3RvcCBvZmZzZXQ9IjEiIHN0b3AtY29sb3I9IiNjZmU2Y2IiLz48L2xpbmVhckdyYWRpZW50PjwvZGVmcz48cmVjdCB3aWR0aD0iNDAwIiBoZWlnaHQ9IjMyMCIgZmlsbD0idXJsKCNiKSIvPjxwYXRoIHRyYW5zZm9ybT0idHJhbnNsYXRlKDUwIDI1MCkgcm90YXRlKC0zNSkgc2NhbGUoMS4yKSIgZD0iTTAgMEMyMC0zMCA2MC0zMCA4MCAwQzYwIDMwIDIwIDMwIDAgMFoiIGZpbGw9IiM3ZmIwNjkiLz48cGF0aCB0cmFuc2Zvcm09InRyYW5zbGF0ZSgyOTAgMjYyKSByb3RhdGUoLTEwKSBzY2FsZSgxKSIgZD0iTTAgMEMyMC0zMCA2MC0zMCA4MCAwQzYwIDMwIDIwIDMwIDAgMFoiIGZpbGw9IiM0ZjhhNGMiLz48cGF0aCB0cmFuc2Zvcm09InRyYW5zbGF0ZSgzMDAgOTApIHJvdGF0ZSgtNTUpIHNjYWxlKDAuNykiIGQ9Ik0wIDBDMjAtMzAgNjAtMzAgODAgMEM2MCAzMCAyMCAzMCAwIDBaIiBmaWxsPSIjOWNjNThhIi8+PGVsbGlwc2UgY3g9IjIwMCIgY3k9IjI4MCIgcng9IjExMCIgcnk9IjEyIiBmaWxsPSIjMWQ0ZDJiIiBvcGFjaXR5PSIuMTIiLz48cmVjdCB4PSIxMzUiIHk9Ijk1IiB3aWR0aD0iMTMwIiBoZWlnaHQ9IjE4MyIgcng9IjMwIiBmaWxsPSIjMmY3YTQ3Ii8+PHJlY3QgeD0iMTUyIiB5PSI1OCIgd2lkdGg9Ijk2IiBoZWlnaHQ9IjQ0IiByeD0iMTAiIGZpbGw9IiNjOWEyMjciLz48cmVjdCB4PSIxNTAiIHk9IjE0NiIgd2lkdGg9IjEwMCIgaGVpZ2h0PSI3NiIgcng9IjEwIiBmaWxsPSIjZmZmZGY2IiBzdHJva2U9IiNjOWEyMjciIHN0cm9rZS13aWR0aD0iMyIvPjxwYXRoIHRyYW5zZm9ybT0idHJhbnNsYXRlKDE3MiAxODQpIHJvdGF0ZSgwKSBzY2FsZSgwLjcpIiBkPSJNMCAwQzIwLTMwIDYwLTMwIDgwIDBDNjAgMzAgMjAgMzAgMCAwWiIgZmlsbD0iIzFmNmIzYSIvPjxwYXRoIGQ9Ik0xNzIgMTg0SDIyOCIgc3Ryb2tlPSIjYzlhMjI3IiBzdHJva2Utd2lkdGg9IjIiLz48ZyB0cmFuc2Zvcm09InJvdGF0ZSgtMjUgMTAwIDI2MCkiPjxyZWN0IHg9IjcyIiB5PSIyNTAiIHdpZHRoPSI1OCIgaGVpZ2h0PSIyMiIgcng9IjExIiBmaWxsPSIjYzlhMjI3Ii8+PHJlY3QgeD0iNzIiIHk9IjI1MCIgd2lkdGg9IjI5IiBoZWlnaHQ9IjIyIiByeD0iMTEiIGZpbGw9IiNmZmZkZjYiLz48L2c+PC9zdmc+","syrup":"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA0MDAgMzIwIj48ZGVmcz48bGluZWFyR3JhZGllbnQgaWQ9ImIiIHgxPSIwIiB5MT0iMCIgeDI9IjEiIHkyPSIxIj48c3RvcCBvZmZzZXQ9IjAiIHN0b3AtY29sb3I9IiNmNGZhZjEiLz48c3RvcCBvZmZzZXQ9IjEiIHN0b3AtY29sb3I9IiNjZmU2Y2IiLz48L2xpbmVhckdyYWRpZW50PjwvZGVmcz48cmVjdCB3aWR0aD0iNDAwIiBoZWlnaHQ9IjMyMCIgZmlsbD0idXJsKCNiKSIvPjxwYXRoIHRyYW5zZm9ybT0idHJhbnNsYXRlKDUwIDI1MCkgcm90YXRlKC0zNSkgc2NhbGUoMS4yKSIgZD0iTTAgMEMyMC0zMCA2MC0zMCA4MCAwQzYwIDMwIDIwIDMwIDAgMFoiIGZpbGw9IiM3ZmIwNjkiLz48cGF0aCB0cmFuc2Zvcm09InRyYW5zbGF0ZSgyOTAgMjYyKSByb3RhdGUoLTEwKSBzY2FsZSgxKSIgZD0iTTAgMEMyMC0zMCA2MC0zMCA4MCAwQzYwIDMwIDIwIDMwIDAgMFoiIGZpbGw9IiM0ZjhhNGMiLz48cGF0aCB0cmFuc2Zvcm09InRyYW5zbGF0ZSgzMDAgOTApIHJvdGF0ZSgtNTUpIHNjYWxlKDAuNykiIGQ9Ik0wIDBDMjAtMzAgNjAtMzAgODAgMEM2MCAzMCAyMCAzMCAwIDBaIiBmaWxsPSIjOWNjNThhIi8+PGVsbGlwc2UgY3g9IjIwMCIgY3k9IjI4MCIgcng9IjExMCIgcnk9IjEyIiBmaWxsPSIjMWQ0ZDJiIiBvcGFjaXR5PSIuMTIiLz48cGF0aCBkPSJNMTcwIDc4aDYwdjM1YzMwIDE0IDQwIDMwIDQwIDU1djk0YTE2IDE2IDAgMCAxLTE2IDE2SDE0NmExNiAxNiAwIDAgMS0xNi0xNnYtOTRjMC0yNSAxMC00MSA0MC01NVoiIGZpbGw9IiM2YjNmMWQiLz48cmVjdCB4PSIxNjQiIHk9IjQ2IiB3aWR0aD0iNzIiIGhlaWdodD0iMzQiIHJ4PSI4IiBmaWxsPSIjYzlhMjI3Ii8+PHJlY3QgeD0iMTUwIiB5PSIxNzAiIHdpZHRoPSIxMDAiIGhlaWdodD0iNzYiIHJ4PSIxMCIgZmlsbD0iI2ZmZmRmNiIgc3Ryb2tlPSIjYzlhMjI3IiBzdHJva2Utd2lkdGg9IjMiLz48cGF0aCB0cmFuc2Zvcm09InRyYW5zbGF0ZSgxNzIgMjA4KSByb3RhdGUoMCkgc2NhbGUoMC43KSIgZD0iTTAgMEMyMC0zMCA2MC0zMCA4MCAwQzYwIDMwIDIwIDMwIDAgMFoiIGZpbGw9IiMxZjZiM2EiLz48cGF0aCBkPSJNMTcyIDIwOEgyMjgiIHN0cm9rZT0iI2M5YTIyNyIgc3Ryb2tlLXdpZHRoPSIyIi8+PC9zdmc+","oil":"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA0MDAgMzIwIj48ZGVmcz48bGluZWFyR3JhZGllbnQgaWQ9ImIiIHgxPSIwIiB5MT0iMCIgeDI9IjEiIHkyPSIxIj48c3RvcCBvZmZzZXQ9IjAiIHN0b3AtY29sb3I9IiNmNGZhZjEiLz48c3RvcCBvZmZzZXQ9IjEiIHN0b3AtY29sb3I9IiNjZmU2Y2IiLz48L2xpbmVhckdyYWRpZW50PjwvZGVmcz48cmVjdCB3aWR0aD0iNDAwIiBoZWlnaHQ9IjMyMCIgZmlsbD0idXJsKCNiKSIvPjxwYXRoIHRyYW5zZm9ybT0idHJhbnNsYXRlKDUwIDI1MCkgcm90YXRlKC0zNSkgc2NhbGUoMS4yKSIgZD0iTTAgMEMyMC0zMCA2MC0zMCA4MCAwQzYwIDMwIDIwIDMwIDAgMFoiIGZpbGw9IiM3ZmIwNjkiLz48cGF0aCB0cmFuc2Zvcm09InRyYW5zbGF0ZSgyOTAgMjYyKSByb3RhdGUoLTEwKSBzY2FsZSgxKSIgZD0iTTAgMEMyMC0zMCA2MC0zMCA4MCAwQzYwIDMwIDIwIDMwIDAgMFoiIGZpbGw9IiM0ZjhhNGMiLz48cGF0aCB0cmFuc2Zvcm09InRyYW5zbGF0ZSgzMDAgOTApIHJvdGF0ZSgtNTUpIHNjYWxlKDAuNykiIGQ9Ik0wIDBDMjAtMzAgNjAtMzAgODAgMEM2MCAzMCAyMCAzMCAwIDBaIiBmaWxsPSIjOWNjNThhIi8+PGVsbGlwc2UgY3g9IjIwMCIgY3k9IjI4MCIgcng9IjExMCIgcnk9IjEyIiBmaWxsPSIjMWQ0ZDJiIiBvcGFjaXR5PSIuMTIiLz48cGF0aCBkPSJNMTc4IDgwaDQ0djQwbDQyIDQwdjEwMmExNiAxNiAwIDAgMS0xNiAxNmgtOTZhMTYgMTYgMCAwIDEtMTYtMTZWMTYwbDQyLTQwWiIgZmlsbD0iI2Q0YTYyYSIvPjxyZWN0IHg9IjE3MiIgeT0iNDgiIHdpZHRoPSI1NiIgaGVpZ2h0PSIzNCIgcng9IjgiIGZpbGw9IiMxZjVjMzMiLz48cmVjdCB4PSIxNTAiIHk9IjE3MCIgd2lkdGg9IjEwMCIgaGVpZ2h0PSI3NiIgcng9IjEwIiBmaWxsPSIjZmZmZGY2IiBzdHJva2U9IiNjOWEyMjciIHN0cm9rZS13aWR0aD0iMyIvPjxwYXRoIHRyYW5zZm9ybT0idHJhbnNsYXRlKDE3MiAyMDgpIHJvdGF0ZSgwKSBzY2FsZSgwLjcpIiBkPSJNMCAwQzIwLTMwIDYwLTMwIDgwIDBDNjAgMzAgMjAgMzAgMCAwWiIgZmlsbD0iIzFmNmIzYSIvPjxwYXRoIGQ9Ik0xNzIgMjA4SDIyOCIgc3Ryb2tlPSIjYzlhMjI3IiBzdHJva2Utd2lkdGg9IjIiLz48L3N2Zz4="};
const DEFAULT_ADMIN = {"salt":"c0b3c8400abe7744f539d4f0921dfedc","hash":"c7501107e3d0de86dd7c1b21596508433e09e727f98296ce536c7d7978486ef9"};
const STATUSES = ['new', 'confirmed', 'packed', 'shipped', 'delivered', 'cancelled'];
const IDLE_MS = 15 * 60e3, MAX_MS = 8 * 3600e3, LOCK_MS = 15 * 60e3, IST = 5.5 * 3600e3;
const today = () => new Date(Date.now() + IST).toISOString().slice(0, 10);
const isExpired = (e) => !!e && e < today().slice(0, 7);
const rnd = (n) => [...crypto.getRandomValues(new Uint8Array(n))].map((b) => b.toString(16).padStart(2, '0')).join('');
const ss = { get(k) { try { return sessionStorage.getItem(k); } catch { return null; } }, set(k, v) { try { sessionStorage.setItem(k, v); } catch {} }, del(k) { try { sessionStorage.removeItem(k); } catch {} } };
const ls = { get(k) { try { return localStorage.getItem(k); } catch { return null; } }, set(k, v) { try { localStorage.setItem(k, v); } catch {} }, del(k) { try { localStorage.removeItem(k); } catch {} } };

/* ---------- storage ---------- */
const mem = new Map();
const idb = (() => {
  let p;
  const open = () => (p ||= new Promise((res, rej) => { const r = indexedDB.open('salimiya-shop', 1); r.onupgradeneeded = () => r.result.createObjectStore('kv'); r.onsuccess = () => res(r.result); r.onerror = () => rej(r.error); }));
  const run = async (mode, fn) => { const d = await open(); return new Promise((res, rej) => { const tx = d.transaction('kv', mode), o = fn(tx.objectStore('kv')); tx.oncomplete = () => res(o.result); tx.onerror = () => rej(tx.error); }); };
  return { get: (k) => run('readonly', (s) => s.get(k)), put: (k, v) => run('readwrite', (s) => s.put(v, k)), del: (k) => run('readwrite', (s) => s.delete(k)), keys: () => run('readonly', (s) => s.getAllKeys()) };
})();
const kv = {
  volatile: false,
  async get(k) { try { return await idb.get(k); } catch { kv.volatile = true; return mem.get(k); } },
  async put(k, v) { try { await idb.put(k, v); } catch { kv.volatile = true; mem.set(k, v); } },
  async del(k) { try { await idb.del(k); } catch { mem.delete(k); } },
  async keys() { try { return await idb.keys(); } catch { return [...mem.keys()]; } },
};
const emptyDb = () => ({ seq: { product: 0, customer: 0 }, products: [], orders: [], customers: [], coupons: [], zones: [], reviews: [], deletedAccounts: [], deletionRequests: [], unseen: {}, meta: {} });
const withLock = (fn) => (navigator.locks ? navigator.locks.request('sd-db', fn) : fn());

/* ---------- password hashing (PBKDF2) ---------- */
async function hashPw(pw, saltHex = rnd(16)) {
  const key = await crypto.subtle.importKey('raw', new TextEncoder().encode(pw), 'PBKDF2', false, ['deriveBits']);
  const bits = await crypto.subtle.deriveBits({ name: 'PBKDF2', hash: 'SHA-256', salt: Uint8Array.from(saltHex.match(/../g).map((h) => parseInt(h, 16))), iterations: 150000 }, key, 256);
  return { salt: saltHex, hash: [...new Uint8Array(bits)].map((b) => b.toString(16).padStart(2, '0')).join('') };
}
const checkPw = async (pw, rec) => !!rec && (await hashPw(String(pw), rec.salt)).hash === rec.hash;

/* ---------- live signals between tabs of this browser ---------- */
const listeners = new Set();
function emit(msg) { listeners.forEach((f) => f(msg)); ls.set('sd_live', JSON.stringify({ n: rnd(4), msg })); }
window.addEventListener('storage', (e) => { if (e.key === 'sd_live' && e.newValue) { try { const { msg } = JSON.parse(e.newValue); listeners.forEach((f) => f(msg)); } catch {} } });
class LocalEventSource {
  constructor() {
    this.readyState = 1;
    this.f = (m) => {
      if (!adminSession(false)) return;
      this.onmessage?.({ data: JSON.stringify(m) }); if (m.type === 'order') localNotice(m.orderId, m.order);
    };
    listeners.add(this); listeners.delete(this); listeners.add(this.f);
    setTimeout(() => this.onopen?.(), 0);
  }
  close() { this.readyState = 2; listeners.delete(this.f); }
}
window.EventSource = LocalEventSource;

/* ---------- sessions ---------- */
function adminSession(touch = true) {
  let s; try { s = JSON.parse(ss.get('sd_a') || 'null'); } catch {}
  if (!s) return null;
  const now = Date.now();
  if (now - s.seen > IDLE_MS || now - s.created > MAX_MS) { ss.del('sd_a'); return null; }
  if (touch) { s.seen = now; ss.set('sd_a', JSON.stringify(s)); }
  return s;
}
const customerId = (db) => { let s; try { s = JSON.parse(ls.get('sd_u') || 'null'); } catch {} return s && Date.now() - s.created < 30 * 864e5 && db.customers.find((c) => c.id === s.id) || null; };
const deviceTag = () => { let c = ls.get('sd_c'); if (!/^[a-f0-9]{32}$/.test(c || '')) { c = rnd(16); ls.set('sd_c', c); } return c; };

/* ---------- helpers shared by the handlers ---------- */
const orderSummary = (o) => ({ id: o.id, product_bn: o.product_bn, product_en: o.product_en, qty: o.qty, unitPrice: o.unit_price, deliveryFee: o.delivery_fee, total: o.total, status: o.status, created: o.created, payment: o.payment, paid: !!o.paid, discount: o.discount, coupon: o.coupon });
const adminOrder = (o) => ({ ...orderSummary(o), note: o.note, customer: o.pii, messages: [] });
const settingsOf = (db) => ({ ...DEFAULT_SETTINGS, ...(db.meta.settings || {}) });
const notifyOf = (db) => ({ adminMobile: '', sms: false, customerSms: false, push: true, sound: true, pushDetails: false, ...(db.meta.notify || {}) });
const prodBase = (p) => ({ id: p.id, price: p.price, image: p.image, active: !!p.active, ...p.data });
function publicProducts(db) {
  const low = settingsOf(db).lowStock, rate = new Map();
  for (const r of db.reviews) if (r.status === 'approved') { const a = rate.get(r.product_id) || { s: 0, n: 0 }; a.s += r.rating; a.n++; rate.set(r.product_id, a); }
  return db.products.filter((p) => p.active && !p.deleted).sort((a, b) => b.created - a.created).map((p) => {
    const b = prodBase(p), expired = isExpired(b.expiry), a = rate.get(p.id);
    return { ...b, expired, available: !expired && (p.stock === null || p.stock > 0), left: p.stock !== null && p.stock <= low ? p.stock : null, rating: a ? Math.round((a.s / a.n) * 10) / 10 : 0, reviews: a ? a.n : 0 };
  });
}
function findClaim(d) {
  for (const f of ['name', 'uses', 'description', 'benefits', 'usage', 'claims']) for (const l of ['bn', 'en']) { const m = CLAIM.exec(String(d[`${f}_${l}`] || '').normalize('NFC')); if (m) return { field: `${f}_${l}`, word: m[0] }; }
  return null;
}
function validateProduct(b) {
  const d = {};
  for (const lang of ['bn', 'en']) {
    d[`name_${lang}`] = tidy(clean(b[`name_${lang}`], 120)); d[`uses_${lang}`] = tidy(clean(b[`uses_${lang}`], 200)); d[`manufacturer_${lang}`] = tidy(clean(b[`manufacturer_${lang}`], 300));
    for (const k of ['description', 'ingredients']) d[`${k}_${lang}`] = paragraph(clean(b[`${k}_${lang}`], 2000, true));
    for (const k of LIST_FIELDS) d[`${k}_${lang}`] = bullets(clean(b[`${k}_${lang}`], 2000, true));
  }
  d.batch = clean(b.batch, 40); d.licenceNo = clean(b.licenceNo, 60); d.expiry = clean(b.expiry, 7);
  const price = intIn(b.price, 1, 1000000), bad = [];
  if (d.expiry && !/^20\d\d-(0[1-9]|1[0-2])$/.test(d.expiry)) bad.push('expiry');
  const stock = b.stock === undefined ? undefined : b.stock === null || b.stock === '' ? null : intIn(b.stock, 0, 100000);
  if (stock === null && !(b.stock === null || b.stock === '')) bad.push('stock');
  const claim = findClaim(d);
  if (claim) throw new Fail(422, 'claim', { fields: [claim.field], word: claim.word });
  if (!d.name_bn && !d.name_en) bad.push('name_bn');
  if (price === null) bad.push('price');
  const OK_IMG = /^data:image\/(jpeg|png|webp|svg\+xml);base64,[A-Za-z0-9+/=]+$/;
  const imgs = (Array.isArray(b.images) ? b.images : []).map((x) => String(x || '')).filter(Boolean).slice(0, 4);
  if (imgs.some((x) => !OK_IMG.test(x))) bad.push('image');
  const image = imgs[0] || String(b.image || '');
  if (image && !OK_IMG.test(image)) bad.push('image');
  d.images = imgs.length ? imgs : image ? [image] : [];
  if (bad.length) throw new Fail(422, 'invalid_fields', { fields: bad });
  return { data: d, price, image, stock, active: b.active === false ? 0 : 1 };
}
const zoneFor = (db, pin) => (/^\d{6}$/.test(pin) ? db.zones.filter((z) => pin.startsWith(z.prefix)).sort((a, b) => b.prefix.length - a.prefix.length)[0] || null : null);
function quote(db, prod, qty, pin, code, phone) {
  const s = settingsOf(db), sub = prod.price * qty, zone = zoneFor(db, String(pin || ''));
  const out = { sub, discount: 0, coupon: '', couponError: '', area: zone?.label || '', deliverable: !(s.zonesOnly && /^\d{6}$/.test(pin || '') && !zone) };
  out.fee = s.freeAbove > 0 && sub >= s.freeAbove ? 0 : zone ? zone.fee : s.deliveryFee;
  out.stockShort = prod.stock !== null && prod.stock < qty;
  const wanted = clean(code, 20).toUpperCase();
  if (wanted) {
    const c = db.coupons.find((x) => x.code === wanted && x.active);
    if (!c) out.couponError = 'invalid';
    else if (c.expires && c.expires < today()) out.couponError = 'expired';
    else if (sub < c.min_order) out.couponError = 'min';
    else if ((c.usage_limit && c.used >= c.usage_limit) || (c.once && phone && db.orders.some((o) => o.phone === phone && o.coupon === c.code && o.status !== 'cancelled'))) out.couponError = 'used';
    else { let d = c.type === 'percent' ? Math.floor((sub * c.value) / 100) : c.value; if (c.max_discount) d = Math.min(d, c.max_discount); out.discount = Math.min(d, sub); out.coupon = c.code; }
  }
  out.total = sub - out.discount + out.fee;
  return out;
}
function takeStock(prod, qty) {
  if (isExpired(prod.data.expiry)) throw new Fail(422, 'out_of_stock', { fields: ['productId'] });
  if (prod.stock === null) return 0;
  if (prod.stock < qty) throw new Fail(422, 'out_of_stock', { fields: ['qty'] });
  prod.stock -= qty; return qty;
}
function onStatusChange(db, o, next) {
  const prod = db.products.find((p) => p.id === o.product_id), c = db.coupons.find((x) => x.code === o.coupon);
  if (next === 'cancelled' && o.status !== 'cancelled') {
    if (o.stock_taken && prod && prod.stock !== null) prod.stock += o.stock_taken;
    o.stock_taken = 0; if (c) c.used = Math.max(0, c.used - 1);
  } else if (o.status === 'cancelled' && next !== 'cancelled') {
    if (prod && prod.stock !== null) o.stock_taken = takeStock(prod, o.qty);
    if (c) c.used++;
  }
}
const newOrderId = () => { const A = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'; return `SD-${new Date().toISOString().slice(2, 10).replace(/-/g, '')}-${[...crypto.getRandomValues(new Uint8Array(8))].map((b) => A[b % 32]).join('')}`; };
function seed(db) {
  if (db.meta.seeded) return;
  const warn = { warnings_bn: 'ব্যবহারের আগে চিকিৎসকের পরামর্শ নিন\nগর্ভাবস্থা ও স্তন্যদানকালে চিকিৎসকের অনুমতি ছাড়া ব্যবহার করবেন না\nশিশুদের নাগালের বাইরে রাখুন', warnings_en: 'Consult a doctor before use\nDo not use during pregnancy or breastfeeding without medical advice\nKeep out of reach of children' };
  const common = { ingredients_bn: 'নমুনা তথ্য — পণ্যের লেবেল অনুযায়ী লিখুন', ingredients_en: 'Sample text — enter as printed on the label', manufacturer_bn: 'নমুনা তথ্য — প্রস্তুতকারক ও লাইসেন্স নম্বর লিখুন', manufacturer_en: 'Sample text — enter manufacturer and licence number', claims_bn: '', claims_en: '', usage_bn: 'লেবেল বা চিকিৎসকের নির্দেশ অনুযায়ী ব্যবহার করুন', usage_en: 'Use as directed on the label or by your doctor', sample: true, ...warn };
  [['ত্রিফলা চূর্ণ', 'Triphala Churna', 180, 'churna', 'ঐতিহ্যগতভাবে হজমের সহায়তায় ব্যবহৃত', 'Traditionally used to support digestion'], ['অশ্বগন্ধা ক্যাপসুল', 'Ashwagandha Capsules', 320, 'capsule', 'ঐতিহ্যগতভাবে সাধারণ সুস্থতার জন্য ব্যবহৃত', 'Traditionally used for general wellness'], ['তুলসী সিরাপ', 'Tulsi Syrup', 140, 'syrup', 'ঐতিহ্যগতভাবে গলার আরামের জন্য ব্যবহৃত', 'Traditionally used to soothe the throat'], ['ভেষজ মালিশ তেল', 'Herbal Massage Oil', 220, 'oil', 'বাহ্যিক মালিশের জন্য ব্যবহৃত', 'Used for external massage']].forEach(([bn, en, price, img, ubn, uen], i) => {
    db.products.push({ id: ++db.seq.product, price, image: IMGS[img], active: 1, created: Date.now() - i, stock: null, deleted: 0, data: { ...common, name_bn: bn, name_en: en, uses_bn: ubn, uses_en: uen, benefits_bn: ubn, benefits_en: uen, description_bn: 'এটি একটি নমুনা পণ্য। অ্যাডমিন লকার থেকে আসল তথ্য দিয়ে বদলে দিন।', description_en: 'This is a sample product. Replace it with real details from the Admin Locker.' } });
  });
  db.meta.seeded = 1;
}

/* ---------- backups (kept inside this browser, last 14 days) ---------- */
async function makeBackup(db) {
  const name = new Date().toISOString().replace(/[:.]/g, '-');
  await kv.put('backup:' + name, JSON.parse(JSON.stringify(db)));
  const all = (await kv.keys()).filter((k) => String(k).startsWith('backup:')).sort();
  for (const k of all.slice(0, Math.max(0, all.length - 12))) await kv.del(k);
  for (const k of all) if (Date.parse(String(k).slice(7).replace(/T(\d\d)-(\d\d)-(\d\d)-(\d+)Z/, 'T$1:$2:$3.$4Z')) < Date.now() - 14 * 864e5) await kv.del(k);
  db.meta.lastBackup = Date.now();
  return name;
}
async function recover(db, name) {
  const old = await kv.get('backup:' + name);
  if (!old) throw new Fail(404, 'not_found');
  await makeBackup(db);
  const res = {}, add = (table, key, rows, map = (x) => x) => { let n = 0; for (const r of rows || []) if (!db[table].some((x) => x[key] === r[key])) { db[table].push(map(r)); n++; } res[table] = n; };
  add('products', 'id', old.products); add('orders', 'id', old.orders); add('coupons', 'code', old.coupons, (c) => ({ ...c, active: 0 })); add('zones', 'prefix', old.zones); add('reviews', 'id', old.reviews);
  add('customers', 'phone', (old.customers || []).filter((c) => !db.deletedAccounts.includes(c.phone)));
  db.seq.product = Math.max(db.seq.product, old.seq?.product || 0); db.seq.customer = Math.max(db.seq.customer, old.seq?.customer || 0);
  return res;
}
/* ---------- published catalog: products.json next to index.html is shown to every visitor ---------- */
let catalogChecked = false;
async function syncCatalog(db) {
  if (catalogChecked) return; catalogChecked = true;
  if (location.protocol === 'file:') return;
  try {
    const r = await fetch('products.json?v=' + Date.now(), { cache: 'no-store' });
    if (!r.ok) return;
    const j = await r.json();
    if (j.format !== 'salimiya-catalog' || !Array.isArray(j.products)) return;
    if (db.meta.dirty || (db.meta.pubVersion || 0) >= j.version) return; // the owner's unpublished edits are never overwritten
    const keep = new Map(db.products.map((p) => [p.id, p]));
    db.products = j.products.map((p) => ({ ...p, stock: keep.get(p.id)?.stock ?? p.stock ?? null, deleted: 0 }));
    db.seq.product = Math.max(db.seq.product, ...db.products.map((p) => p.id));
    if (j.settings) db.meta.settings = j.settings;
    if (Array.isArray(j.coupons)) db.coupons = j.coupons.map((c) => ({ ...c, used: db.coupons.find((x) => x.code === c.code)?.used || 0 }));
    if (Array.isArray(j.zones)) db.zones = j.zones;
    db.meta.pubVersion = j.version; db.meta.seeded = 1;
    await kv.put('db', db);
  } catch {}
}
const LOCAL = {
  async exportJson() { if (!adminSession()) throw new Fail(401, 'login_required'); return withLock(async () => JSON.stringify({ format: 'salimiya-standalone', exported: Date.now(), db: (await kv.get('db')) || emptyDb() })); },
  async importJson(text) {
    if (!adminSession()) throw new Fail(401, 'login_required');
    let o; try { o = JSON.parse(text); } catch {}
    if (!o || o.format !== 'salimiya-standalone' || !o.db || !Array.isArray(o.db.products) || !Array.isArray(o.db.orders)) throw new Fail(422, 'bad_file');
    return withLock(async () => { const cur = (await kv.get('db')) || emptyDb(); await makeBackup(cur); await kv.put('db', { ...emptyDb(), ...o.db }); });
  },
  async handle(method, url, body, opts) {
    return withLock(async () => {
      const db = (await kv.get('db')) || emptyDb();
      await syncCatalog(db);
      seed(db);
      const result = await route(db, method, new URL(url, 'http://x'), body, opts);
      if (method !== 'GET' && /^\/api\/admin\/(products|settings|coupons|zones)/.test(url)) db.meta.dirty = true;
      if (method !== 'GET') await kv.put('db', db); else if (!(await kv.get('db'))) await kv.put('db', db);
      return result;
    });
  },
};

async function route(db, m, u, b, opts) {
  const p = u.pathname;
  const settings = settingsOf(db);
  let mt;
  /* ----- public ----- */
  if (m === 'GET' && p === '/api/products') return publicProducts(db);
  if (m === 'GET' && p === '/api/settings') return settings;
  if (m === 'GET' && p === '/api/offers') return db.coupons.filter((c) => c.active && c.show && (!c.expires || c.expires >= today()) && (!c.usage_limit || c.used < c.usage_limit)).map((c) => ({ code: c.code, type: c.type, value: c.value, minOrder: c.min_order, title_bn: c.title_bn, title_en: c.title_en }));
  if (m === 'POST' && p === '/api/quote') {
    const prod = db.products.find((x) => x.id === intIn(b.productId, 1, 1e9) && x.active && !x.deleted), qty = intIn(b.qty, 1, 20);
    if (!prod || qty === null) throw new Fail(422, 'invalid_fields', { fields: ['productId'] });
    return quote(db, prod, qty, toDigits(String(b.pin || '')), b.coupon);
  }
  if (m === 'GET' && p === '/api/reviews') {
    const id = intIn(u.searchParams.get('productId'), 1, 1e9) ?? 0;
    return { list: db.reviews.filter((r) => r.product_id === id && r.status === 'approved').sort((a, c) => c.created - a.created).slice(0, 50).map(({ name, rating, body, created }) => ({ name, rating, body, created })), canReview: !!reviewable(db, id) };
  }
  if (m === 'POST' && p === '/api/reviews') {
    const productId = intIn(b.productId, 1, 1e9) ?? 0, rating = intIn(b.rating, 1, 5), name = clean(b.name, 40), body = clean(b.body, 600);
    const bad = [...(rating === null ? ['rating'] : []), ...(name.length < 2 ? ['name'] : []), ...(body.length < 3 ? ['body'] : [])];
    if (bad.length) throw new Fail(422, 'invalid_fields', { fields: bad });
    const o = reviewable(db, productId);
    if (!o) throw new Fail(403, 'not_eligible');
    db.reviews.push({ id: Date.now() * 1000 + Math.floor(Math.random() * 1000), product_id: productId, order_id: o.id, name, rating, body, status: 'pending', created: Date.now() });
    return { ok: true };
  }
  if (p === '/api/account' && m === 'GET') { const c = customerId(db); return c ? { loggedIn: true, name: c.name, mobile: c.phone } : { loggedIn: false }; }
  if (p.startsWith('/api/account/') && m === 'POST') return account(db, p.slice(13), b);
  if (m === 'POST' && p === '/api/orders') return placeOrder(db, b);
  if (m === 'GET' && p === '/api/my-orders') {
    const tag = ls.get('sd_c'), acct = customerId(db);
    return db.orders.filter((o) => (tag && o.ch === tag) || (acct && o.account_id === acct.id)).sort((a, c) => c.created - a.created).slice(0, 100)
      .map((o) => ({ ...orderSummary(o), productId: o.product_id, name: o.pii?.name, mobile: o.pii && '••••••' + o.pii.mobile.slice(-4), pin: o.pii?.pin }));
  }
  if (m === 'POST' && p === '/api/order-location') {
    const id = clean(b.orderId, 30).toUpperCase(), o = db.orders.find((x) => x.id === id);
    if (!o || !o.phone || o.phone !== mobile(b.mobile) || !o.pii) throw new Fail(404, 'not_found');
    const lat = Number(b.lat), lng = Number(b.lng), acc = Number(b.acc);
    if (!Number.isFinite(lat) || !Number.isFinite(lng) || Math.abs(lat) > 90 || Math.abs(lng) > 180) throw new Fail(422, 'invalid_fields', { fields: ['location'] });
    if (['delivered', 'cancelled'].includes(o.status)) throw new Fail(409, 'order_closed');
    Object.assign(o.pii, { lat: Math.round(lat * 1e6) / 1e6, lng: Math.round(lng * 1e6) / 1e6, acc: Number.isFinite(acc) && acc >= 0 ? Math.min(Math.round(acc), 100000) : 0, geoAt: Date.now() });
    setTimeout(() => emit({ type: 'change', orderId: o.id }), 50);
    return { ok: true };
  }
  if (m === 'POST' && (p === '/api/cancel/request' || p === '/api/cancel/confirm')) {
    const id = clean(b.orderId, 30).toUpperCase(), o = db.orders.find((x) => x.id === id);
    if (!o || !o.phone || o.phone !== mobile(b.mobile)) throw new Fail(404, 'not_found');
    if (!['new', 'confirmed', 'packed'].includes(o.status)) throw new Fail(409, 'cannot_cancel');
    // The offline file cannot send SMS, so the shop (locker) is asked to cancel instead.
    if (p === '/api/cancel/confirm') throw new Fail(422, 'otp_expired');
    if (!(o.note || '').includes('[cancel-request]')) { o.note = `[cancel-request] ${o.note || ''}`.trim().slice(0, 300); db.unseen[o.id] = 1; setTimeout(() => emit({ type: 'cancelreq', orderId: o.id, order: adminOrder(o) }), 50); }
    return { mode: 'request' };
  }
  if (m === 'POST' && (p === '/api/track' || p === '/api/delete-request')) {
    const id = clean(b.orderId, 30).toUpperCase(), o = db.orders.find((x) => x.id === id);
    if (!o || !o.phone || o.phone !== mobile(b.mobile)) throw new Fail(404, 'not_found');
    if (p === '/api/track') return orderSummary(o);
    if (!db.deletionRequests.some((r) => r.order_id === o.id)) db.deletionRequests.push({ order_id: o.id, created: Date.now(), done: 0 });
    return { ok: true };
  }
  /* ----- admin session ----- */
  if (m === 'GET' && p === '/api/admin/session') { const s = adminSession(!opts.background); return s ? { admin: true, device: true, csrf: s.csrf } : { admin: false, device: false, needsSetup: !db.meta.admin && !DEFAULT_ADMIN }; }
  if (m === 'POST' && p === '/api/admin/login') return adminLogin(db, b);
  if (m === 'POST' && p === '/api/device/forget') { ss.del('sd_a'); return { ok: true }; }
  if (!p.startsWith('/api/admin/')) throw new Fail(404, 'not_found');
  const s = adminSession(!opts.background);
  if (!s) throw new Fail(401, 'login_required');
  const r = p.slice(11);
  /* ----- admin ----- */
  if (r === 'logout' && m === 'POST') { ss.del('sd_a'); return { ok: true }; }
  if (r === 'dashboard') return dashboard(db);
  if (r === 'products' && m === 'GET') return db.products.slice().sort((a, c) => c.created - a.created).map((x) => ({ ...prodBase(x), stock: x.stock, deleted: x.deleted }));
  if (r === 'products' && m === 'POST') { const v = validateProduct(b); db.products.push({ id: ++db.seq.product, data: v.data, price: v.price, image: v.image, active: v.active, created: Date.now(), stock: v.stock ?? null, deleted: 0 }); return { id: db.seq.product }; }
  if ((mt = /^products\/(\d+)$/.exec(r))) {
    const old = db.products.find((x) => x.id === Number(mt[1]));
    if (!old) throw new Fail(404, 'not_found');
    if (m === 'PUT') { const v = validateProduct(b); Object.assign(old, { data: v.data, price: v.price, image: v.image, active: v.active, stock: v.stock === undefined ? old.stock : v.stock }); return { ok: true }; }
    if (m === 'DELETE') { old.deleted = Date.now(); return { ok: true }; }
  }
  if ((mt = /^products\/(\d+)\/(stock|restore|purge)$/.exec(r)) && m === 'POST') {
    const old = db.products.find((x) => x.id === Number(mt[1]));
    if (!old) throw new Fail(404, 'not_found');
    if (mt[2] === 'stock') { const st = b.stock === '' || b.stock === null ? null : intIn(b.stock, 0, 100000); if (st === null && b.stock !== '' && b.stock !== null) throw new Fail(422, 'invalid_fields', { fields: ['stock'] }); old.stock = st; }
    else if (mt[2] === 'restore') old.deleted = 0;
    else { if (!old.deleted) throw new Fail(409, 'bad_request'); await makeBackup(db); db.products = db.products.filter((x) => x !== old); }
    return { ok: true };
  }
  if (r === 'upload' && m === 'POST') {
    const mm = /^data:image\/(jpeg|png|webp);base64,([A-Za-z0-9+/=]+)$/.exec(String(b.dataUrl || ''));
    if (!mm) throw new Fail(422, 'bad_image');
    if (mm[2].length > 4e6) throw new Fail(413, 'too_large');
    const head = atob(mm[2].slice(0, 16));
    const ok = head.startsWith('\xff\xd8\xff') || head.startsWith('\x89PNG') || (head.startsWith('RIFF') && head.slice(8, 12) === 'WEBP');
    if (!ok) throw new Fail(422, 'bad_image');
    return { image: b.dataUrl };
  }
  if (r === 'publish' && m === 'POST') {
    const version = Date.now();
    const out = { format: 'salimiya-catalog', version, products: db.products.filter((p) => p.active && !p.deleted).map((p) => ({ id: p.id, price: p.price, image: p.image, active: 1, created: p.created, stock: null, data: p.data })), settings: settingsOf(db), coupons: db.coupons.filter((c) => c.active).map(({ used, ...c }) => c), zones: db.zones };
    db.meta.pubVersion = version; db.meta.dirty = false;
    return out;
  }
  if (r === 'orders' && m === 'GET') return db.orders.slice().sort((a, c) => c.created - a.created).slice(0, 500).map(adminOrder);
  if ((mt = /^orders\/(SD-[0-9A-Z-]+)$/.exec(r)) && m === 'PUT') {
    const o = db.orders.find((x) => x.id === mt[1]);
    if (!o) throw new Fail(404, 'not_found');
    if (!STATUSES.includes(b.status)) throw new Fail(422, 'invalid_fields', { fields: ['status'] });
    onStatusChange(db, o, b.status);
    o.status = b.status; if (b.note !== undefined) o.note = clean(b.note, 300); if (b.paid !== undefined) o.paid = b.paid ? 1 : 0;
    delete db.unseen[o.id]; emit({ type: 'change', orderId: o.id });
    return { ok: true };
  }
  if ((mt = /^orders\/(SD-[0-9A-Z-]+)\/erase$/.exec(r)) && m === 'POST') {
    const o = db.orders.find((x) => x.id === mt[1]);
    if (!o) throw new Fail(404, 'not_found');
    Object.assign(o, { pii: null, phone: null, ch: null, account_id: null, fingerprint: null, note: '' });
    for (const d of db.deletionRequests) if (d.order_id === o.id) d.done = 1;
    return { ok: true };
  }
  if (r === 'deletion-requests') return db.deletionRequests.slice().sort((a, c) => a.done - c.done || c.created - a.created).map((d) => ({ orderId: d.order_id, created: d.created, done: d.done }));
  if (r === 'notifications') return { unseen: Object.keys(db.unseen) };
  if ((mt = /^notifications\/(SD-[0-9A-Z-]+)\/seen$/.exec(r)) && m === 'POST') { delete db.unseen[mt[1]]; emit({ type: 'change', orderId: mt[1] }); return { ok: true }; }
  if (r === 'notify' && m === 'GET') return { config: notifyOf(db), gateway: null, publicKey: '', devices: 0 };
  if (r === 'notify' && m === 'PUT') {
    const am = mobile(b.adminMobile);
    if (am && !/^[6-9]\d{9}$/.test(am)) throw new Fail(422, 'invalid_fields', { fields: ['adminMobile'] });
    db.meta.notify = { adminMobile: am, sms: b.sms === true, customerSms: b.customerSms === true, push: b.push === true, sound: b.sound === true, pushDetails: b.pushDetails === true };
    return { config: notifyOf(db), gateway: null, publicKey: '', devices: 0 };
  }
  if (r === 'notify/test' && m === 'POST') {
    emit({ type: 'test' });
    let push = null;
    if (notifyOf(db).push && window.Notification && Notification.permission === 'granted') { new Notification('🔔 টেস্ট নোটিফিকেশন', { body: 'SALIMIYA DAWAKHANA' }); push = { devices: 1, sent: 1, failed: 0 }; }
    return { live: 1, push, sms: 'not available in the offline file' };
  }
  if (r === 'push/subscribe' || r === 'push/remove-all') return { ok: true };
  if (r === 'settings' && m === 'PUT') return saveSettings(db, b);
  if (r === 'password' && m === 'POST') {
    if (!(await checkPw(toDigits(String(b.current || '')), db.meta.admin))) throw new Fail(403, 'wrong_password');
    const next = toDigits(String(b.next || ''));
    if (next.length < 8 || next.length > 128) throw new Fail(422, 'weak_password');
    db.meta.admin = await hashPw(next); ss.del('sd_a'); return { ok: true };
  }
  if (r === 'backup' && m === 'POST') return { name: await makeBackup(db) };
  if (r === 'backups') return (await kv.keys()).filter((k) => String(k).startsWith('backup:')).map((k) => String(k).slice(7)).sort().reverse();
  if (r === 'recover' && m === 'POST') {
    if (!(await checkPw(toDigits(String(b.password || '')), db.meta.admin))) throw new Fail(403, 'wrong_password');
    return recover(db, String(b.name || ''));
  }
  if (r === 'coupons' && m === 'GET') return db.coupons.slice().sort((a, c) => c.active - a.active || a.code.localeCompare(c.code));
  if (r === 'coupons' && m === 'POST') {
    const code = clean(b.code, 20).toUpperCase(), type = b.type === 'flat' ? 'flat' : 'percent', value = intIn(b.value, 1, type === 'percent' ? 90 : 100000);
    const nums = ['minOrder', 'maxDiscount', 'usageLimit'].map((k) => intIn(b[k] || 0, 0, 1000000)), expires = clean(b.expires, 10);
    const bad = [...(!/^[A-Z0-9]{3,20}$/.test(code) ? ['code'] : []), ...(value === null ? ['value'] : []), ...(nums.includes(null) ? ['minOrder'] : []), ...(expires && !/^\d{4}-\d\d-\d\d$/.test(expires) ? ['expires'] : [])];
    if (bad.length) throw new Fail(422, 'invalid_fields', { fields: bad });
    const row = { code, type, value, min_order: nums[0], max_discount: nums[1], expires, usage_limit: nums[2], once: b.once ? 1 : 0, show: b.show ? 1 : 0, active: b.active ? 1 : 0, title_bn: clean(b.title_bn, 120), title_en: clean(b.title_en, 120) };
    const old = db.coupons.find((c) => c.code === code);
    if (old) Object.assign(old, row); else db.coupons.push({ ...row, used: 0 });
    return { ok: true };
  }
  if ((mt = /^coupons\/([A-Z0-9]+)$/.exec(r)) && m === 'DELETE') { await makeBackup(db); db.coupons = db.coupons.filter((c) => c.code !== mt[1]); return { ok: true }; }
  if (r === 'zones' && m === 'GET') return db.zones.slice().sort((a, c) => a.prefix.localeCompare(c.prefix));
  if (r === 'zones' && m === 'POST') {
    const prefix = toDigits(clean(b.prefix, 6)), label = clean(b.label, 60), fee = intIn(b.fee, 0, 100000);
    const bad = [...(!/^[1-9]\d{0,5}$/.test(prefix) ? ['prefix'] : []), ...(label.length < 2 ? ['label'] : []), ...(fee === null || b.fee === '' ? ['fee'] : [])];
    if (bad.length) throw new Fail(422, 'invalid_fields', { fields: bad });
    const old = db.zones.find((z) => z.prefix === prefix); if (old) Object.assign(old, { label, fee }); else db.zones.push({ prefix, label, fee });
    return { ok: true };
  }
  if ((mt = /^zones\/(\d+)$/.exec(r)) && m === 'DELETE') { db.zones = db.zones.filter((z) => z.prefix !== mt[1]); return { ok: true }; }
  if (r === 'reviews' && m === 'GET') return db.reviews.slice().sort((a, c) => (c.status === 'pending') - (a.status === 'pending') || c.created - a.created).slice(0, 200).map((x) => ({ ...x, product: db.products.find((q) => q.id === x.product_id)?.data || null, flagged: CLAIM.test(x.body.normalize('NFC')) }));
  if ((mt = /^reviews\/(\d+)$/.exec(r)) && m === 'PUT') {
    if (!['approved', 'rejected'].includes(b.status)) throw new Fail(422, 'invalid_fields', { fields: ['status'] });
    const x = db.reviews.find((q) => q.id === Number(mt[1])); if (x) x.status = b.status; return { ok: true };
  }
  if (r === 'customer-reset' && m === 'POST') {
    const c = db.customers.find((x) => x.phone === mobile(b.mobile));
    if (!c) throw new Fail(404, 'not_found');
    const temporary = rnd(5); c.pw = await hashPw(temporary); return { temporary };
  }
  throw new Fail(404, 'not_found');
}

function reviewable(db, productId) {
  const tag = ls.get('sd_c'), acct = customerId(db);
  return db.orders.find((o) => o.product_id === productId && o.status === 'delivered' && ((tag && o.ch === tag) || (acct && o.account_id === acct.id)) && !db.reviews.some((r) => r.order_id === o.id)) || null;
}
async function account(db, action, b) {
  if (action === 'register') {
    const num = mobile(b.mobile), name = clean(b.name, 80), pw = typeof b.password === 'string' ? b.password : '';
    const bad = [...(name.length < 2 ? ['name'] : []), ...(!/^[6-9]\d{9}$/.test(num) ? ['mobile'] : []), ...(pw.length < 8 || pw.length > 128 ? ['password'] : []), ...(b.consent !== true ? ['consent'] : [])];
    if (bad.length) throw new Fail(422, 'invalid_fields', { fields: bad });
    if (db.customers.some((c) => c.phone === num)) throw new Fail(409, 'exists');
    const c = { id: ++db.seq.customer, phone: num, name, pw: await hashPw(pw), created: Date.now() };
    db.customers.push(c); db.deletedAccounts = db.deletedAccounts.filter((x) => x !== num);
    ls.set('sd_u', JSON.stringify({ id: c.id, created: Date.now() }));
    for (const o of db.orders) if (o.ch === ls.get('sd_c') && o.account_id == null) o.account_id = c.id;
    return { loggedIn: true, name, mobile: num };
  }
  if (action === 'login') {
    const num = mobile(b.mobile), now = Date.now(), key = 'sd_cf_' + num;
    let fails = []; try { fails = JSON.parse(ls.get(key) || '[]').filter((t) => now - t < 15 * 60e3); } catch {}
    if (fails.length >= 5) throw new Fail(429, 'rate_limited');
    const c = db.customers.find((x) => x.phone === num);
    if (!c || typeof b.password !== 'string' || !(await checkPw(b.password.slice(0, 128), c.pw))) { fails.push(now); ls.set(key, JSON.stringify(fails)); throw new Fail(401, 'bad_login'); }
    ls.del(key); ls.set('sd_u', JSON.stringify({ id: c.id, created: now }));
    for (const o of db.orders) if (o.ch === ls.get('sd_c') && o.account_id == null) o.account_id = c.id;
    return { loggedIn: true, name: c.name, mobile: c.phone };
  }
  if (action === 'logout') { ls.del('sd_u'); ls.del('sd_c'); return { loggedIn: false }; }
  const c = customerId(db);
  if (!c) throw new Fail(401, 'login_customer');
  if (!(await checkPw(String(b.current || '').slice(0, 128), c.pw))) throw new Fail(403, 'wrong_password');
  if (action === 'password') { if (typeof b.next !== 'string' || b.next.length < 8 || b.next.length > 128) throw new Fail(422, 'weak_password'); c.pw = await hashPw(b.next); return { ok: true }; }
  if (action === 'delete') {
    db.deletedAccounts.push(c.phone); for (const o of db.orders) if (o.account_id === c.id) o.account_id = null;
    db.customers = db.customers.filter((x) => x !== c); ls.del('sd_u'); ls.del('sd_c'); return { loggedIn: false };
  }
  throw new Fail(404, 'not_found');
}
async function adminLogin(db, b) {
  const now = Date.now();
  let fails = []; try { fails = JSON.parse(ls.get('sd_af') || '[]').filter((t) => now - t < LOCK_MS); } catch {}
  if (fails.length >= 5) throw new Fail(429, 'locked');
  const pw = toDigits(typeof b.password === 'string' ? b.password.slice(0, 128) : '');
  if (!db.meta.admin && DEFAULT_ADMIN) db.meta.admin = DEFAULT_ADMIN;
  if (!db.meta.admin) {
    // First use: the password typed now becomes the locker password. It is stored only as a PBKDF2 hash.
    if (pw.length < 6) throw new Fail(422, 'weak_password');
    db.meta.admin = await hashPw(pw);
  } else if (!(await checkPw(pw, db.meta.admin))) {
    fails.push(now); ls.set('sd_af', JSON.stringify(fails)); throw new Fail(401, 'wrong_password', { left: Math.max(0, 5 - fails.length) });
  }
  ls.del('sd_af');
  const csrf = rnd(24); ss.set('sd_a', JSON.stringify({ csrf, created: now, seen: now }));
  if (Date.now() - (db.meta.lastBackup || 0) > 23 * 3600e3) await makeBackup(db);
  return { csrf };
}
function saveSettings(db, b) {
  const out = settingsOf(db), bad = [], has = (k) => b[k] !== undefined;
  for (const k of ['deliveryPhone', 'doctorPhone', 'supportPhone']) if (has(k)) { out[k] = toDigits(clean(b[k], 20)).replace(/[\s-]/g, ''); if (out[k] && !/^\+?\d{8,13}$/.test(out[k])) bad.push(k); }
  if (has('email')) { out.email = clean(b.email, 100); if (out.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(out.email)) bad.push('email'); }
  for (const [k, max] of [['doctorName', 80], ['deliveryBoyName', 80], ['shopAddress', 300], ['upiName', 80], ['businessName', 120], ['ownerName', 80], ['drugLicence', 80], ['gstin', 20], ['grievanceName', 80], ['grievanceContact', 120]]) if (has(k)) out[k] = clean(b[k], max);
  if (has('whatsapp')) { out.whatsapp = mobile(b.whatsapp); if (out.whatsapp && !/^[6-9]\d{9}$/.test(out.whatsapp)) bad.push('whatsapp'); }
  if (has('zonesOnly')) out.zonesOnly = b.zonesOnly === true;
  if (has('lowStock')) { out.lowStock = intIn(b.lowStock, 0, 1000); if (out.lowStock === null) bad.push('lowStock'); }
  for (const k of ['returnPolicy_bn', 'returnPolicy_en']) if (has(k)) out[k] = paragraph(clean(b[k], 3000, true));
  for (const k of ['deliveryInfo_bn', 'deliveryInfo_en']) if (has(k)) out[k] = paragraph(clean(b[k], 800, true));
  for (const k of ['deliveryFee', 'freeAbove']) if (has(k)) { out[k] = intIn(b[k] || 0, 0, 100000); if (out[k] === null) bad.push(k); }
  for (const k of ['payCod', 'payUpiDelivery', 'payUpiOnline']) if (has(k)) out[k] = b[k] === true;
  if (has('upiId')) { out.upiId = clean(b.upiId, 80); if (out.upiId && !/^[\w.-]{2,}@[a-zA-Z][a-zA-Z0-9]+$/.test(out.upiId)) bad.push('upiId'); }
  if (out.payUpiOnline && !out.upiId) bad.push('upiId');
  if (!out.payCod && !out.payUpiDelivery && !out.payUpiOnline) bad.push('payCod');
  if (bad.length) throw new Fail(422, 'invalid_fields', { fields: bad });
  db.meta.settings = out; return out;
}
function placeOrder(db, b) {
  const idem = String(b.requestId || '');
  if (!/^[a-f0-9-]{20,64}$/i.test(idem)) throw new Fail(400, 'bad_request');
  if (b.consent !== true) throw new Fail(422, 'invalid_fields', { fields: ['consent'] });
  const c = validateCustomer(b), qty = intIn(b.qty, 1, 20);
  const prod = db.products.find((x) => x.id === intIn(b.productId, 1, 1e9) && x.active && !x.deleted);
  if (!prod || qty === null) throw new Fail(422, 'invalid_fields', { fields: [prod ? 'qty' : 'productId'] });
  const s = settingsOf(db), payment = String(b.payment || 'cod'), tag = deviceTag();
  if (!{ cod: s.payCod, upi_delivery: s.payUpiDelivery, upi_online: s.payUpiOnline && s.upiId }[payment]) throw new Fail(422, 'invalid_fields', { fields: ['payment'] });
  const prior = db.orders.find((o) => o.idem === idem);
  if (prior) { if (prior.ch !== tag) throw new Fail(409, 'duplicate'); return orderSummary(prior); }
  const fp = `${c.mobile}:${prod.id}:${qty}:${c.pin}`;
  const dup = db.orders.find((o) => o.fingerprint === fp && o.created > Date.now() - 10 * 60e3 && o.status !== 'cancelled');
  if (dup) throw new Fail(409, 'duplicate', dup.ch === tag ? { orderId: dup.id } : {});
  const q = quote(db, prod, qty, c.pin, b.coupon, c.mobile);
  if (q.couponError) throw new Fail(422, 'coupon_' + q.couponError, { fields: ['coupon'] });
  if (!q.deliverable) throw new Fail(422, 'not_deliverable', { fields: ['pin'] });
  const taken = takeStock(prod, qty), acct = customerId(db);
  if (q.coupon) db.coupons.find((x) => x.code === q.coupon).used++;
  const o = { id: newOrderId(), ch: tag, phone: c.mobile, fingerprint: fp, idem, pii: c, product_id: prod.id, product_bn: prod.data.name_bn || prod.data.name_en, product_en: prod.data.name_en || prod.data.name_bn, qty, unit_price: prod.price, delivery_fee: q.fee, total: q.total, status: 'new', note: '', created: Date.now(), payment, paid: 0, discount: q.discount, coupon: q.coupon, account_id: acct?.id ?? null, stock_taken: taken };
  db.orders.push(o); db.unseen[o.id] = 1;
  setTimeout(() => emit({ type: 'order', orderId: o.id, order: adminOrder(o) }), 50);
  return orderSummary(o);
}
function dashboard(db) {
  const startOfDay = Date.parse(today() + 'T00:00:00Z') - IST, startOfMonth = Date.parse(today().slice(0, 7) + '-01T00:00:00Z') - IST, since30 = Date.now() - 30 * 864e5, low = settingsOf(db).lowStock;
  const sum = (f) => db.orders.filter(f).reduce((a, o) => a + o.total, 0);
  const stock = db.products.filter((p) => !p.deleted), nm = (p) => ({ name_bn: p.data.name_bn, name_en: p.data.name_en, stock: p.stock });
  const first = new Map(); for (const o of db.orders) if (o.phone && !(first.get(o.phone) < o.created)) first.set(o.phone, o.created);
  const byStatus = {}; for (const o of db.orders) byStatus[o.status] = (byStatus[o.status] || 0) + 1;
  return {
    orders: db.orders.length, today: db.orders.filter((o) => o.created >= startOfDay).length, byStatus: Object.entries(byStatus).map(([status, n]) => ({ status, n })),
    sales: sum((o) => o.status === 'delivered'), monthSales: sum((o) => o.status === 'delivered' && o.created >= startOfMonth), openValue: sum((o) => !['delivered', 'cancelled'].includes(o.status)),
    newCustomers: [...first.values()].filter((t) => t >= since30).length, accounts: db.customers.length,
    units: stock.reduce((a, p) => a + (p.stock || 0), 0), untracked: stock.filter((p) => p.stock === null).length,
    out: stock.filter((p) => p.stock === 0).map(nm), low: stock.filter((p) => p.stock > 0 && p.stock <= low).map(nm),
    week: [6, 5, 4, 3, 2, 1, 0].map((i) => ({ day: startOfDay - i * 864e5, n: db.orders.filter((o) => o.created >= startOfDay - i * 864e5 && o.created < startOfDay - (i - 1) * 864e5).length })),
  };
}

return { LOCAL, kv, today };
})();
;
/* ===== Offline-file extras: browser alerts, data export/import ===== */
function localNotice(orderId, o) {
  if (!window.Notification || Notification.permission !== 'granted' || !bell.config.push) return;
  try { new Notification('🔔 ' + t('arrived'), { body: o && o.customer ? `${orderId}\n${o.product_bn} × ${o.qty} · ₹${o.total}\n${o.customer.name} · ${o.customer.mobile}` : orderId, tag: orderId }); } catch {}
}
Object.assign(ACTIONS, {
  enablepush: guard(async () => {
    if (!window.Notification) return toast(t('pushUnsupported'));
    if ((await Notification.requestPermission()) !== 'granted') return toast(t('pushDenied'));
    toast(t('pushOn'));
  }),
  exportdata: guard(async () => {
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([await LOCAL.exportJson()], { type: 'application/json' }));
    a.download = `salimiya-data-${today()}.json`; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 4000);
  }),
});
document.addEventListener('change', async (e) => {
  if (e.target.id !== 'importfile' || !e.target.files[0]) return;
  try {
    if (!confirm(t('importConfirm'))) return;
    await LOCAL.importJson(await e.target.files[0].text()); await load(); toast(t('importDone')); await drawBackups();
  } catch (err) { toast(err.code === 'bad_file' ? t('importBad') : errorText(Object.assign(new Error(err.code || 'generic')))); }
  e.target.value = '';
});
const _drawBackups = drawBackups;
drawBackups = async function () {
  await _drawBackups();
  const box = $('#backups'); if (!box) return;
  box.insertAdjacentHTML('afterbegin', `<div class="panel"><p class="note">💾 ${t('offlineNote')}${kv.volatile ? ' ⚠️ ' + t('volatile') : ''}</p>
    <button class="btn gold wide" data-act="exportdata">⬇️ ${t('exportData')}</button>
    <label class="btn ghost wide" style="cursor:pointer">⬆️ ${t('importData')}<input type="file" id="importfile" accept="application/json,.json" class="vh"></label></div>`);
};
Object.assign(T, {
  firstRun: ['প্রথমবার: এখন যে পাসওয়ার্ড লিখবেন সেটিই লকারের পাসওয়ার্ড হবে (কমপক্ষে ৬ অক্ষর)। মনে রাখুন; ভুলে গেলে ডেটা ফাইল থেকে ফেরানো ছাড়া উপায় নেই।', 'First time: the password you type now becomes the locker password (6+ characters). Remember it; if forgotten, only a data-file restore helps.'],
  offlineNote: ['এই ফাইলে সব তথ্য শুধু এই ব্রাউজারে থাকে (ব্রাউজারের ডেটা মুছলে হারাবে)। নিয়মিত ফাইলে ডাউনলোড করে রাখুন।', 'In this file all data stays only in this browser (clearing browser data erases it). Download a copy regularly.'],
  exportData: ['সব তথ্য ফাইলে ডাউনলোড', 'Download all data as a file'], importData: ['ফাইল থেকে তথ্য ফেরান', 'Restore data from a file'], importConfirm: ['বর্তমান সব তথ্য ফাইলের তথ্য দিয়ে বদলে যাবে (আগে একটি ব্যাকআপ রাখা হবে)। চালিয়ে যাবেন?', 'This replaces all current data with the file (a backup is kept first). Continue?'], importDone: ['তথ্য ফেরানো হয়েছে।', 'Data restored.'], importBad: ['এটি সঠিক ডেটা ফাইল নয়।', 'This is not a valid data file.'], volatile: ['ব্রাউজার স্থায়ী সংরক্ষণ দিচ্ছে না; পেজ বন্ধ করলে তথ্য হারাবে।', 'The browser is not allowing permanent storage; data is lost when the page closes.'],
  e_bad_file: ['এটি সঠিক ডেটা ফাইল নয়।', 'This is not a valid data file.'],
});

Object.assign(ACTIONS, {
  publishsite: guard(async () => {
    const cat = await api('/api/admin/publish', 'POST');
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([JSON.stringify(cat)], { type: 'application/json' }));
    a.download = 'products.json'; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 4000);
    toast(t('publishDone'));
  }),
});
const _drawTab = drawTab;
drawTab = async function (bg) {
  await _drawTab(bg);
  if (tab === 'products' && !editing && $('#admin') && !$('#pubbox')) $('#admin').insertAdjacentHTML('afterbegin', `<div class="panel" id="pubbox"><p class="note">🌐 ${t('publishHelp')}</p><button class="btn gold wide" data-act="publishsite">🌐 ${t('publishBtn')}</button></div>`);
};
Object.assign(T, {
  publishBtn: ['ওয়েবসাইটে প্রকাশ করুন (products.json)', 'Publish to website (products.json)'],
  publishHelp: ['পণ্য ও ছবি বদলানোর পর এই বাটন চাপুন। যে products.json ফাইল নামবে সেটা GitHub-এ index.html-এর পাশে আপলোড (Replace) করলে সব দর্শক নতুন পণ্য ও ছবি দেখবে।', 'After changing products or photos, press this. Upload the downloaded products.json next to index.html on GitHub (replace the old one) and every visitor will see the new products and photos.'],
  publishDone: ['products.json নামানো হয়েছে। এটি GitHub-এ আপলোড করুন।', 'products.json downloaded. Upload it to GitHub.'],
});
