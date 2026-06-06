import React, { createContext, useContext, useState, useEffect, useCallback } from "react";

export type Language = "tr" | "en";

export interface Translations {
  // App
  appTitle: string;
  appSubtitle: string;
  // Nav
  scanner: string;
  history: string;
  allergens: string;
  // Scanner
  scannerTitle: string;
  scannerSubtitle: string;
  startCamera: string;
  stopCamera: string;
  cameraActive: string;
  manualSearch: string;
  manualPlaceholder: string;
  searchButton: string;
  scanResult: string;
  // Camera errors
  cameraPermissionDenied: string;
  cameraPermissionInstructions: string;
  cameraNotFound: string;
  cameraError: string;
  cameraLoading: string;
  initializingCamera: string;
  permissionDenied: string;
  clickLockGrantPermission: string;
  pointCameraAtBarcode: string;
  retryCamera: string;
  // Product
  productFound: string;
  productNotFound: string;
  productNotFoundDesc: string;
  ingredients: string;
  allergenInfo: string;
  brand: string;
  quantity: string;
  nutriscore: string;
  noIngredients: string;
  viewOnOpenFoodFacts: string;
  // Allergen states
  present: string;
  absent: string;
  unknown: string;
  mayContain: string;
  // History
  historyTitle: string;
  historyEmpty: string;
  historyEmptyDesc: string;
  clearHistory: string;
  clearHistoryConfirm: string;
  scannedAt: string;
  viewProduct: string;
  // Allergens page
  allergensTitle: string;
  allergensSubtitle: string;
  // Legal
  legalTitle: string;
  legalContent: string;
  legalAccept: string;
  legalDisclaimer: string;
  // Theme
  darkMode: string;
  lightMode: string;
  // Language
  language: string;
  // Loading
  loading: string;
  searching: string;
  // Errors
  errorTitle: string;
  errorRetry: string;
  networkError: string;
  // Allergen names
  allergens14: {
    gluten: string;
    milk: string;
    eggs: string;
    peanuts: string;
    treeNuts: string;
    soy: string;
    fish: string;
    crustaceans: string;
    celery: string;
    mustard: string;
    sesame: string;
    sulphites: string;
    lupin: string;
    molluscs: string;
  };
}

