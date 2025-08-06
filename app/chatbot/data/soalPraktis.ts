import {
    Bot,
    Lightbulb,
    Target,
    Calculator,
    CheckCircle,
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
    message: 
        "**SOAL PRAKTIS** 🧮\n\n**Soal No. 3 - Kotak Volume Maksimum**\n\nSekarang mari kita terapkan CT pada masalah nyata!",
    icon: Calculator,
    delay: 1800,
},
{
    type: "bot",
    message: 
        "**Kamu diminta membuat kotak tanpa tutup dari selembar karton berukuran 24 inci × 9 inci.**\n\nKeempat sudut akan dipotong berbentuk persegi dengan sisi x inci, lalu dilipat ke atas untuk membentuk kotak:",
    icon: Target,
    delay: 2000,
    hasMath: true,
    mathContent: `
      <div class="bg-blue-50 p-4 rounded-lg border-l-4 border-blue-500">
        <div class="text-center">
          <div class="text-lg font-semibold text-blue-700">
            📦 Kotak Volume Maksimum
          </div>
          <div class="text-sm text-blue-600 mt-2">
            Karton: 24 inci × 9 inci<br>
            Dipotong persegi sisi x inci di setiap sudut
          </div>
        </div>
      </div>
    `,
},
{
    type: "bot",
    message: 
        "**Tentukan nilai x yang menghasilkan volume maksimum dari kotak tersebut.**",
    icon: Search,
    delay: 1500,
    hasMath: true,
    mathContent: `
      <div class="bg-green-50 p-4 rounded-lg border-l-4 border-green-500">
        <div class="text-center">
          <div class="text-lg font-semibold text-green-700">
            🎯 TUJUAN
          </div>
          <div class="text-sm text-green-600 mt-2">
            Cari nilai x untuk volume maksimum
          </div>
        </div>
      </div>
    `,
},
{
    type: "bot",
    message: 
        "**Petunjuk CT Steps:** 📚\n\nGunakan **4 langkah Computational Thinking** berikut:",
    icon: Bot,
    delay: 1200,
},
{
    type: "bot",
    message: 
        "**a.** **Decomposition:** Identifikasi x sebagai panjang sisi potongan!\n\n**Pattern:** Volume = panjang × lebar × tinggi = (24 - 2x)(9 - 2x)(x)\n\n**Abstraction:** Nyatakan volume hanya dalam 1 variabel!",
    icon: Bot,
    delay: 2000,
    hasAnswerButton: true,
    correctionData: {
        soal: "Kotak Volume Maksimum - Karton 24×9 inci dipotong persegi sisi x",
        tahap: "Decomposition, Pattern Recognition, dan Abstraction - Bentuk fungsi volume",
        kunciJawabanFile: "https://is3.cloudhost.id/calcyon/jawaban-kotak-3.1.png"
    }
},
{
    type: "bot",
    message: 
        "**b.** Kita akan sederhanakan:\n\nV = (24 - 2x)(9 - 2x)(x) = 4x³ - 66x² + 216x\n\n**Algorithm:**\n1. Bentuk fungsi V(x)\n2. Hitung V'(x) = 0",
    icon: Bot,
    delay: 1800,
    hasAnswerButton: true,
    correctionData: {
        soal: "V = (24-2x)(9-2x)(x) = 4x³-66x²+216x, cari V'(x)=0",
        tahap: "Algorithm Design - Bentuk fungsi dan cari turunan",
        kunciJawabanFile: "https://is3.cloudhost.id/calcyon/jawaban-kotak-3.2.png"
    }
},
{
    type: "bot",
    message: 
        "**c.** V'(x) = 12x² - 132x + 216 = 0\n\n12x² - 132x + 216 = 0\n\nx² - 11x + 18 = 0 ⇒ (x - 2)(x - 9) = 0\n\nTitik kritis: x = 2 atau x = 9\n\nTapi... bolehkah x = 9 dipakai?",
    icon: Bot,
    delay: 2200,
    hasAnswerButton: true,
    correctionData: {
        soal: "V'(x) = 12x² - 132x + 216 = 0, titik kritis x=2 dan x=9",
        tahap: "Menyelesaikan persamaan turunan dan validasi domain",
        kunciJawabanFile: "https://is3.cloudhost.id/calcyon/jawaban-kotak-3.3.png"
    }
},
{
    type: "bot",
    message: 
        "**d.** **[Tidak, karena 9 terlalu besar]**\n\nBenar! Karena lebar karton hanya 9 inci, maka x maksimal adalah 4.5.\nJadi, satu-satunya nilai valid adalah x = 2.\n\n**3. Uji titik kritis (uji turunan kedua atau grafik):**\n\nSekarang kita cek turunan kedua:\n\nV''(x) = 24x - 132 ⇒ V''(2) = 24(2) - 132 = -84 < 0\n\nArtinya, x = 2 menghasilkan volume maksimum.",
    icon: Bot,
    delay: 2500,
    hasAnswerButton: true,
    correctionData: {
        soal: "Validasi x=2 dengan uji turunan kedua V''(2)=-84<0",
        tahap: "Uji turunan kedua dan kesimpulan akhir",
        kunciJawabanFile: "https://is3.cloudhost.id/calcyon/jawaban-kotak-3.4.png"
    }
},
{
    type: "bot",
    message: 
        "**Jadi, volume maksimum tercapai saat:**\n\n• **x = 2**\n• **Dimensi kotak:**\n  - Panjang = 24 - 2(2) = 20\n  - Lebar = 9 - 2(2) = 5  \n  - Tinggi = 2\n\n• **V = 20×5×2 = 200 inci³**",
    icon: CheckCircle,
    delay: 2000,
    hasMath: true,
    mathContent: `
      <div class="bg-green-50 p-4 rounded-lg border-l-4 border-green-500">
        <div class="text-center">
          <div class="text-xl font-bold text-green-700">
            V = 200 inci³
          </div>
          <div class="text-sm text-green-600 mt-2">
            Volume maksimum saat x = 2 inci
          </div>
        </div>
      </div>
    `,
},
{
    type: "bot",
    message: 
        "**SOAL PRAKTIS** 🧮\n\n**Soal No. 4 - Kandang dengan Luas Maksimum**\n\nSekarang coba soal berikutnya!",
    icon: Calculator,
    delay: 1800,
},
{
    type: "bot",
    message: 
        "**Seorang petani memiliki 100 meter kawat dan ingin membuat dua kandang identik yang berdampingan (lihat gambar). Tentukan ukuran kandang dengan luas maksimum!**",
    icon: Target,
    delay: 2000,
    hasMath: true,
    mathContent: `
      <div class="bg-orange-50 p-4 rounded-lg border-l-4 border-orange-500">
        <div class="text-center">
          <div class="text-lg font-semibold text-orange-700">
            🐄 Kandang dengan Luas Maksimum
          </div>
          <div class="text-sm text-orange-600 mt-2">
            Total kawat: 100 meter<br>
            Dua kandang identik berdampingan
          </div>
        </div>
      </div>
    `,
},
{
    type: "bot",
    message: 
        "**Untuk menyelesaikan permasalahan di atas ikuti langkah-langkah berikut ini:**",
    icon: Search,
    delay: 1500,
},
{
    type: "bot",
    message: 
        "**a.** Pecahlah masalah menjadi langkah-langkah sederhana!",
    icon: Bot,
    delay: 1500,
    hasAnswerButton: true,
    correctionData: {
        soal: "Kandang dengan Luas Maksimum - 100 meter kawat, dua kandang identik",
        tahap: "Decomposition - Pecah masalah menjadi langkah sederhana",
        kunciJawabanFile: "https://is3.cloudhost.id/calcyon/jawaban-kandang-4.1.png"
    }
},
{
    type: "bot",
    message: 
        "**b.** Tentukan pola umum dari luas maksimum.",
    icon: Bot,
    delay: 1500,
    hasAnswerButton: true,
    correctionData: {
        soal: "Pola kandang: 3 pagar horizontal (panjang y) + 2 pagar vertikal (lebar x)",
        tahap: "Pattern Recognition - Pola umum luas maksimum",
        kunciJawabanFile: "https://is3.cloudhost.id/calcyon/jawaban-kandang-4.2.png"
    }
},
{
    type: "bot",
    message: 
        "**c.** Sederhanakan persoalan ke dalam satu variabel dengan menggunakan persamaan pembatas dari kawat.",
    icon: Bot,
    delay: 1800,
    hasAnswerButton: true,
    correctionData: {
        soal: "Abstraction: 3y + 2x = 100, L = 2xy, nyatakan L dalam satu variabel",
        tahap: "Abstraction - Sederhanakan ke satu variabel menggunakan constraint",
        kunciJawabanFile: "https://is3.cloudhost.id/calcyon/jawaban-kandang-4.3.png"
    }
},
{
    type: "bot",
    message: 
        "**d.** Gunakan langkah **algoritma** untuk menyelesaikan fungsi maksimum!",
    icon: Bot,
    delay: 2000,
    hasAnswerButton: true,
    correctionData: {
        soal: "Algorithm Design: L(x) = 100x - (3/2)x², cari L'(x)=0 dan uji maksimum",
        tahap: "Algorithm Design - Langkah sistematis mencari maksimum",
        kunciJawabanFile: "https://is3.cloudhost.id/calcyon/jawaban-kandang-4.4.png"
    }
}
];

export default learningContent;