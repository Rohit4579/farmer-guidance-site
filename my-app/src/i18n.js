import i18n from "i18next";
import { initReactI18next } from "react-i18next";

const resources = {
  en: {
    translation: {
      kharif_title: "Kharif (Monsoon) Season",
      rabi_title: "Rabi (Winter) Season",
      kharif_subtitle: "Sowing: June - July | Harvesting: Sept - Oct",
      rabi_subtitle: "Sowing: Oct - Dec | Harvesting: April - May",

      // Common UI
      search: "Search crop...",
      all: "All Crops",
      cash: "Cash Crops",
      food: "Food Crops",
      oil: "Oil Crops",
      vegetable: "Vegetable Crops",
      fodder: "Fodder Crops",
      sort: "Sort By",
      yield: "Yield (High to Low)",
      water: "Water Requirement (Low to High)",
      compare: "Compare",

      // New Keys
      weather_title: "Weather Updates",
      weather_subtitle: "Live weather & crop guidance for farmers",
      market_title: "Market Prices",
      gps: "Nearby Mandi",
      favorites: "Favorites",
      language: "Language",

      // Weather page
      enter_city: "Enter city (Example: Mumbai,IN)",
      get_weather: "Get Weather",
      temp: "Temperature",
      min_max: "Min/Max",
      humidity: "Humidity",
      rainfall: "Rainfall",
      condition: "Condition",
      suggested: "Suggested Crops",
      forecast: "Forecast (Next 18 hours)",
      loading: "Loading...",
      city_not_found: "City not found or API issue",

      // Weather alerts
      alert_heat: "Extreme heat – irrigate crops immediately",
      alert_rain: "Heavy rainfall – avoid spraying",
      alert_hot: "High temperature – monitor soil moisture",
      alert_ok: "Weather suitable for farming",

      // Weather crops
      crop_rice_sugar_maize: "Rice, Sugarcane, Maize",
      crop_wheat_barley_gram: "Wheat, Barley, Gram",
      crop_mustard_pulses_veg: "Mustard, Pulses, Vegetables",

      // Market page
      search_crop: "Search crop (Wheat, Rice...)",
      all_states: "All States",
      search_mandi: "Search mandi",
      price_trend: "Price Trend (7 days)",
      min_price: "Min",
      max_price: "Max",
      modal_price: "Modal",
      date: "Date",

      // Crop Names
      rice: "Rice",
      cotton: "Cotton",
      maize: "Maize",
      sugarcane: "Sugarcane",
      soybean: "Soybean",
      groundnut: "Groundnut",
      bajra: "Bajra",
      jowar: "Jowar",
      tur: "Tur",
      til: "Til",

      wheat: "Wheat",
      barley: "Barley",
      mustard: "Mustard",
      gram: "Gram",
      peas: "Peas",
      lentils: "Lentils",
      linseed: "Linseed",
      sunflower: "Sunflower",
      potato: "Potato",
      onion: "Onion",

      // Crop Badges
      best_choice: "Best Choice",
      cash_crop: "Cash Crop",
      food_crop: "Food Crop",
      oil_crop: "Oil Crop",
      protein_crop: "Protein Crop",
      drought_crop: "Drought Crop",
      pulses: "Pulses",
      vegetable: "Vegetable",

      // Crop Tips
      high_water: "High water",
      clayey_soil: "Clayey soil",
      bright_sun: "Bright sun",
      black_soil: "Black soil",
      warm_climate: "Warm climate",
      moderate_rain: "Moderate rain",
      well_drained_soil: "Well-drained soil",
      warm_weather: "Warm weather",
      sandy_soil: "Sandy soil",
      hot_climate: "Hot climate",
      low_water: "Low water",
      low_rainfall: "Low rainfall",

      cool_climate: "Cool climate",
      light_rain: "Light rain",
      dry_climate: "Dry climate",
      less_water: "Less water",
      cool_dry_weather: "Cool & dry weather",
      loamy_soil: "Loamy soil",
      moderate_water: "Moderate water",
      fertile_soil: "Fertile soil",
      sunny_weather: "Sunny weather",

      // HOME PAGE
      home_title: "Farmer Guidance Platform",
      home_subtitle:
        "Empowering farmers with modern agricultural knowledge, smart farming techniques, and government scheme awareness.",
      home_button: "Get Started",
      home_services: "Our Services",
      home_crop: "Crop Advisory",
      home_weather: "Weather Updates",
      home_schemes: "Government Schemes",
      home_crop_desc:
        "Get expert guidance on crop selection, soil health, fertilizers, and seasonal planning.",
      home_weather_desc:
        "Accurate weather forecasts to help farmers plan irrigation and harvesting efficiently.",
      home_schemes_desc:
        "Easy access to information about subsidies, loans, and farmer welfare programs.",

      // ABOUT PAGE
      about_title: "About Farmer Guidance",
      about_desc:
        "Farmer Guidance is a digital platform designed to empower farmers with reliable agricultural information, modern farming practices, and government scheme awareness.",
      mission_title: "🌱 Our Mission",
      mission_desc:
        "To support farmers by providing accurate crop advisory, weather insights, and easy access to agricultural resources, helping them make informed decisions.",
      vision_title: "🎯 Our Vision",
      vision_desc:
        "To create a smart farming ecosystem where technology and traditional agriculture work together to increase productivity and farmer income.",
      why_title: "🤝 Why Choose Us?",
      why_desc:
        "We focus on simplicity, reliability, and accessibility so that farmers from all backgrounds can benefit from modern agricultural knowledge.",

      // SCHEMES PAGE
      schemes_title: "Government Schemes",
      schemes_desc: "Latest Government Schemes data fetched from Data.gov.in",
      export_csv: "Export CSV",
      top_msp: "Top MSP Crops (2023-24)",
      view_details: "View Details",
      previous: "Previous",
      next: "Next",
      page: "Page",
      of: "of",
      close: "Close",
      state: "State",
      scheme: "Scheme",
      details: "Details",
      api_missing: "API key missing. Add VITE_DATA_GOV_KEY in .env",
      no_data: "No data found. Please check resource IDs.",
      load_failed: "Failed to load data. Please try again later.",

      // CONTACT PAGE
      contact_title: "Contact Us",
      contact_desc:
        "Have a question? Send us a message and we will get back to you soon.",
      contact_name: "Your Name",
      contact_email: "Your Email",
      contact_message: "Your Message",
      contact_submit: "Send Message",
      contact_success: "Message sent successfully!",
      contact_error_empty: "Please fill all fields.",
      contact_error_email: "Please enter a valid email.",
      contact_error_send: "Failed to send message. Try again later.",

      // FOOTER
      footer_desc:
        "A digital platform helping farmers with crop advisory, weather updates, and government scheme guidance.",
      footer_links: "Quick Links",
      footer_contact: "Contact",
      footer_email: "Email",
      footer_phone: "Phone",
      footer_address: "Address",
      footer_hours: "Support Hours",
      footer_rights: "All rights reserved.",
    },
  },

  hi: {
    translation: {
      kharif_title: "खरीफ (मानसून) मौसम",
      rabi_title: "रबी (सर्दी) मौसम",
      kharif_subtitle: "बुवाई: जून - जुलाई | कटाई: सितम्बर - अक्टूबर",
      rabi_subtitle: "बुवाई: अक्टूबर - दिसम्बर | कटाई: अप्रैल - मई",

      // Common UI
      search: "फसल खोजें...",
      all: "सभी फसलें",
      cash: "नकदी फसलें",
      food: "खाद्य फसलें",
      oil: "तेल फसलें",
      vegetable: "सब्जियाँ",
      fodder: "चराई फसलें",
      sort: "क्रमबद्ध करें",
      yield: "उपज (अधिक से कम)",
      water: "पानी आवश्यकता (कम से अधिक)",
      compare: "तुलना",

      // New Keys
      weather_title: "मौसम अपडेट्स",
      weather_subtitle: "किसानों के लिए मौसम और फसल मार्गदर्शन",
      market_title: "बाजार भाव",
      gps: "पास की मंडी",
      favorites: "पसंदीदा",
      language: "भाषा",

      // Weather page
      enter_city: "शहर दर्ज करें (उदाहरण: Mumbai,IN)",
      get_weather: "मौसम देखें",
      temp: "तापमान",
      min_max: "न्यूनतम/अधिकतम",
      humidity: "आर्द्रता",
      rainfall: "बारिश",
      condition: "स्थिति",
      suggested: "सुझावित फसलें",
      forecast: "पूर्वानुमान (अगले 18 घंटे)",
      loading: "लोड हो रहा है...",
      city_not_found: "शहर नहीं मिला या API समस्या",

      // Weather alerts
      alert_heat: "अत्यधिक गर्मी – तुरंत सिंचाई करें",
      alert_rain: "भारी बारिश – छिड़काव से बचें",
      alert_hot: "उच्च तापमान – मिट्टी की नमी जांचें",
      alert_ok: "खेती के लिए मौसम उपयुक्त है",

      // Weather crops
      crop_rice_sugar_maize: "चावल, गन्ना, मक्का",
      crop_wheat_barley_gram: "गेहूं, जौ, चना",
      crop_mustard_pulses_veg: "सरसों, दालें, सब्जियाँ",

      // Market page
      search_crop: "फसल खोजें (गेहूं, चावल...)",
      all_states: "सभी राज्य",
      search_mandi: "मंडी खोजें",
      price_trend: "भाव प्रवाह (7 दिन)",
      min_price: "न्यूनतम",
      max_price: "अधिकतम",
      modal_price: "मॉडल",
      date: "तारीख",

      // Crop Names
      rice: "चावल",
      cotton: "कपास",
      maize: "मक्का",
      sugarcane: "गन्ना",
      soybean: "सोयाबीन",
      groundnut: "मूंगफली",
      bajra: "बाजरा",
      jowar: "ज्वार",
      tur: "तूर",
      til: "तिल",

      wheat: "गेहूं",
      barley: "जौ",
      mustard: "सरसों",
      gram: "चना",
      peas: "मटर",
      lentils: "दाल",
      linseed: "अलसी",
      sunflower: "सूरजमुखी",
      potato: "आलू",
      onion: "प्याज़",

      // Crop Badges
      best_choice: "सर्वोत्तम विकल्प",
      cash_crop: "नकदी फसल",
      food_crop: "खाद्य फसल",
      oil_crop: "तेल की फसल",
      protein_crop: "प्रोटीन फसल",
      drought_crop: "सूखा सहनशील",
      pulses: "दालें",
      vegetable: "सब्जी",

      // Crop Tips
      high_water: "अधिक पानी",
      clayey_soil: "चिकनी मिट्टी",
      bright_sun: "धूप",
      black_soil: "काली मिट्टी",
      warm_climate: "गर्म जलवायु",
      moderate_rain: "मध्यम बारिश",
      well_drained_soil: "अच्छी नाली वाली मिट्टी",
      warm_weather: "गर्म मौसम",
      sandy_soil: "रेतीली मिट्टी",
      hot_climate: "गरम जलवायु",
      low_water: "कम पानी",
      low_rainfall: "कम बारिश",

      cool_climate: "ठंडा मौसम",
      light_rain: "हल्की बारिश",
      dry_climate: "सूखा मौसम",
      less_water: "कम पानी",
      cool_dry_weather: "ठंडा और सूखा मौसम",
      loamy_soil: "लोमी मिट्टी",
      moderate_water: "मध्यम पानी",
      fertile_soil: "उर्वर मिट्टी",
      sunny_weather: "धूप वाला मौसम",

      // HOME PAGE
      home_title: "Farmer Guidance Platform",
      home_subtitle:
        "किसानों को आधुनिक कृषि ज्ञान, स्मार्ट खेती तकनीक और सरकारी योजनाओं की जानकारी देकर सशक्त बनाना।",
      home_button: "शुरू करें",
      home_services: "हमारी सेवाएँ",
      home_crop: "फसल सलाह",
      home_weather: "मौसम अपडेट्स",
      home_schemes: "सरकारी योजनाएँ",
      home_crop_desc:
        "फसल चयन, मिट्टी की सेहत, उर्वरक और मौसमी योजना पर विशेषज्ञ मार्गदर्शन प्राप्त करें।",
      home_weather_desc:
        "सिंचाई और कटाई की योजना बनाने में मदद करने के लिए सटीक मौसम पूर्वानुमान।",
      home_schemes_desc:
        "सब्सिडी, ऋण और किसान कल्याण योजनाओं की जानकारी आसान भाषा में।",

      // ABOUT PAGE
      about_title: "Farmer Guidance के बारे में",
      about_desc:
        "Farmer Guidance एक डिजिटल प्लेटफ़ॉर्म है जो किसानों को विश्वसनीय कृषि जानकारी, आधुनिक farming practices और सरकारी योजनाओं की जानकारी प्रदान करता है।",
      mission_title: "🌱 हमारा मिशन",
      mission_desc:
        "किसानों को सटीक फसल सलाह, मौसम जानकारी और कृषि संसाधनों तक आसान पहुंच देकर निर्णय लेने में मदद करना।",
      vision_title: "🎯 हमारी दृष्टि",
      vision_desc:
        "एक स्मार्ट farming ecosystem जहाँ तकनीक और पारंपरिक कृषि मिलकर उत्पादकता और किसान आय बढ़ाएँ।",
      why_title: "🤝 हमें क्यों चुनें?",
      why_desc:
        "हम सरलता, विश्वसनीयता और पहुँच को प्राथमिकता देते हैं ताकि हर किसान आधुनिक कृषि ज्ञान का लाभ उठा सके।",

      // SCHEMES PAGE
      schemes_title: "सरकारी योजनाएँ",
      schemes_desc: "Data.gov.in से नवीनतम सरकारी योजनाओं के डेटा",
      export_csv: "CSV एक्सपोर्ट",
      top_msp: "शीर्ष MSP फसलें (2023-24)",
      view_details: "विवरण देखें",
      previous: "पिछला",
      next: "अगला",
      page: "पेज",
      of: "का",
      close: "बंद करें",
      state: "राज्य",
      scheme: "योजना",
      details: "विवरण",
      api_missing: "API key नहीं मिला। .env में VITE_DATA_GOV_KEY जोड़ें",
      no_data: "डेटा नहीं मिला। resource IDs चेक करें।",
      load_failed: "लोड करने में विफल। बाद में प्रयास करें।",

      // OFFICIAL SCHEMES SECTION
      official_section_title: "आधिकारिक सरकारी योजना पोर्टल",
      official_section_desc:
        "विस्तृत और प्रामाणिक जानकारी के लिए सत्यापित सरकारी वेबसाइट",
      visit_official: "आधिकारिक वेबसाइट देखें →",

      // CONTACT PAGE (✔️ FIXED TRANSLATIONS)
      contact_title: "संपर्क करें",
      contact_desc: "कोई सवाल है? हमें संदेश भेजें, हम जल्द ही जवाब देंगे।",
      contact_name: "आपका नाम",
      contact_email: "आपका ईमेल",
      contact_message: "आपका संदेश",
      contact_submit: "संदेश भेजें",
      contact_success: "संदेश सफलतापूर्वक भेजा गया!",
      contact_error_empty: "कृपया सभी फ़ील्ड भरें।",
      contact_error_email: "कृपया वैध ईमेल दर्ज करें।",
      contact_error_send: "संदेश भेजने में विफल। बाद में प्रयास करें।",

      // FOOTER
      footer_desc:
        "किसानों को फसल सलाह, मौसम अपडेट और सरकारी योजनाओं की जानकारी देने वाला डिजिटल प्लेटफ़ॉर्म।",
      footer_links: "त्वरित लिंक",
      footer_contact: "संपर्क",
      footer_email: "ईमेल",
      footer_phone: "फोन",
      footer_address: "पता",
      footer_hours: "समर्थन समय",
      footer_rights: "सर्वाधिकार सुरक्षित।",
    },
  },

  mr: {
    translation: {
      kharif_title: "खरीप (मान्सून) हंगाम",
      rabi_title: "रबी (हिवाळा) हंगाम",
      kharif_subtitle: "पेरणी: जून - जुलै | कापणी: सप्टेंबर - ऑक्टोबर",
      rabi_subtitle: "पेरणी: ऑक्टोबर - डिसेंबर | कापणी: एप्रिल - मे",

      // Common UI
      search: "पिक शोधा...",
      all: "सर्व पिके",
      cash: "नगदी पिके",
      food: "अन्न पिके",
      oil: "तेल पिके",
      vegetable: "भाजीपाला",
      fodder: "चारापिके",
      sort: "क्रमवारी",
      yield: "उपज (जास्त ते कमी)",
      water: "पाणी आवश्यकता (कमी ते जास्त)",
      compare: "तुलना",

      // New Keys
      weather_title: "हवामान अपडेट",
      weather_subtitle: "शेतकऱ्यांसाठी हवामान व पीक मार्गदर्शन",
      market_title: "बाजार भाव",
      gps: "जवळची मंडी",
      favorites: "पसंत केलेली",
      language: "भाषा",

      // Weather page
      enter_city: "शहर लिहा (उदाहरण: Mumbai,IN)",
      get_weather: "मौसम पहा",
      temp: "तापमान",
      min_max: "किमान/कमाल",
      humidity: "आर्द्रता",
      rainfall: "पाऊस",
      condition: "स्थिती",
      suggested: "सूचवलेली पिके",
      forecast: "पूर्वानुमान (पुढील 18 तास)",
      loading: "लोड करत आहे...",
      city_not_found: "शहर सापडले नाही किंवा API समस्या",

      // Weather alerts
      alert_heat: "अत्यंत उष्णता – लगेच पाणी द्या",
      alert_rain: "मोठ्या प्रमाणात पाऊस – स्प्रे टाळा",
      alert_hot: "उच्च तापमान – मातीची ओलसरता तपासा",
      alert_ok: "शेतीसाठी हवामान योग्य आहे",

      // Weather crops
      crop_rice_sugar_maize: "तांदूळ, ऊस, मका",
      crop_wheat_barley_gram: "गहू, जौ, हरभरा",
      crop_mustard_pulses_veg: "मोहरी, डाळी, भाजीपाला",

      // Market page
      search_crop: "पिक शोधा (गहू, तांदूळ...)",
      all_states: "सर्व राज्ये",
      search_mandi: "मंडी शोधा",
      price_trend: "भाव प्रवाह (7 दिवस)",
      min_price: "किमान",
      max_price: "कमाल",
      modal_price: "मॉडल",
      date: "तारीख",

      // Crop Names
      rice: "तांदूळ",
      cotton: "कापूस",
      maize: "मका",
      sugarcane: "ऊस",
      soybean: "सोयाबीन",
      groundnut: "शेंगदाणे",
      bajra: "बाजरी",
      jowar: "ज्वारी",
      tur: "तूर",
      til: "तिळ",

      wheat: "गहू",
      barley: "जौ",
      mustard: "मोहरी",
      gram: "हरभरा",
      peas: "मटार",
      lentils: "डाळ",
      linseed: "अलसी",
      sunflower: "सूर्यफूल",
      potato: "बटाटा",
      onion: "कांदा",

      // Crop Badges
      best_choice: "सर्वोत्तम निवड",
      cash_crop: "नगदी पिक",
      food_crop: "अन्न पिक",
      oil_crop: "तेल पिक",
      protein_crop: "प्रथिने पिक",
      drought_crop: "दुष्काळ सहनशील",
      pulses: "डाळी",
      vegetable: "भाजी",

      // Crop Tips
      high_water: "जास्त पाणी",
      clayey_soil: "लोणीची माती",
      bright_sun: "उजेड",
      black_soil: "काळी माती",
      warm_climate: "उबदार हवामान",
      moderate_rain: "मध्यम पाऊस",
      well_drained_soil: "चांगली निचरा माती",
      warm_weather: "उबदार हवामान",
      sandy_soil: "वाळूची माती",
      hot_climate: "गरम हवामान",
      low_water: "कमी पाणी",
      low_rainfall: "कमी पाऊस",

      cool_climate: "थंड हवामान",
      light_rain: "हलका पाऊस",
      dry_climate: "कोरडे हवामान",
      less_water: "कमी पाणी",
      cool_dry_weather: "थंड व कोरडे हवामान",
      loamy_soil: "लोमट माती",
      moderate_water: "मध्यम पाणी",
      fertile_soil: "उर्वर माती",
      sunny_weather: "सूर्यप्रकाशी हवामान",

      // HOME PAGE
      home_title: "Farmer Guidance Platform",
      home_subtitle:
        "शेतकऱ्यांना आधुनिक शेती ज्ञान, स्मार्ट शेती तंत्र, आणि सरकारी योजनांची माहिती देऊन सशक्त करणे.",
      home_button: "सुरू करा",
      home_services: "आमच्या सेवा",
      home_crop: "पिक सल्ला",
      home_weather: "हवामान अपडेट",
      home_schemes: "सरकारी योजना",
      home_crop_desc:
        "पिक निवड, माती, खत आणि हंगामानुसार नियोजन याबाबत तज्ञ मार्गदर्शन.",
      home_weather_desc:
        "पाणीपुरवठा आणि कापणी वेळ ठरवण्यासाठी अचूक हवामान अंदाज.",
      home_schemes_desc:
        "सबसिडी, कर्ज आणि शेतकरी कल्याण कार्यक्रमांची माहिती सोप्या भाषेत.",

      // ABOUT PAGE
      about_title: "Farmer Guidance बद्दल",
      about_desc:
        "Farmer Guidance ही डिजिटल प्लॅटफॉर्म आहे जी शेतकऱ्यांना विश्वासार्ह शेती माहिती, आधुनिक पद्धती आणि सरकारी योजना याबद्दल माहिती देते.",
      mission_title: "🌱 आमचे ध्येय",
      mission_desc:
        "अचूक पिक सल्ला, हवामान माहिती, आणि शेतकरी संसाधने सहज उपलब्ध करून शेतकऱ्यांना निर्णय घेण्यास मदत.",
      vision_title: "🎯 आमची दृष्टि",
      vision_desc:
        "तंत्रज्ञान आणि पारंपरिक शेती एकत्र येऊन उत्पादन आणि शेतकरी उत्पन्न वाढविणारा स्मार्ट शेती पर्यावरण निर्माण करणे.",
      why_title: "🤝 आम्हाला का निवडावे?",
      why_desc:
        "सोपेपणा, विश्वासार्हता आणि प्रवेशयोग्यता या तत्त्वावर काम करून प्रत्येक शेतकरी लाभ मिळवू शकेल.",

      // SCHEMES PAGE
      schemes_title: "सरकारी योजना",
      schemes_desc: "Data.gov.in वरून सरकारी योजना डेटा",
      export_csv: "CSV एक्सपोर्ट",
      top_msp: "शीर्ष MSP पिके (2023-24)",
      view_details: "तपशील पहा",
      previous: "मागे",
      next: "पुढे",
      page: "पेज",
      of: "चा",
      close: "बंद करा",
      state: "राज्य",
      scheme: "योजना",
      details: "तपशील",
      api_missing: "API key नाही. .env मध्ये VITE_DATA_GOV_KEY जोडा",
      no_data: "डेटा सापडला नाही. resource IDs तपासा.",
      load_failed: "लोड करण्यात अयशस्वी. नंतर पुन्हा प्रयत्न करा.",

      // OFFICIAL SCHEMES SECTION
      official_section_title: "अधिकृत सरकारी योजना पोर्टल",
      official_section_desc:
        "सविस्तर आणि विश्वसनीय माहितीसाठी अधिकृत सरकारी वेबसाइट्स",
      visit_official: "अधिकृत वेबसाइटला भेट द्या →",
      contact_title: "संपर्क करा",
      contact_desc:
        "कोणताही प्रश्न आहे? आम्हाला संदेश पाठवा, आम्ही लवकरच उत्तर देऊ.",
      contact_name: "तुमचे नाव",
      contact_email: "तुमचा ईमेल",
      contact_message: "तुमचा संदेश",
      contact_submit: "संदेश पाठवा",
      contact_success: "संदेश यशस्वीपणे पाठविला!",
      contact_error_empty: "कृपया सर्व फील्ड भरा.",
      contact_error_email: "कृपया वैध ईमेल प्रविष्ट करा.",
      contact_error_send: "संदेश पाठवण्यात अयशस्वी. नंतर पुन्हा प्रयत्न करा.",

      // FOOTER
      footer_desc:
        "शेतकऱ्यांना पीक सल्ला, हवामान अपडेट आणि सरकारी योजना मार्गदर्शन देणारे डिजिटल प्लेटफ़ॉर्म.",
      footer_links: "क्विक लिंक्स",
      footer_contact: "संपर्क",
      footer_email: "ईमेल",
      footer_phone: "फोन",
      footer_address: "पत्ता",
      footer_hours: "सपोर्ट वेळ",
      footer_rights: "सर्व हक्क राखीव.",
    },
  },
};

i18n.use(initReactI18next).init({
  resources,
  lng: "en",
  fallbackLng: "en",
  interpolation: {
    escapeValue: false,
  },
});

export default i18n;
