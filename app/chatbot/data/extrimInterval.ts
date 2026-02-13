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
    Eye,
    Search,
    AlertTriangle,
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
        type: "bot",
        message:
            "Hai! Saya Calcyon kembali! 🎯 Hari ini kita akan mempelajari topik yang sangat menarik: **Ekstrim Lokal dan Ekstrim pada Interval Terbuka**!",
        icon: Bot,
        delay: 1000,
    },
    {
        type: "bot",
        message:
            "**Pengantar Ekstrim Lokal** 🔍\n\nSebelumnya kita sudah membahas ekstrim **global** (pada seluruh domain). Sekarang kita akan bahas tentang **ekstrim lokal** dan bagaimana cara menemukannya!",
        icon: Lightbulb,
        delay: 1500,
    },
    {
        type: "bot",
        message:
            "Pernahkah kita melihat grafik naik-turun seperti **bukit dan lembah**? Nah, titik tertinggi disebut **maksimum lokal**, dan titik terendahnya disebut **minimum lokal**.",
        icon: TrendingUp,
        delay: 1200,
    },
    {
        type: "bot",
        message:
            "Kita pakai bantuan **turunan** untuk menemukannya. Yuk lanjut! 📈",
        icon: Target,
        delay: 1000,
    },
    {
        type: "bot",
        message:
            "**DEFINISI EKSTRIM LOKAL** 📖\n\nDiberikan suatu fungsi **f**, kita katakan:",
        icon: FileText,
        delay: 1000,
    },
    {
        type: "bot",
        message:
            "**Maksimum lokal di x = c** jika:",
        icon: Calculator,
        delay: 1200,
        hasMath: true,
        mathContent: `
        <div class="bg-red-50 p-4 rounded-lg border-l-4 border-red-500">
          <div class="text-center">
            <div class="text-xl font-mono text-red-700">
              f(c) ≥ f(x) untuk semua x dekat c
            </div>
            <div class="text-sm text-red-600 mt-2">
            </div>
          </div>
        </div>
      `,
    },
    {
        type: "bot",
        message:
            "**Minimum lokal di x = c** jika:",
        icon: Calculator,
        delay: 1200,
        hasMath: true,
        mathContent: `
        <div class="bg-green-50 p-4 rounded-lg border-l-4 border-green-500">
          <div class="text-center">
            <div class="text-xl font-mono text-green-700">
              f(c) ≤ f(x) untuk semua x dekat c
            </div>
            <div class="text-sm text-green-600 mt-2">
            </div>
          </div>
        </div>
      `,
    },
    {
        type: "bot",
        message:
            "Jadi, **ekstrim lokal** = nilai maksimum lokal atau minimum lokal.",
        icon: Zap,
        delay: 1500,
        hasMath: true,
        mathContent: `
        <div class="bg-purple-50 p-4 rounded-lg border-l-4 border-purple-500">
          <div class="text-center">
            <div class="text-lg font-semibold text-purple-700">
              Ekstrim Lokal
            </div>
            <div class="text-sm text-purple-600 mt-2">
              Maksimum lokal atau minimum lokal
            </div>
          </div>
        </div>
      `,
    },
    {
        type: "bot",
        message:
            "**TITIK KRITIS DAN UJI TURUNAN PERTAMA** 🎯\n\nUntuk mencari **ekstrim lokal**, kita butuh **titik kritis**, yaitu:",
        icon: Search,
        delay: 1500,
    },
    {
        type: "bot",
        message:
            "**Titik kritis terjadi ketika:**\n\n• **f'(x) = 0**, atau\n• **f'(x) tidak terdefinisi**",
        icon: Target,
        delay: 1500,
        hasMath: true,
        mathContent: `
        <div class="bg-yellow-50 p-4 rounded-lg border-l-4 border-yellow-500">
          <div class="text-center">
            <div class="text-lg font-semibold text-yellow-700">
              Titik Kritis
            </div>
            <div class="text-sm text-yellow-600 mt-2">
              f'(x) = 0 atau f'(x) tidak ada
            </div>
          </div>
        </div>
      `,
    },
    {
        type: "bot",
        message:
            "**UJI TURUNAN PERTAMA** 📊\n\nLalu, kita gunakan **Uji Turunan Pertama**:",
        icon: BookOpen,
        delay: 1200,
    },
    {
        type: "bot",
        message:
            "**Jika f'(x) berubah dari positif ke negatif, maka** →",
        icon: TrendingUp,
        delay: 1200,
        hasMath: true,
        mathContent: `
        <div class="bg-red-50 p-4 rounded-lg border-l-4 border-red-500">
          <div class="text-center">
            <div class="text-xl font-bold text-red-700">
              MAKSIMUM LOKAL
            </div>
            <div class="text-sm text-red-600 mt-2">
              f'(x) berubah dari (+) ke (-)
            </div>
          </div>
        </div>
      `,
    },
    {
        type: "bot",
        message:
            "**Jika f'(x) berubah dari negatif ke positif, maka** →",
        icon: TrendingUp,
        delay: 1200,
        hasMath: true,
        mathContent: `
        <div class="bg-green-50 p-4 rounded-lg border-l-4 border-green-500">
          <div class="text-center">
            <div class="text-xl font-bold text-green-700">
              MINIMUM LOKAL
            </div>
            <div class="text-sm text-green-600 mt-2">
              f'(x) berubah dari (-) ke (+)
            </div>
          </div>
        </div>
      `,
    },
    {
        type: "bot",
        message:
            "**Jika f'(x) tidak berubah tanda** →",
        icon: AlertTriangle,
        delay: 1200,
        hasMath: true,
        mathContent: `
        <div class="bg-gray-50 p-4 rounded-lg border-l-4 border-gray-500">
          <div class="text-center">
            <div class="text-xl font-bold text-gray-700">
              BUKAN EKSTRIM
            </div>
            <div class="text-sm text-gray-600 mt-2">
              Uji ini tidak dapat disimpulkan
            </div>
          </div>
        </div>
      `,
    },
    {
        type: "bot",
        message:
            "**UJI TURUNAN KEDUA** 🔄\n\nCara lain untuk menentukan ekstrim lokal:",
        icon: Calculator,
        delay: 1500,
    },
    {
        type: "bot",
        message:
            "**Misalkan f'(c) = 0**, lalu lihat nilai **f''(c)**:",
        icon: Eye,
        delay: 1200,
        hasMath: true,
        mathContent: `
        <div class="bg-blue-50 p-4 rounded-lg border-l-4 border-blue-500">
          <div class="space-y-3">
            <div class="text-center">
              <div class="text-lg font-semibold text-blue-700">Uji Turunan Kedua</div>
            </div>
            <div class="grid grid-cols-1 gap-2">
              <div class="text-sm text-blue-600">• Jika f''(c) > 0 → <strong>minimum lokal</strong></div>
              <div class="text-sm text-blue-600">• Jika f''(c) < 0 → <strong>maksimum lokal</strong></div>
              <div class="text-sm text-blue-600">• Jika f''(c) = 0 → <strong>uji ini tidak dapat disimpulkan</strong></div>
            </div>
          </div>
        </div>
      `,
    },
    {
        type: "bot",
        message:
            "**EKSTRIM PADA INTERVAL TERBUKA** 📐\n\nKalau interval yang diberikan adalah **terbuka** seperti **(a, b)**, kita hanya mencari **ekstrim di dalam interval**, bukan di ujung-ujung.",
        icon: Target,
        delay: 1800,
    },
    {
        type: "bot",
        message:
            "**Jadi kita:**\n\n• **Cari titik kritis** dalam **(a, b)**\n• **Abaikan ujung-ujung** interval saat mencari maksimum/minimum",
        icon: Search,
        delay: 1500,
        hasMath: true,
        mathContent: `
        <div class="bg-orange-50 p-4 rounded-lg border-l-4 border-orange-500">
          <div class="text-center">
            <div class="text-lg font-semibold text-orange-700">
              Interval Terbuka (a, b)
            </div>
            <div class="text-sm text-orange-600 mt-2">
              Hanya cari ekstrim di dalam interval
            </div>
          </div>
        </div>
      `,
    },
    {
        type: "bot",
        message:
            "**Catatan:** Tidak selalu ada nilai maksimum atau minimum pada interval terbuka.",
        icon: AlertTriangle,
        delay: 1200,
        hasMath: true,
        mathContent: `
        <div class="bg-red-50 p-4 rounded-lg border-l-4 border-red-500">
          <div class="text-center">
            <div class="text-lg font-semibold text-red-700">
              ⚠️ PERINGATAN
            </div>
            <div class="text-sm text-red-600 mt-2">
              Tidak selalu ada maksimum/minimum pada interval terbuka
            </div>
          </div>
        </div>
      `,
    },
    {
        type: "bot",
        message:
            "**CONTOH SOAL** 🧮\n\nYuk, coba contoh soal ini!\n\n**Carilah ekstrim lokal dari fungsi:**",
        icon: Calculator,
        delay: 1500,
        hasMath: true,
        mathContent: `
        <div class="bg-indigo-50 p-4 rounded-lg border-l-4 border-indigo-500">
          <div class="text-center">
            <div class="text-2xl font-mono text-indigo-700">
              f(x) = x² - 6x + 5
            </div>
          </div>
        </div>
      `,
    },
    {
        type: "bot",
        message:
            "**PENYELESAIAN:**\n\n**Langkah-langkah:**",
        icon: Target,
        delay: 1200,
    },
    {
        type: "bot",
        message:
            "**1️⃣ Cari turunan pertama:**\n\nf'(x) = 2x - 6",
        icon: Calculator,
        delay: 1200,
        hasMath: true,
        mathContent: `
        <div class="bg-blue-50 p-4 rounded-lg border-l-4 border-blue-500">
          <div class="text-center">
            <div class="text-xl font-mono text-blue-700">
              f'(x) = 2x - 6
            </div>
          </div>
        </div>
      `,
    },
    {
        type: "bot",
        message:
            "**2️⃣ Cari titik kritis dengan f'(x) = 0:**\n\n2x - 6 = 0\n\n**Titik kritis:** x = 3",
        icon: Search,
        delay: 1500,
        hasMath: true,
        mathContent: `
        <div class="bg-green-50 p-4 rounded-lg border-l-4 border-green-500">
          <div class="text-center">
            <div class="text-xl font-mono text-green-700">
              2x - 6 = 0 → x = 3
            </div>
            <div class="text-sm text-green-600 mt-2">
              Titik kritis di x = 3
            </div>
          </div>
        </div>
      `,
    },
    {
        type: "bot",
        message:
            "**3️⃣ Gunakan Uji Turunan Kedua:**\n\nf''(x) = 2\n\nKarena f''(3) = 2 > 0, maka x = 3 adalah **minimum lokal**.",
        icon: Eye,
        delay: 1800,
        hasMath: true,
        mathContent: `
        <div class="bg-purple-50 p-4 rounded-lg border-l-4 border-purple-500">
          <div class="text-center">
            <div class="text-xl font-mono text-purple-700">
              f''(x) = 2 > 0
            </div>
            <div class="text-lg font-semibold text-purple-700 mt-2">
              x = 3 adalah MINIMUM LOKAL
            </div>
          </div>
        </div>
      `,
    },
    {
        type: "bot",
        message:
            "**4️⃣ Hitung nilai minimum:**\n\nf(3) = (3)² - 6(3) + 5 = 9 - 18 + 5 = -4",
        icon: Calculator,
        delay: 1500,
        hasMath: true,
        mathContent: `
        <div class="bg-green-50 p-4 rounded-lg border-l-4 border-green-500">
          <div class="text-center">
            <div class="text-xl font-mono text-green-700">
              f(3) = -4
            </div>
            <div class="text-sm text-green-600 mt-2">
              Jadi, minimum lokalnya ada di x = 3, nilai f(3) = -4
            </div>
          </div>
        </div>
      `,
    },
    {
        type: "bot",
        message:
            "**KESIMPULAN CONTOH:**\n\n✅ **Titik kritis:** x = 3\n✅ **Jenis ekstrim:** Minimum lokal\n✅ **Nilai minimum lokal:** f(3) = -4",
        icon: CheckCircle,
        delay: 2000,
    },
    {
        type: "bot",
        message:
            "**RINGKASAN KONSEP** 📝\n\n✅ **Ekstrim lokal**: maksimum/minimum dalam neighborhood\n✅ **Titik kritis**: f'(x) = 0 atau tidak ada\n✅ **Uji Turunan Pertama**: perubahan tanda f'(x)\n✅ **Uji Turunan Kedua**: tanda f''(c)\n✅ **Interval terbuka**: hanya cari di dalam interval",
        icon: CheckCircle,
        delay: 2500,
    },
    {
        type: "bot",
        message:
            "Luar biasa! Sekarang kita sudah memahami **ekstrim lokal** dan cara menemukannya menggunakan **uji turunan**. Mari kita praktikkan dengan **latihan soal**! 🚀",
        icon: CheckCircle,
        delay: 2500,
    },
    {
        type: "bot",
        message: 
            "Sekarang saatnya **LATIHAN**! 📝✨ Mari kita praktikkan konsep ekstrim lokal yang sudah kita pelajari dengan soal berikut:",
        icon: Bot,
        delay: 1500,
    },
    {
        type: "bot",
        message: 
            "**LATIHAN SOAL** 🧮\n\n**Soal No. 1**\n\nSekarang giliran kamu!\n\n**Tentukan titik ekstrim lokal dari:**",
        icon: Bot,
        delay: 1800,
        hasMath: true,
        mathContent: `
          <div class="bg-indigo-50 p-4 rounded-lg border-l-4 border-indigo-500">
            <div class="text-center">
              <div class="text-xl font-mono text-indigo-700">
                f(x) = ⅓x³ - x² + 4
              </div>
              <div class="text-sm text-indigo-600 mt-2">
                Tentukan semua titik ekstrim lokal
              </div>
            </div>
          </div>
        `,
    },
    {
        type: "bot",
        message: 
            "**Petunjuk:** 📚\n\nGunakan **4 langkah Computational Thinking** berikut untuk menyelesaikan soal ini:",
        icon: Bot,
        delay: 1200,
    },
    {
        type: "bot",
        message: 
            "**a.** Uraikan terlebih dahulu **permasalahan di atas**! Apa saja komponen yang diketahui?\nSilahkan pilih (checklist box)\n\n☐ Menentukan turunan pertama fungsi\n☐ Menentukan titik kritis\n☐ Menggunakan uji turunan kedua\n☐ Menentukan jenis ekstrim (maksimum/minimum)",
        icon: Bot,
        delay: 1500,
        hasAnswerButton: true,
        correctionData: {
            soal: "Tentukan titik ekstrim lokal dari $f(x) = \\frac{1}{4}x^4 - x^2 + 4$",
            tahap: "Uraikan terlebih dahulu permasalahan di atas! Apa saja komponen yang diketahui? Silahkan pilih (checklist box)",
            kunciJawabanFile: "https://ztxuemfkctluybbmkrzi.supabase.co/storage/v1/object/public/calcyon/chatbot/jawaban-ektrim-1.1.png",
            materi : "Ekstrim Local dan Ekstrim Interval | Latihan 1",
            no : 1
        }
    },
    {
        type: "bot",
        message: 
            "**b.** Tentukan **pola umum** dalam mencari ekstrim lokal!\nSampaikan informasi penting dan tidak penting dari soal tersebut!",
        icon: Bot,
        delay: 1500,
        hasAnswerButton: true,
        correctionData: {
            soal: "Tentukan titik ekstrim lokal dari $f(x) = \\frac{1}{4}x^4 - x^2 + 4$",
            tahap: "Tentukan pola umum dalam mencari ekstrim lokal! Sampaikan informasi penting dan tidak penting dari soal tersebut!",
            kunciJawabanFile: "https://ztxuemfkctluybbmkrzi.supabase.co/storage/v1/object/public/calcyon/chatbot/jawaban-ektrim-1.2.png",
            materi : "Ekstrim Local dan Ekstrim Interval | Latihan 1",
            no : 2
        }
    },
    {
        type: "bot",
        message: 
            "**c.** Tentukan **langkah-langkah** untuk menyelesaikan soal dan tentukan titik ekstrim lokal!\nBuatlah langkah **algoritma** untuk menyelesaikan soal dan tentukan titik ekstrim lokal!",
        icon: Bot,
        delay: 1800,
        hasAnswerButton: true,
        correctionData: {
            soal: "Tentukan titik ekstrim lokal dari $f(x) = \\frac{1}{4}x^4 - x^2 + 4$",
            tahap: "Tentukan langkah-langkah untuk menyelesaikan soal dan tentukan titik ekstrim lokal! Buatlah langkah algoritma untuk menyelesaikan soal dan tentukan titik ekstrim lokal!",
            kunciJawabanFile: "https://ztxuemfkctluybbmkrzi.supabase.co/storage/v1/object/public/calcyon/chatbot/jawaban-ektrim-1.3.png",
            materi : "Ekstrim Local dan Ekstrim Interval | Latihan 1",
            no : 3
        }
    },
    {
        type: "bot",
        message: 
            "**d.** Buatlah langkah **algoritma** untuk menyelesaikan soal dan tentukan titik ekstrim lokal!",
        icon: Bot,
        delay: 2000,
        hasAnswerButton: true,
        correctionData: {
            soal: "Tentukan titik ekstrim lokal dari $f(x) = \\frac{1}{4}x^4 - x^2 + 4$",
            tahap: "Buatlah langkah algoritma untuk menyelesaikan soal dan tentukan titik ekstrim lokal!",
            kunciJawabanFile: "https://ztxuemfkctluybbmkrzi.supabase.co/storage/v1/object/public/calcyon/chatbot/jawaban-ektrim-1.4.png",
            materi : "Ekstrim Local dan Ekstrim Interval | Latihan 1",
            no : 4
        }
    },
    {
      type: "bot",
      message: 
          "**LATIHAN SOAL** 🧮\n\n**Soal No. 2**\n\nSekarang giliran kamu!\n\n**Tentukan ekstrim lokal dari:**",
      icon: Bot,
      delay: 1800,
      hasMath: true,
      mathContent: `
        <div class="bg-indigo-50 p-4 rounded-lg border-l-4 border-indigo-500">
          <div class="text-center">
            <div class="text-xl font-mono text-indigo-700">
              f(x) = x³ - 3x + 1
            </div>
            <div class="text-sm text-indigo-600 mt-2">
              Tentukan semua ekstrim lokal
            </div>
          </div>
        </div>
      `,
  },
  {
      type: "bot",
      message: 
          "**Petunjuk:** 📚\n\nGunakan **4 langkah Computational Thinking** berikut untuk menyelesaikan soal ini:",
      icon: Bot,
      delay: 1200,
  },
  {
      type: "bot",
      message: 
          "**a.** Apa saja langkah-langkah yang perlu dilakukan untuk menentukan titik **ekstrim** lokal dari **fungsi** ini?",
      icon: Bot,
      delay: 1500,
      hasAnswerButton: true,
      correctionData: {
          soal: "Tentukan ekstrim lokal dari $f(x) = x^3 - 3x + 1$",
          tahap: "Apa saja langkah-langkah yang perlu dilakukan untuk menentukan titik ekstrim lokal dari fungsi ini?",
          kunciJawabanFile: "https://ztxuemfkctluybbmkrzi.supabase.co/storage/v1/object/public/calcyon/chatbot/jawaban-ektrim-2.1.png",
          materi : "Ekstrim Local dan Ekstrim Interval | Latihan 2",
          no : 1
      }
  },
  {
      type: "bot",
      message: 
          "**b.** Analisis pola dari **fungsi** berikut!\n\nPolinomial ini memiliki derajat 3. Berapa banyak titik **ekstrim** lokal maksimum yang mungkin dimiliki?",
      icon: Bot,
      delay: 1500,
      hasAnswerButton: true,
      correctionData: {
          soal: "Tentukan ekstrim lokal dari $f(x) = x^3 - 3x + 1$",
          tahap: "Analisis pola dari fungsi berikut! Polinomial ini memiliki derajat 3. Berapa banyak titik ekstrim lokal maksimum yang mungkin dimiliki?",
          kunciJawabanFile: "https://ztxuemfkctluybbmkrzi.supabase.co/storage/v1/object/public/calcyon/chatbot/jawaban-ektrim-2.2.png",
          materi : "Ekstrim Local dan Ekstrim Interval | Latihan 2",
          no : 2
      }
  },
  {
      type: "bot",
      message: 
          "**c.** Abaikan hal yang tidak perlu untuk fokus pada proses pencarian titik ekstrim.\n\nManakah informasi berikut ini yang penting untuk menemukan **ekstrim** lokal?\n(✅ = Penting, ❌ = Tidak perlu) (checklist box)\n\nTurunan pertama\nTitik kritis\nTurunan kedua\nNilai konstanta di ujung fungsi\nGambar grafik secara lengkap (opsional)",
      icon: Bot,
      delay: 1800,
      hasAnswerButton: true,
      correctionData: {
          soal: "Tentukan ekstrim lokal dari $f(x) = x^3 - 3x + 1$",
          tahap: "Abaikan hal yang tidak perlu untuk fokus pada proses pencarian titik ekstrim. Manakah informasi berikut ini yang penting untuk menemukan ekstrim lokal?",
          kunciJawabanFile: "https://ztxuemfkctluybbmkrzi.supabase.co/storage/v1/object/public/calcyon/chatbot/jawaban-ektrim-2.3.png",
          materi : "Ekstrim Local dan Ekstrim Interval | Latihan 2",
          no : 3
      }
  },
  {
      type: "bot",
      message: 
          "**d.** Susun langkah-langkah **algoritma** untuk menyelesaikan soal dan tentukan hasil akhirnya!",
      icon: Bot,
      delay: 2000,
      hasAnswerButton: true,
      correctionData: {
          soal: "Tentukan ekstrim lokal dari $f(x) = x^3 - 3x + 1$",
          tahap: "Susun langkah-langkah algoritma untuk menyelesaikan soal dan tentukan hasil akhirnya!",
          kunciJawabanFile: "https://ztxuemfkctluybbmkrzi.supabase.co/storage/v1/object/public/calcyon/chatbot/jawaban-ektrim-2.4.png",
          materi : "Ekstrim Local dan Ekstrim Interval | Latihan 2",
          no : 4
      }
  }
];

export default learningContent;