const tr: Translations = {
  appTitle: "Alerjen Tarayıcı",
  appSubtitle: "Gıda ürünlerindeki alerjenleri anında keşfedin",
  scanner: "Tarayıcı",
  history: "Geçmiş",
  allergens: "Alerjenler",
  scannerTitle: "Barkod Tara",
  scannerSubtitle: "Ürün barkodunu kameraya gösterin veya manuel olarak girin",
  startCamera: "Kamerayı Başlat",
  stopCamera: "Kamerayı Durdur",
  cameraActive: "Kamera Aktif",
  manualSearch: "Manuel Arama",
  manualPlaceholder: "Barkod numarası girin (örn. 3017620422003)",
  searchButton: "Ara",
  scanResult: "Tarama Sonucu",
  cameraPermissionDenied: "Kamera İzni Reddedildi",
  cameraPermissionInstructions:
    "Kamerayı kullanmak için tarayıcı izni gereklidir. Adres çubuğundaki kilit simgesine (🔒) tıklayın, ardından Kamera iznini 'İzin Ver' olarak ayarlayın ve sayfayı yenileyin.",
  cameraNotFound: "Kamera Bulunamadı",
  cameraError: "Kamera başlatılırken bir hata oluştu.",
  cameraLoading: "Kamera başlatılıyor...",
  initializingCamera: "Kamera başlatılıyor...",
  permissionDenied: "Kamera İzni Reddedildi",
  clickLockGrantPermission: "Adres çubuğundaki 🔒 simgesine tıklayıp kamera iznini verin.",
  pointCameraAtBarcode: "Kamerayı barkoda gösterin",
  retryCamera: "Tekrar Dene",
  productFound: "Ürün Bulundu",
  productNotFound: "Ürün Bulunamadı",
  productNotFoundDesc:
    "Bu barkoda ait ürün Open Food Facts veritabanında bulunamadı. Ürün veritabanına henüz eklenmemiş olabilir.",
  ingredients: "İçindekiler",
  allergenInfo: "Alerjen Bilgileri",
  brand: "Marka",
  quantity: "Miktar",
  nutriscore: "Nutri-Score",
  noIngredients: "İçindekiler bilgisi mevcut değil.",
  viewOnOpenFoodFacts: "Open Food Facts'te Görüntüle",
  present: "İçeriyor",
  absent: "İçermiyor",
  unknown: "Bilinmiyor",
  mayContain: "İçerebilir",
  historyTitle: "Tarama Geçmişi",
  historyEmpty: "Henüz Tarama Yok",
  historyEmptyDesc:
    "Taradığınız ürünler burada görünecek. Bir ürün barkodunu tarayarak başlayın.",
  clearHistory: "Geçmişi Temizle",
  clearHistoryConfirm: "Tüm tarama geçmişi silinecek. Emin misiniz?",
  scannedAt: "Tarandı",
  viewProduct: "Ürünü Görüntüle",
  allergensTitle: "14 Ana Alerjen",
  allergensSubtitle:
    "AB mevzuatı kapsamındaki 14 zorunlu alerjen grubu. Bu alerjenler gıda etiketlerinde mutlaka belirtilmesi gereken maddelerdir.",
  legalTitle: "Yasal Uyarı",
  legalContent:
    "Bu uygulama, Open Food Facts veritabanından alınan bilgileri sunmaktadır. Sunulan bilgiler yalnızca genel bilgilendirme amaçlıdır ve resmi tıbbi tavsiye, teşhis veya tedavi yerine geçmez.\n\nAlerji veya gıda intoleransınız varsa, tüketmeden önce ürün etiketini dikkatlice okuyunuz ve gerektiğinde bir sağlık uzmanına danışınız.\n\nUygulama, ürün bilgilerinin doğruluğunu garanti etmez. Bilgiler Open Food Facts gönüllü katkıcıları tarafından sağlanmaktadır ve güncel olmayabilir.",
  legalAccept: "Anladım ve Kabul Ediyorum",
  legalDisclaimer: "Tıbbi tavsiye değildir",
  darkMode: "Karanlık Mod",
  lightMode: "Aydınlık Mod",
  language: "Dil",
  loading: "Yükleniyor...",
  searching: "Aranıyor...",
  errorTitle: "Hata Oluştu",
  errorRetry: "Tekrar Dene",
  networkError: "Ağ bağlantısı hatası. Lütfen internet bağlantınızı kontrol edin.",
  allergens14: {
    gluten: "Gluten",
    milk: "Süt",
    eggs: "Yumurta",
    peanuts: "Yer Fıstığı",
    treeNuts: "Kabuklu Yemişler",
    soy: "Soya",
    fish: "Balık",
    crustaceans: "Kabuklu Deniz Ürünleri",
    celery: "Kereviz",
    mustard: "Hardal",
    sesame: "Susam",
    sulphites: "Sülfitler",
    lupin: "Acı Bakla",
    molluscs: "Yumuşakçalar",
  },
};

