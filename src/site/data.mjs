// Static content for CekResiKu. All copy is original and written in Bahasa Indonesia.

export const SITE = {
  name: "CekResiKu",
  tagline: "Lacak paket dengan tenang.",
  description:
    "Cek resi online gratis untuk Lion Parcel, J&T Cargo, dan 9 kurir lainnya. Lihat status pengiriman, riwayat perjalanan paket, dan tautan pelacakan resmi.",
  locale: "id_ID",
  lang: "id",
  emailFallbackNote:
    "Email kontak belum diatur pada build lokal ini. Silakan gunakan tautan resmi kurir atau halaman FAQ untuk bantuan.",
};

export const DEFAULT_SITE_URL = "http://127.0.0.1:8787";

export const COURIERS = [
  {
    code: "lion",
    slug: "lion-parcel",
    name: "Lion Parcel",
    short: "LP",
    accent: 1,
    category: "Kurir utama",
    tagline: "Kurir pesawat & darat dengan jaringan nasional.",
    resiFormat: "Umumnya diawali 88LP (reguler) atau 77LP (retur).",
    metaTitle: "Cek Resi Lion Parcel Online – Lacak Paket & STT | CekResiKu",
    metaDescription:
      "Cek resi Lion Parcel online gratis. Masukkan nomor STT Lion Parcel untuk melihat status, riwayat perjalanan, dan waktu pembaruan paket. Ada tautan resmi sebagai cadangan.",
    h1: "Cek Resi Lion Parcel Online",
    lead:
      "Masukkan nomor STT Lion Parcel untuk melihat status pengiriman paket Anda. CekResiKu menampilkan data dari penyedia pelacakan, lengkap dengan tautan resmi Lion Parcel.",
    intro: [
      "Lion Parcel adalah layanan pengiriman paket dari Lion Air Group yang melayani pengiriman udara dan darat ke banyak kota di Indonesia. Nomor resi Lion Parcel sering disebut STT (Surat Tanda Terima). Saat paket bergerak dari gudang asal ke kota tujuan, statusnya diperbarui di sistem Lion Parcel.",
      "Gunakan halaman ini untuk mengecek posisi paket dengan nomor STT yang tertera pada bukti pengiriman. Jika hasil dari penyedia belum muncul, Anda dapat membuka halaman pelacakan resmi Lion Parcel melalui tautan cadangan di bawah.",
    ],
    steps: [
      "Temukan nomor STT pada bukti kirim, label paket, atau pesan konfirmasi penjual.",
      "Ketik nomor resi di kolom pencarian. Huruf besar dan kecil tidak dibedakan.",
      "Pilih Lion Parcel, lalu tekan tombol Lacak Paket untuk melihat status terbaru.",
    ],
    tips: [
      "Periksa kembali karakter yang mirip, seperti angka 0 dan huruf O, atau angka 1 dan huruf I.",
      "Simpan nomor STT sampai paket diterima. Nomor ini dibutuhkan jika Anda perlu mengajukan klaim.",
      "Jika paket dikirim melalui marketplace, nomor resi biasanya muncul di halaman detail pesanan.",
    ],
    faqs: [
      {
        q: "Apa itu nomor STT Lion Parcel?",
        a: "STT adalah singkatan dari Surat Tanda Terima, yaitu nomor unik yang menjadi identitas pengiriman Lion Parcel. Nomor ini dipakai untuk melacak paket dan biasanya tercetak pada bukti kirim.",
      },
      {
        q: "Berapa lama status resi Lion Parcel diperbarui?",
        a: "Status diperbarui saat paket melewati proses scan di gerai, gudang, atau saat diserahkan ke penerima. Jeda pembaruan bisa berbeda tergantung rute dan jam operasional. Data di situs ini mengikuti pembaruan dari penyedia pelacakan.",
      },
      {
        q: "Mengapa resi Lion Parcel saya tidak ditemukan?",
        a: "Nomor resi mungkin salah ketik, paket baru saja dibuat dan belum dipindai, atau data belum tersedia di penyedia pelacakan. Coba lagi beberapa jam kemudian dan bandingkan dengan pelacakan resmi Lion Parcel.",
      },
      {
        q: "Apakah CekResiKu situs resmi Lion Parcel?",
        a: "Bukan. CekResiKu adalah situs pelacak independen dan tidak berafiliasi dengan Lion Parcel. Nama dan merek dagang tetap milik pemiliknya masing-masing.",
      },
    ],
    officialUrl: "https://lionparcel.com/track",
    officialLabel: "Lacak resmi di Lion Parcel",
  },
  {
    code: "jnt_cargo",
    slug: "jt-cargo",
    name: "J&T Cargo",
    short: "JC",
    accent: 2,
    category: "Kurir utama",
    tagline: "Pengiriman kargo untuk paket besar dan bisnis.",
    resiFormat: "Umumnya 12 digit angka dan sering diawali 200.",
    metaTitle: "Cek Resi J&T Cargo Online – Lacak Paket Cargo | CekResiKu",
    metaDescription:
      "Cek resi J&T Cargo online gratis. Lacak paket kargo dengan nomor resi untuk melihat status, riwayat pengiriman, dan waktu pembaruan. Tersedia tautan pelacakan resmi.",
    h1: "Cek Resi J&T Cargo Online",
    lead:
      "Lacak paket kargo J&T Cargo dengan mudah. Masukkan nomor resi, lihat status pengiriman terbaru, dan buka tautan resmi J&T Cargo bila membutuhkan informasi tambahan.",
    intro: [
      "J&T Cargo adalah layanan pengiriman kargo dari ekosistem J&T di Indonesia. Layanan ini banyak dipakai untuk paket berukuran besar, barang usaha, dan pengiriman dengan volume lebih berat dibanding kurir reguler. Nomor resi J&T Cargo umumnya berupa 12 digit angka.",
      "Halaman ini membantu Anda mengecek posisi kiriman J&T Cargo tanpa perlu membuat akun. Data pelacakan diambil dari penyedia pihak ketiga. Selalu cocokkan informasi penting, seperti jadwal pengantaran atau klaim, dengan layanan resmi J&T Cargo.",
    ],
    steps: [
      "Catat nomor resi 12 digit dari label paket atau halaman pesanan Anda.",
      "Masukkan nomor tersebut di kolom pencarian dan pilih J&T Cargo.",
      "Tekan Lacak Paket. Status dan riwayat perjalanan akan muncul bila tersedia.",
    ],
    tips: [
      "J&T Cargo berbeda dari J&T Express. Pastikan Anda memilih nama layanan yang sesuai dengan label paket.",
      "Untuk paket usaha, simpan nomor resi di catatan terpisah agar mudah dicek ulang.",
      "Jika nomor resi tidak ditemukan, tanyakan kepada pengirim apakah paket sudah diserahkan ke gerai J&T Cargo.",
    ],
    faqs: [
      {
        q: "Apa perbedaan J&T Cargo dan J&T Express?",
        a: "J&T Cargo berfokus pada pengiriman kargo dengan berat atau ukuran lebih besar, sedangkan J&T Express melayani paket reguler sehari-hari. Keduanya memiliki nomor resi dan kanal pelacakan yang berbeda.",
      },
      {
        q: "Bagaimana format nomor resi J&T Cargo?",
        a: "Nomor resi J&T Cargo umumnya terdiri dari 12 digit angka dan sering diawali angka 200. Format ini dapat berubah, jadi selalu gunakan nomor lengkap yang tercantum pada label pengiriman.",
      },
      {
        q: "Mengapa status J&T Cargo tidak berubah?",
        a: "Status hanya berubah setelah paket dipindai di titik layanan berikutnya. Pada rute antar pulau atau akhir pekan, jeda pembaruan bisa lebih panjang. Cek kembali secara berkala di halaman ini atau di situs resmi J&T Cargo.",
      },
      {
        q: "Apakah CekResiKu berafiliasi dengan J&T Cargo?",
        a: "Tidak. CekResiKu adalah situs independen. Kami tidak mewakili J&T Cargo dan tidak menangani klaim atau perubahan alamat pengiriman.",
      },
    ],
    officialUrl: "https://jtcargo.id/networkQuery",
    officialLabel: "Lacak resmi di J&T Cargo",
  },
  {
    code: "jne",
    slug: "jne",
    name: "JNE",
    short: "JNE",
    accent: 3,
    category: "Kurir nasional",
    tagline: "Kurir ekspres dengan layanan reguler dan kargo.",
    resiFormat: "Lihat nomor lengkap pada bukti kirim atau label paket.",
    metaTitle: "Cek Resi JNE Online – Lacak Paket & Status Kiriman | CekResiKu",
    metaDescription:
      "Cek resi JNE online gratis. Lacak paket JNE dengan nomor resi dan lihat status pengiriman terbaru. Panduan singkat serta tautan pelacakan resmi JNE tersedia.",
    h1: "Cek Resi JNE Online",
    lead:
      "Cek posisi paket JNE dengan nomor resi Anda. Halaman ini menampilkan status dari penyedia pelacakan dan menyediakan tautan resmi JNE sebagai pembanding.",
    intro: [
      "JNE adalah salah satu kurir nasional yang paling dikenal di Indonesia. Layanannya mencakup pengiriman reguler, ekspres, hingga kargo untuk kebutuhan usaha. Setiap paket JNE memiliki nomor resi yang dipakai untuk memantau perjalanan kiriman.",
      "Gunakan formulir di halaman ini untuk melacak paket JNE Anda. Jika paket baru diserahkan ke agen, beri waktu beberapa jam agar data muncul di sistem pelacakan. Untuk informasi layanan, gunakan situs resmi JNE.",
    ],
    steps: [
      "Ambil nomor resi JNE dari struk, label, atau email konfirmasi penjual.",
      "Masukkan nomor resi pada formulir, lalu pilih JNE.",
      "Tekan Lacak Paket dan baca status terbaru yang tampil.",
    ],
    tips: [
      "Nomor resi JNE dapat terdiri dari huruf dan angka. Salin persis seperti yang tertulis.",
      "Jika Anda menerima paket tanpa resi, mintalah bukti kirim kepada pengirim.",
      "Gunakan tautan resmi JNE untuk memastikan jadwal pengantaran di kota Anda.",
    ],
    faqs: [
      {
        q: "Di mana saya bisa melihat nomor resi JNE?",
        a: "Nomor resi JNE tercantum pada label paket, struk pengiriman, atau halaman pesanan di marketplace. Mintalah nomor tersebut kepada pengirim bila Anda tidak menemukannya.",
      },
      {
        q: "Apakah hasil pelacakan JNE di sini selalu sama dengan situs resmi?",
        a: "Data berasal dari penyedia pelacakan pihak ketiga, sehingga bisa tertinggal beberapa saat dari situs resmi JNE. Selalu gunakan situs resmi JNE untuk keputusan penting seperti klaim.",
      },
      {
        q: "Paket JNE saya tertahan di satu kota, apa yang harus dilakukan?",
        a: "Tunggu pembaruan berikutnya, lalu hubungi layanan pelanggan JNE dengan menyebutkan nomor resi. CekResiKu tidak dapat mengubah status atau mempercepat pengiriman.",
      },
    ],
    officialUrl: "https://www.jne.co.id/tracking-package",
    officialLabel: "Lacak resmi di JNE",
  },
  {
    code: "jnt",
    slug: "jnt-express",
    name: "J&T Express",
    short: "JT",
    accent: 4,
    category: "Kurir nasional",
    tagline: "Kurir paket reguler untuk kebutuhan harian.",
    resiFormat: "Umumnya diawali JP atau berupa rangkaian angka pada label.",
    metaTitle: "Cek Resi J&T Express Online – Lacak Paket | CekResiKu",
    metaDescription:
      "Cek resi J&T Express online gratis. Lacak paket J&T Express dengan nomor resi, lihat status pengiriman, dan buka tautan resmi J&T untuk informasi lanjutan.",
    h1: "Cek Resi J&T Express Online",
    lead:
      "Lacak paket J&T Express dengan cepat. Masukkan nomor resi untuk melihat status perjalanan paket dari penyedia pelacakan dan tautan resmi J&T Express.",
    intro: [
      "J&T Express melayani pengiriman paket reguler untuk pembeli dan penjual online di Indonesia. Paket J&T Express memiliki nomor resi yang berbeda dari J&T Cargo, jadi pastikan Anda memilih layanan yang benar.",
      "Halaman ini memudahkan Anda mengecek resi J&T Express tanpa aplikasi tambahan. Hasil pelacakan bergantung pada ketersediaan data dari penyedia. Jika hasil belum muncul, gunakan tautan resmi J&T Express di bawah.",
    ],
    steps: [
      "Salin nomor resi dari label paket atau halaman transaksi marketplace.",
      "Ketik nomor resi dan pilih J&T Express pada menu kurir.",
      "Tekan Lacak Paket untuk melihat status yang tersedia.",
    ],
    tips: [
      "Jangan tertukar antara J&T Express dan J&T Cargo. Periksa kembali tulisan pada label.",
      "Paket yang baru dijemput kurir bisa belum menampilkan riwayat perjalanan.",
      "Simpan bukti kirim sampai paket diterima dengan baik.",
    ],
    faqs: [
      {
        q: "Berapa lama paket J&T Express muncul di pelacakan?",
        a: "Paket biasanya muncul setelah dipindai di gudang atau titik pengantaran pertama. Proses ini bisa memerlukan beberapa jam setelah paket dijemput.",
      },
      {
        q: "Apakah nomor resi J&T Cargo bisa dicek di halaman ini?",
        a: "Gunakan halaman Cek Resi J&T Cargo untuk kiriman kargo. Halaman J&T Express ini ditujukan untuk layanan paket reguler.",
      },
      {
        q: "Apa yang harus dilakukan jika resi J&T Express tidak valid?",
        a: "Periksa kembali penulisan nomor dan pastikan tidak ada spasi berlebih. Bila tetap gagal, hubungi penjual atau layanan resmi J&T Express.",
      },
    ],
    officialUrl: "https://www.jet.co.id/tracking",
    officialLabel: "Lacak resmi di J&T Express",
  },
  {
    code: "sicepat",
    slug: "sicepat",
    name: "SiCepat Express",
    short: "SC",
    accent: 5,
    category: "Kurir nasional",
    tagline: "Kurir ekspres dengan banyak pilihan layanan.",
    resiFormat: "Gunakan nomor lengkap dari label atau bukti kirim.",
    metaTitle: "Cek Resi SiCepat Online – Lacak Paket Ekspres | CekResiKu",
    metaDescription:
      "Cek resi SiCepat online gratis. Lacak paket SiCepat dengan nomor resi untuk melihat status pengiriman dan riwayat perjalanan. Tautan resmi SiCepat tersedia.",
    h1: "Cek Resi SiCepat Online",
    lead:
      "Pantau paket SiCepat Anda dengan nomor resi. CekResiKu menampilkan status dan riwayat pengiriman bila data tersedia dari penyedia pelacakan.",
    intro: [
      "SiCepat Express menawarkan berbagai layanan pengiriman, mulai dari paket reguler hingga layanan cepat untuk kebutuhan mendesak. Nomor resi SiCepat tercantum pada label dan bukti pengiriman.",
      "Gunakan halaman ini untuk mengecek posisi paket Anda. Ingat bahwa situs ini independen dan data dapat berbeda beberapa saat dari aplikasi resmi SiCepat.",
    ],
    steps: [
      "Siapkan nomor resi SiCepat dari label paket.",
      "Masukkan nomor resi pada kolom pencarian dan pilih SiCepat Express.",
      "Tekan Lacak Paket, lalu periksa status terbaru yang muncul.",
    ],
    tips: [
      "Ketik nomor tanpa tanda kutip atau spasi tambahan.",
      "Untuk layanan bernilai tinggi, simpan tangkapan layar status pengiriman.",
      "Gunakan kanal resmi SiCepat untuk mengatur ulang jadwal antar.",
    ],
    faqs: [
      {
        q: "Bagaimana cara cek resi SiCepat tanpa aplikasi?",
        a: "Anda bisa menggunakan formulir di halaman ini. Masukkan nomor resi, pilih SiCepat Express, lalu tekan Lacak Paket. Anda juga dapat membuka situs resmi SiCepat.",
      },
      {
        q: "Kenapa riwayat paket SiCepat belum lengkap?",
        a: "Riwayat mengikuti hasil scan di setiap titik layanan. Jika paket masih dalam perjalanan, peristiwa terbaru mungkin belum tercatat.",
      },
      {
        q: "Apakah data pelacakan di sini resmi?",
        a: "Data berasal dari penyedia pelacakan pihak ketiga, bukan dari kantor SiCepat. Gunakan situs resmi untuk keperluan klaim atau pengaduan.",
      },
    ],
    officialUrl: "https://www.sicepat.com/checkAwb",
    officialLabel: "Lacak resmi di SiCepat",
  },
  {
    code: "anteraja",
    slug: "anteraja",
    name: "AnterAja",
    short: "AA",
    accent: 6,
    category: "Kurir nasional",
    tagline: "Layanan pengiriman dengan jangkauan luas.",
    resiFormat: "Umumnya berupa rangkaian angka pada label pengiriman.",
    metaTitle: "Cek Resi AnterAja Online – Lacak Paket | CekResiKu",
    metaDescription:
      "Cek resi AnterAja online gratis. Masukkan nomor resi untuk melihat status pengiriman paket AnterAja dan tautan pelacakan resminya.",
    h1: "Cek Resi AnterAja Online",
    lead:
      "Lacak paket AnterAja dengan nomor resi Anda. Lihat status pengiriman yang tersedia dan bandingkan dengan tautan resmi AnterAja.",
    intro: [
      "AnterAja melayani pengiriman paket untuk pelanggan individu maupun pelaku usaha. Paket AnterAja dapat dipantau melalui nomor resi yang diberikan saat pengiriman dibuat.",
      "Masukkan nomor resi di bawah untuk mengecek status paket. Jika data tidak muncul, pastikan paket sudah diserahkan ke AnterAja dan nomor resi sudah benar.",
    ],
    steps: [
      "Ambil nomor resi dari bukti pengiriman atau halaman pesanan.",
      "Masukkan nomor resi dan pilih AnterAja.",
      "Klik Lacak Paket untuk melihat status yang tersedia.",
    ],
    tips: [
      "Cek kembali jumlah digit nomor resi sebelum melacak.",
      "Nomor resi marketplace kadang tercantum dengan tanda hubung. Pertahankan format aslinya.",
      "Hubungi penjual jika paket belum tercatat setelah satu hari kerja.",
    ],
    faqs: [
      {
        q: "Apakah CekResiKu bisa melacak semua layanan AnterAja?",
        a: "Pelacakan bergantung pada dukungan penyedia untuk kode kurir AnterAja. Bila data tidak tersedia, gunakan situs resmi AnterAja.",
      },
      {
        q: "Mengapa muncul pesan resi tidak ditemukan?",
        a: "Nomor resi mungkin belum terdaftar, salah ketik, atau data belum diteruskan ke penyedia pelacakan. Coba beberapa jam lagi.",
      },
      {
        q: "Bagaimana cara menghubungi AnterAja?",
        a: "Gunakan kanal layanan pelanggan resmi AnterAja yang tercantum di situs mereka. Siapkan nomor resi dan tanggal pengiriman.",
      },
    ],
    officialUrl: "https://anteraja.id/tracking",
    officialLabel: "Lacak resmi di AnterAja",
  },
  {
    code: "ninja",
    slug: "ninja-xpress",
    name: "Ninja Xpress",
    short: "NX",
    accent: 7,
    category: "Kurir nasional",
    tagline: "Kurir dengan layanan pengantaran ke penerima.",
    resiFormat: "Gunakan nomor lengkap dari label atau bukti kirim.",
    metaTitle: "Cek Resi Ninja Xpress Online – Lacak Paket | CekResiKu",
    metaDescription:
      "Cek resi Ninja Xpress online gratis. Lacak paket Ninja Xpress dengan nomor resi dan lihat status pengiriman terbaru serta tautan resmi.",
    h1: "Cek Resi Ninja Xpress Online",
    lead:
      "Cek status paket Ninja Xpress dengan nomor resi. Hasil pelacakan ditampilkan apa adanya dari penyedia, tanpa data buatan.",
    intro: [
      "Ninja Xpress mengirim paket ke berbagai wilayah Indonesia dengan dukungan pelacakan online. Nomor resi Ninja Xpress diberikan saat paket diterima di titik layanan.",
      "Gunakan formulir ini untuk melihat posisi paket Anda. Untuk perubahan pengantaran, hubungi layanan pelanggan resmi Ninja Xpress karena CekResiKu tidak memiliki akses ke data internal kurir.",
    ],
    steps: [
      "Temukan nomor resi pada label Ninja Xpress.",
      "Masukkan nomor resi dan pilih Ninja Xpress.",
      "Tekan Lacak Paket untuk melihat status terbaru.",
    ],
    tips: [
      "Masukkan nomor tanpa spasi di awal atau akhir.",
      "Jika paket dikirim untuk penerima lain, beri tahu mereka nomor resi agar bisa memantau.",
      "Simpan nomor resi sampai paket diterima.",
    ],
    faqs: [
      {
        q: "Di mana nomor resi Ninja Xpress tercantum?",
        a: "Nomor resi tercantum pada label paket, bukti kirim, atau notifikasi dari pengirim. Tanyakan kepada pengirim bila Anda tidak menerimanya.",
      },
      {
        q: "Kenapa paket Ninja Xpress belum muncul?",
        a: "Paket mungkin belum dipindai di fasilitas Ninja Xpress. Coba lacak kembali beberapa jam kemudian.",
      },
      {
        q: "Apakah situs ini resmi milik Ninja Xpress?",
        a: "Tidak. CekResiKu adalah pelacak independen. Hubungi Ninja Xpress melalui situs resmi untuk bantuan pengiriman.",
      },
    ],
    officialUrl: "https://www.ninjaxpress.co/id-id/tracking",
    officialLabel: "Lacak resmi di Ninja Xpress",
  },
  {
    code: "sap",
    slug: "sap-express",
    name: "SAP Express",
    short: "SAP",
    accent: 8,
    category: "Kurir nasional",
    tagline: "Kurir untuk pengiriman dokumen dan paket.",
    resiFormat: "Lihat nomor lengkap pada label atau bukti kirim.",
    metaTitle: "Cek Resi SAP Express Online – Lacak Paket | CekResiKu",
    metaDescription:
      "Cek resi SAP Express online gratis. Lacak paket SAP Express dengan nomor resi untuk melihat status pengiriman dan tautan pelacakan resmi.",
    h1: "Cek Resi SAP Express Online",
    lead:
      "Pantau kiriman SAP Express dengan nomor resi Anda. Status yang tampil berasal dari penyedia pelacakan dan dapat berbeda dari situs resmi.",
    intro: [
      "SAP Express melayani pengiriman dokumen dan paket ke berbagai daerah. Setiap kiriman memiliki nomor resi untuk keperluan pelacakan.",
      "Gunakan halaman ini untuk mengecek status paket SAP Express. Jika hasil belum tersedia, buka situs resmi SAP Express dan masukkan nomor resi yang sama.",
    ],
    steps: [
      "Siapkan nomor resi SAP Express dari bukti kirim.",
      "Masukkan nomor resi, lalu pilih SAP Express.",
      "Tekan Lacak Paket untuk melihat status yang tersedia.",
    ],
    tips: [
      "Periksa kembali huruf dan angka yang mirip.",
      "Beri jeda beberapa jam setelah paket diserahkan ke petugas.",
      "Gunakan situs resmi untuk memastikan alamat pengantaran.",
    ],
    faqs: [
      {
        q: "Apakah SAP Express bisa dicek tanpa daftar?",
        a: "Bisa melalui halaman ini. Anda hanya perlu nomor resi yang benar.",
      },
      {
        q: "Mengapa status SAP Express tidak muncul?",
        a: "Data mungkin belum tersedia di penyedia atau nomor resi belum terdaftar. Coba beberapa saat lagi atau gunakan situs resmi SAP Express.",
      },
      {
        q: "Apakah hasil di sini bisa dipakai untuk klaim?",
        a: "Gunakan hasil dari situs resmi SAP Express untuk klaim. CekResiKu hanya menampilkan data dari penyedia pihak ketiga.",
      },
    ],
    officialUrl: "https://www.sapx.id/id/cek-awb",
    officialLabel: "Lacak resmi di SAP Express",
  },
  {
    code: "spx",
    slug: "spx",
    name: "SPX (Shopee Express)",
    short: "SPX",
    accent: 9,
    category: "Kurir marketplace",
    tagline: "Kurir pengiriman paket Shopee.",
    resiFormat: "Umumnya diawali SPX atau rangkaian angka pada label.",
    metaTitle: "Cek Resi SPX Shopee Express Online – Lacak Paket | CekResiKu",
    metaDescription:
      "Cek resi SPX (Shopee Express) online gratis. Lacak paket dengan nomor resi dan lihat status pengiriman yang tersedia beserta tautan resmi SPX.",
    h1: "Cek Resi SPX (Shopee Express) Online",
    lead:
      "Cek posisi paket SPX atau Shopee Express dengan nomor resi. Hasil hanya ditampilkan bila penyedia pelacakan mengembalikan data.",
    intro: [
      "SPX atau Shopee Express adalah layanan pengiriman yang banyak dipakai untuk paket belanja online. Nomor resi SPX tercantum di halaman pesanan Shopee dan pada label paket.",
      "Gunakan formulir di bawah untuk memantau paket SPX Anda. Untuk perubahan alamat atau pengantaran, hubungi layanan pelanggan SPX melalui aplikasi atau situs resmi.",
    ],
    steps: [
      "Buka halaman pesanan Shopee dan salin nomor resi SPX.",
      "Masukkan nomor resi, lalu pilih SPX (Shopee Express).",
      "Tekan Lacak Paket untuk melihat status yang tersedia.",
    ],
    tips: [
      "Jangan menambahkan spasi atau tanda baca saat menyalin nomor resi.",
      "Status di marketplace bisa berbeda beberapa saat dari penyedia pelacakan.",
      "Untuk paket terlambat, ajukan bantuan melalui pusat bantuan Shopee.",
    ],
    faqs: [
      {
        q: "Apakah SPX bisa dilacak di CekResiKu?",
        a: "Halaman ini menyiapkan kode kurir SPX untuk pelacakan. Hasil bergantung pada data yang dikembalikan penyedia. Bila tidak tersedia, gunakan halaman pesanan Shopee atau situs resmi SPX.",
      },
      {
        q: "Mengapa nomor resi SPX tidak ditemukan?",
        a: "Nomor mungkin belum aktif, salah salin, atau belum tersedia di penyedia pelacakan. Cek kembali nomor di halaman pesanan Anda.",
      },
      {
        q: "Apakah CekResiKu terhubung dengan akun Shopee?",
        a: "Tidak. CekResiKu tidak meminta akses ke akun Shopee atau data pribadi Anda.",
      },
    ],
    officialUrl: "https://spx.co.id/track",
    officialLabel: "Lacak resmi di SPX",
  },
  {
    code: "idx",
    slug: "id-express",
    name: "ID Express",
    short: "IDX",
    accent: 10,
    category: "Kurir nasional",
    tagline: "Kurir paket dengan layanan pelacakan online.",
    resiFormat: "Lihat nomor lengkap pada label atau bukti kirim.",
    metaTitle: "Cek Resi ID Express Online – Lacak Paket | CekResiKu",
    metaDescription:
      "Cek resi ID Express online gratis. Lacak paket ID Express dengan nomor resi untuk melihat status pengiriman dan tautan pelacakan resmi.",
    h1: "Cek Resi ID Express Online",
    lead:
      "Lacak paket ID Express dengan nomor resi Anda. Data ditampilkan dari penyedia pelacakan dan tidak pernah dibuat-buat.",
    intro: [
      "ID Express adalah layanan pengiriman paket yang melayani pengiriman ke banyak kota di Indonesia. Nomor resi ID Express diberikan saat paket dicatat di sistem kurir.",
      "Gunakan halaman ini untuk mengecek status kiriman. Simpan nomor resi dan bukti pengiriman sampai paket diterima dengan baik.",
    ],
    steps: [
      "Ambil nomor resi ID Express dari label atau bukti kirim.",
      "Masukkan nomor resi dan pilih ID Express.",
      "Tekan Lacak Paket untuk melihat status yang tersedia.",
    ],
    tips: [
      "Pastikan nomor resi sudah lengkap sebelum mencari.",
      "Jika paket belum muncul, tunggu proses scan pertama di fasilitas kurir.",
      "Gunakan situs resmi ID Express untuk pengaduan.",
    ],
    faqs: [
      {
        q: "Bagaimana cara melacak paket ID Express?",
        a: "Masukkan nomor resi pada halaman ini dan pilih ID Express. Anda juga bisa membuka situs resmi ID Express sebagai cadangan.",
      },
      {
        q: "Apakah data ID Express yang tampil selalu terbaru?",
        a: "Data dapat tertinggal dari sistem kurir karena berasal dari penyedia pelacakan. Untuk kepastian, cek situs resmi ID Express.",
      },
      {
        q: "Apa yang harus dilakukan jika paket belum diterima?",
        a: "Hubungi pengirim dan layanan pelanggan resmi ID Express dengan menyebutkan nomor resi. CekResiKu tidak dapat memproses klaim.",
      },
    ],
    officialUrl: "https://idexpress.com/lacak-paket",
    officialLabel: "Lacak resmi di ID Express",
  },
  {
    code: "paxel",
    slug: "paxel",
    name: "Paxel",
    short: "PX",
    accent: 11,
    category: "Kurir khusus",
    tagline: "Pengiriman same-day dan antar kota melalui locker.",
    resiFormat: "Gunakan nomor resi dari aplikasi atau bukti pengiriman Paxel.",
    metaTitle: "Cek Resi Paxel Online – Lacak Paket Same-Day | CekResiKu",
    metaDescription:
      "Cek resi Paxel online gratis. Lacak paket Paxel dengan nomor resi untuk melihat status pengiriman dan tautan resmi Paxel.",
    h1: "Cek Resi Paxel Online",
    lead:
      "Cek status kiriman Paxel dengan nomor resi. Halaman ini menampilkan data dari penyedia pelacakan dan menyediakan tautan resmi Paxel.",
    intro: [
      "Paxel melayani pengiriman same-day dan pengiriman antar kota dengan dukungan jaringan locker. Nomor resi Paxel dapat ditemukan di aplikasi atau bukti pengiriman.",
      "Masukkan nomor resi di bawah untuk melihat status paket. Jika paket sedang menuju locker, ikuti petunjuk pengambilan dari Paxel agar paket tidak tertahan.",
    ],
    steps: [
      "Salin nomor resi Paxel dari aplikasi atau bukti kirim.",
      "Masukkan nomor resi dan pilih Paxel.",
      "Tekan Lacak Paket untuk melihat status yang tersedia.",
    ],
    tips: [
      "Cek kode locker dan batas waktu pengambilan di aplikasi Paxel.",
      "Masukkan nomor resi tanpa spasi tambahan.",
      "Hubungi layanan resmi Paxel jika paket melewati batas waktu pengambilan.",
    ],
    faqs: [
      {
        q: "Apakah Paxel bisa dikirim ke luar kota?",
        a: "Paxel menyediakan layanan pengiriman same-day dan antar kota di wilayah tertentu. Ketersediaan layanan dapat berbeda per area.",
      },
      {
        q: "Mengapa resi Paxel tidak muncul?",
        a: "Nomor resi mungkin belum aktif atau belum tersedia di penyedia pelacakan. Periksa kembali nomor di aplikasi Paxel.",
      },
      {
        q: "Bagaimana cara mengambil paket di locker Paxel?",
        a: "Ikuti petunjuk di aplikasi Paxel atau pesan dari pengirim. Siapkan kode pengambilan sebelum batas waktu berakhir.",
      },
    ],
    officialUrl: "https://paxel.co/tracking",
    officialLabel: "Lacak resmi di Paxel",
  },
];

