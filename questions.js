/* Data soal Latihan Remedial Imunologi
   50 butir: 25 pilihan ganda, 5 isian singkat, 5 set menjodohkan (15 pasang), 5 esai.
   Disusun dari materi kuliah Imunologi 2026 (Bab 01-06, 08-11). */
window.IMUNO = {
  topics: {
    dasar:     { name: "Dasar & organ imun",          icon: "layers",  chapter: "Bab 01" },
    bawaan:    { name: "Imun bawaan & inflamasi",     icon: "shield",  chapter: "Bab 02" },
    limfosit:  { name: "Perkembangan limfosit",       icon: "pulse",   chapter: "Bab 03" },
    antigen:   { name: "Presentasi antigen",          icon: "grid",    chapter: "Bab 04" },
    selT:      { name: "Aktivasi sel T",              icon: "target",  chapter: "Bab 05" },
    selB:      { name: "Sel B & antibodi",            icon: "pen",     chapter: "Bab 06" },
    mukosa:    { name: "Imun mukosa",                 icon: "droplet", chapter: "Bab 08" },
    intrasel:  { name: "Patogen intraseluler",        icon: "flask",   chapter: "Bab 09" },
    ekstrasel: { name: "Patogen ekstraseluler",       icon: "pulse",   chapter: "Bab 10" },
    klinis:    { name: "Diagnosis, vaksin & terapi",  icon: "syringe", chapter: "Bab 11" }
  },
  images: {
    "01_6":  { src: "assets/figs/01_6.webp",  cap: "Tiga lapis pertahanan: penghalang pasif (kulit, mukus, asam lambung), lalu imun bawaan (komplemen, fagosit, granulosit), sebelum limfosit B dan T bekerja.", source: "Imunologi 01 - Pengenalan Imunologi Dasar 2026.pdf, hlm. 6." },
    "01_13": { src: "assets/figs/01_13.webp", cap: "Organ limfoid primer (timus, sumsum tulang) dan sekunder (nodus limfa, limpa, jaringan limfoid mukosa seperti tonsil, adenoid, Peyer's patches).", source: "Imunologi 01 - Pengenalan Imunologi Dasar 2026.pdf, hlm. 13." },
    "02_26": { src: "assets/figs/02_26.webp", cap: "Tiga jalur aktivasi komplemen bertemu di C3 convertase; C3b mengopsonisasi, C5a memanggil fagosit, dan C5b-C9 membentuk MAC.", source: "Imunologi 02 - Sistem Imun Bawaan 2026.pdf, hlm. 26." },
    "02_35": { src: "assets/figs/02_35.webp", cap: "Keseimbangan reseptor aktivasi dan inhibisi sel NK: MHC kelas I normal memberi sinyal 'jangan bunuh'; sel yang kehilangan MHC-I menjadi sasaran (missing self).", source: "Imunologi 02 - Sistem Imun Bawaan 2026.pdf, hlm. 35." },
    "02_57": { src: "assets/figs/02_57.webp", cap: "Neutrofil bergulir di atas selektin endotel (E/P-selektin), berikatan kuat dengan integrin (LFA-1) setelah kemokin mengaktifkannya, lalu menembus dinding pembuluh.", source: "Imunologi 02 - Sistem Imun Bawaan 2026.pdf, hlm. 57." },
    "03_9":  { src: "assets/figs/03_9.webp",  cap: "Struktur BCR: dua rantai berat dan dua rantai ringan; wilayah variabel membentuk situs ikat antigen, wilayah konstan mengikat sel efektor.", source: "Imunologi 03 - Perkembangan Lymphocytus 2026.pdf, hlm. 9." },
    "03_38": { src: "assets/figs/03_38.webp", cap: "Seleksi positif di korteks timus: timosit yang TCR-nya mengenali MHC sendiri dengan afinitas sedang-kuat mendapat sinyal survival; yang tidak mengenal MHC mati karena diabaikan.", source: "Imunologi 03 - Perkembangan Lymphocytus 2026.pdf, hlm. 38." },
    "03_40": { src: "assets/figs/03_40.webp", cap: "Seleksi negatif di medula timus: timosit yang mengikat kuat peptida diri-MHC dieliminasi; yang tidak bereaksi terhadap antigen diri bertahan menjadi sel T naif matang.", source: "Imunologi 03 - Perkembangan Lymphocytus 2026.pdf, hlm. 40." },
    "04_8":  { src: "assets/figs/04_8.webp",  cap: "MHC kelas I: satu rantai alfa (alfa1, alfa2, alfa3) + beta2-mikroglobulin; kantong ikat peptida dibentuk alfa1+alfa2; alfa3 mengikat CD8.", source: "Imunologi 04 - Pemrosesan dan Presentasi Antigen 2026.pdf, hlm. 8." },
    "04_27": { src: "assets/figs/04_27.webp", cap: "Lima tahap pemuatan peptida ke MHC kelas I: peptida sitosolik dari proteasom diangkut TAP ke retikulum endoplasma, dimuat dengan bantuan kompleks loading (kalneksin, kalretikulin, ERp57, tapasin).", source: "Imunologi 04 - Pemrosesan dan Presentasi Antigen 2026.pdf, hlm. 27." },
    "04_34": { src: "assets/figs/04_34.webp", cap: "Cross-presentation: dendritik menangkap antigen dari sel terinfeksi atau tumor, memprosesnya, lalu memamerkannya di MHC kelas I kepada sel T CD8.", source: "Imunologi 04 - Pemrosesan dan Presentasi Antigen 2026.pdf, hlm. 34." },
    "05_37": { src: "assets/figs/05_37.webp", cap: "Tiga sinyal sel T naif: (1) antigen-MHC II/TCR + CD4, (2) kostimulasi B7-CD28, (3) sitokin yang mengarahkan diferensiasi.", source: "Imunologi 05 - Organ Limfoid Sekunder dan Pengaktifan Limfosit T 2026.pdf, hlm. 37." },
    "05_44": { src: "assets/figs/05_44.webp", cap: "Lima subset utama sel T CD4: Th1, Th2, Th17, TFH, dan Treg, masing-masing dengan sitokin pembeda, sitokin efektor, dan target mikroba.", source: "Imunologi 05 - Organ Limfoid Sekunder dan Pengaktifan Limfosit T 2026.pdf, hlm. 44." },
    "06_20": { src: "assets/figs/06_20.webp", cap: "Sel B teraktivasi (CCR7+) bergerak ke batas folikel-zona T, bertemu sel T teraktivasi (CXCR5+), lalu membentuk fokus primer dan berdiferensiasi menjadi plasmablast.", source: "Imunologi 06 - Pengaktifan Sel B dan Peran Antibodi 2026.pdf, hlm. 20." },
    "06_29": { src: "assets/figs/06_29.webp", cap: "Tiga proses kunci di germinal center: somatic hypermutation pada wilayah variabel, affinity maturation, dan isotype switching dari IgM menjadi IgG, IgE, atau IgA.", source: "Imunologi 06 - Pengaktifan Sel B dan Peran Antibodi 2026.pdf, hlm. 29." },
    "06_39": { src: "assets/figs/06_39.webp", cap: "Tiga fungsi utama antibodi yang disekresi sel plasma: netralisasi, opsonisasi, dan aktivasi komplemen.", source: "Imunologi 06 - Pengaktifan Sel B dan Peran Antibodi 2026.pdf, hlm. 39." },
    "08_17": { src: "assets/figs/08_17.webp", cap: "Tiga langkah sel M: mengambil antigen dari lumen, mengangkutnya dalam vesikel melintasi epitel, lalu melepaskannya di permukaan basal untuk diikat dendritik dan dipresentasikan ke sel T.", source: "Imunologi 08 - Sistem Imun Mukosa 2026.pdf, hlm. 17." },
    "08_28": { src: "assets/figs/08_28.webp", cap: "IgA dimer disekresi sel plasma lamina propria, diangkut pIgR melewati epitel, dan dilepas sebagai IgA sekretori (+ secretory component) yang menetralkan mikroba di lumen (immune exclusion).", source: "Imunologi 08 - Sistem Imun Mukosa 2026.pdf, hlm. 28." },
    "09_7":  { src: "assets/figs/09_7.webp",  cap: "Sinyal IFN tipe I memicu transkripsi ISG: protein antivirus (PKR, OAS/RNase L, Mx, IFITM), proapoptotik, antiproliferatif, dan peningkatan presentasi antigen.", source: "Imunologi 09 - Respon Imun terhadap Patogen Intraseluler 2026.pdf, hlm. 7." },
    "10_5":  { src: "assets/figs/10_5.webp",  cap: "Imun protektif terhadap jamur dan bakteri: PRR di makrofag/dendritik memicu IL-1 dan IL-23, sel Th17/ILC3 menghasilkan IL-17A/F dan IL-22, epitel melepas CXCL1/8 (menarik neutrofil) dan peptida antimikroba.", source: "Imunologi 10 - Respon Imun terhadap Patogen Ekstraseluler 2026.pdf, hlm. 5." },
    "10_11": { src: "assets/figs/10_11.webp", cap: "Antigen konvensional masuk ke kantong ikat MHC-II-TCR dan hanya mengaktifkan klon T spesifik. Superantigen menempel di sisi luar MHC-II dan Vbeta TCR sehingga mengaktifkan banyak sel T secara poliklonal.", source: "Imunologi 10 - Respon Imun terhadap Patogen Ekstraseluler 2026.pdf, hlm. 11." },
    "10_18": { src: "assets/figs/10_18.webp", cap: "Respons Th2 terhadap cacing usus: dendritik di kelenjar limfa mesenterika mendorong CD4 menjadi Th2; IL-4/IL-13/IL-9/IL-5 memicu sel B membuat IgE, makrofag M2, eosinofil, mukus, dan peningkatan kontraktilitas usus sehingga cacing dikeluarkan dalam kurang dari 14 hari.", source: "Imunologi 10 - Respon Imun terhadap Patogen Ekstraseluler 2026.pdf, hlm. 18." },
    "11_elisa": { src: "assets/figs/11_elisa.webp", cap: "ELISA tidak langsung: antigen dilapis di sumur, antibodi pasien terikat, antibodi anti-imunoglobulin berlabel enzim ditambahkan, lalu substrat berubah warna; intensitas warna sebanding kadar antibodi yang mengikat antigen.", source: "Imunologi 11 - Aplikasi Klinis dan Penelitian, Vaksinasi 2026.pdf, hlm. 8." },
    "11_27": { src: "assets/figs/11_27.webp", cap: "Enam platform vaksin utama: inactivated, live attenuated, subunit, RNA/DNA, viral vector, dan toksoid, masing-masing dengan cara kerja, kelebihan, kekurangan, dan contohnya.", source: "Imunologi 11 - Aplikasi Klinis dan Penelitian, Vaksinasi 2026.pdf, hlm. 27." },
    "11_checkpoint": { src: "assets/figs/11_checkpoint.webp", cap: "Blokade checkpoint: tanpa terapi, CTLA-4 atau PD-1/PD-L1 menghentikan aktivasi sel T sehingga tumor lolos; antibodi anti-CTLA-4, anti-PD-1, dan anti-PD-L1 memulihkan aktivasi sel T untuk mengeliminasi sel tumor.", source: "Imunologi 11 - Aplikasi Klinis dan Penelitian, Vaksinasi 2026.pdf, hlm. 38." }
  },
  questions: [
    /* ================= PILIHAN GANDA (25 butir) ================= */
    {
      id: "m01", no: 1, type: "mc", topic: "dasar",
      q: "Seorang tukang kebun tertusuk serpihan logam kotor di telapak tangan. Dalam 6 jam, luka menjadi merah, panas, dan bengkak; neutrofil sudah memenuhi jaringan, sedangkan antibodi spesifik baru terdeteksi 5 hari kemudian. Manakah penjelasan yang paling tepat untuk urutan kejadian ini?",
      o: [
        "Imun bawaan sudah aktif lebih dulu melalui barier, komplemen, dan fagosit, sebelum respons adaptif terbentuk.",
        "Antibodi spesifik sudah ada sejak awal, tetapi belum terukur karena masih berada di jaringan.",
        "Neutrofil adalah sel utama imun adaptif yang memproduksi antibodi spesifik.",
        "Respons adaptif selalu lebih cepat daripada inflamasi bawaan.",
        "Imun bawaan baru bekerja setelah antigen dipresentasikan oleh sel T CD8."
      ],
      k: 0,
      e: [
        "Benar. Barier yang rusak memicu pengenalan PAMP/DAMP, aktivasi komplemen, dan fagositosis dalam hitungan menit hingga jam; respons adaptif butuh hari untuk proliferasi klon dan diferensiasi.",
        "Salah. Antibodi spesifik terhadap antigen baru belum ada pada awalnya; sel B naive membutuhkan waktu untuk aktivasi dan diferensiasi.",
        "Salah. Neutrofil termasuk imun bawaan; antibodi diproduksi oleh sel plasma, bukan neutrofil.",
        "Salah. Imun bawaan merespons dalam menit-jam; respons adaptif primer baru muncul setelah beberapa hari.",
        "Salah. Imun bawaan tidak memerlukan presentasi antigen oleh sel T CD8; justru respons adaptif yang memerlukan presentasi antigen."
      ],
      c: "Tiga lapis pertahanan bekerja berurutan: barier (menit) → imun bawaan (jam) → imun adaptif (hari).",
      a: "Barier rusak → PAMP/DAMP → PRR → mediator inflamasi → neutrofil & fagosit → beberapa hari kemudian respons adaptif",
      h: "Bawaan = cepat & tidak spesifik (menit-jam); adaptif = lambat & sangat spesifik (hari).",
      i: "01_6"
    },
    {
      id: "m02", no: 2, type: "mc", topic: "dasar",
      q: "Seorang laki-laki 20 tahun mengalami ruptur limpa akibat kecelakaan lalu lintas dan menjalani splenektomi. Dokter mengingatkan risiko infeksi berat oleh bakteri berkapsul, misalnya Streptococcus pneumoniae. Organ limfoid sekunder mana yang hilang dan berperan menyaring antigen dari darah serta memicu respons antibodi terhadap bakteri tersebut?",
      o: ["Timus", "Sumsum tulang", "Limpa", "Nodus limfa mesenterika", "Tonsil"],
      k: 2,
      e: [
        "Timus adalah organ limfoid primer tempat pematangan sel T, bukan penyaring antigen dari darah.",
        "Sumsum tulang adalah organ limfoid primer tempat hematopoiesis dan pematangan awal sel B.",
        "Benar. Limpa menyaring darah; zona marginalnya kaya sel B dan makrofag yang menangkap bakteri berkapsul. Tanpa limpa, risiko infeksi berat (OPSI) meningkat.",
        "Nodus limfa mesenterika menyaring limfa dari usus, bukan antigen yang beredar di darah.",
        "Tonsil adalah jaringan limfoid mukosa di faring, bukan penyaring utama antigen darah."
      ],
      c: "Organ limfoid sekunder: limpa menyaring darah, nodus limfa menyaring limfa/jaringan, MALT menyaring antigen mukosa.",
      a: "Antigen dalam darah → limpa (zona marginal) → sel B & makrofag → antibodi + fagositosis",
      h: "Limpa = penyaring darah; nodus limfa = penyaring limfa. Ingat: limpa juga tempat sel B zona marginal melawan bakteri berkapsul.",
      i: "01_13"
    },
    {
      id: "m03", no: 3, type: "mc", topic: "bawaan",
      q: "Remaja laki-laki 16 tahun mengalami infeksi Neisseria meningitidis berulang. Pemeriksaan menunjukkan kadar C3 normal, tetapi C5-C9 tidak terdeteksi dan CH50 nol. Manakah fungsi imun bawaan yang paling langsung terganggu?",
      o: [
        "Opsonisasi oleh C3b",
        "Kemotaksis neutrofil oleh C5a",
        "Pembentukan membrane attack complex (MAC) untuk lisis bakteri",
        "Aktivasi sel NK melalui IFN tipe I",
        "Fagositosis oleh makrofag alveolus"
      ],
      k: 2,
      e: [
        "Tidak paling tepat. Kadar C3 normal sehingga C3b tetap dapat dibentuk dan berfungsi sebagai opsonin.",
        "C5a memang juga tidak terbentuk karena C5 convertase gagal, tetapi defisiensi terminal C5-C9 paling khas menyebabkan gangguan lisis Neisseria, bukan hanya kemotaksis.",
        "Benar. C5b-C9 membentuk MAC yang melubangi membran bakteri Gram negatif, terutama Neisseria. Defisiensi MAC menyebabkan infeksi Neisseria berulang.",
        "Neisseria ditangani komplemen dan fagosit; IFN tipe I terutama antivirus.",
        "Fagositosis makrofag alveolus bukan jalur utama yang khas terganggu pada defisiensi C5-C9."
      ],
      c: "Tiga jalur komplemen bertemu di C3 convertase. Ujung jalur C5b-C9 = MAC; defisiensinya khas untuk Neisseria.",
      a: "Klasik / lektin / alternatif → C3 convertase → C5 convertase → C5b + C6-C9 → MAC → lisis",
      h: "C3b = opsonin; C5a = pemanggil neutrofil; C5b-C9 = 'bor' MAC. Ingat: MAC deficiency = Neisseria.",
      i: "02_26"
    },
    {
      id: "m04", no: 4, type: "mc", topic: "bawaan",
      q: "Seorang peneliti mengamati sel tumor yang menurunkan ekspresi MHC kelas I untuk menghindari pengenalan oleh sel T CD8. Sel tumor itu justru menjadi lebih mudah dibunuh oleh satu populasi limfosit bawaan. Populasi dan prinsip pengenalannya yang paling tepat adalah...",
      o: [
        "Sel NK, melalui pengenalan missing self ketika reseptor inhibisi tidak lagi menerima sinyal MHC-I",
        "Sel NK, melalui TCR yang mengenali peptida tumor di MHC-I",
        "Neutrofil, melalui fagositosis yang diperantarai antibodi IgG",
        "Eosinofil, melalui pengikatan IgE pada MHC-I",
        "Sel mast, melalui degranulasi yang dipicu komplemen"
      ],
      k: 0,
      e: [
        "Benar. Reseptor inhibisi sel NK (mis. KIR) mengenali MHC-I. Jika MHC-I hilang, inhibisi berkurang dan sinyal aktivasi menang → sel NK membunuh sel tumor (missing self).",
        "Salah. Sel NK tidak memiliki TCR; TCR adalah reseptor sel T.",
        "Salah. Neutrofil bukan efektor utama missing self, dan IgG belum tentu terlibat.",
        "Salah. Eosinofil dan IgE berperan pada parasit dan alergi, bukan pengenalan MHC-I.",
        "Salah. Sel mast berperan pada alergi/parasit melalui IgE, bukan membunuh sel tumor karena MHC-I hilang."
      ],
      c: "Sel NK menilai keseimbangan sinyal aktivasi vs inhibisi. MHC-I yang hilang mengurangi sinyal inhibisi → missing self dikenali.",
      a: "MHC-I menurun → reseptor inhibisi NK tidak terikat → sinyal aktivasi menang → perforin/granzim → apoptosis",
      h: "CD8 butuh MHC-I untuk mengenali; NK justru membunuh sel yang MHC-I-nya hilang.",
      i: "02_35"
    },
    {
      id: "m05", no: 5, type: "mc", topic: "bawaan",
      q: "Pada jaringan yang terinfeksi bakteri, neutrofil mula-mula bergulir perlahan di endotel, lalu berhenti dan merayap, kemudian menembus dinding kapiler. Pasangan molekul yang paling tepat untuk tahap bergulir (rolling) dan perlekatan kuat (firm adhesion) adalah...",
      o: [
        "Rolling: E/P-selektin-sialil Lewis X; firm adhesion: LFA-1-ICAM-1",
        "Rolling: LFA-1-ICAM-1; firm adhesion: E-selektin-sialil Lewis X",
        "Rolling: integrin-kemokin; firm adhesion: selektin-CD44",
        "Rolling: C3b-CR1; firm adhesion: IgG-FcgammaR",
        "Rolling: perforin-granzim; firm adhesion: CD40L-CD40"
      ],
      k: 0,
      e: [
        "Benar. Selektin endotel berikatan lemah dengan sialil Lewis X pada neutrofil → rolling. Kemokin mengaktifkan LFA-1 (inside-out) → ikatan kuat dengan ICAM-1 → neutrofil berhenti.",
        "Terbalik: LFA-1-ICAM-1 adalah perlekatan kuat, sedangkan selektin-sialil Lewis X untuk rolling.",
        "Salah. Integrin memerlukan aktivasi kemokin, tetapi pasangan utama rolling tetap selektin-sialil Lewis X; selektin tidak berpasangan dengan CD44 untuk rolling neutrofil.",
        "Salah. C3b-CR1 dan IgG-FcgammaR berperan pada opsonisasi/fagositosis, bukan rolling.",
        "Salah. Perforin-granzim adalah efek sitotoksik; CD40L-CD40 adalah kostimulasi sel T-B."
      ],
      c: "Rekrutmen leukosit: rolling (selektin) → aktivasi (kemokin) → firm adhesion (integrin) → transmigrasi (PECAM-1/CD99).",
      a: "E/P-selektin-sialil Lewis X → kemokin (CXCL8) → LFA-1 aktif → ICAM-1 → diapedesis",
      h: "Selektin = rolling (lambat); integrin = firm adhesion (kunci). Kemokin = tombol pengaktif integrin.",
      i: "02_57"
    },
    {
      id: "m06", no: 6, type: "mc", topic: "limfosit",
      q: "Bayi laki-laki 3 bulan datang dengan pneumonia berulang dan diare kronis. Pemeriksaan menunjukkan tidak ada sel T maupun sel B matang; jumlah sel NK normal. Analisis gen menemukan mutasi loss-of-function pada RAG1. Proses apa yang paling langsung terganggu?",
      o: [
        "Rekombinasi V(D)J untuk menyusun BCR dan TCR",
        "Pemrosesan antigen oleh proteasom",
        "Presentasi peptida oleh MHC kelas II",
        "Degranulasi granula eosinofil",
        "Kontraksi otot polos saluran napas"
      ],
      k: 0,
      e: [
        "Benar. RAG1/RAG2 memotong DNA di rekombination signal sequence (RSS) dan memulai penyusunan V(D)J. Tanpa RAG, BCR dan TCR tidak terbentuk → SCID T-B-NK+.",
        "Salah. Proteasom memproses peptida untuk MHC-I, tetapi tidak menyusun reseptor antigen.",
        "Salah. Presentasi MHC-II dapat terganggu sebagai akibat tidak adanya sel B/APC, tetapi bukan defek langsung RAG1.",
        "Salah. Eosinofil dan granula tidak bergantung pada rekombinasi V(D)J.",
        "Salah. Kontraksi otot polos tidak berkaitan langsung dengan RAG1."
      ],
      c: "RAG1/2 membuka rekombinasi V(D)J di sumsum tulang (BCR) dan timus (TCR). Defisiensi RAG → SCID T-B-NK+.",
      a: "RAG1/2 mengenali RSS → potong DNA → gabung segmen V-D-J → BCR/TCR; gagal → tidak ada sel B & T matang",
      h: "RAG = gunting DNA; TdT = menambah nukleotida; NHEJ = lem menyambung.",
      i: ""
    },
    {
      id: "m07", no: 7, type: "mc", topic: "limfosit",
      q: "Pada sel B yang sedang berkembang di sumsum tulang, rantai mu yang baru berhasil disusun bergabung dengan VpreB/lambda5 dan Igalpha/Igbeta membentuk pre-BCR. Sinyal pre-BCR membuat sel berhenti sementara menyusun rantai berat, berproliferasi, lalu melanjutkan penyusunan rantai ringan. Penghentian sementara penyusunan rantai berat dari alel lain ini disebut...",
      o: ["Eksklusi alelik", "Isotype switching", "Cross-presentation", "Anergi klonal", "Opsonisasi"],
      k: 0,
      e: [
        "Benar. Rantai mu produktif → pre-BCR → proliferasi + allelic exclusion pada lokus rantai berat; RAG kemudian aktif lagi untuk rantai ringan kappa/lambda.",
        "Salah. Isotype switching adalah penggantian region konstan (mis. IgM → IgG) pada sel B matang di germinal center.",
        "Salah. Cross-presentation adalah presentasi antigen eksogen di MHC-I kepada CD8 oleh dendritik.",
        "Salah. Anergi klonal adalah keadaan tidak responsif pada sel T/B matang, bukan penghentian sementara rekombinasi.",
        "Salah. Opsonisasi adalah pelapisan mikroba oleh antibodi/komplemen untuk memudahkan fagositosis."
      ],
      c: "Pre-BCR adalah checkpoint pertama sel B: memastikan rantai mu produktif, mendorong proliferasi, dan menjaga satu spesifisitas melalui eksklusi alelik.",
      a: "Rantai mu produktif → pre-BCR (mu + VpreB/lambda5 + Igalpha/Igbeta) → proliferasi → eksklusi alelik → rantai ringan kappa/lambda → IgM",
      h: "Satu sel B = satu spesifisitas. Eksklusi alelik mencegah dua rantai berat berbeda dibuat dalam satu sel.",
      i: "03_9"
    },
    {
      id: "m08", no: 8, type: "mc", topic: "limfosit",
      q: "Seorang perempuan 22 tahun mengalami gagal adrenal, hipoparatiroidisme, dan kandidiasis mukokutan berulang. Peneliti menemukan mutasi pada gen AIRE. Manakah penjelasan yang paling tepat untuk autoimunitas pada pasien ini?",
      o: [
        "AIRE gagal menginduksi ekspresi antigen jaringan perifer di sel epitel medula timus sehingga seleksi negatif timosit autoreaktif tidak sempurna",
        "AIRE menghilangkan peptida diri dari permukaan MHC kelas I di semua sel tubuh",
        "AIRE memblokir rekombinasi V(D)J rantai beta di korteks timus",
        "AIRE menyebabkan defisiensi komplemen terminal",
        "AIRE mengubah IgM menjadi IgD pada sel B tepi"
      ],
      k: 0,
      e: [
        "Benar. AIRE di sel epitel medula timus (mTEC) menginduksi ekspresi antigen jaringan perifer secara promiscuous. Mutasi AIRE → seleksi negatif dan induksi Treg terganggu → autoimunitas multi-organ (APECED/APS-1).",
        "Salah. AIRE tidak menghilangkan peptida diri dari MHC-I; ia mengatur ekspresi antigen di medula timus.",
        "Salah. Rekombinasi rantai beta TCR berlangsung normal; defek AIRE terutama pada toleransi sentral.",
        "Salah. AIRE tidak terlibat jalur komplemen; defisiensi komplemen terminal berhubungan dengan infeksi Neisseria.",
        "Salah. Pergantian IgM ke IgD terjadi melalui alternative splicing mRNA pada sel B naif, tidak melibatkan AIRE."
      ],
      c: "Toleransi sentral: AIRE membuat mTEC 'memamerkan' antigen dari berbagai organ agar timosit autoreaktif dieliminasi di medula timus.",
      a: "AIRE di mTEC → antigen jaringan perifer ditampilkan → timosit autoreaktif berafinitas tinggi dihapus / Treg diinduksi",
      h: "AIRE = AutoImmune REgulator. Defeknya → APECED: autoimun endokrin + kandidiasis.",
      i: "03_40"
    },
    {
      id: "m09", no: 9, type: "mc", topic: "antigen",
      q: "Seorang pasien terinfeksi virus influenza. Sel epitel saluran napas yang terinfeksi memproduksi protein virus di sitosol dan mempresentasikan peptidanya ke sel T sitotoksik. Pasangan reseptor-sel yang paling tepat terlibat adalah...",
      o: [
        "Peptida virus-MHC kelas I → sel T CD8",
        "Peptida virus-MHC kelas II → sel T CD8",
        "Peptida virus-MHC kelas I → sel T CD4",
        "Peptida virus-CD1 → sel T CD4",
        "Antigen utuh-MHC kelas II → sel T CD8"
      ],
      k: 0,
      e: [
        "Benar. Protein virus sitosolik dipotong proteasom, diangkut TAP ke ER, dimuat ke MHC-I (kantong alfa1/alfa2), lalu dikenali TCR + CD8.",
        "Salah. Sel T CD8 dibatasi MHC-I, bukan MHC-II.",
        "Salah. Sel T CD4 mengenali MHC-II, bukan MHC-I.",
        "Salah. CD1 mempresentasikan antigen lipid kepada sel T tertentu/NKT, bukan peptida virus ke CD8.",
        "Salah. MHC-II menyajikan peptida dari antigen yang diendositosis; antigen tidak disajikan utuh, dan CD8 dibatasi MHC-I."
      ],
      c: "MHC-I menyajikan peptida dari protein endogen/sitosolik kepada CD8. MHC-II menyajikan peptida dari antigen eksogen kepada CD4.",
      a: "Protein virus sitosol → proteasom → TAP → ER → MHC-I + peptida → permukaan sel → TCR CD8",
      h: "MHC-I = 'I' untuk intraseluler + CD8. MHC-II = 'II' untuk ekstraseluler + CD4.",
      i: "04_8"
    },
    {
      id: "m10", no: 10, type: "mc", topic: "antigen",
      q: "Seorang pasien dengan infeksi virus kronis memiliki mutasi pada TAP1. Analisis menunjukkan kadar MHC kelas I di permukaan sel sangat rendah, meskipun protein virus sitosolik diproduksi normal. Manakah langkah yang paling langsung terganggu?",
      o: [
        "Pengangkutan peptida hasil proteasom dari sitosol ke retikulum endoplasma",
        "Pemotongan protein antigen oleh proteasom",
        "Pelepasan CLIP dari MHC kelas II oleh HLA-DM",
        "Pengambilan antigen oleh sel M di jaringan mukosa",
        "Aktivasi komplemen melalui jalur alternatif"
      ],
      k: 0,
      e: [
        "Benar. TAP mengangkut peptida dari sitosol ke retikulum endoplasma untuk dimuat ke MHC-I. Tanpa TAP, MHC-I tidak stabil di permukaan dan respons CD8 melemah.",
        "Salah. Proteasom masih memotong protein; yang gagal adalah pengangkutan peptidanya melewati membran ER.",
        "Salah. Pelepasan CLIP oleh HLA-DM adalah jalur MHC kelas II, tidak memakai TAP.",
        "Salah. Sel M mengambil antigen di lumen usus; tidak berkaitan dengan TAP.",
        "Salah. Jalur alternatif komplemen tidak bergantung pada TAP."
      ],
      c: "Jalur MHC-I: proteasom → TAP (sitosol ke ER) → loading dengan tapasin/ERp57 → permukaan → CD8.",
      a: "Proteasom → peptida → TAP → ER → MHC-I + peptida → permukaan sel → CD8",
      h: "TAP = Transporter Antigen Peptide: 'pintu' peptida masuk ER. Defek TAP → MHC-I turun, CD8 lemah.",
      i: "04_27"
    },
    {
      id: "m11", no: 11, type: "mc", topic: "antigen",
      q: "Sebuah tim membuat vaksin terapi untuk pasien melanoma. Mereka menyuntikkan sel dendritik yang dimuati dengan protein tumor, tanpa menginfeksi sel dendritik tersebut. Untuk mengaktifkan sel T CD8 spesifik tumor, sel dendritik harus...",
      o: [
        "Menyajikan peptida tumor pada MHC kelas I kepada CD8 melalui cross-presentation",
        "Menyajikan peptida tumor pada MHC kelas II kepada CD8",
        "Mengaktifkan sel B untuk memproduksi IgE",
        "Menyekresi histamin untuk menarik eosinofil",
        "Menghambat proteasom agar antigen tidak diproses"
      ],
      k: 0,
      e: [
        "Benar. Antigen tumor yang diendositosis dendritik dapat dialihkan ke jalur MHC-I (cross-presentation) → aktivasi CD8; dendritik juga mempresentasikannya di MHC-II ke CD4.",
        "Salah. CD8 dibatasi MHC kelas I; MHC-II untuk CD4.",
        "Salah. IgE terhadap alergen/parasit, bukan mekanisme utama aktivasi CD8 antitumor.",
        "Salah. Histamin dan eosinofil bukan jalur utama aktivasi CD8 oleh dendritik.",
        "Salah. Proteasom justru diperlukan untuk menghasilkan peptida yang dimuat ke MHC-I."
      ],
      c: "Cross-presentation: antigen eksogen (protein tumor) diambil APC lalu disajikan di MHC-I kepada CD8.",
      a: "Antigen tumor diendositosis dendritik → peptida → MHC-I (cross-presentation) → CD8; MHC-II → CD4",
      h: "Cross-presentation = 'jalan silang': antigen dari luar sel dipresentasikan seperti antigen dari dalam sel.",
      i: "04_34"
    },
    {
      id: "m12", no: 12, type: "mc", topic: "selT",
      q: "Seorang pasien penerima transplantasi ginjal diberi belatacept, obat yang memblokir interaksi CD28 pada sel T dengan B7 (CD80/CD86) pada APC. Walaupun TCR sel T pasien mengenali peptida donor-MHC, sel T tersebut tidak teraktivasi dan cenderung menjadi anergi. Sinyal mana yang dihilangkan?",
      o: [
        "Sinyal 2, yaitu kostimulasi",
        "Sinyal 1, yaitu pengenalan antigen oleh TCR",
        "Sinyal 3, yaitu sitokin yang mengarahkan diferensiasi",
        "Sinyal survival dari reseptor Fc antibodi",
        "Sinyal apoptosis dari sel NK"
      ],
      k: 0,
      e: [
        "Benar. B7-CD28 adalah sinyal kostimulasi (sinyal 2). Tanpa sinyal 2, sel T yang mengenali antigen menjadi anergi atau apoptosis. Belatacept (CTLA-4-Ig) mengikat B7 sehingga CD28 tidak bisa berikatan.",
        "Salah. Sinyal 1 tetap ada: TCR tetap mengenali peptida-MHC, tetapi tanpa kostimulasi aktivasi gagal.",
        "Salah. Sinyal 3 adalah sitokin yang menentukan arah diferensiasi; yang diblokir di sini adalah kostimulasi.",
        "Salah. Reseptor Fc terdapat pada sel efektor bawaan, bukan sinyal aktivasi utama sel T.",
        "Salah. Sel NK tidak memberikan sinyal apoptosis langsung ke sel T dalam skenario ini."
      ],
      c: "Model tiga sinyal: (1) TCR-peptida/MHC, (2) B7-CD28, (3) sitokin. Tanpa sinyal 2 → anergi.",
      a: "Sinyal 1 TCR-peptida/MHC → sinyal 2 B7-CD28 → sinyal 3 sitokin → aktivasi & diferensiasi; tanpa sinyal 2 → anergi",
      h: "Sinyal 1 = kunci antigen; sinyal 2 = sakelar ON; sinyal 3 = petunjuk arah profesi sel T.",
      i: "05_37"
    },
    {
      id: "m13", no: 13, type: "mc", topic: "selT",
      q: "Seorang pasien dengan tuberkulosis paru memiliki sel T CD4 yang mengenali peptida Mycobacterium tuberculosis dan menghasilkan IFN-gamma dalam jumlah besar. Subset sel T CD4 dan sitokin yang paling tepat untuk respons ini adalah...",
      o: [
        "Th1; IL-12 mendorong diferensiasi dan IFN-gamma mengaktifkan makrofag",
        "Th2; IL-4 dan IL-13 mengaktifkan eosinofil",
        "Th17; IL-17 dan IL-22 menarik neutrofil",
        "Tfh; IL-21 memberi bantuan ke sel B",
        "Treg; IL-10 dan TGF-beta menekan respons"
      ],
      k: 0,
      e: [
        "Benar. IL-12 dari dendritik mendorong CD4 menjadi Th1 (T-bet) yang menghasilkan IFN-gamma. IFN-gamma + TNF-alpha mengaktifkan makrofag untuk membunuh Mtb.",
        "Salah. Th2 (GATA-3; IL-4/IL-13/IL-5) melawan cacing dan berperan pada alergi.",
        "Salah. Th17 (RORgamma-t; IL-17/IL-22) melawan bakteri ekstraseluler dan jamur di mukosa.",
        "Salah. Tfh (CXCR5; IL-21) membantu sel B di germinal center.",
        "Salah. Treg (FoxP3; TGF-beta/IL-10) menekan respons imun."
      ],
      c: "Imunitas terhadap patogen intraseluler: IL-12 → Th1 → IFN-gamma → aktivasi makrofag (ROS, NO, fusi fagolisosom).",
      a: "Mtb di makrofag → dendritik melepas IL-12 → CD4 Th1 (T-bet) → IFN-gamma + TNF-alpha → makrofag aktif",
      h: "Th1 = IFN-gamma = makrofag aktif = intraseluler. Th2 = cacing/alergi, Th17 = neutrofil/mukosa, Tfh = sel B.",
      i: "05_44"
    },
    {
      id: "m14", no: 14, type: "mc", topic: "selT",
      q: "Seorang anak laki-laki 2 tahun menderita infeksi saluran napas berulang dan diare kronis. Hasil laboratorium: IgM normal/tinggi, sedangkan IgG, IgA, dan IgE sangat rendah; tes antibodi anti-CD40L menunjukkan defek pada sel T. Proses yang paling langsung terganggu adalah...",
      o: [
        "Pemberian bantuan sel T folikuler ke sel B untuk class switching dan pembentukan germinal center",
        "Fagositosis bakteri oleh neutrofil",
        "Presentasi antigen oleh sel dendritik ke CD8",
        "Pembentukan membrane attack complex",
        "Kontraksi otot polos bronkus"
      ],
      k: 0,
      e: [
        "Benar. CD40L pada sel T folikuler berikatan dengan CD40 di sel B, memberi sinyal kostimulasi kedua (plus sitokin seperti IL-21). Defek CD40L → class switching dan germinal center terganggu: IgM tinggi, IgG/A/E rendah (hiper-IgM tipe X-linked).",
        "Salah. Fagositosis neutrofil tidak memerlukan CD40L.",
        "Salah. Presentasi ke CD8 terutama melalui MHC-I; tidak tergantung CD40L.",
        "Salah. Komplemen tidak memerlukan CD40L.",
        "Salah. Kontraksi otot polos bukan proses yang diperantarai CD40L."
      ],
      c: "Bantuan sel T ke sel B memerlukan pengenalan terkait (linked recognition), CD40L-CD40, dan sitokin Tfh → germinal center, class switching, memori.",
      a: "Sel B menyajikan peptida protein ke Tfh → CD40L-CD40 + IL-21 → germinal center → class switching IgM → IgG/IgA/IgE + memori",
      h: "Tanpa CD40L, antibodi 'tertahan' di IgM. Ingat sindrom hiper-IgM tipe X-linked.",
      i: ""
    },
    {
      id: "m15", no: 15, type: "mc", topic: "selB",
      q: "Seorang bayi 9 bulan dengan riwayat infeksi pneumokokus berulang akan diberi vaksin. Dokter menjelaskan bahwa vaksin polisakarida murni tidak memberikan perlindungan memadai pada anak di bawah 2 tahun, sedangkan vaksin konjugat protein lebih efektif. Manakah alasan imunologis yang paling tepat?",
      o: [
        "Polisakarida murni adalah antigen T-independent: mengaktifkan sel B tanpa bantuan Tfh, dominan IgM, memori sedikit; konjugasi protein memungkinkan bantuan sel T",
        "Polisakarida murni adalah antigen T-dependent, tetapi tidak dapat disajikan oleh APC",
        "Vaksin konjugat menurunkan epitop polisakarida sehingga tidak dikenali sel B",
        "Polisakarida murni hanya mengaktifkan sel T CD8, bukan sel B",
        "Vaksin konjugat bekerja dengan mengubah polisakarida menjadi lipopolisakarida toksik"
      ],
      k: 0,
      e: [
        "Benar. Polisakarida berulang mengikat silang BCR tanpa bantuan T → respons T-independent: terutama IgM, sedikit class switching dan memori, buruk pada bayi. Konjugat: sel B mengikat polisakarida, memproses protein pembawa, mempresentasikannya di MHC-II ke Tfh → germinal center, class switching IgG, memori.",
        "Salah. Polisakarida murni bersifat T-independent, bukan T-dependent.",
        "Salah. Konjugasi tidak menghilangkan epitop polisakarida; sel B tetap mengenalinya.",
        "Salah. Polisakarida mengaktifkan sel B melalui BCR, bukan sel T CD8.",
        "Salah. Vaksin konjugat tidak mengubah polisakarida menjadi LPS toksik; protein pembawa yang dipakai adalah protein yang aman dan imunogenik."
      ],
      c: "Antigen T-independent (polisakarida) → IgM, memori minim. Konjugat polisakarida-protein → bantuan Tfh → IgG, memori, efektif pada bayi.",
      a: "Polisakarida + protein pembawa → sel B mengikat polisakarida → memproses protein → MHC-II → Tfh → class switching IgG + memori",
      h: "Konjugat = 'menumpangkan' polisakarida pada protein agar mendapat bantuan sel T.",
      i: "06_20"
    },
    {
      id: "m16", no: 16, type: "mc", topic: "selB",
      q: "Seorang sukarelawan menerima vaksin booster. Tiga minggu kemudian, antibodi IgG-nya memiliki afinitas terhadap antigen yang jauh lebih tinggi dibandingkan antibodi setelah imunisasi pertama. Proses di dalam germinal center yang paling bertanggung jawab adalah...",
      o: [
        "Somatic hypermutation pada gen variabel yang diikuti seleksi oleh antigen pada sel dendritik folikuler",
        "Isotype switching dari IgG ke IgM",
        "Degradasi antigen oleh proteasom di sel T CD8",
        "Rekombinasi V(D)J ulang di timus",
        "Sekresi histamin oleh sel mast"
      ],
      k: 0,
      e: [
        "Benar. AID (activation-induced cytidine deaminase) menimbulkan mutasi pada region variabel; sel dendritik folikuler (FDC) menahan antigen, dan sel B dengan afinitas tertinggi mendapat sinyal survival/bantuan Tfh → affinity maturation.",
        "Salah. Isotype switching mengubah region konstan (mis. IgM → IgG), bukan meningkatkan afinitas; arah IgG → IgM juga bukan arah lazim.",
        "Salah. Proteasom dan CD8 tidak menentukan afinitas antibodi di germinal center.",
        "Salah. Rekombinasi V(D)J terjadi di organ limfoid primer (sumsum tulang/timus), bukan di timus untuk sel B.",
        "Salah. Sel mast dan histamin tidak terlibat dalam pematangan afinitas antibodi."
      ],
      c: "Germinal center: proliferasi sel B, somatic hypermutation (SHM) → seleksi afinitas oleh FDC/Tfh, dan isotype switching.",
      a: "Antigen-FDC → sel B germinal center berproliferasi → AID → mutasi V → seleksi afinitas → plasma & sel B memori",
      h: "Afinitas = mutasi V + seleksi. Kelas antibodi = ganti region konstan (isotype switching).",
      i: "06_29"
    },
    {
      id: "m17", no: 17, type: "mc", topic: "selB",
      q: "Seorang pasien dengan sepsis bakteri berkapsul mendapat antibodi IgG spesifik. Setelah IgG menempel pada permukaan bakteri, makrofag menelan bakteri jauh lebih efisien. Mekanisme yang paling langsung menyebabkan peningkatan fagositosis tersebut adalah...",
      o: [
        "Opsonisasi: bagian Fc IgG dikenali reseptor Fc-gamma makrofag",
        "Netralisasi: IgG menempel pada toksin dan mencegahnya masuk sel",
        "Aktivasi sel NK melalui TCR",
        "Degranulasi sel mast melalui IgE",
        "Presentasi antigen oleh MHC kelas II"
      ],
      k: 0,
      e: [
        "Benar. Opsonisasi: Fab mengikat antigen permukaan bakteri, Fc menonjol dan dikenali Fc-gamma-R makrofag/neutrofil → fagositosis. C3b juga opsonin.",
        "Salah. Netralisasi menghalangi toksin/virus berikatan dengan sel, bukan meningkatkan fagositosis bakteri utuh.",
        "Salah. Sel NK tidak memiliki TCR; sel NK punya Fc-gamma-RIII (CD16) untuk ADCC, tetapi bukan fagositosis makrofag.",
        "Salah. IgE dan sel mast berperan pada alergi/parasit, bukan fagositosis bakteri.",
        "Salah. Presentasi MHC-II terjadi setelah antigen diproses dan bukan penyebab langsung peningkatan fagositosis."
      ],
      c: "Fungsi antibodi: netralisasi, opsonisasi (Fc-R), aktivasi komplemen, ADCC. Opsonisasi adalah jembatan antigen-antibodi-fagosit.",
      a: "IgG menempel pada bakteri → Fc IgG dikenali Fc-gamma-R makrofag → fagositosis → fagolysosome → killing",
      h: "Fc = pegangan untuk fagosit; Fab = pegangan untuk antigen.",
      i: "06_39"
    },
    {
      id: "m18", no: 18, type: "mc", topic: "mukosa",
      q: "Seorang pasien dengan defisiensi IgA selektif mengalami infeksi saluran napas berulang, meskipun IgG serumnya normal. IgA sekretori di lumen mukosa bekerja dengan cara...",
      o: [
        "Berbentuk dimer yang diangkut oleh pIgR melalui epitel dan menetralkan mikroba di lumen (immune exclusion)",
        "Berbentuk monomer yang menyeberang plasenta dan mengaktifkan sel NK",
        "Mengikat IgE pada sel mast untuk memicu degranulasi",
        "Mengaktifkan komplemen klasik paling kuat di lumen",
        "Diproduksi oleh sel T CD8 di lamina propria"
      ],
      k: 0,
      e: [
        "Benar. Sel plasma lamina propria menyekresi IgA dimer; pIgR mengangkutnya melewati epitel, lalu IgA dilepas sebagai IgA sekretori dengan secretory component. Di lumen, IgA menetralkan mikroba (immune exclusion) tanpa memicu inflamasi berlebihan.",
        "Salah. IgA tidak menyeberang plasenta; IgG yang menyeberang plasenta lewat FcRn.",
        "Salah. IgE yang terikat pada Fc-epsilon-RI sel mast; IgA tidak.",
        "Salah. IgM dan IgG adalah aktivator komplemen yang baik; IgA relatif lemah.",
        "Salah. IgA disekresi oleh sel plasma (sel B terdiferensiasi), bukan sel T CD8."
      ],
      c: "IgA sekretori: dimer + secretory component, diangkut pIgR, fungsi utama immune exclusion di mukosa.",
      a: "Plasma sel lamina propria → IgA dimer → pIgR → transcytosis → IgA sekretori + secretory component → lumen",
      h: "IgA = antibodi mukosa (ASI, air liur, air mata, lendir usus). Ingat pIgR sebagai 'lift' IgA.",
      i: "08_28"
    },
    {
      id: "m19", no: 19, type: "mc", topic: "mukosa",
      q: "Peneliti memberikan antigen protein pada mencit melalui sonde lambung. Dua minggu kemudian mencit menunjukkan toleransi terhadap antigen tersebut. Sel epitel khusus di Peyer's patch yang mengambil antigen dari lumen dan menyerahkannya kepada sel dendritik adalah...",
      o: ["Sel M (microfold)", "Sel goblet", "Sel Paneth", "Sel asinar pankreas", "Sel T CD8 intraepitel"],
      k: 0,
      e: [
        "Benar. Sel M mengambil sampel antigen dari lumen, mengangkutnya dalam vesikel, dan melepaskannya ke kantong basolateral yang berisi dendritik, makrofag, dan limfosit. Respons dapat berupa IgA atau toleransi (Treg/Tr1, IL-10, TGF-beta).",
        "Salah. Sel goblet menyekresi musin/mukus yang melindungi epitel.",
        "Salah. Sel Paneth di dasar kriptus menyekresi peptida antimikroba (defensin, lisozim).",
        "Salah. Sel asinar pankreas menyekresi enzim pencernaan.",
        "Salah. Sel T CD8 intraepitel adalah sel efektor di epitel, bukan sel pengambil sampel antigen dari lumen."
      ],
      c: "Sel M di Peyer's patch mengambil antigen lumen → dendritik → respons mukosa (IgA) atau toleransi oral (Treg, IL-10, TGF-beta).",
      a: "Antigen lumen → sel M → dendritik Peyer's patch → presentasi → Treg/Tr1 (toleransi) atau sel B IgA (respons mukosa)",
      h: "M = 'Mengintip' lumen. Sel M mengambil sampel antigen untuk sistem imun mukosa.",
      i: "08_17"
    },
    {
      id: "m20", no: 20, type: "mc", topic: "intrasel",
      q: "Seorang pasien dengan infeksi virus kronis. Sel dendritik plasmacytoid (pDC) mengenali RNA virus di endosom melalui TLR7 dan melepaskan IFN-alpha. IFN-alpha kemudian mengikat reseptor IFNAR pada sel epitel tetangga. Manakah efek utama yang membatasi penyebaran virus?",
      o: [
        "Induksi gen yang dirangsang interferon (ISG), misalnya PKR, OAS/RNase L, dan Mx, yang menghambat replikasi virus dan meningkatkan presentasi antigen",
        "Penghancuran sel epitel oleh komplemen MAC",
        "Peningkatan produksi IgE oleh sel plasma",
        "Peningkatan ekspresi MHC kelas II saja tanpa efek antivirus",
        "Penghambatan komplemen jalur klasik"
      ],
      k: 0,
      e: [
        "Benar. IFN tipe I → IFNAR → JAK-STAT → ISG: PKR menghambat translasi, OAS/RNase L mendegradasi RNA, Mx mengganggu trafiking virus, IFITM menghambat masuknya virus, dan MHC-I meningkat. Sel menjadi 'keadaan antivirus'.",
        "Salah. Komplemen MAC berperan pada bakteri, bukan mekanisme utama IFN tipe I pada sel terinfeksi virus.",
        "Salah. IgE berperan pada parasit/alergi, bukan antivirus.",
        "Salah. IFN juga meningkatkan MHC-I untuk presentasi ke CD8; bukan hanya MHC-II.",
        "Salah. IFN tipe I tidak menghambat komplemen; efek utamanya antivirus dan imunomodulasi."
      ],
      c: "IFN tipe I (alpha/beta) adalah sitokin antivirus utama: mengaktifkan ISG di sel sendiri dan sel tetangga, serta memperkuat NK/CD8.",
      a: "RNA virus → TLR7/8 → MyD88 → IRF7 → IFN-alpha/beta → IFNAR → JAK-STAT → ISG → keadaan antivirus",
      h: "IFN tipe I = alarm kebakaran: menyiapkan sel tetangga sebelum virus menyerang.",
      i: "09_7"
    },
    {
      id: "m21", no: 21, type: "mc", topic: "intrasel",
      q: "Seorang laki-laki 58 tahun dengan artritis reumatoid memulai terapi infliximab (antibodi anti-TNF-alpha). Enam bulan kemudian ia datang dengan demam, batuk berdarah, keringat malam, dan kavitas paru; sputum positif Mycobacterium tuberculosis. Manakah penjelasan yang paling tepat?",
      o: [
        "TNF-alpha bersama IFN-gamma penting untuk mempertahankan granuloma; blokade TNF-alpha menyebabkan granuloma rusak dan TB reaktivasi",
        "Infliximab menghambat reseptor IFN-gamma sehingga makrofag tidak aktif",
        "TNF-alpha membunuh M. tuberculosis secara langsung di fagosom",
        "Infliximab mengaktifkan sel T CD8 secara poliklonal sehingga merusak paru",
        "TNF-alpha diperlukan untuk opsonisasi bakteri oleh IgA"
      ],
      k: 0,
      e: [
        "Benar. Granuloma TB memerlukan IFN-gamma (aktivasi makrofag) dan TNF-alpha (mempertahankan struktur, merekrut sel). Anti-TNF merusak granuloma → basil laten keluar dan TB reaktivasi. Pasien harus diskrining TB laten sebelum anti-TNF.",
        "Salah. Infliximab mengikat TNF-alpha, bukan reseptor IFN-gamma.",
        "Salah. TNF-alpha membantu fungsi makrofag dan granuloma, tetapi bukan antimikroba langsung terhadap Mtb.",
        "Salah. Infliximab bukan superantigen; ia tidak mengaktifkan sel T poliklonal.",
        "Salah. Opsonisasi bakteri oleh IgA bukan mekanisme utama pengendalian TB."
      ],
      c: "TB dikendalikan imun seluler Th1: IFN-gamma + TNF-alpha → makrofag aktif dan granuloma. Anti-TNF mengganggu granuloma → reaktivasi TB.",
      a: "Mtb intrasel → IL-12 → Th1 → IFN-gamma → makrofag aktif → TNF-alpha → granuloma; anti-TNF → granuloma runtuh → reaktivasi",
      h: "TNF = 'penjaga tembok' granuloma. Tanpa TNF, TB laten bisa bangun.",
      i: ""
    },
    {
      id: "m22", no: 22, type: "mc", topic: "ekstrasel",
      q: "Seorang anak menderita kandidiasis mukokutan kronis dengan infeksi Candida albicans berulang di mulut dan kulit. Tes genetik menunjukkan mutasi loss-of-function pada reseptor IL-17RA. Produksi sitokin mana yang paling mungkin terganggu?",
      o: ["IL-17A/F dan IL-22", "IL-4 dan IL-13", "IL-5", "IFN-alpha dan IFN-beta", "Histamin"],
      k: 0,
      e: [
        "Benar. Th17/ILC3/gamma-delta T17 menghasilkan IL-17A/F dan IL-22 → epitel melepas peptida antimikroba (beta-defensin, S100) dan CXCL8 → neutrofil. Defek IL-17/IL-17RA → kandidiasis mukokutan kronis.",
        "Salah. IL-4/IL-13 adalah sitokin Th2 untuk cacing dan alergi.",
        "Salah. IL-5 mengaktifkan eosinofil.",
        "Salah. IFN tipe I antiviral, bukan sinyal utama untuk Candida di mukosa.",
        "Salah. Histamin adalah mediator sel mast/basofil, bukan sitokin Th17."
      ],
      c: "Candida di mukosa → Dectin-1/PRR → IL-1beta, IL-23 → Th17/ILC3 → IL-17 & IL-22 → AMP + neutrofil.",
      a: "Candida → Dectin-1 → IL-1beta/IL-23 → Th17/ILC3 → IL-17A/F + IL-22 → peptida antimikroba + CXCL8 → neutrofil",
      h: "Th17 = penjaga mukosa: IL-17 memanggil neutrofil, IL-22 memperkuat epitel.",
      i: "10_5"
    },
    {
      id: "m23", no: 23, type: "mc", topic: "ekstrasel",
      q: "Seorang perempuan 24 tahun, 3 hari pascaoperasi, mendadak demam 39,8 C, hipotensi, dan ruam kemerahan seperti terbakar. Kultur luka tumbuh Staphylococcus aureus yang memproduksi TSST-1. Mengapa toksin ini dapat mengaktifkan banyak klon sel T secara bersamaan?",
      o: [
        "TSST-1 menjembatani MHC kelas II di luar kantong peptida dengan rantai Vbeta TCR, sehingga bertindak sebagai superantigen",
        "TSST-1 adalah peptida yang dipresentasikan di kantong MHC kelas I kepada CD8",
        "TSST-1 mengikat CD28 dan menggantikan sinyal 1",
        "TSST-1 mengaktifkan komplemen jalur alternatif secara langsung",
        "TSST-1 menghambat seleksi negatif di timus"
      ],
      k: 0,
      e: [
        "Benar. Superantigen mengikat sisi luar MHC-II dan Vbeta TCR tanpa diproses menjadi peptida → aktivasi poliklonal 5-20% sel T → ledakan sitokin (IL-2, IFN-gamma, TNF-alpha, IL-1) → demam, kebocoran kapiler, syok (TSS).",
        "Salah. Superantigen tidak masuk kantong antigen MHC-I dan tidak memerlukan pemrosesan.",
        "Salah. TSST-1 mengikat MHC-II dan TCR, bukan CD28; sinyal 1 tetap dari TCR-MHC.",
        "Salah. TSST-1 adalah superantigen, bukan aktivator langsung jalur alternatif komplemen.",
        "Salah. TSS adalah reaksi perifer terhadap toksin, bukan akibat kegagalan seleksi timus."
      ],
      c: "Superantigen: antigen konvensional masuk kantong MHC-II-TCR dan mengaktifkan klon spesifik; superantigen menjembatani sisi luar MHC-II-Vbeta → poliklonal.",
      a: "TSST-1 → MHC-II + Vbeta TCR (di luar kantong) → aktivasi poliklonal → sitokin badai → demam, kebocoran kapiler, syok",
      h: "Superantigen = 'jembatan umum': satu toksin, banyak sel T, tanpa pemrosesan.",
      i: "10_11"
    },
    {
      id: "m24", no: 24, type: "mc", topic: "klinis",
      q: "Seorang laki-laki 29 tahun demam tinggi pada hari ke-2 setelah pulang dari daerah endemis dengue, disertai nyeri otot dan bintik merah. Tes cepat IgM anti-dengue negatif, tetapi antigen NS1 positif. Manakah penjelasan yang paling tepat?",
      o: [
        "IgM baru muncul beberapa hari setelah onset (jendela imunologis); NS1 mendeteksi antigen virus lebih awal",
        "IgM negatif pasti menyingkirkan dengue karena tes IgM selalu positif pada hari pertama",
        "NS1 adalah antibodi netralisasi yang muncul sebelum IgM",
        "IgM maternal menutupi antigen sehingga tes NS1 positif palsu",
        "IgM mendeteksi antigen virus, sedangkan NS1 mendeteksi antibodi"
      ],
      k: 0,
      e: [
        "Benar. Pada infeksi dengue primer, NS1/RNA virus terdeteksi awal (hari 1-5), sedangkan IgM biasanya baru muncul hari 4-7. Hari ke-2 masih jendela imunologis → IgM negatif palsu. Deteksi antigen/NAAT lebih tepat; ulangi serologi fase konvalesen untuk melihat serokonversi.",
        "Salah. IgM tidak selalu positif pada hari pertama; justru sering masih negatif.",
        "Salah. NS1 adalah protein nonstruktural virus (antigen), bukan antibodi.",
        "Salah. IgG maternal relevan pada bayi, bukan pada laki-laki 29 tahun; NS1 positif bukan positif palsu karena itu.",
        "Salah. Terbalik: IgM adalah antibodi; NS1 adalah antigen."
      ],
      c: "Deteksi antigen/NAAT = infeksi saat ini dan lebih awal; deteksi antibodi = respons terhadap infeksi/riwayat. Jendela imunologis dapat memberi hasil negatif palsu.",
      a: "Infeksi → antigen/RNA virus positif (hari awal) → IgM positif (hari 4-7) → IgG kemudian / serokonversi",
      h: "Di awal infeksi cari antigen/NAAT; antibodi muncul belakangan. Jendela imunologis = masih 'buta' antibodi.",
      i: ""
    },
    {
      id: "m25", no: 25, type: "mc", topic: "klinis",
      q: "Seorang pasien melanoma metastasis diterapi dengan ipilimumab (anti-CTLA-4) dan nivolumab (anti-PD-1). Tumor menyusut, tetapi ia mengalami diare berat dan kolitis autoimun. Manakah penjelasan yang paling tepat?",
      o: [
        "Blokade checkpoint melepaskan rem sel T sehingga aktivasi antistumor meningkat, tetapi sel T autoreaktif juga dapat aktif (immune-related adverse event)",
        "Anti-CTLA-4 dan anti-PD-1 membunuh sel tumor secara langsung melalui komplemen",
        "Terapi ini menekan semua sel T sehingga tumor justru tumbuh",
        "Kolitis disebabkan oleh pengurangan Treg secara total akibat imunosupresi berat",
        "Ipilimumab adalah agonis PD-1 yang memperkuat sinyal inhibisi"
      ],
      k: 0,
      e: [
        "Benar. CTLA-4 dan PD-1 adalah checkpoint inhibisi. Antibodi blokade melepaskan rem → sel T antistumor aktif; hilangnya toleransi perifer juga dapat mengaktifkan sel T autoreaktif → irAE (kolitis, hepatitis, dermatitis, endokrinopati).",
        "Salah. Antibodi checkpoint bekerja dengan memblokir sinyal inhibisi pada sel T, bukan membunuh tumor langsung lewat komplemen.",
        "Salah. Justru aktivasi sel T meningkat, bukan ditekan.",
        "Salah. Mekanisme irAE bukan pengurangan Treg total; melainkan pelepasan rem dan aktivasi sel T autoreaktif.",
        "Salah. Ipilimumab adalah anti-CTLA-4, bukan agonis PD-1."
      ],
      c: "Checkpoint inhibitor: ipilimumab (anti-CTLA-4), nivolumab (anti-PD-1), atezolizumab (anti-PD-L1). Efektivitas antitumor diikuti risiko autoimun iatrogenik.",
      a: "CTLA-4/PD-1 = rem sel T → antibodi blokade → sel T antistumor aktif → tumor menyusut; sel T autoreaktif ikut aktif → irAE",
      h: "Checkpoint inhibitor = melepas rem. Efek samping = autoimun iatrogenik.",
      i: "11_checkpoint"
    },

    /* ================= ISIAN SINGKAT (5 butir: 26-30) ================= */
    {
      id: "s01", no: 26, type: "short", topic: "bawaan",
      q: "Seorang pasien dengan infeksi virus influenza. Sel dendritik plasmacytoid (pDC) mengenali ssRNA virus di endosom dan memproduksi IFN-alpha dalam jumlah besar. Sebutkan reseptor TLR yang mengenali ssRNA tersebut, adaptor yang direkrut, dan faktor transkripsi yang mengaktifkan gen IFN-alpha.",
      placeholder: "Contoh: TLR..., adaptor..., faktor transkripsi...",
      keys: [
        ["tlr7", "tlr 7", "tlr8", "tlr 8", "tlr7/8", "tlr 7/8"],
        ["myd88"],
        ["irf7", "irf 7", "irf-7"]
      ],
      need: 2,
      sample: "TLR7/8 mengenali ssRNA di endosom → merekrut MyD88 → mengaktifkan IRF7 → transkripsi IFN-alpha.",
      concept: "Reseptor RNA virus: TLR3 (dsRNA) memakai TRIF; TLR7/8 (ssRNA) memakai MyD88. Di pDC, MyD88 → IRF7 → IFN-alpha dini.",
      a: "ssRNA → TLR7/8 → MyD88 → IRF7 → IFN-alpha",
      tip: "TLR3 = dsRNA/TRIF; TLR7/8 = ssRNA/MyD88; TLR9 = DNA/MyD88.",
      i: ""
    },
    {
      id: "s02", no: 27, type: "short", topic: "antigen",
      q: "Seorang anak dengan sindrom bare lymphocyte tipe II tidak mengekspresikan MHC kelas II karena mutasi pada gen RFX5. Sebutkan dua akibat utama pada sistem imun adaptif yang dapat menjelaskan infeksi berulangnya.",
      placeholder: "Tulis dua akibat, misalnya sel ... dan antibodi ...",
      keys: [
        ["cd4"],
        ["tidak matang", "tidak dapat matang", "gagal maturasi", "maturasi terganggu", "tidak berkembang", "gagal berkembang", "berkurang", "menurun", "tidak ada", "absen", "seleksi positif"],
        ["bantuan", "helper", "antibodi", "humoral", "sel b", "presentasi antigen", "tidak dapat mengenali", "gagal mengenali", "imunoglobulin"]
      ],
      need: 2,
      sample: "MHC-II diperlukan untuk seleksi positif CD4 di timus dan presentasi antigen eksogen. Tanpa MHC-II, sel T CD4 tidak matang dan bantuannya ke sel B (antibodi T-dependent) serta makrofag terganggu.",
      concept: "MHC-II menyeleksi dan mengaktifkan CD4; defisiensi MHC-II → CD4 helper turun → imunitas humoral T-dependent & seluler melemah.",
      a: "MHC-II tidak ada → seleksi positif CD4 gagal → CD4 helper turun → bantuan ke sel B & makrofag terganggu",
      tip: "MHC-I untuk CD8, MHC-II untuk CD4. Tanpa 'piring' MHC-II, CD4 tidak dididik.",
      i: ""
    },
    {
      id: "s03", no: 28, type: "short", topic: "mukosa",
      q: "Seorang anak menerima vaksin polio oral (OPV). Vaksin ini diharapkan menginduksi kekebalan di lumen usus, bukan hanya di darah. Sebutkan kelas antibodi utama yang melindungi mukosa usus, bentuk polimernya, dan reseptor transporter yang memindahkannya melewati sel epitel.",
      placeholder: "Contoh: IgA ..., bentuk ..., transporter ...",
      keys: [
        ["iga"],
        ["dimer", "dimerik", "bentuk dimer"],
        ["pigr", "polymeric immunoglobulin", "reseptor imunoglobulin polimerik", "reseptor polimerik"]
      ],
      need: 2,
      sample: "IgA sekretori berbentuk dimer, diangkut oleh pIgR melewati epitel, lalu dilepas ke lumen bersama secretory component.",
      concept: "IgA sekretori = dimer + secretory component; transcytosis oleh pIgR; fungsi immune exclusion.",
      a: "Plasma sel lamina propria → IgA dimer → pIgR → transcytosis → IgA sekretori → lumen",
      tip: "Vaksin oral (OPV, rotavirus) menginduksi IgA mukosa; suntik lebih banyak IgG sistemik.",
      i: ""
    },
    {
      id: "s04", no: 29, type: "short", topic: "ekstrasel",
      q: "Seorang anak 8 tahun dari daerah dengan sanitasi buruk mengalami infeksi Ascaris lumbricoides. Sebutkan dua sitokin yang diproduksi sel Th2 dan dua komponen respons imun yang membantu mengusir cacing usus.",
      placeholder: "Contoh: IL-..., IL-...; efektor: ..., ...",
      keys: [
        ["il-4", "il 4", "il-13", "il 13"],
        ["il-5", "il 5", "il-9", "il 9"],
        ["ige", "imunoglobulin e"],
        ["eosinofil", "mast", "mukus", "peristaltik", "otot polos", "m2", "aam", "sel goblet", "pergantian epitel"]
      ],
      need: 3,
      sample: "IL-4/IL-13 → IgE, mukus, makrofag M2, peristaltik; IL-5 → eosinofil. IgE + mast/eosinofil → degranulasi, pelepasan MBP/ECP; 'weep and sweep' mengeluarkan cacing dalam kurang dari 14 hari.",
      concept: "Alarmin epitel (IL-25, IL-33, TSLP) → ILC2 + Th2 → IL-4/IL-13/IL-5 → IgE, eosinofil, mukus, peristaltik, M2.",
      a: "Cacing → alarmin epitel → ILC2/Th2 → IL-4/IL-13 (IgE, mukus, M2) + IL-5 (eosinofil) → weep and sweep",
      tip: "Th2 = cacing & alergi. Ingat 'weep and sweep': mukus (weep) + peristaltik (sweep).",
      i: "10_18"
    },
    {
      id: "s05", no: 30, type: "short", topic: "klinis",
      q: "Seorang dewasa menerima vaksin mRNA-LNP yang mengkode protein spike. Sebutkan sel yang menyintesis antigen, lokasi sintesisnya, dan dua jalur MHC yang mempresentasikan antigen tersebut kepada sel T CD8 dan CD4.",
      placeholder: "Contoh: disintesis oleh ... di ..., dipresentasikan lewat MHC ... dan ...",
      keys: [
        ["sitoplasma", "sitosol", "di dalam sel", "intrasel", "dalam sel"],
        ["mhc-i", "mhc i", "mhc kelas i", "mhc1", "cd8"],
        ["mhc-ii", "mhc ii", "mhc kelas ii", "mhc2", "cd4"],
        ["apc", "dendritik", "sel otot", "sel suntik", "sel inang", "sel tubuh", "makrofag"]
      ],
      need: 3,
      sample: "mRNA-LNP masuk sitoplasma sel (APC/sel otot) → ribosom menyintesis protein spike → peptida masuk proteasom-TAP-MHC-I → CD8; sebagian antigen diendositosis/dipresentasikan ulang via MHC-II (cross-presentation) → CD4.",
      concept: "Vaksin mRNA/vektor: antigen dibuat endogen di dalam sel → MHC-I (CD8) dan MHC-II (CD4), sehingga memicu respons seluler dan humoral.",
      a: "mRNA-LNP → sitoplasma → antigen spike endogen → MHC-I → CD8; cross-presentation/endosom → MHC-II → CD4",
      tip: "Vaksin mRNA = tubuh membuat antigen sendiri, sehingga CD8 ikut aktif; vaksin protein/subunit umumnya lebih banyak MHC-II.",
      i: "11_27"
    },
    /* ================= MENJODOHKAN (5 set x 3 pasang = 15 butir: 31-45) ================= */
    {
      id: "p1", no: 31, nos: [31, 32, 33], type: "match", topic: "limfosit",
      q: "Seorang mahasiswa mempelajari pematangan limfosit. Pasangkan molekul/proses berikut dengan perannya yang paling tepat.",
      left: [
        { id: "a", text: "RAG1/RAG2" },
        { id: "b", text: "Pre-TCR (rantai beta + pTalpha + CD3)" },
        { id: "c", text: "AIRE" }
      ],
      right: [
        { id: "A", text: "Memotong DNA pada rekombination signal sequence (RSS) untuk memulai rekombinasi V(D)J" },
        { id: "B", text: "Memberi sinyal beta-selection sehingga timosit berproliferasi dan menjadi double positive" },
        { id: "C", text: "Mengekspresikan antigen jaringan perifer di sel epitel medula timus untuk seleksi negatif" },
        { id: "D", text: "Mengubah IgM menjadi IgD melalui alternative splicing mRNA" },
        { id: "E", text: "Memicu respiratory burst di neutrofil" }
      ],
      key: { a: "A", b: "B", c: "C" },
      exp: {
        a: "RAG1/RAG2 mengenali RSS dan memotong DNA untuk rekombinasi V(D)J. Defisiensi RAG → SCID T-B-NK+.",
        b: "Rantai beta produktif + pTalpha + CD3 membentuk pre-TCR → beta-selection: survival, proliferasi, eksklusi alelik beta, lanjut ke CD4+CD8+.",
        c: "AIRE di mTEC medula timus menginduksi ekspresi antigen jaringan perifer → seleksi negatif/toleransi. Defek AIRE → APECED/APS-1."
      },
      c: "Pematangan limfosit bergantung pada rekombinasi V(D)J (RAG), checkpoint reseptor (pre-BCR/pre-TCR), dan seleksi (AIRE di timus).",
      tip: "RAG memotong, pre-TCR memeriksa rantai beta, AIRE 'memamerkan' antigen organ lain di timus.",
      i: "03_38"
    },
    {
      id: "p2", no: 34, nos: [34, 35, 36], type: "match", topic: "selT",
      q: "Seorang pasien dengan infeksi kronis dan alergi sedang diteliti subset sel T CD4-nya. Pasangkan subset sel T dengan sitokin efektor dan peran utamanya.",
      left: [
        { id: "a", text: "Th1" },
        { id: "b", text: "Th17" },
        { id: "c", text: "Treg" }
      ],
      right: [
        { id: "A", text: "IFN-gamma dan TNF-alpha → aktivasi makrofag untuk membunuh patogen intraseluler" },
        { id: "B", text: "IL-17A/F dan IL-22 → rekrutmen neutrofil dan produksi peptida antimikroba di epitel" },
        { id: "C", text: "TGF-beta dan IL-10 → menekan aktivasi sel T dan inflamasi" },
        { id: "D", text: "IL-4, IL-5, dan IL-13 → eosinofil, IgE, dan respons terhadap cacing" },
        { id: "E", text: "IL-21 → membantu sel B membentuk germinal center" }
      ],
      key: { a: "A", b: "B", c: "C" },
      exp: {
        a: "Th1 (T-bet; didorong IL-12) menghasilkan IFN-gamma dan TNF-alpha → aktivasi makrofag (ROS, NO) untuk patogen intraseluler.",
        b: "Th17 (RORgamma-t; didorong IL-6/TGF-beta/IL-23) menghasilkan IL-17A/F dan IL-22 → neutrofil, peptida antimikroba, integritas epitel; penting untuk Candida.",
        c: "Treg (FoxP3) menghasilkan TGF-beta dan IL-10 → menekan sel T, DC, dan makrofag; menjaga toleransi. D = Th2, E = Tfh."
      },
      c: "Subset CD4 ditentukan sitokin induksi dan faktor transkripsi: Th1 (T-bet), Th2 (GATA-3), Th17 (RORgamma-t), Tfh (Bcl-6), Treg (FoxP3).",
      tip: "Th1 = makrofag; Th2 = cacing/alergi; Th17 = neutrofil/mukosa; Tfh = sel B; Treg = rem.",
      i: ""
    },
    {
      id: "p3", no: 37, nos: [37, 38, 39], type: "match", topic: "selB",
      q: "Seorang pasien dengan infeksi berulang menjalani pemeriksaan antibodi. Pasangkan isotipe antibodi dengan sifat atau fungsi utamanya.",
      left: [
        { id: "a", text: "IgM pentamer" },
        { id: "b", text: "IgA dimer" },
        { id: "c", text: "IgE" }
      ],
      right: [
        { id: "A", text: "Aktivasi komplemen klasik paling kuat dan muncul pertama pada respons primer" },
        { id: "B", text: "Antibodi utama mukosa; diangkut pIgR dan dilepas sebagai IgA sekretori" },
        { id: "C", text: "Terikat Fc-epsilon-RI pada mastosit/basofil dan memicu degranulasi" },
        { id: "D", text: "Menyeberang plasenta lewat FcRn dan memberi kekebalan pasif pada bayi" },
        { id: "E", text: "Berada di permukaan sel B naif bersama IgM; sedikit yang disekresi" }
      ],
      key: { a: "A", b: "B", c: "C" },
      exp: {
        a: "IgM pentamer adalah antibodi pertama respons primer dan aktivator komplemen klasik paling kuat (10 situs ikat antigen).",
        b: "IgA dimer di lamina propria diangkut pIgR ke lumen sebagai IgA sekretori; fungsi utama immune exclusion.",
        c: "IgE terikat Fc-epsilon-RI pada mastosit/basofil; antigen mengikat silang IgE → degranulasi (histamin, leukotrien) → alergi/parasit. D = IgG; E = IgD."
      },
      c: "Isotipe ditentukan region konstan: IgM (primer, komplemen), IgD (sel B naif), IgG (opsonisasi, plasenta), IgA (mukosa), IgE (mast, parasit).",
      tip: "G = Given to fetus (plasenta); A = Air mukosa; E = Eosinofil/alleRgi; M = Mulai pertama; D = Display di sel B naif.",
      i: ""
    },
    {
      id: "p4", no: 40, nos: [40, 41, 42], type: "match", topic: "ekstrasel",
      q: "Seorang dosen membandingkan strategi patogen melawan imunitas. Pasangkan patogen/struktur dengan mekanisme atau respons yang paling khas.",
      left: [
        { id: "a", text: "TSST-1 Staphylococcus aureus" },
        { id: "b", text: "Kapsul Streptococcus pneumoniae" },
        { id: "c", text: "Infeksi cacing usus (Ascaris)" }
      ],
      right: [
        { id: "A", text: "Superantigen menjembatani MHC-II dengan Vbeta TCR → aktivasi poliklonal sel T" },
        { id: "B", text: "Menutupi permukaan sehingga menghambat fagositosis tanpa opsonin" },
        { id: "C", text: "Menginduksi respons Th2/ILC2: IgE, eosinofil, mukus, dan peristaltik" },
        { id: "D", text: "Menghasilkan IFN-gamma untuk mengaktifkan makrofag" },
        { id: "E", text: "Membentuk membrane attack complex pada permukaan bakteri Gram negatif" }
      ],
      key: { a: "A", b: "B", c: "C" },
      exp: {
        a: "TSST-1 adalah superantigen S. aureus: mengikat MHC-II dan Vbeta TCR di luar kantong antigen → aktivasi 5-20% sel T → cytokine storm/TSS.",
        b: "Kapsul polisakarida S. pneumoniae menghambat fagositosis tanpa opsonin (antibodi/komplemen). Dasar vaksin polisakarida/konjugat.",
        c: "Cacing memicu respons Th2/ILC2: IL-4/IL-13 (IgE, mukus, M2), IL-5 (eosinofil), peristaltik meningkat → 'weep and sweep'. D adalah respons Th1 terhadap patogen intraseluler; E adalah efek komplemen."
      },
      c: "Bakteri ekstraseluler berkapsul → antibodi + fagositosis; superantigen → T poliklonal; cacing → Th2/IgE/eosinofil.",
      tip: "Kapsul = 'mantel anti-fagosit'; superantigen = 'jembatan T poliklonal'; cacing = 'weep and sweep'.",
      i: ""
    },
    {
      id: "p5", no: 43, nos: [43, 44, 45], type: "match", topic: "klinis",
      q: "Seorang peneliti memilih alat diagnosis dan terapi imunologi. Pasangkan istilah dengan definisi atau cara kerja yang paling tepat.",
      left: [
        { id: "a", text: "Rituximab" },
        { id: "b", text: "Vaksin mRNA-LNP" },
        { id: "c", text: "PRNT" }
      ],
      right: [
        { id: "A", text: "Antibodi anti-CD20 → deplesi sel B melalui ADCC/CDC/apoptosis" },
        { id: "B", text: "mRNA antigen dibungkus lipid nanoparticle → antigen disintesis di dalam sel → MHC-I dan MHC-II" },
        { id: "C", text: "Uji fungsi untuk mengukur antibodi yang benar-benar menghambat infeksi virus" },
        { id: "D", text: "Uji yang mengukur pengikatan antibodi terhadap antigen, bukan kemampuannya menetralkan virus" },
        { id: "E", text: "Antibodi anti-IL-17 yang bekerja dengan menghambat pematangan sel B" }
      ],
      key: { a: "A", b: "B", c: "C" },
      exp: {
        a: "Rituximab adalah antibodi monoklonal anti-CD20 yang mendeplesi sel B (ADCC, CDC, apoptosis); dipakai pada limfoma B dan penyakit autoimun tertentu.",
        b: "Vaksin mRNA-LNP: mRNA masuk sitoplasma → antigen disintesis endogen → MHC-I (CD8) dan MHC-II (CD4); cepat dirancang, perlu rantai dingin.",
        c: "PRNT (plaque reduction neutralization test) mengukur fungsi netralisasi antibodi; ELISA/CLIA hanya mengukur pengikatan (D). E salah: anti-IL-17 bekerja pada inflamasi Th17, bukan pematangan sel B."
      },
      c: "Diagnosis: ELISA/CLIA = pengikatan; PRNT = netralisasi. Terapi: rituximab = anti-CD20; vaksin mRNA = antigen endogen.",
      tip: "Pengikatan bukan sama dengan netralisasi. Antibodi yang terdeteksi ELISA belum tentu memblokir virus.",
      i: "11_elisa"
    },

    /* ================= ESAI (5 butir: 46-50) ================= */
    {
      id: "e01", no: 46, type: "essay", topic: "bawaan",
      q: "Seorang laki-laki 45 tahun datang dengan abses gigi yang membengkak dan nyeri. Dokter menjelaskan bahwa inflamasi sangat penting untuk membersihkan infeksi, tetapi harus berakhir dengan penyembuhan, bukan kerusakan kronis. Jelaskan secara runtut bagaimana inflamasi fisiologis mengatasi infeksi dan kemudian menyelesaikan dirinya sendiri.",
      placeholder: "Tulis jawaban esai di sini. Sebutkan mediator, sel, mekanisme penghentian, dan perbaikan jaringan...",
      keys: [
        ["vasodilatasi", "permeabilitas", "vaskular", "kapiler", "edema", "bengkak"],
        ["neutrofil", "fagosit", "makrofag", "monosit"],
        ["selektin", "integrin", "kemokin", "marginasi", "rolling", "diapedesis", "ekstravasasi"],
        ["fagositosis", "ros", "radikal bebas", "no", "nitrik oksida", "net", "lisosom", "membunuh"],
        ["resolusi", "lipoksin", "resolvin", "protektin", "efferocytosis", "efrositosis", "apoptosis neutrofil", "m2", "il-10", "tgf"],
        ["perbaikan", "reparasi", "fibroblas", "angiogenesis", "kolagen", "jaringan sembuh", "penyembuhan"]
      ],
      need: 4,
      must: [],
      sample: "PAMP/DAMP dikenali makrofag, mastosit, dan dendritik → histamin, prostaglandin, leukotrien, TNF-alpha, IL-1beta, IL-6 → vasodilatasi dan permeabilitas kapiler meningkat (merah, panas, bengkak, nyeri), eksudat protein masuk. Selektin membuat neutrofil bergulir; kemokin mengaktifkan integrin → perlekatan kuat dan diapedesis. Neutrofil memfagosit, membunuh dengan ROS/NO/NETs. Setelah pemicu hilang, neutrofil apoptosis dan difagosit makrofag (efferocytosis) → mediator lipid antiinflamasi (lipoksin, resolvin), IL-10, TGF-beta, makrofag M2 → inflamasi mereda. Fibroblas berproliferasi, angiogenesis, kolagen dibentuk → jaringan sembuh.",
      rubrik: [
        "Pemicu: PAMP/DAMP dikenali PRR → mediator inflamasi (histamin, prostaglandin, leukotrien, TNF-alpha, IL-1beta, IL-6).",
        "Perubahan vaskular: vasodilatasi dan peningkatan permeabilitas → eksudat, edema, kemerahan, panas.",
        "Rekrutmen sel: selektin (rolling) → kemokin (aktivasi integrin) → integrin (firm adhesion) → diapedesis neutrofil.",
        "Efektor: fagositosis, ROS, NO, NETs, makrofag membersihkan mikroba dan neutrofil apoptosis (efferocytosis).",
        "Resolusi aktif: lipoksin/resolvin, IL-10, TGF-beta, makrofag M2, apoptosis neutrofil.",
        "Reparasi: fibroblas, angiogenesis, kolagen, epitel pulih; jika pemicu menetap → inflamasi kronis/fibrosis."
      ],
      concept: "Inflamasi fisiologis = respons terarah untuk membunuh mikroba, diikuti resolusi aktif dan reparasi. Inflamasi kronis terjadi bila pemicu tidak hilang atau regulasi gagal.",
      tip: "Alur ingat: kenali → redakan (vaskular) → panggil fagosit → bunuh → bersihkan → resolusi → perbaiki.",
      i: ""
    },
    {
      id: "e02", no: 47, type: "essay", topic: "selB",
      q: "Seorang bayi 2 bulan dijadwalkan menerima vaksin konjugat Hib setelah sebelumnya vaksin polisakarida murni tidak memberinya respons yang memadai. Jelaskan mengapa polisakarida murni kurang imunogenik pada bayi dan bagaimana konjugasi ke protein pembawa mengubah respons imun menjadi respons yang bermemori.",
      placeholder: "Tulis jawaban esai: bandingkan respons T-independent dan T-dependent...",
      keys: [
        ["t-independent", "t independent", "tidak bergantung t", "tanpa bantuan sel t", "tanpa sel t"],
        ["t-dependent", "t dependent", "bergantung t", "bantuan sel t", "bantuan t"],
        ["igm"],
        ["mhc ii", "mhc kelas ii", "mhc-ii", "mhc2"],
        ["cd40", "tfh", "sel t folikuler", "sel t helper", "il-21", "il-4", "sitokin"],
        ["class switching", "switch", "kelas", "igg", "afinitas", "affinity", "germinal center", "memori", "sel plasma", "plasma"]
      ],
      need: 4,
      must: [0, 1],
      sample: "Polisakarida murni adalah antigen T-independent: epitop berulang mengikat silang BCR tanpa bantuan sel T → respons terutama IgM, sedikit class switching, memori minim, dan buruk pada bayi di bawah 2 tahun. Pada vaksin konjugat, polisakarida diikat ke protein pembawa. Sel B yang mengenali polisakarida menginternalisasi seluruh konjugat, memproses protein pembawa, dan mempresentasikan peptidanya di MHC-II kepada Tfh. Tfh memberi CD40L-CD40 dan sitokin (IL-21, IL-4) → sel B masuk germinal center, mengalami class switching ke IgG, affinity maturation, menjadi sel plasma dan sel B memori. Dengan booster, respons sekunder cepat dan tinggi.",
      rubrik: [
        "Polisakarida murni = antigen T-independent; mengaktifkan sel B tanpa Tfh.",
        "Akibat: dominan IgM, afinitas rendah, sedikit class switching, memori minim, bayi <2 tahun kurang merespons.",
        "Konjugat = polisakarida + protein pembawa; sel B mengikat polisakarida lalu mengendositosis konjugat.",
        "Protein pembawa diproses dan peptidanya dipresentasikan di MHC-II kepada Tfh (linked recognition).",
        "Tfh memberi CD40L-CD40 + sitokin (IL-21/IL-4) → germinal center: class switching IgG, affinity maturation.",
        "Hasil akhir: sel plasma umur panjang + sel B memori → booster memberi respons sekunder kuat."
      ],
      concept: "Konjugasi mengubah antigen T-independent menjadi T-dependent melalui linked recognition: sel B yang mengenali polisakarida mendapat bantuan Tfh yang mengenali peptida protein pembawa.",
      tip: "Tanpa protein pembawa, antibodi 'berhenti' di IgM dan memori minim. Protein pembawa = 'tiket' untuk bantuan T.",
      i: "06_20"
    },
    {
      id: "e03", no: 48, type: "essay", topic: "intrasel",
      q: "Seorang pasien artritis reumatoid memulai terapi infliximab (anti-TNF-alpha). Enam bulan kemudian ia mengalami demam, batuk berdarah, dan kavitas paru; sputum positif Mycobacterium tuberculosis. Jelaskan bagaimana respons imun normal mengendalikan M. tuberculosis dan mengapa blokade TNF-alpha menyebabkan reaktivasi.",
      placeholder: "Tulis jawaban esai: mulai dari Mtb di makrofag hingga granuloma dan peran TNF-alpha...",
      keys: [
        ["intrasel", "di dalam makrofag", "fagosom", "vakuola"],
        ["il-12", "th1", "cd4", "ifn", "interferon"],
        ["makrofag", "aktivasi makrofag", "ros", "no", "nitrik oksida", "lisosom", "fagolisosom"],
        ["granuloma", "epiteloid", "langhans", "fibrosis", "kapsul"],
        ["tnf", "tumor necrosis factor"],
        ["reaktivasi", "laten", "laten", "granuloma rusak", "granuloma pecah", "penyebaran", "anti-tnf", "infliximab"]
      ],
      need: 4,
      must: [5],
      sample: "M. tuberculosis adalah patogen intrasel yang bertahan di dalam fagosom makrofag. Dendritik melepas IL-12 → CD4 Th1 (T-bet) → IFN-gamma. IFN-gamma bersama TNF-alpha mengaktifkan makrofag: ROS, NO, dan fusi fagolisosom meningkatkan pembunuhan bakteri. Makrofag aktif, sel epiteloid, dan sel Langhans bersama limfosit membentuk granuloma yang membatasi bakteri tetap laten. TNF-alpha sangat penting untuk mempertahankan struktur granuloma dan merekrut sel imun. Infliximab mengikat TNF-alpha → granuloma rusak → M. tuberculosis keluar dari fokus laten, berproliferasi, dan menyebabkan TB reaktivasi. Karena itu pasien diskrining TB laten sebelum anti-TNF.",
      rubrik: [
        "Mtb adalah patogen intrasel yang bertahan dalam fagosom makrofag.",
        "IL-12 dari APC mendorong CD4 Th1; Th1 menghasilkan IFN-gamma.",
        "IFN-gamma + TNF-alpha mengaktifkan makrofag: ROS, NO, fagolisosom → pembunuhan basil.",
        "Granuloma (makrofag epiteloid, sel Langhans, limfosit) mengurung Mtb; TNF-alpha penting untuk mempertahankannya.",
        "Infliximab menetralkan TNF-alpha → granuloma rusak → reaktivasi TB laten.",
        "Klinis: skrining TB laten sebelum terapi anti-TNF; pantau gejala TB."
      ],
      concept: "TB dikendalikan oleh imunitas seluler Th1 (IFN-gamma) dan granuloma yang bergantung TNF-alpha. Anti-TNF merusak granuloma → reaktivasi.",
      tip: "Ingat sumbu: IL-12 → Th1 → IFN-gamma → makrofag; TNF-alpha = 'semen' granuloma.",
      i: ""
    },
    {
      id: "e04", no: 49, type: "essay", topic: "ekstrasel",
      q: "Seorang anak 8 tahun di daerah endemis cacing mengalami infeksi Ascaris lumbricoides dengan eosinofilia dan IgE total tinggi. Jelaskan bagaimana sistem imun mengenali cacing, mengaktifkan respons Th2, dan mengusir cacing; sebutkan pula satu mekanisme evasi cacing.",
      placeholder: "Tulis jawaban esai: alarmin, ILC2/Th2, IgE, eosinofil, weep and sweep, evasi...",
      keys: [
        ["il-25", "il-33", "tslp", "alarmin", "sel tuft", "epitel"],
        ["ilc2", "th2", "gata-3", "gata3"],
        ["il-4", "il-13", "il-5", "il-9"],
        ["ige", "mast", "basofil"],
        ["eosinofil", "mbp", "ecp", "epo", "edn", "adcc"],
        ["mukus", "peristaltik", "otot polos", "goblet", "pergantian epitel", "weep", "sweep"],
        ["treg", "il-10", "tgf", "evasi", "menekan", "m2", "dendritik tolerogenik", "tegumen"]
      ],
      need: 4,
      must: [6],
      sample: "Kerusakan epitel usus oleh cacing memicu sel tuft dan epitel melepas alarmin IL-25, IL-33, dan TSLP → ILC2 dan Th2. Th2 menghasilkan IL-4/IL-13 (menginduksi IgE, mukus, makrofag M2, kontraksi otot polos, pergantian epitel) dan IL-5 (eosinofil). IgE melapisi cacing → mastosit/basofil degranulasi; eosinofil teraktivasi melepas granula MBP, ECP, EPO, EDN dan berperan lewat ADCC. Gabungan mukus berlebih, peristaltik kuat, dan pergantian epitel ('weep and sweep') mengeluarkan cacing. Cacing evasi dengan menginduksi Treg, IL-10, TGF-beta, makrofag M2, dan dendritik tolerogenik; produk ES menekan inflamasi sehingga infeksi kronis.",
      rubrik: [
        "Alarmin epitel: IL-25, IL-33, TSLP (sel tuft/epitel) → ILC2 dan Th2.",
        "Sitokin Th2: IL-4/IL-13 (IgE, mukus, M2, peristaltik) dan IL-5 (eosinofil); IL-9 memperkuat respons.",
        "IgE melapisi cacing → mastosit/basofil degranulasi; eosinofil via FcR melepas MBP, ECP, EPO, EDN dan ADCC.",
        "Efektor mekanis: mukus, kontraksi otot polos/peristaltik, pergantian epitel → 'weep and sweep' (<14 hari).",
        "Evasi: Treg/IL-10/TGF-beta, makrofag M2, dendritik tolerogenik; produk ekskretori-sekretori (ES) menekan imun.",
        "Akibat: infeksi kronis dengan gejala ringan; respons berlebihan → eosinofilia, granuloma, fibrosis."
      ],
      concept: "Imunitas terhadap cacing = tipe 2: alarmin → ILC2/Th2 → IgE, eosinofil, M2, mukus, peristaltik. Cacing mahir menginduksi Treg/IL-10/TGF-beta untuk bertahan.",
      tip: "Cacing = 'weep and sweep': basahi dengan mukus, sapu dengan peristaltik. Evasi = 'redam' dengan Treg/IL-10/TGF-beta.",
      i: ""
    },
    {
      id: "e05", no: 50, type: "essay", topic: "klinis",
      q: "Seorang perempuan 35 tahun dengan limfoma B refrakter ditawari terapi CAR-T. Jelaskan prinsip kerja CAR-T, alasan target CD19 cocok untuk limfoma B, dan dua toksisitas utama yang perlu dipantau; bandingkan singkat dengan antibodi monoklonal rituximab.",
      placeholder: "Tulis jawaban esai: pengambilan sel T, CAR, target CD19, infus, toksisitas, rituximab...",
      keys: [
        ["apheresis", "diambil", "sel t pasien", "dari pasien", "dikumpulkan", "leukapheresis"],
        ["kimerik", "chimeric", "reseptor antigen", "car"],
        ["cd19"],
        ["infus", "diinfuskan", "dikembalikan", "reinfusi"],
        ["crs", "sitokin", "cytokine", "neurotoksik", "neurotoksisitas", "icars"],
        ["rituximab", "cd20", "antibodi monoklonal"]
      ],
      need: 5,
      must: [1, 2, 4, 5],
      sample: "Sel T pasien dikumpulkan lewat apheresis, lalu direkayasa dengan reseptor antigen kimerik (CAR) yang mengenali CD19. Sel T ber-CAR diperbanyak dan diinfuskan kembali. CD19 merupakan penanda sel B yang hampir universal pada limfoma B sehingga sel CAR-T dapat membunuh sel B ganas (dan sel B normal). Toksisitas utama: sindrom pelepasan sitokin (CRS: demam, hipotensi, hipoksia) dan neurotoksisitas (ICANS); dipantau dan diterapi dengan tocilizumab/steroid. Rituximab adalah antibodi monoklonal anti-CD20 yang mendeplesi sel B lewat ADCC/CDC/apoptosis; berbeda dari CAR-T yang memakai sel T hidup yang direkayasa.",
      rubrik: [
        "Prinsip: sel T pasien dikumpulkan (apheresis), direkayasa dengan CAR (reseptor antigen kimerik) anti-CD19, diperbanyak, lalu diinfuskan kembali.",
        "Target CD19: penanda permukaan sel B; cocok untuk limfoma B karena diekspresikan luas pada sel B (temasuk sel ganas), meski sel B normal ikut terkena.",
        "Cara kerja: sel CAR-T mengenali CD19 tanpa MHC → aktivasi, proliferasi, lisis sel target.",
        "Toksisitas utama: CRS (demam, hipotensi, hipoksia) dan neurotoksisitas/ICANS; juga sitopenia.",
        "Rituximab: antibodi monoklonal anti-CD20, mendeplesi sel B melalui ADCC/CDC/apoptosis; bukan sel hidup yang direkayasa.",
        "Perbandingan: rituximab 'siap pakai' dan lebih sederhana; CAR-T adalah terapi sel hidup yang dapat memperbanyak diri dan bertahan."
      ],
      concept: "CAR-T = imunoterapi sel adoptif: sel T pasien diberi reseptor kimerik anti-CD19, diperbanyak, diinfuskan kembali. Rituximab = antibodi monoklonal anti-CD20.",
      tip: "CAR-T: ambil sel T → pasang CAR anti-CD19 → infus. Awasi CRS dan neurotoksisitas. Rituximab: anti-CD20, deplesi sel B.",
      i: ""
    }
  ]
};
