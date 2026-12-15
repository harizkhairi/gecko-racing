const prefs={lang:null,music:60,fx:55,muted:false};
try{
 const p=JSON.parse(localStorage.getItem('gr-prefs'))||{};
 prefs.locale=p.locale||p.lang;
 if(typeof p.lastLocale==='string')prefs.lastLocale=p.lastLocale;
 for(const k of ['music','fx'])if(Number.isInteger(p[k])&&p[k]>=0&&p[k]<=100)prefs[k]=p[k];
 prefs.muted=p.muted===true
}catch{}
function storePrefs(){try{localStorage.setItem('gr-prefs',JSON.stringify(prefs))}catch{}}
const msCopy={

 "Garage": "Garaj",
 "Academy": "Akademi",
 "2 players": "2 pemain",
 "Race hub": "Hab lumba",
 "Classroom": "Kelas",
 "Race!": "Lumba!",
 "World map": "Peta dunia",
 "How tracks work": "Asal trek",
 "Pick the higher dot for a turbo start": "Pilih titik lebih tinggi untuk turbo",
 "Skip": "Langkau",
 "Jump": "Lompat",
 "Cherry": "Ceri",
 "Lagoon": "Lagun",
 "Grape": "Anggur",
 "Mango": "Mangga",
 "Mint": "Pudina",
 "Rose": "Ros",
 "Mute": "Senyap",
 "Turn on sound": "Hidupkan bunyi",
 "Go! Tap to jump.": "Mula! Ketik untuk lompat.",
 "Pit stop": "Henti rehat",
 "Home": "Menu",
 "Restart": "Ulang",
 "Resume": "Sambung",
 "Daily cup": "Piala harian",
 "24 stars + 3 for the graph. Can you get 25?": "24 bintang + 3 mata graf. Boleh dapat 25?",
 "Midnight UTC course": "Trek tengah malam UTC",
 "Saved course": "Trek tersimpan",
 "First run on this route": "Percubaan pertama di trek ini",
 "Best today ·": "Terbaik hari ini ·",
 "day streak": "hari berturut-turut",
 "Back": "Kembali",
 "Checking midnight UTC data… Race now for the saved course.": "Menyemak data tengah malam UTC… Lumba sekarang di trek tersimpan.",
 "Saved course ·": "Trek tersimpan ·",
 "UTC · Update unavailable": "UTC · Kemas kini gagal",
 "DAILY CUP": "PIALA HARIAN",
 "DAY STREAK": "HARI BERTURUT",
 "MIDNIGHT UTC": "TENGAH MALAM UTC",
 "SAVED": "TERSIMPAN",
 "Class cup": "Piala kelas",
 "Race and solve the chart": "Lumba dan baca graf",
 "Pass the screen to a friend": "Beri peranti kepada rakan",
 "Player 2 races the ghost of Player 1. One point per star, 3 for the finish question. Answers stay hidden until both have raced.": "Pemain 2 mengejar bayang Pemain 1. Satu mata setiap bintang, 3 mata untuk soalan akhir. Jawapan dirahsiakan sehingga kedua-duanya tamat.",
 "· Fastest time breaks a tie. No names needed.": "· Jika seri, masa terpantas menang. Tak perlu nama.",
 "Player 1 ready": "Pemain 1 sedia",
 "pts ·": "mata ·",
 "Player": "Pemain",
 "Dead heat!": "Seri!",
 "Same points! Fastest time breaks the tie.": "Mata sama! Masa terpantas menang.",
 "Stars + chart bonus": "Bintang + bonus graf",
 "Player 1 ·": "Pemain 1 ·",
 "Correct": "Betul",
 "Try again": "Cuba lagi",
 "Rematch": "Lumba lagi",
 "Find the highest point": "Cari titik tertinggi",
 "Follow the slope": "Ikut cerun",
 "Find the bumpiest part": "Cari bahagian paling beralun",
 "Find the busiest hour": "Cari jam paling sibuk",
 "Compare two lines": "Banding dua garis",
 "highest point": "titik tertinggi",
 "up or down": "naik atau turun",
 "how bumpy": "turun naik",
 "busiest hour": "jam tersibuk",
 "which grew more": "mana lebih naik",
 "lava blobs": "lava",
 "flying saucers": "piring terbang",
 "Ready to roll?": "Sedia berlumba?",
 "Choose the higher dot for turbo.": "Pilih titik lebih tinggi untuk turbo.",
 "Then tap or press Space to jump. The kart drives itself. Jump just before the": "Kemudian ketik atau tekan bar ruang untuk melompat. Kart bergerak sendiri. Lompat sebelum sampai ke",
 "Grab the pink gem.": "Ambil permata merah jambu.",
 "It unlocks gear in your garage. The busiest trading hour in each set of 12 puts a blue boost on the road.": "Buka aksesori baharu di garaj. Bagi setiap 12 jam, jam dagangan tersibuk memberi rangsangan biru di trek.",
 "Watch the hills.": "Perhatikan bukit.",
 "At the finish the road becomes a graph. Solve it to collect a sticker.": "Di garisan penamat, trek bertukar menjadi graf. Jawab soalan untuk dapat pelekat.",
 "Press P to pause. Choose two players to share a device, or Classroom to play together on different screens.": "Tekan P untuk berhenti seketika. Pilih 2 pemain untuk kongsi peranti, atau Kelas untuk main di skrin berasingan.",
 "finishes ·": "perlumbaan tamat ·",
 "of 5 gems": "daripada 5 permata",
 "Kart paint": "Warna kart",
 "Helmet": "Topi keledar",
 "Classic": "Klasik",
 "Sun cap": "Topi",
 "Crown": "Mahkota",
 "Antenna": "Antena",
 "Body": "Badan",
 "Kart": "Kart",
 "Surfboard": "Papan luncur",
 "Rocket": "Roket",
 "Stickers": "Pelekat",
 "Done": "Siap",
 "Sticker book": "Buku pelekat",
 "Answer a world’s question to earn its sticker. Find three pink gems to open Starfall Sprint.": "Jawab soalan setiap dunia untuk dapat pelekat. Cari tiga permata merah jambu untuk buka Starfall Sprint.",
 "Unlocked": "Dibuka",
 "Find 3 gems": "Cari 3 permata",
 "Gem found": "Permata ditemui",
 "Gem hidden": "Permata tersembunyi",
 "Inside the hills": "Di sebalik bukit",
 "Each dot is one hour. The road climbs when the price rises. We stretch each world to fit, so steep hills can be small changes.": "Setiap titik mewakili satu jam. Jalan mendaki apabila harga naik. Skala setiap dunia berbeza, jadi bukit curam pun boleh mewakili perubahan kecil.",
 "The busiest hour in each group of 12 makes a boost. We measure trading activity in dollars on the": "Jam tersibuk bagi setiap 12 jam memberi turbo. Kami mengukur nilai dagangan dalam dolar di",
 "on Solana. Bigger changes add more weather.": "di Solana. Lebih besar perubahan, lebih kuat kesan cuaca.",
 "Refreshed tracks": "Trek dikemas kini",
 "Saved tracks": "Trek tersimpan",
 "· 48 readings": "· 48 bacaan",
 "Pool race": "Lumba kolam",
 "Quick tour": "Lawatan ringkas",
 "Refresh tracks": "Kemas kini trek",
 "Checking both tracks…": "Menyemak kedua-dua trek…",
 "Both charts updated for solo and two-player races.": "Kedua-dua graf dikemas kini untuk mod solo dan dua pemain.",
 "The two charts could not be aligned. Your current tracks still work.": "Masa kedua-dua graf berbeza. Trek sedia ada masih boleh digunakan.",
 "World Tour": "Jelajah dunia",
 "Pick an island to race": "Pilih pulau untuk berlumba",
 "Your road is turning into a graph.": "Jalan anda sedang bertukar menjadi graf.",
 "Start": "Awal",
 "Middle": "Tengah",
 "End": "Akhir",
 "Where is the highest point?": "Di manakah titik tertinggi?",
 "Hour": "Jam",
 "had the highest price,": "mencatat harga tertinggi,",
 "Where did you finish?": "Di mana anda tamat berbanding mula?",
 "Higher": "Lebih tinggi",
 "Lower": "Lebih rendah",
 "Same": "Sama",
 "The first dot was": "Nilai titik pertama",
 "Which part changed the most?": "Bahagian mana paling banyak berubah?",
 "We added the size of each change, up or down.": "Kami menjumlahkan saiz setiap perubahan, naik atau turun.",
 "Where was the busiest hour?": "Bilakah jam paling sibuk?",
 "led with": "mendahului dengan",
 "traded. Each dot marks a 12-hour block’s boost. The busiest hour gives the longest boost.": "dagangan. Setiap titik menandakan turbo bagi 12 jam. Jam tersibuk memberi turbo paling lama.",
 "Which line ended higher?": "Garis mana berakhir lebih tinggi?",
 "Tie": "Seri",
 "Both lines start at zero. SOL changed": "Kedua-dua garis bermula pada sifar. SOL berubah",
 "% and BONK changed": "% dan BONK berubah",
 "Dollars traded ·": "Nilai dagangan ·",
 "Size of each hourly change": "Saiz perubahan setiap jam",
 "Change from the start": "Perubahan dari awal",
 "price · 48 hours": "harga · 48 jam",
 "BONK · pink": "BONK · merah jambu",
 "Find the tallest hill": "Cari bukit tertinggi",
 "Check the first and last dots": "Semak titik awal dan akhir",
 "Look for lots of tall bars": "Cari bahagian dengan banyak bar tinggi",
 "Find the tallest bar": "Cari bar tertinggi",
 "Compare the last two dots": "Banding dua titik terakhir",
 "Again": "Ulang",
 "Next world": "Dunia seterusnya",
 "Save card": "Simpan kad",
 "Pass to player 2": "Beri kepada pemain 2",
 "Player 2": "Pemain 2",
 "Answer locked": "Jawapan dikunci",
 "Chase the ghost and solve the chart!": "Kejar bayang dan baca graf!",
 "Start race": "Mula lumba",
 "See results": "Lihat keputusan",
 "Hand the device to player 2. Both results appear after the second race.": "Beri peranti kepada pemain 2. Keputusan keluar selepas perlumbaan kedua.",
 "New line": "Garis baharu",
 "Replay": "Ulang tayang",
 "Challenge": "Cabar",
 "Switch pool": "Tukar kolam",
 "Passport": "Pasport",
 "5-day plan": "Pelan 5 hari",
 "Graph scale": "Skala graf",
 "Detective": "Detektif",
 "stars +": "bintang +",
 "bonus ·": "bonus ·",
 "· Perfect lap!": "· Pusingan sempurna!",
 "· Clean lap!": "· Tiada pelanggaran!",
 "· Pink gem found!": "· Permata ditemui!",
 "· Best": "· Terbaik",
 "Sharing your answer…": "Menghantar jawapan…",
 "You got it!": "Betul!",
 "Good race!": "Syabas!",
 "Hours do not match": "Jam berbeza",
 "Race a real graph": "Lumba di graf sebenar",
 "QUICK TOUR": "LAWATAN RINGKAS",
 "Remember the tallest hill.": "Ingat bukit tertinggi.",
 "These 48 hourly prices become your road. Pick the higher dot for a head start. The kart drives itself.": "48 harga setiap jam membentuk jalan. Pilih titik yang lebih tinggi untuk turbo. Kart bergerak sendiri.",
 "Tap or press Space to jump over crabs.": "Ketik atau tekan bar ruang untuk melompat melepasi ketam.",
 "About 90 seconds · Play at your pace · Saved SOL prices": "Kira-kira 90 saat · Ikut rentak sendiri · Harga SOL tersimpan",
 "Start tour": "Mula lawatan",
 "Your tallest hill": "Bukit tertinggi anda",
 "Did the most money change hands at the top?": "Adakah nilai dagangan paling tinggi di puncak?",
 "Find the busiest hour in your replay.": "Cari jam tersibuk dalam ulang tayang.",
 "Explore replay": "Lihat semula",
 "Which pool traded more in 48 hours?": "Kolam mana mencatat dagangan lebih tinggi dalam 48 jam?",
 "Saved Solana data · How it works": "Data Solana tersimpan · Cara berfungsi",
 "Orca is a place to trade on Solana. Each pool is a different pair of assets. Each bar shows dollars traded in the hour ending at the price dot. Bar heights scale to each pool’s own maximum. M means million.": "Orca ialah tempat berdagang di Solana. Setiap kolam mewakili pasangan aset berbeza. Bar menunjukkan nilai dagangan sejam sebelum titik harga. Skala mengikut nilai maksimum setiap kolam. M bermaksud juta.",
 "What moves a boost?": "Apa yang mengubah turbo?",
 "48 HOURS": "48 JAM",
 "Switch trading pools. Same hills, one boost per 12 hours at the busiest hour.": "Tukar kolam dagangan. Bukit kekal sama. Jam tersibuk setiap 12 jam memberi turbo.",
 "Changing pools moves": "Pertukaran kolam mengalihkan",
 "one boost": "satu turbo",
 "these boosts": "turbo berikut",
 "Other hours": "Jam lain",
 "Race this setup": "Lumba sekarang",
 "SOL hills": "Bukit SOL",
 "Look at the totals.": "Lihat jumlahnya.",
 "here. Each graph uses its own scale.": "di sini. Setiap graf ada skala sendiri.",
 "Test the scales": "Uji skala",
 "Find the peak": "Cari puncak",
 "Look for the highest dot.": "Cari titik tertinggi.",
 "Compare pools": "Banding kolam",
 "Check the dollar totals.": "Semak jumlah dolar.",
 "Read the scale": "Baca skala",
 "Compare the low and high labels.": "Banding label terendah dan tertinggi.",
 "Your lap report": "Laporan pusingan",
 "FINISH": "TAMAT",
 "Got it": "Betul",
 "What would a teacher see?": "Apa yang guru lihat?",
 "In Class Grand Prix, the class tries three graphs before racing and three new ones afterwards. The teacher sees group totals. This report covers your lap only.": "Dalam Grand Prix kelas, murid cuba tiga graf sebelum berlumba dan tiga graf baharu selepas itu. Guru melihat jumlah kumpulan. Laporan ini hanya untuk pusingan anda.",
 "Try the full lesson on one screen, or open a classroom for up to 40 racers.": "Cuba pelajaran penuh pada satu skrin atau buka kelas untuk 40 pemain.",
 "Solo lesson": "Belajar solo",
 "Highest hill": "Bukit tertinggi",
 "Busiest hour": "Jam tersibuk",
 "Boost": "Turbo",
 "Rooms need the online game. Two players works on this device.": "Bilik memerlukan versi dalam talian. Mod 2 pemain boleh dimainkan di sini.",
 "Room service offline. Try 2 players instead.": "Bilik di luar talian. Cuba mod 2 pemain.",
 "Please retry.": "Sila cuba lagi.",
 "Try all three races on one screen, or host a Grand Prix for up to 40 players.": "Cuba tiga perlumbaan pada satu skrin atau anjurkan Grand Prix untuk 40 pemain.",
 "Join with a code. The class sees animal names and points. The teacher sees group results. Rooms expire automatically.": "Masuk dengan kod. Kelas melihat nama haiwan dan mata. Guru melihat keputusan kumpulan. Bilik tamat secara automatik.",
 "Open the online game for rooms": "Buka permainan dalam talian untuk bilik",
 "Solo Grand Prix": "Grand Prix solo",
 "Class pilot": "Sesi percubaan",
 "Host a class": "Buka kelas",
 "Join a class": "Sertai kelas",
 "Build a track": "Bina trek",
 "Start with": "Mulakan dengan",
 "Up to 40 players. The timer starts when you create the room. Keep this tab open for results.": "Sehingga 40 pemain. Masa bermula apabila bilik dibuka. Biarkan tab ini terbuka untuk keputusan.",
 "Close the room to delete its scores. Abandoned results become inaccessible after ten minutes and are cleared on the next room creation.": "Tutup bilik untuk memadam markah. Keputusan tidak boleh diakses selepas sepuluh minit dan dipadam apabila bilik seterusnya dibuka.",
 "Create room": "Buka bilik",
 "Opening room…": "Membuka bilik…",
 "Room code": "Kod bilik",
 "We give you an animal name. Your teacher sees group results. Grand Prix also displays your animal name, progress and points. No real name needed.": "Anda diberi nama haiwan. Guru melihat keputusan kumpulan. Grand Prix juga memaparkan nama haiwan, kemajuan dan mata. Nama sebenar tidak diperlukan.",
 "Join": "Sertai",
 "Enter all eight characters.": "Masukkan kesemua lapan aksara.",
 "Joining…": "Menyertai…",
 "Tap to jump. Solve each graph to help your class!": "Ketik untuk lompat. Jawab soalan graf untuk bantu kelas!",
 "Leave": "Keluar",
 "Enter": "Masuk",
 "Classroom cup": "Piala kelas",
 "Scan or use Join a class": "Imbas atau pilih Sertai kelas",
 "Waiting for players…": "Menunggu pemain…",
 "Close room": "Tutup bilik",
 "Save recap": "Simpan ringkasan",
 "Copy join link": "Salin pautan",
 "Link copied.": "Pautan disalin.",
 "Time’s up!": "Masa tamat!",
 "joined ·": "menyertai ·",
 "stars together": "bintang terkumpul",
 "Correct / answered": "Betul / dijawab",
 "End the lesson?": "Tamatkan kelas?",
 "Closing deletes this room and its scores.": "Menutup bilik akan memadam bilik dan markah.",
 "Keep open": "Kekalkan",
 "Delete room": "Padam bilik",
 "of 5 complete": "daripada 5 selesai",
 "Your class score is in!": "Markah kelas sudah dikira!",
 "Retry": "Cuba lagi",
 "The first results are loading. Try again in a few seconds.": "Menunggu keputusan pertama. Cuba sebentar lagi.",
 "Point to the tallest hill. How do you know which third it belongs to?": "Tunjuk bukit tertinggi. Bagaimana kamu tahu bahagiannya?",
 "Cover the middle of the graph. Which end is higher?": "Tutup bahagian tengah graf. Hujung mana lebih tinggi?",
 "Can a line move a lot and end where it started?": "Bolehkah garis banyak berubah tetapi tamat di titik mula?",
 "Why are there four boosts when there is just one tallest bar?": "Mengapa ada empat turbo tetapi hanya satu bar tertinggi?",
 "Why do we start both lines at zero?": "Mengapa kedua-dua garis bermula pada sifar?",
 "Gecko Racing / Classroom cup": "Gecko Racing / Piala kelas",
 "Discuss together": "Bincang bersama",
 "Draw a new line and ask the class to explain one change.": "Lukis garis baharu dan minta kelas terangkan satu perubahan.",
 "Teacher notes (optional, keep anonymous)": "Nota guru (pilihan, tanpa nama)",
 "What could the class explain without help?": "Apa yang kelas boleh terangkan tanpa bantuan?",
 "What was confusing?": "Apa yang mengelirukan?",
 "Would you use this again? Why?": "Adakah anda mahu guna lagi? Mengapa?",
 "Group totals only. Use these for discussion.": "Jumlah kumpulan sahaja. Gunakan untuk perbincangan.",
 "This group activity needs an internet connection.": "Aktiviti kumpulan ini memerlukan internet.",
 "Open the teacher link": "Buka pautan guru",
 "Show the QR code": "Tunjukkan kod QR",
 "Give each player a device. They have five minutes to join and answer three warm-up questions.": "Sediakan satu peranti setiap pemain. Mereka ada lima minit untuk masuk dan jawab tiga soalan awal.",
 "Start when everyone is ready": "Mula apabila semua sedia",
 "Three short races, three new graphs and two optional feedback questions.": "Tiga perlumbaan pendek, tiga graf baharu dan dua soalan maklum balas pilihan.",
 "Keep the room for tomorrow": "Simpan bilik untuk esok",
 "Offer the same QR again. Players who saved a pass can choose to race again on the same browser.": "Tunjukkan kod QR yang sama. Pemain yang menyimpan pas boleh berlumba lagi di pelayar yang sama.",
 "Your class is saved here": "Kelas disimpan di sini",
 "Open the board to see group results, save the report or delete the room. The replay day is": "Buka papan untuk melihat keputusan kumpulan, simpan laporan atau padam bilik. Tarikh main semula ialah",
 "(Malaysia time).": "(waktu Malaysia).",
 "Privacy and timing": "Privasi dan masa",
 "Use with school and family permission. Participation is optional. The class sees animal names and points. Only group totals are shown for graph checks and feedback. No names or written answers are requested.": "Dapatkan kebenaran sekolah dan keluarga. Penyertaan sukarela. Kelas melihat nama haiwan dan mata. Hanya jumlah kumpulan dipaparkan untuk soalan graf dan maklum balas. Nama dan jawapan bertulis tidak diminta.",
 "The teacher key stays in this browser. Students can choose a temporary replay pass. Room access ends after the next calendar day in Malaysia. Expired rooms are cleared when another Grand Prix opens. Delete the room to remove its records sooner.": "Kunci guru kekal di pelayar ini. Murid boleh memilih pas sementara. Akses tamat selepas hari esok mengikut waktu Malaysia. Bilik luput dipadam apabila Grand Prix lain dibuka. Padam bilik untuk memadam rekod lebih awal.",
 "Use this browser to return. Share only the room QR or join link.": "Kembali dengan pelayar ini. Kongsi kod QR bilik atau pautan sertai sahaja.",
 "Allow about 10 minutes. Use a teacher device with browser storage enabled.": "Peruntukkan 10 minit. Aktifkan storan pelayar di peranti guru.",
 "Try solo": "Cuba solo",
 "Open my board": "Papan kelas",
 "Open class": "Buka sesi",
 "Enable browser storage to reopen the report tomorrow.": "Aktifkan storan pelayar untuk membuka laporan esok.",
 "Could not save this room on the teacher device.": "Bilik tidak dapat disimpan pada peranti guru.",
 "The previous room has ended.": "Bilik sebelumnya telah tamat.",
 "Was racing fun?": "Seronok berlumba?",
 "Would you play tomorrow?": "Mahu main esok?",
 "😊 Yes": "😊 Ya",
 "😐 A little": "😐 Sedikit",
 "🙁 No": "🙁 Tidak",
 "Yes": "Ya",
 "Maybe": "Mungkin",
 "No": "Tidak",
 "You finished!": "Dah tamat!",
 "POINTS": "MATA",
 "Optional ·": "Pilihan ·",
 "of 2": "daripada 2",
 "Only group totals appear on the board. Choose Skip if you like.": "Hanya jumlah kumpulan dipaparkan. Pilih Langkau jika mahu.",
 "Saving feedback": "Menyimpan maklum balas",
 "Sending your choices…": "Menghantar pilihan…",
 "Feedback not saved": "Maklum balas gagal disimpan",
 "Great racing!": "Syabas!",
 "BEFORE": "SEBELUM",
 "Thanks for answering.": "Terima kasih kerana menjawab.",
 "You tried three new graphs!": "Anda telah mencuba tiga graf baharu!",
 "Play again tomorrow?": "Main lagi esok?",
 "With permission, save a pass on this browser. If you scan the same class code and start another race on": "Dengan izin, simpan pas di pelayar ini. Jika anda imbas kod yang sama dan berlumba lagi pada",
 ", your class gets one replay in its total.": ", kelas anda mendapat satu kiraan main semula.",
 "Optional · No name needed · Pass expires after replay day": "Pilihan · Tanpa nama · Pas tamat selepas hari main semula",
 "No thanks": "Tidak, terima kasih",
 "Save pass": "Simpan pas",
 "This browser cannot save a pass. You can still play for free.": "Pelayar ini tidak boleh menyimpan pas. Anda masih boleh main percuma.",
 "Pass saved": "Pas disimpan",
 "Open your class link on this browser on": "Buka pautan kelas di pelayar ini pada",
 "to choose a new race.": "untuk memilih perlumbaan baharu.",
 "Class replay": "Main semula",
 "Want to race again? Starting adds one replay to your group total. Play privately to start without adding to the count.": "Mahu berlumba lagi? Setiap pas menambah satu kiraan sahaja. Pilih Main sendiri untuk bermain tanpa dikira.",
 "Your replay day is": "Hari main semula ialah",
 "(Malaysia time). Come back then to count a new race.": "(waktu Malaysia). Kembali pada hari itu untuk dikira.",
 "Play privately": "Main sendiri",
 "Forget pass": "Lupakan pas",
 "Race again": "Lumba lagi",
 "Graph answers ·": "Jawapan graf ·",
 "Fun ·": "Seronok ·",
 "yes /": "ya /",
 "a little /": "sedikit /",
 "Play tomorrow ·": "Main esok ·",
 "maybe /": "mungkin /",
 "Next-day starts ·": "Main keesokan hari ·",
 "Not open yet": "Belum dibuka",
 "Join window closed. Delete this room to open another.": "Masa masuk tamat. Padam bilik ini untuk buka bilik baharu.",
 "Replay day ·": "Hari main semula ·",
 "MYT · Reopen the teacher link on this browser before midnight that day.": "MYT · Buka pautan guru di pelayar ini sebelum tengah malam pada tarikh tersebut.",
 "Show replay QR": "Kod QR main semula",
 "Gecko Racing / Class pilot": "Gecko Racing / Sesi percubaan kelas",
 "Downloaded": "Dimuat turun",
 "Replay day": "Hari main semula",
 "Malaysia time": "Waktu Malaysia",
 "completed both checks": "selesai kedua-dua ujian",
 "Counts use different graphs before and after. Feedback is optional. Skips are omitted.": "Graf sebelum dan selepas berbeza. Maklum balas pilihan. Soalan yang dilangkau tidak dikira.",
 "Next-day starts count one voluntary replay per saved pass. Players without a pass or using another device are not counted.": "Satu perlumbaan sukarela pada hari berikutnya dikira untuk setiap pas tersimpan. Pemain tanpa pas atau yang menukar peranti tidak dikira.",
 "These classroom observations cannot establish a learning effect.": "Pemerhatian ini tidak membuktikan kesan pembelajaran.",
 "Mystery": "Misteri",
 "Peak": "Puncak",
 "Direction": "Arah",
 "Volume": "Volum",
 "MYSTERY": "MISTERI",
 "Class Grand Prix": "Grand Prix kelas",
 "Up to 40 racers. Three warm-up graphs, three races and three new graphs. You start the five-minute clock.": "Sehingga 40 pemain. Tiga graf awal, tiga perlumbaan dan tiga graf baharu. Guru memulakan pemasa lima minit.",
 "Choose a real price series. The line becomes a race you can play on this screen.": "Pilih siri harga sebenar. Garis ini menjadi trek pada skrin ini.",
 "Price line": "Garis harga",
 "Mystery ride": "Lumba misteri",
 "First 48 hours": "48 jam pertama",
 "The lobby stays open for five minutes. Racers join before the flag. Check results use only paired warm-ups and finishes.": "Lobi dibuka selama lima minit. Sertai sebelum perlumbaan bermula. Hanya pemain yang selesai kedua-dua ujian dikira.",
 "Open lobby": "Buka lobi",
 "Race this line": "Lumba di garis ini",
 "Opening…": "Membuka…",
 "Race first. Discover the source at the finish.": "Lumba dahulu. Lihat sumber di garisan akhir.",
 "Each blue pad comes from an Orca pool": "Setiap turbo biru datang daripada kolam Orca",
 "PAXG tracks tokenized gold.": "PAXG mengikuti nilai emas digital.",
 "Boosts use Orca": "Turbo berdasarkan volum Orca",
 "on Solana for the same hours. Heights are scaled per course.": "di Solana pada waktu yang sama. Setiap trek ada skala sendiri.",
 "Where is the highest dot?": "Di manakah titik tertinggi?",
 "Did the line finish higher or lower?": "Garis berakhir lebih tinggi atau lebih rendah?",
 "Where is the tallest bar?": "Di manakah bar tertinggi?",
 "Final check": "Ujian akhir",
 "Warm-up": "Pemanasan",
 "New charts": "Graf baharu",
 "Before the race": "Sebelum berlumba",
 "Orca trading volume": "Volum dagangan Orca",
 "Check complete": "Ujian selesai",
 "Saving your three answers…": "Menyimpan tiga jawapan…",
 "Grand Prix finish": "Tamat Grand Prix",
 "· Three races complete": "· Tiga perlumbaan selesai",
 "· Got it": "· Betul",
 "· Try again together": "· Cuba lagi bersama",
 "Different charts, same skills. Ask your teacher about the class result.": "Graf berbeza, kemahiran sama. Tanya guru tentang keputusan kelas.",
 "On the grid": "Di garisan mula",
 "Waiting for the teacher to start…": "Menunggu guru memulakan perlumbaan…",
 "Pick a dot for turbo. Tap to jump. Each correct finish answer earns 6 points.": "Pilih titik untuk turbo. Ketik untuk lompat. Jawapan akhir yang betul memberi 6 mata.",
 "Check not saved": "Ujian gagal disimpan",
 "Start in": "Mula dalam",
 "Next race": "Seterusnya",
 "· 3 races": "· 3 perlumbaan",
 "Scan to join. Complete the warm-up and wait for the flag.": "Imbas untuk masuk. Jawab soalan awal dan tunggu bendera.",
 "5 minutes to join · Up to 40 racers": "5 minit untuk masuk · Sehingga 40 pemain",
 "Copied!": "Disalin!",
 "Save report": "Simpan laporan",
 "Keep for tomorrow": "Simpan untuk esok",
 "Gecko Racing / Class Grand Prix": "Gecko Racing / Grand Prix kelas",
 "ready ·": "sedia ·",
 "Race questions · correct / answered": "Soalan lumba · betul / dijawab",
 "Only racers who completed both checks · correct before → after": "Pemain yang selesai kedua-dua ujian sahaja · betul sebelum → selepas",
 "No pairs yet.": "Belum ada pasangan.",
 "Discuss which part of the graph supports your answer.": "Bincang bahagian graf yang menyokong jawapan anda.",
 "These are different charts. This short activity cannot establish a learning effect.": "Graf berbeza digunakan. Aktiviti pendek ini tidak membuktikan kesan pembelajaran.",
 "Teacher notes (optional, anonymous)": "Nota guru (pilihan, tanpa nama)",
 "What could the group explain?": "Apa yang boleh diterangkan oleh kumpulan?",
 "Where did they need help?": "Di mana mereka perlukan bantuan?",
 "Would you use this again?": "Mahu guna lagi?",
 "Copy replay link": "Salin pautan ulang",
 "ready /": "sedia /",
 "Flag in": "Mula dalam",
 "Time up": "Masa tamat",
 "Ready": "Sedia",
 "24 stars + 2 turbo + 6 graph per race": "24 bintang + 2 turbo + 6 graf setiap perlumbaan",
 "Before → after ·": "Sebelum → selepas ·",
 "· Waiting for final checks": "· Menunggu ujian akhir",
 "Race replay": "Ulang tayang",
 "How to read this lap · CoinGecko + Solana": "Cara baca pusingan · CoinGecko + Solana",
 "Tap any hill or bar to see that hour. The line follows": "Ketik bukit atau bar untuk lihat jam itu. Garis menunjukkan harga",
 "prices. Blue bars show dollars traded on": ". Bar biru menunjukkan nilai dagangan di",
 "on Solana in the preceding hour. The tallest bar in each group of 12 is gold and places a boost. Pink marks a jump. Red marks a bump.": "di Solana untuk jam sebelumnya. Bar tertinggi bagi setiap 12 jam berwarna emas dan memberi turbo. Merah jambu menandakan lompatan, merah menandakan pelanggaran.",
 "Pause": "Jeda",
 "Play": "Main",
 "HOUR": "JAM",
 "Boost · busiest of all 48 hours": "Turbo · paling sibuk dalam 48 jam",
 "Boost · busiest in hours": "Turbo · paling sibuk pada jam",
 "No boost here": "Tiada turbo di sini",
 "Highest hill ·": "Bukit tertinggi ·",
 "Three races on one screen": "Tiga lumba satu skrin",
 "Try three quick graphs. Race the hills, then read three different graphs and see which clues you spotted.": "Cuba tiga graf ringkas. Lumba di bukit, kemudian baca tiga graf baharu untuk menguji diri.",
 "24 stars": "24 bintang",
 "Each race is worth 32 points. Your graph checks are separate. No timer, room or shared results.": "Setiap perlumbaan bernilai 32 mata. Ujian graf dikira berasingan. Tiada pemasa, bilik atau perkongsian keputusan.",
 "Start warm-up": "Mula pemanasan",
 "Review": "Semak",
 "Your race report": "Laporan lumba",
 "Skill": "Kemahiran",
 "Before": "Sebelum",
 "After": "Selepas",
 "Graphs": "Graf",
 "Let’s look at": "Mari lihat",
 "the highest dot": "titik tertinggi",
 "the first and last dots": "titik awal dan akhir",
 "the tallest bar": "bar tertinggi",
 "Three for three! Can you explain how you knew?": "Tiga betul! Boleh terangkan sebabnya?",
 "Solo practice · Only visible on this screen": "Latihan solo · Hanya pada skrin ini",
 "See the clues": "Lihat petunjuk",
 "The last dot is": "Titik akhir",
 "higher than": "lebih tinggi daripada",
 "lower than": "lebih rendah daripada",
 "level with": "sama tinggi dengan",
 "the first.": "titik awal.",
 "Bar": "Bar",
 "Dot": "Titik",
 "of 12 is": "daripada 12 ialah",
 "You got it": "Betul",
 "You picked": "Pilihan anda",
 "Read the clues": "Baca petunjuk",
 "Orca SOL/USDC trading volume": "Volum dagangan Orca SOL/USDC",
 "SOL price": "Harga SOL",
 "· 12 hours per graph": "· 12 jam setiap graf",
 "Report": "Laporan",
 "Next skill": "Seterusnya",
 "Jump in air": "Lompat di udara",
 "Invalid lap": "Pusingan tidak sah",
 "Beat my ghost": "Kejar bayang saya",
 "Set a lap for a friend to chase": "Catat pusingan untuk dicabar rakan",
 "Hourly race": "Lumba sejam",
 "One course for the hour": "Satu trek setiap jam",
 "Daily mystery": "Misteri harian",
 "Read the hills. Reveal the source.": "Baca bukit. Cari sumbernya.",
 "Collect stars and save your card": "Kutip bintang dan simpan kad",
 "Which line are you racing?": "Anda berlumba di garis mana?",
 "Find the tallest hill and compare the start with the finish. Solve both clues to uncover one of five price charts.": "Cari bukit tertinggi dan bandingkan awal dengan akhir. Jawab kedua-dua petunjuk untuk mendedahkan satu daripada lima graf harga.",
 "New puzzle at midnight UTC · Saved week": "Teka-teki baharu tengah malam UTC · Data minggu tersimpan",
 "Race the mystery": "Lumba misteri",
 "Missing hour": "Jam hilang",
 "Bad readings": "Bacaan tidak sah",
 "Incomplete hour": "Jam tidak lengkap",
 "Flat course": "Trek rata",
 "Expired slot": "Masa tamat",
 "Offline": "Luar talian",
 "Feed unavailable": "Data tiada",
 "Feeds unavailable": "Data tiada",
 "Checking the shared track…": "Menyemak trek bersama…",
 "Offline · saved course": "Luar talian · trek tersimpan",
 "Saved course · fresh feed unavailable": "Trek tersimpan · data terkini tiada",
 "Direct from feeds · 48 hours": "Terus daripada sumber · 48 jam",
 "Hourly update · verified 48 hours": "Kemas kini setiap jam · 48 jam disahkan",
 "SOL price · Orca SOL/USDC volume": "Harga SOL · volum Orca SOL/USDC",
 "Best here ·": "Rekod trek ·",
 "Last hour": "Jam lalu",
 "This hour": "Jam ini",
 "Chase best": "Kejar rekod",
 "Previous course": "Trek lalu",
 "Next course in": "Trek baharu dalam",
 "Set a lap. Send a challenge.": "Catat masa. Cabar rakan.",
 "Collect more stars than your friend. If you tie, the quicker kart wins.": "Kutip lebih banyak bintang daripada rakan. Jika seri, kart terpantas menang.",
 "Pick a world": "Pilih dunia",
 "At the finish, choose Challenge. Share the link with someone you know. No names or accounts.": "Selepas tamat, pilih Cabar. Kongsi pautan dengan kenalan sahaja. Nama dan akaun tidak diperlukan.",
 "Set a lap": "Catat pusingan",
 "Anyone with the link can race this lap. It contains the course and moves only.": "Sesiapa yang ada pautan boleh mencuba. Hanya trek dan gerakan disertakan.",
 "Available until": "Tersedia sehingga",
 "Copy link": "Salin pautan",
 "Copied! Send it to a friend.": "Disalin! Hantar kepada rakan.",
 "Select Copy to share the link.": "Pilih Salin untuk berkongsi pautan.",
 "Unrecognized link": "Pautan tidak dikenali",
 "Bad run": "Pusingan tidak sah",
 "Ghost challenge": "Cabaran bayang",
 "Getting your opponent ready…": "Menyiapkan lawan…",
 "Changed course": "Trek berubah",
 "Chase the see-through kart. More stars win. A tie goes to the faster lap.": "Kejar kart lut sinar. Bintang terbanyak menang. Jika seri, masa terpantas menang.",
 "Race ghost": "Kejar bayang",
 "Ghost unavailable": "Bayang tiada",
 "This link is incomplete or the hourly course has expired. You can set a new lap.": "Pautan tidak lengkap atau trek sejam sudah tamat. Anda boleh catat pusingan baharu.",
 "One more clue": "Satu lagi petunjuk",
 "Correct!": "Betul!",
 "First clue ·": "Petunjuk pertama ·",
 "The peak falls in this third.": "Puncak terletak di bahagian ini.",
 "Compare the first dot with the last.": "Bandingkan titik awal dengan titik akhir.",
 "Mystery line · 48 hours · 3 bonus points": "Garis misteri · 48 jam · 3 mata bonus",
 "First lap": "Pusingan pertama",
 "New best!": "Rekod baharu!",
 "Best ·": "Terbaik ·",
 "Mystery revealed": "Misteri terbongkar",
 "You win!": "Anda menang!",
 "Ghost wins!": "Bayang menang!",
 "Ghost ·": "Bayang ·",
 "Lap recorded": "Pusingan direkod",
 "More stars win. Faster time breaks a tie.": "Bintang terbanyak menang. Jika seri, masa terpantas menang.",
 "You ·": "Anda ·",
 "Answer ·": "Jawapan ·",
 "Second clue ·": "Petunjuk kedua ·",
 "Today ·": "Hari ini ·",
 "Highest point": "Titik tertinggi",
 "Size of changes": "Saiz perubahan",
 "Dollars traded": "Nilai dagangan",
 "Which grew more": "Mana lebih naik",
 "Price vs volume": "Harga dan volum",
 "Where would you put a flag on the tallest hill?": "Di mana kamu letak bendera di bukit tertinggi?",
 "Could a line dip in the middle and still finish higher?": "Bolehkah garis turun di tengah tetapi tamat lebih tinggi?",
 "How could a bumpy ride end exactly where it started?": "Bagaimana jalan beralun boleh tamat pada ketinggian asal?",
 "Why are there four boosts but only one busiest hour?": "Mengapa ada empat turbo tetapi hanya satu jam paling sibuk?",
 "Why do both lines start at zero when their prices differ?": "Mengapa kedua-dua garis bermula pada sifar walaupun harga berbeza?",
 "Find the highest dot, then look straight down.": "Cari titik paling tinggi, kemudian lihat terus ke bawah.",
 "Compare only the first and last dots.": "Bandingkan titik pertama dengan titik terakhir sahaja.",
 "Add the sizes of the moves in each third. A drop counts too.": "Jumlahkan semua perubahan dalam setiap bahagian. Penurunan juga dikira.",
 "Find the tallest bar. It shows dollars traded in one pool.": "Cari bar tertinggi. Bar ini menunjukkan nilai dagangan di satu kolam.",
 "Each line starts at 0%. Compare their final percentages.": "Setiap garis bermula pada 0%. Bandingkan peratus akhirnya.",
 "Subtract the lowest value from the highest on each graph.": "Tolak nilai terendah daripada nilai tertinggi pada setiap graf.",
 "The line shows price. Bar height shows how much was traded.": "Garis menunjukkan harga. Ketinggian bar menunjukkan nilai dagangan.",
 "Try": "Cuba",
 "Skill passport": "Pasport kemahiran",
 "Practise": "Latih",
 "Correct first answers on distinct World Tour and Academy graphs. Replays don’t add points.": "Jawapan pertama yang betul pada graf berbeza dalam Jelajah Dunia dan Akademi. Ulangan tidak menambah mata.",
 "This session only.": "Sesi ini sahaja.",
 "Saved in this browser. Shared device? Clear between players.": "Disimpan dalam pelayar ini. Berkongsi peranti? Kosongkan antara pemain.",
 "Clear": "Padam",
 "Clear passport?": "Kosongkan pasport?",
 "Remove all Academy and World Tour graph answers from this browser? Stickers, gear, race records and room scores stay.": "Padam semua jawapan graf Akademi dan Jelajah Dunia daripada pelayar ini? Pelekat, aksesori, rekod lumba dan markah bilik kekal.",
 "Keep it": "Simpan",
 "Clear answers": "Padam jawapan",
 "Storage unavailable": "Storan tiada",
 "Mon": "Isn",
 "Tue": "Sel",
 "Wed": "Rab",
 "Thu": "Kha",
 "Fri": "Jum",
 "Five days, five races": "Lima hari, lima lumba",
 "Choose a race. Ask the question after the finish.": "Pilih perlumbaan. Tanya soalan selepas tamat.",
 "Each day uses the same saved chart for everyone. Start on any day.": "Setiap hari semua pemain menggunakan graf tersimpan yang sama. Mula pada bila-bila hari.",
 "Teacher kit": "Kit guru",
 "Graph A": "Graf A",
 "Graph B": "Graf B",
 "Top": "Maks",
 "over 48 hours, low": "dalam 48 jam, minimum",
 ", high": ", maksimum",
 "Hour 24": "Jam 24",
 "Orca volume": "Volum Orca",
 "Can you trust this graph?": "Bolehkah graf ini dipercayai?",
 "Data Detective": "Detektif data",
 "Which graph has the bigger gap between its low and high prices?": "Graf mana mempunyai beza harga tertinggi dan terendah yang lebih besar?",
 "SOL peaked at hour": "Harga SOL tertinggi pada jam",
 "Same 48 prices. Only the scale changed.": "48 harga sama. Hanya skala berubah.",
 "Compare the dollar gaps.": "Bandingkan beza dalam dolar.",
 "A spans": "Beza A ialah",
 ", B spans": ", beza B ialah",
 "It was also the price peak.": "Ketika itu harga juga tertinggi.",
 "That’s": "Jumlah itu",
 "times the amount at the price peak (": "kali nilai semasa harga tertinggi (",
 "Saved data · CoinGecko API": "Data tersimpan · CoinGecko API",
 "Hourly SOL price in USD, rounded to cents.": "Harga SOL setiap jam dalam USD, dibundarkan kepada sen.",
 "Each bar counts the preceding hour of trades in the": "Setiap bar menunjukkan dagangan sejam sebelumnya di",
 "Orca SOL/USDC pool": "kolam Orca SOL/USDC",
 "on Solana. M means million.": "di Solana. M bermaksud juta.",
 "Practice only.": "Latihan sahaja.",
 "FINAL CHECK": "UJIAN AKHIR",
 "GECKO ACADEMY": "AKADEMI GECKO",
 "PUZZLE": "TEKA-TEKI",
 "Next puzzle": "Seterusnya",
 "Race": "Lumba",
 "graph A": "graf A",
 "this graph": "graf ini",
 "Slide left to match the scales": "Gelongsor ke kiri untuk samakan skala",
 "Scales matched · compare the lines": "Skala sama · bandingkan garis",
 "price ·": "harga ·",
 "Extra space": "Ruang tambahan",
 "Same scale": "Skala sama",
 "Match scales": "Samakan skala",
 "My report": "Laporan saya",
 "See passport": "Lihat pasport",
 "First answer recorded.": "Jawapan pertama direkod.",
 "Tried both graphs": "Cuba kedua-dua graf",
 "Correct before": "Betul sebelum",
 "Correct after": "Betul selepas",
 "Started unaided": "Bermula sendiri",
 "Chose another lap": "Pilih untuk ulang",
 "Allow seven minutes. Use your usual school permissions. Record only group totals for players who tried both graphs.": "Peruntukkan tujuh minit. Dapatkan kebenaran sekolah. Catat jumlah kumpulan bagi pemain yang mencuba kedua-dua graf sahaja.",
 "· Draw 2, 4, 1, 5, 3, 2. Divide the line into three pairs. Ask which pair contains the peak and why. Keep the answer private.": "· Lukis 2, 4, 1, 5, 3, 2. Bahagikan kepada tiga pasangan. Tanya pasangan mana ada puncak dan sebabnya. Rahsiakan jawapan.",
 "After Coconut Coast": "Selepas Coconut Coast",
 "· Repeat with 4, 2, 5, 1, 6, 3. Look for a change from the middle pair to the last. Offer another lap as a choice.": "· Ulang dengan 4, 2, 5, 1, 6, 3. Perhatikan perubahan dari pasangan tengah ke akhir. Tawarkan satu lagi pusingan.",
 "Counts stay on this screen until you leave. Save before going back.": "Jumlah kekal di skrin ini sehingga anda keluar. Simpan sebelum kembali.",
 "Worksheet": "Lembaran kerja",
 "Save totals": "Simpan jumlah",
 "Use whole counts up to the number who tried both graphs.": "Guna nombor bulat sehingga bilangan yang mencuba kedua-dua graf.",
 "Gecko Academy / Coconut Coast": "Akademi Gecko / Coconut Coast",
 "Classroom observation · teacher-entered counts": "Pemerhatian kelas · jumlah dicatat guru",
 "Skipped": "Dilangkau",
 "Peak identification with a reason ·": "Puncak dan alasan ·",
 "% before →": "% sebelum →",
 "% after.": "% selepas.",
 "Different graphs, same group. This short activity cannot establish learning or long-term retention.": "Graf berbeza, kumpulan sama. Aktiviti pendek ini tidak membuktikan pembelajaran atau ingatan jangka panjang.",
 "A voluntary extra lap measures immediate interest only.": "Pusingan tambahan sukarela hanya mengukur minat ketika itu.",
 "Download requested. Nothing was sent.": "Muat turun diminta. Tiada data dihantar.",
 "· Circle the pair with the highest point. Explain how you know.": "· Bulatkan pasangan dengan titik tertinggi. Beri sebab.",
 "I chose this pair because _________________________________________": "Saya memilih pasangan ini kerana _________________________________________",
 "Gecko Academy · Race week": "Akademi Gecko · Minggu lumba",
 "GECKO ACADEMY / TEACHER COPY": "AKADEMI GECKO / SALINAN GURU",
 "Open": "Buka",
 "or choose Academy → 5-day plan offline. Use one device per group. Each day, choose a race, jump with Space or tap, then explain the graph together.": "atau pilih Akademi → Pelan 5 hari di luar talian. Guna satu peranti setiap kumpulan. Setiap hari pilih perlumbaan, tekan bar ruang atau ketik untuk lompat, kemudian bincangkan graf.",
 "Day": "Hari",
 "Two investigations": "Dua penyiasatan",
 "on Thursday. Compare the price peak with the biggest trading bar. On Friday, try": "pada hari Khamis. Bandingkan puncak harga dengan bar dagangan tertinggi. Pada hari Jumaat, cuba",
 "Optional seven-minute pilot": "Percubaan pilihan tujuh minit",
 "Use school permissions. Show graph A before Monday’s lap and B afterwards. Give credit for the correct pair with a reason. A is middle, B is end. Count only players who tried both. Offer a voluntary repeat. Enter totals in Teacher kit before leaving or record here.": "Dapatkan kebenaran sekolah. Tunjuk graf A sebelum perlumbaan Isnin dan B selepasnya. Beri markah untuk pasangan betul dengan sebab. A di tengah, B di akhir. Kira pemain yang mencuba kedua-duanya sahaja. Tawarkan ulangan sukarela. Masukkan jumlah dalam Kit guru sebelum keluar atau catat di sini.",
 "Keep only anonymous counts. This exercise measures immediate responses. Use a fresh graph next week to check again.": "Simpan jumlah tanpa nama sahaja. Latihan ini mengukur reaksi segera. Semak semula dengan graf baharu minggu depan.",
 "GECKO ACADEMY / PLAYER COPY": "AKADEMI GECKO / SALINAN PEMAIN",
 "Where is the peak?": "Di manakah puncak?",
 "Cut along the dotted lines. Give out one graph at a time.": "Gunting ikut garis putus-putus. Beri satu graf pada satu masa.",
 "A · Before the race": "A · Sebelum berlumba",
 "B · After the race": "B · Selepas berlumba",
 "Finish line": "Garisan penamat",
 "If you drove the second graph as a road, where would you see the tallest hill? Draw a flag there.": "Jika graf kedua ialah jalan, di mana bukit tertinggi? Lukis bendera di situ.",
 "Settings": "Tetapan",
 "Language": "Bahasa",
 "Music": "Muzik",
 "Sound effects": "Kesan bunyi",
 "Now playing": "Sedang dimainkan",
 "Soundtrack": "Lagu tema",
 "Music off": "Muzik dimatikan",
 "Home screen": "Menu utama",
 "Preview": "Dengar",
 "Stop": "Henti",
 "Previous song": "Lagu sebelumnya",
 "Next song": "Lagu seterusnya",
 "Muted": "Senyap",
 "Sound on": "Bunyi aktif",
 "Turn on audio": "Hidupkan bunyi",
 "Sound": "Bunyi",
 "Listen": "Dengar",
 "How to play": "Cara bermain",
 "Gecko Racing. Press Space to start or jump, P to pause.": "Gecko Racing. Tekan bar ruang untuk mula atau lompat, P untuk jeda.",
 "Pause race": "Jeda",
 "8 characters": "8 aksara",
 "Pick the higher dot for turbo": "Pilih titik lebih tinggi untuk turbo",
 "Pick the steeper climb for turbo": "Pilih cerun lebih curam untuk turbo",
 "Pick the smoother section for turbo": "Pilih jalan lebih rata untuk turbo",
 "Pick the taller bar for turbo": "Pilih bar lebih tinggi untuk turbo",
 "Press 1 for A or 2 for B. Space skips.": "Tekan 1 untuk A, 2 untuk B. Bar ruang untuk langkau.",
 "TEACHER": "GURU",
 "AGES 9–12": "UMUR 9–12",
 "UP TO 40": "SEHINGGA 40",
 "3 RACES": "3 PERLUMBAAN",
 "AFTER": "SELEPAS",
 "(Malaysia time)": "(waktu Malaysia)",
 "no": "tidak",
 "pts": "mata",
 "or": "atau",
 "bumps": "pelanggaran",
 "bump": "pelanggaran",
 "stars": "bintang",
 "finishes": "tamat",
 "gems": "permata",
 "crabs": "ketam",
 "jellies": "obor-obor",
 "penguins": "penguin",
 "wins!": "menang!",
 "joined": "masuk",
 "paired": "lengkap",
 "finished": "tamat",
 "tied": "seri",
 "wins": "menang",
 "is correct": "betul",
 "First": "Pertama",
 "That made the tallest hill.": "Itulah bukit tertinggi.",
 "The last was": "Nilai titik akhir",
 "Compare the ends to see the trend.": "Bandingkan kedua-dua hujung untuk melihat arah perubahan.",
 "When did the most money change hands in the Orca pool?": "Bila nilai dagangan di kolam Orca paling tinggi?",
 "traded": "didagangkan",
 "trades": "dagangan",
 "SOL · green": "SOL · hijau",
 "hours": "jam",
 "hour": "jam",
 "price": "harga",
 "boost": "turbo",
 "best": "terbaik",
 "at hour": "pada jam",
 "My best": "Rekod saya",
 "Press P to pause.": "Tekan P untuk jeda.",
 "Try again.": "Cuba lagi.",
 "Twelve real hourly readings": "Dua belas bacaan sebenar setiap jam",
 "Replay time": "Masa ulang tayang",
 "Join the Grand Prix": "Sertai Grand Prix",
 "Check the room code.": "Semak kod bilik.",
 "Room full, already racing or code incorrect.": "Bilik penuh, perlumbaan sudah bermula atau kod salah.",
 "This Grand Prix has ended.": "Grand Prix ini telah tamat.",
 "Three racing landscapes": "Tiga latar perlumbaan",
 "Peak, direction, volume": "Puncak, arah, volum",
 "Replay on the same browser": "Ulang di pelayar yang sama",
 "Three island courses": "Tiga trek pulau",
 "HIGHER DOT?": "TITIK TINGGI?",
 "WHICH DOT IS HIGHER?": "TITIK MANA LEBIH TINGGI?",
 "STEEPER CLIMB?": "LEBIH CURAM?",
 "SMOOTHER ROAD?": "LEBIH RATA?",
 "TALLER BAR?": "BAR TINGGI?",
 "WINS! TURBO!": "MENANG! TURBO!",
 "WINS!": "MENANG!",
 "RACE THE LINE!": "MULA LUMBA!",
 "READY": "SEDIA",
 "GO!": "MULA!",
 "TAP TO JUMP!": "KETIK UNTUK LOMPAT!",
 "VOLUME RUSH!": "TURBO MAKSIMUM!",
 "ORCA BOOST!": "TURBO ORCA!",
 "48 HOURS OF REAL DATA": "48 JAM DATA SEBENAR",
 "ORCA / VOLUME": "ORCA / VOLUM",
 "VOLUME POWERS THE BLUE BOOSTS": "VOLUM MEMBERI TURBO BIRU",
 "THE LINE BECOMES YOUR ROAD": "GARIS MENJADI JALAN",
 "HOURLY RACE": "LUMBA SEJAM",
 "SET THE PACE": "CATAT MASA",
 "CHASE THE GHOST": "KEJAR BAYANG",
 "GHOST": "BAYANG",
 "STARS": "BINTANG",
 "PEAK": "PUNCAK",
 "RACE": "LUMBA",
 "SCHOOL": "KELAS",
 "HOURS": "JAM",
 "Choose language": "Pilih bahasa",
 "Search languages": "Cari bahasa",
 "All languages": "Semua bahasa",
 "Use device language": "Ikut bahasa peranti",
 "Language and sound": "Bahasa dan bunyi",
 "No languages found": "Bahasa tidak ditemui",
 "first answers": "jawapan awal",
 "race points": "mata lumba",
 "highest": "tertinggi",
 "tallest": "paling tinggi",
 "Both": "Kedua-dua",
 "Unaided starts": "Bermula sendiri",
 "Extra laps chosen": "Pusingan tambahan",
 "Match both scales and ask what changed.": "Samakan skala dan tanya apa yang berubah.",
 "Graph": "Graf",
 "Current price": "Harga semasa",
 "Latest price": "Harga terkini",
 "Latest reading": "Bacaan terkini",
 "Market data": "Data pasaran",
 "Track data": "Data trek",
 "Auto update": "Kemas kini automatik",
 "Checking data": "Menyemak data",
 "Checking": "Menyemak",
 "Updated": "Dikemas kini",
 "Last checked": "Semakan terakhir",
 "Price time": "Masa harga",
 "Track through": "Trek sehingga",
 "Saved data": "Data tersimpan",
 "Saved": "Tersimpan",
 "Last known": "Terakhir diketahui",
 "Unavailable": "Tiada data",
 "Cached": "Tersimpan",
 "Live": "Semasa",
 "Hourly": "Setiap jam",
 "Local time": "Waktu tempatan",
 "Time zone": "Zon waktu",
 "Class time": "Waktu kelas",
 "Teacher time": "Waktu guru",
 "This class follows the teacher’s time zone.": "Kelas mengikut zon waktu guru.",
 "Room access ends after the next day in the teacher’s time zone.": "Akses tamat selepas hari esok mengikut zon waktu guru.",
 "The teacher key stays in this browser. Students can choose a temporary replay pass. Room access ends after the next day in the teacher’s time zone. Expired rooms are cleared when another Grand Prix opens. Delete the room to remove its records sooner.": "Kunci guru kekal di pelayar ini. Murid boleh memilih pas sementara. Akses tamat selepas hari esok mengikut zon waktu guru. Bilik luput dipadam apabila Grand Prix lain dibuka. Padam bilik untuk memadam rekod lebih awal.",
 "Reopen the teacher link on this browser before midnight that day.": "Buka pautan guru di pelayar ini sebelum tengah malam pada hari itu.",
 "Come back then to count a new race.": "Kembali pada hari itu untuk dikira.",
 "New prices are checked every minute. Tracks use completed hours.": "Harga baharu disemak setiap minit. Trek menggunakan jam yang sudah lengkap.",
 "This race keeps the same data until you finish.": "Data perlumbaan ini kekal sehingga tamat.",
 "No connection. Using saved readings.": "Tiada sambungan. Menggunakan data tersimpan.",
 "Lesson data": "Data pelajaran",
 "Shared course": "Trek bersama",
 "Keep racing": "Terus berlumba",
 "The same graphs are used for the whole class.": "Seluruh kelas menggunakan graf yang sama.",
 "Automatic updates": "Kemas kini automatik",
 "Each track uses 48 complete hours.": "Setiap trek menggunakan 48 jam penuh.",
 "Pick an island": "Pilih pulau",
 "Correct answer": "Jawapan betul",
 "Match the scales": "Samakan skala",
 "New readings available": "Bacaan baharu tersedia",
 "Try a race": "Cuba berlumba",
 "Stored on this device": "Disimpan di peranti ini",
 "Live prices": "Harga semasa",
 "See track data": "Lihat data trek",
 "Track time": "Masa trek",
 "Loading": "Memuatkan",
 "Source": "Sumber",
 "Enable music": "Hidupkan muzik",
 "Replay pass": "Pas main semula",
 "Language settings": "Tetapan bahasa",
 "Race day": "Hari lumba",
 "New track": "Trek baharu",
 "Date": "Tarikh",
 "Time": "Masa",
 "Data through": "Data sehingga",
 "Source time": "Masa sumber",
 "Player 1": "Pemain 1",
 "Graph question": "Soalan graf",
 "ago": "lalu",
 "Clock": "Jam",
 "Saved example": "Contoh tersimpan",
 "Practice": "Latihan",
 "Choose a language": "Pilih bahasa",
 "Close": "Tutup",
 "Room time": "Waktu bilik",
 "Today": "Hari ini",
 "Tomorrow": "Esok",
 "Local": "Tempatan",
 "Local clock": "Jam tempatan",
 "Same course for everyone": "Trek sama untuk semua",
 "Prices": "Harga",
 "Price": "Harga",
 "Back to settings": "Kembali ke tetapan",
 "Last update": "Kemas kini terakhir"

};
// Match complete phrases before shorter labels. Numbers, room codes, course
// names, time series and provider credits retain the values used in the game.
const chapterChoices=[
 ['United Arab Emirates','ar-AE en-AE'],['España','es-ES'],['Polska','pl-PL'],['Brasil','pt-BR'],['Україна','uk-UA'],['Nederland','nl-NL'],['Қазақстан','kk-KZ ru-KZ'],['Argentina','es-AR'],
 ['ประเทศไทย','th-TH'],['Việt Nam','vi-VN'],['日本','ja-JP'],['Singapore','en-SG zh-SG ms-SG ta-SG'],['Balkan','sq-AL bs-BA bg-BG hr-HR el-GR mk-MK ro-RO sr-RS sl-SI'],['대한민국','ko-KR'],['Deutschland','de-DE'],
 ['United States','en-US'],['Ireland','en-IE ga-IE'],['საქართველო','ka-GE'],['United Kingdom','en-GB'],['Malaysia','ms-MY en-MY zh-MY ta-MY'],['Türkiye','tr-TR'],['Canada','en-CA fr-CA'],
 ['India','hi-IN en-IN bn-IN mr-IN te-IN ta-IN pa-IN ur-IN'],['Australia','en-AU'],['Nigeria','en-NG ha-NG yo-NG ig-NG']
];
const localeList=chapterChoices.flatMap(([,ids])=>ids.split(' '));
const langOf=id=>id.split('-')[0];
function knownLocale(id){
 if(!id||typeof id!=='string')return null;
 return localeList.find(k=>k.toLowerCase()===id.toLowerCase())||localeList.find(k=>langOf(k)===langOf(id).toLowerCase())
}
function activateLocale(id){
 prefs.locale=knownLocale(id)||'en-GB';prefs.lang=langOf(prefs.locale);
 document.documentElement.lang=prefs.locale;
 document.documentElement.dir=['ar','ur'].includes(prefs.lang)?'rtl':'ltr'
}
const requestedLanguage=new URLSearchParams(location.search).get('lang');
activateLocale(knownLocale(requestedLanguage)||knownLocale(prefs.locale)||knownLocale(prefs.lang)||navigator.languages.map(knownLocale).find(Boolean)||'en-GB');
function langQuery(){return '?lang='+encodeURIComponent(prefs.locale)}
// A separate modal keeps the underlying race, language, room and audio controls intact.
const langGlobe='<svg class="worldIcon" aria-hidden="true" viewBox="0 0 20 20" shape-rendering="crispEdges"><path fill="#10192f" d="M6 0h8v1h2v2h2v2h1v2h1v6h-1v2h-1v2h-2v2h-2v1H6v-1H4v-2H2v-2H1v-2H0V7h1V5h1V3h2V1h2z"/><path fill="#55cef3" d="M6 2h8v1h2v2h1v2h1v6h-1v2h-2v2h-2v1H7v-1H5v-2H3v-2H2V7h1V5h1V3h2z"/><path fill="#327dc0" d="M3 12h2v2h3v1h5v-1h3v-3h2v2h-1v2h-2v2h-2v1H7v-1H5v-2H3z"/><path fill="#b7f553" d="M6 2h6v2h-2v2H7v2H5v2H2V7h1V5h1V3h2zM6 10h5v2h2v2h-2v3H9v-3H7v-2H6zM14 5h2v1h1v2h1v3h-4V9h-2V7h2z"/><path fill="white" d="M5 4h2v2H5zM4 6h1v1H4z"/></svg>';
function langIcon(d){
 return '<svg aria-hidden="true" viewBox="0 0 20 20"><path d="'+d+'"/></svg>'
}
const langTick=langIcon('M3 10l5 5 9-10'),langClose=langIcon('M4 4l12 12M16 4 4 16');
function languageNames(locale,type){
 try{const names=new Intl.DisplayNames([locale,'en'],{type});return code=>names.of(code)||code}
 catch{return code=>code}
}
function showLanguage(button){
 const code=prefs.locale,region=code.split('-')[1];
 const native=languages[prefs.lang],country=languageNames(code,'region')(region);
 button.setAttribute('aria-label',localLine('Language')+' · '+native+' · '+country);
 button.innerHTML=langGlobe+'<span><bdi lang="'+code+'"></bdi><small></small></span>'+langIcon('M4 7l6 6 6-6');
 button.querySelector('bdi').textContent=native;
 button.querySelector('small').textContent=country
}
function selector(){
 const button=document.createElement('button');
 button.type='button';button.className='langPicker';button.translate=false;
 button.setAttribute('aria-haspopup','dialog');
 showLanguage(button);button.onclick=()=>openLanguages(button);
 return button
}
// Local, dependency-free flag emblems. Each drawing uses a 30 × 20 grid.
function regionMark(region){
 const C={r:'#d93346',w:'#fff',k:'#172135',g:'#139363',b:'#2149a1',n:'#1a326c',s:'#61bbeb',y:'#ffcf33',o:'#ff9535'};
 const rect=(x,y,w,h,c)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" fill="'+C[c]+'"/>';
 const path=(d,c)=>'<path d="'+d+'" fill="'+C[c]+'"/>';
 const dot=(x,y,r,c)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+C[c]+'"/>';
 const star=(x,y,c,r=4)=>'<path fill="'+C[c]+'" transform="translate('+x+' '+y+') scale('+r/5+')" d="M0-5 1-1.6 5-1.6 2 .8 3.1 4.5 0 2.3-3.1 4.5-2 .8-5-1.6-1-1.6Z"/>';
 const stripes=(colors,v=false)=>[...colors].map((c,i)=>v?rect(i*30/colors.length,0,30/colors.length+.1,20,c):rect(0,i*20/colors.length,30,20/colors.length+.1,c)).join('');
 const cross=(x,y,r,t,c)=>rect(x-r,y-t,r*2,t*2,c)+rect(x-t,y-r,t*2,r*2,c);
 const moon=(x,y,r,c,b)=>dot(x,y,r,c)+dot(x+r*.32,y-r*.12,r*.83,b);
 const uk=rect(0,0,30,20,'n')+path('M0 0H4L30 17V20H26L0 3ZM30 0H26L0 17V20H4L30 3Z','w')+path('M0 0H1L30 19V20H29L0 1ZM30 0H29L0 19V20H1L30 1Z','r')+cross(15,10,16,3.4,'w')+cross(15,10,16,2,'r');
 const base={AE:'gwk',ES:'ryyr',PL:'wr',BR:'g',UA:'by',NL:'rwb',KZ:'s',AR:'sws',TH:'rwnnwr',VN:'r',JP:'w',SG:'rw',AL:'r',BA:'b',BG:'wgr',HR:'rwb',GR:'bwbwbwbwb',MK:'r',RS:'rbw',SI:'wbr',KR:'w',DE:'kry',US:'rwrwrwrwrwrwr',GE:'w',MY:'rwrwrwrwrwrwrw',TR:'r',IN:'owg',AU:'n'};
 const vertical={CA:'rwwr',IE:'gwo',RO:'byr',NG:'gwg'};
 let art=vertical[region]?stripes(vertical[region],true):stripes(base[region]||'w');
 switch(region){
  case 'AE':art+=rect(0,0,8,20,'r');break;
  case 'ES':art+=rect(7,7,4,6,'r')+rect(8,8,2,3,'w');break;
  case 'BR':art+=path('M2 10 15 2 28 10 15 18Z','y')+dot(15,10,5,'b')+path('M10 8 19 11 19 12 10 9Z','w');break;
  case 'KZ':art+=rect(2,1,1,18,'y')+dot(16,8,4,'y')+path('M9 12 16 14 23 12 16 17Z','y');break;
  case 'AR':art+=dot(15,10,2.6,'y');break;
  case 'VN':art+=star(15,10,'y',6);break;
  case 'JP':art+=dot(15,10,6,'r');break;
  case 'SG':art+=moon(6,5,4,'w','r')+star(8,5,'w',2);break;
  case 'AL':art+=path('M7 4 13 7 11 3 15 5 19 3 17 7 23 4 22 11 17 10 19 15 16 14 15 17 14 14 11 15 13 10 8 11Z','k');break;
  case 'BA':art+=path('M5 0H25V20Z','y');for(let i=0;i<5;i++)art+=star(4*i+4,4*i+2,'w',1.5);break;
  case 'HR':for(let j=0;j<4;j++)for(let i=0;i<5;i++)art+=rect(10+i*2,6+j*2,2,2,(i+j)%2?'w':'r');break;
  case 'GR':art+=rect(0,0,11,11,'b')+cross(5.5,5.5,5.5,1.1,'w');break;
  case 'MK':art+=path('M0 0H4L26 20H30L0 0M30 0H26L4 20H0L30 0','y')+cross(15,10,15,1,'y')+dot(15,10,5,'r')+dot(15,10,4,'y');break;
  case 'RS':case 'SI':art+=path('M6 5H12V11L9 14 6 11Z','r')+path('M7 10 9 7 11 10 9 12Z','w');break;
  case 'KR':art+=dot(15,10,5.2,'r')+path('M10 10Q12 7 15 10T20 10A5 5 0 0 1 10 10','b');for(const x of [6,24])for(const y of [5,15])art+='<g transform="rotate('+((x-15)*(y-10)<0?40:-40)+' '+x+' '+y+')">'+rect(x-2,y-2,4,.9,'k')+rect(x-2,y,4,.9,'k')+rect(x-2,y+2,4,.9,'k')+'</g>';break;
  case 'US':art+=rect(0,0,14,11,'n');for(let i=0;i<12;i++)art+=rect(1+3.5*(i%4),1+3*Math.floor(i/4),1.5,1.5,'w');break;
  case 'GE':art+=cross(15,10,15,2,'r');for(const x of [6,24])for(const y of [4,16])art+=cross(x,y,2.4,.7,'r');break;
  case 'GB':art=uk;break;
  case 'MY':art+=rect(0,0,15,11.5,'n')+moon(6,5.7,4.4,'y','n')+star(9.2,5.5,'y',3);break;
  case 'TR':art+=moon(12,10,6,'w','r')+star(19,10,'w',3);break;
  case 'CA':art+=path('M15 3 17 7 19 6 18 10 21 9 20 11 21 12 16 14 15 18 14 14 9 12 10 11 9 9 12 10 11 6 13 7Z','r');break;
  case 'IN':art+=dot(15,10,3,'b')+dot(15,10,2,'w')+dot(15,10,1,'b');break;
  case 'AU':art+='<g transform="scale(.5)">'+uk+'</g>'+star(7,15,'w',3)+star(22,4,'w',2)+star(19,10,'w',1.8)+star(27,8,'w',1.8)+star(23,16,'w',2)
 }
 return '<svg aria-hidden="true" class="regionMark" viewBox="0 0 30 20">'+art+'</svg>'
}
// The field also accepts localized country names, including in languages
// where the original translation table did not have a search prompt.
const localeCopy={
 en:['Choose language','Search language or country','No languages found'],
 ms:['Pilih bahasa','Cari bahasa atau negara','Bahasa tidak ditemui'],
 ar:['اختر اللغة','ابحث عن لغة أو بلد','لم يتم العثور على لغات'],
 es:['Elige un idioma','Buscar idioma o país','No se encontraron idiomas'],
 pl:['Wybierz język','Szukaj języka lub kraju','Nie znaleziono języków'],
 pt:['Escolha o idioma','Buscar idioma ou país','Nenhum idioma encontrado'],
 uk:['Виберіть мову','Пошук мови чи країни','Мов не знайдено'],
 nl:['Kies een taal','Zoek taal of land','Geen talen gevonden'],
 kk:['Тілді таңдаңыз','Тіл немесе ел іздеу','Тілдер табылмады'],
 ru:['Выберите язык','Поиск языка или страны','Языки не найдены'],
 th:['เลือกภาษา','ค้นหาภาษาหรือประเทศ','ไม่พบภาษา'],
 vi:['Chọn ngôn ngữ','Tìm ngôn ngữ hoặc quốc gia','Không tìm thấy ngôn ngữ'],
 ja:['言語を選択','言語または国を検索','言語が見つかりません'],
 zh:['选择语言','搜索语言或国家','未找到相关语言'],
 ta:['மொழியைத் தேர்வு செய்','மொழி அல்லது நாடு','மொழிகள் எதுவும் இல்லை'],
 sr:['Изабери језик','Претражи језике или земље','Нема резултата'],
 hr:['Odaberi jezik','Traži jezik ili državu','Nema rezultata'],
 bs:['Izaberi jezik','Pretraži jezike ili države','Nema rezultata'],
 sl:['Izberi jezik','Poišči jezik ali državo','Ni zadetkov'],
 mk:['Избери јазик','Пребарај јазик или земја','Нема резултати'],
 bg:['Изберете език','Търсене на език или държава','Няма резултати'],
 sq:['Zgjidh gjuhën','Kërko gjuhën ose shtetin','Nuk u gjet asnjë gjuhë'],
 el:['Επιλογή γλώσσας','Αναζήτηση γλώσσας ή χώρας','Δεν βρέθηκαν γλώσσες'],
 ro:['Alege limba','Caută limba sau țara','Nu s-au găsit limbi'],
 ko:['언어 선택','언어 또는 국가 검색','검색 결과가 없습니다'],
 de:['Sprache wählen','Sprache oder Land suchen','Keine Sprachen gefunden'],
 ga:['Roghnaigh teanga','Cuardaigh teanga nó tír','Níor aimsíodh teanga'],
 ka:['აირჩიეთ ენა','ენის ან ქვეყნის ძიება','ენა ვერ მოიძებნა'],
 tr:['Dil seç','Dil veya ülke ara','Dil bulunamadı'],
 fr:['Choisir la langue','Chercher une langue ou un pays','Aucune langue trouvée'],
 hi:['भाषा चुनें','भाषा या देश खोजें','कोई भाषा नहीं मिली'],
 bn:['ভাষা বেছে নিন','ভাষা বা দেশ খুঁজুন','কোনো ভাষা পাওয়া যায়নি'],
 mr:['भाषा निवडा','भाषा किंवा देश शोधा','भाषा सापडली नाही'],
 te:['భాషను ఎంచుకోండి','భాష లేదా దేశం కోసం వెతకండి','భాషలు కనుగొనబడలేదు'],
 pa:['ਭਾਸ਼ਾ ਚੁਣੋ','ਭਾਸ਼ਾ ਜਾਂ ਦੇਸ਼ ਖੋਜੋ','ਕੋਈ ਭਾਸ਼ਾ ਨਹੀਂ ਮਿਲੀ'],
 ur:['زبان منتخب کریں','زبان یا ملک تلاش کریں','کوئی زبان نہیں ملی'],
 ha:['Zaɓi harshe','Nemo harshe ko ƙasa','Ba a sami harshe ba'],
 yo:['Yan èdè','Wá èdè tàbí orílẹ̀-èdè','A kò rí èdè kankan'],
 ig:['Họrọ asụsụ','Chọọ asụsụ ma ọ bụ obodo','Ahụghị asụsụ ọ bụla']
};
function searchKey(s){
 // Strip Latin accents without dropping vowels in Indic or Thai scripts.
 return s.toLowerCase().normalize('NFD').replace(/([a-z])\p{M}+/gu,'$1').normalize('NFC').replace(/[-_.']/g,' ').trim()
}
function openLanguages(trigger){
 if(document.getElementById('localeDialog'))return;
 const sheet=document.createElement('dialog');
 sheet.id='localeDialog';sheet.setAttribute('aria-labelledby','localeHeading');sheet.translate=false;
 sheet.innerHTML='<header>'+langGlobe+'<h2 id="localeHeading"></h2><button type="button" class="dismiss">'+langClose+'</button></header>'+
 '<div class="localeBar"><label>'+langIcon('M14 9a5.5 5.5 0 1 1-11 0 5.5 5.5 0 0 1 11 0M13 13l5 5')+'<input type="text" dir="auto" enterkeyhint="search" autocomplete="off" autocapitalize="none" spellcheck="false"></label><button type="button" class="erase" hidden>'+langClose+'</button><output aria-live="polite"></output></div>'+
 '<div class="localeList" id="localeList"></div><p role="status" hidden></p>';
 const find=s=>sheet.querySelector(s),list=find('.localeList'),input=find('input'),clear=find('.erase'),exit=find('.dismiss'),empty=find('p');
 const tr=k=>localLine(k)||k;
 const [title,placeholder,notFound]=localeCopy[prefs.lang]||localeCopy.en;
 find('h2').textContent=title;exit.setAttribute('aria-label',tr('Close'));
 input.placeholder=placeholder;input.setAttribute('aria-label',input.placeholder);input.setAttribute('aria-controls',list.id);
 clear.setAttribute('aria-label',tr('Clear'));empty.textContent=notFound;
 const regionLocal=languageNames(prefs.locale,'region'),regionEN=languageNames('en','region'),langLocal=languageNames(prefs.locale,'language'),langEN=languageNames('en','language');
 const collate=new Intl.Collator(prefs.locale,{sensitivity:'base'});
 const entries=localeList.map(code=>{
  const [lang,region]=code.split('-'),native=languages[lang],country=regionLocal(region),name=langLocal(lang);
  const self=languageNames(code,'region')(region),chapter=chapterChoices.find(([,ids])=>ids.split(' ').includes(code))[0];
  const alias=({GB:'UK Britain',US:'USA America',AE:'UAE',KR:'Korea',TR:'Turkey',MY:'Malaya'})[region]||'';
  const keywords=[native,name,langEN(lang),country,self,regionEN(region),code,lang,region,chapter,alias,...alias.split(' ')].map(searchKey);
  const rank=code===prefs.locale?0:code===prefs.lastLocale?1:2;
  return {code,lang,region,country,native,name,keywords,rank}
 }).sort((a,b)=>a.rank-b.rank||collate.compare(a.name,b.name)||collate.compare(a.country,b.country));
 let rows=[];
 function draw(){
  const query=searchKey(input.value),terms=query.split(/\s+/);
  clear.hidden=!input.value;
  const byCode=terms.length===1&&query.length===2&&entries.some(e=>[e.lang,e.region.toLowerCase()].includes(query));
  const hits=entries.filter(e=>byCode?[e.lang,e.region.toLowerCase()].includes(query):terms.every(word=>e.keywords.some(s=>s.includes(word))));
  const score=e=>e.keywords.includes(query)?0:e.keywords.some(k=>k.startsWith(query))?1:2;
  if(query)hits.sort((a,b)=>score(a)-score(b));
  const count=find('output');count.textContent=hits.length+' / '+entries.length;count.dir='ltr';
  empty.hidden=!!hits.length;
  const frag=document.createDocumentFragment();
  rows=hits.map(e=>{
   const btn=document.createElement('button'),on=e.code===prefs.locale;
   btn.type='button';btn.dataset.locale=e.code;btn.setAttribute('aria-pressed',String(on));
   btn.innerHTML=regionMark(e.region)+'<span><bdi dir="auto"></bdi><small></small></span>'+(on?langTick:'');
   const native=btn.querySelector('bdi');native.lang=e.code;native.textContent=e.native;
   btn.querySelector('small').textContent=e.country;
   btn.onclick=()=>{if(!on){prefs.lastLocale=prefs.locale;useLanguage(e.code)}sheet.close()};
   frag.append(btn);return btn
  });
  list.replaceChildren(frag);list.scrollTop=0
 }
 input.oninput=draw;
 clear.onclick=()=>{input.value='';draw();input.focus()};
 exit.onclick=()=>sheet.close();
 sheet.addEventListener('click',event=>{
  if(event.target!==sheet)return;
  const r=sheet.getBoundingClientRect();
  if(event.clientX<r.left||event.clientX>r.right||event.clientY<r.top||event.clientY>r.bottom)sheet.close()
 });
 sheet.addEventListener('keydown',event=>{
  event.stopPropagation();
  if(event.isComposing||event.ctrlKey||event.metaKey||event.altKey)return;
  const i=rows.indexOf(event.target),key=event.key;
  if(event.target===input){
   if(key==='Enter'&&input.value.trim()){event.preventDefault();rows[0]?.click()}
   if(key==='ArrowDown'){event.preventDefault();rows[0]?.focus()}
   return
  }
  if(i<0)return;
  const step=rows[1]&&rows[0].offsetTop===rows[1].offsetTop?2:1,dir=document.documentElement.dir==='rtl'?-1:1;
  const next={ArrowDown:i+step,ArrowUp:i-step,ArrowLeft:i-dir,ArrowRight:i+dir,Home:0,End:rows.length-1}[key];
  if(next===undefined)return;
  event.preventDefault();
  if(next<0)input.focus();else rows[Math.min(next,rows.length-1)].focus()
 });
 function sizeSheet(){
  const v=window.visualViewport;
  if(v){sheet.style.setProperty('--vh',v.height+'px');sheet.style.top=(v.offsetTop+v.height/2)+'px'}
 }
 sheet.onclose=()=>{
  window.visualViewport?.removeEventListener('resize',sizeSheet);
  window.visualViewport?.removeEventListener('scroll',sizeSheet);
  trigger.removeAttribute('aria-expanded');sheet.remove();if(trigger.isConnected)trigger.focus({preventScroll:true})
 };
 window.visualViewport?.addEventListener('resize',sizeSheet);
 window.visualViewport?.addEventListener('scroll',sizeSheet);
 draw();document.body.append(sheet);sizeSheet();
 if(matchMedia('(pointer:fine)').matches)input.autofocus=true;else exit.autofocus=true;
 trigger.setAttribute('aria-expanded','true');sheet.showModal()
}
function useLanguage(id){
 activateLocale(id);
 storePrefs();localizeNodes(document.querySelector('main'));
 document.querySelectorAll('.langPicker').forEach(showLanguage);
 if(location.protocol!=='file:'&&requestedLanguage){
  try{const u=new URL(location.href);u.searchParams.set('lang',prefs.locale);history.replaceState(null,'',u)}catch{}
 }
 fitLabels();watchMarket()
}
function quickLanguage(){
 const s=selector();s.classList.add('languageQuick');$('heading').after(s)
}
function fitLabels(){
 for(const b of document.querySelectorAll('#home button.mini,#home #play,#jump,#launch button,#answerRow button,#map .isle')){
  if(!b.offsetWidth)continue;
  b.style.fontSize='';
  const size=parseFloat(getComputedStyle(b).fontSize);
  if(b.scrollWidth>b.clientWidth)b.style.fontSize=Math.max(9,Math.floor(size*(b.clientWidth-4)/b.scrollWidth))+'px'
 }
}
let fitQueued=false;
function requestFit(){
 if(fitQueued)return;fitQueued=true;
 requestAnimationFrame(()=>{fitQueued=false;fitLabels()})
}
addEventListener('resize',requestFit);
document.fonts.ready.then(requestFit);


const phraseKeys=Object.keys(msCopy),idsByPhrase=new Map(phraseKeys.map((k,i)=>[k,i]));
function phrase(k){
 if(prefs.lang==='ms')return msCopy[k]||k;
 return translated[prefs.lang]?.[idsByPhrase.get(k)]||k
}
const msParts=new RegExp('(?<![a-zA-Z])(?:'+Object.keys(msCopy).sort((a,b)=>b.length-a.length).map(k=>k.replace(/[.*+?^$()|[\]{}\\]/g,'\\$&')).join('|')+')(?![a-zA-Z])','g');
const battleLabels={"ms":["Duel pasaran","Duel Pasaran","Yang mana lebih besar julatnya?","Yang mana lebih kecil julatnya?","Yang mana lebih kerap berubah arah?","Hari mana lebih besar julatnya?","Kira berapa kali arah berubah antara naik dan turun.","Bandingkan 24 jam terkini dengan 24 jam sebelumnya.","Bandingkan beza harga tertinggi dan terendah sebagai peratusan harga awal.","Pilih jawapan untuk mula.","Anda memandu kart di atas. Ketik untuk melompat.","Turbo Solana","Anda menang!","Komputer menang","Duel seterusnya","Pilihan anda","Jawapan","Julat = (tinggi − rendah) ÷ harga awal × 100.","Setiap blok 12 jam ada satu turbo pada jam paling sibuk. Kedua-dua kart melalui turbo yang sama.","Semak setiap turbo","SKALA SAMA","4 TURBO / 1 PUSINGAN","Lihat kumpulan","Jumlah dagangan tertinggi dalam blok ini"],"es":["Duelo de mercados","Duelo de mercados","¿Cuál tuvo mayor variación de precio?","¿Cuál tuvo menor variación de precio?","¿Cuál cambió de dirección más veces?","¿Qué día varió más el precio?","Cuenta los cambios entre el aumento y la caída.","Compara las últimas 24 horas con las 24 anteriores.","Compare la brecha de baja a alta como una parte del precio inicial.","Elige una línea para empezar.","Conduces el kart superior. Toca para saltar.","Solana se impulsa","¡Has ganado!","CPU ganó","La siguiente batalla","Tu elección","Respuesta","","Cada bloque de 12 horas tiene un impulso en su hora más ocupada, y ambos karts reciben las mismas pastillas.","Explora cada impulso","MISMA ESCALA","","Ver piscina","Volumen más alto en este bloque"],"ar":["سباق الأسواق","سباق الأسواق","أيّهما كان نطاق تغيّر سعره أكبر؟","أيّهما كان نطاق تغيّر سعره أصغر؟","أيّهما غيّر اتجاهه أكثر؟","في أي يوم كان نطاق السعر أكبر؟","عد المفاتيح بين الصعود والانخفاض.","قارن آخر 24 ساعة بالساعات الـ 24 السابقة.","مقارنة الفجوة من أدنى إلى أعلى كنسبة مئوية من السعر اﻷولي.","اختار خطاً للبدء","أنت تقود السيارة العليا، واضغط للقفز","","لقد فزت","","المعركة القادمة","اختيارك","الرد","","كل 12 ساعة تحصل على دفعة واحدة في ساعات الذروة، و كلا الكارتين تحصلان على نفس الوسائد.","استكشف كل دفعة","نفس الجدول","","انظر إلى المجمع","أعلى حجم في هذا القطاع"],"de":["Marktduell","Marktduell","Welcher Preis schwankte stärker?","Welcher Preis schwankte weniger?","Welche Kurve wechselte öfter die Richtung?","An welchem Tag schwankte der Preis stärker?","Zählen Sie die Schalter zwischen steigenden und fallenden.","Vergleichen Sie die letzten 24 Stunden mit den vorherigen 24.","Vergleichen Sie die Lücke von niedrig nach hoch als Anteil des Startpreises.","Wählen Sie eine Linie zu starten.","Sie fahren das Top-Kart.Tippen Sie auf, um zu springen.","Solana steigt an","Du hast gewonnen!","CPU gewonnen","Nächste Schlacht","Ihre Auswahl","Antwort","","Jeder Block von 12 Stunden hat einen Boost in der Hauptverkehrszeit, beide Karts bekommen die gleichen Pads.","Erkunde jeden Boost","Gleiches Maßstab","","Pool ansehen","Höchste Lautstärke in diesem Block"],"fr":["Duel des marchés","Duel des marchés","Quel prix a le plus varié ?","Quel prix a le moins varié ?","Quelle courbe a changé de sens le plus souvent ?","Quel jour le prix a-t-il le plus varié ?","Comptez les commutateurs entre la hausse et la baisse.","Comparez les dernières 24 heures avec les 24 précédentes.","Comparez l'écart du plus bas au plus haut en tant que part du prix de départ.","Choisissez une ligne pour commencer.","Vous conduisez le kart supérieur. Appuyez pour sauter.","Solana boosts les prix","Vous avez gagné !","CPU won","Prochaine bataille","Votre choix","Réponse","","Chaque bloc de 12 heures a un boost à son heure la plus occupée, les deux karts ont les mêmes pads.","Explorez chaque boost","MEME BAREME","","Vue sur piscine","Volume le plus élevé dans ce bloc"],"pt":["Duelo de mercados","Duelo de mercados","Qual preço variou mais?","Qual preço variou menos?","Qual linha mudou de direção mais vezes?","Em qual dia o preço variou mais?","Contagem de alternâncias entre aumento e queda.","Compare as últimas 24 horas com as 24 anteriores.","Compare a diferença do mais baixo para o mais alto como uma parte do preço inicial.","Escolha uma linha para começar.","Você dirige o kart superior. Toque para pular.","O Solana aumenta","Você ganhou!","CPU ganhou","Próxima batalha","A sua escolha","Resposta","","Cada bloco de 12 horas tem um impulso na hora mais movimentada, e ambos os karts recebem as mesmas almofadas.","Explore cada impulso","MESMA ESCALA","","Vista para a piscina","Volume mais alto neste bloco"],"ja":["マーケット対決","マーケット対決","値幅の割合が大きいのは？","値幅の割合が小さいのは？","上がり下がりの切り替わりが多いのは？","値幅の割合が大きい日は？","上昇と下降の間のスイッチを数えてみる。","","低価格から高価格へのギャップを出発価格の割合として比較した。","始める行を選択します。","トップカートを運転しなさい ジャンプするにはタップしてください","","勝った！","CPU 勝利","次の戦い","あなたが選ぶ","アンサー","","","各ブーストを探索","同じ規模","","ビュープール","このブロックの最大ボリューム"],"zh":["市场对决","市场对决","哪一种的价格波动幅度更大？","哪一种的价格波动幅度更小？","哪条线改变方向的次数更多？","哪一天的价格波动幅度更大？","计数开关之间的上升和下降。","比较最近24小时与前24小時。","比较从低到高的差距作为起价的份额。","选择一行开始。","您可以驾驶顶部卡丁车。 点击跳跃。","","你赢了！","CPU 获胜","下一场战斗","你的选择","答复","","每个12小时的区段在最繁忙的时段有一个加速。 两辆卡丁车都有相同的垫片。","探索每个增强","相同比额表","","游泳池景观","此区块的最高音量"],"ko":["시장 대결","시장 대결","가격 변동 폭이 더 큰 쪽은?","가격 변동 폭이 더 작은 쪽은?","방향이 더 자주 바뀐 선은?","가격 변동 폭이 더 큰 날은?","상승과 하락 사이의 스위치를 카운트합니다.","최근 24시간과 이전 24 시간을 비교합니다.","낮은 가격에서 높은 가격으로의 간격을 비교합니다.","시작할 줄을 선택하십시오.","당신은 상단 카트를 운전합니다. 점프를 누르십시오.","","네가 이겼어!","CPU 승리","다음 전투","당신이 선택하세요","답변","","12시간의 각 블록은 가장 바쁜 시간에 한번 부스트를 받습니다. 두 카트는 동일한 패드를 받습니다","각 부스트를 탐험하세요","같은 크기","","수영장 보기","이 블록의 최대 볼륨"],"th":["ตลาดประลอง","ตลาดประลอง","ราคาไหนผันผวนมากกว่า","ราคาไหนผันผวนน้อยกว่า","เส้นไหนเปลี่ยนทิศทางบ่อยกว่า","วันไหนราคาผันผวนมากกว่า","นับสวิทช์ระหว่างขึ้นและลง","เปรียบเทียบ 24 ชั่วโมงล่าสุดกับ 24ชั่วโมงก่อนหน้านี้","เปรียบเทียบความแตกต่างจากต่ำไปสูง ตามสัดส่วนของราคาเริ่มต้น","เลือกเส้นที่จะเริ่ม","คุณขับรถคาร์ทบนสุด แตะเพื่อกระโดด","","คุณชนะ!","ซีพียูชนะ","สงครามต่อไป","เลือกได้","ตอบกลับ","","","สำรวจทุกๆการกระตุ้น","ขนาดเดียวกัน","","แสดงสระ","ระดับเสียงสูงสุดในบล็อกนี้"],"vi":["Đua thị trường","Đua thị trường","Giá nào dao động nhiều hơn?","Giá nào dao động ít hơn?","Đường nào đổi hướng nhiều lần hơn?","Ngày nào giá dao động nhiều hơn?","Đếm các chuyển đổi giữa tăng và giảm.","So sánh 24 giờ gần đây với 24 tiếng trước.","So sánh khoảng cách từ thấp đến cao như một phần của giá khởi điểm.","Chọn một dòng để bắt đầu.","Bạn lái xe đua trên.","Solana tăng giá","Anh thắng rồi!","CPU thắng","Trận tiếp theo","Chọn đi.","Trả lời","","Mỗi khoảng 12 giờ có một lần tăng tốc trong giờ cao điểm, cả hai xe đều có cùng một số đĩa.","Khám phá từng đòn bẩy","Cùng một quy mô","","Xem hồ bơi","Âm lượng cao nhất trong khối này"],"pl":["Wyścig rynków","Wyścig rynków","Która cena wahała się bardziej?","Która cena wahała się mniej?","Która linia częściej zmieniała kierunek?","W którym dniu cena wahała się bardziej?","Licz przełączniki między wzrostem i spadkiem.","Porównaj ostatnie 24 godziny z poprzednimi 24.","Porównaj lukę od niskiego do wysokiego jako udział w cenie wyjściowej.","Wybierz linię, aby rozpocząć.","Możesz prowadzić górny kart. Dotknij, aby przejść.","Solana wzmacnia się","Wygrałeś!","CPU won","Następna bitwa","Twój wybór","Odpowiedź","","Każdy blok 12-godzinny ma jeden doładowanie w godzinach największego ruchu, oba gokarty otrzymują te same klocki.","Poznaj każdy impuls","TYM SAMYM SKALĄ","","Widok na basen","Największa objętość w tym bloku"],"uk":["Перегони ринків","Перегони ринків","Яка ціна коливалася сильніше?","Яка ціна коливалася менше?","Яка лінія частіше змінювала напрямок?","У який день ціна коливалася сильніше?","Підрахувати кількість перемикачів між підвищенням і зниженням.","Порівняти останні 24 години з попередніми 24.","Порівнює відстань від найнижчої до найвищої як частку початкової ціни.","Виберіть рядок для початку.","Ви керуєте верхнім картом. Натисніть, щоб стрибнути.","","Ти виграв!","Процесор переміг","Наступна битва","Вибір за тобою.","Відповідь","","Кожен 12- годинний блок має один підйом у найактивнішу годину. Обидва карти отримують однакові підставки.","Досліджуйте кожну підсилення","","","Перегляд пулу","Найвища гучність у цьому блоку"],"nl":["Marktduel","Marktduel","Welke prijs schommelde meer?","Welke prijs schommelde minder?","Welke lijn veranderde vaker van richting?","Op welke dag schommelde de prijs meer?","Tel schakelt tussen stijgen en dalen.","Vergelijk de laatste 24 uur met de vorige 24.","Vergelijk de kloof van laag naar hoog als een aandeel van de startprijs.","Kies een lijn om te beginnen.","Je rijdt de top kart. tik om te springen.","Solana krijgt een boost","Je hebt gewonnen!","CPU gewonnen","Volgende strijd","Jouw keuze","Antwoord","","Elk blok van 12 uur heeft één boost op het drukste uur, beide karts krijgen dezelfde pads.","Ontdek elke boost","Zelfde schaal","","Uitzicht op zwembad","Hoogste volume in dit blok"],"ru":["Гонка рынков","Гонка рынков","Какая цена колебалась сильнее?","Какая цена колебалась меньше?","Какая линия чаще меняла направление?","В какой день цена колебалась сильнее?","Счет переключателей между подъемом и падением.","Сравните последние 24 часа с предыдущими 24 часами.","Сравнить разницу от низкой до высокой в виде доли от стартовой цены.","Выберите линию для начала.","Вы ездите на верхней карт. Нажмите, чтобы прыгать.","","Вы выиграли!","CPU выиграл","Следующее сражение","Ваш выбор","Ответ","","Каждый блок из 12 часов имеет один подъем в самый загруженный час. Оба картинга получают одни и те же колодки.","Исследуйте каждый буст","ТАКЖЕ КАСАЕТСЯ","","Вид на бассейн","Наибольший объем в этом блоке"],"hi":["बाज़ार की रेस","बाज़ार की रेस","किसकी कीमत में ज़्यादा उतार-चढ़ाव था?","किसकी कीमत में कम उतार-चढ़ाव था?","किस रेखा ने ज़्यादा बार दिशा बदली?","किस दिन कीमत में ज़्यादा उतार-चढ़ाव था?","यह वायु के ऊपरी और निचले भागों में फैलता है।","इसकी अवधि 24 घंटे से लेकर 24 दिन तक होती है।","इसका अर्थ है कि एक मूल्य के लिए एक निश्चित मात्रा में कम से कम एक मूल्य होता है।","प्रारंभ करने के लिए एक पंक्ति चुनें.","आप ऊपरी कार्ट चलाते है. कूदने के लिये दबाये.","","आप जीते!","सीपीयू जीता","अगला युद्ध","आपका चयन","जवाब","","12 घंटे के प्रत्येक ब्लॉक में अपने व्यस्ततम घंटे पर एक बूस्ट होता है. दोनों कार्ट्स को एक ही पैड मिलते हैं.","प्रत्येक बूस्ट का पता लगाएँ","समान स्केल","","पूल देखें","इस ब्लॉक में उच्चतम आवाज़"],"tr":["Piyasa yarışı","Piyasa yarışı","Hangi fiyat daha çok dalgalandı?","Hangi fiyat daha az dalgalandı?","Hangi çizgi daha sık yön değiştirdi?","Fiyat hangi gün daha çok dalgalandı?","Yükseleme ve indirmeler arasında geçişler say.","Son 24 saat ile önceki 24 saati karşılaştır.","Aşağıdan yukarıya olan farkı başlangıç fiyatının bir kısmı olarak karşılaştır.","Başlamak için bir satır seçin.","En üst kart'ı kullanırsın.","Solana yükseldi","Kazandın!","CPU kazandı","Bir sonraki savaş","Seçiminiz.","Cevap ver","","Her 12 saatlik blok en yoğun saatinde bir güçlendirmeye sahiptir.Her iki kart da aynı pad'leri alır.","Her bir destekleyiciyi keşfedin","Aynı ölçekte","","Göster havuz","Bu bloktaki en yüksek ses"],"kk":["Нарық жарысы","Нарық жарысы","Қай баға көбірек өзгерді?","Қай баға азырақ өзгерді?","Қай сызық бағытын жиі өзгертті?","Қай күні баға көбірек өзгерді?","Жоғары мен төменгі ауысу санын есептеу.","","Бастапқы бағаның үлесі ретінде төменнен жоғарыға дейінгі айырмашылықты салыстырыңыз.","Бастайтын жолды таңдаңыз.","Жоғарғы картаны басқарасыз. Жүгіру үшін түртіңіз.","","Сіз жеңдіңіз!","","Келесі шайқас","Сіздің таңдауыңыз","Жауап","","Әрбір 12 сағаттық блок ең көп жұмыс уақытында бір рет күшейтіледі. Екі карттың да біркелкі көмегі бар.","Әрбір бустты зерттеу","ТЕҢ МӘСЕЛЕЛЕР","","Көрініс қоры","Бұл блоктағы ең жоғары үнділігі"],"ta":["சந்தைப் போட்டி","சந்தைப் போட்டி","எந்த விலையில் ஏற்ற இறக்கம் அதிகம்?","எந்த விலையில் ஏற்ற இறக்கம் குறைவு?","எந்தக் கோடு அதிக முறை திசை மாறியது?","எந்த நாளில் ஏற்ற இறக்கம் அதிகம்?","உயர்வு மற்றும் சரிவு இடையேயான மாற்றுகளை எண்ணுக.","முந்தைய 24 மணி நேரத்துடன் கடைசி 24மணி நேரத்தை ஒப்பிடவும்.","ஆரம்ப விலையின் ஒரு பங்காக குறைந்த முதல் அதிகமான வரையறைகளை ஒப்பிடவும்.","துவக்க வரிசை தேர்ந்தெடு.","நீங்கள் மேல் கார்ட்டை ஓட்டவும். குதிக்கத் தட்டவும்.","","நீங்கள் வெற்றி!","CPU வெற்றி","அடுத்த போர்","உங்கள் தேர்வு","பதில்","","ஒவ்வொரு 12 மணி நேரமும் அதன் மிகவும் வேலைவாய்ப்பு மணி நேரத்தில் ஒரு பீஸ் உள்ளது. இரு கார்ட்டுகளும் ஒரே மாதிரியான பாட்களை பெறுகின்றன.","ஒவ்வொரு பவுஸ்ஸையும் ஆராயவும்","அதே அளவு","","காட்சி தொட்டி","இந்த குழுவில் அதிக ஒலியளவு"],"sr":["Трка тржишта","Трка тржишта","Која цена је више осцилирала?","Која цена је мање осцилирала?","Која линија је чешће мењала смер?","Ког дана је цена више осцилирала?","Спољашњи део се састоји од скока и падова.","","Упоредите разлику од ниске до високе као део почетне цене.","Изабери линију за почетак.","Возиш топ карт.","","Побеђујеш!","CPU победио","Следећа битка","Твој избор","Одговори","","Сваки блок од 12 сати има један потисак у најзаузетијем часу.","Истраживај сваки потисак","ИСТА МЕРКА","","Прикажи базу","Највећа гласност у овом блоку"],"hr":["Utrka tržišta","Utrka tržišta","Koja je cijena više oscilirala?","Koja je cijena manje oscilirala?","Koja je linija češće mijenjala smjer?","Kojeg je dana cijena više oscilirala?","Broj prekidača između rasta i pada.","","Usporedite jaz od niskog do visokog kao udio početne cijene.","Izaberite liniju za početak.","Vozite gornji kart.Dodirnite za skok.","Solana bilježi rast","Pobijedila si!","CPU je pobijedio","Sljedeća bitka","Vaš izbor","Odgovori.","","Svaki blok od 12 sati ima jedan pojačani sat u najzauzetijem dijelu dana.","Istražite svaki poticaj","Ista skala","","Pogled na bazen","Najveća glasnoća u ovom bloku"],"bs":["Utrka tržišta","Utrka tržišta","Koja je cijena više oscilirala?","Koja je cijena manje oscilirala?","Koja je linija češće mijenjala smjer?","Kojeg dana je cijena više oscilirala?","Broj prekidača između rasta i pada.","","Usporedite jaz od niskog do visokog kao udio početne cijene.","Izaberi liniju za početak.","Voziš gornji kart.","Solana u porastu","Pobedio si!","CPU je pobijedio","Naredna bitka","Tvoj izbor","Odgovori","","Svaki blok od 12 sati ima jedan pojačan u svom najzauzetijem satu.","Istraži svaki poticaj","ISTI SKALA","","Pogledaj bazen","Najveća glasnoća u ovom bloku"],"bg":["Пазарна надпревара","Пазарна надпревара","Коя цена се колебаеше повече?","Коя цена се колебаеше по-малко?","Коя линия сменяше посоката по-често?","В кой ден цената се колебаеше повече?","Брой превключватели между повишаване и намаляване.","Сравнете последните 24 часа с предишните 24.","Сравнете разликата от ниска до висока като дял от началната цена.","Изберете линия, за да започнете.","Можете да карате топ картинг. Докоснете, за да скочи.","","Ти спечели!","","Следваща битка","Вашият избор","Отговор","","Всеки блок от 12 часа има един бустер в най-натоварения час, като и двата картинга получават еднакви подложки.","Изследвайте всеки тласък","Същата скала","","Изглед към басейна","Най-голям обем в този блок"],"el":["Αγώνας αγορών","Αγώνας αγορών","Ποια τιμή είχε μεγαλύτερη διακύμανση;","Ποια τιμή είχε μικρότερη διακύμανση;","Ποια γραμμή άλλαξε κατεύθυνση πιο συχνά;","Ποια μέρα η τιμή είχε μεγαλύτερη διακύμανση;","Μετρήστε τους διακόπτες μεταξύ της αύξησης και της πτώσης.","","Συγκρίνετε το χάσμα από χαμηλό σε υψηλό ως μερίδιο της τιμής εκκίνησης.","Επιλέξτε μια γραμμή για να ξεκινήσετε.","Μπορείτε να οδηγήσετε το κορυφαίο Πατήστε για να πηδήξει.","","Κέρδισες!","Κέρδισε η ΚΜΕ","Επόμενη μάχη","Η επιλογή σας","Απάντηση","","Κάθε 12ωρο έχει μία ενίσχυση στην πιο πολυσύχναστη ώρα του, και τα δύο καρτ έχουν τα ίδια μαξιλάρια.","Εξερευνήστε κάθε ώθηση","Ίδια κλίμακα","","Θέα στην πισίνα","Υψηλότερη ένταση σε αυτό το μπλοκ"],"ro":["Cursa piețelor","Cursa piețelor","Care preț a variat mai mult?","Care preț a variat mai puțin?","Care linie și-a schimbat direcția mai des?","În ce zi prețul a variat mai mult?","Numărați comutatoarele între creștere și scădere.","","Comparați diferența de la scăzut la ridicat ca o cotă din prețul de pornire.","Alege o linie pentru a începe.","Conduci kart de sus. Apăsați pentru a sari.","Solana se ridică","Ai câştigat!","CPU câștigat","Următoarea bătălie","Alegerea ta","Răspunde","","Fiecare bloc de 12 ore are un boost la ora sa cea mai aglomerată, ambele karturi primind aceleași tampoane.","Explorează fiecare impuls","Aceeași scară","","Vedere la piscină","Cel mai mare volum din acest bloc"],"sl":["Dirka trgov","Dirka trgov","Katera cena je bolj nihala?","Katera cena je manj nihala?","Katera črta je pogosteje spremenila smer?","Kateri dan je cena bolj nihala?","Število preklopov med naraščajočim in padajočim.","Primerjajte zadnjih 24 ur s prejšnjimi 24 urami.","Primerjajte vrzel od nizke do visoke kot delež začetne cene.","Izberite vrstico za začetek.","Vozite top kart. Dotaknite se za skok.","Solana se povečuje","Zmagal si!","CPU won","Naslednja bitka","Vaša izbira","Odgovori","","Vsak blok 12 ur ima en boost v najbolj zasedeni uri, oba gokarta pa imata enake blazinice.","Raziščite vsako povečanje","ISTI LASTNOSTI","","Pogled na bazen","Največja glasnost v tem bloku"],"mk":["Трка на пазарите","Трка на пазарите","Која цена се менуваше повеќе?","Која цена се менуваше помалку?","Која линија почесто ја менуваше насоката?","Кој ден цената се менуваше повеќе?","Брои прекини помеѓу зголемување и намалување.","Споредете ги последните 24 часа со претходните 24.","Споредете ја разликата од ниска до висока како дел од почетната цена.","Избери линија за да започнеш.","Возиш со топот, кликни за да скокнеш.","","Победи!","CPU победи","Следна битка","Твој избор.","Одговори","","Секој блок од 12 часа има по еден погон во најзафатениот час.","Истражувајте го секој поттик","ИСТОТО КАЛИБРО","","Погледни го базенот","Најголема гласност во овој блок"],"sq":["Gara e tregjeve","Gara e tregjeve","Cili çmim u luhat më shumë?","Cili çmim u luhat më pak?","Cila vijë e ndryshoi drejtimin më shpesh?","Në cilën ditë çmimi u luhat më shumë?","Numro ndërprerjet midis ngritjes dhe rënies.","Krahaso 24 orë të fundit me 24 të mëparshmet.","Krahasoni dallimin nga i ulët në të lartë si një pjesë e çmimit fillestar.","Zgjidh një rresht për të filluar.","Ti vozit kartin e sipërm.","Solana rritet","Fitove!","CPU fituar","Beteja tjetër","Zgjedhja jote.","Përgjigju","","Çdo bllok prej 12 orësh ka një nxitje në orën më të ngarkuar, të dy kartet marrin të njëjtat pads.","Eksploro çdo nxitje","E SAMA SHKALLË","","Shfaq","Volume më i lartë në këtë bllok"],"ka":["ბაზრების რბოლა","ბაზრების რბოლა","რომელი ფასი მერყეობდა მეტად?","რომელი ფასი მერყეობდა ნაკლებად?","რომელი ხაზი იცვლიდა მიმართულებას უფრო ხშირად?","რომელ დღეს მერყეობდა ფასი მეტად?","","","","","","","","","","","","","","","","","",""],"ga":["Rás na margaí","Rás na margaí","Cén praghas a d’athraigh níos mó?","Cén praghas a d’athraigh níos lú?","Cén líne a d’athraigh treo níos minice?","Cén lá ar athraigh an praghas níos mó?","Lasca a chomhaireamh idir ardú agus titim.","","Déan comparáid idir an bhearna ó íseal go hard mar sciar den phraghas tosaigh.","Roghnaigh líne le tosú.","Tá tú ag tiomáint an kart barr. Tapáil chun léim.","Solana boostsCuntas deimhnithe","Bhuaigh tú!","LAP buaite","An chéad chath eile","Do rogha","Freagra","","Tá borradh amháin ag gach bloc de 12 uair an chloig ag a uair is gnóthaí agus faigheann an dá charr na pillíní céanna.","Déan iniúchadh ar gach borradh","AN SCÁL COMHIONANN","","Amharc ar an linn","An t- airde is airde sa bhloc seo"],"bn":["বাজারের দৌড়","বাজারের দৌড়","কোন দামে বেশি ওঠানামা হয়েছে?","কোন দামে কম ওঠানামা হয়েছে?","কোন রেখা বেশি বার দিক বদলেছে?","কোন দিন দামে বেশি ওঠানামা হয়েছে?","উঠা ও নামার মধ্যে সুইচ গণনা করো।","","শুরুর মূল্যের অংশ হিসাবে নিম্ন থেকে উচ্চের মধ্যে পার্থক্য তুলনা করুন ।","শুরু করার জন্য একটি লাইন বেছে নিন ।","আপনি উপরের কার্ড চালাতে পারেন, লাফ দিতে ট্যাপ করুন।","","তুমি জিতলে!","সিপিইউ জয়ী","পরবর্তী যুদ্ধ","আপনার পছন্দ","উত্তর দিন","","","প্রতিটি বাউন্স অনুসন্ধান করুন","একই মাপ","","পুল প্রদর্শন করো","এই ব্লকের সর্বোচ্চ ভলিউম"],"mr":["बाजाराची शर्यत","बाजाराची शर्यत","कोणत्या किमतीत जास्त चढ-उतार झाले?","कोणत्या किमतीत कमी चढ-उतार झाले?","कोणत्या रेषेने जास्त वेळा दिशा बदलली?","कोणत्या दिवशी किमतीत जास्त चढ-उतार झाले?","यामुळे वजन वाढते व वजन कमी होते.","","याचे कारण म्हणजे, याची किंमत कमी असल्याने ही एक उत्तम सुरुवात आहे.","सुरू करण्याकरीता ओळ निवडा.","तुम्ही वरील कार चालवता. उडी मारण्याकरीता दाबा.","","तुम्ही जिंकला!","CPU जिंकला","पुढील लढाई","तुमची निवड","उत्तर","","प्रत्येक 12 तासाच्या ब्लॉकला त्याच्या व्यस्त तासामध्ये एक बूस्ट मिळतो. दोन्ही कार्ट्सना समान पॅड्स मिळतात.","प्रत्येक बूस्टचा शोध घ्या","सारखेच प्रमाण","","पूल पहा","या ब्लॉक अंतर्गत सर्वात जास्त आवाज"],"pa":["ਬਾਜ਼ਾਰ ਦੀ ਦੌੜ","ਬਾਜ਼ਾਰ ਦੀ ਦੌੜ","ਕਿਹੜੀ ਕੀਮਤ ਵਿੱਚ ਵੱਧ ਉਤਰਾਅ-ਚੜ੍ਹਾਅ ਸੀ?","ਕਿਹੜੀ ਕੀਮਤ ਵਿੱਚ ਘੱਟ ਉਤਰਾਅ-ਚੜ੍ਹਾਅ ਸੀ?","ਕਿਹੜੀ ਲਾਈਨ ਨੇ ਵੱਧ ਵਾਰ ਦਿਸ਼ਾ ਬਦਲੀ?","ਕਿਹੜੇ ਦਿਨ ਕੀਮਤ ਵਿੱਚ ਵੱਧ ਉਤਰਾਅ-ਚੜ੍ਹਾਅ ਸੀ?","ਉੱਠਣ ਅਤੇ ਡਿੱਗਣ ਵਿੱਚ ਗਿਣਤੀ ਬਦਲੋ ।","ਪਿਛਲੇ 24 ਘੰਟਿਆਂ ਨਾਲ ਤਾਜ਼ਾ 24 ਦੀ ਤੁਲਨਾ ਕਰੋ ।","ਸ਼ੁਰੂਆਤੀ ਕੀਮਤ ਦੇ ਹਿੱਸੇ ਵਜੋਂ ਘੱਟ ਤੋਂ ਵੱਧ ਦੀ ਅੰਤਰ ਦੀ ਤੁਲਨਾ ਕਰੋ ।","ਸ਼ੁਰੂ ਕਰਨ ਲਈ ਇੱਕ ਰੇਖਾ ਚੁਣੋ ।","ਤੁਸੀਂ ਉੱਪਰਲੇ ਕਾਰਟ ਨੂੰ ਚਲਾਓ। ਜੰਪ ਕਰਨ ਲਈ ਦਬਾਉ।","","ਤੁਸੀਂ ਜਿੱਤੇ!","CPU ਜਿੱਤੀ","ਅੱਗੇ ਲੜਾਈ","ਤੁਹਾਡੀ ਚੋਣ","ਜਵਾਬ","","ਹਰੇਕ 12 ਘੰਟੇ ਦਾ ਬਲਾਕ ਇਸ ਦੇ ਸਭ ਤੋਂ ਰੁਝੇਵਿਆਂ ਵਾਲੇ ਘੰਟੇ ਵਿੱਚ ਇੱਕ ਬੂਸਟ ਹੁੰਦਾ ਹੈ। ਦੋਵੇਂ ਕਾਰਟਾਂ ਨੂੰ ਇੱਕੋ ਜਿਹੇ ਪੈਡ ਮਿਲਦੇ ਹਨ।","ਹਰੇਕ ਬੂਸਟ ਖੋਜੋ","ਈਸਾ","","ਪੁਲ ਵੇਖੋ","ਇਹ ਬਲਾਕ ਵਿੱਚ ਸਭ ਤੋਂ ਵੱਧ ਵਾਲੀਅਮ"],"te":["మార్కెట్ రేసు","మార్కెట్ రేసు","ఏ ధర ఎక్కువగా మారింది?","ఏ ధర తక్కువగా మారింది?","ఏ గీత ఎక్కువసార్లు దిశ మార్చింది?","ఏ రోజు ధర ఎక్కువగా మారింది?","పెరుగుదల మరియు పడిపోవడం మధ్య స్విచ్ ల సంఖ్య.","గత 24 గంటలు తో చివరి 24 గంటల పోల్చండి.","ప్రారంభ ధర యొక్క వాటాగా తక్కువ నుండి అధికానికి గ్యాప్ ను పోల్చండి.","మొదలుపెట్టుటకు వరుసను ఎంచుకొనుము.","మీరు పై కార్ట్ డ్రైవ్. జంప్ క్లిక్ చేయండి.","","మీరు గెలిచారు!","CPU గెలిచింది","తరువాతి యుద్ధం","మీ ఎంపిక","సమాధానము","","12 గంటలు ప్రతి బ్లాక్ దాని బిజీ అత్యధిక గంట ఒక బూస్ట్ కలిగి. రెండు కార్ట్లు అదే ప్యాడ్స్ పొందుటకు.","ప్రతి బూస్ట్ను అధ్యయనం చేయండి","అదే స్కేల్","","పల్స్ చూపుము","ఈ బ్లాకునందు అత్యధిక శబ్దము"],"ur":["بازار کی دوڑ","بازار کی دوڑ","کس قیمت میں زیادہ اتار چڑھاؤ تھا؟","کس قیمت میں کم اتار چڑھاؤ تھا؟","کس لکیر نے زیادہ بار سمت بدلی؟","کس دن قیمت میں زیادہ اتار چڑھاؤ تھا؟","بلندي اور نچلي کے درمیان سوئچ گنيں","پچھلے 24 گھنٹوں کے ساتھ آخری 24 گھڑیوں کی موازنہ.","شروع قيمت کے حصے کے طور پر کم سے اوپر کے درمیان فرق کا موازنہ کریں","شروع کرنے کے ليے لائي ني منتخب کريں","آپ اوپر کا کارٹ چلاتے هيں ، جھٹکے سے دوڑتے هيں","","تم جیت گئے!","سی پی یو جیت گیا","اگلا جنگ","آپ کا انتخاب","جواب","","12 گھنٹوں کے ہر بلاک میں اس کے سب سے زیادہ مشغول گھنٹے میں ایک بوسٹ ہے. دونوں کارٹس ایک ہی پیڈ حاصل کرتے ہیں.","ہر بوسٹ کا جائزہ لیں","عين پيمانہ","","گيٹ پول","اس بلاک میں سب سے زائد آواز"]},battleKeys=["Market battle","Battle of the Markets","Which had the wider swing?","Which had the smaller swing?","Which changed direction more?","Which day had the wider swing?","Count switches between rising and falling.","Compare the latest 24 hours with the previous 24.","Compare the gap from low to high as a share of the starting price.","Pick a line to start.","You drive the top kart. Tap to jump.","Solana boosts","You won!","CPU won","Next battle","Your pick","Answer","Swing = (high − low) ÷ first price × 100.","Each block of 12 hours has one boost at its busiest hour. Both karts get the same pads.","Explore each boost","SAME SCALE","4 BOOSTS / 1 LAP","View pool","Highest volume in this block"];
// Reviewing a finished lap, starting a new attempt and rewatching the recording.
const lapLabels={
 ms:['Ringkasan Lumba','Lumba Lagi','Tonton Lagi'],
 es:['Resumen de carrera','Correr de nuevo','Volver a ver'],
 ar:['ملخص السباق','تسابق مجددًا','شاهد مجددًا'],
 pl:['Podsumowanie','Ścigaj się ponownie','Obejrzyj ponownie'],
 pt:['Resumo da corrida','Correr de novo','Assistir de novo'],
 uk:['Огляд заїзду','Нова спроба','Дивитися ще раз'],
 nl:['Raceoverzicht','Opnieuw racen','Opnieuw kijken'],
 kk:['Жарыс шолуы','Қайта жарысу','Қайта көру'],
 ru:['Обзор заезда','Ещё заезд','Смотреть снова'],
 th:['สรุปการแข่ง','แข่งอีกครั้ง','ดูอีกครั้ง'],
 vi:['Tóm tắt cuộc đua','Đua lại','Xem lại'],
 ja:['レースの振り返り','もう一度走る','もう一度見る'],
 zh:['比赛回顾','再赛一次','重新观看'],
 ta:['பந்தயச் சுருக்கம்','மீண்டும் போட்டி','மீண்டும் காண்க'],
 sq:['Përmbledhja','Garo sërish','Shiko sërish'],
 bs:['Pregled utrke','Utrkuj se opet','Pogledaj opet'],
 bg:['Преглед на гонката','Нова гонка','Гледай пак'],
 hr:['Pregled utrke','Ponovi utrku','Pogledaj opet'],
 el:['Σύνοψη αγώνα','Νέος αγώνας','Δες ξανά'],
 mk:['Преглед на трката','Тркај се пак','Гледај пак'],
 ro:['Rezumatul cursei','Reia cursa','Vezi din nou'],
 sr:['Преглед трке','Понови трку','Гледај поново'],
 sl:['Pregled dirke','Dirkaj znova','Poglej znova'],
 ko:['경주 요약','다시 달리기','다시 보기'],
 de:['Rennrückblick','Erneut fahren','Erneut ansehen'],
 ga:['Achoimre an rása','Rás eile','Féach arís'],
 ka:['რბოლის შეჯამება','ხელახლა რბოლა','ხელახლა ნახვა'],
 tr:['Yarış özeti','Tekrar yarış','Tekrar izle'],
 fr:['Résumé de la course','Refaire la course','Revoir'],
 hi:['रेस का सारांश','फिर रेस करें','फिर देखें'],
 bn:['দৌড়ের সারাংশ','আবার দৌড়ান','আবার দেখুন'],
 mr:['शर्यतीचा आढावा','पुन्हा शर्यत','पुन्हा पाहा'],
 te:['రేసు సారాంశం','మళ్లీ రేసు','మళ్లీ చూడండి'],
 pa:['ਰੇਸ ਦਾ ਸਾਰ','ਫਿਰ ਰੇਸ ਕਰੋ','ਫਿਰ ਦੇਖੋ'],
 ur:['ریس کا خلاصہ','دوبارہ ریس لگائیں','دوبارہ دیکھیں'],
 ha:['Taƙaitaccen bayani','Sake tsere','Sake kallo'],
 yo:['Àkótán ìdíje','Tún díje','Tún wò'],
 ig:['Nchịkọta ọsọ','Gbaa ọsọ ọzọ','Lee ọzọ']
};
const wxWords=["Market Weather","Solana Circuit","Clear skies","Cloudy","Thunderstorms","SOL swung more than BTC.","BTC swung more than SOL.","Both prices swung equally.","Wider than the previous day.","Narrower than the previous day.","Same range as the previous day.","Price change","Price range","Previous 24 hours","Last 24 hours","How to read this","Each line starts at zero. The price range is the gap from low to high as a percentage of the starting price.","The sky shows the SOL range. Clear below 2%, cloudy from 2% to under 5%, stormy from 5%.","Past prices only. This is not a forecast.","All prices","Trading volume","More than double the previous day.","Network activity","Transactions per second","Slots per second","Pool liquidity","The boats show network activity. More transactions mean more boats. Faster slots move them faster.","Bigger islands mean more money in the pool. The busiest trading hours place the boosts.","A slot is a chance to add a block. The numbers average five recent samples. Votes are excluded.","The scenery never changes your speed.","Race the circuit","Checking network…","Network data unavailable. You can still race.","Checked at","Challenge a friend","Share your score and this course with a friend. The link expires at midnight UTC.","Score to beat","This challenge has ended or the course does not match.","You beat the target!","You matched the target!","Finishes on this device today","Daily challenge","Trading volume is the value traded in one day. Liquidity is the value held in the pool when checked.","Compare the two lines","Weather","Solana network","Race day","Latest completed hour","Tap the clock for Market Weather","Stay on the same line to compare two days.","Same scale","No change","Current slot","Tap to inspect","Prices at the selected hour","Saved prices","More about this circuit"],wxTranslations={"ms":["Cuaca Pasaran","Litar Solana","Cerah","Berawan","Ribut petir","Julat SOL lebih besar daripada BTC.","Julat BTC lebih besar daripada SOL.","Julat kedua-dua harga sama.","Lebih besar daripada hari sebelumnya.","Lebih kecil daripada hari sebelumnya.","Julat sama seperti hari sebelumnya.","Perubahan harga","Julat harga","24 jam sebelumnya","24 jam terakhir","Cara membaca","Setiap garis bermula pada sifar. Julat harga ialah beza harga terendah dan tertinggi sebagai peratusan harga awal.","Langit menunjukkan julat SOL. Cerah di bawah 2%, berawan dari 2% hingga kurang daripada 5%, ribut bermula 5%.","Harga lalu sahaja. Ini bukan ramalan.","Semua harga","Jumlah dagangan","Lebih dua kali ganda hari sebelumnya.","Aktiviti rangkaian","Transaksi sesaat","Slot sesaat","Kecairan kumpulan","Bot menunjukkan aktiviti rangkaian. Lebih banyak transaksi bermakna lebih banyak bot. Slot yang lebih pantas menggerakkan bot lebih laju.","Pulau lebih besar bermakna lebih banyak wang dalam kumpulan. Waktu dagangan paling sibuk menentukan kedudukan pemecut.","Slot ialah peluang untuk menambah blok. Nombor ialah purata lima sampel terkini. Undi dikecualikan.","Pemandangan tidak mengubah kelajuan anda.","Lumba di litar","Menyemak rangkaian…","Data rangkaian tidak tersedia. Anda masih boleh berlumba.","Disemak pada","Cabar rakan","Kongsi mata dan litar ini dengan rakan. Pautan tamat pada tengah malam UTC.","Mata untuk diatasi","Cabaran ini telah tamat atau litar tidak sepadan.","Anda melepasi sasaran!","Anda menyamai sasaran!","Tamat pada peranti ini hari ini","Cabaran harian","Jumlah dagangan ialah nilai yang didagangkan dalam sehari. Kecairan ialah nilai yang disimpan dalam kumpulan semasa semakan.","Bandingkan dua garis","Cuaca","Rangkaian Solana","Hari perlumbaan","Jam lengkap terkini","Tekan jam untuk Cuaca Pasaran","Ikut garis yang sama untuk membandingkan dua hari.","Skala yang sama","Tiada perubahan","Slot terkini","Tekan untuk semak","Harga pada jam yang dipilih","Harga tersimpan","Maklumat lanjut tentang litar ini"],"ar":["طقس السوق","دائرة سولانا","سماء صافية","غائم","العواصف الرعدية","SOL تذبذب أكثر من BTC.","BTC swung more than SOL.","وتقلب السعران بالتساوي.","أوسع من اليوم السابق","أضيق من اليوم السابق","نفس النطاق الذي كان عليه في اليوم السابق","تغير الأسعار","نطاق الأسعار","الساعات الأربع والعشرين السابقة","الساعات الأربع والعشرين الأخيرة","كيف تقرأ هذا","ويبدأ كل خط من الصفر، ونطاق الأسعار هو الفجوة من الأدنى إلى الأعلى كنسبة مئوية من السعر الأولي.","السماء تظهر نطاق SOL، صافي أقل من 2%، غائم من 2 إلى أقل من 5%، عاصفة من 5%.","الأسعار السابقة فقط، وهذا ليس تنبؤاً.","جميع الأسعار","حجم التداول","أكثر من ضعف اليوم السابق","نشاط الشبكة","المعاملات في الثانية","فترات زمنية في الثانية","السيولة المشتركة","القوارب تظهر نشاط الشبكة , المزيد من المعاملات تعني المزيد من القوارب , أسرع المواقع تحركهم أسرع","إن الجزر الأكبر حجماً تعني المزيد من المال في المجمع. وتُعَد ساعات التداول الأكثر ازدحاماً هي التي تضع الزيادات.","نقطة التسجيل هي فرصة لإضافة كتلة، متوسط الأرقام هو خمس عينات حديثة، الأصوات مستبعدة.","المشهد لا يغير سرعتك أبداً","سباق الدائرة","اختبار الشبكة","بيانات الشبكة غير متاحة ما زلت تستطيع السباق","تم التحقق من","تحدي صديق","شارك علامتك و هذا المسار مع صديق. تنتهي صلاحية الرابط في منتصف الليل بتوقيت غرينتش.","الهدف الذي يجب إحرازه","هذا التحدي قد انتهى أو أن المسار لا يطابق.","لقد ضربت الهدف","لقد أصابت الهدف","ينتهي على هذا الجهاز اليوم","التحدي اليومي","حجم التداول هو القيمة المتبادلة في يوم واحد، والسيولة هي القيمة المحتفظ بها في المجمع عند التحقق.","مقارنة الخطوط","الطقس","شبكة سولانا","يوم السباق","آخر ساعة منتهية","لمس الساعة لمعرفة طقس السوق","واصلوا على نفس الخط للمقارنة بين يومين.","نفس الجدول","لا تغيير","المدة الحالية","لمس للتفتيش","الأسعار في الساعة المختارة","الأسعار الموفرة","المزيد عن هذه الدائرة"],"bg":["Времето на пазара","Схема на Солана","Ясно небе","Облачно","Гръмотевични бури","SOL swung more than BTC.","BTC swung more than SOL.","И двете цени се колебаеха еднакво.","По-широк от предишния ден.","По-тясно от предишния ден.","Същият диапазон като предишния ден.","Промяна на цената","Ценов диапазон 100 лв.","Предишни 24 часа","Последните 24 часа","Как да прочетете това","Всяка линия започва от нула, а ценовият диапазон е разликата от най-ниска до най-висока като процент от началната цена.","Небето показва диапазона на Слънцето.Ясно под 2%, облачно от 2% до под 5%, бурно от 5%.","Това не е прогноза, а само стойности от минали периоди.","Всички цени са с ДДС","Обем на търговия","Повече от два пъти повече от предишния ден.","Дейност в мрежата","Транзакции в секунда","Слотове в секунда","Ликвидност на пул","Лодките показват активността на мрежата. Повече транзакции означават повече лодки, а по-бързите слотове ги преместват по-бързо.","По-големите острови означават повече пари в басейна, а най-натоварените часове за търговия са тези, които дават тласък.","Слотът е възможност да добавите блок. Числата са средни от пет последни проби, като гласовете не се включват.","Пейзажът никога не променя скоростта ви.","Състезавай се по трасето","Проверява се мрежата…","Мрежовите данни не са налични. Все още можеш да се състезаваш.","Проверено на","Предизвикайте приятел","Споделете резултата си и този курс с приятел. Линкът изтича в полунощ.","Резултат, за да победи","Това предизвикателство е приключило или курсът не съвпада.","Ти удари целта!","Ти отговаря на целта!","Завършва на това устройство днес","Ежедневно предизвикателство","Търговският обем е стойността, търгувана в рамките на един ден, а ликвидността е стойност, която се държи в пул при проверка.","Сравнете двете линии","Времето","Мрежата на Солана","Денят на състезанието","Последно завършен час","Докоснете часовника за пазарно време","Останете на една и съща линия, за да сравните два дни.","Същата скала","Без промяна","Текущ слот","Докоснете, за да проверите","Цени в избрания час","Запазени цени","Повече за тази писта"],"bn":["বাজার আবহাওয়াComment","সোলানা সর্কিট","পরিষ্কার আকাশ","মেঘলা","বজ্রঝড়","SOL swung more than BTC.","BTC swung more than SOL.","দুটোরই দাম একইভাবে বেড়েছে।","আগের দিনের চেয়েও বড়।","আগের দিনের চেয়েও সংকীর্ণ।","আগের দিনের মতই।","মূল্য পরিবর্তন","মূল্যের পরিসীমা","পূর্ববর্তী ২৪ ঘন্টা","শেষ ২৪ ঘণ্টা","এটা কিভাবে পড়বেন","প্রতিটি লাইন শূন্য থেকে শুরু হয় । মূল্যের পরিধি হল শুরুর মূল্যের শতাংশ হিসাবে সর্বনিম্ন থেকে সর্বোচ্চ পর্যন্ত ব্যবধান ।","The sky shows the SOL range. Clear below 2%, cloudy from 2% to under 5%, stormy from 5%.","শুধুমাত্র পূর্ববর্তী মূল্য, এটি কোন পূর্বাভাস নয়।","সব মূল্য","ট্রেডিং আয়তন","গতদিনের চেয়ে দ্বিগুণ বেশি।","নেটওয়ার্ক কার্যকলাপ","প্রতি সেকেন্ডে ট্রান্স্যাকশন","প্রতি সেকেন্ডে স্লট","পুল লেনদেন","নৌকাগুলো নেটওয়ার্কের কার্যকলাপ দেখায়। আরো ট্রান্সকেশন মানে আরো নৌকা। দ্রুততর স্লটগুলো তাদেরকে দ্রুততরভাবে সরিয়ে নেয়।","বড় দ্বীপ মানে পুলে বেশি টাকা, সবচেয়ে ব্যস্ত সময়ে ব্যবসায়ীরা বেশি টাকা রাখে।","একটি স্লট হল একটি ব্লক যোগ করার সুযোগ। সংখ্যাগুলি সাম্প্রতিক পাঁচটি নমুনার গড়। ভোটগুলিকে বাদ দেওয়া হয়েছে।","দৃশ্যপট কখনো তোমার গতি পরিবর্তন করে না।","সার্কিট রেস","নেটওয়ার্ক পরীক্ষা করা হচ্ছে…","নেটওয়ার্ক তথ্য পাওয়া যাচ্ছে না । আপনি এখনো রেস করতে পারবেন ।","পরীক্ষা করা হয়েছে","বন্ধুকে চ্যালেঞ্জ করুন","আপনার স্কোর এবং এই কোরসের তথ্য বন্ধুদের সাথে শেয়ার করুন। লিঙ্কটি মধ্যরাতে UTC সময়ে বাতিল হয়ে যাবে।","জিততে হলে স্কোর করুন","এই চ্যালেঞ্জটি শেষ হয়ে গেছে অথবা কোরসটি মিলছে না ।","তুমি লক্ষ্যকে মারলে!","তুমি লক্ষ্যে পৌঁছেছ!","এই ডিভাইসে আজ শেষ হবে","দৈনিক চ্যালেঞ্জ","ট্রেডিং ভলিউম হল একদিনে বাণিজ্যকৃত মূল্য । লেনদেনযোগ্যতা হল পুলে রাখা মূল্য যখন চেক করা হয় ।","দুইটি রেখার তুলনা করো","আবহাওয়াComment","সোলানা নেটওয়ার্ক","রেস দিন","শেষ সম্পন্ন ঘন্টা","বাজার আবহাওয়ার জন্য ঘড়িতে চাপুন","দুই দিনের তুলনা করতে একই লাইনেই থাকুন।","একই মাপকাঠি","কোন পরিবর্তন নেই","বর্তমান स्लট","পরীক্ষা করার জন্য চাপুন","নির্বাচিত ঘণ্টায় মূল্য","সংরক্ষিত মূল্য","এই সর্কিট সম্পর্কে আরো"],"bs":["Vremenska prognoza","Solana Circuit","Jasno nebo","Oblačno","Grmljavinska oluja","SOL je porastao više od BTC-a.","BTC je skliznuo više nego SOL.","Obje cijene su se jednako kretale.","Šire nego prethodni dan.","Uže nego prethodni dan.","Isti raspon kao i prethodni dan.","Promjena cijene","Cjenovni raspon","Prethodna 24 sata","Zadnjih 24 sata","Kako da čitam ovo","Svaka linija počinje na nuli. Raspon cijena je razlika od najniže do najviše kao postotak početne cijene.","Nebo pokazuje raspon SOL. jasno ispod 2%, oblačno od 2% do ispod 5%, olujno od 5%.","Ovo nije prognoza.","Sve cijene","Volumen trgovine","Više nego dvostruko od prethodne godine.","Mrežna aktivnost","Transakcije u sekundi","Slotovi u sekundi","Likvidnost bazena","Brodovi pokazuju aktivnost mreže, više transakcija znači više brodova, brži slotovi ih brže kreću.","Veća ostrva znače više novca u bazenu, a najaktivnije vrijeme trgovanja je ono koje daje poticaj.","Utor je prilika da se doda blok. Brojevi su prosjek pet nedavnih uzoraka. Glasovi su isključeni.","Krajolik nikad ne mijenja tvoju brzinu.","Utrka na stazi","Provjeravam mrežu...","Podaci mreže nisu dostupni.","Checked at","Izazovi prijatelja","Podijelite svoj rezultat i ovaj teren sa prijateljem. Link istječe u ponoć UTC.","Rezultat za pobijedi","Ovaj izazov je završen ili se kurs ne poklapa.","Pogodio si metu!","Pogodili ste metu!","Završio je na ovom uređaju danas.","Svakodnevni izazov","Volumen trgovanja je vrijednost kojom se trguje u jednom danu. Likvidnost je vrijednost koja se drži u bazenu kada je provjerena.","Usporedi dvije linije","Vreme","Solana mreža","Dan utrke","Zadnji završeni sat","Dodirnite sat za vremensku prognozu na tržištu","Ostanite na istoj liniji da usporedite dva dana.","Ista skala","Nema promjena","Trenutni slot","Dodirni da pregledaš","Cijene u odabranom vremenu","Spremljene cijene","Više o ovom okruženju"],"de":["Marktwetter","Solana Circuit","Klarer Himmel","Cloudy","Gewitter","SOL schwankt mehr als BTC.","BTC schwankt mehr als SOL.","Beide Preise schwangen gleichmäßig.","Breiter als am Vortag.","Enger als am Vortag.","Gleiche Reichweite wie am Vortag.","Preisänderung","Preisspanne 100 €","Vorherige 24 Stunden","Letzte 24 Stunden","Wie man das liest","Die Preisspanne ist die Differenz zwischen dem niedrigsten und höchsten Preis in Prozent des Startpreises, der bei Null beginnt.","Der Himmel zeigt die SOL-Skala: klar unter 2%, bewölkt von 2% bis unter 5%, stürmisch ab 5%.","Dies ist keine Prognose, sondern eine Bewertung der aktuellen Preise.","Alle Preise anzeigen","Handelsvolumen","Mehr als doppelt so viele wie am Vortag.","Netzaktivität","Transaktionen pro Sekunde","Slots pro Sekunde","Poolliquidität","Die Boote zeigen die Netzwerkaktivität. Mehr Transaktionen bedeuten mehr Boote, schnellere Slots bewegen sie schneller.","Größere Inseln bedeuten mehr Geld im Pool, die geschäftigsten Handelszeiten bringen den Boost.","Ein Slot ist eine Chance, einen Block hinzuzufügen. Die Zahlen sind der Durchschnitt von fünf aktuellen Samples, Stimmen sind ausgeschlossen.","Die Landschaft ändert niemals deine Geschwindigkeit.","Rennen auf der Rennstrecke","Netzwerk wird überprüft…","Netzwerkdaten nicht verfügbar. Du kannst weiterhin Rennen fahren.","Checked at 10:00","Einen Freund herausfordern","Teilen Sie Ihre Punktzahl und diesen Kurs mit einem Freund. Der Link läuft um Mitternacht UTC ab.","Punktzahl zu schlagen","Diese Challenge ist entweder beendet oder der Kurs stimmt nicht.","Du hast das Ziel getroffen!","Ihr habt das Ziel getroffen!","Heute auf diesem Gerät abgeschlossen","Die tägliche Herausforderung","Das Handelsvolumen ist der Wert, der an einem Tag gehandelt wurde, und die Liquidität ist der Wert im Pool, wenn er überprüft wird.","Vergleichen Sie die beiden Linien","Wetter","Solana-Netzwerk","Der Renntag","Letzte abgeschlossene Stunde","Tippen Sie auf die Uhr für Markt Wetter","Bleiben Sie auf derselben Linie, um zwei Tage zu vergleichen.","Gleicher Maßstab","Keine Änderung","Aktueller Slot","Tippen Sie zum Überprüfen","Preise zur gewählten Stunde","Gespeicherte Preise","Mehr über diese Strecke"],"el":["Καιρός στην αγορά","Σολάνα (κυκλώμα)","Καθαροί ουρανοί","Συννεφιάweather forecast","Καταιγίδες","SOL swung more than BTC.","Το BTC κινήθηκε περισσότερο από το SOL.","Και οι δύο τιμές κυμαίνονταν εξίσου.","Πιο ευρύ από την προηγούμενη μέρα.","Πιο στενό από την προηγούμενη μέρα.","Ίδιο εύρος με την προηγούμενη ημέρα.","Αλλαγή τιμής","Εύρος τιμών 10€","Προηγούμενες 24 ώρες","Τελευταίες 24 ώρες","Πώς να το διαβάσετε αυτό","Κάθε γραμμή ξεκινά από το μηδέν.Το εύρος τιμών είναι το χάσμα από χαμηλό σε υψηλό ως ποσοστό της τιμής εκκίνησης.","Ο ουρανός δείχνει την περιοχή του Καθαρός κάτω από 2%, νεφελώδης από 2% έως κάτω από 5%, θυελλώδης έως 5%.","Μόνο προηγούμενες τιμές. Αυτό δεν είναι πρόβλεψη.","Όλες οι τιμές","Όγκος συναλλαγών","Περισσότερο από το διπλάσιο της προηγούμενης ημέρας.","Δραστηριότητα δικτύου","Συναλλαγές ανά δευτερόλεπτο","Κουλοχέρηδες ανά δευτερόλεπτο","Ρευστότητα της δεξαμενής","Οι βάρκες δείχνουν τη δραστηριότητα του δικτύου. Περισσότερες συναλλαγές σημαίνει περισσότερες βάρκες, οι ταχύτερες τις κινούν πιο γρήγορα.","Τα μεγαλύτερα νησιά σημαίνουν περισσότερα χρήματα στην πισίνα.Οι πιο πολυσύχναστες ώρες συναλλαγών τοποθετούν τις ενισχύσεις.","Μια υποδοχή είναι μια ευκαιρία να προσθέσετε ένα μπλοκ.Οι αριθμοί είναι ο μέσος όρος πέντε πρόσφατων δειγμάτων. Οι ψήφοι εξαιρούνται.","Το τοπίο δεν αλλάζει ποτέ την ταχύτητά σας.","Αγώνας στο κύκλωμα","Έλεγχος δικτύου…","Δεδομένα δικτύου μη διαθέσιμα. Μπορείτε ακόμα να αγωνιστείτε.","Έλεγχος στο","Προκαλέστε έναν φίλο","Μοιραστείτε τη βαθμολογία σας και αυτό το μάθημα με έναν φίλο.Ο σύνδεσμος λήγει τα μεσάνυχτα.","Σκορ για να νικήσει","Αυτή η πρόκληση έχει λήξει ή το μάθημα δεν ταιριάζει.","Χτύπησες το στόχο!","Ταιριάξατε με το στόχο!","Τελειώνει σε αυτή τη συσκευή σήμερα","Ημερήσια πρόκληση 2","Ο όγκος συναλλαγών είναι η αξία που διαπραγματεύεται σε μία ημέρα.Η ρευστότητα είναι η αξίας που κατέχεται στην δεξαμενή όταν ελέγχεται.","Συγκρίνετε τις δύο γραμμές","Καιρός","Δίκτυο Σολάνα","Ημέρα του αγώνα","Τελευταία ολοκληρωμένη ώρα","Πατήστε το ρολόι για τον καιρό της αγοράς","Μείνετε στην ίδια γραμμή για να συγκρίνετε δύο ημέρες.","Ίδια κλίμακα","Καμία αλλαγή","Τρέχουσα υποδοχή","Πατήστε για να επιθεωρήσετε","Τιμές στην επιλεγμένη ώρα","Αποθηκευμένες τιμές","Περισσότερα για αυτό το ταξίδι"],"es":["Clima del mercado","Circuito de Solana","Cielos claros","Nublado","Tormentas","SOL osciló más que BTC.","BTC osciló más que SOL.","Ambos precios oscilaron por igual.","Más ancho que el día anterior.","Más estrecho que el día anterior.","Mismo rango que el día anterior.","Cambio de precio","Rango de precios","24 horas anteriores","Últimas 24 horas","Cómo leer esto","El rango de precios es la diferencia entre el precio más bajo y el más alto como porcentaje del precio inicial.","El cielo muestra el rango de SOL: despejado por debajo del 2%, nublado desde el 2% hasta menos del 5%, tormentoso desde el 5%.","Esto no es un pronóstico, solo precios pasados.","Ver todos los precios","Volumen de trading","Más del doble que el día anterior.","Actividad de red","Transacciones por segundo","Ranuras por segundo","Liquidez del fondo","Los barcos muestran la actividad de la red. Más transacciones significan más barcos, y las ranuras más rápidas los mueven más rápido.","Las islas más grandes significan más dinero en el fondo común, y las horas de mayor actividad comercial son las que aumentan la oferta.","Un espacio es una oportunidad para agregar un bloque. Los números promedio de cinco muestras recientes.","El paisaje nunca cambia tu velocidad.","Corre por el circuito","Comprobando la red…","Los datos de red no están disponibles. Aún puedes competir.","Consultado","Desafía a un amigo","Comparte tu puntuación y este curso con un amigo. El enlace caduca a la medianoche UTC.","Puntuación para vencer","Este reto ha terminado o el curso no coincide.","¡Superaste la meta!","¡Igualaste la meta!","Carreras terminadas hoy en este dispositivo","El reto diario","El volumen de negociación es el valor negociado en un día y la liquidez es el valor que se mantiene en el pool cuando se verifica.","Comparar las dos líneas","Clima","Red de Solana","Día de la carrera","Última hora completada","Toque el reloj para el tiempo del mercado","Permanezca en la misma línea para comparar dos días.","La misma escala","No hay cambios","Ranura actual","Toque para inspeccionar","Precios en la hora seleccionada","Precios guardados","Más sobre este circuito"],"fr":["Météo du marché","Circuit de Solana","Ciel clair","Cloudy","Orages","SOL a oscillé plus que BTC.","BTC a oscillé plus que SOL.","Les deux prix ont oscillé de manière égale.","Plus large que la veille.","Plus étroit que la veille.","Même plage que la veille.","Changement de prix","Gamme de prix","24 heures précédentes","Dernières 24 heures","Comment lire ceci","La fourchette de prix est l'écart entre le prix le plus bas et le prix le Plus élevé, exprimé en pourcentage du prix de départ.","Le ciel montre la gamme SOL.Clair de 2% à moins de 5%, nuageux de 2 % à moins de, orageux de 5%.","Prix passés seulement. Ce n'est pas une prévision.","Tous les prix","Volume de négociation","Plus du double de la veille.","Activité de réseau","Transactions par seconde","Slots par seconde","Liquidités de la caisse commune","Les bateaux montrent l'activité du réseau. Plus de transactions signifie plus de bateaux, et les slots plus rapides les déplacent plus rapidement.","Les plus grandes îles signifient plus d'argent dans le pool.Les heures de trading les plus achalandées placent les boosts.","Un slot est une chance d'ajouter un bloc. Les nombres sont la moyenne de cinq échantillons récents.","Le paysage ne change jamais votre vitesse.","Course sur le circuit","Vérification du réseau…","Données réseau indisponibles. Vous pouvez toujours courir.","Vérifié à","Défiez un ami","Partagez votre score et ce cours avec un ami. Le lien expire à minuit UTC.","Score à battre","Ce défi est terminé ou le cours ne correspond pas.","Vous avez frappé la cible !","Vous avez atteint la cible !","Finit sur cet appareil aujourd'hui","Daily challenge","Le volume de négociation est la valeur négociée en une journée, la liquidité est la valeur détenue dans le pool lorsque vérifié.","Comparez les deux lignes","Météo","Le réseau Solana","Jour de course","Dernière heure complétée","Appuyez sur l'horloge pour Market Weather","Restez sur la même ligne pour comparer deux jours.","Même échelle","Pas de changement","Emplacement actuel","Appuyez pour inspecter","Prix à l'heure sélectionnée","Prix enregistrés","En savoir plus sur ce circuit"],"ga":["Aimsir an Mhargaidh","Ciorcad Solana","weather forecast","weather forecast","weather forecast","Swing SOL níos mó ná BTC.","Swing BTC níos mó ná SOL.","Swing an dá praghsanna go cothrom.","Níos leithne ná an lá roimhe sin.","Níos cúinge ná an lá roimhe sin.","An raon céanna leis an lá roimhe sin.","Athrú praghais","Raon praghsanna","An 24 uair roimhe seo","24 uair an chloig anuas","Conas é seo a léamh","Tosaíonn gach líne ag nialas.Is é an raon praghsanna an bhearna ó íseal go hard mar chéatadán den phraghas tosaigh.","Taispeánann an spéir raon na gréine. Scaoilte faoi bhun 2%, scamallach ó 2% go dtí faoi bhun, stoirmeach ó 5%.","Praghas an ama atá caite amháin. Ní réamhaisnéis é seo.","Gach praghas","Imleabhar Trádála","Níos mó ná dhá oiread an lá roimhe sin.","Gníomhaíocht Líonra","Idirbhearta sa soicind","Sliotáin sa soicind","Leachtacht an stóir","Taispeánann na báid gníomhaíocht líonra. Ciallaíonn níos mó idirbheart níos mó bád. Sliotáin níos tapúla bogann siad níos tapúla.","Ciallaíonn oileáin níos mó níos mó airgid sa linn. na huaireanta trádála gnóthacha áit na boosts.","Is deis é sliotán chun bloc a chur leis. Is é meán na n- uimhreacha cúig shampla le déanaí. Ní áirítear vótaí.","Ní athraíonn an radharcra do luas.","Rás an chuaird","Líonra á sheiceáil...","Níl sonraí líonra ar fáil. Is féidir leat rásaíocht a dhéanamh fós.","Seiceáilte ag","Dúshlán a thabhairt do chara","Comhroinn do scór agus an cúrsa seo le cara. Rachaidh an nasc as feidhm ag meán oíche UTC.","Scór le buille","Tá an dúshlán seo thart nó níl an cúrsa comhoiriúnach.","Bhuail tú an sprioc!","D'éirigh leat an sprioc a bhaint amach!","Críochnaíonn ar an ngléas seo inniu","Dúshlán laethúil","Is é an méid trádála an luach a thrádáiltear in aon lá amháin.Is é leachtacht an luach atá i seilbh sa linn nuair a sheiceáil.","Déan comparáid idir an dá líne","AimsirComment","Solana network","Lá an Rása","An uair chríochnaithe is déanaí","Tapáil ar an clog le haghaidh Aimsir Margaidh","Fan ar an líne chéanna chun comparáid a dhéanamh idir dhá lá.","An scála céanna","Gan athrú","Sliotán Reatha","Tapáil chun iniúchadh a dhéanamh","Praghsanna ag an uair roghnaithe","Praghsanna sábháilte","Tuilleadh faoin gcúrsa seo"],"ha":["KCharselect unicode block name","KCharselect unicode block name","weather forecast","weather forecast","weather forecast","SOL swung fiye da BTC.","BTC swung fiye da SOL.","Kuma ku yi ɗã'a ga Allah.","Ya fi fãɗi daga yini na gaba.","Ya fi nĩsa daga yini na gaba.","@ action","QPrintPreviewDialog","QPrintPreviewDialog","@ action","QShortcut","Yadda ake karanta wannan","@ action","Sama tana nuna kewayen SOL. Haske daga kasa da 2%, girgiza daga 2% zuwa kasa da 5%, girgizar ƙasa daga 5%.","@ action","QPrintPreviewDialog","Girman ciniki","Kuma sun fi ninki biyu da abin da ya kasance a rãnar da ta gabãta.","Aiki na Shaidar Intanet","Aiki a cikin sakan","@ action","QFileDialog","Jirgin ruwa na nuna ayyukan sadarwa. Mafi yawan canje-canje yana nufin mafi yawan jiragen ruwa. Mafi sauri slots su motsa su da sauri.","Mafi girma tsibirai nufin mafi yawa kudi a cikin pool. mafi yawan lokaci na kasuwanci wuraren da ake karawa.","Wani wuri ne na damar ƙara wani ɓangare. Adadin ya zama daidai da misalin biyar na ƙarshe. An cire kuri'u.","Wannan wuri ba zai canza gudunka ba.","QShortcut","Ana bincika Intanet...","Bayanan Intanet ba su da yawa. Za ka iya ci gaba da gasa.","QFileDialog","Nuna wani abokin tarayya","Yi wa mai kula da wannan makarantar bayanin yadda ka samu sakamakonka. Wannan alaƙa na da tsawo har zuwa tsakar dare a UTC.","@ action","An ƙare wannan kalubale ko kuma makarantar ba ta da daidaito.","Kun yi nasara!","Kun isa ga manufarku!","@ action","QDialogButtonBox","Cikin ciniki shine adadin da aka sayar a cikin yini guda. Kudin da ake samu shine adadin wanda aka riƙe a cikin pool idan an zaɓa.","QPrintPreviewDialog","weather condition","QSql","Ranar gasar","@ action","Danna agogo don yanayin bazara","Ku yi tafiyarku a kan hanyarku a cikin kwanaki biyu.","@ action","QDialogButtonBox","@ action","Danna don bincika","Farawa da sa'a da aka zãɓa","QFileDialog","More about this circuit"],"hi":["बाजार मौसम","सोलाना सर्किट","साफ आसमानweather condition","बादल","अंधड़weather forecast","SOL BTC से अधिक स्विंग किया।","BTC swung more than SOL.","दोनों ही समान रूप से हानिकारक हैं।","यह पिछले वर्ष की तुलना में अधिक है।","यह पिछले वर्ष की तुलना में कम है।","यह दिन पहले दिन की तरह ही था।","मूल्य परिवर्तन","मूल्य सीमा","पिछला 24 घंटे","अंतिम 24 घंटे","इसे कैसे पढ़ा जाए","प्रत्येक पंक्ति शून्य से प्रारंभ होती है. मूल्य सीमा प्रारंभिक मूल्य के प्रतिशत के रूप में निम्न से उच्च तक की दूरी है.","आकाश में सौर रेखा दिखाई देती है. 2% से नीचे साफ, 2% के बाद बादल, 5% से नीचे अंधड़.","सिर्फ अतीत के मूल्य. यह पूर्वानुमान नहीं है.","सभी मूल्य","व्यापारिक मात्रा","पिछले दो दिनों से यह बढ़कर दोगुना हो गया है।","नेटवर्क क्रिया","लेनदेन प्रति सेकण्ड","स्लॉट प्रति सेकण्ड","पूल लिक्विडिटी","जहाज नेटवर्क गतिविधि दिखाते हैं. अधिक लेनदेन का अर्थ है अधिक जहाज. तेज स्लॉट उन्हें तेज़ी से ले जाते हैं.","बड़े द्वीपों का मतलब पूल में अधिक पैसा है. सबसे व्यस्त व्यापार घंटे बढ़ावा देते हैं।","एक स्लॉट एक ब्लॉक जोड़ने का मौका है. संख्याओं के औसत पांच हालिया नमूने हैं. वोटों को बाहर किया गया है.","परिदृश्य कभी भी अपनी गति बदलता है.","सर्किट पर दौड़ें","नेटवर्क जाँच रहा है...","नेटवर्क डाटा उपलब्ध नहीं. आप अभी भी रेस कर सकते हैं.","पर चेक किया गया","एक दोस्त को चुनौती दें","अपने अंक तथा इस कोर्स को एक मित्र के साथ साझा करें. लिंक आधी रात को यूटीसी पर समाप्त हो जाता है.","जीतने के लिए अंक","यह चुनौती समाप्त हो गई है या कोर्स मेल नहीं खाता.","आप लक्ष्य को हरा दिया!","आप लक्ष्य से मेल खाया!","इस उपकरण पर आज समाप्त होता है","दैनिक चुनौती","ट्रेडिंग वॉल्यूम एक दिन में ट्रेड किया गया मूल्य है. लिक्विडिटी पूल में रखे गए मूल्य है जब जाँचा जाता है.","दो रेखाओं की तुलना करें","मौसम","सोलाना नेटवर्क","रेस दिन","अंतिम पूर्ण घंटे","बाजार मौसम के लिए घड़ी को दबाएँ","दो दिन के लिए एक ही जगह पर ठहरें।","समान स्केल","कोई परिवर्तन नहीं","मौज़ूदा स्लॉट","जांचने के लिए टैप करें","चयनित घंटे पर कीमतें","सहेजे गए मूल्य","इस सर्किट के बारे में अधिक"],"hr":["Vrijeme na tržištu","Solana krug","Jasno nebo","Oblačnoweather forecast","Oluje","SOL je zalutao više od BTC-a.","BTC je zalutao više od SOL-a.","Obje cijene su se jednako kretale.","Šire nego prethodni dan.","Uže nego prethodni dan.","Isti raspon kao i prethodni dan.","Promjena cijene","Cjenovni raspon","Prethodnih 24 sata","Posljednjih 24 sata","Kako čitati ovo","Svaka linija počinje na nuli, a raspon cijena je razlika od najniže do najviše cijene kao postotak početne cijene.","Nebo pokazuje raspon SOL.Jasno ispod 2%, oblačno od 2% do ispod 5%, olujno od 5%.","Samo prošlih cijena. Ovo nije prognoza.","Sve cijene su uključuju PDV","Obujam trgovanja","Više nego dvostruko od prethodne godine.","Aktivnost na mreži","Transakcije po sekundi","Utora po sekundi","Likvidnost bazena","Brodovi pokazuju mrežnu aktivnost. Više transakcija znači više brodova, brže slotove i brže ih kreću.","Veći otoci znače više novca u bazenu, a najaktivnija trgovačka vremena donose poticaje.","Utor je prilika za dodavanje bloka. Brojevi su prosjek pet nedavnih uzoraka. Glasovi su isključeni.","Krajolik nikad ne mijenja vašu brzinu.","Utrka na stazi","Provjera mreže...","Podaci mreže nisu dostupni.","Provjereno na","Izazovite prijatelja","Podijelite svoj rezultat i ovaj tečaj s prijateljem. Link istječe u ponoć UTC.","Rezultat za poraz","Ovaj izazov je završen ili se tečaj ne podudara.","Pogodila si metu!","Pogodili ste metu!","Završi na ovom uređaju danas","Dnevni izazov","Volumen trgovanja je vrijednost kojom se trguje u jednom danu, a likvidnost je vrijednost koja se drži u bazenu kada se provjerava.","Usporedite dvije linije","Vrijeme","Solana mreža","Dan utrke","Posljednji završeni sat","Dodirnite sat za vrijeme tržišta","Ostanite na istoj liniji za usporedbu dva dana.","Isto mjerilo","Bez promjena","Trenutni utor","Dodirnite za pregled","Cijene u odabranom vremenu","Spremljene cijene","Više o ovom okruženju"],"ig":["Weather","Solana Circuit","Oge ohia","Oge ojoo","Oge ojoo","SOL swung karịa BTC.","BTC swung karịa SOL.","Ụdị abụọ ahụ dị iche.","N'ebe dị nso karịa ụbọchị gara aga.","N'ebe dị nso karịa ụbọchị gara aga.","Oge ahụ ka ụbọchị gara aga.","Ngbanwe ọnụahịa","Nhazi ọnụahịa","Ụbọchị 24 gara aga","Ụbọchị 24 gara aga","Olee otú ị ga-esi gụọ ya","Laịnụ ọbụla na-amalite na sẽọ̀rọ̀. Oge ọnụahịa bụ n'etiti ala ruo elu dịka pasentị nke ọnụahịa nke mbido.","The sky shows the SOL range. Clear below 2%, cloudy from 2% to under 5%, stormy from 5%.","Ọnụahịa gara aga naanị. Nke a abụghị forecast.","Ụdị","Ogo ahia","Nke dịkarịa ala ugboro abụọ karịa ụbọchị gara aga.","Ọrụ netwọk","Nhazi n'ime sekọnd","N'ime sekọnd","Nhazi","Ụgbọala ahụ gosi ọrụ netwọ́ọkụ. Ọtụtụ ngbanwe pụtara ọtụtụ ụgbọala. Oge ọsọ ọsọ na-akpụgharị ha n'ụzọ ngwa ngwa.","Ụsọ oké osimiri ndị dị ukwuu pụtara ego ndị ọzọ na pool. Oge ahịa ndị dị mkpa na-echekwa nkwalite.","Slọtị bụ ohere iji tinye blọgụ. Ọnụọgụgụ ahụ bụ ọnụọgụgụ nke atọ n'ime ihenhọrọ ndị ọfụụ. A na-ewepụ ụtụ isi.","Nhazi ahụ agaghị agbanwe ọsọ gị.","Kpụga n'okporo ụzọ","Na-echegharị netwọ́ọkụ...","Ndebata netwọk adịghị. I nwere ike ịga n'ihu na-agba ọsọ.","Echebaratara na","Nwaanyị enyi","Kpọnye akara gị na kọ̀ọ̀sụ̀ a na enyi. Ụlọọrụ ahụ ga-agwụ na ngwụcha ụtụtụ UTC.","Nhọrọ nke ị ga-eji kpụga","Nnwale a gasịrị mọọbụ kọ̀ọ̀sụ̀ ahụ adịghị adị n'otu.","I mechara banye n'ihe nlereanya ahụ!","I mechara hụ ihenhọrọ ahụ!","Ngwụcha na ngwaọrụ a taa","Nhazi ụbọchị","Ogo ahia bụ uru a na-azụ ahịa n'ụbọchị. Nhazi bụ uru echekwara na pool mgbe a hụchara ya.","Tụnyere ụzọ njikọ abụọ ahụ","Weather","Solana netwọ́ọ̀tụ̀","Ụbọchị egwuregwu","Oge nke ikpeazụ e mechara","Pịa elekere maka Weather Market","Nọrọ na laịnụ ahụ ka ịtụle ụbọchị abụọ.","Ihu ndị ahụ","Ọdịiche ọbụla","Sọ́òtụ̀ ọfụụ","Pịa ka ịhụ","Nhazi nke oge a họọrọ","Echekwara ọnụahịa","Banyere saịtị a"],"ja":["相場の天気","ソラナサーキット","晴天","雲","雷雨","SOLはBTCよりもスイングした。","SOLよりもBTCがスイングした。","両方の価格は同じくらい変動した。","前日より広い","前日より狭い。","前日と同じ範囲だ","価格変動","価格帯","前の24時間","過去24時間","読み方は","各行はゼロから始まります。価格範囲は、最低から最高までの差を、開始価格のパーセントで表します。","空は太陽光の範囲を示しています。2%以下は晴れ、2%から5%以下が雲、5%以降が雷雨です。","過去の価格だけです 予測ではありません","すべての価格","取引量","前日の倍以上だ","ネットワーク活動","トランジクション毎秒","スロット毎秒","プール流動性","ボートはネットワークの活動を示しています。トランザクションが多いほどボートが多くなります。スロットが速いほど速く移動します。","島が大きいほど プールの金額が増える 取引が盛んな時間帯に 増加する","スロットはブロックを追加するチャンスです。最近の5つのサンプルの平均値です。投票は除外します。","風景は決してあなたのスピードを変えません。","サーキットを走れ","ネットワークをチェック中...","ネットワークデータがありません。まだレースできます。","チェックされた時刻","友達に挑戦","友達とスコアとコースを共有します。リンクは UTC の真夜中に失効します。","打つスコア","このチャレンジは終了したかコースが一致しない。","目標を撃った！","目標に当たった！","今日このデバイスで終了","デイリーチャレンジ","取引量は一日で取引された価値です。流動性はチェックされたときプールに保持されている価値です","2つの線を比較","天気","ソーラナネットワーク","レースデー","最後に完了した時間","市場天気の時計をタップ","２日間を比較するには同じ線上に留まる。","同じスケール","変更なし","現在のスロット","検査するにはタップ","選択した時間の価格","保存価格","この回路について"],"ka":["ამინდი","ქსელიName","თჱფთჟრვნჲ ნვბვ","მზიანი","ქარიშხალი","SOL swung more than BTC.","BTC-ი უფრო მეტად მერყეობდა ვიდრე SOL.","თ ეგარა ჟვ ჲბყპნაჳა ოჲ ვენჲ.","ოჲ-ქთპჲკ ჲრ ოპვეთქვნთწ ევნ.","ოჲ-რვჟნჲ ჲრ ოპვეთქნთწ ევნ.","თჟრჲრჲ კაკჲ თ ოპვეთქვნთჲრ ევნ.","ფასის ცვლილება","ფასი","წინა 24 საათი","ბოლო 24 საათი","კაკ ეა დჲ ფვრვქ რჲგა?","ყველა ხაზი იწყება ნულით. ფასი არის ფასი დაბალი ფასიდან მაღალი ფასი, როგორც პროცენტი საწყისი ფასი.","ცა გვიჩვენებს მზის სინათლის დიაპაზონს. სუფთაა 2% ქვემოთ, მოღრუბლული 2% - დან 5% - მდე, ქარიანი 5% ზემოთ.","ჟამჲ ოპვეთქნთრვ უვნთ.","ყველა ფასი","ვაჭრობის მოცულობა","ოჲგვფვ ჲრ ეგა ოყრთ ჲრ ოპვეთქნთწ ევნ.","ქსელის აქტიურობაName","ოპერაციები წამში","სლოტები წამში","ლიკვიდურობა","ლოდები ქსელის აქტივობას აჩვენებენ. მეტი ტრანზაქცია ნიშნავს უფრო მეტ ლოდის არსებობას. უფრო სწრაფი სლოტები უფრო სწაფად გადაადგილებას ახდენენ.","ოჲდჲლვმთრვ ჲჟრპჲგთ ჱნაფარ ოჲგვფვ ოაპთ გ ბაჟვნა, ნაი-ჱარპვჟვნთრვ ფაჟჲგვ ჱა რპყდსგაŒვ დთ ოჲეჟრაგსგაარ ოაპთმვნრთრვ.","ჟლჲრ ვ ქანჟ ეა ჟვ ეჲეჲევ ბლჲკ. ნჲმვპთრვ ჟვ ჲრ ოვრ ნვგთევნთ ოპთმვრთ. დლაჟჲგვრვ ჟა თჱკლძფვნთ.","ოპვჱვპგარჲპთრვ ნთკჲდა ნვ ოპჲმვნწრ ბყპჱჲჟრრა რთ.","ჟვ ოპჲბსეთ ნა ოარჲრ.","ქსელის შემოწმება…","ქსელის მონაცემები არ არის ხელმისაწვდომი. თქვენ კვლავ შეგიძლიათ ასპარეზობა.","შემოწმდა","ოპვეთჱგთკგაი ოპთწრვლ","გაზიარეთ თქვენი ქულა და ეს რუკა მეგობართან. ბმულის ვადა მთავრდება UTC- ს საღამოს 2 საათზე.","ჟრჲპთ დჲ ჲგა!","ეს გამოწვევა დასრულდა ან კურსი არ შეესაბამება.","ოჲბვეთ მვფკარა!","ოჲოაენა ჟთ გ მვფკარა!","დღეს ამ მოწყობილობაზე დასრულდება","ყოველდღიური გამოწვევა","ვაჭრობის მოცულობა არის ერთ დღეს გაყიდული ღირებულება. ლიკვიდურობა არის ღირებულებები, რომლებიც დაცულია ბანკში, თუ ეს ჩართულია.","შედარება","ამინდიName","ქსელიName","დჲეთნა","ბოლო დასრულებული საათი","ჟრჲი ნა ჟამჲრვ ჟთ ოჲე ჟრპანარა.","ჲჟრანთ ნა ჟყღთწრ ლთნთწ, ჱა ეა ჟპვღნვქ ეგა ენთ.","იგივე მასშტაბი","არანაირი ცვლილება","მიმდინარე ველი","აკჲ ჟთ ჟთდსპვნ, ოპჲგვპწგაი.","მონიშნული საათის ფასი","შენახული ფასები","მეტი ამ ქსელის შესახებ"],"kk":["Ауа- райыComment","Солана сұлбасы","Аспан ашықweather condition","Бұлттыweather forecast","Күн күркірейдіweather forecast","SOL BTC-ден гөрі көбірек өзгерді.","BTC SOL-нан да көп өзгерді.","Екі баға тең өзгерді.","Алдыңғы күннен кеңірек.","Бұрынғы атауы - Ұлы көше.","Алдыңғы күнмен бірдей.","Баға өзгерісі","Баға ауқымдары","Алдыңғы 24 сағат","Соңғы 24 сағат","Бұл қалай оқылады","Әрбір жол нөлден басталады. Баға ауқымының мәні бастапқы бағаның пайызы ретіндегі ең төменгіден ең жоғарыға дейінгі аралығы.","Аспан SOL ауқымын көрсетеді. 2% - ден төмен ашық, 2% дан 5% - ге дейін бұлтты, 5% дан бастап бұршақ жауады.","Тек өткендегі бағалар ғана. Бұл болжам емес.","Барлық бағалар","Сауда көлемі","Бұрынғы атауы - 2-ші көше.","Желі белсенділігіName","Транзакциялар/ сек","Слот/ сек","Ақшалай қаражат","Желідегі белсенділікті көрсететін кемелер. Көп транзакция - көп кеме. Жылдам слоттар тезірек жүреді.","Ұлы аралдардың көбеюі – бұл қордағы ақшаның көбеюі. Сауданың ең көп жүретін уақыты – бұл ақшаның артуы.","Бір блокты қосу үшін бір ғана мүмкіндік бар. Соңғы бес үлгінің орташасы. Дауыс берулер есептелмейді.","Бұл ретте, әрекеттің жылдамдығы өзгермейді.","Тура жолмен жүгіру","Желі тексерілуде…","Желі деректері жоқ. Бірақ жарысуға болады.","Тексерген кезі","Досқа қарсылық көрсету","Барлық ұпайыңыз бен осы жолды досыңызға көрсетіңіз. Сілтеме UTC уақытымен түнгі 2- де жойылады.","Ойынның нәтижесі","Бұл тапсырма бітті немесе жол сәйкес келмейді.","Мақсатты таптың!","Мақсатқа жеттің!","Бұл құрылғыда бүгін аяқталады","Күнделікті тапсырма","Сауда көлемі - бір күн ішінде саудаланған сома. Ақшалай мөлшерлемесі - белгіленген болса, қордағы сома.","Екі сызықты салыстыру","Ауа- райыComment","Solana желісі","Жарыс күні","Соңғы орындалған сағат","Сағатпен сауда орнының ауа райын көру","Екі күнді салыстыру үшін сол жолда тұрыңыз.","Масштабы бірдей","Өзгеріссіз","Назардағы слоты","Тексеру үшін түртіңіз","Таңдалған сағаттағы бағалар","Сақталған бағалар","Бұл сұлба туралы толығырақ"],"ko":["시장 날씨","솔라나 회로","맑은 하늘","흐린","천둥","SOL은 BTC보다 더 급등했습니다.","SOL보다 BTC가 더 뛰었다.","두 가격은 동일하게 변동했다.","전날보다 넓어졌어요","전날보다 좁아졌어요","이전날과 같은 범위입니다.","가격 변경","가격 범위","이전 24시간","지난 24시간","이것을 읽는 방법","각 라인은 0에서 시작합니다. 가격 범위는 시작 가격의 백분율로 낮은 값에서 높은 값으로 간격입니다.","하늘은 태양의 범위를 보여줍니다. 2% 이하의 맑은 날씨, 2%에서 5% 이하까지 구름이 있고, 5%부터 폭풍우가 내립니다.","과거 가격만. 이것은 예측이 아닙니다.","모든 가격","거래 양","전날보다 두 배가 넘는다.","네트워크 활동","초당 트랜잭션","초당 슬롯","풀 유동성","보트는 네트워크 활동을 나타냅니다. 더 많은 트랜잭션은 더 많은 보트를 의미합니다.","큰 섬은 풀에 더 많은 돈을 의미합니다. 가장 바쁜 거래 시간 부스트를 배치합니다.","슬롯은 블록을 추가할 수 있는 기회입니다. 숫자는 최근 5개의 샘플의 평균입니다. 투표는 제외됩니다.","풍경은 결코 당신의 속도를 변경하지 않습니다.","회로를 경주","네트워크 확인 중...","네트워크 데이터를 사용할 수 없습니다. 여전히 경주를 할 수 있습니다.","검사한 날짜","친구에게 도전하기","점수와 이 코스를 친구와 공유하세요. 링크는 UTC 자정에 만료됩니다.","이길 점수","이 챌린지는 종료되었거나 코스가 일치하지 않습니다.","목표물을 맞혔어!","목표물을 맞혔어!","오늘 이 장치에서 완료됨","일일 도전 과제","거래 양은 하루에 거래된 금액입니다. 유동성은 체크되면 풀에 보관된 금额입니다.","두 선을 비교","날씨","솔라나 네트워크","레이스 날","마지막으로 완료된 시간","시장 날씨를위한 시계를 누르십시오","두 날을 비교하려면 동일한 선에 남아 있습니다.","같은 크기","변경하지 않음","현재 슬롯","검사하려면 탭","선택한 시간의 가격","저장된 가격","이 서킷에 대해 더 알아보기"],"mk":["Времето на пазарот","Коло Солана","Чисто небо","Облачноweather forecast","Грмежи","SOL се движи повеќе од BTC.","BTC swung more than SOL.","Двете цени се движеа подеднакво.","Поширок од претходниот ден.","Потесна од претходниот ден.","Истиот опсег како и претходниот ден.","Промена на цената","Ценови","Претходни 24 часа","Последните 24 часа","Како да го прочитате ова","Секоја линија започнува од нула. Ценовиот опсег е разликата од најниска до највисока како процент од почетната цена.","Небото го покажува спектарот на сончевата светлина. Јасно под 2%, облачно од 2% до под 5%, бурно од 5%.","Само минатите цени.","Сите цени","Обем на тргување","Повеќе од двојно повеќе од претходниот ден.","Мрежна активност","Трансакции во секунда","Слотови во секунда","Ликвидност на фондот","Бродот покажува активност на мрежата, повеќе трансакции значи повеќе бродови, побрзи слотови ги движат побрзо.","Поголеми острови значи повеќе пари во базенот, најзафатените часови за тргување ги зголемуваат.","Слотот е шанса да се додаде блок. Броевите се просек од пет неодамнешни примероци. Гласовите се исклучени.","Пејзажот никогаш не ти ја менува брзината.","Трка на патеката","Проверувам мрежа...","Мрежните податоци не се достапни. Сеуште може да се тркаш.","Проверено на","Предизвикај пријател","Подели го твојот резултат и ова поле со пријател. Линкот истекува на полноќ по локално време.","Поени за победа","Овој предизвик заврши или патеката не се совпаѓа.","Ја погоди целта!","Ја погоди целта!","Заврши на овој уред денес","Дневен предизвик","Обемот на тргување е вредноста со која се тргува во еден ден. Ликвидноста е вредноста што се држи во фондот кога е проверено.","Спореди ги двете линии","Времето","Солана мрежа","Ден на трката","Последен завршен час","Допрете го часовникот за времето на пазарот","Останете на иста линија за да ги споредите двата дена.","Истиот мащаб","Без промена","Тековен слот","Допрете за да проверите","Цени во избраниот час","Зачувани цени","Повеќе за ова коло"],"mr":["बाजार हवामान","सोलाना सर्किट","सुस्पष्ट आकाशweather condition","ढगाळ","वादळweather condition","SOL swung more than BTC.","BTC swung more than SOL.","दोन्ही खंड एकसारखे आहेत.","त्यापेक्षा जास्त दिवस ते टिकतात.","त्यापेक्षाही जास्त दिवस ते टिकतात.","हा दिवस दिवाळीच्या आधीचा दिवस असतो.","किंमत बदल","किंमत दायरा","मागील २४ तास","शेवटचे २४ तास","हे कसे वाचावे","प्रत्येक ओळ शून्य पासून सुरू होते. किंमत दायरा प्रारंभिक किंमतीच्या टक्केवारीप्रमाणे कमी ते जास्त अंतर आहे.","आकाश SOL क्षेत्र दर्शवितो. 2% पेक्षा कमी स्पष्ट, 2% ते 5% पर्यंत ढगाळ, 5% ते वादळी.","फक्त मागील किंमती. हे भविष्यवाणी नाही.","सर्व किंमत","व्यापाराचे प्रमाण","या दिवशी दुपारनंतर दिवाळी असते.","संजाळ क्रियाName","व्यवहार प्रति सेकंद","प्रति सेकंद स्लोट्स","पुल्लिंगी","बोटी संजाळ क्रिया दर्शवितात. जास्त व्यवहार म्हणजे जास्त बोटी. जलद स्लोट्स त्यांना जलद हलवतात.","मोठे द्वीप म्हणजे जास्त पैसे.","एक स्लट म्हणजे एक ब्लॉक जोडण्याची संधी. संख्या पाच अलिकडील नमुन्यांचे सरासरी आहे. मतदारांना वगळले जाते.","यामुळे त्याचे तापमान कधीच बदलत नाही.","परिपथ चालवा","संजाळ तपासत आहे...","संजाळ माहिती उपलब्ध नाही. तुम्ही अजूनही स्पर्धा करू शकता.","येथे तपासले","मित्राला आव्हान द्या","तुमचे गुण आणि हा खेळ मित्राबरोबर शेअर करा. लिंक मध्यरात्री UTC नंतर संपेल.","धावसंख्या","हे आव्हान संपले आहे किंवा मार्ग जुळत नाही.","तुम्ही लक्ष्य गाठलं!","तुम्ही लक्ष्य गाठलं!","या साधनवर आज संपते","दैनिक आव्हान","ट्रेडिंग व्हॉल्यूम म्हणजे एका दिवसात ट्रेड केलेली किंमत. लिक्विडिटी म्हणजे पुल्लमध्ये ठेवलेली किंमत जेव्हा तपासले जाते.","दोन ओळींचे तुलना करा","हवामानComment","सोलाना संजाळ","दिनांक","शेवटचे पूर्ण झालेले तास","बाजार हवामानासाठी घड्याळावर टॅप करा","या दोन दिवसांच्या कालावधीत एकच सण साजरा केला जातो.","सारखेच प्रमाण","बदल नाही","वर्तमान स्लट","तपासण्याकरीता टॅप करा","निवडलेल्या तासावर किंमत","संचयीत किंमती","या परिपथ विषयी अधिक"],"nl":["Het marktweer","Solana Circuit foto's","Heldere luchten","Bewolktweather forecast","Onweer","SOL schommelde meer dan BTC.","BTC schommelde meer dan SOL.","Beide prijzen schommelden gelijk.","Breder dan de vorige dag.","Smaller dan de vorige dag.","Hetzelfde bereik als de vorige dag.","Prijswijziging","Prijsklasse 100 €","Vorige 24 uur","Laatste 24 uur","Hoe dit te lezen","De prijsklasse is het verschil van de laagste naar de hoogste prijs als percentage van de startprijs, en de prijsklasse is de prijs die de aanbieder heeft gekozen om te verkopen.","De hemel toont het SOL bereik: helder onder 2%, bewolkt van 2% tot onder 5%, stormachtig vanaf 5%.","Dit is geen voorspelling, maar een indicatie van de huidige marktwaarde.","Alle prijzen bekijken","Handelsvolume","Meer dan het dubbele van de vorige dag.","Netwerkactiviteit","Transacties per seconde","Slots per seconde","Pool liquiditeit","De boten tonen netwerkactiviteit. Meer transacties betekenen meer boten, snellere slots bewegen ze sneller.","Grotere eilanden betekenen meer geld in de pool, de drukste handelsuren geven de boosts.","Een slot is een kans om een blok toe te voegen. De getallen zijn het gemiddelde van vijf recente steekproeven, stemmen zijn uitgesloten.","Het landschap verandert nooit je snelheid.","Race het circuit","Netwerk wordt gecontroleerd…","Netwerkgegevens niet beschikbaar. Je kunt nog steeds racen.","Gecontroleerd op","Daag een vriend uit","Deel je score en deze cursus met een vriend(in) De link verloopt om middernacht UTC.","Score om te verslaan","Deze challenge is afgelopen of de cursus komt niet overeen.","Je hebt het doel getroffen!","Je hebt het doelwit getroffen!","Vandaag op dit apparaat voltooid","De dagelijkse uitdaging","Het handelsvolume is de waarde die in één dag wordt verhandeld en de liquiditeit is de waarde in de pool wanneer deze wordt gecontroleerd.","Vergelijk de twee lijnen","Weer","Het Solana netwerk","De racedag","Laatste voltooide uur","Tik op de klok voor Markt Weer","Blijf op dezelfde lijn om twee dagen te vergelijken.","Dezelfde schaal","Geen verandering","Huidige slot","Tik om te inspecteren","Prijzen op het geselecteerde uur","Bewaarde prijzen","Meer over dit circuit"],"pa":["ਬਾਜ਼ਾਰ ਮੌਸਮComment","ਸੋਲਾਨਾ ਸਰਕਟ","ਸਾਫ਼ ਅਸਮਾਨweather condition","ਬੱਦਲਵਾਈ","ਧੁੰਦ","SOL swung more than BTC.","BTC swung more than SOL.","ਦੋਹਾਂ ਦੀਆਂ ਕੀਮਤਾਂ ਸਮਾਨ ਰੂਪ ਨਾਲ ਉੱਚੀਆਂ ਹੋਈਆਂ।","ਪਿਛਲੇ ਦਿਨ ਤੋਂ ਵੱਡਾ ਹੈ ।","ਪਿਛਲੇ ਦਿਨ ਤੋਂ ਛੋਟਾ ਹੈ ।","ਪਿਛਲੇ ਦਿਨ ਵਾਂਗ ਹੀ ਰੇਜ਼ ਹੈ ।","ਕੀਮਤ ਬਦਲੋ","ਕੀਮਤ ਰੇਜ਼","ਪਿਛਲੇ 24 ਘੰਟੇ","ਆਖਰੀ 24 ਘੰਟੇ","ਇਹ ਕਿਵੇਂ ਪੜ੍ਹਿਆ ਜਾਵੇ","ਹਰੇਕ ਲਾਈਨ ਸ਼ੁਰੂਆਤੀ ਕੀਮਤ ਤੋਂ ਸ਼ੁਰੂ ਹੁੰਦੀ ਹੈ । ਕੀਮਤ ਰੇਜ਼ ਸ਼ੁਰੂਆਤ ਕੀਮਤ ਦੇ ਫੀਸਦੀ ਵਾਂਗ ਘੱਟ ਤੋਂ ਵੱਧ ਵਿੱਚ ਅੰਤਰ ਹੈ ।","ਅਸਮਾਨ SOL ਰੇਜ਼ ਵੇਖਾਉਦਾ ਹੈ । 2% ਤੋਂ ਹੇਠਾਂ ਸਾਫ਼, 2% ਤੱਕ ਬੱਦਲਵਾਈ, 5% ਤੋਂ ਹੇਠੋਂ ਝੱਖੜ ।","ਕੇਵਲ ਪਿਛਲੇ ਕੀਮਤਾਂ ਹੀ ਹਨ । ਇਹ ਭਵਿੱਖਬਾਣੀ ਨਹੀਂ ਹੈ ।","ਸਭ ਕੀਮਤਾਂ","ਵਪਾਰਕ ਮਾਤਰਾ","ਪਿਛਲੇ ਦਿਨੋਂ ਦੁੱਗਣਾ ਵੱਧ ਹੈ।","ਨੈੱਟਵਰਕ ਸਰਗਰਮੀ","ਟਰਾਂਸੈਕਸ਼ਨ ਪ੍ਰਤੀ ਸਕਿੰਟ","ਸਲੋਟਾਂ ਪ੍ਰਤੀ ਸਕਿੰਟ","ਪੂਲ ਲੀਕਿਊਟੀ","ਬੋਟ ਨੈੱਟਵਰਕ ਸਰਗਰਮੀ ਵੇਖਾਉਦੇ ਹਨ । ਵਧੇਰੇ ਟਰਾਂਸੈਕਸ਼ਨ ਦਾ ਮਤਲਬ ਵਧੇਰੇ ਬੋਟ ਹਨ । ਤੇਜ਼ ਸਲੋਟਾਂ ਉਨ੍ਹਾਂ ਨੂੰ ਤੇਜ਼ ਹਿਲਾਉਂਦੇ ਹਨ ।","ਵੱਡੇ ਟਾਪੂਆਂ ਦਾ ਮਤਲਬ ਹੈ ਕਿ ਪੁਲ ਵਿੱਚ ਵਧੇਰੇ ਪੈਸਾ ਹੈ। ਸਭ ਤੋਂ ਵੱਧ ਰੁਝੇਵਿਆਂ ਵਾਲੇ ਵਪਾਰਕ ਘੰਟੇ ਵਧੇਰੇ ਪੈਸੇ ਦਿੰਦੇ ਹਨ।","ਇੱਕ ਖਾਲੀ ਥਾਂ ਇੱਕ ਬਲਾਕ ਜੋੜਨ ਦਾ ਮੌਕਾ ਹੈ। ਅੰਕ ਤਾਜ਼ਾ ਪੰਜ ਨਮੂਨੇ ਦਾ ਔਸਤ ਹੈ। ਵੋਟਾਂ ਨੂੰ ਛੱਡਿਆ ਗਿਆ ਹੈ।","ਝਲਕ ਤੁਹਾਡੀ ਗਤੀ ਨੂੰ ਕਦੇ ਨਹੀਂ ਬਦਲਦੀ ਹੈ ।","ਸਰਕਟ ਰੇਸ","ਨੈੱਟਵਰਕ ਚੈੱਕ ਕੀਤਾ ਜਾ ਰਿਹਾ ਹੈ...","ਨੈੱਟਵਰਕ ਡਾਟਾ ਉਪਲੱਬਧ ਨਹੀਂ ਹੈ । ਤੁਸੀਂ ਹਾਲੇ ਵੀ ਰੇਸ ਕਰ ਸਕਦੇ ਹੋ ।","ਚੈੱਕ ਕੀਤਾ","ਇੱਕ ਦੋਸਤ ਨੂੰ ਚੁਣੌਤੀ ਦਿਓ","ਆਪਣੇ ਸਕੋਰ ਅਤੇ ਇਹ ਕੋਰਸ ਨੂੰ ਇੱਕ ਦੋਸਤ ਨਾਲ ਸਾਂਝਾ ਕਰੋ । ਲਿੰਕ ਦੀ ਮਿਆਦ ਅੱਧ ਰਾਤ UTC ਉੱਤੇ ਖਤਮ ਹੁੰਦੀ ਹੈ ।","ਖਿਡਾਰੀ","ਇਹ ਚੁਣੌਤੀ ਖਤਮ ਹੋ ਗਈ ਹੈ ਜਾਂ ਕੋਰਸ ਮੇਲ ਨਹੀਂ ਹੈ ।","ਤੁਸੀਂ ਟੀਚਾ ਮਾਰਿਆ!","ਤੁਸੀਂ ਟੀਚਾ ਮਿਲਾਇਆ!","ਅੱਜ ਇਸ ਜੰਤਰ ਉੱਤੇ ਮੁਕੰਮਲ","ਰੋਜ਼ਾਨਾ ਚੁਣੌਤੀ","ਵਪਾਰ ਵਾਲੀਅਮ ਇੱਕ ਦਿਨ ਵਿੱਚ ਵਪਾਰ ਕੀਤਾ ਮੁੱਲ ਹੈ । ਲੀਕਿਊਟੀ ਪੁਲ ਵਿੱਚ ਰੱਖੇ ਮੁੱਲ ਹੈ, ਜਦੋਂ ਚੈੱਕ ਕੀਤਾ ਜਾਵੇ ।","ਦੋ ਰੇਖਾਵਾਂ ਦੀ ਤੁਲਨਾ","ਮੌਸਮComment","ਸੋਲਾਨਾ ਨੈੱਟਵਰਕ","ਰੇਸ ਦਿਨ","ਆਖਰੀ ਪੂਰਾ ਘੰਟਾ","ਬਾਜ਼ਾਰ ਮੌਸਮ ਲਈ ਘੜੀ ਨੂੰ ਦਬਾਓ","ਦੋ ਦਿਨਾਂ ਦੀ ਤੁਲਨਾ ਕਰਨ ਲਈ ਇੱਕੋ ਲਾਈਨ ਉੱਤੇ ਰਹੋ ।","ਇੱਕੋ ਸਕੇਲ","ਕੋਈ ਤਬਦੀਲੀ ਨਹੀਂ","ਮੌਜੂਦਾ ਸਲਾਟ","ਜਾਂਚ ਲਈ ਦਬਾਓ","ਚੁਣੀ ਘੰਟੇ ਲਈ ਕੀਮਤਾਂ","ਸੰਭਾਲੇ ਕੀਮਤਾਂ","ਇਸ ਸਰਕਟ ਬਾਰੇ ਹੋਰ"],"pl":["Pogoda na rynku","Tor Solana","Jasne niebo","Cloudy","Burze","SOL wahał się bardziej niż BTC.","BTC wahał się bardziej niż SOL.","Obie ceny wahały się jednakowo.","Szersze niż poprzedniego dnia.","Wąższy niż poprzedniego dnia.","Ten sam zakres co poprzedniego dnia.","Zmiana ceny","Przedział cenowy","Poprzednie 24 godziny","Ostatnie 24 godziny","Jak to odczytać","Każda linia zaczyna się od zera, a przedział cenowy to różnica między najniższą a najwyższą ceną jako procent ceny początkowej.","Niebo pokazuje zakres SOL.Pochmurno od 2% do poniżej 5%, burzowo od 5%.","Tylko ceny z przeszłości. To nie jest prognoza.","Wszystkie ceny zawierają VAT","Wolumen obrotu","Ponad dwukrotnie więcej niż poprzedniego dnia.","Aktywność sieciowa","Transakcje na sekundę","Sloty na sekundę","Płynność puli","Łodzie pokazują aktywność sieci. Więcej transakcji oznacza więcej łodzi, a szybsze sloty powodują, że poruszają się one szybciej.","Większe wyspy oznaczają więcej pieniędzy w puli. Najbardziej ruchliwe godziny handlowe powodują wzrost.","Slot to szansa na dodanie bloku. Liczby są średnią z pięciu ostatnich próbek, głosy są wykluczone.","Krajobraz nigdy nie zmienia twojej prędkości.","Wyścig na torze","Sprawdzanie sieci…","Dane sieciowe niedostępne. Nadal możesz ścigać się.","Checked at","Wyzwanie dla znajomego","Podziel się swoim wynikiem i tym kursem z przyjacielem. Link wygasa o północy UTC.","Wynik do pokonania","To wyzwanie się zakończyło lub kurs nie pasuje.","Pobiłeś cel!","Zgadliście cel!","Wyświetlaj więcej na tym urządzeniu dzisiaj","Codzienne wyzwanie","Wolumen obrotu to wartość obrotu w ciągu jednego dnia, a płynność to wartość przechowywana w puli po sprawdzeniu.","Porównaj dwie linie","Pogoda","Sieć Solana","Dzień wyścigu","Ostatnia ukończona godzina","Dotknij zegara dla Market Weather","Pozostań na tej samej linii, aby porównać dwa dni.","Ta sama skala","Bez zmian","Aktualne miejsce","Dotknij, aby sprawdzić","Ceny w wybranej godzinie","Zapisane ceny","Więcej o tym torze"],"pt":["Clima do mercado","Circuito de Solana","Céus claros","Nublado","Tempestades","O SOL balançou mais do que o BTC.","O BTC balançou mais do que o SOL.","Ambos os preços oscilaram igualmente.","Mais largo do que no dia anterior.","Mais estreito que no dia anterior.","Mesmo intervalo que no dia anterior.","Mudança de preço","Faixa de preços","24 horas anteriores","Últimas 24 horas","Como ler isto","A faixa de preço é a diferença entre o preço mais baixo e o mais alto, expressa como uma porcentagem do preço inicial.","O céu mostra a faixa de SOL: claro abaixo de 2%, nublado de 2% a menos de 5%, nublados de 5%.","Apenas preços passados. Isto não é uma previsão.","Ver todos os preços","Volume de negociação","Mais do dobro do dia anterior.","Atividade da rede","Transações por segundo","Slots por segundo","Liquidez do pool","Os barcos mostram a atividade da rede. Mais transações significam mais barcos, slots mais rápidos os movem mais rápido.","Ilhas maiores significam mais dinheiro no pool. As horas de negociação mais movimentadas colocam os impulsos.","Um slot é uma chance de adicionar um bloco. Os números são a média de cinco amostras recentes, excluindo votos.","O cenário nunca muda a sua velocidade.","Corra pelo circuito","A verificar a rede…","Dados de rede indisponíveis. Você ainda pode correr.","Checked at Rio de Janeiro","Desafie um amigo","Compartilhe sua pontuação e este curso com um amigo. O link expira à meia-noite UTC.","Pontuação para bater","Este desafio terminou ou o curso não corresponde.","Você bateu o alvo!","Você acertou o alvo!","Termina neste dispositivo hoje","O desafio diário","O volume de negociação é o valor negociado em um dia, a liquidez é o valor mantido no pool quando verificado.","Compare as duas linhas","Clima","Rede Solana","Dia da corrida","Última hora completada","Toque no relógio para o tempo do mercado","Fique na mesma linha para comparar dois dias.","Mesma escala","Sem alterações","Slot atual","Toque para inspecionar","Preços na hora selecionada","Preços salvos","Mais sobre este circuito"],"ro":["Vremea în Market","Circuitul Solana din California","Cer senin","Norosweather forecast","Furtuni cu trăsnete","SOL a oscilat mai mult decât BTC.","BTC a oscilat mai mult decât SOL.","Ambele prețuri au fluctuat în mod egal.","Mai largă decât în ziua precedentă.","Mai îngustă decât ziua precedentă.","Aceeași gamă ca și în ziua precedentă.","Modificarea prețului","Gama de prețuri","Ultimele 24 de ore","Ultimele 24 de ore","Cum se citește acest lucru","Fiecare linie începe de la zero, iar intervalul de preț este diferența dintre cel mai mic și cel mai mare ca procent din prețul de pornire.","Cerul arată gama SOL: senin de la 2% până la sub 5%, înnorat de la 5% până la peste 5%, furtunos de la 10%.","Acestea sunt doar prețurile anterioare. Aceasta nu este o prognoză.","Toate prețurile sunt afișate","Volumul de tranzacționare","Mai mult decat dublu fata de ziua precedenta.","Activitate în rețea","Tranzacții pe secundă","Sloturi pe secundă","Lichiditatea pool-ului","Bărcile arată activitatea rețelei. Mai multe tranzacții înseamnă mai multe bărci, iar sloturile mai rapide le mută mai repede.","Insulele mai mari înseamnă mai mulți bani în fond.Cele mai aglomerate ore de tranzacționare plasează impulsurile.","Un slot este o șansă de a adăuga un bloc. Numerele sunt media a cinci mostre recente.","Peisajul nu-ți schimbă niciodată viteza.","Cursa pe circuit","Se verifică rețeaua…","Datele de reţea nu sunt disponibile. Puteţi încă să concuraţi.","Verificat la","Provoacă un prieten","Distribuie scorul și acest curs unui prieten. Link-ul expiră la miezul nopții UTC.","Scor pentru a bate","Această provocare s-a încheiat sau cursul nu se potrivește.","Ai lovit ţinta!","Ai atins ţinta!","Termină pe acest dispozitiv astăzi","Provocarea de zi cu zi","Volumul de tranzacționare este valoarea tranzacționată într-o zi, iar lichiditatea este valoarea deținută în pool atunci când este verificată.","Compară cele două linii","Vremea","Rețeaua Solana","Ziua cursei","Ultima oră finalizată","Atingeți ceasul pentru Market Weather","Rămâneți pe aceeași linie pentru a compara două zile.","Aceeași scară","Nicio modificare","Slotul curent","Apăsați pentru a inspecta","Prețuri la ora selectată","Prețuri salvate","Mai multe despre acest circuit"],"ru":["Погода на рынке","Солана","Ясное небо","Облачно","Грозы","SOL качнулся больше, чем BTC.","BTC качался больше, чем SOL.","Обе цены колебались одинаково.","Более широкий, чем в предыдущий день.","Узкая, чем в предыдущий день.","Диапазон такой же, как и в предыдущий день.","Изменение цен","Диапазон цен","Предыдущие 24 часа","Последние 24 часа","Как читать это","Каждая линия начинается с нуля. Диапазон цен - это разрыв от низкой до высокой цены в процентах от начальной цены.","Небо показывает диапазон SOL. Ясно ниже 2%, облачно от 2% до ниже 5%, бурно от 5%.","Только прошлые цены. Это не прогноз.","Все цены","Объем торговли","Более чем в два раза больше, чем в предыдущий день.","Сетевая деятельность","Количество транзакций в секунду","Слоты в секунду","Ликвидность пулов","Больше транзакций означает больше лодок. Быстрее слоты двигать их быстрее.","Большие острова означают больше денег в бассейне. Наиболее загруженные часы торговли места подъемов.","Слот - это шанс добавить блок. Числа усредняются по пяти последним образцам. Голосование исключается.","Природа никогда не меняет вашу скорость.","Гонка на трассе","Проверка сети…","Данные сети недоступны. Вы все еще можете участвовать в гонке.","Проверено в","Вызов другу","Поделитесь своим результатом и этим курсом с другом. Ссылка истекает в полночь UTC.","Счёт, чтобы победить","Этот вызов закончился или курс не соответствует.","Ты попал в цель!","Вы попали в цель!","Завершается на этом устройстве сегодня","Ежедневный вызов","Объем торгов – это стоимость, которая была продана за один день. Ликвидность – это стоимости, хранящиеся в пуле при проверке.","Сравните две линии","Погода","Солана","День гонки","Последний завершенный час","Нажмите на часы для получения информации о погоде на рынке","Оставайтесь на одной линии, чтобы сравнить два дня.","Та же шкала","Без изменений","Текущее время","Нажмите, чтобы проверить","Цены в выбранное время","Сохраненные цены","Подробнее об этом маршруте"],"sl":["Vreme na trgu","Solana Circuit (razpon)","Jasno nebo","Oblačnoweather forecast","nevihte","SOL je zavil več kot BTC.","BTC je nihalo bolj kot SOL.","Obe ceni sta se gibali enako.","Širši kot prejšnji dan.","Ožji kot prejšnji dan.","Enako kot prejšnji dan.","Sprememba cene","Razpon cen","Prejšnjih 24 ur","Zadnjih 24 ur","Kako brati to","Vsaka vrstica se začne pri ničli, cenovni razpon pa je razlika od najnižje do najvišje cene v odstotkih od začetne cene.","Nebo prikazuje razpon SOL: jasno od 2% do pod 5%, oblačno od 2 % do pod 10%, nevihta od 10%.","Samo pretekle cene. To ni napoved.","Vse cene so z DDV","Obseg trgovanja","Več kot dvakrat več kot prejšnji dan.","Dejavnost v omrežju","Transakcij na sekundo","Reže na sekundo","Likvidnost združenja","Čolni kažejo dejavnost omrežja. Več transakcij pomeni več čolnov, hitrejši sloti pa jih premikajo hitreje.","Večji otoki pomenijo več denarja v bazenu, najbolj zasedeni časi trgovanja pa pomenijo povečanje.","Vmesnik je priložnost za dodajanje bloka. Številke so povprečje petih nedavnih vzorcev, glasovi niso vključeni.","Pokrajina nikoli ne spremeni hitrosti.","Dirka po krogu","Preverjam omrežje …","Podatki omrežja niso na voljo, še vedno lahko dirkate.","Preverjeno na","Izzovite prijatelja","Povezava poteče ob polnoči UTC.Delite svoj rezultat in to igrišče s prijateljem.","Ocena za premagovanje","Ta izziv se je končal ali pa se tečaj ne ujema.","Zadel si tarčo!","Zadel si tarčo!","Zaključki na tej napravi danes","Dnevni izziv 2","Obseg trgovanja je vrednost, s katero se trguje v enem dnevu, Likvidnost pa je vrednost, ki jo ima pool, ko je preverjen.","Primerjajte dve črti","Vreme","Omrežje Solana","Dan dirke","Zadnja končana ura","Dotaknite se uro za Market Vreme","Če želite primerjati dva dneva, ostanite na isti črti.","Enako merilo","Brez sprememb","Trenutni slot","Tapnite za pregled","Cene na izbrani uri","Shranjene cene","Več o tem krožnem območju"],"sq":["Moti","Solana Circuit","Qielli i pastër","Me re","Stuhi me rrebesh","SOL u rrit më shumë se BTC.","BTC u rrit më shumë se SOL.","Të dy çmimet u rrëzuan në mënyrë të barabartë.","Më i gjerë se ditën e mëparshme.","Më e ngushtë se ditën e mëparshme.","E njëjta distancë si ditën e kaluar.","Ndryshimi i çmimit","Rrethi i çmimit","24 orë paraardhëse","24 orë të fundit","Si ta lexosh këtë","Çdo rresht fillon me zero. Rrethi i çmimit është hapësira nga më e ulta në më të lartë si përqindje e çmimit fillestar.","Qielli tregon rreze të diellit. I pastër nën 2%, i reshëm nga 2% në nën 5%, me stuhi nga 5%.","Kjo nuk është një parashikim.","Të gjitha çmimet","Volume Trading","Më shumë se dyfish ditën e kaluar.","Aktiviteti i rrjetit","Transaksionet për sekond","slot për sekond","Likviditeti i pool","Varkat tregojnë aktivitetin e rrjetit, më shumë transaksione do të thotë më shumë varka, slotet më të shpejta i lëvizin ato më shpejt.","Ishujt më të mëdhenj do të thotë më shumë para në fond, orërat më të zënë tregtare janë ato që japin rritjen.","Një slot është një shans për të shtuar një bllok. Numrat janë mesatarja e pesë mostrave të fundit. Votimet janë përjashtuar.","Peisazhi kurrë nuk e ndryshon shpejtësinë tënde.","Gara në qark","Duke kontrolluar rrjetin...","Të dhënat e rrjetit nuk janë në dispozicion. Mund të garon akoma.","Kontrolluar në","Sfidë një mik","Shpërnda rezultatin dhe këtë kurs me një mik. Lidhja skadohet në mesnatë UTC.","Pika për të mundur","Kjo sfidë ka përfunduar ose rruga nuk përputhet.","E godite objektivin!","E godite objektivin!","Mbaron sot në këtë pajisje","Sfida e përditshme","Vëllimi i tregtisë është vlera e tregtuar në një ditë. Likviditeti është vlera që mbahet në pool kur është kontrolluar.","Krahaso dy vija","Moti","Rrjeti Solana","Dita e garës","Ora e fundit e plotësuar","Prek orën për motin e tregut","Qëndro në të njëjtën linjë për të krahasuar dy ditë.","E njëjta shkallë","Asnjë ndryshim","slot aktual","Prek për të inspektuar","Çmimet në orën e zgjedhur","Çmime të ruajtura","Më shumë rreth këtij qarku"],"sr":["Време у тржишту","Солунски трактат","Јако небоweather forecast","облачноweather forecast","олује","SOL је скочио више него BTC.","BTC swung more than SOL.","Оба су се сматрала једнаким.","То је било више него претходне године.","То је било више него претходне године.","Исти резултат као и претходног дана.","Промена цене","Цена","Претходних 24 сата","Последњих 24 сата","Како да читам ово","Свака линија почиње на нули. Распон цене је разлика од најниже до највеће као проценат почетне цене.","Небо показује опсег СОЛ- а. Јако испод 2%, облачно од 2% до испод 5%, олује од 5%.","Само прошле цене. Ово није предвиђање.","Све цене","Обим трговине","Више од дупло претходног дана.","Мрежна активност","Трансакции по секунди","Зарези у секунди","Ликвидност","Бродови показују активност мреже. Више трансакција значи више бродова. Бржи слотови их крећу брже.","Већа острва значи више новца у басену.","Прозор је прилика да се дода блок. Бројеви су просечни из пет недавно узетих примерака. Гласање је искључено.","Пејзаж никада не мења брзину.","Трка по кругу","Провера мреже…","Подаци о мрежи нису доступни. И даље можете да се такмичите.","Проверено на","изазивај пријатеља","Поделите свој резултат и ово поље са пријатељем. Линк истече у поноћ по локалном времену.","Резултат за победити","Овај изазов је завршен или курс не одговара.","Поразио си мету!","Погодио си мету!","Завршава на овом уређају данас","Дневни изазов","Обем трговине је вредност којом се тргује у једном дану. Ликвидност је вредност која се држи у базу када је проверено.","Упореди две линије","Време","Солана мрежа","Дан трка","Последњи завршени сат","Додирни сат за време на тржишту","Останите на истој линији да упоредите два дана.","Исти размера","Без промена","Текући слот","Додирни да провериш","Цене у изабраном часу","Сачуване цене","Више о овом кругу"],"ta":["சந்தை வானிலை","சோலானா மின்சுற்று","தெளிவான வானம்","மேகமூட்டம்","இடி மின்னல்","SOL BTC ஐ விட அதிகமாக சுழன்றது.","SOL ஐ விட அதிகமாக BTC சுழன்றது.","இரண்டும் ஒரே அளவில் அமைந்துள்ளன.","முன்னைய நாளை விட விரிவான.","முந்தைய நாளை விட நெருக்கமான.","முந்தைய நாள் போலவே.","விலை மாற்றம்","விலை வரம்பு","முந்தைய 24 மணிநேரம்","கடைசி 24 மணிநேரம்","இதை எப்படி வாசிக்கலாம்","ஒவ்வொரு வரிகளும் பூஜ்யத்திலிருந்து தொடங்கும். விலை வரம்பு என்பது குறைந்த முதல் அதிகமான விலை வரையிலான இடைவெளியைத் தரும். இது ஆரம்ப விலையின் ஒரு சதவிகிதமாகும்.","வானம் SOL அளவை காட்டுகிறது. 2% கீழ் தெளிவாக உள்ளது, 2% மேகமூட்டம் 5% கீழே, 5% மழைக்காற்று.","கடந்த விலைகள் மட்டுமே. இது ஒரு எதிர்பார்ப்பு அல்ல.","அனைத்து விலைகள்","வர்த்தக அளவு","முந்தைய நாள் இரட்டிப்பு.","பிணைய செயல்பாடு","நொடிக்கு செயல்பாடுகள்","நொடிக்கு இடங்கள்","பல்கலைக்கழக நிதி","பாய்கள் வலைப்பின்னல் செயல்பாட்டை காட்டுகின்றன. அதிகமான பரிமாற்றங்கள் அதிகமான பாய்களைக் குறிக்கும். வேகமான இடங்கள் அவற்றை வேகமாக நகர்த்துகின்றன.","பெரிய தீவுகள் அதிக பணம் என்று பொருள். மிகவும் வேலை நிறைந்த வர்த்தக மணி நேரம் இடங்கள் அதிகரிப்புகள்.","ஒரு இடம் ஒரு குவியலை சேர்க்க ஒரு வாய்ப்பாகும். எண்கள் சமீபத்திய ஐந்து மாதிரிகளின் சராசரி. வாக்குகள் தவிர்க்கப்படும்.","இந்த சூழல் உங்கள் வேகம் மாற்ற முடியாது.","சுற்றுப் போட்டி","பிணையத்தை சரிபார்க்கிறது...","பிணையத் தகவல் கிடைக்கவில்லை. நீங்கள் இன்னும் போட்டியிடலாம்.","சரிபார்க்கப்பட்டது","நண்பனை சவால் விடு","உங்கள் மதிப்பெண் மற்றும் இந்த விளையாட்டரங்கை நண்பருடன் பகிர்ந்து கொள்ளவும். இணைப்பு UTC நள்ளிரவில் காலாவதியாகும்.","வெற்றி பெறுவதற்கு மதிப்பெண்","இந்த சவால் முடிந்துவிட்டது அல்லது பயிற்சி முறை பொருந்தவில்லை.","நீங்கள் இலக்கை வென்றது!","நீங்கள் இலக்கு பொருந்துகிறது!","இந்த சாதனத்தில் இன்று முடிகிறது","தினசரி சவால்கள்","வர்த்தக அளவு என்பது ஒரு நாளில் வர்த்தகப்படுத்தப்பட்ட மதிப்பு. ஈரப்பதம் என்பது தேர்ந்தெடுக்கப்பட்ட போது பல்லில் வைக்கப்பட்டுள்ள மதிப்பு.","இரண்டு கோடுகளையும் ஒப்பிடு","வானிலைComment","சோலானா வலைப்பின்னல்","போட்டி நாள்","கடைசியாக முடிக்கப்பட்ட மணி","சந்தை வானிலைக்கான கடிகாரத்தைத் தட்டவும்","இரண்டு நாட்கள் ஒப்பிட அதே வரிசை மீது தங்க.","அதே அளவு","மாற்றம் இல்லை","தற்போதைய இடம்","சோதிக்கத் தட்டவும்","தேர்ந்தெடுக்கப்பட்ட மணியில் விலைகள்","சேமிக்கப்பட்ட விலைகள்","இந்த மின்சுற்று பற்றி மேலும்"],"te":["మార్కెట్ వాతావరణముComment","సోలానా సర్కిట్","ఖాళీగా ఉన్న ఆకాశముweather condition","మెరుపులు","తుఫానులుweather forecast","SOL BTC కంటే ఎక్కువగా స్థిరపడింది.","BTC swung more than SOL.","రెండు ధరలు సమానంగా ఊగాయి.","ఇది గత సంవత్సరం కంటే ఎక్కువ.","ఇది గత సంవత్సరం కంటే ఎక్కువ.","అదే గతంలో కూడా జరిగింది.","ధర మార్పు","ధర పరిధి","మునుపటి 24 గంటలు","చివరి 24 గంటలు","ఎలా చదవండి","ప్రతి వరుస శూన్యము నుండి ప్రారంభమవుతుంది. ధర పరిధి ప్రారంభ ధర యొక్క శాతం వలె తక్కువ నుండి అధికమునకు ఉన్న దూరము.","SOL పరిధిని ఆకాశం చూపిస్తుంది. 2% కంటే తక్కువగా పారదృశ్యం, 2% నుండి 5% కన్నా తక్కువ మెరుపులు, 5% నుండి తుఫాను.","గత ధరలు మాత్రమే. ఇది ఒక అంచనా కాదు.","అన్ని ధరలు","ట్రేడింగ్ వోల్టేజ్","గత రోజు కంటే రెట్టింపు.","నెట్వర్‍క్ క్రియాశీలతName","సెకనుకు లావాదేవీలు","సెకనుకు స్థలాలు","ద్ర‌వ్యోల్బ‌ణం","బోట్లు నెట్వర్క్ క్రియాశీలతను చూపుతాయి. ఎక్కువ లావాదేవీలు అంటే ఎక్కువ బోట్లు. వేగవంతమైన స్లోట్లు వాటిని వేగంగా కదుపుతాయి.","పెద్ద దీవులు అంటే ఎక్కువ డబ్బు ఉండటం.","ఒక స్లోట్ ఒక బ్లాక్ జతచేయుటకు అవకాశము. సంఖ్యలు ఐదు తాజా నమూనాల సగటు. ఓట్లు తొలగించబడినవి.","రంగురంగుల మీ వేగం ఎప్పుడూ మార్చబడుతుంది.","సర్కిల్ రేస్","నెట్వర్క్ పరిశీలిస్తోంది...","నెట్వర్క్ దత్తాంశం అందుబాటులో లేదు. మీరు ఇంకా రేసు చేయవచ్చు.","ఈ రోజున చెక్ చేయబడింది","స్నేహితుని సవాలుచేయుము","మీ స్కోరును మరియు ఈ కర్సును ఒక స్నేహితునితో పంచుకోండి. లింకు మధ్యరాత్రి UTCన ముగుస్తుంది.","బెట్ చేయుటకు స్కోరు","ఈ సవాలు ముగిసింది లేదా కోర్సు సరిపోలేదు.","మీరు లక్ష్యాన్ని బౌట్!","మీరు లక్ష్యాన్ని మ్యాచ్!","ఈ పరికరమునందు నేడు ముగుస్తుంది","రోజువారీ సవాలు","ట్రేడింగ్ వాల్యూమ్ ఒక రోజులో ట్రేడ్ చేసిన విలువ. ద్రవ్యోల్బణం చెక్ చేయబడినప్పుడు పూల్ లో ఉంచిన విలువ","రెండు వరుసలను పోల్చుము","వాతావరణముComment","సొలానా నెట్వర్‍క్","రేసు రోజు","చివరిగా పూర్తయిన గంట","మార్కెట్ వాతావరణము కొరకు గడియారాన్ని టచ్ చేయుము","రెండు రోజుల పోల్చడానికి అదే లైన్ లో ఉండండి.","అదే పరిమాణం","మార్పు లేదు","ప్రస్తుత స్థలం","పరిశీలించుటకు క్లిక్ చేయుము","ఎంపికచేసిన గంటలో ధరలు","దాచిన ధరలు","ఈ సర్కిట్ గురించి మరింత"],"th":["สถานะของตลาด","วงจร Solana","ท้องฟ้าแจ่มใส","ฝนตก","พายุฟ้าผ่าweather condition","SOL ปรับตัวสูงกว่า BTC","BTC ปรับตัวขึ้นมากกว่า SOL","มันก็เหมือนกัน","กว้างกว่าวันก่อน","มันแคบกว่าวันก่อน","ระยะเดียวกับวันก่อน","เปลี่ยนราคา","ช่วงราคา","24 ชั่วโมงก่อนหน้านี้","24 ชั่วโมงที่ผ่านมา","ฉันจะอ่านมันยังไงดี","ทุกๆแถวจะเริ่มต้นที่ศูนย์ ช่วงราคาคือความแตกต่างระหว่างราคาต่ำสุดถึงสูงสุดเป็นเปอร์เซ็นต์ของราคาเริ่มต้น","ท้องฟ้าแสดงให้เห็นว่า ความชื้นในช่วง SOL บริสุทธิ์ต่ำกว่า2% มีเมฆจาก2% ถึงต่ำกว่า5% มีพายุจาก5%","นี่เป็นราคาในอดีตเท่านั้น ไม่ใช่การคาดการณ์","ทั้งหมด","ปริมาณการซื้อขาย","มากกว่าสองเท่าของวันก่อน","กิจกรรมของเครือข่าย","จำนวนทราชันในแต่ละวินาที","ช่องโหว่ต่อวินาที","ความเป็นเงินสดของกองทุน","เรือแสดงให้เห็นกิจกรรมของเครือข่าย มากขึ้นเท่ากับเรือมากขึ้น เร็วขึ้นแถวที่พวกเขาเคลื่อนไหวเร็วขึ้น","เกาะใหญ่กว่าหมายถึงเงินในสระมากขึ้น เวลาที่นักลงทุนหนาแน่นที่สุด","ช่องว่างคือโอกาสที่จะเพิ่มบล็อก ตัวเลขเป็นค่าเฉลี่ยของห้าตัวอย่างล่าสุด ไม่มีคะแนนเสียง","ภูมิทัศน์ไม่เคยเปลี่ยนความเร็วของคุณ","แข่งขันบนเส้นทาง","กำลังตรวจสอบเครือข่าย...","ข้อมูลเครือข่ายไม่สามารถใช้ได้ คุณยังสามารถแข่งขันได้","ตรวจสอบเมื่อ","ท้าเพื่อน","แบ่งปันคะแนนและสนามนี้กับเพื่อนของคุณ ลิงก์หมดอายุในเวลาเที่ยงคืนตามเวลา UTC","คะแนนที่ต้องการชนะ","การท้าชิงนี้จบลงแล้ว หรือว่าสนามไม่ตรงกับที่ตั้ง","นายยิงเป้าหมายได้!","นายยิงเป้าหมายได้","เสร็จสิ้นในวันนี้","ความท้าทายประจำวัน","ปริมาณการซื้อขายคือมูลค่าที่ซื้อขายในหนึ่งวัน ความคล่องตัวคือมูลค่าของกองทุนเมื่อมีการเลือก","เปรียบเทียบสองเส้น","สภาพอากาศ","เครือข่าย Solana","วันแข่ง","ชั่วโมงที่เสร็จสมบูรณ์ล่าสุด","กดนาฬิกาเพื่อดูสภาพอากาศ","อยู่บนเส้นเดียวกัน เพื่อเปรียบเทียบสองวัน","ขนาดเดียวกัน","ไม่มีการเปลี่ยนแปลง","ช่องที่ใช้อยู่","คลิกเพื่อตรวจสอบ","ค่าในชั่วโมงที่เลือกไว้","ค่าที่บันทึกไว้","เพิ่มเติมเกี่ยวกับวงจรนี้"],"tr":["Pazar Hava Durumu","Solana Çemberi","Gökyüzü açık.","Bulutluweather forecast","Gök gürültüsüweather condition","SOL BTC'den daha fazla dalgalandı.","BTC SOL'dan daha fazla dalgalandı.","Her iki fiyat da eşit derecede dalgalandı.","Bir önceki güne göre daha geniş.","Bir önceki güne göre daha dar.","Bir önceki günle aynı mesafede.","Fiyatları değiştirin","Fiyatları","Önceki 24 saat","Son 24 saat","Bunu nasıl okuyacağım?","Her satır sıfırdan başlar. Fiyat aralığı, başlangıç fiyatının yüzdesi olarak en düşükten en yükseke olan farktır.","Gökyüzü güneş ışınlarının oranı açık %2'nin altında, bulutlu %2'den %5'in altına, fırtınalı %5'ten aşağı.","Bu bir tahmin değil.","Tüm fiyatlar","Ticaret hacmi","Bir önceki günün iki katı.","Ağ faaliyeti","Saniyedeki işlemler","Saniyedeki slotlar","Havuz likiditesi","Tekneler ağ aktivitesini gösteriyor, daha fazla işlem daha fazla tekne demektir, daha hızlı slotlar daha hızlı hareket ediyor.","Daha büyük adalar daha fazla para demektir. en yoğun ticaret saatleri bu artışı sağlar.","Bir slot bir blok eklemek için bir şanstır. Numaralar son beş örnekten alınmıştır. Oylama hariç.","Manzara hızınızı hiç değiştirmez.","Pist yarışı","Ağı kontrol ediyorum…","Ağ verileri mevcut değil.","Kontrol edildi","Bir arkadaşı meydan oku","Puanınızı ve bu kursu bir arkadaşınızla paylaşın. Bu bağlantı UTC gece yarısı sona erer.","Maç skoru","Bu zorluk bitmiş veya kurs uyumlu değil.","Hedefe vurdun!","Hedefi vurdun!","Bu aygıtta bugün bitecek.","Günlük zorluk","Ticaret hacmi bir günde ticaret yapılan değerdir. Likvidite, kontrol edildiğinde havuzda tutulan değerdir.","İki çizgiyi karşılaştır","Hava durumu","Solana ağı","Yarış günü","Son tamamlanan saat","Pazar hava durumu için saati dokun","İki günü karşılaştırmak için aynı çizgide kalın.","Aynı ölçek","Değişmedi","Mevcut slot","Kontrol etmek için dokun","Seçilen saatteki fiyatlar","Sağlanmış fiyatlar","Bu devre hakkında daha fazla bilgi"],"uk":["Погода на ринку","Електрична схема Solana","Чисте небоweather condition","Хмарноweather forecast","Громова буряweather condition","SOL похитнувся більше, ніж BTC.","BTC стрімко зростає, а SOL знижується.","Обидві ціни коливалися однаково.","Ширше, чем вчера.","Вузьше, ніж попереднього дня.","Такий же діапазон, як і вчора.","Зміна ціни","Діапазон цін","Попередні 24 години","Останні 24 години","Як це читати","Кожен рядок починається з нуля. Діапазон цін — це відстань від найнижчої до найвищої ціни у відсотках від початкової ціни.","На небі показано діапазон SOL. Безхмарно менше ніж 2%, хмарно від 2% до менше ніж, ніж 5%, буря від 5%.","Лише минулі ціни. Це не прогноз.","Всі ціни","Обсяг торгівлі","Более чем в два раза больше, чем вчера.","Активність мережі","Операцій за секунду","Гнізда на секунду","Пул ліквідності","Човни показують діяльність мережі. Чим більше транзакцій, тим більше човнів. Швидші слоти пересують їх швидше.","Чим більші острови, тим більше грошей у басейні. Найактивніші години торгівлі - це час підвищення.","Гніздо — це можливість додати блок. Середнє значення числа п’ яти останніх зразків. Голосування не враховується.","Пейзаж ніколи не змінює швидкість.","Перегони на трасі","Перевірка мережі…","Дані мережі недоступні. Ви все ще можете брати участь у перегонах.","Перевірено","Викликати друга","Поділитися своїм рахунком і цією грою з другом. Термін дії посилання закінчується о північі за місцевим часом.","Оцінка до поразки","Цей виклик завершено або майданчик не відповідає.","Ти влучила в ціль!","Ти влучила в ціль!","Закінчується на цьому пристрої сьогодні","Щоденний виклик","Обсяг торгівлі — це значення, яке було обмінено за один день. Ліквідність — це цінність, що зберігається у пулі, якщо позначено цей пункт.","Порівняти дві прямі","Погода","Мережа Solana","День гонки","Остання завершена година","Натисніть годинник для погоди на ринку","Залишайтеся на одній лінії, щоб порівняти два дні.","Того ж масштабу","Без змін","Поточний слот","Натисніть, щоб перевірити","Ціни за вибраний час","Збережені ціни","Докладніше про цю схему"],"ur":["موسم بازار","سولانا سرکٹ","صاف آسمان","بادل","طوفان","SOL BTC سے زیادہ سوڑ.","SOL سے زیادہ BTC سوڑ.","دونوں قیمتیں برابر اڑتی ہوئی ہیں.","پچھلے دن سے وسیع.","پچھلے دن سے تنگ.","گزشتہ دن کے طور پر ایک ہی حد.","قيمتوں میں تبدیلی","قیمت","اگلے 24 گھنٹے","آخری 24 گھنٹے","اس کو کیسے پڑھا جا سکتا ہے","هر لائن صفر سے شروع ہوتی ہے قيمتي حد شروع قيمت کے فیصد کے طور پر کم سے زیادہ فرق کي قيمتي حد هے","آسمان سول رينج کي نما ن کر تا هے صاف 2% سے کم ، بادل دار 2%سے 5% تک ، طوفاني 5% سے","صرف ماضی کی قیمتیں یہ ایک پیشن گوئی نہیں ہے.","تمام قیمتیں","تجارتي حجم","پہلے دن دوگنا سے زیادہ.","نیٹ ورک سرگرمی","معاملات پر سیکنڈ","سلیٹس پر سیکنڈ","پول شفافيت","کشتيوں نے نیٹ ورک فعاليت کي نما ن کي هيں ۔ زیادہ تر ترا نسيکشن کا مطلب زیادہ کشتياں هے ۔ تيز سلیٹس انکو تيز تر منتقل کر تے هيں","بڑے جزائر کے معنی پول میں زیادہ پیسے ہیں.","سيلٹ بلاک شامل کر نے کا موقع هے نمبرس پا ن حالي نمونوں کا اوسط هے ووٹ خارج هے","منظر عام آپ کی رفتار کبھی نہیں بدلتا.","سرکٹ کي ريس","نیٹ ورک چیک کررہا ہے...","نیٹ ورک کا اعدادوشمار موجود نہیں آپ ابھی بھی ريسنگ کر سکتے هيں","چکا ہوا","دوست کو چيلنج کريں","آپ کا سکور اور اس کورس کو دوست کے ساتھ شیئر کريں. لينک نيپے UTC ميں ختم هے گا","سکو ريں جو بٹنا چا هيے","اس چيلنج کا خاتمہ ہو چکا هے يا کو ر مراد نہیں هے","تم نے ہدف کو مارا!","تم نے ہدف سے مل گیا!","آج اس ڈیوائس پر ختم ہوتا ہے","روزانہ چيلنج","تجارتي حجم ایک دن میں تجارتي قيمت ہے. شفافيت پول میں محفوظ قيمت ہے جب چيک کیا جاتا ہے.","دو لائيں کا موازنہ کريں","موسم","سولانا نیٹ ورک","ريسنگ دن","آخری مکملہ گھنٹہ","بازار موسم کے ليے گھڑي پر کلک کريں","دو دن کی موازنہ کے لئے ایک ہی لائن پر رہنا.","سا ئي پيکيج","کوئی تبدیلی نہیں","حالیہ سلاٹ","نگراني کے ليے کلک کريں","منتخب شدہ گھنٹے پر قیمتیں","محفوظ قیمتیں","اس سرکٹ کے متعلق اور زياده"],"vi":["Thời tiết thị trường","Mạng lưới Solana","Bầu trời trong xanh","Mây","Sấm sét","SOL biến động nhiều hơn BTC.","BTC biến động nhiều hơn SOL.","Cả hai giá đều dao động ngang nhau.","Nở rộng hơn ngày trước.","Chật hơn ngày trước.","Tầm hoạt động như ngày trước.","Thay đổi giá","Phạm vi giá","24 giờ trước","24 giờ qua","Làm sao để đọc được","Mỗi hàng bắt đầu từ 0. Dải giá là khoảng cách từ thấp đến cao bằng phần trăm của giá khởi đầu.","Bầu trời cho thấy khoảng cách SOL. rõ ràng dưới 2%, mây từ 2% đến dưới 5%, bão từ 5%.","Chỉ giá trong quá khứ, không phải dự đoán.","Tất cả giá","Khối lượng giao dịch","Gấp đôi so với ngày trước.","Hoạt động mạng","Giao dịch mỗi giây","Khoảng trống mỗi giây","Tổng tiền lưu động","Các con thuyền cho thấy hoạt động mạng, nhiều giao dịch hơn có nghĩa là nhiều tàu hơn, các khe cắm nhanh hơn sẽ di chuyển chúng nhanh hơn.","Đảo lớn hơn có nghĩa là có nhiều tiền hơn trong hồ bơi.","Một khe là cơ hội để thêm một khối. Số trung bình của năm mẫu gần đây. Không tính phiếu bầu.","Cảnh quan không bao giờ thay đổi tốc độ của anh.","Đua vòng quanh đường đua","Đang kiểm tra mạng...","Dữ liệu mạng không có sẵn. Bạn vẫn có thể đua.","Kiểm tra tại","Thách thức bạn","Chia sẻ điểm số và sân chơi này với bạn. Liên kết hết hạn lúc nửa đêm UTC.","Điểm số để đánh bại","Thử thách này đã kết thúc hoặc đường đi không phù hợp.","Anh đánh trúng mục tiêu rồi!","Anh đã trúng mục tiêu!","Kết thúc trên thiết bị này hôm nay","Thử thách hàng ngày","Khối lượng giao dịch là giá trị được giao dịch trong một ngày. Lượng tiền lưu động là giá trị giữ trong quỹ khi bật.","So sánh hai đường","Thời tiết","Mạng Solana","Ngày đua","Thời gian hoàn thành gần đây nhất","Nhấn đồng hồ để xem thời tiết thị trường","Ở lại cùng một đường để so sánh hai ngày.","Cùng kích thước","Không thay đổi","Hồ sơ hiện tại","Nhấn để kiểm tra","Giá tại giờ đã chọn","Giá đã lưu","Thêm về mạch này"],"yo":["Àwọn Ìjánu-ìsún","Àwọn Ìjánu-ìsún Solana","Àwọn ìsàlẹ̀-ilà àìdájú","Àwọn àwọ́","Àwọn Ìjáde","SOL swung diẹ sii ju BTC.","BTC swung diẹ sii ju SOL.","Awọn idiyele mejeeji pọ si ni kanna.","Tí o jú ọjọ́ tí a tì kọ̀ọ̀kan lọ.","Tí o tí ìgbá tí a tì kọ́.","Àwọn ìjánu-ìsún","Àwọn ìyipadà àwọn àwọn ààyè-iṣẹ́","Àwọn ìpelé owò","Àwọn àkójọpọ̀-ìwé àwọn ìṣàfarawé","Àwọn ààyè-iṣẹ́ ìtàn","Bii o ṣe le ka yi","Àtòjọ-ẹ̀yàn kọ̀ǹpútà fún àwọn ààyè-iṣẹ́ ní pàtó. Àwọn ìpele àwọn owó ní àwọn àwọn àgbékalẹ̀ láti ìsàlẹ̀ sí ìsàlọ́lẹ̀ bí àwọn ìpéwọ̀n àwọn owò ìṣàfihàn.","Àwọn ààyè-iṣẹ́ àwọn ààn SOL. Òkù ní àwọn ìsàlẹ̀-ilà ìsàgbègbè 2%, àwọn àwọ̀ kọ̀ọ̀kan láti 2% sí àwọn ìpàlẹ̀ 5%, àwọn ìjádà láti 5%.","Àwọn àwọn ìtàn lọ́wọ́lọ́wọ́. Kò jẹ́ ìṣàfarawé.","Gbogbo àwọn ìtàn","Àwọn Ìgúnrégé","O jú ọjọ́ tí a tì kọ́ lọ.","Àwọn Ìṣàmúlò-ètò Rẹ́ẹ̀tì","Àwọn ìṣàmúlò-ètò nínú àkókò","Àwọn ààyè-iṣẹ́ nínú ìṣísẹ̀ kan","Àwọn àwọn ìṣàmúlò-ètò","Àwọn bótì náà ń ṣàfihàn ìṣàmúlò-ètò nẹ́tiwọọki. Àwọn iṣẹ́ ìṣàfarawégbèyè náá nínú àwọn bót̀ì náàn. Àwọn ààyè tí wọ́n jẹ́ láàyé jù lọ.","Àwọn inú okeere tí o jù jú nínú àwọn owó. Àwọn àkókò ìṣowo tí o jẹ́ àwọn àkòkò tí o fẹ́ gbé àwọn ìṣàfilọ́lẹ̀.","Àwọn ààyè-iṣẹ́ ní àwọn ìṣàmúlò-ètò láti fi blókù kan sí. Àwọn àwọn àwọn ìtàn àwọn àànṣẹ́ tó kù. Àwọn ìṣámúló-ẹ̀yàn tí a fi pamọ́.","Àwọn ààyè-iṣẹ́ kò bá yipadà ìrànwọ́ rẹ̀.","Àwọn ààyè-iṣẹ́","Ń ṣayẹwo àtòjọ-ẹ̀yàn...","Àwọn àkóónú nẹ́tiwọọki kò wa. O lè ṣẹ̀dá.","Tí a Ṣàyẹwo ni","Àwọn ìrànwọ́","Fi àwọn ìtàn rẹ̀ àti àwọn ìṣàmúlò-ètò yìí pamọ́ sí àwọn òòró. Líǹkì náà tí ìpàdè nínú aago mẹ́tàláàrẹ̀ UTC.","Àwọn ìṣàmúlò-ètò","Àwọn ààyè-iṣẹ́ yìí tí pàtó tàbí àwọn ààn kò ní ìdáràn.","O ti ṣẹ́gun àwọn ààyè-iṣẹ́!","Ò páǹpọ̀lú àwọn ààyè-iṣẹ́!","Tí a bá fi àwọn ààtò yìí ṣẹ́","Àwọn àgbégbèré ọjọ́","Àwọn ìwọ̀n àwọn ìṣàmúlò-ètò nínú ọjọ́ kan nínù àwọn àwọn fálù. Àwọn àwọn ààyè-iṣẹ́ nínún àwọn àgbèwọlé nígbà tí a bá tẹ̀.","Àwọn àyọkà ìṣàfarawé","Àwọn Ìjánu-ìṣàmúlò-ètò","Àwọn Ìṣàmúlò-ètò","Àwọn ààyè-iṣẹ́","Àkóónú àìpẹ̀","Tẹ àkókò fún Ìjánu-ìsún","Lọ nínú àkàyìn náà láti bárà ìṣẹ̀dà meji.","Ìkéré Òkè","Kò ní ìyipada","Àwọn ààyè-iṣẹ́ lọ́wọ́lọ́wọ́","Tẹ̀ láti wo","Àwọn àwọn ìṣàmúlò-ètò nínú àkókò tí a yàn","Àwọn àwọn ìtàn tí a fi pamọ́","Diẹ̀ sii láti inú àwọn ìṣàfarawégbèsì yìí"],"zh":["市场天气","索拉納電路","天空晴朗","多云","雷暴","SOL的波动比BTC大。","BTC swung more than SOL.","两种价格的波动相等。","比前一天更宽。","比前一天更窄。","与前一天相同的范围。","价格变化","价格范围","前24小时","过去24小时","如何阅读此","每条线从零开始,价格范围是从低到高的差距,以起价的百分比表示。","天空显示的太阳光度范围。 清晰低于2 % , 云层从2%到5%以下,风暴从5%起。","仅以往价格,这不是预测。","所有价格","交易量","比前一天增加了一倍多。","网络活动","每秒交易量","每秒插槽","池内流动资金","船只显示网络活动。 更多的交易意味着更多的船只,更快的插槽将它们移动得更快。","更大的岛屿意味着更多的钱在池中。 最繁忙的交易时间放置提升。","一个插槽是添加一个块的机会。 数字是最近五个样本的平均值,投票不包括在内。","风景永远不会改变你的速度。","赛车电路","检查网络","网络数据不可用,您仍然可以比赛。","已核对","挑战一个朋友","与朋友分享您的分数和此课程。 链接于UTC午夜过期。","得分","此挑战已经结束或课程不匹配。","你击中了目标!","你们击中了目标！","今天在此设备上完成的任务","每日挑战","交易量是指一天内交易的价值。 流动性是指在检查时池中持有的价值。","比较两条线","天气","索拉納網絡","比赛日","最近完成的小时","点击时钟查看市场天气","保持在同一行上比较两天。","同一比额表","无变动","目前的时间间隔","点击以检查","选定小时的价格","保存价格","关于这条路线的更多信息"]};
const controlText={
 en:["Players", "Teacher", "Stars", "Bonus", "Points", "Close", "Minute race", "Two days. One lap. Three questions."],
 ms:["Pemain", "Guru", "Bintang", "Bonus", "Mata", "Tutup", "Lumba seminit", "Dua hari. Satu pusingan. Tiga soalan."],
 ar:["اللاعبون", "المعلّم", "النجوم", "مكافأة", "النقاط", "إغلاق", "سباق الدقيقة", "يومان. لفة واحدة. ثلاثة أسئلة."],
 es:["Jugadores", "Docente", "Estrellas", "Extra", "Puntos", "Cerrar", "Carrera de un minuto", "Dos días. Una vuelta. Tres preguntas."],
 pl:["Gracze", "Nauczyciel", "Gwiazdki", "Bonus", "Punkty", "Zamknij", "Minutowy wyścig", "Dwa dni. Jedno okrążenie. Trzy pytania."],
 pt:["Jogadores", "Professor", "Estrelas", "Bônus", "Pontos", "Fechar", "Corrida de um minuto", "Dois dias. Uma volta. Três perguntas."],
 uk:["Гравці", "Учитель", "Зірки", "Бонус", "Бали", "Закрити", "Хвилинні перегони", "Два дні. Одне коло. Три запитання."],
 nl:["Spelers", "Docent", "Sterren", "Bonus", "Punten", "Sluiten", "Minuutrace", "Twee dagen. Eén ronde. Drie vragen."],
 kk:["Ойыншылар", "Мұғалім", "Жұлдыздар", "Бонус", "Ұпай", "Жабу", "Бір минуттық жарыс", "Екі күн. Бір айналым. Үш сұрақ."],
 ru:["Игроки", "Учитель", "Звёзды", "Бонус", "Очки", "Закрыть", "Минутная гонка", "Два дня. Один круг. Три вопроса."],
 th:["ผู้เล่น", "ครู", "ดาว", "โบนัส", "คะแนน", "ปิด", "แข่งหนึ่งนาที", "สองวัน หนึ่งรอบ สามคำถาม"],
 vi:["Người chơi", "Giáo viên", "Sao", "Thưởng", "Điểm", "Đóng", "Đua một phút", "Hai ngày. Một vòng. Ba câu hỏi."],
 ja:["プレイヤー", "先生", "スター", "ボーナス", "得点", "閉じる", "1分レース", "2日分のデータ。1周、3問。"],
 zh:["玩家", "教师", "星星", "奖励", "得分", "关闭", "一分钟竞速", "两天的数据，一圈比赛，三个问题。"],
 ta:["வீரர்கள்", "ஆசிரியர்", "நட்சத்திரங்கள்", "போனஸ்", "புள்ளிகள்", "மூடு", "ஒரு நிமிடப் போட்டி", "இரண்டு நாட்கள். ஒரு சுற்று. மூன்று கேள்விகள்."],
 sr:["Играчи", "Наставник", "Звезде", "Бонус", "Поени", "Затвори", "Трка од минут", "Два дана. Један круг. Три питања."],
 hr:["Igrači", "Nastavnik", "Zvijezde", "Bonus", "Bodovi", "Zatvori", "Minutna utrka", "Dva dana. Jedan krug. Tri pitanja."],
 bs:["Igrači", "Nastavnik", "Zvijezde", "Bonus", "Bodovi", "Zatvori", "Minutna utrka", "Dva dana. Jedan krug. Tri pitanja."],
 sl:["Igralci", "Učitelj", "Zvezdice", "Bonus", "Točke", "Zapri", "Minutna dirka", "Dva dneva. En krog. Tri vprašanja."],
 mk:["Играчи", "Наставник", "Ѕвезди", "Бонус", "Поени", "Затвори", "Трка од една минута", "Два дена. Еден круг. Три прашања."],
 bg:["Играчи", "Учител", "Звезди", "Бонус", "Точки", "Затвори", "Минутно състезание", "Два дни. Една обиколка. Три въпроса."],
 sq:["Lojtarët", "Mësuesi", "Yje", "Bonus", "Pikë", "Mbyll", "Garë njëminutëshe", "Dy ditë. Një xhiro. Tri pyetje."],
 el:["Παίκτες", "Εκπαιδευτικός", "Αστέρια", "Μπόνους", "Πόντοι", "Κλείσιμο", "Αγώνας ενός λεπτού", "Δύο μέρες. Ένας γύρος. Τρεις ερωτήσεις."],
 ro:["Jucători", "Profesor", "Stele", "Bonus", "Puncte", "Închide", "Cursa de un minut", "Două zile. Un tur. Trei întrebări."],
 ko:["플레이어", "선생님", "별", "보너스", "점수", "닫기", "1분 레이스", "이틀간의 데이터로 한 바퀴, 문제 세 개."],
 de:["Spieler", "Lehrkraft", "Sterne", "Bonus", "Punkte", "Schließen", "Minutenrennen", "Zwei Tage. Eine Runde. Drei Fragen."],
 ga:["Imreoirí", "Múinteoir", "Réaltaí", "Bónas", "Pointí", "Dún", "Rás nóiméid", "Dhá lá. Babhta amháin. Trí cheist."],
 ka:["მოთამაშეები", "მასწავლებელი", "ვარსკვლავები", "ბონუსი", "ქულები", "დახურვა", "ერთწუთიანი რბოლა", "ორი დღე. ერთი წრე. სამი კითხვა."],
 tr:["Oyuncular", "Öğretmen", "Yıldızlar", "Bonus", "Puan", "Kapat", "Bir dakikalık yarış", "İki gün. Bir tur. Üç soru."],
 fr:["Joueurs", "Enseignant", "Étoiles", "Bonus", "Points", "Fermer", "Course minute", "Deux jours. Un tour. Trois questions."],
 hi:["खिलाड़ी", "शिक्षक", "सितारे", "बोनस", "अंक", "बंद करें", "एक मिनट की रेस", "दो दिन। एक चक्कर। तीन सवाल।"],
 bn:["খেলোয়াড়", "শিক্ষক", "তারা", "বোনাস", "পয়েন্ট", "বন্ধ করুন", "এক মিনিটের রেস", "দুই দিন। এক চক্কর। তিনটি প্রশ্ন।"],
 mr:["खेळाडू", "शिक्षक", "तारे", "बोनस", "गुण", "बंद करा", "एका मिनिटाची शर्यत", "दोन दिवस. एक फेरी. तीन प्रश्न."],
 te:["ఆటగాళ్లు", "ఉపాధ్యాయులు", "నక్షత్రాలు", "బోనస్", "పాయింట్లు", "మూసివేయి", "ఒక నిమిషం రేసు", "రెండు రోజులు. ఒక రౌండ్. మూడు ప్రశ్నలు."],
 pa:["ਖਿਡਾਰੀ", "ਅਧਿਆਪਕ", "ਤਾਰੇ", "ਬੋਨਸ", "ਅੰਕ", "ਬੰਦ ਕਰੋ", "ਇੱਕ ਮਿੰਟ ਦੀ ਦੌੜ", "ਦੋ ਦਿਨ। ਇੱਕ ਚੱਕਰ। ਤਿੰਨ ਸਵਾਲ।"],
 ur:["کھلاڑی", "استاد", "ستارے", "بونس", "پوائنٹس", "بند کریں", "ایک منٹ کی ریس", "دو دن۔ ایک چکر۔ تین سوال۔"],
 ha:["’Yan wasa", "Malami", "Taurari", "Kari", "Maki", "Rufe", "Gasar minti ɗaya", "Kwana biyu. Zagaye ɗaya. Tambayoyi uku."],
 yo:["Àwọn eléré", "Olùkọ́", "Ìràwọ̀", "Àfikún", "Àmì", "Pa á", "Ìdíje ìṣẹ́jú kan", "Ọjọ́ méjì. Ìyípo kan. Ìbéèrè mẹ́ta."],
 ig:["Ndị egwuregwu", "Onye nkuzi", "Kpakpando", "Mgbakwunye", "Akara", "Mechie", "Ọsọ otu nkeji", "Ụbọchị abụọ. Otu agba. Ajụjụ atọ."],
};
function localLine(s){
 if(prefs.lang==='en'||!s||!/[A-Za-z]/.test(s))return s;
 const control=controlText.en.indexOf(s);if(control>=0)return controlText[prefs.lang]?.[control]||s;
 if(typeof minuteWords!=='undefined'&&Object.hasOwn(minuteWords,s))return minuteWords[s][prefs.lang==='ms'?0:prefs.lang==='es'?1:2]||phrase(s);
 if(s==='Developer')return developerLabels[prefs.lang]||s;
 const wx=wxWords.indexOf(s);if(wx>=0)return wxTranslations[prefs.lang]?.[wx]||s;
 if(lapLabels[prefs.lang]){const i=s==='Race Recap'?0:s==='Race Again'?1:s==='Watch Again'?2:-1;if(i>=0)return lapLabels[prefs.lang][i]}
 const idx=battleKeys.indexOf(s);if(idx>=0)return battleLabels[prefs.lang]?.[idx]||s;
 if(Object.hasOwn(msCopy,s))return phrase(s);
 if(s.includes('https://')||s.includes('CoinGecko API')&&s.startsWith('Powered by')||s==='GeckoTerminal'||/^[A-Z2-9]{8}$/.test(s))return s;
 return s.replace(msParts,k=>phrase(k))
}
function sheetForLanguage(html){
 if(prefs.lang==='en')return html;
 const doc=new DOMParser().parseFromString(html,'text/html');
 doc.documentElement.lang=prefs.locale;doc.documentElement.dir=document.documentElement.dir;doc.title=localLine(doc.title);localizeNodes(doc.body);
 return '<!doctype html>'+doc.documentElement.outerHTML
}
// Keep the original text on each live node so a language swap preserves the
// current question, active audio, room tickets and progress.
const originals=new WeakMap();
function labelNode(n,attr=''){
 const s=attr?n.getAttribute(attr):n.nodeValue;
 if(!s)return;
 const prev=originals.get(n)?.[attr];
 const source=prev&&s===prev.shown?prev.source:s;
 const shown=localLine(source);
 if(shown===s)return;
 const record=originals.get(n)||{};record[attr]={source,shown};originals.set(n,record);
 if(attr)n.setAttribute(attr,shown);else n.nodeValue=shown
}
function localizeNodes(el){
 if(el.nodeType===3){labelNode(el);return}
 if(el.nodeType!==1||el.matches('style,script,[translate="no"]'))return;
 for(const attr of ['aria-label','title','alt','placeholder','aria-valuetext'])if(el.hasAttribute(attr))labelNode(el,attr);
 for(const n of el.childNodes)localizeNodes(n)
}
function initLanguage(){
 const main=document.querySelector('main');
 if(prefs.lang!=='en')localizeNodes(main);requestFit();
 new MutationObserver(records=>{
  if(prefs.lang==='en')return;
  for(const r of records){
   if(r.type==='childList'&&r.target.closest?.('#home,#map,#quiz,#launch')&&!r.target.closest('#pulse'))requestFit();
   if(r.type==='attributes')labelNode(r.target,r.attributeName);
   else if(r.type==='characterData')labelNode(r.target);
   else for(const n of r.addedNodes)localizeNodes(n)
  }
 }).observe(main,{childList:true,subtree:true,characterData:true,attributeFilter:['aria-label','title','placeholder','alt','aria-valuetext']})
}
function settingsBack(){
 const was=settingsFrom;previewSong=-1;settingsFrom='';pump();
 if(was==='paused'){phase='race';pause()}else home()
}
function settings(){
 settingsFrom=phase;let choice=phase==='paused'?(special?.kind==='giant'?7+special.giant:level+1):0;
 const slider=(key,name)=>'<label class="mixRow" for="mix'+key+'"><span>'+name+'</span><input id="mix'+key+'" type="range" min="0" max="100" step="5" value="'+prefs[key]+'"><output id="val'+key+'">'+prefs[key]+'%</output></label>';
 panel('Settings','<div class="mix"><fieldset><legend>Language</legend><div class="langs"></div></fieldset><div class="jukebox"><button id="prevTune" aria-label="Previous song">◀</button><div><small id="album"></small><strong translate="no" id="record"></strong><button id="listen"></button></div><button id="nextTune" aria-label="Next song">▶</button></div>'+
 slider('music','Music')+slider('fx','Sound effects')+'</div>',[['Mute',toggleMixer],['Developer',()=>developerPage(settings)],['Done',settingsBack,true]]);
 const mute=dialog.querySelector('.actions button');
 function display(){
  mute.textContent=sound?'Mute':'Turn on audio';
  for(const k of ['music','fx']){$('mix'+k).value=prefs[k];$('val'+k).textContent=prefs[k]+'%'}
  $('album').textContent=(choice+1)+' / '+tunes.length+' · '+(choice>=7?Giants.places[choice-7].name:choice?names[choice-1]:'Home screen');
  $('record').textContent=tunes[choice][0];
  $('listen').textContent=previewSong>=0&&sound&&prefs.music?'Stop':'Preview';
  $('listen').setAttribute('aria-pressed',String(previewSong>=0&&sound&&!!prefs.music))
 }
 function toggleMixer(){toggleSound();if(!sound)previewSong=-1;display()}
 function preview(){
  previewSong=choice;prefs.muted=false;if(!prefs.music)prefs.music=60;syncSpeaker();display()
 }
 $('listen').onclick=()=>{if(previewSong<0)preview();else{previewSong=-1;pump();display()}};
 $('prevTune').onclick=()=>{choice=mod(choice-1,tunes.length);preview()};
 $('nextTune').onclick=()=>{choice=mod(choice+1,tunes.length);preview()};
 for(const k of ['music','fx']){
  $('mix'+k).oninput=e=>{
   prefs[k]=+e.target.value;if(prefs[k])prefs.muted=false;
   if(k==='music')previewSong=prefs.music?choice:-1;
   syncSpeaker();display()
  };
  if(k==='fx')$('mix'+k).onchange=()=>tone(660,.15)
 }
 dialog.querySelector('.langs').append(selector());
 display()
}


const minuteWords={
 "Minute race": [
  "Lumba seminit",
  "Carrera de un minuto"
 ],
 "Two days. One lap. Three questions.": [
  "Dua hari. Satu pusingan. Tiga soalan.",
  "Dos días. Una vuelta. Tres preguntas."
 ],
 "Daily challenge": [
  "Cabaran harian",
  "Reto diario"
 ],
 "My week": [
  "Minggu saya",
  "Mi semana"
 ],
 "Change track": [
  "Tukar trek",
  "Cambiar pista"
 ],
 "Practice": [
  "Latihan",
  "Practicar"
 ],
 "Which line has the wider swing?": [
  "Garis mana ada julat lebih besar?",
  "¿Qué línea tiene mayor amplitud?"
 ],
 "Compare the gaps between each line’s high and low dots.": [
  "Bandingkan jarak antara titik tertinggi dan terendah setiap garis.",
  "Compara la distancia entre el punto más alto y el más bajo de cada línea."
 ],
 "Where did the yellow line finish?": [
  "Di mana garis kuning berakhir?",
  "¿Dónde terminó la línea amarilla?"
 ],
 "Compare the last yellow point with the dotted starting line.": [
  "Bandingkan titik kuning terakhir dengan garis putus-putus di permulaan.",
  "Compara el último punto amarillo con la línea punteada de inicio."
 ],
 "Which half had the busiest hour?": [
  "Separuh mana ada jam paling aktif?",
  "¿En qué mitad hubo más actividad en una sola hora?"
 ],
 "Each bar shows how much was traded in the pool in one hour. Find the tallest bar.": [
  "Setiap bar menunjukkan nilai dagangan dalam kolam selama sejam. Cari bar tertinggi.",
  "Cada barra muestra cuánto se negoció en el fondo en una hora. Busca la más alta."
 ],
 "Latest": [
  "Terkini",
  "Reciente"
 ],
 "Previous": [
  "Terdahulu",
  "Anterior"
 ],
 "Higher": [
  "Lebih tinggi",
  "Más arriba"
 ],
 "Lower": [
  "Lebih rendah",
  "Más abajo"
 ],
 "Same": [
  "Sama",
  "Igual"
 ],
 "First 12": [
  "12 awal",
  "Primeras 12"
 ],
 "Last 12": [
  "12 akhir",
  "Últimas 12"
 ],
 "Pick to race. Tap to jump on top. The computer races the previous day below.": [
  "Pilih untuk berlumba. Ketik untuk lompat di atas. Komputer memandu di trek hari sebelumnya di bawah.",
  "Elige para correr. Toca para saltar en la pista superior. Abajo, la máquina recorre el día anterior."
 ],
 "Both lines start at 0%. Read the change from the start.": [
  "Kedua-dua garis bermula pada 0%. Lihat perubahan dari permulaan.",
  "Las dos líneas empiezan en 0%. Mira el cambio desde el inicio."
 ],
 "The busiest hour in each half put a boost on both roads.": [
  "Jam paling aktif dalam setiap separuh memberikan pecutan di kedua-dua trek.",
  "La hora de mayor actividad de cada mitad dio un impulso en las dos pistas."
 ],
 "Inspect hours": [
  "Semak jam",
  "Ver horas"
 ],
 "Use newer prices": [
  "Guna harga terkini",
  "Actualizar precios"
 ],
 "Range": [
  "Julat",
  "Amplitud"
 ],
 "Direction": [
  "Arah",
  "Dirección"
 ],
 "Volume": [
  "Jumlah dagangan",
  "Volumen"
 ],
 "Saved on this device": [
  "Disimpan pada peranti ini",
  "Guardado aquí"
 ],
 "Storage unavailable": [
  "Storan tidak tersedia",
  "Sin almacenamiento"
 ],
 "A wide swing can still end near the start. The tallest bar tells you when people traded the most.": [
  "Garis boleh naik turun jauh dan berakhir dekat titik mula. Bar tertinggi menunjukkan waktu dagangan paling aktif.",
  "Una línea puede variar mucho y acabar cerca del inicio. La barra más alta indica cuándo se negoció más."
 ],
 "Bars show the hour before each price. Yellow marks the biggest trade volume in each half.": [
  "Bar mewakili sejam sebelum setiap harga. Kuning menandakan nilai dagangan tertinggi dalam setiap separuh.",
  "Las barras muestran la hora anterior a cada precio. El amarillo marca el mayor volumen de cada mitad."
 ],
 "Boost 1": [
  "Pecutan 1",
  "Impulso 1"
 ],
 "Boost 2": [
  "Pecutan 2",
  "Impulso 2"
 ],
 "Search coins": [
  "Cari syiling",
  "Buscar moneda"
 ],
 "No matching tracks": [
  "Tiada trek sepadan",
  "No hay pistas con ese nombre"
 ],
 "Choose a pool, then tap a coin to practice.": [
  "Pilih kolam, kemudian ketik syiling untuk berlatih.",
  "Elige un fondo y toca una moneda para practicar."
 ],
 "Last seven dates in UTC. Only the first completed daily race counts on this device.": [
  "Tujuh hari terakhir dalam UTC. Hanya perlumbaan harian pertama yang selesai dikira pada peranti ini.",
  "Últimos siete días en UTC. Solo cuenta la primera carrera diaria completada en este dispositivo."
 ],
 "Clear this week": [
  "Padam minggu ini",
  "Borrar semana"
 ],
 "This removes all seven scores from this device.": [
  "Semua skor minggu ini akan dipadam daripada peranti ini.",
  "Se borrarán los resultados de esta semana en este dispositivo."
 ],
 "Finish a daily race to see your first score.": [
  "Tamatkan perlumbaan harian untuk melihat skor pertama.",
  "Termina una carrera diaria para ver tu primera puntuación."
 ],
 "Solana Island": [
  "Pulau Solana",
  "Isla Solana"
 ],
 "Same cargo, two pools": [
  "Muatan sama, dua kolam",
  "Misma carga, dos fondos"
 ],
 "Liquidity is the value held in a pool. The same cargo takes up a bigger share of a smaller pool.": [
  "Kecairan ialah nilai dalam kolam. Muatan yang sama mengambil bahagian lebih besar dalam kolam kecil.",
  "La liquidez es el valor que hay en el fondo. La misma carga ocupa una proporción mayor en un fondo pequeño."
 ],
 "Game rule only. A larger share slows the kart. This does not predict a trade.": [
  "Dalam permainan, bahagian lebih besar memperlahankan kart. Ini bukan ramalan dagangan.",
  "En el juego, una proporción mayor frena el coche. Esto no predice una operación."
 ],
 "Cargo · ": [
  "Muatan · ",
  "Carga · "
 ]
};