export const COURIER_BY_CODE = Object.fromEntries(COURIERS.map((c) => [c.code, c]));
export const COURIER_BY_SLUG = Object.fromEntries(COURIERS.map((c) => [c.slug, c]));

export const HOME_FAQ = [
  {
    q: "Apa itu CekResiKu?",
    a: "CekResiKu adalah situs pelacak paket independen asal Indonesia. Situs ini membantu Anda mengecek status kiriman dari beberapa kurir dengan satu formulir sederhana. Kami tidak berafiliasi dengan kurir mana pun.",
  },
  {
    q: "Apakah cek resi di CekResiKu gratis?",
    a: "Ya. Situs ini dapat dipakai tanpa biaya dan tanpa pendaftaran akun. Anda tidak perlu mengisi data pribadi untuk melacak paket.",
  },
  {
    q: "Kurir apa saja yang didukung?",
    a: "Tersedia 11 kurir: Lion Parcel, J&T Cargo, JNE, J&T Express, SiCepat Express, AnterAja, Ninja Xpress, SAP Express, SPX (Shopee Express), ID Express, dan Paxel. Lion Parcel dan J&T Cargo menjadi fokus utama.",
  },
  {
    q: "Dari mana data pelacakan berasal?",
    a: "Data pelacakan diambil dari penyedia pihak ketiga yang terhubung ke backend CekResiKu. Kami tidak membuat status, riwayat, atau waktu pembaruan secara manual.",
  },
  {
    q: "Apakah pelacakan langsung sudah terverifikasi?",
    a: "Belum sepenuhnya. Pelacakan langsung masih berstatus uji. Kami belum memverifikasi hasil dengan nomor resi nyata dari semua kurir dan belum menerima izin tertulis untuk penggunaan publik. Jika penyedia tidak mengembalikan data, situs akan menampilkan pesan kesalahan yang jujur.",
  },
  {
    q: "Mengapa nomor resi saya tidak ditemukan?",
    a: "Nomor resi bisa salah ketik, paket belum dipindai, data belum diteruskan oleh penyedia, atau endpoint pelacakan belum mendukung kiriman tersebut. Periksa kembali nomor dan coba beberapa saat lagi melalui tautan resmi kurir.",
  },
  {
    q: "Apakah saya perlu memilih kurir?",
    a: "Tidak wajib. Pilih deteksi otomatis bila Anda tidak yakin. Namun memilih kurir yang benar membantu saat penyedia membutuhkan kode kurir, dan memudahkan kami menampilkan tautan resmi yang tepat.",
  },
  {
    q: "Apakah nomor resi saya disimpan?",
    a: "Nomor resi yang Anda lacak dikirim ke backend untuk diambil datanya. Riwayat pencarian terakhir hanya disimpan di penyimpanan lokal browser Anda dan dapat dihapus kapan saja. Kami tidak membuat akun atau menyimpan profil pengguna di situs versi ini.",
  },
  {
    q: "Seberapa sering status paket diperbarui?",
    a: "Pembaruan mengikuti jadwal scan kurir dan penyedia pelacakan. Hasil yang sama dapat disimpan sementara di server untuk mengurangi panggilan ke penyedia. Waktu pengambilan data ditampilkan pada hasil pelacakan.",
  },
  {
    q: "Apakah CekResiKu situs resmi kurir?",
    a: "Bukan. Semua nama, logo, dan merek dagang kurir adalah milik pemiliknya. Untuk klaim, perubahan alamat, atau pengaduan, hubungi layanan pelanggan resmi kurir terkait.",
  },
];

