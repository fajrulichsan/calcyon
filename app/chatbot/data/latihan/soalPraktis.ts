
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
        message: "Sekarang saatnya **LATIHAN**! 📝✨ Mari kita praktikkan konsep maksimum dan minimum yang sudah kita pelajari dengan soal aplikasi berikut:",
        icon: Bot,
        delay: 1500,
      },
      {
        type: "bot",
        message: "**LATIHAN SOAL APLIKASI** 🏡\n\n**Soal:** Seorang petani memiliki 100 meter kawat dan ingin membuat dua kandang identik yang berdampingan (lihat gambar). Tentukan ukuran kandang dengan luas maksimum!",
        icon: Bot,
        delay: 1800,
        hasMath: true,
        mathContent: `
          <div class="bg-green-50 p-4 rounded-lg border-l-4 border-green-500">
            <div class="text-center">
              <div class="text-lg font-mono text-green-700 mb-3">
                Kandang dengan Luas Maksimum
              </div>
              <div class="border-2 border-green-600 inline-block p-2 bg-white rounded">
                <svg width="200" height="120" viewBox="0 0 200 120">
                  <!-- Kandang outline -->
                  <rect x="20" y="20" width="160" height="80" fill="none" stroke="green" stroke-width="2"/>
                  <!-- Pembagi tengah -->
                  <line x1="100" y1="20" x2="100" y2="100" stroke="green" stroke-width="2"/>
                  
                  <!-- Labels -->
                  <text x="100" y="15" text-anchor="middle" fill="green" font-size="14">y</text>
                  <text x="185" y="65" text-anchor="middle" fill="green" font-size="14">x</text>
                  
                  <!-- Arrows -->
                  <line x1="20" y1="10" x2="180" y2="10" stroke="green" stroke-width="1" marker-end="url(#arrowhead)"/>
                  <line x1="190" y1="20" x2="190" y2="100" stroke="green" stroke-width="1" marker-end="url(#arrowhead)"/>
                  
                  <defs>
                    <marker id="arrowhead" markerWidth="10" markerHeight="7" 
                     refX="9" refY="3.5" orient="auto">
                      <polygon points="0 0, 10 3.5, 0 7" fill="green"/>
                    </marker>
                  </defs>
                </svg>
              </div>
              <div class="text-sm text-green-600 mt-2">
                Kawat total: 100 meter | Tentukan x dan y untuk luas maksimum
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
        message: "**STEP 1** 🎯\n\nPecahlah masalah menjadi langkah-langkah sederhana!",
        icon: Bot,
        delay: 1500,
        hasAnswerButton: true,
        correctionData: {
          soal: "Seorang petani memiliki 100 meter kawat dan ingin membuat dua kandang identik yang berdampingan. Tentukan ukuran kandang dengan luas maksimum! (lebar y dan tinggi x)",
          tahap: "Pecahlah masalah menjadi langkah-langkah sederhana!",
          kunciJawabanFile: "https://ztxuemfkctluybbmkrzi.supabase.co/storage/v1/object/public/calcyon/chatbot/1754926642234-n77cjtnh87s.png",
          materi: "Soal Praktis",
          no: 1
        }
      },
      {
        type: "bot",
        message: "**STEP 2** 📐\n\nTemukan pola umum dari luas maksimum.",
        icon: Bot,
        delay: 1500,
        hasAnswerButton: true,
        correctionData: {
          soal: "Seorang petani memiliki 100 meter kawat dan ingin membuat dua kandang identik yang berdampingan. Tentukan ukuran kandang dengan luas maksimum! (lebar y dan tinggi x)",
          tahap: "Temukan pola umum dari luas maksimum.",
          kunciJawabanFile: "https://ztxuemfkctluybbmkrzi.supabase.co/storage/v1/object/public/calcyon/chatbot/1754926659804-y4ep71hp48.png",
          materi: "Soal Praktis",
          no: 2
        }
      },
      {
        type: "bot",
        message: "**STEP 3** 🔍\n\nSederhanakan persoalan ke dalam satu variabel dengan menggunakan persamaan pembatas dari kawat.",
        icon: Bot,
        delay: 1800,
        hasAnswerButton: true,
        correctionData: {
          soal: "Seorang petani memiliki 100 meter kawat dan ingin membuat dua kandang identik yang berdampingan. Tentukan ukuran kandang dengan luas maksimum! (lebar y dan tinggi x)",
          tahap: "Sederhanakan persoalan ke dalam satu variabel dengan menggunakan persamaan pembatas dari kawat.",
          kunciJawabanFile: "https://ztxuemfkctluybbmkrzi.supabase.co/storage/v1/object/public/calcyon/chatbot/1754926677413-7wjg7g3kslh.png",
          materi: "Soal Praktis",
          no: 3
        }
      },
      {
        type: "bot",
        message: "**STEP 4** ✅\n\nGunakan langkah algoritmik untuk menyelesaikan fungsi maksimum!",
        icon: Bot,
        delay: 2000,
        hasAnswerButton: true,
        correctionData: {
          soal: "Seorang petani memiliki 100 meter kawat dan ingin membuat dua kandang identik yang berdampingan. Tentukan ukuran kandang dengan luas maksimum! (lebar y dan tinggi x)",
          tahap: "Gunakan langkah algoritmik untuk menyelesaikan fungsi maksimum!",
          kunciJawabanFile: "https://ztxuemfkctluybbmkrzi.supabase.co/storage/v1/object/public/calcyon/chatbot/1754926708714-rsmjgebqur8.png",
          materi: "Soal Praktis",
          no: 4
        }
      }
];

export default latihanMaxMin;