const en: Translations = {
  appTitle: "Allergen Scanner",
  appSubtitle: "Instantly discover allergens in food products",
  scanner: "Scanner",
  history: "History",
  allergens: "Allergens",
  scannerTitle: "Scan Barcode",
  scannerSubtitle: "Point your camera at a product barcode or enter it manually",
  startCamera: "Start Camera",
  stopCamera: "Stop Camera",
  cameraActive: "Camera Active",
  manualSearch: "Manual Search",
  manualPlaceholder: "Enter barcode number (e.g. 3017620422003)",
  searchButton: "Search",
  scanResult: "Scan Result",
  cameraPermissionDenied: "Camera Permission Denied",
  cameraPermissionInstructions:
    "Camera access is required to scan barcodes. Click the lock icon (🔒) in the address bar, set Camera permission to 'Allow', then reload the page.",
  cameraNotFound: "Camera Not Found",
  cameraError: "An error occurred while starting the camera.",
  cameraLoading: "Starting camera...",
  initializingCamera: "Initializing camera...",
  permissionDenied: "Camera Permission Denied",
  clickLockGrantPermission: "Click the 🔒 lock icon in the address bar and grant camera permission.",
  pointCameraAtBarcode: "Point camera at barcode",
  retryCamera: "Retry",
  productFound: "Product Found",
  productNotFound: "Product Not Found",
  productNotFoundDesc:
    "No product was found for this barcode in the Open Food Facts database. The product may not have been added yet.",
  ingredients: "Ingredients",
  allergenInfo: "Allergen Information",
  brand: "Brand",
  quantity: "Quantity",
  nutriscore: "Nutri-Score",
  noIngredients: "No ingredient information available.",
  viewOnOpenFoodFacts: "View on Open Food Facts",
  present: "Contains",
  absent: "Free",
  unknown: "Unknown",
  mayContain: "May Contain",
  historyTitle: "Scan History",
  historyEmpty: "No Scans Yet",
  historyEmptyDesc:
    "Products you scan will appear here. Start by scanning a product barcode.",
  clearHistory: "Clear History",
  clearHistoryConfirm: "All scan history will be deleted. Are you sure?",
  scannedAt: "Scanned",
  viewProduct: "View Product",
  allergensTitle: "14 Major Allergens",
  allergensSubtitle:
    "The 14 mandatory allergen groups under EU legislation. These allergens must be declared on food labels.",
  legalTitle: "Legal Disclaimer",
  legalContent:
    "This application presents information sourced from the Open Food Facts database. The information provided is for general informational purposes only and does not constitute official medical advice, diagnosis, or treatment.\n\nIf you have an allergy or food intolerance, carefully read the product label before consumption and consult a healthcare professional when necessary.\n\nThe application does not guarantee the accuracy of product information. Data is provided by Open Food Facts volunteer contributors and may not be up to date.",
  legalAccept: "I Understand and Accept",
  legalDisclaimer: "Not medical advice",
  darkMode: "Dark Mode",
  lightMode: "Light Mode",
  language: "Language",
  loading: "Loading...",
  searching: "Searching...",
  errorTitle: "Error Occurred",
  errorRetry: "Try Again",
  networkError: "Network error. Please check your internet connection.",
  allergens14: {
    gluten: "Gluten",
    milk: "Milk",
    eggs: "Eggs",
    peanuts: "Peanuts",
    treeNuts: "Tree Nuts",
    soy: "Soy",
    fish: "Fish",
    crustaceans: "Crustaceans",
    celery: "Celery",
    mustard: "Mustard",
    sesame: "Sesame",
    sulphites: "Sulphites",
    lupin: "Lupin",
    molluscs: "Molluscs",
  },
};

