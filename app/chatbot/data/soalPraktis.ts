import {
    Bot,
    Lightbulb,
    Target,
    Calculator,
    CheckCircle,
    Search,
    Box,
    Maximize,
    TrendingUp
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
        "**SOAL PRAKTIS APLIKASI TURUNAN** 🏗️\n\n**dengan Computational Thinking (CT)**\n\nSekarang mari kita terapkan konsep ekstrim pada masalah praktis dalam kehidupan sehari-hari!",
    icon: Calculator,
    delay: 2000,
    hasMath: true,
    mathContent: `
      <div class="bg-purple-50 p-4 rounded-lg border-l-4 border-purple-500">
        <div class="text-center">
          <div class="text-lg font-semibold text-purple-700">
            📚 Aplikasi Turunan dalam Kehidupan
          </div>
          <div class="text-sm text-purple-600 mt-2">
            • Mencari volume maksimum atau luas maksimum<br>
            • Mengoptimalkan biaya atau laba<br>
            • Menentukan kecepatan atau posisi optimum<br>
            • Menyelesaikan permasalahan fisika, geometri, atau ekonomi
          </div>
        </div>
      </div>
    `,
},
{
    type: "bot", 
    message:
        "**Mengapa Gunakan Computational Thinking?** 🤔\n\nComputational Thinking (CT) adalah pendekatan problem solving yang biasa digunakan dalam dunia sains, teknologi, dan komputer. Dalam konteks kalkulus, CT membantu kita menyederhanakan persoalan yang kompleks dengan strategi berpikir yang terstruktur.",
    icon: Lightbulb,
    delay: 2500,
},
{
    type: "bot",
    message:
        "**Empat Tahap CT dalam Menyelesaikan Soal Aplikasi Turunan:**",
    icon: Target,
    delay: 1500,
    hasMath: true,
    mathContent: `
      <div class="bg-blue-50 p-4 rounded-lg border-l-4 border-blue-500">
        <div class="space-y-3">
          <div class="grid grid-cols-1 gap-3">
            <div class="text-sm text-blue-600"><strong>1. Decomposition:</strong> Memecah masalah menjadi langkah-langkah kecil: apa yang diketahui? apa yang ditanyakan? apa variabelnya?</div>
            <div class="text-sm text-blue-600"><strong>2. Pattern Recognition:</strong> Mengenali pola umum dari fungsi matematika: bentuk luas, volume, biaya, dll.</div>
            <div class="text-sm text-blue-600"><strong>3. Abstraction:</strong> Menyederhanakan persoalan: mengabaikan bagian yang tidak relevan dan fokus pada variabel penting</div>
            <div class="text-sm text-blue-600"><strong>4. Algorithm Design:</strong> Menyusun langkah sistematis (algoritma) untuk menyelesaikan soal: dari membentuk fungsi sampai mencari titik ekstrem</div>
          </div>
        </div>
      </div>
    `,
},
{
    type: "bot",
    message:
        "**Tujuan dari Penerapan CT:**\n\n• Mahasiswa lebih **terstruktur** dalam menyelesaikan masalah\n• Meningkatkan pemahaman **konseptual** alih-alih hanya rumus hafalan\n• Menumbuhkan kebiasaan **berpikir kritis** dan **algoritmik**",
    icon: CheckCircle,
    delay: 2000,
},
{
  type: "bot",
  message: "Sekarang saatnya **LATIHAN OPTIMASI**! 📦✨ Mari kita praktikkan konsep maksimum dan minimum dengan soal aplikasi nyata berikut:",
  icon: Bot,
  delay: 1500,
},
{
  type: "bot",
  message: "**KOTAK VOLUME MAKSIMUM** 📦\n\n**Soal:** Kamu diminta membuat kotak tanpa tutup dari selembar karton berukuran 24 inci × 9 inci. Keempat sudut akan dipotong berbentuk persegi dengan sisi x inci, lalu dilipat ke atas untuk membentuk kotak.",
  icon: Box,
  delay: 1800,
  hasMath: true,
  mathContent: `
    <div class="bg-indigo-50 p-4 rounded-lg border-l-4 border-indigo-500">
      <div class="text-center">
        <div class="text-xl font-mono text-indigo-700">
          Karton: 24 inci × 9 inci
        </div>
        <div class="text-lg font-mono text-indigo-700 mt-2">
          Potongan sudut: x inci × x inci
        </div>
        <div class="text-sm text-indigo-600 mt-2">
          Tentukan nilai x yang menghasilkan volume maksimum!
        </div>
      </div>
    </div>
  `,
  hasImage: true,
  imageUrl: "https://ztxuemfkctluybbmkrzi.supabase.co/storage/v1/object/public/calcyon/koreksi/1754925260880-odx4mjud.png"
},
{
  type: "bot",
  message: "**PENYELESAIAN LENGKAP** 📋\n\nMari kita ikuti algoritma yang sudah kita susun:",
  icon: TrendingUp,
  delay: 1200,
  hasMath: true,
  mathContent: `
    <div class="bg-green-50 p-4 rounded-lg border-l-4 border-green-500">
      <div class="space-y-3">
        <div class="text-center">
          <div class="text-lg font-semibold text-green-700">Kita akan menyelesaikan:</div>
          <div class="text-xl font-mono text-green-700 mt-2">
            V = (24 - 2x)(9 - 2x)(x) = 4x³ - 66x² + 216x
          </div>
        </div>
        <div class="grid grid-cols-1 gap-2 text-sm text-green-600">
          <div><strong>1. V'(x) = 12x² - 132x + 216</strong></div>
          <div><strong>2. 12x² - 132x + 216 = 0</strong></div>
          <div><strong>3. x² - 11x + 18 = 0 → (x-2)(x-9) = 0</strong></div>
          <div><strong>4. Titik kritis: x = 2 dan x = 9</strong></div>
        </div>
      </div>
    </div>
  `
},
{
  type: "bot",
  message: "**UJI TITIK KRITIS & KESIMPULAN** ✅\n\nKarena lebar karton hanya 9 inci, maka x maksimal adalah 4.5. Jadi, **x = 9 diabaikan**.\n\nUji turunan kedua: V''(x) = 24x - 132\nV''(2) = 24(2) - 132 = -84 < 0\n\n**Artinya, x = 2 menghasilkan volume maksimum.**",
  icon: CheckCircle,
  delay: 2500,
  hasMath: true,
  mathContent: `
    <div class="bg-yellow-50 p-4 rounded-lg border-l-4 border-yellow-500">
      <div class="text-center">
        <div class="text-lg font-semibold text-yellow-700">
          HASIL AKHIR
        </div>
        <div class="space-y-2 mt-3">
          <div class="text-sm text-yellow-600">• x = 2</div>
          <div class="text-sm text-yellow-600">• Dimensi kotak:</div>
          <div class="text-sm text-yellow-600">  - Panjang = 24 - 2(2) = 20 inci</div>
          <div class="text-sm text-yellow-600">  - Lebar = 9 - 2(2) = 5 inci</div>
          <div class="text-sm text-yellow-600">  - Tinggi = 2 inci</div>
          <div class="text-lg font-mono text-yellow-700 mt-2">
            <strong>V = 20×5×2 = 200 inci³</strong>
          </div>
        </div>
      </div>
    </div>
  `
},
{
  type: "bot",
  message: "🎉 **LUAR BIASA!** Anda telah berhasil menyelesaikan optimasi volume dengan Computational Thinking!\n\n**Yang telah Anda kuasai:**\n✅ **Decomposition** - Mengidentifikasi variabel dan konstrain\n✅ **Pattern Recognition** - Mengenali rumus volume dan hubungan dimensi\n✅ **Abstraction** - Menyederhanakan dalam satu variabel\n✅ **Algorithm Design** - Menyusun langkah sistematis optimasi\n\n**Sekarang Anda siap menghadapi berbagai soal aplikasi turunan!** 🚀",
  icon: Maximize,
  delay: 3000
},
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

export default learningContent;