export const BLOG_POSTS = [
  {
    slug: "cara-cek-resi-lion-parcel",
    title: "Cara Cek Resi Lion Parcel Online dan Arti Statusnya",
    description:
      "Panduan lengkap cek resi Lion Parcel: menemukan nomor STT, melacak paket online, membaca status, dan langkah jika resi tidak ditemukan.",
    category: "Panduan Kurir",
    date: "2026-12-10",
    body: `
<p>Lion Parcel memakai istilah STT untuk nomor resi. STT adalah singkatan dari Surat Tanda Terima. Nomor ini menjadi identitas paket selama dikirim dari kota asal sampai ke penerima. Dengan nomor STT, Anda bisa mengetahui apakah paket masih di gudang, sedang dalam perjalanan, atau sudah diantarkan.</p>
<h2>Di mana menemukan nomor STT Lion Parcel?</h2>
<p>Nomor STT tercantum di beberapa tempat. Mulailah dari bukti kirim yang diberikan petugas gerai. Jika Anda pembeli online, buka halaman pesanan di marketplace atau aplikasi belanja. Nomor resi biasanya ditampilkan setelah penjual menyerahkan paket ke Lion Parcel. Anda juga bisa memintanya langsung kepada pengirim.</p>
<h2>Langkah cek resi Lion Parcel online</h2>
<ol>
<li>Salin nomor STT tanpa spasi tambahan.</li>
<li>Buka halaman <a href="/kurir/lion-parcel/">Cek Resi Lion Parcel</a> di CekResiKu.</li>
<li>Masukkan nomor STT pada kolom pencarian, lalu pilih Lion Parcel.</li>
<li>Tekan tombol Lacak Paket dan tunggu hasil muncul.</li>
<li>Bandingkan hasil dengan halaman pelacakan resmi Lion Parcel jika ada perbedaan.</li>
</ol>
<h2>Membaca status pengiriman</h2>
<p>Status awal biasanya menunjukkan paket sudah diterima di gerai atau gudang. Setelah itu, paket akan melewati beberapa titik transit. Setiap peristiwa punya waktu dan keterangan lokasi. Status terakhir yang tercatat adalah posisi terbaru yang diketahui, bukan perkiraan posisi secara langsung.</p>
<p>Jika status tertulis dalam pengiriman, paket sedang bergerak menuju kota tujuan. Jeda pembaruan bisa terjadi saat akhir pekan, hari libur, atau ketika paket berpindah moda transportasi. Paket yang sudah tiba di kota tujuan belum tentu langsung diantarkan ke alamat penerima.</p>
<h2>Jika resi tidak ditemukan</h2>
<p>Ada tiga penyebab umum. Pertama, nomor resi salah ketik. Kedua, paket baru dibuat dan belum dipindai. Ketiga, data belum diteruskan ke penyedia pelacakan yang dipakai situs ini. Tunggu beberapa jam, lalu cek kembali. Untuk kepastian, gunakan tautan resmi Lion Parcel yang tersedia di halaman kurir.</p>
<h2>Tips agar paket aman</h2>
<p>Simpan nomor STT sampai paket diterima. Periksa kondisi paket di depan kurir sebelum menandatangani bukti terima. Jika paket rusak atau hilang, segera ajukan laporan ke Lion Parcel dengan bukti kirim dan nomor STT.</p>
`,
  },
  {
    slug: "cara-cek-resi-jnt-cargo",
    title: "Cara Cek Resi J&T Cargo Online dan Tips Jika Resi Tidak Ditemukan",
    description:
      "Cara melacak paket J&T Cargo dengan nomor resi 12 digit, memahami status kargo, dan menangani resi yang belum muncul.",
    category: "Panduan Kurir",
    date: "2026-12-08",
    body: `
<p>J&T Cargo melayani pengiriman kargo untuk paket besar, barang usaha, dan kiriman dengan volume lebih berat. Proses pelacakannya mirip kurir lain, tetapi ada beberapa hal yang perlu diperhatikan agar Anda tidak tertukar dengan J&T Express.</p>
<h2>Kenali format nomor resi J&T Cargo</h2>
<p>Nomor resi J&T Cargo umumnya terdiri dari 12 digit angka dan sering diawali angka 200. Format ini bisa berubah sewaktu-waktu, jadi selalu gunakan nomor lengkap yang tercetak pada label. Jangan menambahkan spasi atau tanda baca saat memasukkan nomor.</p>
<h2>Langkah melacak paket J&T Cargo</h2>
<ol>
<li>Catat nomor resi dari label paket atau halaman pesanan.</li>
<li>Buka halaman <a href="/kurir/jt-cargo/">Cek Resi J&T Cargo</a>.</li>
<li>Masukkan nomor resi dan pilih J&T Cargo.</li>
<li>Tekan Lacak Paket untuk melihat status yang tersedia.</li>
</ol>
<h2>Jangan tertukar dengan J&T Express</h2>
<p>J&T Express dan J&T Cargo adalah dua layanan berbeda. J&T Express biasa dipakai untuk paket reguler, sedangkan J&T Cargo lebih fokus pada kiriman kargo. Nomor resi keduanya tidak selalu bisa saling dicek. Lihat kembali label paket untuk memastikan nama layanan yang tertera.</p>
<h2>Status kargo tidak berubah, apa artinya?</h2>
<p>Paket kargo melewati proses bongkar muat di gudang dan bisa berpindah kendaraan. Status hanya diperbarui saat paket dipindai. Jika paket sedang berada di perjalanan antar kota, wajar bila tidak ada pembaruan selama beberapa jam atau satu hari. Catat waktu pembaruan terakhir sebelum menghubungi layanan pelanggan.</p>
<h2>Jika resi tidak ditemukan</h2>
<p>Pastikan paket sudah diserahkan ke gerai atau kurir J&T Cargo. Tanyakan kepada pengirim apakah nomor resi sudah benar. Jika paket baru diserahkan, beri waktu agar data masuk ke sistem. CekResiKu menampilkan pesan tidak ditemukan jika penyedia tidak memiliki data tersebut. Gunakan tautan resmi J&T Cargo sebagai cadangan.</p>
<h2>Untuk pengiriman usaha</h2>
<p>Simpan daftar nomor resi di spreadsheet atau catatan terpisah. Kolom yang berguna meliputi tanggal kirim, nama penerima, kota tujuan, dan status terakhir. Dengan begitu, Anda bisa memantau banyak paket tanpa kehilangan jejak.</p>
`,
  },
  {
    slug: "arti-status-resi-yang-sering-muncul",
    title: "Arti Status Resi yang Sering Muncul di Pelacakan Paket",
    description:
      "Pahami istilah status pengiriman seperti dalam proses, transit, delivered, dan returned agar tidak salah membaca informasi pelacakan.",
    category: "Dasar Pelacakan",
    date: "2026-12-05",
    body: `
<p>Setiap kurir punya gaya penulisan status yang berbeda. Ada yang memakai bahasa Indonesia, ada yang memakai bahasa Inggris. Walaupun katanya berbeda, maknanya sering sama. Berikut panduan singkat membaca status yang paling sering muncul.</p>
<h2>Status awal</h2>
<p><strong>Pending, created, atau order received</strong> berarti data pengiriman sudah dibuat, tetapi paket belum tentu sudah dijemput. <strong>Picked up atau dijemput</strong> berarti paket sudah diterima petugas atau kurir. Setelah status ini, paket biasanya menuju gudang sortir.</p>
<h2>Status dalam perjalanan</h2>
<p><strong>In transit, shipping, atau on process</strong> menunjukkan paket sedang bergerak. Keterangan tambahan biasanya menyebut kota atau fasilitas terakhir. Paket dapat melewati beberapa gudang sebelum mencapai kota tujuan. Ini normal untuk pengiriman antar pulau atau luar kota.</p>
<p><strong>Arrived at destination city</strong> berarti paket sudah tiba di kota tujuan. Namun, paket masih perlu diproses dan diantarkan oleh kurir. Status ini belum berarti paket sudah sampai di alamat penerima.</p>
<h2>Status pengantaran</h2>
<p><strong>Out for delivery</strong> atau <strong>sedang diantarkan</strong> berarti paket sudah dibawa kurir menuju alamat. Pastikan nomor telepon penerima aktif. <strong>Delivered</strong> atau <strong>terkirim</strong> berarti paket dicatat sudah diterima. Jika Anda belum menerima paket, segera hubungi kurir resmi.</p>
<h2>Status gagal dan retur</h2>
<p><strong>Delivery failed</strong> dapat terjadi karena alamat tidak ditemukan, penerima tidak di tempat, atau kendala lain. Kurir biasanya mencoba lagi atau meminta konfirmasi. <strong>Returned</strong> berarti paket dikembalikan ke pengirim. Status ini penting untuk penjual yang perlu menghubungi pembeli.</p>
<h2>Membaca keterangan yang bertentangan</h2>
<p>Terkadang status utama dan keterangan terakhir tidak sama karena data dari sistem yang berbeda. Utamakan peristiwa dengan waktu paling baru. Jika masih ragu, cek situs resmi kurir dan simpan tangkapan layar status sebagai bukti.</p>
`,
  },
  {
    slug: "perbedaan-jnt-express-dan-jnt-cargo",
    title: "Perbedaan J&T Express dan J&T Cargo yang Perlu Diketahui",
    description:
      "Penjelasan perbedaan layanan J&T Express dan J&T Cargo, mulai dari jenis paket, nomor resi, hingga cara melacak kiriman.",
    category: "Panduan Kurir",
    date: "2026-12-02",
    body: `
<p>Nama J&T Express dan J&T Cargo terdengar mirip, tetapi keduanya melayani kebutuhan berbeda. Salah memilih layanan saat melacak bisa membuat nomor resi tidak ditemukan.</p>
<h2>Fokus layanan</h2>
<p>J&T Express lebih dikenal untuk pengiriman paket reguler sehari-hari, termasuk pesanan marketplace. J&T Cargo berfokus pada kiriman kargo dengan ukuran atau berat lebih besar, misalnya barang usaha, perlengkapan rumah, atau kiriman dalam jumlah banyak.</p>
<h2>Nomor resi</h2>
<p>Nomor resi J&T Express umumnya berupa rangkaian huruf dan angka, sering diawali JP. Nomor resi J&T Cargo umumnya berupa 12 digit angka yang sering diawali 200. Walaupun begitu, format dapat berubah, jadi selalu cocokkan dengan label paket.</p>
<h2>Cara melacak</h2>
<p>Di CekResiKu, gunakan halaman <a href="/kurir/jnt-express/">Cek Resi J&T Express</a> untuk paket reguler dan halaman <a href="/kurir/jt-cargo/">Cek Resi J&T Cargo</a> untuk kiriman kargo. Jika Anda memilih kurir yang salah, hasil bisa kosong walaupun nomor resi benar.</p>
<h2>Layanan pengaduan</h2>
<p>Karena keduanya layanan yang berbeda, kanal bantuan dan prosedur klaim juga dapat berbeda. Simpan bukti kirim, nomor resi, dan tangkapan layar status. Hubungi layanan pelanggan resmi sesuai layanan yang tertera di label.</p>
<h2>Ringkasan</h2>
<p>Pilih J&T Express untuk paket reguler dan J&T Cargo untuk kiriman kargo. Periksa nama layanan di label sebelum melacak. Jika ragu, tanyakan kepada pengirim atau penjual agar tidak salah kanal.</p>
`,
  },
  {
    slug: "resi-tidak-ditemukan-penyebab-dan-solusi",
    title: "Resi Tidak Ditemukan? Ini Penyebab dan Solusinya",
    description:
      "Langkah menangani nomor resi yang tidak ditemukan, mulai dari memeriksa penulisan hingga menghubungi kurir resmi.",
    category: "Bantuan",
    date: "2026-11-28",
    body: `
<p>Pesan "resi tidak ditemukan" sering muncul saat melacak paket. Pesan ini tidak selalu berarti paket hilang. Sering kali penyebabnya sederhana dan bisa diperbaiki sendiri.</p>
<h2>1. Periksa kembali penulisan nomor</h2>
<p>Karakter yang mirip sering tertukar, misalnya angka 0 dengan huruf O, angka 1 dengan huruf I, atau angka 5 dengan huruf S. Pastikan juga tidak ada spasi atau tanda baca yang ikut tersalin. Cara paling aman adalah menyalin nomor langsung dari label atau halaman pesanan.</p>
<h2>2. Pastikan kurir sudah benar</h2>
<p>Beberapa marketplace memakai lebih dari satu kurir. Pastikan nama kurir yang Anda pilih sama dengan label paket. Kasus J&T Express dan J&T Cargo sering menjadi sumber kekeliruan.</p>
<h2>3. Beri waktu untuk pemindaian pertama</h2>
<p>Setelah paket diserahkan, diperlukan waktu agar data masuk ke sistem. Pada jam sibuk atau akhir pekan, proses ini bisa lebih lama. Coba lagi beberapa jam kemudian.</p>
<h2>4. Cek melalui kanal resmi kurir</h2>
<p>Setiap kurir memiliki halaman pelacakan resmi. Halaman resmi dapat memiliki data yang lebih baru daripada penyedia pihak ketiga. Tautan resmi tersedia di setiap halaman kurir CekResiKu.</p>
<h2>5. Hubungi pengirim atau penjual</h2>
<p>Tanyakan kapan paket diserahkan dan minta bukti kirim. Penjual biasanya memiliki akses ke dashboard pengiriman dan bisa memastikan nomor resi yang benar.</p>
<h2>Kapan perlu mengajukan klaim?</h2>
<p>Ajukan klaim ke kurir resmi jika status tidak bergerak dalam waktu lama, paket tercatat terkirim tetapi tidak Anda terima, atau paket rusak. Siapkan nomor resi, bukti kirim, dan kronologi singkat.</p>
`,
  },
  {
    slug: "tips-mengirim-paket-agar-aman",
    title: "8 Tips Mengirim Paket agar Aman Sampai Tujuan",
    description:
      "Tips praktis mengemas paket, menulis alamat, memilih layanan, dan menyimpan bukti kirim agar kiriman tiba dengan selamat.",
    category: "Tips Praktis",
    date: "2026-11-24",
    body: `
<p>Pengiriman yang aman dimulai sebelum paket diserahkan ke kurir. Dengan persiapan sederhana, risiko paket rusak atau salah alamat bisa dikurangi.</p>
<h2>1. Pilih ukuran kemasan yang pas</h2>
<p>Gunakan kardus dengan ukuran mendekati barang. Isi ruang kosong dengan kertas kemas atau gelembung udara. Barang yang bergerak di dalam kardus lebih mudah rusak.</p>
<h2>2. Lindungi barang pecah belah</h2>
<p>Bungkus setiap barang secara terpisah, lalu beri lapisan tambahan. Tulis tanda mudah pecah di sisi atas dan samping kardus.</p>
<h2>3. Rekatkan kardus dengan kuat</h2>
<p>Gunakan lakban lebar di sepanjang celah tengah dan sisi kardus. Jangan hanya menempel di bagian kecil. Untuk paket berat, gunakan dua lapis lakban.</p>
<h2>4. Tulis alamat dengan jelas</h2>
<p>Cantumkan nama penerima, nomor telepon yang aktif, nama jalan, nomor rumah, kelurahan, kecamatan, kota, dan kode pos. Tulis dengan huruf besar dan tinta yang tidak mudah luntur.</p>
<h2>5. Pilih layanan sesuai kebutuhan</h2>
<p>Untuk paket ringan, layanan reguler biasanya cukup. Untuk paket besar atau berat, pertimbangkan layanan kargo seperti <a href="/kurir/jt-cargo/">J&T Cargo</a>. Untuk kebutuhan cepat, periksa layanan ekspres di dekat lokasi Anda.</p>
<h2>6. Foto paket sebelum dikirim</h2>
<p>Ambil foto isi paket dan kemasan tertutup. Foto membantu jika terjadi sengketa atau klaim asuransi.</p>
<h2>7. Simpan bukti kirim dan nomor resi</h2>
<p>Nomor resi adalah kunci pelacakan. Simpan struk, nomor resi, dan nama kurir di satu tempat. Anda bisa memantau status melalui halaman kurir di CekResiKu.</p>
<h2>8. Beri tahu penerima</h2>
<p>Kirimkan nomor resi kepada penerima. Dengan begitu, penerima bisa bersiap menerima paket dan menghubungi Anda jika ada kendala.</p>
`,
  },
  {
    slug: "cara-membaca-timeline-pelacakan-paket",
    title: "Cara Membaca Timeline Pelacakan Paket dengan Benar",
    description:
      "Panduan membaca urutan waktu, lokasi, dan keterangan pada timeline pelacakan paket agar tidak salah menarik kesimpulan.",
    category: "Dasar Pelacakan",
    date: "2026-11-20",
    body: `
<p>Timeline pelacakan menampilkan perjalanan paket dalam urutan peristiwa. Setiap baris biasanya berisi waktu, lokasi, dan keterangan singkat. Memahami timeline membantu Anda tahu apakah paket bergerak normal atau perlu ditindaklanjuti.</p>
<h2>Mulai dari peristiwa terbaru</h2>
<p>Bacalah dari peristiwa dengan waktu paling baru. Itulah status paket yang paling mungkin saat ini. Peristiwa lama tetap berguna untuk melacak di mana paket terakhir dipindai sebelum tertahan.</p>
<h2>Perhatikan zona waktu</h2>
<p>Waktu pada pelacakan bisa memakai zona waktu setempat atau zona waktu sistem kurir. Perbedaan satu jam adalah hal biasa. Fokus pada urutan peristiwa, bukan hanya jamnya.</p>
<h2>Kenali pola perjalanan normal</h2>
<p>Paket biasanya melewati urutan berikut: dijemput, tiba di gudang asal, berangkat dari gudang asal, tiba di gudang tujuan, sedang diantarkan, lalu terkirim. Tidak semua paket menampilkan seluruh tahap karena perbedaan layanan.</p>
<h2>Tanda yang perlu diwaspadai</h2>
<p>Perhatikan status gagal antar, paket tertahan di gudang lebih dari beberapa hari tanpa alasan jelas, atau status terkirim padahal Anda belum menerima paket. Untuk kasus seperti ini, segera hubungi layanan pelanggan resmi kurir.</p>
<h2>Bedakan data dan perkiraan</h2>
<p>Timeline berisi kejadian yang sudah dipindai. Perkiraan tiba adalah hal berbeda. Jangan menganggap perkiraan sebagai janji, karena kondisi lalu lintas, cuaca, dan volume paket bisa memengaruhi waktu pengantaran.</p>
`,
  },
  {
    slug: "apa-itu-stt-lion-parcel",
    title: "Apa Itu STT Lion Parcel dan Bedanya dengan Nomor Resi",
    description:
      "Mengenal istilah STT pada Lion Parcel, fungsi nomor tersebut, dan cara memakainya untuk melacak paket.",
    category: "Panduan Kurir",
    date: "2026-11-16",
    body: `
<p>Di Lion Parcel, Anda mungkin mendengar istilah STT. STT adalah singkatan dari Surat Tanda Terima. Dalam praktik sehari-hari, STT merujuk pada nomor unik pengiriman yang dipakai untuk melacak paket.</p>
<h2>Apakah STT sama dengan nomor resi?</h2>
<p>Secara fungsi, keduanya sama. STT adalah identitas kiriman yang diberikan Lion Parcel, sedangkan nomor resi adalah istilah umum yang dipakai banyak kurir. Saat mengecek paket, gunakan nomor STT pada kolom nomor resi.</p>
<h2>Ciri format STT Lion Parcel</h2>
<p>Nomor STT Lion Parcel umumnya diawali 88LP untuk pengiriman reguler atau 77LP untuk retur. Jumlah karakter dapat berbeda, jadi selalu salin nomor lengkap dari label atau bukti kirim.</p>
<h2>Fungsi STT</h2>
<p>STT dipakai untuk melacak perjalanan paket, mencocokkan paket dengan data pengiriman, dan mengajukan klaim bila terjadi masalah. Simpan STT sampai transaksi selesai dan penerima menyatakan paket sudah diterima dengan baik.</p>
<h2>Cara melacak STT Lion Parcel</h2>
<p>Buka halaman <a href="/kurir/lion-parcel/">Cek Resi Lion Parcel</a>, masukkan nomor STT, lalu tekan Lacak Paket. Jika data tidak muncul, gunakan tautan resmi Lion Parcel yang tersedia di halaman tersebut.</p>
`,
  },
  {
    slug: "mengecek-resi-dengan-aman",
    title: "Cara Mengecek Resi dengan Aman Tanpa Membagikan Data Pribadi",
    description:
      "Tips melacak paket dengan aman: melindungi nomor resi, mewaspadai situs palsu, dan menjaga data pribadi tetap privat.",
    category: "Keamanan",
    date: "2026-11-12",
    body: `
<p>Nomor resi bisa mengungkap informasi tentang sebuah pengiriman. Karena itu, penting untuk mengecek resi melalui kanal yang aman dan tidak membagikan data pribadi secara berlebihan.</p>
<h2>Gunakan situs pelacak yang jelas</h2>
<p>Periksa alamat situs dan pastikan koneksi memakai HTTPS sebelum memasukkan nomor resi. Hindari halaman yang meminta kata sandi marketplace, kode OTP, atau data kartu kredit hanya untuk melacak paket.</p>
<h2>Jangan bagikan nomor resi di tempat umum</h2>
<p>Nomor resi dapat memuat informasi rute dan status paket. Bagikan hanya kepada penerima atau pihak yang berkepentingan.</p>
<h2>Sadari modus penipuan</h2>
<p>Penipu bisa mengirim pesan berisi tautan pelacakan palsu. Jangan klik tautan dari nomor tidak dikenal. Buka situs kurir resmi atau situs pelacak yang Anda percaya secara langsung.</p>
<h2>Apa yang disimpan browser Anda</h2>
<p>Di CekResiKu, riwayat pencarian terakhir disimpan di penyimpanan lokal browser. Data ini tidak dikirim ke pihak lain dan dapat dihapus melalui tombol hapus riwayat. Anda juga bisa menghapus data situs melalui pengaturan browser.</p>
<h2>Gunakan tautan resmi untuk tindakan penting</h2>
<p>Untuk klaim, perubahan alamat, atau pengaduan, selalu gunakan kanal resmi kurir. Situs pelacak independen hanya membantu menampilkan informasi yang tersedia dari penyedia.</p>
`,
  },
];

export const BLOG_CATEGORIES = [...new Set(BLOG_POSTS.map((p) => p.category))];

export const SEO_KEYWORDS = {
  primary: ["Cek Resi Lion Parcel", "Cek Resi J&T Cargo"],
  secondary: [
    "Cek Resi Indonesia",
    "Cek Resi Semua Ekspedisi",
    "Cek Resi JNE",
    "Cek Resi J&T Express",
    "Cek Resi SiCepat",
    "Lacak Paket",
  ],
};