const de: Translations = {
  appTitle: "Allergen-Scanner",
  appSubtitle: "Entdecken Sie sofort Allergene in Lebensmitteln",
  scanner: "Scanner",
  history: "Verlauf",
  allergens: "Allergene",
  scannerTitle: "Barcode scannen",
  scannerSubtitle: "Richten Sie Ihre Kamera auf einen Produktbarcode oder geben Sie ihn manuell ein",
  startCamera: "Kamera starten",
  stopCamera: "Kamera stoppen",
  cameraActive: "Kamera aktiv",
  manualSearch: "Manuelle Suche",
  manualPlaceholder: "Barcode-Nummer eingeben (z.B. 3017620422003)",
  searchButton: "Suchen",
  scanResult: "Scan-Ergebnis",
  cameraPermissionDenied: "Kameraberechtigung verweigert",
  cameraPermissionInstructions: "Kamerazugriff ist erforderlich. Klicken Sie auf das Schlosssymbol (🔒) in der Adressleiste, setzen Sie die Kameraberechtigung auf 'Zulassen' und laden Sie die Seite neu.",
  cameraNotFound: "Kamera nicht gefunden",
  cameraError: "Ein Fehler ist beim Starten der Kamera aufgetreten.",
  cameraLoading: "Kamera wird gestartet...",
  initializingCamera: "Kamera wird initialisiert...",
  permissionDenied: "Kameraberechtigung verweigert",
  clickLockGrantPermission: "Klicken Sie auf das 🔒 Schlosssymbol und erteilen Sie die Kameraberechtigung.",
  pointCameraAtBarcode: "Kamera auf Barcode richten",
  retryCamera: "Erneut versuchen",
  productFound: "Produkt gefunden",
  productNotFound: "Produkt nicht gefunden",
  productNotFoundDesc: "Kein Produkt für diesen Barcode in der Open Food Facts-Datenbank gefunden.",
  ingredients: "Zutaten",
  allergenInfo: "Allergeninformationen",
  brand: "Marke",
  quantity: "Menge",
  nutriscore: "Nutri-Score",
  noIngredients: "Keine Zutatsinformationen verfügbar.",
  viewOnOpenFoodFacts: "Auf Open Food Facts anzeigen",
  present: "Enthält",
  absent: "Frei",
  unknown: "Unbekannt",
  mayContain: "Kann enthalten",
  historyTitle: "Scan-Verlauf",
  historyEmpty: "Noch keine Scans",
  historyEmptyDesc: "Gescannte Produkte werden hier angezeigt.",
  clearHistory: "Verlauf löschen",
  clearHistoryConfirm: "Gesamter Scan-Verlauf wird gelöscht. Sind Sie sicher?",
  scannedAt: "Gescannt",
  viewProduct: "Produkt anzeigen",
  allergensTitle: "14 Hauptallergene",
  allergensSubtitle: "Die 14 obligatorischen Allergengruppen gemäß EU-Verordnung.",
  legalTitle: "Rechtlicher Hinweis",
  legalContent: "Diese Anwendung präsentiert Informationen aus der Open Food Facts-Datenbank. Die Informationen dienen nur zu Informationszwecken und ersetzen keine ärztliche Beratung.",
  legalAccept: "Ich verstehe und akzeptiere",
  legalDisclaimer: "Keine ärztliche Beratung",
  darkMode: "Dunkler Modus",
  lightMode: "Heller Modus",
  language: "Sprache",
  loading: "Wird geladen...",
  searching: "Wird gesucht...",
  errorTitle: "Ein Fehler ist aufgetreten",
  errorRetry: "Erneut versuchen",
  networkError: "Netzwerkfehler. Bitte überprüfen Sie Ihre Internetverbindung.",
  allergens14: {
    gluten: "Gluten",
    milk: "Milch",
    eggs: "Eier",
    peanuts: "Erdnüsse",
    treeNuts: "Schalenfrüchte",
    soy: "Soja",
    fish: "Fisch",
    crustaceans: "Krebstiere",
    celery: "Sellerie",
    mustard: "Senf",
    sesame: "Sesam",
    sulphites: "Sulfite",
    lupin: "Lupine",
    molluscs: "Weichtiere",
  },
};

