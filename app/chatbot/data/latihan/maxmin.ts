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
          no: 1,
          materi: "Maksimum dan Minimum",
          soal: "Carilah nilai maksimum dan minimum dari $f(x) = x^2 - 4x + 4$ pada interval $[0, 5]$ dengan step 1.",
          tahap: "Apa saja komponen penting dari fungsi yang harus dianalisis? Informasi apa yang kamu perlukan dari turunan fungsi?",
          kunciJawabanFile: "https://is3.cloudhost.id/calcyon/soal-1.png"
        }
      },
      {
        type: "bot",
        message: "**STEP 2** 📍\n\n**Pemahaman Pola:**\n\nApa pola umum dalam menemukan nilai maksimum dan minimum?\n\nDi titik manakah nilai ekstrem biasanya terjadi?",
        icon: Bot,
        delay: 1500,
        hasAnswerButton: true,
        correctionData: {
          no: 2,
          materi: "Maksimum dan Minimum",
          soal: "Carilah nilai maksimum dan minimum dari $f(x) = x^2 - 4x + 4$ pada interval $[0, 5]$ dengan step 1.",
          tahap: "Apa pola umum dalam menemukan nilai maksimum dan minimum? Di titik manakah nilai ekstrem biasanya terjadi?",
          kunciJawabanFile: "https://is3.cloudhost.id/calcyon/soal-2.png"
        }
      },
      {
        type: "bot",
        message: "**STEP 3** 🔍\n\n**Aplikasi Praktis:**\n\nTurunkan fungsi f(x) menjadi f'(x).\n\nSelesaikan f'(x)=0 untuk menemukan titik kritis.\n\nHitung nilai fungsi di titik ujung dan titik kritis.",
        icon: Bot,
        delay: 1800,
        hasAnswerButton: true,
        correctionData: {
          no: 3,
          materi: "Maksimum dan Minimum",
          soal: "Carilah nilai maksimum dan minimum dari $f(x) = x^2 - 4x + 4$ pada interval $[0, 5]$ dengan step 1.",
          tahap: "Turunkan fungsi f(x) menjadi f'(x). Selesaikan f'(x)=0 untuk menemukan titik kritis. Hitung nilai fungsi di titik ujung dan titik kritis.",
          kunciJawabanFile: "https://is3.cloudhost.id/calcyon/soal-3.png"
        }
      },
      {
        type: "bot",
        message: "**STEP 4** 🎯\n\n**Sintesis dan Kesimpulan:**\n\nSusun langkah sistematis untuk menentukan nilai maksimum dan minimum pada interval tertutup.\n\nGunakan hasil evaluasi dari titik kritis dan titik ujung.",
        icon: Bot,
        delay: 2000,
        hasAnswerButton: true,
        correctionData: {
          no: 4,
          materi: "Maksimum dan Minimum",
          soal: "Carilah nilai maksimum dan minimum dari $f(x) = x^2 - 4x + 4$ pada interval $[0, 5]$ dengan step 1.",
          tahap: "Susun langkah sistematis untuk menentukan nilai maksimum dan minimum pada interval tertutup. Gunakan hasil evaluasi dari titik kritis dan titik ujung.",
          kunciJawabanFile: "https://is3.cloudhost.id/calcyon/soal-4.png"
        }
      }
];

export default latihanMaxMin;
