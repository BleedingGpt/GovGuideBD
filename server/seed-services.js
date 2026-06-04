import dotenv from 'dotenv';

dotenv.config();

const services = [
  {
    title_en: 'New NID Registration',
    legal_framework_en: [
      'National Identity Registration Act, 2010 (Act No. 23 of 2010)',
      'Electoral Roll Act, 2009 — defines voter eligibility and enrollment process',
      'Bangladesh Election Commission Rules, 2010'
    ],
    legal_framework_bn: [
      'জাতীয় পরিচয় নিবন্ধন আইন, ২০১০ (২০১০ সনের ২৩ নং আইন)',
      'ভোটার তালিকা আইন, ২০০৯ — ভোটার যোগ্যতা ও তালিকাভুক্তির প্রক্রিয়া নির্ধারণ করে',
      'বাংলাদেশ নির্বাচন কমিশনের নিয়মাবলী, ২০১০'
    ],
    title_bn: 'নতুন এনআইডি নিবন্ধন',
    category: 'nid',
    description_en: 'Register as a voter and obtain your National ID card (Smart Card). First-time registration is FREE for Bangladeshi citizens aged 18 and above (16+ from 2026).',
    description_bn: 'ভোটার হিসেবে নিবন্ধন করুন এবং আপনার জাতীয় পরিচয়পত্র (স্মার্ট কার্ড) গ্রহণ করুন। ১৮ বছর বা তার বেশি বয়সী বাংলাদেশি নাগরিকদের জন্য প্রথমবার নিবন্ধন সম্পূর্ণ বিনামূল্যে (২০২৬ থেকে ১৬+ বছর)।',
    documents: ['Birth certificate (online copy)', 'Father & Mother NID copies', 'SSC certificate or equivalent (as age proof)', 'Passport-size photo (white background, 300x300px)', 'Utility bill (last 3 months)'],
    documents_bn: ['জন্মনিবন্ধন সনদ (অনলাইন কপি)', 'পিতা ও মাতার এনআইডি কপি', 'এসএসসি বা সমমানের সার্টিফিকেট (বয়স প্রমাণ)', 'পাসপোর্ট সাইজ ফটো (সাদা ব্যাকগ্রাউন্ড, ৩০০x৩০০ পিক্সেল)', 'ইউটিলিটি বিল (গত ৩ মাসের)'],
    fees: 0,
    processing_time: '60-90 days (new enrollment cycle)',
    office_info: { locations: ['Upazila/Thana Election Office', 'Union Parishad (rural)', 'City Corporation Election Office (urban)'], contacts: ['105 (EC Call Center)'] },
    office_info_bn: { locations: ['উপজেলা/থানা নির্বাচন অফিস', 'ইউনিয়ন পরিষদ (গ্রাম)', 'সিটি কর্পোরেশন নির্বাচন অফিস (শহর)'], contacts: ['১০৫ (নির্বাচন কমিশন কল সেন্টার)'] },
    intent_keywords: ['nid', 'national id', 'smart card', 'voter registration', 'ভোটার নিবন্ধন', 'জাতীয় পরিচয়পত্র'],
    related_services: ['NID Correction', 'NID Re-issue'],
    related_services_bn: ['এনআইডি সংশোধন', 'এনআইডি পুনরায় ইস্যু'],
    is_premium: false,
    views: 2345,
    procedure_en: [
      'Visit your local Upazila/Thana Election Commission office or Union Parishad with your documents. First-time NID is done through voter registration drives.',
      'Fill out Form 2 (পারিবারিক তথ্য ফরম) with your details: full name (as per birth certificate/SSC), date of birth, father\'s name, mother\'s name, permanent address, and occupation.',
      'Submit the filled form along with photocopies of all required documents (birth cert, parents NID, SSC cert). The officer will verify and issue a token.',
      'First-time voter registration is FREE of cost. No fee is charged for new NID enrollment under the Electoral Roll Act, 2009.',
      'Biometric enrollment (10 fingerprints + photograph) is done on the spot or on a scheduled date. This takes 5-10 minutes.',
      'After enrollment, your data goes through verification and proof-reading. A draft voters list is published for public scrutiny.',
      'Once approved, your smart NID card is printed and sent to your Upazila/Thana Election Office for collection within 60-90 days. Track at https://services.nidw.gov.bd.'
    ],
    procedure_bn: [
      'প্রথমে আপনার ডকুমেন্ট নিয়ে নিকটস্থ উপজেলা/থানা নির্বাচন কমিশন অফিস বা ইউনিয়ন পরিষদে যান। প্রথমবার এনআইডি ভোটার নিবন্ধন ড্রাইভের মাধ্যমে করা হয়।',
      'ফর্ম ২ (পারিবারিক তথ্য ফরম) পূরণ করুন: পুরো নাম (জন্মনিবন্ধন/এসএসসি অনুযায়ী), জন্ম তারিখ, পিতার নাম, মাতার নাম, স্থায়ী ঠিকানা ও পেশা।',
      'পূরণকৃত ফর্ম এবং প্রয়োজনীয় ডকুমেন্টের ফটোকপি জমা দিন (জন্মনিবন্ধন, বাবা-মায়ের এনআইডি, এসএসসি সার্টিফিকেট)। অফিসার টোকেন দেবেন।',
      'প্রথমবার ভোটার নিবন্ধন সম্পূর্ণ বিনামূল্যে। ভোটার তালিকা আইন, ২০০৯ অনুযায়ী নতুন এনআইডির জন্য কোনো ফি নেই।',
      'বায়োমেট্রিক নিবন্ধন (১০ আঙুলের ছাপ + ছবি) সেখানেই বা নির্ধারিত তারিখে নেওয়া হয়। সময় লাগে ৫-১০ মিনিট।',
      'নিবন্ধনের পর আপনার তথ্য যাচাই ও প্রুফ-রিডিং প্রক্রিয়ার মধ্য দিয়ে যায়। খসড়া ভোটার তালিকা জনসাধারণের জন্য প্রকাশিত হয়।',
      'অনুমোদনের পর আপনার স্মার্ট এনআইডি কার্ড ৬০-৯০ দিনের মধ্যে উপজেলা/থানা নির্বাচন অফিসে পাঠানো হয়। স্ট্যাটাস দেখুন: https://services.nidw.gov.bd'
    ],
    common_mistakes_en: [
      'Name mismatch between birth certificate and school certificate — both must match exactly',
      'Using expired utility bills as proof of address (bills must be from last 3 months)',
      'Wrong photo size — must be 300x300 pixels, white background, no glasses',
      'Missing parent NID copies — both father and mother NID required'
    ],
    common_mistakes_bn: [
      'জন্মনিবন্ধন এবং স্কুল সার্টিফিকেটের নামের অমিল — দুটি অবশ্যই হুবহু মিলতে হবে',
      'মেয়াদোত্তীর্ণ ইউটিলিটি বিল ব্যবহার করা (বিল অবশ্যই গত ৩ মাসের হতে হবে)',
      'ভুল ফটো সাইজ — ৩০০x৩০০ পিক্সেল, সাদা ব্যাকগ্রাউন্ড, চশমা ছাড়া হতে হবে',
      'বাবা-মায়ের এনআইডি কপি না থাকা — বাবা ও মা উভয়ের এনআইডি প্রয়োজন'
    ],
    official_links: ['https://services.nidw.gov.bd', 'https://ecs.gov.bd']
  },
  {
    title_en: 'NID Correction',
    title_bn: 'এনআইডি সংশোধন',
    category: 'nid',
    description_en: 'Correct errors in your National ID card information. Fees apply per correction type as per Election Commission 2026 schedule.',
    description_bn: 'আপনার জাতীয় পরিচয়পত্রের তথ্য সংশোধন করুন। নির্বাচন কমিশনের ২০২৬ ফি তালিকা অনুযায়ী ফি প্রযোজ্য।',
    documents: ['Existing NID card', 'Supporting documents (birth cert for DOB, marriage cert for name change)', 'Passport-size photo (white background)', 'Online application via services.nidw.gov.bd'],
    documents_bn: ['বর্তমান এনআইডি কার্ড', 'সহায়ক ডকুমেন্ট (জন্মনিবন্ধন, বিয়ের সার্টিফিকেট)', 'পাসপোর্ট সাইজ ফটো (সাদা ব্যাকগ্রাউন্ড)', 'services.nidw.gov.bd-এ অনলাইন আবেদন'],
    fees: 230,
    processing_time: '15-30 working days',
    office_info: { locations: ['Online via services.nidw.gov.bd', 'Upazila/Thana Election Office', 'All Deputy Commissioner (DC) Offices'], contacts: ['105'] },
    office_info_bn: { locations: ['services.nidw.gov.bd (অনলাইন)', 'উপজেলা/থানা নির্বাচন অফিস', 'সকল জেলা প্রশাসক (ডিসি) অফিস'], contacts: ['১০৫'] },
    intent_keywords: ['nid correction', 'name correction', 'address correction', 'এনআইডি সংশোধন'],
    related_services: ['New NID Registration', 'NID Re-issue'],
    related_services_bn: ['নতুন এনআইডি নিবন্ধন', 'এনআইডি পুনরায় ইস্যু'],
    legal_framework_en: [
      'National Identity Registration Act, 2010 — sections 7-12 cover ID correction and replacement',
      'Bangladesh Election Commission Correction Policy, 2023',
      'Voter List (Preparation) Rules, 2010'
    ],
    legal_framework_bn: [
      'জাতীয় পরিচয় নিবন্ধন আইন, ২০১০ — ধারা ৭-১২ আইডি সংশোধন ও প্রতিস্থাপন সংক্রান্ত',
      'বাংলাদেশ নির্বাচন কমিশন সংশোধন নীতি, ২০২৩',
      'ভোটার তালিকা (প্রস্তুতকরণ) বিধিমালা, ২০১০'
    ],
    is_premium: false,
    views: 1234,
    procedure_en: [
      'Download the NID Correction Application Form from https://ecs.gov.bd or collect it from your local Election Commission office.',
      'Fill in your existing NID number and specify which field needs correction (name/DOB/address). Attach supporting documents as proof.',
      'Visit your local Election Commission office with the filled form, original NID card, and supporting documents.',
      'Submit the form at the designated counter. The officer will verify your documents and issue a token/slip.',
      'Pay the correction fee online via bKash/Nagad or at the bank: ৳230 for printed info (name/DOB/photo) or ৳115 for non-printed info (occupation/education). Keep the payment receipt.',
      'Biometric verification may be required if changing photo or fingerprint data.',
      'The corrected NID card will be delivered within 15-20 days. Track at https://services.nidw.gov.bd using your NID number.'
    ],
    procedure_bn: [
      'https://ecs.gov.bd থেকে এনআইডি সংশোধন আবেদন ফর্ম ডাউনলোড করুন বা স্থানীয় নির্বাচন কমিশন অফিস থেকে সংগ্রহ করুন।',
      'আপনার বর্তমান এনআইডি নম্বর দিন এবং কোন ক্ষেত্রটি সংশোধন করতে হবে (নাম/জন্ম তারিখ/ঠিকানা) উল্লেখ করুন। প্রমাণ হিসাবে সহায়ক ডকুমেন্ট সংযুক্ত করুন।',
      'পূরণকৃত ফর্ম, মূল এনআইডি কার্ড এবং সহায়ক ডকুমেন্ট নিয়ে স্থানীয় নির্বাচন কমিশন অফিসে যান।',
      'নির্ধারিত কাউন্টারে ফর্ম জমা দিন। অফিসার আপনার ডকুমেন্ট যাচাই করবেন এবং একটি টোকেন/স্লিপ দেবেন।',
      'ব্যাংক কাউন্টারে ১১৫ টাকা সংশোধন ফি জমা দিন। পেমেন্ট রসিদ সংরক্ষণ করুন।',
      'ছবি বা আঙ্গুলের ছাপ পরিবর্তন করলে বায়োমেট্রিক ভেরিফিকেশন প্রয়োজন হতে পারে।',
      'সংশোধিত এনআইডি কার্ড ১৫-২০ দিনের মধ্যে পৌঁছে যাবে। আপনার এনআইডি নম্বর দিয়ে https://services.nidw.gov.bd-এ ট্র্যাক করুন।'
    ],
    common_mistakes_en: [
      'Not attaching supporting documents for the specific correction (e.g., marriage cert for name change)',
      'Filling wrong NID number on the form — double check before submitting',
      'Not keeping a photocopy of the submitted form for your records',
      'Assuming correction is free — printed info correction costs ৳230, non-printed costs ৳115'
    ],
    common_mistakes_bn: [
      'নির্দিষ্ট সংশোধনের জন্য সহায়ক ডকুমেন্ট না সংযুক্ত করা (যেমন: নাম পরিবর্তনের জন্য বিয়ারের সার্টিফিকেট)',
      'ফর্মে ভুল এনআইডি নম্বর দেওয়া — জমা দেওয়ার আগে দুবার চেক করুন',
      'জমা দেওয়া ফর্মের ফটোকপি নিজের কাছে না রাখা',
      'সংশোধন বিনামূল্যে ভাবা — মুদ্রিত তথ্য সংশোধনে ২৩০ টাকা, অন্যান্য তথ্যে ১১৫ টাকা ফি'
    ],
    official_links: ['https://ecs.gov.bd', 'https://services.nidw.gov.bd']
  },
  {
    title_en: 'Passport Application',
    title_bn: 'পাসপোর্ট আবেদন',
    category: 'passport',
    description_en: 'Apply for a new Bangladeshi e-passport. Fees vary by pages (48/64), validity (5/10 years), and delivery speed (Regular/Express/Super Express).',
    description_bn: 'নতুন বাংলাদেশি ই-পাসপোর্টের জন্য আবেদন করুন। ফি পৃষ্ঠা (৪৮/৬৪), মেয়াদ (৫/১০ বছর) এবং ডেলিভারির গতির (সাধারণ/এক্সপ্রেস/সুপার এক্সপ্রেস) উপর নির্ভর করে।',
    documents: ['NID card (for 18+) or Birth Certificate (for under 18)', 'Birth certificate (online copy)', 'Passport-size photo (white background, 300x300px)', 'Online payment receipt', 'Previous passport (for re-issue)'],
    documents_bn: ['এনআইডি কার্ড (১৮+) বা জন্মনিবন্ধন (১৮-এর নিচে)', 'জন্মনিবন্ধন সনদ (অনলাইন কপি)', 'পাসপোর্ট সাইজ ফটো (সাদা ব্যাকগ্রাউন্ড, ৩০০x৩০০ পিক্সেল)', 'অনলাইন পেমেন্ট রসিদ', 'পুরাতন পাসপোর্ট (রি-ইস্যুর জন্য)'],
    fees: 4025,
    processing_time: '21 working days (regular) / 10 days (express) / 2 days (super express)',
    office_info: { locations: ['Regional Passport Office (all divisions)', 'Deputy Commissioner Office (all districts)', 'Bangladesh Missions (abroad)'], contacts: ['16425'] },
    office_info_bn: { locations: ['আঞ্চলিক পাসপোর্ট অফিস (সব বিভাগ)', 'জেলা প্রশাসক কার্যালয় (সব জেলা)', 'বাংলাদেশ মিশন (বিদেশ)'], contacts: ['১৬৪২৫'] },
    intent_keywords: ['passport', 'e-passport', 'travel', 'পাসপোর্ট'],
    related_services: ['Passport Renewal', 'NID Registration'],
    related_services_bn: ['পাসপোর্ট নবায়ন', 'এনআইডি নিবন্ধন'],
    legal_framework_en: [
      'Passport Act, 2022 (Act No. 24 of 2022) — governs all e-passport issuance',
      'Passport Rules, 2023 (amended) — fee structure and application procedures',
      'Immigration (Passport) Ordinance, 1977 (for older paper passports)'
    ],
    legal_framework_bn: [
      'পাসপোর্ট আইন, ২০২২ (২০২২ সনের ২৪ নং আইন) — সমস্ত ই-পাসপোর্ট ইস্যু নিয়ন্ত্রণ করে',
      'পাসপোর্ট বিধিমালা, ২০২৩ (সংশোধিত) — ফি কাঠামো এবং আবেদন পদ্ধতি',
      'অভিবাসন (পাসপোর্ট) অধ্যাদেশ, ১৯৭৭ (পুরনো কাগজের পাসপোর্টের জন্য)'
    ],
    is_premium: false,
    views: 1890,
    procedure_en: [
      'Visit https://www.epassport.gov.bd and click "Apply for e-Passport". Create an account if you don\'t have one.',
      'Fill the online application form with your personal details exactly as they appear on your NID card.',
      'Upload a passport-size photo (white background, 300x300 pixels minimum) and signature.',
      'Select your passport type: 48-page or 64-page, with 5-year or 10-year validity. A regular 48-page, 5-year e-passport costs ৳4,025 (incl. VAT).',
      'Pay the fee online via bKash, Nagad, or credit/debit card. Regular (21 days) ৳4,025, Express (10 days) ৳6,325, Super Express (2 days) ৳8,625. Save the payment confirmation.',
      'Book an appointment at your nearest passport office for biometric enrollment (fingerprints + photo).',
      'Visit the office on your appointment date with all original documents. Biometric takes about 5-10 minutes.',
      'Your passport will be delivered via courier within 15-30 days. Track at https://www.epassport.gov.bd.'
    ],
    procedure_bn: [
      'https://www.epassport.gov.bd-এ যান এবং "ই-পাসপোর্টের জন্য আবেদন করুন" এ ক্লিক করুন। অ্যাকাউন্ট না থাকলে তৈরি করুন।',
      'আপনার এনআইডি কার্ডের তথ্যের সাথে হুবহু মিল রেখে অনলাইন আবেদন ফর্ম পূরণ করুন।',
      'একটি পাসপোর্ট সাইজের ছবি (সাদা ব্যাকগ্রাউন্ড, ন্যূনতম ৩০০x৩০০ পিক্সেল) এবং স্বাক্ষর আপলোড করুন।',
      'আপনার পাসপোর্টের ধরন নির্বাচন করুন: ৪৮ পৃষ্ঠা (সাধারণ), ৬৪ পৃষ্ঠা (ব্যবসা), বা এমআরপি। সাধারণ ৪৮ পৃষ্ঠার ফি ১০০০ টাকা।',
      'বিকাশ, নগদ বা ক্রেডিট/ডেবিট কার্ডের মাধ্যমে অনলাইনে ফি পরিশোধ করুন। পেমেন্ট কনফার্মেশন সংরক্ষণ করুন।',
      'বায়োমেট্রিক নিবন্ধনের (আঙ্গুলের ছাপ + ছবি) জন্য নিকটস্থ পাসপোর্ট অফিসে অ্যাপয়েন্টমেন্ট বুক করুন।',
      'নির্ধারিত তারিখে সব মূল ডকুমেন্ট নিয়ে অফিসে যান। বায়োমেট্রিক প্রক্রিয়ায় ৫-১০ মিনিট সময় লাগে।',
      'আপনার পাসপোর্ট ১৫-৩০ দিনের মধ্যে কুরিয়ারে পৌঁছে যাবে। https://www.epassport.gov.bd-এ ট্র্যাক করুন।'
    ],
    common_mistakes_en: [
      'Name mismatch between NID and birth certificate — this will cause immediate rejection',
      'Uploading a photo with blue/red background instead of white',
      'Not saving the payment confirmation — you need it for appointment booking',
      'Missing the appointment date — rescheduling takes another 2-3 weeks'
    ],
    common_mistakes_bn: [
      'এনআইডি এবং জন্মনিবন্ধনের নামের অমিল — এটি তাৎক্ষণিকভাবে বাতিল হবে',
      'সাদার পরিবর্তে নীল/লাল ব্যাকগ্রাউন্ডের ছবি আপলোড করা',
      'পেমেন্ট কনফার্মেশন না সংরক্ষণ করা — অ্যাপয়েন্টমেন্ট বুকিংয়ের জন্য এটি প্রয়োজন',
      'অ্যাপয়েন্টমেন্টের তারিখ মিস করা — পুনরায় সময় নিতে আরও ২-৩ সপ্তাহ লাগে'
    ],
    official_links: ['https://www.epassport.gov.bd', 'https://www.passport.gov.bd']
  },
  {
    title_en: 'Passport Renewal',
    title_bn: 'পাসপোর্ট নবায়ন',
    category: 'passport',
    description_en: 'Renew your existing Bangladeshi e-passport. Same fee structure as new application. Can be renewed up to 1 year before expiry.',
    description_bn: 'আপনার বর্তমান বাংলাদেশি ই-পাসপোর্ট নবায়ন করুন। নতুন আবেদনের মতোই ফি। মেয়াদ শেষের ১ বছর আগে পর্যন্ত নবায়ন করা যায়।',
    documents: ['Existing passport (must not be damaged)', 'NID card', 'Passport-size photo (white background, within last 6 months)', 'Online renewal via epassport.gov.bd'],
    documents_bn: ['বর্তমান পাসপোর্ট (ক্ষতিগ্রস্ত নয়)', 'এনআইডি কার্ড', 'পাসপোর্ট সাইজ ফটো (সাদা ব্যাকগ্রাউন্ড, গত ৬ মাসের)', 'epassport.gov.bd-এ অনলাইন নবায়ন'],
    fees: 4025,
    processing_time: '21 working days (regular) / 10 days (express) / 2 days (super express)',
    office_info: { locations: ['Online via epassport.gov.bd', 'Regional Passport Office (all divisions)', 'Bangladesh Missions (abroad)'], contacts: ['16425'] },
    office_info_bn: { locations: ['epassport.gov.bd (অনলাইন)', 'আঞ্চলিক পাসপোর্ট অফিস (সব বিভাগ)', 'বাংলাদেশ মিশন (বিদেশ)'], contacts: ['১৬৪২৫'] },
    intent_keywords: ['passport renewal', 'পাসপোর্ট নবায়ন'],
    related_services: ['Passport Application', 'NID Correction'],
    related_services_bn: ['পাসপোর্ট আবেদন', 'এনআইডি সংশোধন'],
    legal_framework_en: [
      'Passport Act, 2022 (Act No. 24 of 2022) — renewal governed by same act',
      'Passport Rules, 2023 — sections on renewal procedures and fees',
      'Immigration (Passport) Ordinance, 1977 — section 13 covers passport extension/renewal'
    ],
    legal_framework_bn: [
      'পাসপোর্ট আইন, ২০২২ (২০২২ সনের ২৪ নং আইন) — নবায়ন একই আইনের অধীনে',
      'পাসপোর্ট বিধিমালা, ২০২৩ — নবায়ন পদ্ধতি এবং ফি সংক্রান্ত ধারা',
      'অভিবাসন (পাসপোর্ট) অধ্যাদেশ, ১৯৭৭ — ধারা ১৩ পাসপোর্ট নবায়ন/এক্সটেনশন সংক্রান্ত'
    ],
    is_premium: false,
    views: 1567,
    procedure_en: [
      'Visit https://www.epassport.gov.bd and log into your account. Select "Passport Renewal" from the dashboard.',
      'Enter your old passport number and NID number. The system will auto-fill your details.',
      'Check if your personal information has changed. If address has changed, upload proof of new address.',
      'Upload a recent passport-size photo (white background, taken within last 6 months).',
      'Pay the renewal fee of ৳800 online via bKash/Nagad/card.',
      'If your appearance has changed significantly, biometric re-enrollment may be required. Book an appointment if prompted.',
      'If no biometric changes are needed, your passport will be processed directly and delivered within 15-30 days.',
      'Track delivery status at https://www.epassport.gov.bd with your application ID.'
    ],
    procedure_bn: [
      'https://www.epassport.gov.bd-এ যান এবং আপনার অ্যাকাউন্টে লগইন করুন। ড্যাশবোর্ড থেকে "পাসপোর্ট নবায়ন" নির্বাচন করুন।',
      'আপনার পুরাতন পাসপোর্ট নম্বর এবং এনআইডি নম্বর দিন। সিস্টেম স্বয়ংক্রিয়ভাবে আপনার তথ্য পূরণ করবে।',
      'আপনার ব্যক্তিগত তথ্য পরিবর্তিত হয়েছে কিনা পরীক্ষা করুন। ঠিকানা পরিবর্তিত হলে নতুন ঠিকানার প্রমাণ আপলোড করুন।',
      'একটি সাম্প্রতিক পাসপোর্ট সাইজের ছবি আপলোড করুন (সাদা ব্যাকগ্রাউন্ড, গত ৬ মাসের মধ্যে তোলা)।',
      'বিকাশ/নগদ/কার্ডের মাধ্যমে অনলাইনে ৮০০ টাকা নবায়ন ফি পরিশোধ করুন।',
      'আপনার চেহারা উল্লেখযোগ্যভাবে পরিবর্তিত হলে পুনরায় বায়োমেট্রিক প্রয়োজন হতে পারে। নির্দেশ দিলে অ্যাপয়েন্টমেন্ট বুক করুন।',
      'বায়োমেট্রিক পরিবর্তনের প্রয়োজন না হলে আপনার পাসপোর্ট সরাসরি প্রক্রিয়া হবে এবং ১৫-৩০ দিনের মধ্যে ডেলিভারি হবে।',
      'আপনার আবেদন আইডি দিয়ে https://www.epassport.gov.bd-এ ডেলিভারি স্ট্যাটাস ট্র্যাক করুন।'
    ],
    common_mistakes_en: [
      'Renewing less than 6 months before expiry — you can renew from 1 year before expiry, no need to wait',
      'Using old photo from previous passport — photo must be recent (within 6 months)',
      'Not updating address before renewal — renewed passport will have old address',
      'Forgetting to print the acknowledgment page — required for delivery tracking'
    ],
    common_mistakes_bn: [
      'মেয়াদ শেষ হওয়ার ৬ মাসের কম আগে নবায়ন — আপনি মেয়াদ শেষের ১ বছর আগেই নবায়ন করতে পারেন',
      'আগের পাসপোর্টের পুরাতন ছবি ব্যবহার করা — ছবি সাম্প্রতিক হতে হবে (গত ৬ মাসের মধ্যে তোলা)',
      'নবায়নের আগে ঠিকানা আপডেট না করা — নবায়নকৃত পাসপোর্টে পুরাতন ঠিকানা থাকবে',
      'স্বীকৃতি পৃষ্ঠা প্রিন্ট করতে ভুলে যাওয়া — ডেলিভারি ট্র্যাকিংয়ের জন্য এটি প্রয়োজন'
    ],
    official_links: ['https://www.epassport.gov.bd', 'https://www.passport.gov.bd']
  },
  {
    title_en: 'Birth Certificate',
    title_bn: 'জন্মনিবন্ধন',
    category: 'nid',
    description_en: 'Register a birth or obtain a certificate via bdris.gov.bd. FREE within 45 days of birth. Mandatory for NID, passport, school admission.',
    description_bn: 'bdris.gov.bd-এর মাধ্যমে জন্ম নিবন্ধন বা সনদ গ্রহণ করুন। জন্মের ৪৫ দিনের মধ্যে সম্পূর্ণ বিনামূল্যে। এনআইডি, পাসপোর্ট ও স্কুল ভর্তির জন্য বাধ্যতামূলক।',
    documents: ['Hospital birth notification slip', 'Parents NID cards (both)', 'Parents marriage certificate', 'Immunization (EPI) card'],
    documents_bn: ['হাসপাতালের জন্ম নোটিফিকেশন স্লিপ', 'পিতা ও মাতার এনআইডি কার্ড (উভয়)', 'পিতা-মাতার বিয়ের সার্টিফিকেট', 'টিকা (ইপিআই) কার্ড'],
    fees: 0,
    processing_time: '15-30 working days (online)',
    office_info: { locations: ['Online via bdris.gov.bd', 'Union Parishad (rural)', 'City Corporation (urban)', 'Bangladesh Mission (abroad)'], contacts: ['16256'] },
    office_info_bn: { locations: ['bdris.gov.bd (অনলাইন)', 'ইউনিয়ন পরিষদ (গ্রাম)', 'সিটি কর্পোরেশন (শহর)', 'বাংলাদেশ মিশন (বিদেশ)'], contacts: ['১৬২৫৬'] },
    intent_keywords: ['birth certificate', 'জন্মনিবন্ধন', 'birth registration'],
    related_services: ['New NID Registration', 'Marriage Certificate'],
    related_services_bn: ['নতুন এনআইডি নিবন্ধন', 'বিবাহনিবন্ধন'],
    legal_framework_en: [
      'Birth and Death Registration Act, 2004 (Act No. 29 of 2004) — primary law',
      'Birth and Death Registration Rules, 2008 — procedures and forms',
      'Registration (Birth and Death) Ordinance, 1960 (older provisions for late registration)'
    ],
    legal_framework_bn: [
      'জন্ম ও মৃত্যু নিবন্ধন আইন, ২০০৪ (২০০৪ সনের ২৯ নং আইন) — প্রধান আইন',
      'জন্ম ও মৃত্যু নিবন্ধন বিধিমালা, ২০০৮ — পদ্ধতি ও ফরম',
      'নিবন্ধন (জন্ম ও মৃত্যু) অধ্যাদেশ, ১৯৬০ (দেরিতে নিবন্ধনের পুরনো বিধান)'
    ],
    is_premium: false,
    views: 1567,
    procedure_en: [
      'For newborns: Register within 45 days of birth. Go to the hospital where the baby was delivered and collect the birth notification slip.',
      'Visit your local Union Parishad (rural) or City Corporation (urban) birth registration office with the hospital slip.',
      'Fill out Form 1 (জন্ম নিবন্ধন ফরম) with: child\'s name, date of birth, place of birth, parents\' details, permanent address.',
      'Submit the form along with parents\' NID copies and marriage certificate. The registrar will verify the documents.',
      'The registration is FREE of cost if done within 45 days of birth. After 45 days, a late fee of ৳50-100 applies.',
      'Collect the birth certificate from the same office after 5-7 working days. The certificate has a unique 17-digit registration number.',
      'For lost certificates: Visit the same office with parents\' NID and request a duplicate (fee: ৳50).'
    ],
    procedure_bn: [
      'নবজাতকের জন্য: জন্মের ৪৫ দিনের মধ্যে নিবন্ধন করুন। যে হাসপাতালে শিশুর জন্ম হয়েছে সেখানে গিয়ে জন্ম নোটিফিকেশন স্লিপ সংগ্রহ করুন।',
      'হাসপাতালের স্লিপ নিয়ে স্থানীয় ইউনিয়ন পরিষদ (গ্রাম) বা সিটি কর্পোরেশন (শহর) জন্ম নিবন্ধন অফিসে যান।',
      'ফর্ম ১ (জন্ম নিবন্ধন ফরম) পূরণ করুন: সন্তানের নাম, জন্ম তারিখ, জন্মস্থান, বাবা-মায়ের তথ্য, স্থায়ী ঠিকানা।',
      'বাবা-মায়ের এনআইডির কপি এবং বিয়ের সার্টিফিকেট সহ ফর্ম জমা দিন। রেজিস্ট্রার ডকুমেন্ট যাচাই করবেন।',
      'জন্মের ৪৫ দিনের মধ্যে নিবন্ধন সম্পূর্ণ বিনামূল্যে। ৪৫ দিনের পর ৫০-১০০ টাকা বিলম্ব ফি প্রযোজ্য।',
      '৫-৭ কার্যদিবস পর একই অফিস থেকে জন্মনিবন্ধন সনদ সংগ্রহ করুন। সনদে একটি অনন্য ১৭-ডিজিটের নিবন্ধন নম্বর থাকে।',
      'সনদ হারিয়ে গেলে: বাবা-মায়ের এনআইডি নিয়ে একই অফিসে গিয়ে ডুপ্লিকেটের জন্য আবেদন করুন (ফি: ৫০ টাকা)।'
    ],
    common_mistakes_en: [
      'Registering after 45 days incurs late fees — register as early as possible to avoid penalty',
      'Incorrect spelling of child\'s name — once registered, name change requires court order',
      'Not bringing both parents NID — both father and mother NID are mandatory',
      'Writing wrong date of birth — must match hospital records exactly'
    ],
    common_mistakes_bn: [
      '৪৫ দিনের পর নিবন্ধন করলে বিলম্ব ফি দিতে হয় — জরিমানা এড়াতে যত তাড়াতাড়ি সম্ভব নিবন্ধন করুন',
      'সন্তানের নামের বানান ভুল — একবার নিবন্ধিত হলে নাম পরিবর্তনের জন্য আদালতের আদেশ প্রয়োজন',
      'বাবা ও মা উভয়ের এনআইডি না আনা — বাবা ও মা উভয়ের এনআইডি বাধ্যতামূলক',
      'ভুল জন্ম তারিখ লেখা — হাসপাতালের রেকর্ডের সাথে হুবহু মিলতে হবে'
    ],
    official_links: ['https://br.lgd.gov.bd', 'https://ecs.gov.bd']
  },
  {
    title_en: 'Trade License',
    title_bn: 'ট্রেড লাইসেন্স',
    category: 'business',
    description_en: 'Register your business and obtain a trade license. Fees vary by City Corporation/Pourasava and business type (small shop: ৳1,000-3,000/year in Dhaka).',
    description_bn: 'আপনার ব্যবসা নিবন্ধন করুন এবং ট্রেড লাইসেন্স গ্রহণ করুন। ফি সিটি কর্পোরেশন/পৌরসভা এবং ব্যবসার ধরণ অনুযায়ী পরিবর্তিত হয় (ঢাকায় ছোট দোকান: বছরে ১,০০০-৩,০০০ টাকা)।',
    documents: ['NID card (mandatory)', 'Business name clearance certificate', 'Shop/office rental agreement or ownership deed', 'Photo of business premises (2 copies)', 'Partner/owner NID copies (if partnership)'],
    documents_bn: ['এনআইডি কার্ড (বাধ্যতামূলক)', 'ব্যবসার নাম ক্লিয়ারেন্স সার্টিফিকেট', 'দোকান/অফিসের ভাড়া চুক্তি বা মালিকানা দলিল', 'ব্যবসার স্থানের ছবি (২ কপি)', 'অংশীদার/মালিকের এনআইডি কপি (প্রযোজ্য হলে)'],
    fees: 1000,
    processing_time: '7-14 working days',
    office_info: { locations: ['City Corporation Trade License Office', 'Pourasava Office', 'Upazila Parishad (rural)', 'Online: e-trade license portal'], contacts: ['16108'] },
    office_info_bn: { locations: ['সিটি কর্পোরেশন ট্রেড লাইসেন্স অফিস', 'পৌরসভা অফিস', 'উপজেলা পরিষদ (গ্রাম)', 'অনলাইন: ই-ট্রেড লাইসেন্স পোর্টাল'], contacts: ['১৬১০৮'] },
    intent_keywords: ['trade license', 'business license', 'ট্রেড লাইসেন্স', 'business registration'],
    related_services: ['TIN Certificate', 'Company Registration'],
    related_services_bn: ['টিন সার্টিফিকেট', 'কোম্পানি নিবন্ধন'],
    legal_framework_en: [
      'City Corporation Ordinance, 1977 — section 123 covers trade licensing in city areas',
      'Pourasava Ordinance, 1977 — section 52 for municipality trade licenses',
      'Business Registration Act, 2018 (amended) — general business compliance'
    ],
    legal_framework_bn: [
      'সিটি কর্পোরেশন অধ্যাদেশ, ১৯৭৭ — ধারা ১২৩ শহর এলাকায় ট্রেড লাইসেন্স সংক্রান্ত',
      'পৌরসভা অধ্যাদেশ, ১৯৭৭ — ধারা ৫২ পৌরসভার ট্রেড লাইসেন্স সংক্রান্ত',
      'ব্যবসায় নিবন্ধন আইন, ২০১৮ (সংশোধিত) — সাধারণ ব্যবসায়িক আইন'
    ],
    is_premium: false,
    views: 1234,
    procedure_en: [
      'Choose a unique name for your business and check availability at the City Corporation or Pourasava office.',
      'Collect the Trade License Application Form from your local City Corporation/Pourasava office or download from their website.',
      'Fill the form with: business name, type of business, owner details, business address, number of employees.',
      'Attach all required documents: NID copy, rental agreement, business premises photo, trade name clearance certificate.',
      'Submit the application at the License Department counter. Pay the application processing fee of ৳200 (non-refundable).',
      'The Trade License Inspector will visit your business premises within 3-5 days to verify the address and operation.',
      'After verification, pay the trade license fee (based on business type: ৳500-5000/year). Collect your license.',
      'Licenses are valid for one year (July-June). Renew before June 30 each year to avoid 50% late fee penalty.'
    ],
    procedure_bn: [
      'আপনার ব্যবসার জন্য একটি অনন্য নাম নির্বাচন করুন এবং সিটি কর্পোরেশন/পৌরসভা অফিসে নামটির প্রাপ্যতা যাচাই করুন।',
      'স্থানীয় সিটি কর্পোরেশন/পৌরসভা অফিস থেকে ট্রেড লাইসেন্স আবেদন ফর্ম সংগ্রহ করুন বা ওয়েবসাইট থেকে ডাউনলোড করুন।',
      'ফর্ম পূরণ করুন: ব্যবসার নাম, ব্যবসার ধরন, মালিকের তথ্য, ব্যবসার ঠিকানা, কর্মচারীর সংখ্যা।',
      'সকল প্রয়োজনীয় ডকুমেন্ট সংযুক্ত করুন: এনআইডি কপি, ভাড়া চুক্তি, ব্যবসার স্থানের ছবি, ট্রেড নাম ক্লিয়ারেন্স সার্টিফিকেট।',
      'লাইসেন্স বিভাগের কাউন্টারে আবেদন জমা দিন। ২০০ টাকা আবেদন প্রক্রিয়াকরণ ফি পরিশোধ করুন (অ-ফেরতযোগ্য)।',
      'ট্রেড লাইসেন্স ইন্সপেক্টর ৩-৫ দিনের মধ্যে আপনার ব্যবসার স্থান পরিদর্শন করবেন ঠিকানা এবং কার্যক্রম যাচাই করতে।',
      'যাচাইয়ের পর ট্রেড লাইসেন্স ফি পরিশোধ করুন (ব্যবসার ধরণ অনুযায়ী: বছরে ৫০০-৫০০০ টাকা)। আপনার লাইসেন্স সংগ্রহ করুন।',
      'লাইসেন্স এক বছরের জন্য বৈধ (জুলাই-জুন)। ৫০% বিলম্ব ফি এড়াতে প্রতি বছর ৩০ জুনের আগে নবায়ন করুন।'
    ],
    common_mistakes_en: [
      'Not getting trade name clearance before applying — name may be rejected if similar to existing business',
      'Opening business before getting license — operating without license can result in fines up to ৳50,000',
      'Wrong business category selected — affects fee calculation and renewal process',
      'Not renewing on time — late renewal costs 50% extra fee'
    ],
    common_mistakes_bn: [
      'আবেদনের আগে ট্রেড নাম ক্লিয়ারেন্স না নেওয়া — বিদ্যমান ব্যবসার সাথে মিল থাকলে নাম বাতিল হতে পারে',
      'লাইসেন্স ছাড়া ব্যবসা চালু করা — লাইসেন্স ছাড়া ব্যবসা করলে ৫০,০০০ টাকা পর্যন্ত জরিমানা হতে পারে',
      'ভুল ব্যবসার ক্যাটাগরি নির্বাচন — ফি এবং নবায়ন প্রক্রিয়ায় সমস্যা হয়',
      'সময়ে নবায়ন না করা — দেরিতে নবায়নে ৫০% অতিরিক্ত ফি দিতে হয়'
    ],
    official_links: ['https://www.dncc.gov.bd', 'https://www.edn.gov.bd']
  },
  {
    title_en: 'Land Mutation (Namjari)',
    title_bn: 'জমি মিউটেশন (নামজারি)',
    category: 'land',
    description_en: 'Register transfer of land ownership in government records. Total govt fee ৳1,170 (court fee ৳20 + notice ৳50 + record correction ৳1,000 + khatian ৳100).',
    description_bn: 'সরকারি রেকর্ডে জমির মালিকানা হস্তান্তর নিবন্ধন করুন। মোট সরকারি ফি ১,১৭০ টাকা (কোর্ট ফি ২০ + নোটিশ ৫০ + রেকর্ড সংশোধন ১,০০০ + খতিয়ান ১০০ টাকা)।',
    documents: ['Registered sale deed (বায়া দলিল)', 'Previous khatian (পূর্বের খতিয়ান)', 'NID card of buyer and seller', 'Land development tax receipt (পৌরকর)', 'Mutation application form (ফরম নং ১)'],
    documents_bn: ['নিবন্ধিত বায়া দলিল', 'পূর্বের খতিয়ান', 'ক্রেতা ও বিক্রেতার এনআইডি কার্ড', 'ভূমি উন্নয়ন করের রসিদ (পৌরকর)', 'মিউটেশন আবেদন ফর্ম (ফরম নং ১)'],
    fees: 1170,
    processing_time: '30-60 working days',
    office_info: { locations: ['AC (Land) Office — Upazila Land Office', 'Deputy Commissioner (DC) Office', 'Online: land.gov.bd'], contacts: ['105 (Land Info)'] },
    office_info_bn: { locations: ['এসি (ল্যান্ড) অফিস — উপজেলা ভূমি অফিস', 'জেলা প্রশাসক (ডিসি) কার্যালয়', 'অনলাইন: land.gov.bd'], contacts: ['১০৫'] },
    intent_keywords: ['land mutation', 'জমি মিউটেশন', 'namjari', 'land transfer', 'ownership transfer'],
    related_services: ['Deed Registration', 'Khatian Certification'],
    related_services_bn: ['দলিল নিবন্ধন', 'খতিয়ান সনদ'],
    legal_framework_en: [
      'State Acquisition and Tenancy Act, 1950 (SAT Act) — governs land mutation and records',
      'Land Mutation Rules, 1970 — procedures for transfer of ownership',
      'Land Development Tax Ordinance, 1976 — land tax and mutation fee structure'
    ],
    legal_framework_bn: [
      'রাষ্ট্রীয় অধিগ্রহণ ও প্রজাস্বত্ব আইন, ১৯৫০ — জমি মিউটেশন ও রেকর্ড সংক্রান্ত',
      'জমি মিউটেশন বিধিমালা, ১৯৭০ — মালিকানা হস্তান্তরের পদ্ধতি',
      'ভূমি উন্নয়ন কর অধ্যাদেশ, ১৯৭৬ — ভূমি কর ও মিউটেশন ফি কাঠামো'
    ],
    is_premium: false,
    views: 987,
    procedure_en: [
      'First, register the sale deed (দলিল) at the Sub-Registry Office. Mutation can only begin AFTER deed registration.',
      'Collect Mutation Application Form (ফরম নং ১) from the AC (Land) Office or Union Land Office.',
      'Fill the form with: deed number, date of registration, amount of land, khatian number, dag number, buyer and seller details.',
      'Attach: registered deed copy, previous khatian, land development tax receipt, NID copies of both parties.',
      'Pay the govt fee: Court fee ৳20 + Notice issuance ৳50 + Record correction fee ৳1,000 + Khatian copy ৳100 = Total ৳1,170. Pay at the designated bank/online.',
      'Submit the application to the AC (Land) Office. The officer will issue a receipt with a case number.',
      'The Kanungo/Sub-Assistant Land Officer will visit the land within 15-20 days to verify boundaries and possession. This is called local inquiry (স্থানীয় তদন্ত).',
      'After verification, if no dispute is found, the AC (Land) approves the mutation. The new khatian (updated record) is published after 30-60 days.',
      'Collect the final mutation certificate and updated khatian (DCR) from the AC (Land) Office. This document is essential for selling land or obtaining bank loans.'
    ],
    procedure_bn: [
      'প্রথমে সাব-রেজিস্ট্রি অফিসে দলিল নিবন্ধন করান। মিউটেশন শুধুমাত্র দলিল নিবন্ধনের পরেই শুরু করা যায়।',
      'এসি (ল্যান্ড) অফিস বা ইউনিয়ন ভূমি অফিস থেকে মিউটেশন আবেদন ফর্ম (ফরম নং ১) সংগ্রহ করুন।',
      'ফর্ম পূরণ করুন: দলিল নম্বর, নিবন্ধনের তারিখ, জমির পরিমাণ, খতিয়ান নম্বর, দাগ নম্বর, ক্রেতা ও বিক্রেতার বিবরণ।',
      'সংযুক্ত করুন: নিবন্ধিত দলিলের কপি, পূর্বের খতিয়ান, ভূমি কর রসিদ, উভয় পক্ষের এনআইডি কপি এবং ২০০ টাকার স্টাম্প।',
      'এসি (ল্যান্ড) অফিসে আবেদন জমা দিন। অফিসার একটি কেস নম্বর সহ রসিদ দেবেন।',
      'ভূমি জরিপকারী (সার্ভেয়ার) ১৫-২০ দিনের মধ্যে জমি পরিদর্শন করবেন সীমানা এবং দখল যাচাই করতে।',
      'যাচাইয়ের পর মিউটেশন আদেশ জারি হয়। ৩০-৬০ দিন পর নতুন খতিয়ান (আপডেটেড রেকর্ড) প্রকাশিত হয়।',
      'এসি অফিস থেকে চূড়ান্ত মিউটেশন সার্টিফিকেট এবং আপডেটেড খতিয়ান সংগ্রহ করুন। ফি: ২০০ টাকা + জমির মূল্যের ১%।'
    ],
    common_mistakes_en: [
      'Starting mutation before deed registration — deed must be registered first, mutation comes second',
      'Not paying land development tax before applying — all land tax must be up to date (পৌরকর পরিশোধিত থাকতে হবে)',
      'Wrong khatian/dag number — one digit wrong means the entire application is rejected',
      'Not keeping a copy of submitted application — no proof of submission if papers get lost'
    ],
    common_mistakes_bn: [
      'দলিল নিবন্ধনের আগে মিউটেশন শুরু করা — প্রথমে দলিল নিবন্ধন করাতে হবে, তারপর মিউটেশন',
      'আবেদনের আগে ভূমি কর না দেওয়া — সকল ভূমি কর হালনাগাদ থাকতে হবে',
      'ভুল খতিয়ান/দাগ নম্বর — একটি সংখ্যা ভুল হলেই পুরো আবেদন বাতিল',
      'জমা দেওয়া আবেদনের কপি নিজের কাছে না রাখা — কাগজপত্র হারিয়ে গেলে প্রমাণ থাকে না'
    ],
    official_links: ['https://www.land.gov.bd', 'https://porimitee.gov.bd']
  },
  {
    title_en: 'Marriage Certificate (All Religions)',
    title_bn: 'বিবাহনিবন্ধন (সব ধর্ম)',
    category: 'nid',
    description_en: 'Obtain a marriage certificate, register a new marriage, or get a duplicate if lost. Applicable for Muslim, Hindu, Christian, and Buddhist marriages under respective laws.',
    description_bn: 'বিবাহ সনদ গ্রহণ, নতুন বিবাহ নিবন্ধন বা হারিয়ে গেলে ডুপ্লিকেট সনদ প্রাপ্তি। মুসলিম, হিন্দু, খ্রিস্টান ও বৌদ্ধ বিবাহের জন্য প্রযোজ্য নিজ নিজ আইনের অধীনে।',
    documents: ['Bride and groom NID cards (both)', 'Birth certificates (both)', 'Passport-size photos (2 copies each)', 'Witness NID copies (2 witnesses)', 'Marriage deed (Kabinama/Nikahnama for Muslim)'],
    documents_bn: ['বর ও কনের এনআইডি কার্ড (উভয়)', 'জন্মনিবন্ধন সনদ (উভয়)', 'পাসপোর্ট সাইজ ফটো (প্রত্যেকের ২ কপি)', 'সাক্ষীর এনআইডি কপি (২ জন)', 'বিবাহ দলিল (মুসলিমদের জন্য কাবিননামা/নিকাহনামা)'],
    fees: 200,
    processing_time: '7-14 working days (new) / 3-5 days (duplicate)',
    office_info: { 
      locations: ['Marriage Registrar Office (Muslim)', 'Hindu Marriage Registrar Office', 'Christian Marriage Registrar', 'Union Parishad (rural)', 'City Corporation (urban)'], 
      contacts: ['105 (general info)', '16256 (birth/death/marriage)'] 
    },
    office_info_bn: { 
      locations: ['বিবাহ নিবন্ধক অফিস (মুসলিম)', 'হিন্দু বিবাহ নিবন্ধক অফিস', 'খ্রিস্টান বিবাহ নিবন্ধক', 'ইউনিয়ন পরিষদ (গ্রাম)', 'সিটি কর্পোরেশন (শহর)'], 
      contacts: ['১০৫', '১৬২৫৬'] 
    },
    intent_keywords: ['marriage certificate', 'বিবাহনিবন্ধন', 'nikah registration', 'kabinama', 'duplicate marriage cert', 'lost certificate', 'বিবাহ সনদ'],
    related_services: ['Birth Certificate', 'NID Correction'],
    related_services_bn: ['জন্মনিবন্ধন', 'এনআইডি সংশোধন'],
    is_premium: false,
    views: 756,
    procedure_en: [
      '[LOST/DUPLICATE] Visit the SAME Marriage Registrar office where the marriage was originally registered. Provide: marriage date, registrar name, and registration number (if known).',
      'The registrar will search the Marriage Register Book for the original entry by date and couple names.',
      'If the original entry is found, submit an application for a duplicate certificate. Fee: ৳50-200 depending on religion and location.',
      'The registrar verifies your identity (both spouses NIDs required) and issues the duplicate certificate. Processing: 3-5 working days.',
      'If the original registrar is unavailable or the office is closed, visit the local Union Parishad (rural) or City Corporation (urban) marriage section.',
      'At Union Parishad/City Corporation: submit a written application with both spouses\' NIDs, marriage date, and witness details.',
      'If no records exist at any office, you may need a sworn affidavit from a First Class Magistrate + a court order to register a fresh certificate.'
    ],
    procedure_bn: [
      '[হারানো/ডুপ্লিকেট] যেখানে মূল বিবাহ নিবন্ধিত হয়েছিল সেই একই বিবাহ নিবন্ধক অফিসে যান। বিবাহের তারিখ, নিবন্ধকের নাম ও নিবন্ধন নম্বর (যদি জানা থাকে) দিন।',
      'নিবন্ধক বিবাহ রেজিস্টার বইয়ে তারিখ ও দম্পতির নাম অনুসারে মূল এন্ট্রি খুঁজবেন।',
      'মূল এন্ট্রি পাওয়া গেলে ডুপ্লিকেট সনদের জন্য আবেদন জমা দিন। ফি: ৫০-২০০ টাকা (ধর্ম ও এলাকা অনুযায়ী)।',
      'নিবন্ধক আপনার পরিচয় যাচাই করেন (উভয় স্বামী-স্ত্রীর এনআইডি প্রয়োজন) এবং ডুপ্লিকেট সনদ ইস্যু করেন। সময়: ৩-৫ কার্যদিবস।',
      'মূল নিবন্ধক অনুপলব্ধ থাকলে স্থানীয় ইউনিয়ন পরিষদ (গ্রাম) বা সিটি কর্পোরেশন (শহর) বিবাহ বিভাগে যান।',
      'ইউনিয়ন পরিষদ/সিটি কর্পোরেশনে: উভয় স্বামী-স্ত্রীর এনআইডি, বিবাহের তারিখ ও সাক্ষীর তথ্যসহ লিখিত আবেদন জমা দিন।',
      'কোনো অফিসেই রেকর্ড না থাকলে, প্রথম শ্রেণীর ম্যাজিস্ট্রেটের হলফনামা + আদালতের আদেশের মাধ্যমে নতুন সনদের জন্য আবেদন করতে হবে।'
    ],
    common_mistakes_en: [
      'Not remembering WHICH registrar office the marriage was registered at — records stay at the specific office, not centralized',
      'Going to a different registrar than the original — each registrar has their own register book',
      'Trying to register the marriage AGAIN instead of requesting a duplicate — second registration is illegal and constitutes fraud',
      'Not bringing both spouses\' NIDs for verification — both must be present for duplicate issuance',
      'Not checking which registrar handles your religion — Hindu and Christian marriages have separate registrars from Muslim Kazis'
    ],
    common_mistakes_bn: [
      'কোন নিবন্ধক অফিসে বিবাহ নিবন্ধিত ছিল তা মনে না রাখা — রেকর্ড নির্দিষ্ট অফিসে থাকে, কেন্দ্রীয় নয়',
      'মূল নিবন্ধক ছাড়া অন্য নিবন্ধকের কাছে যাওয়া — প্রতিটি নিবন্ধকের আলাদা রেজিস্টার বই থাকে',
      'ডুপ্লিকেটের পরিবর্তে পুনরায় বিবাহ নিবন্ধন করা — দ্বিতীয়বার নিবন্ধন বেআইনি এবং জালিয়াতি',
      'ডুপ্লিকেটের জন্য উভয় স্বামী-স্ত্রীর এনআইডি না আনা — যাচাইয়ের জন্য উভয়ের উপস্থিতি প্রয়োজন',
      'আপনার ধর্মের নিবন্ধক কে তা না জানা — হিন্দু ও খ্রিস্টান বিবাহের জন্য আলাদা নিবন্ধক রয়েছে'
    ],
    legal_framework_en: [
      'Muslim Marriage and Divorce Registration Act, 1974 — governs Muslim marriage registration',
      'Hindu Marriage Registration Act, 2012 (Act No. 40 of 2012) — governs Hindu marriage registration and certificates',
      'Christian Marriage Act, 1872 — governs Christian marriage registration',
      'Special Marriage Act, 1872 — covers inter-religion and civil marriages',
      'Marriage Registration Rules, 1975 (for Muslim), 2013 (for Hindu) — procedures and fees'
    ],
    legal_framework_bn: [
      'মুসলিম বিবাহ ও তালাক নিবন্ধন আইন, ১৯৭৪ — মুসলিম বিবাহ নিবন্ধন নিয়ন্ত্রণ করে',
      'হিন্দু বিবাহ নিবন্ধন আইন, ২০১২ (২০১২ সনের ৪০ নং আইন) — হিন্দু বিবাহ নিবন্ধন ও সনদ নিয়ন্ত্রণ করে',
      'খ্রিস্টান বিবাহ আইন, ১৮৭২ — খ্রিস্টান বিবাহ নিবন্ধন নিয়ন্ত্রণ করে',
      'বিশেষ বিবাহ আইন, ১৮৭২ — আন্তঃধর্ম ও নাগরিক বিবাহের জন্য প্রযোজ্য',
      'বিবাহ নিবন্ধন বিধিমালা, ১৯৭৫ (মুসলিম), ২০১৩ (হিন্দু) — পদ্ধতি ও ফি'
    ],
    official_links: ['https://www.lawjusticediv.gov.bd', 'https://bdris.gov.bd', 'https://ecs.gov.bd']
  }
];

async function seedServices() {
  try {
    const { default: mongoose } = await import('mongoose');
    await mongoose.connect(process.env.MONGO_URI);
    console.log('MongoDB Connected');

    const { default: Service } = await import('./models/Service.js');
    
    await Service.deleteMany({});
    console.log('Cleared old services');

    await Service.insertMany(services);
    console.log(`✅ Added ${services.length} services with procedure guides!`);

    const count = await Service.countDocuments();
    console.log(`Total services in DB: ${count}`);

    process.exit(0);
  } catch (error) {
    console.error('Error:', error.message);
    process.exit(1);
  }
}

seedServices();