const ru: Translations = {
  appTitle: "Сканер аллергенов",
  appSubtitle: "Мгновенно обнаруживайте аллергены в пищевых продуктах",
  scanner: "Сканер",
  history: "История",
  allergens: "Аллергены",
  scannerTitle: "Сканировать штрихкод",
  scannerSubtitle: "Направьте камеру на штрихкод продукта или введите его вручную",
  startCamera: "Запустить камеру",
  stopCamera: "Остановить камеру",
  cameraActive: "Камера активна",
  manualSearch: "Ручной поиск",
  manualPlaceholder: "Введите номер штрихкода (например 3017620422003)",
  searchButton: "Поиск",
  scanResult: "Результат сканирования",
  cameraPermissionDenied: "Доступ к камере запрещен",
  cameraPermissionInstructions: "Требуется доступ к камере. Нажмите на значок замка (🔒) в адресной строке, установите разрешение камеры на 'Разрешить' и перезагрузите страницу.",
  cameraNotFound: "Камера не найдена",
  cameraError: "Ошибка при запуске камеры.",
  cameraLoading: "Запуск камеры...",
  initializingCamera: "Инициализация камеры...",
  permissionDenied: "Доступ к камере запрещен",
  clickLockGrantPermission: "Нажмите на значок замка 🔒 и разрешите доступ к камере.",
  pointCameraAtBarcode: "Направьте камеру на штрихкод",
  retryCamera: "Повторить",
  productFound: "Продукт найден",
  productNotFound: "Продукт не найден",
  productNotFoundDesc: "Продукт с этим штрихкодом не найден в базе данных Open Food Facts.",
  ingredients: "Ингредиенты",
  allergenInfo: "Информация об аллергенах",
  brand: "Бренд",
  quantity: "Количество",
  nutriscore: "Nutri-Score",
  noIngredients: "Информация об ингредиентах недоступна.",
  viewOnOpenFoodFacts: "Просмотреть на Open Food Facts",
  present: "Содержит",
  absent: "Свободен",
  unknown: "Неизвестно",
  mayContain: "Может содержать",
  historyTitle: "История сканирования",
  historyEmpty: "Нет сканирований",
  historyEmptyDesc: "Отсканированные продукты появятся здесь.",
  clearHistory: "Очистить историю",
  clearHistoryConfirm: "Вся история сканирования будет удалена. Вы уверены?",
  scannedAt: "Отсканировано",
  viewProduct: "Просмотреть продукт",
  allergensTitle: "14 основных аллергенов",
  allergensSubtitle: "14 обязательных групп аллергенов в соответствии с законодательством ЕС.",
  legalTitle: "Правовое уведомление",
  legalContent: "Это приложение представляет информацию из базы данных Open Food Facts. Информация предоставляется только в информационных целях и не заменяет медицинскую консультацию.",
  legalAccept: "Я понимаю и принимаю",
  legalDisclaimer: "Не медицинская консультация",
  darkMode: "Темный режим",
  lightMode: "Светлый режим",
  language: "Язык",
  loading: "Загрузка...",
  searching: "Поиск...",
  errorTitle: "Произошла ошибка",
  errorRetry: "Повторить",
  networkError: "Ошибка сети. Пожалуйста, проверьте подключение к интернету.",
  allergens14: {
    gluten: "Глютен",
    milk: "Молоко",
    eggs: "Яйца",
    peanuts: "Арахис",
    treeNuts: "Древесные орехи",
    soy: "Соя",
    fish: "Рыба",
    crustaceans: "Ракообразные",
    celery: "Сельдерей",
    mustard: "Горчица",
    sesame: "Кунжут",
    sulphites: "Сульфиты",
    lupin: "Люпин",
    molluscs: "Моллюски",
  },
};

