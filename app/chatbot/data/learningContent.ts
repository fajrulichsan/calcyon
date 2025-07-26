import {
    Bot,
    Lightbulb,
    Target,
    TrendingUp,
    Image,
    HelpCircle,
    BookOpen,
    FileText,
    Calculator,
    Zap,
    CheckCircle,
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
    // {
    //     type: "bot",
    //     message:
    //         "Hai! Saya Calcyon, asisten AI untuk belajar kalkulus. Hari ini kita akan membahas topik yang sangat penting: **Maksimum dan Minimum**! 🎯",
    //     icon: Bot,
    //     delay: 1000,
    // },
    // {
    //     type: "bot",
    //     message:
    //         "**Pengantar** 📚\n\nDalam kehidupan sehari-hari, kita sering mencari **nilai terbaik** dalam situasi tertentu.",
    //     icon: Lightbulb,
    //     delay: 1500,
    // },
    // {
    //     type: "bot",
    //     message:
    //         "Misalnya:\n• Petani mencari kombinasi tanaman yang menghasilkan **keuntungan maksimum**\n• Pabrik ingin meminimalkan **harga produksi**\n• Dokter ingin menentukan **dosis minimum** obat yang tetap efektif",
    //     icon: Target,
    //     delay: 1200,
    // },
    // {
    //     type: "bot",
    //     message:
    //         "Untuk itu, kita perlu mengetahui **kapan dan di mana suatu fungsi mencapai nilai maksimum atau minimum**.",
    //     icon: TrendingUp,
    //     delay: 1200,
    // },
    // {
    //     type: "bot",
    //     message:
    //         "Mari kita lihat visualisasi grafik fungsi yang menunjukkan nilai maksimum dan minimum:",
    //     icon: Image,
    //     delay: 1000,
    //     hasImage: true,
    //     imageUrl: "/max-min-1.jpg",
    // },
    // {
    //     type: "bot",
    //     message:
    //         "Misalkan kita diberikan suatu fungsi **f(x)** dan daerah asal **S** (lihat Gambar 1). Sekarang kita memiliki **3 pertanyaan**:",
    //     icon: HelpCircle,
    //     delay: 1500,
    // },
    // {
    //     type: "bot",
    //     message:
    //         "**1️⃣ Apakah** f(x) memiliki nilai maksimum dan minimum?\n\n**2️⃣ Jika ya**, di mana nilai-nilai tersebut dicapai?\n\n**3️⃣ Bagaimana** cara menemukannya?",
    //     icon: Target,
    //     delay: 2000,
    // },
    // {
    //     type: "bot",
    //     message:
    //         "Menjawab ketiga pertanyaan tersebut merupakan **sasaran utama** subbab ini. Kita mulai dengan memperkenalkan **kosakata yang tepat**.",
    //     icon: BookOpen,
    //     delay: 1800,
    // },
    // {
    //     type: "bot",
    //     message:
    //         "**DEFINISI** 📖\n\nMisalkan **S** adalah daerah asal dari fungsi **f**, dan **c ∈ S**.",
    //     icon: FileText,
    //     delay: 1000,
    // },
    // {
    //     type: "bot",
    //     message: "**f(c)** adalah **nilai maksimum** di S jika:",
    //     icon: Calculator,
    //     delay: 1200,
    //     hasMath: true,
    //     mathContent: `
    //     <div class="bg-red-50 p-4 rounded-lg border-l-4 border-red-500">
    //       <div class="text-center">
    //         <div class="text-xl font-mono text-red-700">
    //           f(c) ≥ f(x) untuk semua x ∈ S
    //         </div>
    //       </div>
    //     </div>
    //   `,
    // },
    // {
    //     type: "bot",
    //     message: "**f(c)** adalah **nilai minimum** di S jika:",
    //     icon: Calculator,
    //     delay: 1200,
    //     hasMath: true,
    //     mathContent: `
    //     <div class="bg-green-50 p-4 rounded-lg border-l-4 border-green-500">
    //       <div class="text-center">
    //         <div class="text-xl font-mono text-green-700">
    //           f(c) ≤ f(x) untuk semua x ∈ S
    //         </div>
    //       </div>
    //     </div>
    //   `,
    // },
    // {
    //     type: "bot",
    //     message:
    //         "**Jika memenuhi salah satu**, maka **f(c)** disebut **nilai ekstrem**.",
    //     icon: Zap,
    //     delay: 1500,
    //     hasMath: true,
    //     mathContent: `
    //     <div class="bg-purple-50 p-4 rounded-lg border-l-4 border-purple-500">
    //       <div class="text-center">
    //         <div class="text-lg font-semibold text-purple-700">
    //           f(c) = nilai ekstrem
    //         </div>
    //         <div class="text-sm text-purple-600 mt-2">
    //           (maksimum atau minimum)
    //         </div>
    //       </div>
    //     </div>
    //   `,
    // },
    // {
    //     type: "bot",
    //     message:
    //         "**Fungsi yang ingin kita maksimumkan atau minimumkan** adalah **fungsi objektif**.",
    //     icon: Target,
    //     delay: 1800,
    //     hasMath: true,
    //     mathContent: `
    //     <div class="bg-blue-50 p-4 rounded-lg border-l-4 border-blue-500">
    //       <div class="text-center">
    //         <div class="text-lg font-semibold text-blue-700">
    //           Fungsi Objektif
    //         </div>
    //         <div class="text-sm text-blue-600 mt-2">
    //           Fungsi yang akan dioptimalkan (dimaksimumkan atau diminimumkan)
    //         </div>
    //       </div>
    //     </div>
    //   `,
    // },
    // {
    //     type: "bot",
    //     message:
    //         "**Ringkasan Konsep** 📝\n\n✅ **Nilai maksimum**: f(c) ≥ f(x) untuk semua x ∈ S\n✅ **Nilai minimum**: f(c) ≤ f(x) untuk semua x ∈ S\n✅ **Nilai ekstrem**: maksimum atau minimum\n✅ **Fungsi objektif**: fungsi yang dioptimalkan",
    //     icon: CheckCircle,
    //     delay: 2500,
    // },
    // {
    //     type: "bot",
    //     message:
    //         "Bagus! Kita telah memahami **definisi dasar** nilai maksimum dan minimum. Sekarang mari kita lanjutkan ke **Teorema Keberadaan Maks-Min**! 📊",
    //     icon: CheckCircle,
    //     delay: 2500,
    // },
    // {
    //     type: "bot",
    //     message:
    //         "**TEOREMA A** 🔢\n\n**Jika f kontinu pada interval tertutup [a, b], maka f memiliki nilai maksimum dan nilai minimum di sana.**",
    //     icon: BookOpen,
    //     delay: 1800,
    //     hasMath: true,
    //     mathContent: `
    //     <div class="bg-amber-50 p-4 rounded-lg border-l-4 border-amber-500">
    //       <div class="text-center">
    //         <div class="text-lg font-semibold text-amber-700">
    //           Teorema Keberadaan Maks-Min
    //         </div>
    //         <div class="text-sm text-amber-600 mt-2">
    //           Fungsi kontinu pada interval tertutup [a, b] selalu memiliki nilai maksimum dan minimum
    //         </div>
    //       </div>
    //     </div>
    //   `,
    // },
    // {
    //     type: "bot",
    //     message:
    //         "**Perhatikan kata-kata kunci dalam teorema A:**\n\n🔑 **f** harus **kontinu**\n🔑 **Himpunan S** harus berupa **interval tertutup**",
    //     icon: Lightbulb,
    //     delay: 1500,
    // },
    // {
    //     type: "bot",
    //     message:
    //         "**Pertanyaan penting:** Di mana terjadinya nilai-nilai ekstrim? **Titik Kritis**!",
    //     icon: HelpCircle,
    //     delay: 1200,
    // },
    // {
    //     type: "bot",
    //     message:
    //         "**Nilai maksimum atau minimum sering terjadi di:**\n\n1️⃣ **Titik ujung interval**\n2️⃣ **Titik stasioner**: f'(c) = 0\n3️⃣ **Titik singular**: turunan tidak ada di titik itu",
    //     icon: Target,
    //     delay: 2000,
    // },
    // {
    //     type: "bot",
    //     message: "Mari kita lihat visualisasi dari ketiga jenis titik ini:",
    //     icon: Image,
    //     delay: 1000,
    //     hasImage: true,
    //     imageUrl: "/max-min-2.jpg",
    // },
    // {
    //     type: "bot",
    //     message:
    //         "**TEOREMA B - TITIK KRITIS** 🎯\n\n**Misalkan f didefinisikan pada interval I yang memuat titik c. Jika f(c) adalah nilai ekstrim, maka c haruslah berupa suatu titik kritis.**",
    //     icon: Calculator,
    //     delay: 2000,
    //     hasMath: true,
    //     mathContent: `
    //     <div class="bg-red-50 p-4 rounded-lg border-l-4 border-red-500">
    //       <div class="text-center">
    //         <div class="text-lg font-semibold text-red-700">
    //           Teorema Titik Kritis
    //         </div>
    //         <div class="text-sm text-red-600 mt-2">
    //           Setiap nilai ekstrim terjadi di titik kritis
    //         </div>
    //       </div>
    //     </div>
    //   `,
    // },
    // {
    //     type: "bot",
    //     message:
    //         "**Dengan kata lain, c adalah salah satu dari:**\n\n• **Titik ujung** dari I\n• **Titik stasioner** dari f; yakni titik di mana f'(c) = 0, atau\n• **Titik singular** dari f; yakni titik di mana f'(c) tidak ada",
    //     icon: Zap,
    //     delay: 2000,
    // },
    // {
    //     type: "bot",
    //     message:
    //         "**Langkah-langkah Mencari Nilai Ekstrim:**\n\n1️⃣ Tentukan **domain** fungsi\n2️⃣ Cari **titik kritis** (stasioner dan singular)\n3️⃣ Evaluasi fungsi di **titik kritis** dan **titik ujung**\n4️⃣ Bandingkan semua nilai untuk menentukan **maksimum** dan **minimum**",
    //     icon: CheckCircle,
    //     delay: 2500,
    // },
    // {
    //     type: "bot",
    //     message:
    //         "**Ringkasan Konsep Lanjutan** 📝\n\n✅ **Teorema A**: Fungsi kontinu pada [a,b] memiliki maks-min\n✅ **Titik Kritis**: Ujung interval, stasioner (f'=0), atau singular\n✅ **Teorema B**: Nilai ekstrim selalu terjadi di titik kritis\n✅ **Metode**: Evaluasi fungsi di semua titik kritis",
    //     icon: CheckCircle,
    //     delay: 2500,
    // },
    // {
    //     type: "bot",
    //     message:
    //         "Luar biasa! Sekarang kita sudah memahami **teorema fundamental** tentang keberadaan nilai maksimum dan minimum, serta **konsep titik kritis**. \n\nMari kita lihat **contoh soal** untuk menerapkan konsep-konsep ini! 📝",
    //     icon: CheckCircle,
    //     delay: 2500,
    // },
    // {
    //     type: "bot",
    //     message:
    //         "**CONTOH SOAL DAN PEMBAHASAN** 🧮\n\n**Soal:** Fungsi f(x) = -2x³ + 3x² pada interval [-½, 2]. Hitung titik kritis, nilai maksimum, dan nilai minimum.",
    //     icon: Calculator,
    //     delay: 1800,
    //     hasMath: true,
    //     mathContent: `
    //     <div class="bg-yellow-50 p-4 rounded-lg border-l-4 border-yellow-500">
    //       <div class="text-center">
    //         <div class="text-xl font-mono text-yellow-700">
    //           f(x) = -2x³ + 3x² pada interval [-½, 2]
    //         </div>
    //         <div class="text-sm text-yellow-600 mt-2">
    //           Tentukan titik kritis, nilai maksimum, dan nilai minimum
    //         </div>
    //       </div>
    //     </div>
    //   `,
    // },
    // {
    //     type: "bot",
    //     message:
    //         "**PENYELESAIAN:**\n\n**Langkah 1: Identifikasi Titik Ujung**\n• Titik ujung: x = -½, x = 2",
    //     icon: Target,
    //     delay: 1500,
    // },
    // {
    //     type: "bot",
    //     message:
    //         "**Langkah 2: Cari Titik Stasioner**\n\nTurunan: f'(x) = -6x² + 6x = 0",
    //     icon: Calculator,
    //     delay: 1200,
    //     hasMath: true,
    //     mathContent: `
    //     <div class="bg-blue-50 p-4 rounded-lg border-l-4 border-blue-500">
    //       <div class="text-center">
    //         <div class="text-lg font-mono text-blue-700">
    //           f'(x) = -6x² + 6x = 0
    //         </div>
    //         <div class="text-sm text-blue-600 mt-2">
    //           Faktorkan: x(-6x + 6) = 0
    //         </div>
    //       </div>
    //     </div>
    //   `,
    // },
    // {
    //     type: "bot",
    //     message:
    //         "**Penyelesaian persamaan:**\n\nx(-6x + 6) = 0\n\n**Solusi:** x = 0, x = 1",
    //     icon: Zap,
    //     delay: 1500,
    //     hasMath: true,
    //     mathContent: `
    //     <div class="bg-green-50 p-4 rounded-lg border-l-4 border-green-500">
    //       <div class="text-center">
    //         <div class="text-lg font-semibold text-green-700">
    //           Titik Stasioner: x = 0 dan x = 1
    //         </div>
    //       </div>
    //     </div>
    //   `,
    // },
    // {
    //     type: "bot",
    //     message:
    //         "**Langkah 3: Evaluasi Fungsi**\n\nHitung f(x) di semua titik kritis:",
    //     icon: Calculator,
    //     delay: 1200,
    //     hasMath: true,
    //     mathContent: `
    //     <div class="bg-purple-50 p-4 rounded-lg border-l-4 border-purple-500">
    //       <div class="space-y-2">
    //         <div class="text-lg font-mono text-purple-700">
    //           f(-½) = -2(-½)³ + 3(-½)² = ¼ + ¾ = 1
    //         </div>
    //         <div class="text-lg font-mono text-purple-700">
    //           f(0) = -2(0)³ + 3(0)² = 0
    //         </div>
    //         <div class="text-lg font-mono text-purple-700">
    //           f(1) = -2(1)³ + 3(1)² = -2 + 3 = 1
    //         </div>
    //         <div class="text-lg font-mono text-purple-700">
    //           f(2) = -2(2)³ + 3(2)² = -16 + 12 = -4
    //         </div>
    //       </div>
    //     </div>
    //   `,
    // },
    // {
    //     type: "bot",
    //     message: "**Langkah 4: Bandingkan Nilai**\n\nDari evaluasi di atas:",
    //     icon: TrendingUp,
    //     delay: 1500,
    //     hasMath: true,
    //     mathContent: `
    //     <div class="bg-gradient-to-r from-red-50 to-green-50 p-4 rounded-lg border-2 border-gray-300">
    //       <div class="grid grid-cols-2 gap-4">
    //         <div class="text-center">
    //           <div class="text-2xl font-bold text-red-600">MAKSIMUM</div>
    //           <div class="text-lg font-mono text-red-700">f(-½) = f(1) = 1</div>
    //           <div class="text-sm text-red-600">Terjadi di x = -½ dan x = 1</div>
    //         </div>
    //         <div class="text-center">
    //           <div class="text-2xl font-bold text-green-600">MINIMUM</div>
    //           <div class="text-lg font-mono text-green-700">f(2) = -4</div>
    //           <div class="text-sm text-green-600">Terjadi di x = 2</div>
    //         </div>
    //       </div>
    //     </div>
    //   `,
    // },
    // {
    //     type: "bot",
    //     message: "Mari kita lihat visualisasi grafik fungsi ini:",
    //     icon: Image,
    //     delay: 1000,
    //     hasImage: true,
    //     imageUrl: "/max-min-3.jpg",
    // },
    // {
    //     type: "bot",
    //     message:
    //         "**KESIMPULAN:**\n\n✅ **Nilai maksimum** adalah **1** (di x = -½ dan x = 1)\n✅ **Nilai minimum** adalah **-4** (di x = 2)\n✅ **Titik kritis** yang ditemukan: ujung interval dan titik stasioner\n✅ **Metode** evaluasi di semua titik kritis berhasil diterapkan",
    //     icon: CheckCircle,
    //     delay: 2500,
    // },
    // {
    //     type: "bot",
    //     message:
    //         "Sempurna! Kita telah berhasil menerapkan **teorema dan metode** yang dipelajari untuk menyelesaikan masalah optimasi konkret. \n\nSekarang Anda sudah siap untuk menghadapi **berbagai masalah optimasi** dalam kalkulus! 🎯🚀",
    //     icon: CheckCircle,
    //     delay: 2500,
    // },
    {
        type: "bot",
        message: "Sekarang saatnya **LATIHAN**! 📝✨ Mari kita praktikkan konsep maksimum dan minimum yang sudah kita pelajari dengan soal berikut:",
        icon: Bot,
        delay: 1500,
      },
      {
        type: "bot",
        message: "**LATIHAN SOAL** 🧮\n\n**Soal:** Carilah nilai maksimum dan minimum dari f(x) = x² - 4x + 4 pada interval [0, 5].",
        icon: Bot,
        delay: 1800,
        hasMath: true,
        mathContent: `
          <div class="bg-indigo-50 p-4 rounded-lg border-l-4 border-indigo-500">
            <div class="text-center">
              <div class="text-xl font-mono text-indigo-700">
                f(x) = x² - 4x + 4 pada interval [0, 5]
              </div>
              <div class="text-sm text-indigo-600 mt-2">
                Tentukan nilai maksimum dan minimum
              </div>
            </div>
          </div>
        `,
      },
      {
        type: "bot",
        message: "Mari kita selesaikan **langkah demi langkah**! Klik tombol **JAWAB** pada setiap step untuk melihat penyelesaiannya. 🎯",
        icon: Bot,
        delay: 1200,
      },
      {
        type: "bot",
        message: "**STEP 1** 🎯\n\n**Refleksi Konseptual:**\n\nApa saja komponen penting dari fungsi yang harus dianalisis?\n\nInformasi apa yang kamu perlukan dari turunan fungsi?",
        icon: Bot,
        delay: 1500,
        hasAnswerButton: true,
        correctionData: {
          soal: "Carilah nilai maksimum dan minimum dari $f(x) = x^2 - 4x + 4$ pada interval $[0, 5]$ dengan step 1.",
          tahap: "Apa saja komponen penting dari fungsi yang harus dianalisis? Informasi apa yang kamu perlukan dari turunan fungsi?",
          kunciJawabanFile: "./public/keys/soal-1.png"
        }
      },
      {
        type: "bot",
        message: "**STEP 2** 📍\n\n**Pemahaman Pola:**\n\nApa pola umum dalam menemukan nilai maksimum dan minimum?\n\nDi titik manakah nilai ekstrem biasanya terjadi?",
        icon: Bot,
        delay: 1500,
        hasAnswerButton: true,
        correctionData: {
          soal: "Carilah nilai maksimum dan minimum dari $f(x) = x^2 - 4x + 4$ pada interval $[0, 5]$ dengan step 1.",
          tahap: "Apa pola umum dalam menemukan nilai maksimum dan minimum? Di titik manakah nilai ekstrem biasanya terjadi?",
          kunciJawabanFile: "./public/keys/soal-2.png"
        }
      },
      {
        type: "bot",
        message: "**STEP 3** 🔍\n\n**Aplikasi Praktis:**\n\nTurunkan fungsi f(x) menjadi f'(x).\n\nSelesaikan f'(x)=0 untuk menemukan titik kritis.\n\nHitung nilai fungsi di titik ujung dan titik kritis.",
        icon: Bot,
        delay: 1800,
        hasAnswerButton: true,
        correctionData: {
          soal: "Carilah nilai maksimum dan minimum dari $f(x) = x^2 - 4x + 4$ pada interval $[0, 5]$ dengan step 1.",
          tahap: "Turunkan fungsi f(x) menjadi f'(x). Selesaikan f'(x)=0 untuk menemukan titik kritis. Hitung nilai fungsi di titik ujung dan titik kritis.",
          kunciJawabanFile: "./public/keys/soal-3.png"
        }
      },
      {
        type: "bot",
        message: "**STEP 4** 🎯\n\n**Sintesis dan Kesimpulan:**\n\nSusun langkah sistematis untuk menentukan nilai maksimum dan minimum pada interval tertutup.\n\nGunakan hasil evaluasi dari titik kritis dan titik ujung.",
        icon: Bot,
        delay: 2000,
        hasAnswerButton: true,
        correctionData: {
          soal: "Carilah nilai maksimum dan minimum dari $f(x) = x^2 - 4x + 4$ pada interval $[0, 5]$ dengan step 1.",
          tahap: "Susun langkah sistematis untuk menentukan nilai maksimum dan minimum pada interval tertutup. Gunakan hasil evaluasi dari titik kritis dan titik ujung.",
          kunciJawabanFile: "./public/keys/soal-4.png"
        }
      }
];

export default learningContent;
