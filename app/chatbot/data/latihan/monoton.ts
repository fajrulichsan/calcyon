
import {
    Bot,
    Calculator,
    TrendingUp,
    Lightbulb,
    Target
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

];

export default latihanMaxMin;