const ar: Translations = {
  appTitle: "ماسح الحساسية",
  appSubtitle: "اكتشف المواد المسببة للحساسية في المنتجات الغذائية على الفور",
  scanner: "الماسح",
  history: "السجل",
  allergens: "المواد المسببة للحساسية",
  scannerTitle: "مسح الباركود",
  scannerSubtitle: "وجه الكاميرا نحو باركود المنتج أو أدخله يدويًا",
  startCamera: "بدء الكاميرا",
  stopCamera: "إيقاف الكاميرا",
  cameraActive: "الكاميرا نشطة",
  manualSearch: "البحث اليدوي",
  manualPlaceholder: "أدخل رقم الباركود (مثال 3017620422003)",
  searchButton: "بحث",
  scanResult: "نتيجة المسح",
  cameraPermissionDenied: "تم رفض إذن الكاميرا",
  cameraPermissionInstructions: "يلزم الوصول إلى الكاميرا. انقر على رمز القفل (🔒) في شريط العنوان، وعيّن إذن الكاميرا على 'السماح' وأعد تحميل الصفحة.",
  cameraNotFound: "لم يتم العثور على الكاميرا",
  cameraError: "حدث خطأ عند بدء الكاميرا.",
  cameraLoading: "جاري بدء الكاميرا...",
  initializingCamera: "جاري تهيئة الكاميرا...",
  permissionDenied: "تم رفض إذن الكاميرا",
  clickLockGrantPermission: "انقر على رمز القفل 🔒 وامنح إذن الكاميرا.",
  pointCameraAtBarcode: "وجه الكاميرا نحو الباركود",
  retryCamera: "إعادة المحاولة",
  productFound: "تم العثور على المنتج",
  productNotFound: "لم يتم العثور على المنتج",
  productNotFoundDesc: "لم يتم العثور على منتج بهذا الباركود في قاعدة بيانات Open Food Facts.",
  ingredients: "المكونات",
  allergenInfo: "معلومات المواد المسببة للحساسية",
  brand: "العلامة التجارية",
  quantity: "الكمية",
  nutriscore: "Nutri-Score",
  noIngredients: "لا توجد معلومات عن المكونات.",
  viewOnOpenFoodFacts: "عرض على Open Food Facts",
  present: "يحتوي على",
  absent: "خالي من",
  unknown: "غير معروف",
  mayContain: "قد يحتوي على",
  historyTitle: "سجل المسح",
  historyEmpty: "لا توجد عمليات مسح",
  historyEmptyDesc: "ستظهر المنتجات الممسوحة ضوئيًا هنا.",
  clearHistory: "مسح السجل",
  clearHistoryConfirm: "سيتم حذف جميع سجلات المسح. هل أنت متأكد؟",
  scannedAt: "تم المسح",
  viewProduct: "عرض المنتج",
  allergensTitle: "14 مادة مسببة للحساسية الرئيسية",
  allergensSubtitle: "14 مجموعة من المواد المسببة للحساسية الإلزامية بموجب تشريعات الاتحاد الأوروبي.",
  legalTitle: "إخلاء المسؤولية القانوني",
  legalContent: "يقدم هذا التطبيق معلومات من قاعدة بيانات Open Food Facts. تُقدم المعلومات لأغراض إعلامية فقط ولا تحل محل الاستشارة الطبية.",
  legalAccept: "أفهم وأقبل",
  legalDisclaimer: "ليست استشارة طبية",
  darkMode: "الوضع الداكن",
  lightMode: "الوضع الفاتح",
  language: "اللغة",
  loading: "جاري التحميل...",
  searching: "جاري البحث...",
  errorTitle: "حدث خطأ",
  errorRetry: "إعادة المحاولة",
  networkError: "خطأ في الشبكة. يرجى التحقق من اتصالك بالإنترنت.",
  allergens14: {
    gluten: "الغلوتين",
    milk: "الحليب",
    eggs: "البيض",
    peanuts: "الفول السوداني",
    treeNuts: "المكسرات",
    soy: "فول الصويا",
    fish: "السمك",
    crustaceans: "القشريات",
    celery: "الكرفس",
    mustard: "الخردل",
    sesame: "السمسم",
    sulphites: "الكبريتيات",
    lupin: "الترمس",
    molluscs: "الرخويات",
  },
};

