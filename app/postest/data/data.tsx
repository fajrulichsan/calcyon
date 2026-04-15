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
            "Sekarang saatnya **POSTEST**! 📝✨ Mari kita praktikkan konsep model matematika dengan soal berikut:",
        icon: Bot,
        delay: 1500,
    },
    {
        type: "bot",
        message: 
            "**POSTEST SOAL** 🧮\n\n**Soal No. 1**\n\nSekarang giliran kamu!\n\n**Model Matematika Penularan Flu:**",
        icon: Bot,
        delay: 1800,
        hasMath: true,
        mathContent: `
          <div class="bg-indigo-50 p-4 rounded-lg border-l-4 border-indigo-500">
            <div class="text-center">
              <div class="text-lg font-mono text-indigo-700 mb-3">
                p(t) = 120t² - 2t³
              </div>
              <div class="text-sm text-indigo-600 mb-2">
                dengan 0 ≤ t ≤ 40
              </div>
              <div class="text-sm text-gray-700 text-left mt-4 px-2">
                <strong>Konteks:</strong> Sebuah kota di Indonesia dilanda epidemi flu Asia yang berasal dari unggas dan influenza manusia. Virus ini berasal dari Singapura. Petugas kesehatan membuat model matematika untuk memperkirakan penyebaran penyakit tersebut. Model tersebut menyatakan bahwa banyaknya orang yang sakit flu pada t hari setelah mulainya epidemi diberikan oleh fungsi di atas.
              </div>
              <div class="text-sm text-indigo-600 mt-3 font-semibold">
                Petugas kesehatan ingin menentukan laju penularan flu pada waktu tertentu.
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
            "**a.** Bagaimana cara mencari kapan jumlah penderita flu mencapai nilai maksimum dan minimum? Uraikan langkah-langkah kecil yang perlu dilakukan!\n\n💡 **Petunjuk:** Identifikasi apa yang diketahui, apa yang ditanyakan, dan langkah-langkah sistematis yang diperlukan.",
        icon: Bot,
        delay: 1500,
        hasAnswerButton: true,
        correctionData: {
            soal: "Sebuah kota di Indonesia dilanda epidemi flu Asia yang berasal dari unggas dan influenza manusia. Virus ini berasal dari Singapura. Petugas kesehatan membuat model matematika untuk memperkirakan penyebaran penyakit tersebut. Model tersebut menyatakan bahwa banyaknya orang yang sakit flu pada t hari setelah mulainya epidemi diberikan oleh fungsi: $p(t) = 120t^2 - 2t^3$ dengan $0 ≤ t ≤ 40$. Petugas kesehatan ingin menentukan kapan jumlah penderita flu mencapai nilai maksimum dan minimum.",
            tahap: "Bagaimana cara mencari kapan jumlah penderita flu mencapai nilai maksimum dan minimum? Uraikan langkah-langkah kecil yang perlu dilakukan!",
            kunciJawabanFile: "https://ztxuemfkctluybbmkrzi.supabase.co/storage/v1/object/public/calcyon/Soal%20Pretest/Postest%20Baru/Screenshot%202026-04-15%20at%2022.28.45.png",
            materi: "POSTEST SOAL 1",
            no: 1,
            aspekRubrik: "Dekomposisi"
        }
    },
    {
        type: "bot",
        message: 
            "**b.** Tuliskan konsep matematika yang relevan untuk menyelesaikan masalah ini! Jelaskan bagaimana konsep matematika tersebut dapat diterapkan dalam konteks ini!\n\n🔍 **Petunjuk:** Pikirkan tentang hubungan antara fungsi, turunan, dan nilai ekstrem (maksimum dan minimum).",
        icon: Bot,
        delay: 1500,
        hasAnswerButton: true,
        correctionData: {
            soal: "Sebuah kota di Indonesia dilanda epidemi flu Asia yang berasal dari unggas dan influenza manusia. Virus ini berasal dari Singapura. Petugas kesehatan membuat model matematika untuk memperkirakan penyebaran penyakit tersebut. Model tersebut menyatakan bahwa banyaknya orang yang sakit flu pada t hari setelah mulainya epidemi diberikan oleh fungsi: $p(t) = 120t^2 - 2t^3$ dengan $0 ≤ t ≤ 40$. Petugas kesehatan ingin menentukan kapan jumlah penderita flu mencapai nilai maksimum dan minimum.",
            tahap: "Tuliskan konsep matematika yang relevan untuk menyelesaikan masalah ini! Jelaskan bagaimana konsep matematika tersebut dapat diterapkan dalam konteks ini!",
            kunciJawabanFile: "https://ztxuemfkctluybbmkrzi.supabase.co/storage/v1/object/public/calcyon/Soal%20Pretest/Postest%20Baru/Screenshot%202026-04-15%20at%2022.28.52.png",
            materi: "POSTEST SOAL 1",
            no: 2,
            aspekRubrik: "Pengenalan Pola"
        }
    },
    {
        type: "bot",
        message: 
            "**c.** Apa informasi yang diperlukan untuk menghitung nilai maksimum dan minimum dalam kasus ini, dan apa informasi yang tidak diperlukan?\n\n📋 **Petunjuk:** Pisahkan data yang diperlukan untuk perhitungan dari informasi tambahan yang bersifat kontekstual.",
        icon: Bot,
        delay: 1800,
        hasAnswerButton: true,
        correctionData: {
            soal: "Sebuah kota di Indonesia dilanda epidemi flu Asia yang berasal dari unggas dan influenza manusia. Virus ini berasal dari Singapura. Petugas kesehatan membuat model matematika untuk memperkirakan penyebaran penyakit tersebut. Model tersebut menyatakan bahwa banyaknya orang yang sakit flu pada t hari setelah mulainya epidemi diberikan oleh fungsi: $p(t) = 120t^2 - 2t^3$ dengan $0 ≤ t ≤ 40$. Petugas kesehatan ingin menentukan kapan jumlah penderita flu mencapai nilai maksimum dan minimum.",
            tahap: "Apa informasi yang diperlukan untuk menghitung nilai maksimum dan minimum dalam kasus ini, dan apa informasi yang tidak diperlukan?",
            kunciJawabanFile: "https://ztxuemfkctluybbmkrzi.supabase.co/storage/v1/object/public/calcyon/Soal%20Pretest/Postest%20Baru/Screenshot%202026-04-15%20at%2022.28.58.png",
            materi: "POSTEST SOAL 1",
            no: 3,
            aspekRubrik: "Abstraksi"
        }
    },
    {
        type: "bot",
        message: 
            "**d.** Rancang sebuah algoritma (langkah-langkah terstruktur) untuk menghitung kapan jumlah penderita flu mencapai nilai maksimum dan minimum.\n\n⚙️ **Petunjuk:** Buat langkah-langkah sistematis dan terapkan pada masalah ini.",
        icon: Bot,
        delay: 2000,
        hasAnswerButton: true,
        correctionData: {
            soal: "Sebuah kota di Indonesia dilanda epidemi flu Asia yang berasal dari unggas dan influenza manusia. Virus ini berasal dari Singapura. Petugas kesehatan membuat model matematika untuk memperkirakan penyebaran penyakit tersebut. Model tersebut menyatakan bahwa banyaknya orang yang sakit flu pada t hari setelah mulainya epidemi diberikan oleh fungsi: $p(t) = 120t^2 - 2t^3$ dengan $0 ≤ t ≤ 40$. Petugas kesehatan ingin menentukan kapan jumlah penderita flu mencapai nilai maksimum dan minimum.",
            tahap: "Rancang sebuah algoritma (langkah-langkah terstruktur) untuk menghitung kapan jumlah penderita flu mencapai nilai maksimum dan minimum.",
            kunciJawabanFile: "https://ztxuemfkctluybbmkrzi.supabase.co/storage/v1/object/public/calcyon/Soal%20Pretest/Postest%20Baru/Screenshot%202026-04-15%20at%2022.29.05.png",
            materi: "POSTEST SOAL 1",
            no: 4,
            aspekRubrik: "Algoritma"
        }
    },
    {
        type: "bot",
        message: 
            "**POSTEST SOAL** 🧮\n\n**Soal No. 2**\n\n**Optimasi Kandang Hewan:**",
        icon: Bot,
        delay: 1800,
        hasMath: true,
        mathContent: `
          <div class="bg-green-50 p-4 rounded-lg border-l-4 border-green-500">
            <div class="text-center">
              <div class="text-lg font-mono text-green-700 mb-3">
                Luas A = xy
              </div>
              <div class="text-sm text-gray-700 text-left mt-4 px-2">
                <strong>Konteks:</strong> Seorang peternak kerbau mempunyai 20 m pagar kawat duri berwarna silver yang direncanakan untuk mengajar kandang hewan yang berbentuk persegi panjang dengan satu sisinya merupakan dinding tembok gudang. Tentukan ukuran kandang yang akan memaksimumkan luas daerah kandang hewan tersebut!
              </div>
              <div class="text-center mt-3">
                <img src="https://ztxuemfkctluybbmkrzi.supabase.co/storage/v1/object/public/calcyon/kuis/1755454598279-tcmjmq4qca.png" alt="Diagram kandang dengan tembok" class="mx-auto border border-gray-300"/>
                <div class="text-xs text-gray-600 mt-1">Tembok</div>
              </div>
            </div>
          </div>
        `,
    },
    {
        type: "bot",
        message: 
            "**a.** Tuliskan masalah utama pada permasalahan di atas! Tuliskan langkah-langkah untuk menyelesaikan masalah tersebut dengan memperhatikan kemonotonan dan kecekungan fungsi luas terhadap panjang sisi kandang!\n\n💡 **Petunjuk:** Identifikasi kendala (constraint) dan fungsi objektif yang akan dioptimasi.",
        icon: Bot,
        delay: 1500,
        hasAnswerButton: true,
        correctionData: {
            soal: "Seorang peternak kerbau mempunyai 20 m pagar kawat duri berwarna silver yang direncanakan untuk mengajar kandang hewan yang berbentuk persegi panjang dengan satu sisinya merupakan dinding tembok gudang. Tentukan ukuran kandang yang akan memaksimumkan luas daerah kandang hewan tersebut! Luas $A = xy$",
            tahap: "Tuliskan masalah utama pada permasalahan di atas! Tuliskan langkah-langkah untuk menyelesaikan masalah tersebut dengan memperhatikan kemonotonan dan kecekungan fungsi luas terhadap panjang sisi kandang!",
            kunciJawabanFile: "https://ztxuemfkctluybbmkrzi.supabase.co/storage/v1/object/public/calcyon/Soal%20Pretest/Postest%20Baru/Screenshot%202026-04-15%20at%2022.45.04.png",
            materi: "POSTEST SOAL 2",
            no: 1,
            aspekRubrik: "Dekomposisi"
        }
    },
    {
        type: "bot",
        message: 
            "**b.** Tuliskan konsep matematika yang relevan untuk menyelesaikan masalah ini! Jelaskan bagaimana konsep matematika tersebut dapat diterapkan dalam konteks ini!\n\n🔍 **Petunjuk:** Pikirkan tentang hubungan antara perimeter, luas, dan optimasi.",
        icon: Bot,
        delay: 1500,
        hasAnswerButton: true,
        correctionData: {
            soal: "Seorang peternak kerbau mempunyai 20 m pagar kawat duri berwarna silver yang direncanakan untuk mengajar kandang hewan yang berbentuk persegi panjang dengan satu sisinya merupakan dinding tembok gudang. Tentukan ukuran kandang yang akan memaksimumkan luas daerah kandang hewan tersebut! Luas $A = xy$",
            tahap: "Tuliskan konsep matematika yang relevan untuk menyelesaikan masalah ini! Jelaskan bagaimana konsep matematika tersebut dapat diterapkan dalam konteks ini!",
            kunciJawabanFile: "https://ztxuemfkctluybbmkrzi.supabase.co/storage/v1/object/public/calcyon/Soal%20Pretest/Postest%20Baru/Screenshot%202026-04-15%20at%2022.45.12.png",
            materi: "POSTEST SOAL 2",
            no: 2,
            aspekRubrik: "Pengenalan Pola"
        }
    },
    {
        type: "bot",
        message: 
            "**c.** Tentukan informasi yang diperlukan untuk menghitung luas maksimum dan informasi mana yang tidak berpengaruh dalam proses optimasi!\n\n📋 **Petunjuk:** Fokus pada data numerik dan hubungan geometris yang diperlukan.",
        icon: Bot,
        delay: 1800,
        hasAnswerButton: true,
        correctionData: {
            soal: "Seorang peternak kerbau mempunyai 20 m pagar kawat duri berwarna silver yang direncanakan untuk mengajar kandang hewan yang berbentuk persegi panjang dengan satu sisinya merupakan dinding tembok gudang. Tentukan ukuran kandang yang akan memaksimumkan luas daerah kandang hewan tersebut! Luas $A = xy$",
            tahap: "Tentukan informasi yang diperlukan untuk menghitung luas maksimum dan informasi mana yang tidak berpengaruh dalam proses optimasi!",
            kunciJawabanFile: "https://ztxuemfkctluybbmkrzi.supabase.co/storage/v1/object/public/calcyon/Soal%20Pretest/Postest%20Baru/Screenshot%202026-04-15%20at%2022.45.18.png",
            materi: "POSTEST SOAL 2",
            no: 3,
            aspekRubrik: "Abstraksi"
        }
    },
    {
        type: "bot",
        message: 
            "**d.** Rancang sebuah algoritma (langkah-langkah terstruktur) untuk menentukan ukuran kandang yang akan memaksimalkan luasnya!\n\n⚙️ **Petunjuk:** Gunakan konsep turunan untuk mencari nilai maksimum.",
        icon: Bot,
        delay: 2000,
        hasAnswerButton: true,
        correctionData: {
            soal: "Seorang peternak kerbau mempunyai 20 m pagar kawat duri berwarna silver yang direncanakan untuk mengajar kandang hewan yang berbentuk persegi panjang dengan satu sisinya merupakan dinding tembok gudang. Tentukan ukuran kandang yang akan memaksimumkan luas daerah kandang hewan tersebut! Luas $A = xy$",
            tahap: "Rancang sebuah algoritma (langkah-langkah terstruktur) untuk menentukan ukuran kandang yang akan memaksimalkan luasnya!",
            kunciJawabanFile: "https://ztxuemfkctluybbmkrzi.supabase.co/storage/v1/object/public/calcyon/Soal%20Pretest/Postest%20Baru/Screenshot%202026-04-15%20at%2022.45.25.png",
            materi: "POSTEST SOAL 2",
            no: 4,
            aspekRubrik: "Algoritma"
        }
    },
    {
        type: "bot",
        message: 
            "**POSTEST SOAL** 🧮\n\n**Soal No. 3**\n\n**Optimasi Volume Kotak:**",
        icon: Bot,
        delay: 1800,
        hasMath: true,
        mathContent: `
          <div class="bg-blue-50 p-4 rounded-lg border-l-4 border-blue-500">
            <div class="text-center">
              <div class="text-lg font-mono text-blue-700 mb-3">
                Volume = p × l × t
              </div>
              <div class="text-sm text-gray-700 text-left mt-4 px-2">
                <strong>Konteks:</strong> Sebuah perusahaan karton memproduksi kotak tanpa tutup dari lembaran karton persegi panjang berukuran 8 dm x 5 dm. Untuk membuat kotak, mereka memotong persegi identik dari keempat sudutnya, lalu melipat sisi-sisinya ke atas.
              </div>
              <div class="text-sm text-blue-600 mt-3 font-semibold">
                Tentukan ukuran potongan yang memaksimumkan volume kotak!
              </div>
            </div>
          </div>
        `,
    },
    {
        type: "bot",
        message: 
            "**a.** Tuliskan masalah utama pada permasalahan di atas! Tuliskan langkah-langkah untuk menyelesaikan masalah tersebut!\n\n💡 **Petunjuk:** Identifikasi apa yang diketahui, apa yang ditanyakan, dan langkah-langkah sistematis yang diperlukan.",
        icon: Bot,
        delay: 1500,
        hasAnswerButton: true,
        correctionData: {
            soal: "Sebuah perusahaan karton memproduksi kotak tanpa tutup dari lembaran karton persegi panjang berukuran 8 dm x 5 dm. Untuk membuat kotak, mereka memotong persegi identik dari keempat sudutnya, lalu melipat sisi-sisinya ke atas. Tentukan ukuran potongan yang memaksimumkan volume kotak!",
            tahap: "Tuliskan masalah utama pada permasalahan di atas! Tuliskan langkah-langkah untuk menyelesaikan masalah tersebut!",
            kunciJawabanFile: "https://ztxuemfkctluybbmkrzi.supabase.co/storage/v1/object/public/calcyon/Soal%20Pretest/Postest%20Baru/Screenshot%202026-04-15%20at%2022.49.09.png",
            materi: "POSTEST SOAL 3",
            no: 1,
            aspekRubrik: "Dekomposisi"
        }
    },
    {
        type: "bot",
        message: 
            "**b.** Tuliskan konsep matematika yang relevan untuk menyelesaikan masalah ini! Jelaskan bagaimana konsep matematika tersebut dapat diterapkan dalam konteks ini!\n\n🔍 **Petunjuk:** Pikirkan tentang hubungan antara fungsi, turunan, dan nilai ekstrem (maksimum).",
        icon: Bot,
        delay: 1500,
        hasAnswerButton: true,
        correctionData: {
            soal: "Sebuah perusahaan karton memproduksi kotak tanpa tutup dari lembaran karton persegi panjang berukuran 8 dm x 5 dm. Untuk membuat kotak, mereka memotong persegi identik dari keempat sudutnya, lalu melipat sisi-sisinya ke atas. Tentukan ukuran potongan yang memaksimumkan volume kotak!",
            tahap: "Tuliskan konsep matematika yang relevan untuk menyelesaikan masalah ini! Jelaskan bagaimana konsep matematika tersebut dapat diterapkan dalam konteks ini!",
            kunciJawabanFile: "https://ztxuemfkctluybbmkrzi.supabase.co/storage/v1/object/public/calcyon/Soal%20Pretest/Postest%20Baru/Screenshot%202026-04-15%20at%2022.49.15.png",
            materi: "POSTEST SOAL 3",
            no: 2,
            aspekRubrik: "Pengenalan Pola"
        }
    },
    {
        type: "bot",
        message: 
            "**c.** Identifikasi informasi penting dan informasi yang tidak relevan dalam penyelesaian masalah di atas.\n\n📋 **Petunjuk:** Pisahkan data yang diperlukan untuk perhitungan dari informasi tambahan yang bersifat kontekstual.",
        icon: Bot,
        delay: 1800,
        hasAnswerButton: true,
        correctionData: {
            soal: "Sebuah perusahaan karton memproduksi kotak tanpa tutup dari lembaran karton persegi panjang berukuran 8 dm x 5 dm. Untuk membuat kotak, mereka memotong persegi identik dari keempat sudutnya, lalu melipat sisi-sisinya ke atas. Tentukan ukuran potongan yang memaksimumkan volume kotak!",
            tahap: "Identifikasi informasi penting dan informasi yang tidak relevan dalam penyelesaian masalah di atas.",
            kunciJawabanFile: "https://ztxuemfkctluybbmkrzi.supabase.co/storage/v1/object/public/calcyon/Soal%20Pretest/Postest%20Baru/Screenshot%202026-04-15%20at%2022.49.20.png",
            materi: "POSTEST SOAL 3",
            no: 3,
            aspekRubrik: "Abstraksi"
        }
    },
    {
        type: "bot",
        message: 
            "**d.** Rancang sebuah algoritma (langkah-langkah terstruktur) untuk menentukan ukuran persegi yang harus dipotong agar volume kotak maksimum. Algoritma ini dapat melibatkan metode optimasi (misalnya, mencari nilai maksimum fungsi). Gunakan algoritma yang telah Anda rancang untuk menghitung ukuran persegi dan volume kotak maksimum yang dapat dibuat.\n\n⚙️ **Petunjuk:** Gunakan konsep turunan untuk mencari nilai maksimum.",
        icon: Bot,
        delay: 2000,
        hasAnswerButton: true,
        correctionData: {
            soal: "Sebuah perusahaan karton memproduksi kotak tanpa tutup dari lembaran karton persegi panjang berukuran 8 dm x 5 dm. Untuk membuat kotak, mereka memotong persegi identik dari keempat sudutnya, lalu melipat sisi-sisinya ke atas. Tentukan ukuran potongan yang memaksimumkan volume kotak!",
            tahap: "Rancang sebuah algoritma (langkah-langkah terstruktur) untuk menentukan ukuran persegi yang harus dipotong agar volume kotak maksimum. Algoritma ini dapat melibatkan metode optimasi (misalnya, mencari nilai maksimum fungsi). Gunakan algoritma yang telah Anda rancang untuk menghitung ukuran persegi dan volume kotak maksimum yang dapat dibuat.",
            kunciJawabanFile: "https://ztxuemfkctluybbmkrzi.supabase.co/storage/v1/object/public/calcyon/Soal%20Pretest/Postest%20Baru/Screenshot%202026-04-15%20at%2022.49.26.png",
            materi: "POSTEST SOAL 3",
            no: 4,
            aspekRubrik: "Algoritma"
        }
    },
    {
        type: "bot",
        message: 
            "**POSTEST SOAL** 🧮\n\n**Soal No. 4**\n\n**Masalah Perjalanan Dua Kapal:**",
        icon: Bot,
        delay: 1800,
        hasMath: true,
        mathContent: `
          <div class="bg-purple-50 p-4 rounded-lg border-l-4 border-purple-500">
            <div class="text-center">
              <div class="text-lg font-mono text-purple-700 mb-3">
                Jarak = f(waktu)
              </div>
              <div class="text-sm text-gray-700 text-left mt-4 px-2">
                <strong>Konteks:</strong> Pada pagi yang cerah dan angin sepoi-sepoi. Dua kapal, A dan B, memulai perjalanan mereka pada pukul 07.00. Pada saat itu, kapal A berada 60 mil tepat di sebelah timur kapal B. Kapal A berlayar lurus ke barat dengan kecepatan konstan 20 mil/jam. Kapal B berlayar ke arah tenggara dengan kecepatan konstan 30 mil/jam.
              </div>
              <div class="text-sm text-purple-600 mt-3 font-semibold">
                Kapan jarak antara kedua kapal akan minimum?
              </div>
            </div>
          </div>
        `,
    },
    {
        type: "bot",
        message: 
            "**a.** Tuliskan masalah utama pada permasalahan di atas! Tuliskan langkah-langkah untuk menyelesaikan masalah tersebut!\n\n💡 **Petunjuk:** Identifikasi apa yang diketahui, apa yang ditanyakan, dan langkah-langkah sistematis yang diperlukan.",
        icon: Bot,
        delay: 1500,
        hasAnswerButton: true,
        correctionData: {
            soal: "Pada pagi yang cerah dan angin sepoi-sepoi. Dua kapal, A dan B, memulai perjalanan mereka pada pukul 07.00. Pada saat itu, kapal A berada 60 mil tepat di sebelah timur kapal B. Kapal A berlayar lurus ke barat dengan kecepatan konstan 20 mil/jam. Kapal B berlayar ke arah tenggara dengan kecepatan konstan 30 mil/jam. Kapan jarak antara kedua kapal akan minimum?",
            tahap: "Tuliskan masalah utama pada permasalahan di atas! Tuliskan langkah-langkah untuk menyelesaikan masalah tersebut!",
            kunciJawabanFile: "https://ztxuemfkctluybbmkrzi.supabase.co/storage/v1/object/public/calcyon/Soal%20Pretest/Postest%20Baru/Screenshot%202026-04-15%20at%2022.51.02.png",
            materi: "POSTEST SOAL 4",
            no: 1,
            aspekRubrik: "Dekomposisi"
        }
    },
    {
        type: "bot",
        message: 
            "**b.** Tuliskan konsep matematika yang relevan untuk menyelesaikan masalah ini! Jelaskan bagaimana konsep matematika tersebut dapat diterapkan dalam konteks ini!\n\n🔍 **Petunjuk:** Pikirkan tentang sistem koordinat Cartesian, vektor, dan nilai ekstrem (minimum).",
        icon: Bot,
        delay: 1500,
        hasAnswerButton: true,
        correctionData: {
            soal: "Pada pagi yang cerah dan angin sepoi-sepoi. Dua kapal, A dan B, memulai perjalanan mereka pada pukul 07.00. Pada saat itu, kapal A berada 60 mil tepat di sebelah timur kapal B. Kapal A berlayar lurus ke barat dengan kecepatan konstan 20 mil/jam. Kapal B berlayar ke arah tenggara dengan kecepatan konstan 30 mil/jam. Kapan jarak antara kedua kapal akan minimum?",
            tahap: "Tuliskan konsep matematika yang relevan untuk menyelesaikan masalah ini! Jelaskan bagaimana konsep matematika tersebut dapat diterapkan dalam konteks ini!",
            kunciJawabanFile: "https://ztxuemfkctluybbmkrzi.supabase.co/storage/v1/object/public/calcyon/Soal%20Pretest/Postest%20Baru/Screenshot%202026-04-15%20at%2022.51.06.png",
            materi: "POSTEST SOAL 4",
            no: 2,
            aspekRubrik: "Pengenalan Pola"
        }
    },
    {
        type: "bot",
        message: 
            "**c.** Identifikasi informasi penting dan informasi yang tidak relevan dalam penyelesaian masalah di atas.\n\n📋 **Petunjuk:** Pisahkan data yang diperlukan untuk perhitungan dari informasi tambahan yang bersifat kontekstual.",
        icon: Bot,
        delay: 1800,
        hasAnswerButton: true,
        correctionData: {
            soal: "Pada pagi yang cerah dan angin sepoi-sepoi. Dua kapal, A dan B, memulai perjalanan mereka pada pukul 07.00. Pada saat itu, kapal A berada 60 mil tepat di sebelah timur kapal B. Kapal A berlayar lurus ke barat dengan kecepatan konstan 20 mil/jam. Kapal B berlayar ke arah tenggara dengan kecepatan konstan 30 mil/jam. Kapan jarak antara kedua kapal akan minimum?",
            tahap: "Identifikasi informasi penting dan informasi yang tidak relevan dalam penyelesaian masalah di atas.",
            kunciJawabanFile: "https://ztxuemfkctluybbmkrzi.supabase.co/storage/v1/object/public/calcyon/Soal%20Pretest/Postest%20Baru/Screenshot%202026-04-15%20at%2022.51.11.png",
            materi: "POSTEST SOAL 4",
            no: 3,
            aspekRubrik: "Abstraksi"
        }
    },
    {
        type: "bot",
        message: 
            "**d.** Rancang sebuah algoritma (langkah-langkah terstruktur) untuk menghitung jarak antara kedua kapal pada setiap waktu. Gunakan algoritma tersebut untuk menentukan pada waktu berapa jarak antara kedua kapal mencapai minimum. Anda mungkin perlu mencari cara untuk mengoptimalkan algoritma Anda agar lebih efisien.\n\n⚙️ **Petunjuk:** Gunakan kalkulus untuk mencari nilai minimum fungsi jarak.",
        icon: Bot,
        delay: 2000,
        hasAnswerButton: true,
        correctionData: {
            soal: "Pada pagi yang cerah dan angin sepoi-sepoi. Dua kapal, A dan B, memulai perjalanan mereka pada pukul 07.00. Pada saat itu, kapal A berada 60 mil tepat di sebelah timur kapal B. Kapal A berlayar lurus ke barat dengan kecepatan konstan 20 mil/jam. Kapal B berlayar ke arah tenggara dengan kecepatan konstan 30 mil/jam. Kapan jarak antara kedua kapal akan minimum?",
            tahap: "Rancang sebuah algoritma (langkah-langkah terstruktur) untuk menghitung jarak antara kedua kapal pada setiap waktu. Gunakan algoritma tersebut untuk menentukan pada waktu berapa jarak antara kedua kapal mencapai minimum. Anda mungkin perlu mencari cara untuk mengoptimalkan algoritma Anda agar lebih efisien.",
            kunciJawabanFile: "https://ztxuemfkctluybbmkrzi.supabase.co/storage/v1/object/public/calcyon/Soal%20Pretest/Postest%20Baru/Screenshot%202026-04-15%20at%2022.51.16.png",
            materi: "POSTEST SOAL 4",
            no: 4,
            aspekRubrik: "Algoritma"
        }
    },
];

export default learningContent;
