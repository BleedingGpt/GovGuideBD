import dotenv from 'dotenv';

dotenv.config();

const services = [
  {
    title_en: 'New NID Registration',
    title_bn: 'নতুন এনআইডি নিবন্ধন',
    category: 'nid',
    description_en: 'Apply for a new National ID card (Smart Card) for Bangladeshi citizens aged 18 and above.',
    description_bn: '১৮ বছর বা তার বেশি বয়সী বাংলাদেশি নাগরিকদের জন্য নতুন জাতীয় পরিচয়পত্র (স্মার্ট কার্ড) এর জন্য আবেদন করুন।',
    documents: ['Birth certificate', 'Parent\'s NID', 'Passport size photo', 'Utility bill', 'Household certificate'],
    documents_bn: ['জন্মনিবন্ধন সনদ', 'বাবার এনআইডি', 'পাসপোর্ট সাইজ ফটো', 'ইউটিলিটি বিল', 'হাউজহোল্ড সার্টিফিকেট'],
    fees: 345,
    processing_time: '30-45 days',
    office_info: { locations: ['Election Commission Main Office, Keraniganj, Dhaka'], contacts: ['02-55010001'] },
    office_info_bn: { locations: ['নির্বাচন কমিশন প্রধান কার্যালয়, কেরানীগঞ্জ, ঢাকা'], contacts: ['02-55010001'] },
    intent_keywords: ['nid', 'national id', 'smart card', 'জাতীয় পরিচয়পত্র'],
    related_services: ['NID Correction', 'NID Duplicate'],
    related_services_bn: ['এনআইডি সংশোধন', 'এনআইডি ডুপ্লিকেট'],
    is_premium: false,
    views: 2345
  },
  {
    title_en: 'NID Correction',
    title_bn: 'এনআইডি সংশোধন',
    category: 'nid',
    description_en: 'Correct errors in your National ID card information.',
    description_bn: 'আপনার জাতীয় পরিচয়পত্রের তথ্য ভুল সংশোধন করুন।',
    documents: ['NID card', 'Correct documents', 'Photo'],
    documents_bn: ['এনআইডি কার্ড', 'সংশোধন সংক্রান্ত সনদ', 'ফটো'],
    fees: 115,
    processing_time: '15-20 days',
    office_info: { locations: ['Election Commission Office, Dhaka'], contacts: ['02-55010001'] },
    office_info_bn: { locations: ['নির্বাচন কমিশন কার্যালয়, ঢাকা'], contacts: ['02-55010001'] },
    intent_keywords: ['nid correction', 'name correction', 'address correction'],
    related_services: ['NID Registration', 'NID Duplicate'],
    related_services_bn: ['এনআইডি নিবন্ধন', 'এনআইডি ডুপ্লিকেট'],
    is_premium: false,
    views: 1234
  },
  {
    title_en: 'Passport Application',
    title_bn: 'পাসপোর্ট আবেদন',
    category: 'passport',
    description_en: 'Apply for a new Bangladeshi passport.',
    description_bn: 'নতুন বাংলাদেশি পাসপোর্টের জন্য আবেদন করুন।',
    documents: ['NID card', 'Birth certificate', 'Photo', 'Payment receipt'],
    documents_bn: ['এনআইডি কার্ড', 'জন্মনিবন্ধন সনদ', 'ফটো', 'পেমেন্ট রসিট'],
    fees: 1000,
    processing_time: '15-30 days',
    office_info: { locations: ['Passport Office, Dhaka', 'Passport Office, Chittagong'], contacts: ['02-9336641'] },
    office_info_bn: { locations: ['পাসপোর্ট অফিস, ঢাকা', 'পাসপোর্ট অফিস, চট্টগ্রাম'], contacts: ['02-9336641'] },
    intent_keywords: ['passport', 'bps', 'travel', 'পাসপোর্ট'],
    related_services: ['Passport Renewal', 'Re-issue Passport'],
    related_services_bn: ['পাসপোর্ট নবায়ন', 'পাসপোর্ট পুনরায় ইস্যু'],
    is_premium: false,
    views: 1890
  },
  {
    title_en: 'Passport Renewal',
    title_bn: 'পাসপোর্ট নবায়ন',
    category: 'passport',
    description_en: 'Renew your existing passport.',
    description_bn: 'আপনার বর্তমান পাসপোর্ট নবায়ন করুন।',
    documents: ['Old passport', 'NID card', 'Photo', 'Renewal form'],
    documents_bn: ['পুরাতন পাসপোর্ট', 'এনআইডি কার্ড', 'ফটো', 'নবায়ন ফর্ম'],
    fees: 800,
    processing_time: '15-30 days',
    office_info: { locations: ['Passport Office, Dhaka'], contacts: ['02-9336641'] },
    office_info_bn: { locations: ['পাসপোর্ট অফিস, ঢাকা'], contacts: ['02-9336641'] },
    intent_keywords: ['passport renewal', 'পাসপোর্ট নবায়ন'],
    related_services: ['Passport Application'],
    related_services_bn: ['পাসপোর্ট আবেদন'],
    is_premium: false,
    views: 1567
  },
  {
    title_en: 'Birth Certificate',
    title_bn: 'জন্মনিবন্ধন',
    category: 'nid',
    description_en: 'Apply for a birth certificate.',
    description_bn: 'জন্মনিবন্ধন সনদের জন্য আবেদন করুন।',
    documents: ['Hospital certificate', 'Parent\'s NID', 'Photo'],
    documents_bn: ['হাসপাতাল সনদ', 'বাবার এনআইডি', 'ফটো'],
    fees: 0,
    processing_time: '5-7 days',
    office_info: { locations: ['Union Parishad', 'City Corporation'], contacts: [] },
    office_info_bn: { locations: ['ইউনিয়ন পরিষদ', 'সিটি কর্পোরেশন'], contacts: [] },
    intent_keywords: ['birth certificate', 'জন্মনিবন্ধন'],
    related_services: ['Marriage Certificate', 'Death Certificate'],
    related_services_bn: ['বিবাহনিবন্ধন', 'মৃত্যু সনদ'],
    is_premium: false,
    views: 1567
  },
  {
    title_en: 'Trade License',
    title_bn: 'ট্রেড লাইসেন্স',
    category: 'business',
    description_en: 'Register your business trade license.',
    description_bn: 'আপনার ব্যবসার ট্রেড লাইসেন্স নিবন্ধন করুন।',
    documents: ['NID card', 'Business registration', 'Photo', 'Shop photo'],
    documents_bn: ['এনআইডি কার্ড', 'ব্যবসা নিবন্ধন', 'ফটো', 'দোকানের ছবি'],
    fees: 500,
    processing_time: '7-14 days',
    office_info: { locations: ['City Corporation', 'Pourasava'], contacts: [] },
    office_info_bn: { locations: ['সিটি কর্পোরেশন', 'পৌরসভা'], contacts: [] },
    intent_keywords: ['trade license', 'business license', 'ট্রেড লাইসেন্স'],
    related_services: ['TIN', 'Company Registration'],
    related_services_bn: ['টিন', 'কোম্পানি নিবন্ধন'],
    is_premium: false,
    views: 1234
  },
  {
    title_en: 'Land Mutation',
    title_bn: 'জমি মিউটেশন',
    category: 'land',
    description_en: 'Register land ownership transfer.',
    description_bn: 'জমির মালিকানা হস্তান্তর নিবন্ধন করুন।',
    documents: ['Deed', 'Khatian', 'NID card', 'Photo'],
    documents_bn: ['দলিল', 'খতিয়ান', 'এনআইডি কার্ড', 'ফটো'],
    fees: 200,
    processing_time: '30-60 days',
    office_info: { locations: ['Sub Registry Office', 'DC Office'], contacts: ['02-55010001'] },
    office_info_bn: { locations: ['সাব-রেজিস্ট্রি অফিস', 'জেলা প্রশাসক কার্যালয়'], contacts: ['02-55010001'] },
    intent_keywords: ['land mutation', 'জমি মিউটেশন'],
    related_services: ['Plot Record', 'Deed Registration'],
    related_services_bn: ['প্লট রেকর্ড', 'দলিল নিবন্ধন'],
    is_premium: false,
    views: 987
  },
  {
    title_en: 'Marriage Certificate',
    title_bn: 'বিবাহনিবন্ধন',
    category: 'nid',
    description_en: 'Register your marriage.',
    description_bn: 'আপনার বিবাহ নিবন্ধন করুন।',
    documents: ['NID cards', 'Marriage deed', 'Photos', 'Witnesses'],
    documents_bn: ['এনআইডি কার্ড', 'বিবাহ দলিল', 'ফটো', 'সাক্ষী'],
    fees: 200,
    processing_time: '7-14 days',
    office_info: { locations: ['Union Parishad', 'City Corporation'], contacts: [] },
    office_info_bn: { locations: ['ইউনিয়ন পরিষদ', 'সিটি কর্পোরেশন'], contacts: [] },
    intent_keywords: ['marriage certificate', 'বিবাহনিবন্ধন'],
    related_services: ['Birth Certificate'],
    related_services_bn: ['জন্মনিবন্ধন'],
    is_premium: false,
    views: 756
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
    console.log(`✅ Added ${services.length} services!`);

    const count = await Service.countDocuments();
    console.log(`Total services in DB: ${count}`);

    process.exit(0);
  } catch (error) {
    console.error('Error:', error.message);
    process.exit(1);
  }
}

seedServices();