const fi: Translations = {
  appTitle: "Allergeeni-skanneri",
  appSubtitle: "Löydä allergeenit elintarvikkeista välittömästi",
  scanner: "Skanneri",
  history: "Historia",
  allergens: "Allergeenit",
  scannerTitle: "Skannaa viivakoodi",
  scannerSubtitle: "Osoita kamera tuotteen viivakoodiin tai syötä se manuaalisesti",
  startCamera: "Käynnistä kamera",
  stopCamera: "Pysäytä kamera",
  cameraActive: "Kamera käytössä",
  manualSearch: "Manuaalinen haku",
  manualPlaceholder: "Syötä viivakoodin numero (esim. 3017620422003)",
  searchButton: "Hae",
  scanResult: "Skannauksen tulos",
  cameraPermissionDenied: "Kameran käyttöoikeus evätty",
  cameraPermissionInstructions: "Kameran käyttöoikeus vaaditaan. Napsauta lukko-kuvaketta (🔒) osoitepalkissa, aseta kameran käyttöoikeus 'Salli'-tilaan ja lataa sivu uudelleen.",
  cameraNotFound: "Kameraa ei löydy",
  cameraError: "Virhe kameran käynnistämisessä.",
  cameraLoading: "Kameran käynnistäminen...",
  initializingCamera: "Kameran alustaminen...",
  permissionDenied: "Kameran käyttöoikeus evätty",
  clickLockGrantPermission: "Napsauta lukko-kuvaketta 🔒 ja myönnä kameran käyttöoikeus.",
  pointCameraAtBarcode: "Osoita kamera viivakoodiin",
  retryCamera: "Yritä uudelleen",
  productFound: "Tuote löytyi",
  productNotFound: "Tuotetta ei löytynyt",
  productNotFoundDesc: "Tuotetta tällä viivakoodilla ei löytynyt Open Food Facts -tietokannasta.",
  ingredients: "Ainesosat",
  allergenInfo: "Allergeenien tiedot",
  brand: "Brändi",
  quantity: "Määrä",
  nutriscore: "Nutri-Score",
  noIngredients: "Ainesosatietoja ei saatavilla.",
  viewOnOpenFoodFacts: "Näytä Open Food Facts -sivustolla",
  present: "Sisältää",
  absent: "Vapaa",
  unknown: "Tuntematon",
  mayContain: "Saattaa sisältää",
  historyTitle: "Skannaushistoria",
  historyEmpty: "Ei skannausta",
  historyEmptyDesc: "Skannatut tuotteet näkyvät täällä.",
  clearHistory: "Tyhjennä historia",
  clearHistoryConfirm: "Kaikki skannaushistoria poistetaan. Oletko varma?",
  scannedAt: "Skannattu",
  viewProduct: "Näytä tuote",
  allergensTitle: "14 pääallergeenia",
  allergensSubtitle: "14 pakollista allergeeniryhmää EU-lainsäädännön mukaisesti.",
  legalTitle: "Oikeudellinen vastuuvapauslauseke",
  legalContent: "Tämä sovellus esittää tietoja Open Food Facts -tietokannasta. Tiedot on tarkoitettu vain tiedoksi eikä ne korvaa lääkärin neuvontaa.",
  legalAccept: "Ymmärrän ja hyväksyn",
  legalDisclaimer: "Ei lääkärin neuvontaa",
  darkMode: "Tumma tila",
  lightMode: "Vaalea tila",
  language: "Kieli",
  loading: "Ladataan...",
  searching: "Haetaan...",
  errorTitle: "Virhe ilmeni",
  errorRetry: "Yritä uudelleen",
  networkError: "Verkkovirhe. Tarkista internet-yhteytesi.",
  allergens14: {
    gluten: "Gluteeni",
    milk: "Maito",
    eggs: "Munat",
    peanuts: "Maapähkinät",
    treeNuts: "Pähkinät",
    soy: "Soija",
    fish: "Kala",
    crustaceans: "Äyriäiset",
    celery: "Selleri",
    mustard: "Sinappi",
    sesame: "Seesam",
    sulphites: "Sulfitit",
    lupin: "Lupiini",
    molluscs: "Nilviäiset",
  },
};

