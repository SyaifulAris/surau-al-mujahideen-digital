import type { Hadith40 } from '../types';
import arabic from './hadis40-ar.json';

// Teks Arab: Hadis 40 Imam al-Nawawi daripada set data terbuka "hadith-api" (fawazahmed0),
// https://github.com/fawazahmed0/hadith-api — edisi ara-nawawi.
// Terjemahan Bahasa Melayu: terjemahan kerja oleh pembangun berpandukan teks Arab dan terjemahan
// Inggeris Ezzeddin Ibrahim & Denys Johnson-Davies. STATUS: MENUNGGU SEMAKAN pihak berautoriti agama.

export const HADIS40_SUMBER_TEKS = {
  label: 'Teks Arab: hadith-api (fawazahmed0), edisi ara-nawawi',
  url: 'https://github.com/fawazahmed0/hadith-api'
};

export const HADIS40_STATUS_SEMAKAN =
  'Terjemahan, pengajaran dan kuiz ialah draf kerja yang belum disemak oleh pihak berautoriti agama. Rujuk syarah muktabar untuk huraian penuh.';

const data: Hadith40[] = [
  {
    no: 1,
    tema: 'Niat menentukan nilai amalan',
    perawi: 'Saidina Umar bin al-Khattab r.a.',
    sumber: 'Riwayat al-Bukhari (no. 1) dan Muslim (no. 1907)',
    terjemahan:
      'Aku mendengar Rasulullah SAW bersabda: "Sesungguhnya setiap amalan itu bergantung kepada niat, dan bagi setiap orang apa yang diniatkannya. Sesiapa yang hijrahnya kerana Allah dan Rasul-Nya, maka hijrahnya kepada Allah dan Rasul-Nya. Sesiapa yang hijrahnya kerana dunia yang ingin diperolehnya atau kerana wanita yang ingin dinikahinya, maka hijrahnya kepada apa yang dia berhijrah kerananya."',
    pengajaran: ['Niat ialah asas penerimaan amalan di sisi Allah.', 'Perbuatan harian boleh menjadi ibadah apabila diniatkan kerana Allah.'],
    aplikasi: 'Sebelum ke surau, kita memperbetulkan niat untuk mencari reda Allah, bukan untuk dipuji orang.',
    kuiz: { soalan: 'Apakah yang menentukan nilai sesuatu amalan menurut hadis ini?', pilihan: ['Niat', 'Pakaian', 'Masa', 'Bilangan orang'], jawapan: 0 }
  },
  {
    no: 2,
    tema: 'Islam, Iman dan Ihsan',
    perawi: 'Saidina Umar bin al-Khattab r.a.',
    sumber: 'Riwayat Muslim',
    terjemahan:
      'Ketika kami duduk bersama Rasulullah SAW, muncul seorang lelaki berpakaian sangat putih dan berambut sangat hitam, tiada kesan perjalanan padanya dan tiada seorang pun daripada kami mengenalinya. Dia duduk di hadapan Nabi SAW, merapatkan lututnya ke lutut baginda, meletakkan tapak tangannya di atas pahanya dan berkata: "Wahai Muhammad, khabarkan kepadaku tentang Islam." Baginda bersabda: "Islam ialah engkau bersaksi bahawa tiada tuhan melainkan Allah dan Muhammad utusan Allah, mendirikan solat, menunaikan zakat, berpuasa Ramadan dan menunaikan haji ke Baitullah jika mampu." Dia berkata: "Engkau benar." Kami hairan, dia bertanya dan dia pula membenarkannya. Dia bertanya tentang iman. Baginda bersabda: "Engkau beriman kepada Allah, malaikat-Nya, kitab-kitab-Nya, rasul-rasul-Nya, hari akhirat, dan beriman kepada qadar baik dan buruk." Dia bertanya tentang ihsan. Baginda bersabda: "Engkau menyembah Allah seolah-olah engkau melihat-Nya; jika engkau tidak melihat-Nya, sesungguhnya Dia melihatmu." Dia bertanya tentang hari kiamat. Baginda bersabda: "Orang yang ditanya tidak lebih mengetahui daripada orang yang bertanya." Dia bertanya tentang tanda-tandanya. Baginda bersabda: "Apabila hamba perempuan melahirkan tuannya, dan engkau melihat orang yang dahulunya tidak berkasut, tidak berpakaian, miskin dan penggembala kambing berlumba-lumba meninggikan bangunan." Kemudian lelaki itu pergi. Baginda bertanya: "Wahai Umar, tahukah engkau siapa yang bertanya itu?" Aku menjawab: "Allah dan Rasul-Nya lebih mengetahui." Baginda bersabda: "Dia ialah Jibril, datang untuk mengajar kamu urusan agama kamu."',
    pengajaran: ['Agama merangkumi tiga peringkat: Islam, Iman dan Ihsan.', 'Adab menuntut ilmu: duduk dengan sopan dan bertanya dengan baik.'],
    aplikasi: 'Ketika solat, kita cuba menghadirkan rasa bahawa Allah sedang melihat kita (ihsan).',
    kuiz: { soalan: 'Siapakah lelaki yang datang bertanya dalam hadis ini?', pilihan: ['Malaikat Jibril', 'Abu Bakar', 'Seorang musafir biasa', 'Umar'], jawapan: 0 }
  },
  {
    no: 3,
    tema: 'Rukun Islam',
    perawi: 'Abdullah bin Umar r.a.',
    sumber: 'Riwayat al-Bukhari dan Muslim',
    terjemahan:
      'Aku mendengar Rasulullah SAW bersabda: "Islam dibina di atas lima perkara: bersaksi bahawa tiada tuhan melainkan Allah dan Muhammad utusan Allah, mendirikan solat, menunaikan zakat, menunaikan haji ke Baitullah dan berpuasa pada bulan Ramadan."',
    pengajaran: ['Lima rukun Islam ialah tiang binaan agama seorang Muslim.', 'Solat ialah rukun yang paling kerap kita laksanakan setiap hari.'],
    aplikasi: 'Ibu bapa mengajar anak-anak menghafal lima rukun Islam dan mengamalkannya secara berperingkat.',
    kuiz: { soalan: 'Berapakah bilangan rukun Islam?', pilihan: ['5', '6', '4', '7'], jawapan: 0 }
  },
  {
    no: 4,
    tema: 'Penciptaan manusia dan ketentuan Allah',
    perawi: 'Abdullah bin Mas‘ud r.a.',
    sumber: 'Riwayat al-Bukhari dan Muslim',
    terjemahan:
      'Rasulullah SAW, yang benar lagi dibenarkan, menceritakan kepada kami: "Sesungguhnya kejadian setiap seorang daripada kamu dihimpunkan dalam perut ibunya selama empat puluh hari sebagai nutfah, kemudian menjadi ‘alaqah dalam tempoh yang sama, kemudian menjadi mudghah dalam tempoh yang sama. Kemudian diutuskan malaikat lalu ditiupkan roh kepadanya, dan malaikat itu diperintahkan menulis empat perkara: rezekinya, ajalnya, amalannya, dan sama ada dia celaka atau bahagia. Demi Allah yang tiada tuhan selain-Nya, sesungguhnya seseorang daripada kamu melakukan amalan ahli syurga sehingga jarak antaranya dengan syurga hanya sehasta, lalu ketentuan mendahuluinya, maka dia melakukan amalan ahli neraka lalu memasukinya. Dan sesungguhnya seseorang melakukan amalan ahli neraka sehingga jarak antaranya dengan neraka hanya sehasta, lalu ketentuan mendahuluinya, maka dia melakukan amalan ahli syurga lalu memasukinya."',
    pengajaran: ['Rezeki, ajal dan amalan berada dalam pengetahuan Allah.', 'Kita perlu istiqamah dan memohon pengakhiran yang baik (husnul khatimah).'],
    aplikasi: 'Kita tidak berputus asa daripada rahmat Allah dan tidak pula berasa selamat sehingga berhenti beramal.',
    kuiz: { soalan: 'Apakah yang perlu kita mohon berdasarkan pengajaran hadis ini?', pilihan: ['Pengakhiran hidup yang baik', 'Harta yang banyak', 'Pujian manusia', 'Umur yang panjang sahaja'], jawapan: 0 }
  },
  {
    no: 5,
    tema: 'Menolak perkara baharu yang menyalahi agama',
    perawi: 'Ummul Mukminin Aisyah r.a.',
    sumber: 'Riwayat al-Bukhari dan Muslim',
    terjemahan:
      'Rasulullah SAW bersabda: "Sesiapa yang mengada-adakan dalam urusan (agama) kami ini sesuatu yang bukan daripadanya, maka ia tertolak." Dalam riwayat Muslim: "Sesiapa yang melakukan suatu amalan yang tidak berdasarkan urusan kami, maka ia tertolak."',
    pengajaran: ['Ibadah mesti berpandukan ajaran Rasulullah SAW.', 'Neraca menilai amalan: niat yang ikhlas dan cara yang betul.'],
    aplikasi: 'Apabila ragu tentang cara sesuatu ibadah, kita bertanya kepada ustaz atau merujuk pihak berautoriti agama.',
    kuiz: { soalan: 'Apakah hukum amalan agama yang tidak berdasarkan ajaran Nabi SAW menurut hadis ini?', pilihan: ['Tertolak', 'Digandakan pahala', 'Wajib', 'Sunat'], jawapan: 0 }
  },
  {
    no: 6,
    tema: 'Halal, haram dan syubhah',
    perawi: 'An-Nu‘man bin Basyir r.a.',
    sumber: 'Riwayat al-Bukhari dan Muslim',
    terjemahan:
      'Aku mendengar Rasulullah SAW bersabda: "Sesungguhnya yang halal itu jelas dan yang haram itu jelas, dan di antara keduanya terdapat perkara-perkara syubhah (samar) yang tidak diketahui oleh ramai manusia. Sesiapa yang menjauhi perkara syubhah, dia telah memelihara agama dan kehormatannya. Sesiapa yang terjerumus ke dalam perkara syubhah, dia akan terjerumus ke dalam yang haram, seperti penggembala yang menggembala di sekitar kawasan larangan, hampir-hampir dia memasukinya. Ketahuilah, setiap raja mempunyai kawasan larangan, dan kawasan larangan Allah ialah perkara yang diharamkan-Nya. Ketahuilah, dalam jasad ada seketul daging; jika ia baik, baiklah seluruh jasad, dan jika ia rosak, rosaklah seluruh jasad. Ketahuilah, ia adalah hati."',
    pengajaran: ['Berhati-hati dengan perkara yang samar hukumnya.', 'Kebaikan hati menentukan kebaikan seluruh perbuatan.'],
    aplikasi: 'Apabila tidak pasti status halal sesuatu makanan, kita memilih untuk meninggalkannya.',
    kuiz: { soalan: 'Organ manakah yang disebut menentukan baik atau rosaknya jasad?', pilihan: ['Hati', 'Otak', 'Tangan', 'Mata'], jawapan: 0 }
  },
  {
    no: 7,
    tema: 'Agama itu nasihat',
    perawi: 'Tamim bin Aus al-Dari r.a.',
    sumber: 'Riwayat Muslim',
    terjemahan:
      'Nabi SAW bersabda: "Agama itu nasihat." Kami bertanya: "Untuk siapa?" Baginda bersabda: "Untuk Allah, kitab-Nya, rasul-Nya, para pemimpin umat Islam dan orang awam mereka."',
    pengajaran: ['Nasihat bermaksud keikhlasan dan menginginkan kebaikan untuk orang lain.', 'Nasihat perlu disampaikan dengan hikmah dan adab.'],
    aplikasi: 'Menegur rakan dengan baik secara peribadi, bukan memalukannya di hadapan orang ramai.',
    kuiz: { soalan: 'Menurut hadis ini, agama itu ialah…', pilihan: ['Nasihat', 'Hiburan', 'Perdebatan', 'Adat'], jawapan: 0 }
  },
  {
    no: 8,
    tema: 'Kehormatan nyawa dan harta orang Islam',
    perawi: 'Abdullah bin Umar r.a.',
    sumber: 'Riwayat al-Bukhari dan Muslim',
    terjemahan:
      'Rasulullah SAW bersabda: "Aku diperintahkan untuk memerangi manusia sehingga mereka bersaksi bahawa tiada tuhan melainkan Allah dan Muhammad utusan Allah, mendirikan solat dan menunaikan zakat. Apabila mereka melakukannya, terpeliharalah darah dan harta mereka daripadaku kecuali dengan hak Islam, dan perhitungan mereka terserah kepada Allah Taala."',
    pengajaran: ['Nyawa dan harta orang yang memeluk Islam terpelihara.', 'Manusia dihukum berdasarkan zahir; urusan hati diserahkan kepada Allah.'],
    aplikasi: 'Kita tidak menuduh atau menghukum isi hati orang lain, sebaliknya menilai berdasarkan perbuatan zahir.',
    kuiz: { soalan: 'Urusan hati dan perhitungan seseorang diserahkan kepada…', pilihan: ['Allah Taala', 'Jiran', 'Ketua kampung', 'Diri sendiri'], jawapan: 0 },
    nota: 'Hadis ini perlu difahami dalam konteks peperangan pada zaman Nabi SAW berdasarkan syarah ulama muktabar, dan bukan arahan memerangi orang awam. Rujuk pihak berautoriti agama untuk huraian penuh.'
  },
  {
    no: 9,
    tema: 'Laksanakan perintah mengikut kemampuan',
    perawi: 'Abu Hurairah r.a.',
    sumber: 'Riwayat al-Bukhari dan Muslim',
    terjemahan:
      'Aku mendengar Rasulullah SAW bersabda: "Apa yang aku larang kamu daripadanya, jauhilah. Apa yang aku perintahkan kepada kamu, lakukanlah setakat yang kamu mampu. Sesungguhnya yang membinasakan orang sebelum kamu ialah banyaknya pertanyaan mereka (yang tidak perlu) dan perselisihan mereka terhadap nabi-nabi mereka."',
    pengajaran: ['Islam agama yang mudah dan mengambil kira kemampuan.', 'Elakkan soalan yang menyusahkan diri dan perbalahan.'],
    aplikasi: 'Orang sakit yang tidak mampu berdiri boleh solat secara duduk mengikut kemampuannya.',
    kuiz: { soalan: 'Perintah agama dilaksanakan…', pilihan: ['Mengikut kemampuan', 'Hanya apabila suka', 'Tanpa had walaupun memudaratkan', 'Apabila dipaksa'], jawapan: 0 }
  },
  {
    no: 10,
    tema: 'Rezeki yang halal dan doa',
    perawi: 'Abu Hurairah r.a.',
    sumber: 'Riwayat Muslim',
    terjemahan:
      'Rasulullah SAW bersabda: "Sesungguhnya Allah Taala itu baik dan tidak menerima melainkan yang baik. Allah memerintahkan orang beriman sebagaimana Dia memerintahkan para rasul. Allah berfirman: \'Wahai para rasul, makanlah daripada yang baik-baik dan kerjakanlah amal soleh.\' Dan berfirman: \'Wahai orang yang beriman, makanlah daripada rezeki yang baik yang Kami kurniakan kepada kamu.\'" Kemudian baginda menyebut tentang seorang lelaki yang bermusafir jauh, rambutnya kusut dan berdebu, menadah tangan ke langit: "Wahai Tuhanku, wahai Tuhanku", sedangkan makanannya haram, minumannya haram, pakaiannya haram dan dia diberi makan dengan yang haram; maka bagaimanakah doanya akan dimakbulkan?',
    pengajaran: ['Sumber rezeki yang halal mempengaruhi penerimaan doa.', 'Allah hanya menerima yang baik.'],
    aplikasi: 'Bekerja dengan jujur dan memastikan pendapatan keluarga daripada sumber yang halal.',
    kuiz: { soalan: 'Apakah yang menghalang doa lelaki dalam hadis ini dimakbulkan?', pilihan: ['Makanan, minuman dan pakaian yang haram', 'Rambutnya kusut', 'Dia musafir', 'Dia menadah tangan'], jawapan: 0 }
  },
  {
    no: 11,
    tema: 'Tinggalkan yang meragukan',
    perawi: 'Al-Hasan bin Ali r.a., cucu Rasulullah SAW',
    sumber: 'Riwayat al-Tirmidhi (no. 2520) dan al-Nasa’i; kata al-Tirmidhi: hasan sahih',
    terjemahan: 'Aku menghafal daripada Rasulullah SAW: "Tinggalkanlah apa yang meragukan kamu kepada apa yang tidak meragukan kamu."',
    pengajaran: ['Ketenangan hati datang apabila memilih yang jelas.', 'Sikap berhati-hati (wara‘) dalam urusan agama.'],
    aplikasi: 'Jika ragu sama ada wuduk sudah batal atau belum, kita kembali kepada yang yakin.',
    kuiz: { soalan: 'Apakah yang disuruh terhadap perkara yang meragukan?', pilihan: ['Meninggalkannya', 'Mencubanya', 'Menyebarkannya', 'Mengabaikan semua hukum'], jawapan: 0 }
  },
  {
    no: 12,
    tema: 'Tinggalkan perkara yang tidak berfaedah',
    perawi: 'Abu Hurairah r.a.',
    sumber: 'Riwayat al-Tirmidhi (no. 2318) dan Ibn Majah; hadis hasan',
    terjemahan: 'Rasulullah SAW bersabda: "Antara tanda baiknya Islam seseorang ialah dia meninggalkan perkara yang tidak berkaitan dengannya."',
    pengajaran: ['Menjaga masa dan lidah daripada perkara sia-sia.', 'Tidak mencampuri urusan peribadi orang lain.'],
    aplikasi: 'Mengurangkan masa menatal media sosial tanpa tujuan dan menggantikannya dengan perkara bermanfaat.',
    kuiz: { soalan: 'Tanda baiknya Islam seseorang ialah…', pilihan: ['Meninggalkan perkara yang tidak berkaitan dengannya', 'Mengetahui hal semua orang', 'Banyak bercakap', 'Sentiasa berdebat'], jawapan: 0 }
  },
  {
    no: 13,
    tema: 'Kasih kepada saudara',
    perawi: 'Anas bin Malik r.a., khadam Rasulullah SAW',
    sumber: 'Riwayat al-Bukhari dan Muslim',
    terjemahan: 'Nabi SAW bersabda: "Tidak sempurna iman seseorang daripada kamu sehingga dia mengasihi untuk saudaranya apa yang dia kasihi untuk dirinya sendiri."',
    pengajaran: ['Kesempurnaan iman berkait dengan kasih sayang sesama Muslim.', 'Menghapuskan sifat hasad dan mementingkan diri.'],
    aplikasi: 'Memberi ruang saf yang selesa kepada jemaah lain sebagaimana kita juga mahukan keselesaan.',
    kuiz: { soalan: 'Kesempurnaan iman dikaitkan dengan…', pilihan: ['Mengasihi saudara seperti diri sendiri', 'Banyak harta', 'Pangkat', 'Pakaian cantik'], jawapan: 0 }
  },
  {
    no: 14,
    tema: 'Kehormatan nyawa seorang Muslim',
    perawi: 'Abdullah bin Mas‘ud r.a.',
    sumber: 'Riwayat al-Bukhari dan Muslim',
    terjemahan:
      'Rasulullah SAW bersabda: "Tidak halal darah seorang Muslim yang bersaksi bahawa tiada tuhan melainkan Allah dan aku utusan Allah kecuali dengan salah satu daripada tiga perkara: orang yang telah berkahwin lalu berzina, nyawa dibalas dengan nyawa, dan orang yang meninggalkan agamanya serta memisahkan diri daripada jemaah."',
    pengajaran: ['Nyawa manusia amat dimuliakan dalam Islam.', 'Pelaksanaan hukuman hanya oleh pemerintah dan mahkamah yang sah, bukan individu.'],
    aplikasi: 'Kita menghormati keselamatan dan nyawa orang lain serta menyerahkan urusan undang-undang kepada pihak berkuasa.',
    kuiz: { soalan: 'Siapakah yang berhak melaksanakan hukuman yang disebut dalam syarak?', pilihan: ['Pemerintah dan mahkamah yang sah', 'Sesiapa sahaja', 'Jiran', 'Kawan rapat'], jawapan: 0 },
    nota: 'Huraian hukuman memerlukan penjelasan ulama dan pihak berkuasa agama.'
  },
  {
    no: 15,
    tema: 'Adab lisan, jiran dan tetamu',
    perawi: 'Abu Hurairah r.a.',
    sumber: 'Riwayat al-Bukhari dan Muslim',
    terjemahan:
      'Rasulullah SAW bersabda: "Sesiapa yang beriman kepada Allah dan hari akhirat, hendaklah dia berkata baik atau diam. Sesiapa yang beriman kepada Allah dan hari akhirat, hendaklah dia memuliakan jirannya. Sesiapa yang beriman kepada Allah dan hari akhirat, hendaklah dia memuliakan tetamunya."',
    pengajaran: ['Berkata baik atau diam ialah tanda iman.', 'Memuliakan jiran dan tetamu ialah akhlak orang beriman.'],
    aplikasi: 'Di Residensi Desa Satumas, kita menjaga hubungan baik dengan jiran: senyum, beri salam dan bantu ketika perlu.',
    kuiz: { soalan: 'Jika tidak dapat berkata baik, apakah yang disuruh?', pilihan: ['Diam', 'Menjerit', 'Menyindir', 'Mengumpat'], jawapan: 0 }
  },
  {
    no: 16,
    tema: 'Jangan marah',
    perawi: 'Abu Hurairah r.a.',
    sumber: 'Riwayat al-Bukhari',
    terjemahan: 'Seorang lelaki berkata kepada Nabi SAW: "Berilah aku nasihat." Baginda bersabda: "Jangan marah." Lelaki itu mengulangi permintaannya beberapa kali, dan baginda tetap bersabda: "Jangan marah."',
    pengajaran: ['Mengawal kemarahan ialah kunci banyak kebaikan.', 'Nasihat ringkas boleh membawa kesan besar.'],
    aplikasi: 'Apabila marah, kita beristighfar, berdiam diri atau mengambil wuduk.',
    kuiz: { soalan: 'Apakah nasihat Nabi SAW yang diulang-ulang kepada lelaki itu?', pilihan: ['Jangan marah', 'Banyakkan tidur', 'Pergi berniaga', 'Bersukan'], jawapan: 0 }
  },
  {
    no: 17,
    tema: 'Ihsan dalam semua perkara',
    perawi: 'Syaddad bin Aus r.a.',
    sumber: 'Riwayat Muslim',
    terjemahan:
      'Rasulullah SAW bersabda: "Sesungguhnya Allah mewajibkan ihsan (berbuat baik dengan sempurna) dalam setiap perkara. Apabila kamu membunuh (dengan hak), lakukanlah dengan cara yang baik. Apabila kamu menyembelih, sembelihlah dengan cara yang baik. Hendaklah seseorang daripada kamu menajamkan pisaunya dan menyenangkan haiwan sembelihannya."',
    pengajaran: ['Kualiti dan belas kasihan dituntut dalam semua kerja.', 'Islam menitikberatkan kebajikan haiwan.'],
    aplikasi: 'Melakukan tugas gotong-royong surau dengan bersungguh-sungguh dan kemas.',
    kuiz: { soalan: 'Hadis ini menyuruh kita berbuat ihsan dalam…', pilihan: ['Setiap perkara', 'Solat sahaja', 'Hari Jumaat sahaja', 'Ketika dilihat orang'], jawapan: 0 }
  },
  {
    no: 18,
    tema: 'Takwa dan akhlak mulia',
    perawi: 'Abu Zar Jundub bin Junadah dan Mu‘az bin Jabal r.a.',
    sumber: 'Riwayat al-Tirmidhi (no. 1987); kata beliau: hasan, dalam sebahagian naskhah: hasan sahih',
    terjemahan:
      'Rasulullah SAW bersabda: "Bertakwalah kepada Allah di mana sahaja kamu berada, iringilah kejahatan dengan kebaikan nescaya kebaikan itu menghapuskannya, dan bergaullah dengan manusia dengan akhlak yang baik."',
    pengajaran: ['Takwa tidak terhad kepada tempat ibadah sahaja.', 'Kebaikan menghapuskan keburukan; akhlak baik dalam pergaulan.'],
    aplikasi: 'Selepas tersilap kata kepada seseorang, segera meminta maaf dan berbuat baik kepadanya.',
    kuiz: { soalan: 'Apakah yang dapat menghapuskan kejahatan menurut hadis ini?', pilihan: ['Kebaikan yang mengiringinya', 'Membalas dendam', 'Berdiam selamanya', 'Menyalahkan orang'], jawapan: 0 }
  },
  {
    no: 19,
    tema: 'Jagalah Allah, Allah menjagamu',
    perawi: 'Abdullah bin Abbas r.a.',
    sumber: 'Riwayat al-Tirmidhi (no. 2516); kata beliau: hasan sahih',
    terjemahan:
      'Pada suatu hari aku berada di belakang Nabi SAW, lalu baginda bersabda: "Wahai anak muda, aku ajarkan kepadamu beberapa kalimah: Jagalah (perintah) Allah nescaya Allah menjagamu. Jagalah Allah nescaya engkau dapati Dia di hadapanmu. Apabila engkau meminta, mintalah kepada Allah. Apabila engkau memohon pertolongan, mohonlah kepada Allah. Ketahuilah, sekiranya seluruh umat berhimpun untuk memberi manfaat kepadamu dengan sesuatu, mereka tidak akan dapat memberi manfaat kecuali dengan apa yang telah Allah tetapkan untukmu. Dan sekiranya mereka berhimpun untuk memudaratkanmu dengan sesuatu, mereka tidak akan dapat memudaratkanmu kecuali dengan apa yang telah Allah tetapkan ke atasmu. Pena telah diangkat dan lembaran telah kering." Dalam riwayat selain al-Tirmidhi: "…Kenalilah Allah ketika senang, nescaya Dia mengenalimu ketika susah. Ketahuilah bahawa kemenangan bersama kesabaran, kelapangan bersama kesusahan, dan bersama kesukaran ada kemudahan."',
    pengajaran: ['Bergantung sepenuhnya kepada Allah dalam meminta dan memohon pertolongan.', 'Mendidik anak muda dengan nasihat akidah yang jelas.'],
    aplikasi: 'Ketika menghadapi peperiksaan, kita berusaha bersungguh-sungguh dan berdoa kepada Allah.',
    kuiz: { soalan: 'Kepada siapakah kita memohon pertolongan menurut hadis ini?', pilihan: ['Allah', 'Tangkal', 'Nasib', 'Bintang'], jawapan: 0 }
  },
  {
    no: 20,
    tema: 'Malu sebahagian daripada akhlak',
    perawi: 'Abu Mas‘ud ‘Uqbah bin ‘Amr al-Ansari r.a.',
    sumber: 'Riwayat al-Bukhari',
    terjemahan: 'Rasulullah SAW bersabda: "Sesungguhnya antara kata-kata kenabian terdahulu yang sampai kepada manusia ialah: Jika engkau tidak malu, lakukanlah apa sahaja yang engkau mahu."',
    pengajaran: ['Sifat malu menjadi benteng daripada perbuatan buruk.', 'Hilang malu membuka pintu kepada maksiat.'],
    aplikasi: 'Rasa malu kepada Allah mendorong kita menjaga adab walaupun tiada orang melihat.',
    kuiz: { soalan: 'Sifat apakah yang menjadi benteng daripada perbuatan buruk menurut hadis ini?', pilihan: ['Malu', 'Sombong', 'Marah', 'Malas'], jawapan: 0 }
  },
  {
    no: 21,
    tema: 'Beriman dan istiqamah',
    perawi: 'Sufyan bin Abdullah al-Thaqafi r.a.',
    sumber: 'Riwayat Muslim',
    terjemahan: 'Aku berkata: "Wahai Rasulullah, katakan kepadaku tentang Islam satu perkataan yang aku tidak perlu bertanya kepada orang lain selainmu." Baginda bersabda: "Katakanlah: Aku beriman kepada Allah, kemudian beristiqamahlah."',
    pengajaran: ['Istiqamah ialah kunci keteguhan beragama.', 'Amalan sedikit tetapi berterusan lebih baik.'],
    aplikasi: 'Konsisten hadir solat berjemaah walaupun hanya sekali sehari.',
    kuiz: { soalan: 'Selepas beriman, Nabi SAW menyuruh kita…', pilihan: ['Istiqamah', 'Berhenti beramal', 'Berpindah rumah', 'Bertangguh'], jawapan: 0 }
  },
  {
    no: 22,
    tema: 'Jalan mudah ke syurga',
    perawi: 'Jabir bin Abdullah al-Ansari r.a.',
    sumber: 'Riwayat Muslim',
    terjemahan:
      'Seorang lelaki bertanya kepada Rasulullah SAW: "Apa pendapatmu jika aku menunaikan solat fardu, berpuasa Ramadan, menghalalkan yang halal dan mengharamkan yang haram, dan aku tidak menambah apa-apa lagi, adakah aku akan masuk syurga?" Baginda bersabda: "Ya."',
    pengajaran: ['Menunaikan kewajipan asas ialah jalan ke syurga.', 'Islam agama yang memudahkan.'],
    aplikasi: 'Utamakan solat fardu dan puasa Ramadan sebelum menambah amalan sunat.',
    kuiz: { soalan: 'Apakah amalan asas yang disebut dalam hadis ini?', pilihan: ['Solat fardu dan puasa Ramadan', 'Mengembara', 'Berniaga', 'Bersukan'], jawapan: 0 }
  },
  {
    no: 23,
    tema: 'Kebersihan dan zikir',
    perawi: 'Abu Malik al-Harith bin ‘Asim al-Asy‘ari r.a.',
    sumber: 'Riwayat Muslim',
    terjemahan:
      'Rasulullah SAW bersabda: "Bersuci itu separuh daripada iman. Alhamdulillah memenuhi timbangan. Subhanallah dan Alhamdulillah memenuhi ruang antara langit dan bumi. Solat itu cahaya, sedekah itu bukti, sabar itu sinar, dan al-Quran itu hujah untukmu atau ke atasmu. Setiap manusia keluar pada waktu pagi lalu menjual dirinya; ada yang membebaskannya dan ada yang membinasakannya."',
    pengajaran: ['Kebersihan dan bersuci sangat penting dalam Islam.', 'Zikir ringkas mempunyai nilai yang besar.'],
    aplikasi: 'Menjaga kebersihan surau: buang sampah, susun sejadah dan jaga tandas.',
    kuiz: { soalan: '"Bersuci itu … daripada iman." Lengkapkan.', pilihan: ['Separuh', 'Sedikit', 'Bukan sebahagian', 'Seluruh'], jawapan: 0 }
  },
  {
    no: 24,
    tema: 'Allah mengharamkan kezaliman',
    perawi: 'Abu Zar al-Ghifari r.a.',
    sumber: 'Riwayat Muslim (hadis qudsi)',
    terjemahan:
      'Nabi SAW meriwayatkan daripada Tuhannya: "Wahai hamba-hamba-Ku, Aku mengharamkan kezaliman ke atas diri-Ku dan Aku jadikannya haram di antara kamu, maka janganlah kamu saling menzalimi. Wahai hamba-hamba-Ku, kamu semua sesat kecuali yang Aku beri petunjuk, maka mohonlah petunjuk kepada-Ku nescaya Aku beri petunjuk. Kamu semua lapar kecuali yang Aku beri makan, maka mintalah makan kepada-Ku. Kamu semua tidak berpakaian kecuali yang Aku beri pakaian, maka mintalah pakaian kepada-Ku. Kamu melakukan kesalahan siang dan malam, dan Aku mengampunkan semua dosa, maka mohonlah ampun kepada-Ku nescaya Aku ampunkan. Kamu tidak akan mampu memudaratkan-Ku dan tidak mampu memberi manfaat kepada-Ku. Sekiranya seluruh makhluk menjadi setakwa-takwa hati, ia tidak menambah sedikit pun kerajaan-Ku; dan sekiranya mereka menjadi sejahat-jahat hati, ia tidak mengurangkan sedikit pun kerajaan-Ku. Sekiranya mereka semua berdiri di satu tempat lalu meminta kepada-Ku dan Aku berikan setiap orang permintaannya, ia tidak mengurangkan apa yang ada di sisi-Ku melainkan seperti jarum yang dicelup ke laut. Wahai hamba-hamba-Ku, sesungguhnya itu hanyalah amalan kamu yang Aku hitung, kemudian Aku balas. Sesiapa yang mendapati kebaikan, pujilah Allah; sesiapa yang mendapati selain itu, janganlah dia menyalahkan kecuali dirinya sendiri."',
    pengajaran: ['Kezaliman diharamkan dalam semua bentuk.', 'Manusia sentiasa bergantung kepada Allah untuk petunjuk, rezeki dan keampunan.'],
    aplikasi: 'Tidak membuli rakan dan berlaku adil dalam permainan dan pembahagian tugas.',
    kuiz: { soalan: 'Apakah yang Allah haramkan atas diri-Nya dan di antara hamba-Nya?', pilihan: ['Kezaliman', 'Makan', 'Tidur', 'Berkawan'], jawapan: 0 }
  },
  {
    no: 25,
    tema: 'Sedekah dengan zikir dan kebaikan',
    perawi: 'Abu Zar al-Ghifari r.a.',
    sumber: 'Riwayat Muslim',
    terjemahan:
      'Beberapa orang sahabat berkata kepada Nabi SAW: "Wahai Rasulullah, orang-orang kaya telah membawa pergi pahala. Mereka solat seperti kami solat, berpuasa seperti kami berpuasa, dan bersedekah dengan lebihan harta mereka." Baginda bersabda: "Bukankah Allah telah menjadikan untuk kamu sesuatu yang boleh kamu sedekahkan? Sesungguhnya setiap tasbih itu sedekah, setiap takbir sedekah, setiap tahmid sedekah, setiap tahlil sedekah, menyuruh kepada kebaikan sedekah, mencegah kemungkaran sedekah, dan pada hubungan suami isteri yang halal juga ada sedekah." Mereka bertanya: "Adakah seseorang yang memenuhi syahwatnya mendapat pahala?" Baginda bersabda: "Bagaimana pendapat kamu jika dia melakukannya pada yang haram, bukankah dia berdosa? Begitulah apabila dia melakukannya pada yang halal, dia mendapat pahala."',
    pengajaran: ['Pintu sedekah terbuka luas, bukan dengan harta sahaja.', 'Perkara harus yang diniatkan baik boleh berpahala.'],
    aplikasi: 'Kanak-kanak yang belum ada wang boleh "bersedekah" dengan zikir, senyuman dan membantu orang.',
    kuiz: { soalan: 'Menurut hadis ini, setiap tasbih ialah…', pilihan: ['Sedekah', 'Hutang', 'Tidak berpahala', 'Wajib dibayar'], jawapan: 0 }
  },
  {
    no: 26,
    tema: 'Sedekah setiap sendi',
    perawi: 'Abu Hurairah r.a.',
    sumber: 'Riwayat al-Bukhari dan Muslim',
    terjemahan:
      'Rasulullah SAW bersabda: "Setiap sendi manusia wajib bersedekah setiap hari yang matahari terbit padanya: engkau berlaku adil antara dua orang adalah sedekah, engkau membantu seseorang menaiki kenderaannya atau mengangkat barangnya ke atas kenderaannya adalah sedekah, kata-kata yang baik adalah sedekah, setiap langkah yang engkau ayun menuju solat adalah sedekah, dan engkau membuang sesuatu yang menyakitkan dari jalan adalah sedekah."',
    pengajaran: ['Kebaikan kecil bernilai sedekah.', 'Setiap langkah ke tempat solat bernilai di sisi Allah.'],
    aplikasi: 'Berjalan ke surau untuk solat berjemaah dan mengalihkan halangan di laluan pejalan kaki.',
    kuiz: { soalan: 'Langkah menuju solat dikira sebagai…', pilihan: ['Sedekah', 'Kerugian', 'Perkara sia-sia', 'Hukuman'], jawapan: 0 }
  },
  {
    no: 27,
    tema: 'Kebaikan dan dosa',
    perawi: 'An-Nawwas bin Sam‘an r.a.; dan Wabisah bin Ma‘bad r.a.',
    sumber: 'Riwayat Muslim; riwayat Wabisah dalam Musnad Ahmad dan al-Darimi dengan sanad hasan',
    terjemahan:
      'Nabi SAW bersabda: "Kebaikan itu ialah akhlak yang baik, dan dosa itu ialah apa yang berbekas (menggelisahkan) dalam dirimu dan engkau tidak suka orang lain mengetahuinya." Dalam riwayat Wabisah: "Engkau datang bertanya tentang kebaikan?" Aku menjawab: "Ya." Baginda bersabda: "Mintalah fatwa daripada hatimu. Kebaikan ialah apa yang jiwa dan hati tenang dengannya, dan dosa ialah apa yang menggelisahkan jiwa dan berbolak-balik dalam dada, walaupun orang ramai memberi fatwa kepadamu."',
    pengajaran: ['Akhlak yang baik ialah teras kebaikan.', 'Hati yang bersih peka terhadap dosa.'],
    aplikasi: 'Jika kita berasa perlu menyembunyikan sesuatu perbuatan, itu tanda untuk berhenti dan bermuhasabah.',
    kuiz: { soalan: 'Kebaikan itu ialah…', pilihan: ['Akhlak yang baik', 'Harta yang banyak', 'Rupa yang cantik', 'Pangkat yang tinggi'], jawapan: 0 },
    nota: 'Merujuk hati bukan menggantikan hukum syarak yang jelas; ia panduan bagi hati yang bersih apabila menghadapi perkara samar.'
  },
  {
    no: 28,
    tema: 'Berpegang dengan sunnah',
    perawi: 'Al-‘Irbad bin Sariyah r.a.',
    sumber: 'Riwayat Abu Dawud dan al-Tirmidhi; kata al-Tirmidhi: hasan sahih',
    terjemahan:
      'Rasulullah SAW memberi kami satu nasihat yang menggetarkan hati dan menitiskan air mata. Kami berkata: "Wahai Rasulullah, seolah-olah ini nasihat perpisahan, maka berilah kami wasiat." Baginda bersabda: "Aku berwasiat kepada kamu supaya bertakwa kepada Allah, mendengar dan taat walaupun yang memimpin kamu seorang hamba. Sesungguhnya sesiapa yang hidup antara kamu akan melihat banyak perselisihan. Maka hendaklah kamu berpegang dengan sunnahku dan sunnah para Khulafa’ al-Rasyidin yang mendapat petunjuk; gigitlah ia dengan gigi geraham. Jauhilah perkara-perkara baharu (dalam agama), kerana setiap bid‘ah itu sesat."',
    pengajaran: ['Takwa dan ketaatan kepada pemimpin dalam perkara makruf.', 'Berpegang teguh kepada sunnah ketika berlaku perselisihan.'],
    aplikasi: 'Apabila timbul perbezaan pendapat, kita merujuk ulama muktabar dan pihak berautoriti dengan beradab.',
    kuiz: { soalan: 'Ketika berlaku banyak perselisihan, kita disuruh berpegang dengan…', pilihan: ['Sunnah Nabi dan Khulafa’ al-Rasyidin', 'Pendapat paling popular', 'Khabar angin', 'Kehendak sendiri'], jawapan: 0 },
    nota: 'Huraian istilah bid‘ah mempunyai perincian dalam kalangan ulama; rujuk penjelasan pihak berautoriti agama.'
  },
  {
    no: 29,
    tema: 'Amalan yang memasukkan ke syurga',
    perawi: 'Mu‘az bin Jabal r.a.',
    sumber: 'Riwayat al-Tirmidhi (no. 2616); kata beliau: hasan sahih',
    terjemahan:
      'Aku berkata: "Wahai Rasulullah, khabarkan kepadaku satu amalan yang memasukkan aku ke syurga dan menjauhkan aku daripada neraka." Baginda bersabda: "Engkau bertanya perkara besar, tetapi ia mudah bagi sesiapa yang Allah mudahkan: Engkau menyembah Allah tanpa menyekutukan-Nya, mendirikan solat, menunaikan zakat, berpuasa Ramadan dan menunaikan haji." Kemudian baginda bersabda: "Mahukah aku tunjukkan pintu-pintu kebaikan? Puasa itu perisai, sedekah memadamkan dosa sebagaimana air memadamkan api, dan solat seseorang pada tengah malam." Kemudian baginda bersabda: "Mahukah aku khabarkan pokok segala urusan, tiangnya dan puncaknya? Pokoknya ialah Islam, tiangnya solat, dan puncaknya jihad." Kemudian baginda bersabda: "Mahukah aku khabarkan apa yang menguasai semua itu?" Baginda memegang lidahnya dan bersabda: "Jagalah ini." Aku bertanya: "Wahai Nabi Allah, adakah kami akan dipertanggungjawabkan atas apa yang kami katakan?" Baginda bersabda: "…Bukankah manusia ditelungkupkan ke dalam neraka atas muka mereka kerana hasil lidah mereka?"',
    pengajaran: ['Solat ialah tiang agama.', 'Menjaga lidah ialah kunci memelihara amalan.'],
    aplikasi: 'Berfikir dahulu sebelum menulis komen di media sosial.',
    kuiz: { soalan: 'Menurut hadis ini, tiang segala urusan agama ialah…', pilihan: ['Solat', 'Harta', 'Rumah', 'Kenderaan'], jawapan: 0 }
  },
  {
    no: 30,
    tema: 'Batasan Allah',
    perawi: 'Abu Tha‘labah al-Khusyani r.a.',
    sumber: 'Riwayat al-Daraqutni dan lain-lain; dinilai hasan oleh Imam al-Nawawi',
    terjemahan:
      'Rasulullah SAW bersabda: "Sesungguhnya Allah Taala telah menetapkan kewajipan-kewajipan, maka jangan kamu mensia-siakannya. Dia telah menetapkan batasan-batasan, maka jangan kamu melampauinya. Dia telah mengharamkan beberapa perkara, maka jangan kamu melanggarnya. Dan Dia telah mendiamkan beberapa perkara sebagai rahmat kepada kamu, bukan kerana lupa, maka jangan kamu mencari-carinya."',
    pengajaran: ['Menjaga kewajipan dan menghormati batasan syarak.', 'Keluasan rahmat Allah dalam perkara yang didiamkan.'],
    aplikasi: 'Tidak memberatkan diri dan orang lain dengan perkara yang tidak dituntut syarak.',
    kuiz: { soalan: 'Perkara yang didiamkan Allah adalah sebagai…', pilihan: ['Rahmat', 'Kelupaan', 'Hukuman', 'Ujian berat'], jawapan: 0 }
  },
  {
    no: 31,
    tema: 'Zuhud',
    perawi: 'Sahl bin Sa‘d al-Sa‘idi r.a.',
    sumber: 'Riwayat Ibn Majah (no. 4102) dan lain-lain dengan sanad-sanad hasan',
    terjemahan:
      'Seorang lelaki datang kepada Nabi SAW dan berkata: "Wahai Rasulullah, tunjukkan kepadaku satu amalan yang jika aku melakukannya, Allah mengasihiku dan manusia juga mengasihiku." Baginda bersabda: "Zuhudlah terhadap dunia nescaya Allah mengasihimu, dan zuhudlah terhadap apa yang dimiliki manusia nescaya manusia mengasihimu."',
    pengajaran: ['Hati yang tidak terikat dengan dunia didekatkan kepada Allah.', 'Tidak tamak terhadap milik orang lain menjadikan kita disenangi.'],
    aplikasi: 'Bersyukur dengan apa yang ada dan tidak iri hati dengan kelebihan jiran.',
    kuiz: { soalan: 'Bagaimana untuk disayangi manusia menurut hadis ini?', pilihan: ['Tidak tamak terhadap apa yang dimiliki manusia', 'Meminta-minta', 'Menunjuk-nunjuk', 'Bercakap besar'], jawapan: 0 }
  },
  {
    no: 32,
    tema: 'Tiada mudarat dan tiada membalas mudarat',
    perawi: 'Abu Sa‘id al-Khudri r.a.',
    sumber: 'Hadis hasan riwayat Ibn Majah, al-Daraqutni dan lain-lain; juga Malik dalam al-Muwatta’ secara mursal',
    terjemahan: 'Rasulullah SAW bersabda: "Tidak boleh memudaratkan (diri) dan tidak boleh memudaratkan (orang lain)."',
    pengajaran: ['Kaedah besar fiqh: kemudaratan mesti dihilangkan.', 'Tidak membalas keburukan dengan keburukan.'],
    aplikasi: 'Tidak meletakkan kenderaan sehingga menghalang laluan jiran atau laluan kecemasan.',
    kuiz: { soalan: 'Hadis ini melarang kita…', pilihan: ['Memudaratkan diri dan orang lain', 'Bersedekah', 'Bersukan', 'Belajar'], jawapan: 0 }
  },
  {
    no: 33,
    tema: 'Pembuktian dan sumpah',
    perawi: 'Abdullah bin Abbas r.a.',
    sumber: 'Hadis hasan riwayat al-Baihaqi dan lain-lain; sebahagiannya dalam al-Sahihain',
    terjemahan:
      'Rasulullah SAW bersabda: "Sekiranya manusia diberi (apa yang mereka dakwa) hanya dengan dakwaan mereka, nescaya ada orang yang mendakwa harta dan darah suatu kaum. Akan tetapi bukti dikemukakan oleh orang yang mendakwa, dan sumpah ke atas orang yang menafikan."',
    pengajaran: ['Keadilan memerlukan bukti, bukan dakwaan semata-mata.', 'Asas penting dalam sistem kehakiman Islam.'],
    aplikasi: 'Tidak mudah mempercayai dan menyebarkan tuduhan tanpa bukti.',
    kuiz: { soalan: 'Siapakah yang perlu mengemukakan bukti?', pilihan: ['Orang yang mendakwa', 'Orang yang dituduh', 'Saksi palsu', 'Sesiapa sahaja'], jawapan: 0 }
  },
  {
    no: 34,
    tema: 'Mencegah kemungkaran mengikut kemampuan',
    perawi: 'Abu Sa‘id al-Khudri r.a.',
    sumber: 'Riwayat Muslim',
    terjemahan:
      'Aku mendengar Rasulullah SAW bersabda: "Sesiapa antara kamu yang melihat kemungkaran, hendaklah dia mengubahnya dengan tangannya. Jika tidak mampu, maka dengan lisannya. Jika tidak mampu, maka dengan hatinya, dan itulah selemah-lemah iman."',
    pengajaran: ['Peringkat mencegah kemungkaran mengikut kemampuan dan kuasa.', 'Teguran dibuat dengan hikmah tanpa menimbulkan kemudaratan lebih besar.'],
    aplikasi: 'Melihat rakan membuang sampah merata-rata, kita menasihatinya dengan baik.',
    kuiz: { soalan: 'Peringkat paling lemah dalam mencegah kemungkaran ialah dengan…', pilihan: ['Hati', 'Tangan', 'Lisan', 'Surat'], jawapan: 0 }
  },
  {
    no: 35,
    tema: 'Persaudaraan Islam',
    perawi: 'Abu Hurairah r.a.',
    sumber: 'Riwayat Muslim',
    terjemahan:
      'Rasulullah SAW bersabda: "Janganlah kamu saling berhasad, saling menaikkan harga (untuk menipu), saling membenci, saling membelakangi, dan janganlah sebahagian kamu menjual di atas jualan sebahagian yang lain. Jadilah kamu hamba-hamba Allah yang bersaudara. Seorang Muslim ialah saudara Muslim yang lain; dia tidak menzaliminya, tidak membiarkannya (tanpa pertolongan), tidak mendustainya dan tidak menghinanya. Takwa itu di sini," sambil baginda menunjuk ke dadanya tiga kali. "Cukuplah seseorang itu dianggap jahat apabila dia menghina saudaranya yang Muslim. Setiap Muslim ke atas Muslim yang lain haram darahnya, hartanya dan kehormatannya."',
    pengajaran: ['Larangan hasad, benci dan menghina sesama Muslim.', 'Takwa terletak di dalam hati.'],
    aplikasi: 'Tidak memperlekeh jemaah yang masih belajar membaca al-Quran.',
    kuiz: { soalan: 'Di manakah takwa menurut isyarat Nabi SAW dalam hadis ini?', pilihan: ['Di dalam dada (hati)', 'Pada pakaian', 'Pada wajah', 'Pada harta'], jawapan: 0 }
  },
  {
    no: 36,
    tema: 'Membantu dan memudahkan urusan orang',
    perawi: 'Abu Hurairah r.a.',
    sumber: 'Riwayat Muslim dengan lafaz ini',
    terjemahan:
      'Nabi SAW bersabda: "Sesiapa yang melepaskan seorang mukmin daripada satu kesusahan dunia, Allah akan melepaskannya daripada satu kesusahan hari kiamat. Sesiapa yang memudahkan orang yang dalam kesempitan, Allah akan memudahkannya di dunia dan akhirat. Sesiapa yang menutup aib seorang Muslim, Allah akan menutup aibnya di dunia dan akhirat. Allah sentiasa menolong hamba-Nya selagi hamba itu menolong saudaranya. Sesiapa yang menempuh jalan untuk menuntut ilmu, Allah memudahkan baginya jalan ke syurga. Tidaklah suatu kaum berhimpun di salah sebuah rumah Allah, membaca kitab Allah dan mempelajarinya sesama mereka, melainkan turun ke atas mereka ketenangan, mereka diliputi rahmat, dikelilingi malaikat dan Allah menyebut mereka dalam kalangan makhluk di sisi-Nya. Sesiapa yang lambat amalannya, tidak akan dipercepatkan oleh keturunannya."',
    pengajaran: ['Menolong orang lain mengundang pertolongan Allah.', 'Kelebihan majlis ilmu di rumah Allah.'],
    aplikasi: 'Menghadiri kuliah Maghrib di surau dan membantu jiran yang sedang susah.',
    kuiz: { soalan: 'Apakah ganjaran bagi orang yang menempuh jalan menuntut ilmu?', pilihan: ['Allah memudahkan jalannya ke syurga', 'Mendapat harta', 'Menjadi terkenal', 'Tiada apa-apa'], jawapan: 0 }
  },
  {
    no: 37,
    tema: 'Keluasan kurnia Allah',
    perawi: 'Abdullah bin Abbas r.a.',
    sumber: 'Riwayat al-Bukhari dan Muslim',
    terjemahan:
      'Rasulullah SAW meriwayatkan daripada Tuhannya: "Sesungguhnya Allah menulis kebaikan dan kejahatan, kemudian menjelaskannya. Sesiapa yang berniat melakukan kebaikan tetapi tidak melakukannya, Allah menulisnya di sisi-Nya sebagai satu kebaikan yang sempurna. Jika dia berniat lalu melakukannya, Allah menulisnya sepuluh kebaikan hingga tujuh ratus kali ganda dan lebih banyak lagi. Jika dia berniat melakukan kejahatan tetapi tidak melakukannya, Allah menulisnya sebagai satu kebaikan yang sempurna. Jika dia berniat lalu melakukannya, Allah menulisnya sebagai satu kejahatan sahaja."',
    pengajaran: ['Rahmat Allah sangat luas dalam menilai amalan.', 'Niat baik sudah bernilai walaupun belum terlaksana.'],
    aplikasi: 'Berniat untuk bersedekah setiap kali ke surau walaupun belum tentu ada wang lebih.',
    kuiz: { soalan: 'Niat baik yang belum dilakukan ditulis sebagai…', pilihan: ['Satu kebaikan', 'Satu kejahatan', 'Tidak ditulis', 'Sepuluh kejahatan'], jawapan: 0 }
  },
  {
    no: 38,
    tema: 'Mendekatkan diri kepada Allah',
    perawi: 'Abu Hurairah r.a.',
    sumber: 'Riwayat al-Bukhari (hadis qudsi)',
    terjemahan:
      'Rasulullah SAW bersabda: Allah Taala berfirman: "Sesiapa yang memusuhi wali-Ku, Aku isytiharkan perang terhadapnya. Tidaklah hamba-Ku mendekatkan diri kepada-Ku dengan sesuatu yang lebih Aku sukai daripada apa yang Aku wajibkan ke atasnya. Hamba-Ku sentiasa mendekatkan diri kepada-Ku dengan amalan sunat sehingga Aku mencintainya. Apabila Aku mencintainya, Aku menjadi pendengarannya yang dia mendengar dengannya, penglihatannya yang dia melihat dengannya, tangannya yang dia bertindak dengannya, dan kakinya yang dia berjalan dengannya. Jika dia meminta kepada-Ku, pasti Aku memberinya; dan jika dia memohon perlindungan kepada-Ku, pasti Aku melindunginya."',
    pengajaran: ['Amalan wajib didahulukan, kemudian ditambah dengan sunat.', 'Kecintaan Allah membimbing seluruh anggota hamba-Nya.'],
    aplikasi: 'Selepas menjaga solat fardu, menambah solat sunat rawatib secara berperingkat.',
    kuiz: { soalan: 'Amalan yang paling Allah sukai untuk mendekatkan diri ialah…', pilihan: ['Amalan yang diwajibkan', 'Amalan yang menunjuk-nunjuk', 'Amalan yang berat sahaja', 'Amalan orang lain'], jawapan: 0 },
    nota: 'Maksud "Aku menjadi pendengarannya…" ialah bimbingan dan pertolongan Allah kepada anggota hamba-Nya, sebagaimana dihuraikan ulama.'
  },
  {
    no: 39,
    tema: 'Kemaafan atas kesilapan, lupa dan paksaan',
    perawi: 'Abdullah bin Abbas r.a.',
    sumber: 'Hadis hasan riwayat Ibn Majah (no. 2045), al-Baihaqi dan lain-lain',
    terjemahan: 'Rasulullah SAW bersabda: "Sesungguhnya Allah memaafkan bagiku daripada umatku: kesilapan (tidak sengaja), lupa, dan apa yang mereka dipaksa melakukannya."',
    pengajaran: ['Islam tidak membebankan perkara di luar kawalan.', 'Asas kepada hukum orang yang terlupa dalam ibadah.'],
    aplikasi: 'Orang yang terlupa lalu makan ketika berpuasa, puasanya tidak batal dan dia meneruskan puasa.',
    kuiz: { soalan: 'Perkara manakah yang dimaafkan menurut hadis ini?', pilihan: ['Kesilapan, lupa dan paksaan', 'Sengaja melanggar', 'Malas', 'Berbohong'], jawapan: 0 }
  },
  {
    no: 40,
    tema: 'Hidup di dunia seperti perantau',
    perawi: 'Abdullah bin Umar r.a.',
    sumber: 'Riwayat al-Bukhari',
    terjemahan:
      'Rasulullah SAW memegang bahuku dan bersabda: "Jadilah engkau di dunia seolah-olah orang asing atau pengembara." Ibn Umar r.a. berkata: "Apabila engkau berada pada waktu petang, jangan menunggu waktu pagi; apabila engkau berada pada waktu pagi, jangan menunggu waktu petang. Gunakanlah masa sihatmu untuk masa sakitmu, dan masa hidupmu untuk kematianmu."',
    pengajaran: ['Dunia ialah persinggahan, bukan tempat menetap.', 'Merebut masa sihat dan hidup untuk beramal.'],
    aplikasi: 'Tidak menangguhkan taubat dan amal kebaikan.',
    kuiz: { soalan: 'Nabi SAW menyuruh kita hidup di dunia seperti…', pilihan: ['Orang asing atau pengembara', 'Raja', 'Orang yang kekal selamanya', 'Pelancong yang leka'], jawapan: 0 }
  },
  {
    no: 41,
    tema: 'Hawa nafsu mengikut ajaran Nabi',
    perawi: 'Abdullah bin ‘Amr bin al-‘As r.a.',
    sumber: 'Dinilai hasan sahih oleh Imam al-Nawawi; diriwayatkan dalam Kitab al-Hujjah',
    terjemahan: 'Rasulullah SAW bersabda: "Tidak sempurna iman seseorang daripada kamu sehingga hawa nafsunya mengikut apa yang aku bawa."',
    pengajaran: ['Kesempurnaan iman apabila keinginan tunduk kepada syariat.', 'Melatih nafsu secara berterusan.'],
    aplikasi: 'Menutup televisyen apabila azan berkumandang dan bersiap untuk solat.',
    kuiz: { soalan: 'Kesempurnaan iman apabila hawa nafsu…', pilihan: ['Mengikut ajaran Nabi SAW', 'Dituruti sepenuhnya', 'Dibiarkan bebas', 'Mengikut trend'], jawapan: 0 },
    nota: 'Imam al-Nawawi menilainya hasan sahih, manakala sebahagian ulama hadis seperti Ibn Rajab al-Hanbali menilai sanadnya lemah. Maknanya disokong oleh nas-nas lain.'
  },
  {
    no: 42,
    tema: 'Keluasan keampunan Allah',
    perawi: 'Anas bin Malik r.a.',
    sumber: 'Riwayat al-Tirmidhi (no. 3540); kata beliau: hasan sahih',
    terjemahan:
      'Aku mendengar Rasulullah SAW bersabda: Allah Taala berfirman: "Wahai anak Adam, selagi engkau berdoa dan berharap kepada-Ku, Aku akan mengampunkanmu atas apa yang ada padamu dan Aku tidak peduli. Wahai anak Adam, sekiranya dosamu mencapai awan di langit kemudian engkau memohon ampun kepada-Ku, Aku akan mengampunkanmu. Wahai anak Adam, sekiranya engkau datang kepada-Ku dengan dosa sepenuh bumi, kemudian engkau menemui-Ku tanpa menyekutukan-Ku dengan sesuatu pun, nescaya Aku datang kepadamu dengan keampunan sepenuh bumi."',
    pengajaran: ['Jangan berputus asa daripada rahmat Allah.', 'Doa, istighfar dan tauhid ialah sebab keampunan.'],
    aplikasi: 'Membiasakan istighfar selepas solat dan sebelum tidur.',
    kuiz: { soalan: 'Apakah tiga sebab keampunan yang disebut dalam hadis ini?', pilihan: ['Doa, istighfar dan tauhid', 'Harta, pangkat dan keturunan', 'Tidur, makan dan rehat', 'Pujian manusia'], jawapan: 0 }
  }
];

const ar = arabic as Record<string, string>;
export const HADIS40 = data.map((h) => ({ ...h, arab: ar[String(h.no)] ?? '' }));
export type Hadith40WithArabic = (typeof HADIS40)[number];

export function hadisHariIni(dateKey: string) {
  // Pilih satu hadis setiap hari secara tetap (sama untuk semua pengguna pada tarikh yang sama)
  const [y, m, d] = dateKey.split('-').map(Number);
  const dayNo = Math.floor(Date.UTC(y, m - 1, d) / 86400000);
  return HADIS40[dayNo % HADIS40.length];
}
