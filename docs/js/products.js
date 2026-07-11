const products = [
  {
    id: "lumina-headphones",
    name: "Lumina Aura Pro ANC",
    price: 3499000,
    category: "audio",
    image: "assets/lumina-headphones.jpg",
    description: "Headphone wireless premium dengan Active Noise Cancelling tingkat lanjut, driver audio resolusi tinggi, dan kenyamanan mewah untuk penggunaan sepanjang hari.",
    rating: 4.9,
    reviews: 124,
    features: [
      "Active Noise Cancellation (ANC) adaptif",
      "Daya tahan baterai hingga 40 jam dengan ANC aktif",
      "Koneksi Bluetooth 5.2 multipoint super stabil",
      "Driver dinamis 40mm yang disetel khusus untuk bass mendalam"
    ],
    variants: {
      colors: ["Midnight Black", "Platinum Silver", "Deep Navy"]
    }
  },
  {
    id: "chrono-watch",
    name: "Chrono Stealth Smartwatch",
    price: 4299000,
    category: "wearables",
    image: "assets/chrono-watch.jpg",
    description: "Smartwatch titanium tangguh dengan layar AMOLED selalu aktif, pemantauan kesehatan canggih, dan GPS dual-frekuensi presisi tinggi.",
    rating: 4.8,
    reviews: 89,
    features: [
      "Casing Titanium Grade Dirgantara dengan layar Safir",
      "Daya tahan baterai hingga 14 hari dalam mode normal",
      "Pemantau detak jantung, SpO2, dan kualitas tidur 24/7",
      "Ketahanan air hingga 50 meter (5 ATM)"
    ],
    variants: {
      colors: ["Stealth Black", "Titanium Gray", "Desert Gold"]
    }
  },
  {
    id: "aura-keyboard",
    name: "Aura Mechanical Keyboard",
    price: 2199000,
    category: "input",
    image: "assets/aura-keyboard.jpg",
    description: "Keyboard mekanis ringkas 75% dengan switch linier yang dilumasi sebelumnya, hot-swappable, peredam suara multi-layer, dan pencahayaan RGB dinamis.",
    rating: 4.7,
    reviews: 56,
    features: [
      "Layout ringkas 75% yang ergonomis",
      "Switch Linier Premium yang dilumasi pabrik (Pre-lubed)",
      "Koneksi Triple-Mode (Kabel, 2.4GHz Wireless, Bluetooth 5.0)",
      "Peredam suara gasket silicon & foam berdensitas tinggi"
    ],
    variants: {
      colors: ["Classic Carbon", "Ice White", "Cyber Neon"]
    }
  },
  {
    id: "nebula-lamp",
    name: "Nebula RGB Ambient Light",
    price: 899000,
    category: "lighting",
    image: "assets/nebula-lamp.jpg",
    description: "Lampu sudut LED pintar dengan sinkronisasi musik dinamis, jutaan spektrum warna RGB, dan kendali aplikasi pintar untuk pencahayaan ruangan yang imersif.",
    rating: 4.6,
    reviews: 142,
    features: [
      "Sinkronisasi musik real-time dengan mikrofon sensitif bawaan",
      "Lebih dari 16 juta kombinasi warna & ratusan efek dinamis",
      "Kendali jarak jauh menggunakan Aplikasi HP dan Remote control",
      "Desain hemat tempat dengan bahan aluminium premium"
    ],
    variants: {
      colors: ["Obsidian Black", "Arctic Silver"]
    }
  },
  {
    id: "prisma-mouse",
    name: "Prisma Precision Mouse",
    price: 1299000,
    category: "input",
    image: "assets/prisma-mouse.jpg",
    description: "Mouse nirkabel ergonomis yang dirancang khusus untuk produktivitas profesional dan gaming kasual dengan sensor optik 26K DPI super presisi.",
    rating: 4.7,
    reviews: 73,
    features: [
      "Sensor Optik PixArt 26,000 DPI ultra sensitif",
      "Konektivitas Wireless Razer HyperSpeed berlatensi rendah",
      "Daya tahan klik hingga 90 jiwa kali dengan Switch Optik",
      "Desain ergonomis ringan hanya 63 gram"
    ],
    variants: {
      colors: ["Chalk White", "Charcoal Black"]
    }
  },
  {
    id: "apex-charger",
    name: "Apex 100W GaN Fast Charger",
    price: 599000,
    category: "accessories",
    image: "assets/apex-charger.jpg",
    description: "Charger dinding berdaya tinggi 100W dengan teknologi Gallium Nitride (GaN) terbaru yang sangat ringkas dan dapat mengisi daya hingga 4 perangkat sekaligus.",
    rating: 4.9,
    reviews: 215,
    features: [
      "Teknologi GaN III mutakhir untuk pengisian dingin & cepat",
      "Output total 100W Max dengan Power Delivery 3.0 & QC 4.0+",
      "3 Port USB-C dan 1 Port USB-A untuk kompatibilitas universal",
      "Proteksi multi-keamanan terhadap over-current & over-voltage"
    ],
    variants: {
      colors: ["Matte Black", "Chalk White"]
    }
  },
  {
    id: "zenith-speaker",
    name: "Zenith 360 Wireless Speaker",
    price: 1799000,
    category: "audio",
    image: "assets/zenith-speaker.jpg",
    description: "Speaker nirkabel portabel dengan suara 360 derajat yang penuh, bass mendalam, dan desain tahan air untuk menemani aktivitas indoor maupun outdoor.",
    rating: 4.8,
    reviews: 98,
    features: [
      "Suara 360° dengan dual driver dan radiator pasif ganda",
      "Sertifikasi tahan air & debu IP67 untuk pemakaian luar ruang",
      "Daya tahan baterai hingga 24 jam pemutaran musik non-stop",
      "Mode pairing ganda (TWS) untuk suara stereo dari 2 unit"
    ],
    variants: {
      colors: ["Obsidian Black", "Sunset Orange", "Arctic White"]
    }
  },
  {
    id: "volt-powerbank",
    name: "Volt 20K Fast Power Bank",
    price: 749000,
    category: "accessories",
    image: "assets/volt-powerbank.jpg",
    description: "Power bank kapasitas besar 20.000mAh dengan pengisian cepat dua arah, cocok untuk mengisi daya laptop, ponsel, dan perangkat lain saat bepergian.",
    rating: 4.7,
    reviews: 61,
    features: [
      "Kapasitas besar 20.000mAh untuk beberapa kali pengisian penuh",
      "Fast Charging dua arah dengan Power Delivery 3.0 65W",
      "Indikator LED digital untuk sisa daya yang presisi",
      "Desain ramping dengan casing anti-slip tahan benturan"
    ],
    variants: {
      colors: ["Matte Black", "Cool Gray"]
    }
  }
];

// Export if module environment, else keep global for browser scripts
if (typeof module !== "undefined" && module.exports) {
  module.exports = products;
}