const sv: Translations = {
  appTitle: "Allergen-skanner",
  appSubtitle: "Upptäck omedelbar allergen i livsmedel",
  scanner: "Skanner",
  history: "Historia",
  allergens: "Allergener",
  scannerTitle: "Skanna streckkod",
  scannerSubtitle: "Rikta kameran mot en produktstreckkod eller ange den manuellt",
  startCamera: "Starta kamera",
  stopCamera: "Stoppa kamera",
  cameraActive: "Kamera aktiv",
  manualSearch: "Manuell sökning",
  manualPlaceholder: "Ange streckkodsnummer (t.ex. 3017620422003)",
  searchButton: "Sök",
  scanResult: "Skanningsresultat",
  cameraPermissionDenied: "Kamerabehörighet nekad",
  cameraPermissionInstructions: "Kameraåtkomst krävs. Klicka på låsikonen (🔒) i adressfältet, ställ in kamerabehörighet på 'Tillåt' och ladda om sidan.",
  cameraNotFound: "Kamera hittades inte",
  cameraError: "Ett fel uppstod vid start av kameran.",
  cameraLoading: "Startar kamera...",
  initializingCamera: "Initialiserar kamera...",
  permissionDenied: "Kamerabehörighet nekad",
  clickLockGrantPermission: "Klicka på låsikonen 🔒 och ge kamerabehörighet.",
  pointCameraAtBarcode: "Rikta kamera mot streckkod",
  retryCamera: "Försök igen",
  productFound: "Produkt hittad",
  productNotFound: "Produkt hittades inte",
  productNotFoundDesc: "Ingen produkt med denna streckkod hittades i Open Food Facts-databasen.",
  ingredients: "Ingredienser",
  allergenInfo: "Allergeninformation",
  brand: "Märke",
  quantity: "Mängd",
  nutriscore: "Nutri-Score",
  noIngredients: "Ingen ingrediensinformation tillgänglig.",
  viewOnOpenFoodFacts: "Visa på Open Food Facts",
  present: "Innehåller",
  absent: "Fri från",
  unknown: "Okänd",
  mayContain: "Kan innehålla",
  historyTitle: "Skanningshistorik",
  historyEmpty: "Inga skanningar än",
  historyEmptyDesc: "Skannade produkter visas här.",
  clearHistory: "Rensa historik",
  clearHistoryConfirm: "All skanningshistorik raderas. Är du säker?",
  scannedAt: "Skannad",
  viewProduct: "Visa produkt",
  allergensTitle: "14 huvudallergener",
  allergensSubtitle: "De 14 obligatoriska allergengrupperna enligt EU-lagstiftning.",
  legalTitle: "Juridisk ansvarsfriskrivning",
  legalContent: "Denna applikation presenterar information från Open Food Facts-databasen. Informationen tillhandahålls endast för informationsändamål och ersätter inte medicinsk rådgivning.",
  legalAccept: "Jag förstår och accepterar",
  legalDisclaimer: "Inte medicinsk rådgivning",
  darkMode: "Mörkt läge",
  lightMode: "Ljust läge",
  language: "Språk",
  loading: "Laddar...",
  searching: "Söker...",
  errorTitle: "Ett fel uppstod",
  errorRetry: "Försök igen",
  networkError: "Nätverksfel. Kontrollera din internetanslutning.",
  allergens14: {
    gluten: "Gluten",
    milk: "Mjölk",
    eggs: "Ägg",
    peanuts: "Jordnötter",
    treeNuts: "Trädnötter",
    soy: "Soja",
    fish: "Fisk",
    crustaceans: "Kräftdjur",
    celery: "Selleri",
    mustard: "Senap",
    sesame: "Sesam",
    sulphites: "Sulfiter",
    lupin: "Lupin",
    molluscs: "Blötdjur",
  },
};

export const TRANSLATIONS: Record<Language, Translations> = { tr, en };

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: Translations;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguageState] = useState<Language>(() => {
    const stored = localStorage.getItem("allergen-scanner-lang");
    if (stored === "tr" || stored === "en") return stored;
    const browserLang = navigator.language.toLowerCase();
    return browserLang.startsWith("tr") ? "tr" : "en";
  });

  const setLanguage = useCallback((lang: Language) => {
    setLanguageState(lang);
    localStorage.setItem("allergen-scanner-lang", lang);
  }, []);

  const t = TRANSLATIONS[language];

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error("useLanguage must be used within LanguageProvider");
  return ctx;
}
