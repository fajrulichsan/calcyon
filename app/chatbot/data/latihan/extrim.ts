import {
    Bot,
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

const latihanMaxMin: LearningContent[] = [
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

export default latihanMaxMin;
