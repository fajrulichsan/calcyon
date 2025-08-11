import {
  Bot,
  Lightbulb,
  Target,
  TrendingUp,
  Image,
  BookOpen,
  Calculator,
  CheckCircle,
  Eye,
  Search

} from "lucide-react";

export interface LearningContent {
  type: "bot";
  message: string;
  icon: React.ComponentType<any>;
  delay: number;
  hasImage?: boolean;
  imageUrl?: string;
  hasMath?: boolean;
  hasAnswerButton?: boolean; 
  mathContent?: string;
  correctionData?: any
}

const learningContent: LearningContent[] = [
  {
    type: 'bot',
    message: 'Hai! Saya Calcyon, asisten AI untuk belajar kalkulus. Hari ini kita akan membahas topik yang sangat menarik: **Kemonotonan dan Kecekungan**! 📈📊',
    icon: Bot,
    delay: 1000
  },
  {
    type: 'bot',
    message: '**Pengantar** 📚\n\nKita ingin mengetahui di mana fungsi **naik dan turun** berdasarkan tanda dari turunan pertama **f\'(x)**.',
    icon: Lightbulb,
    delay: 1500
  },
  {
    type: 'bot',
    message: '**KEMONOTONAN** 📈\n\n**Definisi:**\n🔹 Fungsi **naik** pada interval I jika f\'(x) > 0 untuk semua x∈I.\n🔹 Fungsi **turun** pada interval I jika f\'(x) < 0 untuk semua x∈I.\n🔹 Fungsi disebut **monoton murni** jika konsisten naik/turun.',
    icon: TrendingUp,
    delay: 1200
  },
  {
    type: 'bot',
    message: '**Teorema Kemonotonan:**\n\nJika f kontinu dan terdiferensiasi pada interval III, maka:\n🔹 Jika f\'(x) > 0 untuk semua x∈I → f **naik**\n🔹 Jika f\'(x) < 0 untuk semua x∈I → f **turun**',
    icon: BookOpen,
    delay: 2000
  },
  {
    type: 'bot',
    message: '**CONTOH SOAL KEMONOTONAN** 🧮\n\n**Soal:** Jika f(x) = x³ - 3x² + 2, maka:',
    icon: Calculator,
    delay: 1200,
    hasMath: true,
    mathContent: `
      <div class="bg-blue-50 p-4 rounded-lg border-l-4 border-blue-500">
        <div class="text-center">
          <div class="text-xl font-mono text-blue-700">
            f(x) = x³ - 3x² + 2
          </div>
          <div class="text-sm text-blue-600 mt-2">
            f'(x) = 3x² - 6x
          </div>
        </div>
      </div>
    `
  },
  {
    type: 'bot',
    message: '**PENYELESAIAN:**\n\n**Langkah 1: Cari Titik Stasioner**\n\nSet f\'(x) = 0: 3x² - 6x = 0',
    icon: Target,
    delay: 1500,
    hasMath: true,
    mathContent: `
      <div class="bg-green-50 p-4 rounded-lg border-l-4 border-green-500">
        <div class="text-center">
          <div class="text-lg font-mono text-green-700">
            3x(x - 2) = 0
          </div>
          <div class="text-sm text-green-600 mt-2">
            Solusi: x = 0 dan x = 2
          </div>
        </div>
      </div>
    `
  },
  {
    type: 'bot',
    message: 'Mari kita lihat visualisasi grafik fungsi ini:',
    icon: Image,
    delay: 1000,
    hasImage: true,
    imageUrl: '/monoton.jpg'
  },
  {
    type: 'bot',
    message: '**Langkah 2: Analisis Tanda f\'(x)**\n\n• Untuk x < 0: f\'(x) > 0 (fungsi **naik**)\n• Untuk 0 < x < 2: f\'(x) < 0 (fungsi **turun**)\n• Untuk x > 2: f\'(x) > 0 (fungsi **naik**)',
    icon: TrendingUp,
    delay: 1800,
    hasMath: true,
    mathContent: `
      <div class="bg-purple-50 p-4 rounded-lg border-l-4 border-purple-500">
        <div class="text-center">
          <div class="text-lg font-semibold text-purple-700">
            Kesimpulan Kemonotonan
          </div>
          <div class="text-sm text-purple-600 mt-2">
            Naik: (-∞, 0) ∪ (2, ∞) | Turun: (0, 2)
          </div>
        </div>
      </div>
    `
  },
  {
    type: 'bot',
    message: '**KECEKUNGAN (Konkavitas)** 🔄\n\n**Menjelaskan arah kelengkungan grafik** berdasarkan turunan kedua **f\'\'(x)**:',
    icon: Calculator,
    delay: 1500
  },
  {
    type: 'bot',
    message: '• Jika f\'\'(x) > 0, grafik **cekung ke atas** (smile 😊)\n• Jika f\'\'(x) < 0, grafik **cekung ke bawah** (frown 😞)',
    icon: Target,
    delay: 1800,
    hasMath: true,
    mathContent: `
      <div class="bg-yellow-50 p-4 rounded-lg border-l-4 border-yellow-500">
        <div class="text-center">
          <div class="text-lg font-semibold text-yellow-700">
            f''(x) > 0 → cekung ke atas
          </div>
          <div class="text-lg font-semibold text-yellow-700">
            f''(x) < 0 → cekung ke bawah
          </div>
        </div>
      </div>
    `
  },
  {
    type: 'bot',
    message: '**Teorema Kecekungan:**\n\nJika f terdiferensiasi dua kali di interval III, maka:\n🔹 f\'\'(x) > 0 → cekung ke atas\n🔹 f\'\'(x) < 0 → cekung ke bawah',
    icon: BookOpen,
    delay: 1800
  },
  {
    type: 'bot',
    message: '🔴 **Titik Belok (Infleksi):**\n\nTitik di mana f\'\'(x) = 0 dan terjadi perubahan kecekungan.',
    icon: Target,
    delay: 1500,
    hasMath: true,
    mathContent: `
      <div class="bg-red-50 p-4 rounded-lg border-l-4 border-red-500">
        <div class="text-center">
          <div class="text-lg font-semibold text-red-700">
            Titik Belok: f''(x) = 0
          </div>
          <div class="text-sm text-red-600 mt-2">
            Perubahan dari cekung ke atas → cekung ke bawah (atau sebaliknya)
          </div>
        </div>
      </div>
    `
  },
  {
    type: 'bot',
    message: 'Luar biasa! Anda telah menguasai **konsep kemonotonan dan kecekungan**. Sekarang Anda bisa menganalisis perilaku fungsi secara menyeluruh dan membuat sketsa grafik yang akurat! 🎯📈\n\nSiap untuk **tantangan soal** berikutnya? 🚀',
    icon: CheckCircle,
    delay: 2500
  },
  {
    type: 'bot',
    message: '**LATIHAN SOAL BARU** 🎯\n\nMari kita latihan dengan soal yang lebih menantang! Kita akan menganalisis fungsi berikut secara menyeluruh.',
    icon: Bot,
    delay: 1000
  },
  {
    type: 'bot',
    message: '**SOAL LATIHAN** 📝\n\nTentukan **interval naik/turun**, **cekung ke atas/ke bawah**, serta **titik belok** dari fungsi berikut:',
    icon: Calculator,
    delay: 1200,
    hasMath: true,
    mathContent: `
      <div class="bg-indigo-50 p-4 rounded-lg border-l-4 border-indigo-500">
        <div class="text-center">
          <div class="text-2xl font-mono text-indigo-700">
            f(x) = ⅓x³ - x² - 3x + 4
          </div>
        </div>
      </div>
    `
  },
  {
    type: 'bot',
    message: '**STRATEGI PENYELESAIAN** 📋\n\n**Langkah-langkah yang akan kita ikuti:**\n1️⃣ Cari turunan pertama f\'(x)\n2️⃣ Tentukan titik kritis\n3️⃣ Analisis tanda f\'(x) untuk interval naik/turun\n4️⃣ Cari turunan kedua f\'\'(x)\n5️⃣ Tentukan kecekungan dan titik belok',
    icon: Target,
    delay: 1500
  },
  {
    type: 'bot',
    message: '**LANGKAH 1: Turunan Pertama** 🔍\n\nMari kita hitung turunan pertama dari f(x):',
    icon: Calculator,
    delay: 1200,
    hasMath: true,
    mathContent: `
      <div class="bg-blue-50 p-4 rounded-lg border-l-4 border-blue-500">
        <div class="text-center">
          <div class="text-lg font-mono text-blue-700">
            f(x) = ⅓x³ - x² - 3x + 4
          </div>
          <div class="text-xl font-mono text-blue-700 mt-3">
            f'(x) = x² - 2x - 3
          </div>
          <div class="text-sm text-blue-600 mt-2">
            Turunan dari setiap suku menggunakan aturan pangkat
          </div>
        </div>
      </div>
    `
  },
  {
    type: 'bot',
    message: '**LANGKAH 2: Titik Kritis** 🎯\n\nCari nilai x dimana f\'(x) = 0 dengan memfaktorkan:',
    icon: Search,
    delay: 1400,
    hasMath: true,
    mathContent: `
      <div class="bg-green-50 p-4 rounded-lg border-l-4 border-green-500">
        <div class="text-center">
          <div class="text-xl font-mono text-green-700">
            f'(x) = x^2 - 2x - 3 = (x - 3)(x + 1)
          </div>
          <div class="text-lg text-green-700 mt-3">
            f'(x) = 0 → x = -1 atau x = 3
          </div>
          <div class="text-sm text-green-600 mt-2">
            Titik kritis: x = -1 dan x = 3
          </div>
        </div>
      </div>
    `
  },
  {
    type: 'bot',
    message: '**LANGKAH 3: Analisis Tanda f\'(x)** 📊\n\nSekarang kita uji tanda f\'(x) pada setiap interval:',
    icon: Eye,
    delay: 1600,
    hasMath: true,
    mathContent: `
      <div class="bg-purple-50 p-4 rounded-lg border-l-4 border-purple-500">
        <div class="overflow-x-auto">
          <table class="min-w-full text-sm">
            <thead>
              <tr class="bg-purple-100">
                <th class="px-3 py-2 text-left">Interval</th>
                <th class="px-3 py-2 text-left">Uji Titik</th>
                <th class="px-3 py-2 text-left">Tanda f'(x)</th>
                <th class="px-3 py-2 text-left">Kesimpulan</th>
              </tr>
            </thead>
            <tbody>
              <tr><td class="px-3 py-1">x &lt; -1</td><td class="px-3 py-1">x = -2</td><td class="px-3 py-1">(-)(−) = +</td><td class="px-3 py-1 text-green-600 font-semibold">Naik ⬆️</td></tr>
              <tr><td class="px-3 py-1">-1 &lt; x &lt; 3</td><td class="px-3 py-1">x = 0</td><td class="px-3 py-1">(−)(+) = −</td><td class="px-3 py-1 text-red-600 font-semibold">Turun ⬇️</td></tr>
              <tr><td class="px-3 py-1">x &gt; 3</td><td class="px-3 py-1">x = 4</td><td class="px-3 py-1">(+)(+) = +</td><td class="px-3 py-1 text-green-600 font-semibold">Naik ⬆️</td></tr>
            </tbody>
          </table>
        </div>
      </div>
    `
  },
  {
    type: 'bot',
    message: '**LANGKAH 4: Turunan Kedua** 🔢\n\nUntuk menentukan kecekungan, kita perlu f\'\'(x):',
    icon: Calculator,
    delay: 1300,
    hasMath: true,
    mathContent: `
      <div class="bg-orange-50 p-4 rounded-lg border-l-4 border-orange-500">
        <div class="text-center">
          <div class="text-lg font-mono text-orange-700">
            f'(x) = x^2 - 2x - 3
          </div>
          <div class="text-xl font-mono text-orange-700 mt-3">
            f''(x) = 2x - 2 = 2(x - 1)
          </div>
          <div class="text-sm text-orange-600 mt-2">
            f''(x) = 0 → x = 1 (kandidat titik belok)
          </div>
        </div>
      </div>
    `
  },
  {
    type: 'bot',
    message: '**LANGKAH 5: Analisis Kecekungan** 🔄\n\nUji tanda f\'\'(x) untuk menentukan kecekungan:',
    icon: TrendingUp,
    delay: 1500,
    hasMath: true,
    mathContent: `
      <div class="bg-yellow-50 p-4 rounded-lg border-l-4 border-yellow-500">
        <div class="overflow-x-auto">
          <table class="min-w-full text-sm">
            <thead>
              <tr class="bg-yellow-100">
                <th class="px-3 py-2 text-left">Interval</th>
                <th class="px-3 py-2 text-left">Uji Titik</th>
                <th class="px-3 py-2 text-left">f''(x)</th>
                <th class="px-3 py-2 text-left">Kecekungan</th>
              </tr>
            </thead>
            <tbody>
              <tr><td class="px-3 py-1">x &lt; 1</td><td class="px-3 py-1">x = 0</td><td class="px-3 py-1">-2 &lt; 0</td><td class="px-3 py-1 text-blue-600 font-semibold">Cekung ke bawah 😞</td></tr>
              <tr><td class="px-3 py-1">x &gt; 1</td><td class="px-3 py-1">x = 2</td><td class="px-3 py-1">+2 &gt; 0</td><td class="px-3 py-1 text-green-600 font-semibold">Cekung ke atas 😊</td></tr>
            </tbody>
          </table>
        </div>
      </div>
    `
  },
  {
    type: 'bot',
    message: '**MENENTUKAN TITIK BELOK** 🎪\n\nKarena f\'\'(x) berubah tanda di x = 1, maka terdapat titik belok:',
    icon: Target,
    delay: 1400,
    hasMath: true,
    mathContent: `
      <div class="bg-red-50 p-4 rounded-lg border-l-4 border-red-500">
        <div class="text-center">
          <div class="text-lg text-red-700">
            Koordinat titik belok: (1, f(1))
          </div>
          <div class="text-xl font-mono text-red-700 mt-3">
            f(1) = ⅓(1)³ - (1)² - 3(1) + 4
          </div>
          <div class="text-xl font-mono text-red-700">
            f(1) = ⅓ - 1 - 3 + 4 = ⅓
          </div>
          <div class="text-lg text-red-700 mt-2 font-semibold">
            Titik belok: (1, ⅓)
          </div>
        </div>
      </div>
    `
  },
  {
    type: 'bot',
    message: '**RINGKASAN HASIL ANALISIS** 📋\n\nBerikut adalah rangkuman lengkap dari analisis fungsi:',
    icon: BookOpen,
    delay: 1800,
    hasMath: true,
    mathContent: `
      <div class="bg-gradient-to-r from-blue-50 to-green-50 p-6 rounded-lg border-2 border-blue-300">
        <div class="text-center mb-4">
          <div class="text-xl font-bold text-gray-800">
            ANALISIS LENGKAP f(x) = ⅓x³ - x² - 3x + 4
          </div>
        </div>
        <div class="overflow-x-auto">
          <table class="min-w-full text-sm">
            <thead>
              <tr class="bg-blue-100">
                <th class="px-4 py-2 text-left font-semibold">Analisis</th>
                <th class="px-4 py-2 text-left font-semibold">Hasil</th>
              </tr>
            </thead>
            <tbody>
              <tr class="border-b"><td class="px-4 py-2 font-medium text-green-700">Interval Naik</td><td class="px-4 py-2">(-∞, -1) ∪ (3, ∞)</td></tr>
              <tr class="border-b"><td class="px-4 py-2 font-medium text-red-700">Interval Turun</td><td class="px-4 py-2">(-1, 3)</td></tr>
              <tr class="border-b"><td class="px-4 py-2 font-medium text-blue-700">Cekung ke Bawah</td><td class="px-4 py-2">(-∞, 1)</td></tr>
              <tr class="border-b"><td class="px-4 py-2 font-medium text-purple-700">Cekung ke Atas</td><td class="px-4 py-2">(1, ∞)</td></tr>
              <tr class="border-b"><td class="px-4 py-2 font-medium text-orange-700">Titik Belok</td><td class="px-4 py-2">(1, ⅓)</td></tr>
            </tbody>
          </table>
        </div>
      </div>
    `
  },
  {
    type: 'bot',
    message: '**VISUALISASI KONSEP** 📈\n\nBayangkan grafik fungsi ini:\n• **Naik** dari kiri hingga x = -1 (maksimum lokal)\n• **Turun** dari x = -1 hingga x = 3 (minimum lokal)\n• **Naik** lagi dari x = 3 ke kanan\n• **Titik belok** di x = 1 mengubah kecekungan',
    icon: Image,
    delay: 2000
  },
  {
    type: 'bot',
    message: '🎉 **SELAMAT!** Anda telah berhasil menyelesaikan analisis lengkap kemonotonan dan kecekungan!\n\n**Yang telah Anda kuasai:**\n✅ Mencari turunan pertama dan kedua\n✅ Menentukan titik kritis\n✅ Menganalisis interval naik/turun\n✅ Menganalisis kecekungan\n✅ Menemukan titik belok\n\n**Siap untuk tantangan berikutnya?** 🚀',
    icon: CheckCircle,
    delay: 2500
  },
  {
    type: 'bot',
    message: 'Sekarang saatnya **LATIHAN KEMONOTONAN**! 📝✨ Mari kita praktikkan konsep naik dan turun fungsi yang sudah kita pelajari dengan soal berikut:',
    icon: Bot,
    delay: 1500
  },
  {
    type: 'bot',
    message: '**LATIHAN SOAL KEMONOTONAN** 🧮\n\n**Soal:** Gunakan teorema kemonotonan untuk mencari di mana fungsi f(z) = z⁴ - 4z³ naik dan turun!',
    icon: Calculator,
    delay: 1800,
    hasMath: true,
    mathContent: `
      <div class="bg-indigo-50 p-4 rounded-lg border-l-4 border-indigo-500">
        <div class="text-center">
          <div class="text-xl font-mono text-indigo-700">
            f(z) = z⁴ - 4z³
          </div>
          <div class="text-sm text-indigo-600 mt-2">
            Tentukan interval naik dan turun menggunakan teorema kemonotonan
          </div>
        </div>
      </div>
    `
  },
  {
    type: 'bot',
    message: 'Mari kita selesaikan **langkah demi langkah**! Klik tombol **JAWAB** pada setiap step untuk melihat penyelesaiannya. 🎯',
    icon: Bot,
    delay: 1200
  },
  {
    type: 'bot',
    message: '**STEP 1** 🎯\n\n**Refleksi Konseptual:**\n\nApa informasi yang kamu butuhkan untuk menentukan kenaikan atau penurunan fungsi?\n\nApa pola umum yang kamu lihat pada fungsi berbentuk polynomial?',
    icon: Lightbulb,
    delay: 1500,
    hasAnswerButton: true,
    correctionData: {
      soal: "Gunakan teorema kemonotonan untuk mencari di mana fungsi f(z) = z⁴ - 4z³ naik dan turun!",
      tahap: "Apa informasi yang kamu butuhkan untuk menentukan kenaikan atau penurunan fungsi? Apa pola umum yang kamu lihat pada fungsi berbentuk polynomial?",
      kunciJawabanFile: "https://ztxuemfkctluybbmkrzi.supabase.co/storage/v1/object/public/calcyon/chatbot/1754920324225-hz0vza69sh.png",
      materi: "Kemonotonan dan Kecekungan",
      no: 1
    }
  },
  {
    type: 'bot',
    message: '**STEP 2** 📍\n\n**Pemahaman Pola:**\n\nApa pola umum yang kamu lihat pada fungsi berbentuk polynomial? Apa yang biasa terjadi pada tanda dari turunan pertama?',
    icon: Target,
    delay: 1500,
    hasAnswerButton: true,
    correctionData: {
      soal: "Gunakan teorema kemonotonan untuk mencari di mana fungsi f(z) = z⁴ - 4z³ naik dan turun!",
      tahap: "Apa pola umum yang kamu lihat pada fungsi berbentuk polynomial? Apa yang biasa terjadi pada tanda dari turunan pertama?",
      kunciJawabanFile: "https://ztxuemfkctluybbmkrzi.supabase.co/storage/v1/object/public/calcyon/chatbot/1754920500768-stwe7dqy1mm.png",
      materi: "Kemonotonan dan Kecekungan",
      no: 2
    }
  },
  {
    type: 'bot',
    message: '**STEP 3** 🔍\n\n**Aplikasi Praktis:**\n\nTurunkan fungsi tersebut! Faktorkan turunan pertama untuk menemukan titik-titik penting!',
    icon: Calculator,
    delay: 1800,
    hasAnswerButton: true,
    correctionData: {
      soal: "Gunakan teorema kemonotonan untuk mencari di mana fungsi f(z) = z⁴ - 4z³ naik dan turun!",
      tahap: "Turunkan fungsi tersebut! Faktorkan turunan pertama untuk menemukan titik-titik penting!",
      kunciJawabanFile: "https://ztxuemfkctluybbmkrzi.supabase.co/storage/v1/object/public/calcyon/chatbot/1754920536223-l034mhhuy7l.png",
      materi: "Kemonotonan dan Kecekungan",
      no: 3
    }
  },
  {
    type: 'bot',
    message: '**STEP 4** 🎯\n\n**Sintesis dan Kesimpulan:**\n\nBuat langkah-langkah sistematis untuk menentukan interval naik dan turun! Gunakan tabel tanda atau uji titik.',
    icon: TrendingUp,
    delay: 2000,
    hasAnswerButton: true,
    correctionData: {
      soal: "Gunakan teorema kemonotonan untuk mencari di mana fungsi f(z) = z⁴ - 4z³ naik dan turun!",
      tahap: "Buat langkah-langkah sistematis untuk menentukan interval naik dan turun! Gunakan tabel tanda atau uji titik.",
      kunciJawabanFile: "https://ztxuemfkctluybbmkrzi.supabase.co/storage/v1/object/public/calcyon/chatbot/1754920554088-iaceowes5lf.png",
      materi: "Kemonotonan dan Kecekungan",
      no: 4
    }
  },
  {
    type: 'bot',
    message: '🎉 **EXCELLENT!** Anda telah berhasil menyelesaikan latihan kemonotonan!\n\n**Yang telah Anda kuasai:**\n✅ Menggunakan teorema kemonotonan\n✅ Mencari turunan pertama fungsi polynomial\n✅ Memfaktorkan dan menemukan titik kritis\n✅ Menganalisis tanda turunan pada interval\n✅ Menentukan interval naik dan turun\n\n**Siap untuk tantangan berikutnya?** 🚀',
    icon: CheckCircle,
    delay: 2500
  }
];

export default learningContent;