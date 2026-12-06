/* Lights of the Old City — tour content (Hebrew / English / Russian).
   Quotes: English Bible = King James Version (public domain); Russian Bible = Synodal translation;
   Josephus = Whiston translation (1737). Hebrew renderings of Greek sources are free translations. */
(function () {
const L = (he, en, ru) => ({ he, en, ru });
const T = 'https://thumb.wikimedia.org/wikipedia/commons/thumb/';
const U = 'https://upload.wikimedia.org/wikipedia/commons/';

const IMG = {
  notre: { u: T + 'f/fc/Jerusalem_Notre_Dame_de_France_night.jpg/960px-Jerusalem_Notre_Dame_de_France_night.jpg', by: 'Djampa', lic: 'CC BY-SA 4.0', f: 'Jerusalem_Notre_Dame_de_France_night.jpg' },
  star: { u: T + '5/54/The_Star_of_the_Nativity_-_in_the_Church_of_the_Nativity_at_Bethlehem%2C_where_the_silver_star_marks_the_birthplace_of_Jesus_Art.IWMART1530.jpg/960px-The_Star_of_the_Nativity_-_in_the_Church_of_the_Nativity_at_Bethlehem%2C_where_the_silver_star_marks_the_birthplace_of_Jesus_Art.IWMART1530.jpg', by: 'James McBey (1918)', lic: 'Public domain', f: 'The_Star_of_the_Nativity_-_in_the_Church_of_the_Nativity_at_Bethlehem,_where_the_silver_star_marks_the_birthplace_of_Jesus_Art.IWMART1530.jpg' },
  damascus: { u: T + 'e/ed/Jerusalem_Damaskustor_BW_1.jpg/960px-Jerusalem_Damaskustor_BW_1.jpg', by: 'Berthold Werner', lic: 'CC BY-SA 3.0', f: 'Jerusalem_Damaskustor_BW_1.jpg' },
  madaba: { u: T + '8/86/The_Madaba_Map_%28detail_of_Jerusalem%29%2C_part_of_a_floor_mosaic_in_the_early_Byzantine_church_of_Saint_George_depicting_the_Holy_Land_in_the_6th_century_AD%2C_Madaba%2C_Jordan_%2834446452082%29.jpg/960px-thumbnail.jpg', by: 'Carole Raddato', lic: 'CC BY-SA 2.0', f: 'The_Madaba_Map_(detail_of_Jerusalem),_part_of_a_floor_mosaic_in_the_early_Byzantine_church_of_Saint_George_depicting_the_Holy_Land_in_the_6th_century_AD,_Madaba,_Jordan_(34446452082).jpg' },
  kanafeh: { u: T + '2/24/Nablus_souq_kanafeh.jpg/960px-Nablus_souq_kanafeh.jpg', by: 'Guillaume Paumier', lic: 'CC BY 2.0', f: 'Nablus_souq_kanafeh.jpg' },
  antonia: { u: T + 'e/ef/The_Antonia_Fortress.jpg/960px-The_Antonia_Fortress.jpg', by: 'Ariely', lic: 'CC BY 3.0', f: 'The_Antonia_Fortress.jpg' },
  flag: { u: T + '8/8d/Geisselungskapelle_BW_1.JPG/960px-Geisselungskapelle_BW_1.JPG', by: 'Berthold Werner', lic: 'CC BY-SA 3.0', f: 'Geisselungskapelle_BW_1.JPG' },
  ecce: { u: T + '7/7c/Jerusalem_Via_Dolorosa_BW_15.JPG/960px-Jerusalem_Via_Dolorosa_BW_15.JPG', by: 'Berthold Werner', lic: 'CC BY-SA 3.0', f: 'Jerusalem_Via_Dolorosa_BW_15.JPG' },
  ecceOld: { u: T + '4/41/Via_Dolorosa_-_the_Ecce_Homo_Arch_%28NYPL_b10607452-80269%29.jpg/960px-Via_Dolorosa_-_the_Ecce_Homo_Arch_%28NYPL_b10607452-80269%29.jpg', by: 'New York Public Library', lic: 'Public domain', f: 'Via_Dolorosa_-_the_Ecce_Homo_Arch_(NYPL_b10607452-80269).jpg' },
  roof: { u: T + 'f/ff/View_roof_Austrian_Hospice_Jerusalem.jpg/960px-View_roof_Austrian_Hospice_Jerusalem.jpg', by: 'Pilettes', lic: 'CC BY-SA 3.0', f: 'View_roof_Austrian_Hospice_Jerusalem.jpg' },
  st3: { u: T + 'c/c0/Station_III_relief_1913_%28511143801%29.jpg/960px-Station_III_relief_1913_%28511143801%29.jpg', by: 'James Emery', lic: 'CC BY 2.0', f: 'Station_III_relief_1913_(511143801).jpg' },
  st5: { u: T + '9/98/Jerusalem_Via_Dolorosa_BW_13.JPG/960px-Jerusalem_Via_Dolorosa_BW_13.JPG', by: 'Berthold Werner', lic: 'Public domain', f: 'Jerusalem_Via_Dolorosa_BW_13.JPG' },
  st8: { u: T + 'f/fd/Eighth_Station._Via_Dolorosa_%284260903445%29.jpg/960px-Eighth_Station._Via_Dolorosa_%284260903445%29.jpg', by: 'Kyle Taylor', lic: 'CC BY 2.0', f: 'Eighth_Station._Via_Dolorosa_(4260903445).jpg' },
  ethiopian: { u: T + 'a/a9/The_Ethiopian_Monastery_of_Deir_al-Sultan_%284237872518%29.jpg/960px-The_Ethiopian_Monastery_of_Deir_al-Sultan_%284237872518%29.jpg', by: 'Flavio~', lic: 'CC BY 2.0', f: 'The_Ethiopian_Monastery_of_Deir_al-Sultan_(4237872518).jpg' },
  sepulchre: { u: T + '6/6d/Church_of_the_Holy_Sepulchre_by_Gerd_Eichmann_%28cropped%29.jpg/960px-Church_of_the_Holy_Sepulchre_by_Gerd_Eichmann_%28cropped%29.jpg', by: 'Gerd Eichmann', lic: 'CC BY-SA 4.0', f: 'Church_of_the_Holy_Sepulchre_by_Gerd_Eichmann_(cropped).jpg' },
  ladder: { u: U + 'd/dc/Immovable_ladder_on_ledge_over_entrance_to_Church_of_the_Holy_Sepulchre.jpg', by: 'Seetheholyland.net', lic: 'CC BY-SA 2.0', f: 'Immovable_ladder_on_ledge_over_entrance_to_Church_of_the_Holy_Sepulchre.jpg' },
  golgotha: { u: T + '1/19/Golgotha_chapel%2C_Holy_Sepulchre_2010.jpg/960px-Golgotha_chapel%2C_Holy_Sepulchre_2010.jpg', by: 'Wknight94', lic: 'CC BY-SA 3.0', f: 'Golgotha_chapel,_Holy_Sepulchre_2010.jpg' },
  anoint: { u: T + '4/4c/Stone_of_Anointing_Holy_Sepulchre_2022.jpg/960px-Stone_of_Anointing_Holy_Sepulchre_2022.jpg', by: 'Middle East Minorities', lic: 'CC BY 4.0', f: 'Stone_of_Anointing_Holy_Sepulchre_2022.jpg' },
  graffiti: { u: T + '0/0a/Holy_Land_2018_%281%29_P031_Holy_Sepulchre_Crusader_Graffiti.jpg/960px-Holy_Land_2018_%281%29_P031_Holy_Sepulchre_Crusader_Graffiti.jpg', by: 'Fallaner', lic: 'CC BY-SA 4.0', f: 'Holy_Land_2018_(1)_P031_Holy_Sepulchre_Crusader_Graffiti.jpg' },
  cardo: { u: T + '7/76/CardoAeliae.JPG/960px-CardoAeliae.JPG', by: 'Olivier Lévy', lic: 'CC BY-SA 3.0', f: 'CardoAeliae.JPG' },
  menorah: { u: T + '8/89/Model_of_the_Menorah_Temple_-_next_to_the_Temple_Institute.jpg/960px-Model_of_the_Menorah_Temple_-_next_to_the_Temple_Institute.jpg', by: 'Edmund Gall', lic: 'CC BY-SA 2.0', f: 'Model_of_the_Menorah_Temple_-_next_to_the_Temple_Institute.jpg' },
  kotel: { u: T + '1/17/Westernwall2.jpg/960px-Westernwall2.jpg', by: 'Golasso', lic: 'CC BY-SA 4.0', f: 'Westernwall2.jpg' },
  hurva: { u: T + '0/01/Hurva_Synagogue%2C_Jerusalem_-_%284674131247%29.jpg/960px-Hurva_Synagogue%2C_Jerusalem_-_%284674131247%29.jpg', by: 'Emmanuel Dyan', lic: 'CC BY 2.0', f: 'Hurva_Synagogue,_Jerusalem_-_(4674131247).jpg' },
  hurva1967: { u: 'https://upload.wikimedia.org/wikipedia/commons/e/ed/Ruins_of_Hurva_synagogue%2C_Jerusalem_1967.jpg', by: 'Unknown author', lic: 'Public domain', f: 'Ruins_of_Hurva_synagogue,_Jerusalem_1967.jpg' },
  cenacle: { u: U + '5/54/Cenacle_on_Mount_Zion.jpg', by: 'Seetheholyland.net', lic: 'CC BY-SA 2.0', f: 'Cenacle_on_Mount_Zion.jpg' },
  ziongate: { u: T + '3/3a/Jerusalem_Ziongate_BW_4.JPG/960px-Jerusalem_Ziongate_BW_4.JPG', by: 'Berthold Werner', lic: 'CC BY-SA 3.0', f: 'Jerusalem_Ziongate_BW_4.JPG' },
  dormition: { u: T + 'a/a9/ISR-2015-Jerusalem-Dormition_Abbey.jpg/960px-ISR-2015-Jerusalem-Dormition_Abbey.jpg', by: 'Godot13', lic: 'CC BY-SA 4.0', f: 'ISR-2015-Jerusalem-Dormition_Abbey.jpg' },
  crypt: { u: T + 'b/b4/Crypt_of_Mary_in_Dormition_Abbey_Jerusalem.jpg/960px-Crypt_of_Mary_in_Dormition_Abbey_Jerusalem.jpg', by: 'Leifern', lic: 'CC BY-SA 3.0', f: 'Crypt_of_Mary_in_Dormition_Abbey_Jerusalem.jpg' },
  gallicantu: { u: T + 'b/b8/Saint_Peter_in_Gallicantu_%289198076449%29.jpg/960px-Saint_Peter_in_Gallicantu_%289198076449%29.jpg', by: 'someone10x', lic: 'CC BY 2.0', f: 'Saint_Peter_in_Gallicantu_(9198076449).jpg' },
  stjames: { u: T + '8/87/Inside_Saint_James_Cathedral_in_the_Armenian_Quarter_of_Jerusalem.jpg/960px-Inside_Saint_James_Cathedral_in_the_Armenian_Quarter_of_Jerusalem.jpg', by: 'Claudius Prößer', lic: 'CC BY 2.0', f: 'Inside_Saint_James_Cathedral_in_the_Armenian_Quarter_of_Jerusalem.jpg' },
  jaffa: { u: T + 'c/c5/Jaffa_Gate_and_1898_breach_in_the_wall.jpg/960px-Jaffa_Gate_and_1898_breach_in_the_wall.jpg', by: 'Paul Arps', lic: 'CC BY 2.0', f: 'Jaffa_Gate_and_1898_breach_in_the_wall.jpg' },
  entry1917: { u: U + 'c/c8/The_Entry_of_the_Allies_into_Jerusalem_-_the_representatives_of_the_Allied_Powers_entered_by_the_old_Jaffa_Gate_on_foot._To_the_left_is_the_Tower_of_David_and_the_breach_in_the_walls_which_was_made_by_the_Turks_Art.IWMART2929.jpg', by: 'James McBey (1917)', lic: 'Public domain', f: 'The_Entry_of_the_Allies_into_Jerusalem_-_the_representatives_of_the_Allied_Powers_entered_by_the_old_Jaffa_Gate_on_foot._To_the_left_is_the_Tower_of_David_and_the_breach_in_the_walls_which_was_made_by_the_Turks_Art.IWMART2929.jpg' }
};

const cap = {
  notre: L('נוטרדאם, ובראשה פסל מרים והתינוק', 'Notre Dame, crowned by Mary and the Child', 'Нотр-Дам со статуей Марии с Младенцем'),
  star: L('כוכב הכסף במערת המולד, בית לחם (רישום מ־1918)', 'The silver star in the Grotto of the Nativity, Bethlehem (drawing, 1918)', 'Серебряная звезда в пещере Рождества, Вифлеем (рисунок 1918 г.)'),
  damascus: L('שער שכם', 'Damascus Gate', 'Дамасские ворота'),
  madaba: L('ירושלים במפת מידבא, המאה ה־6: השער והעמוד משמאל, הקרדו באמצע', 'Jerusalem on the Madaba map, 6th c.: the gate and column at left, the Cardo across the middle', 'Иерусалим на карте из Мадабы, VI в.: ворота и колонна слева, Кардо посередине'),
  kanafeh: L('כנאפה', 'Kanafeh', 'Кнафе'),
  antonia: L('מצודת אנטוניה – בדגם ירושלים בימי הבית השני', 'The Antonia fortress — in the model of Second Temple Jerusalem', 'Крепость Антония — на макете Иерусалима времён Второго Храма'),
  flag: L('קפלת ההלקאה', 'Chapel of the Flagellation', 'Капелла Бичевания'),
  ecce: L('קשת אקה הומו מעל ויה דולורוזה', 'The Ecce Homo arch over the Via Dolorosa', 'Арка Ecce Homo над Виа Долорозой'),
  ecceOld: L('הקשת בצילום ישן', 'The arch in an old photograph', 'Арка на старой фотографии'),
  roof: L('הנוף מגג ההוספיס האוסטרי', 'The view from the Austrian Hospice roof', 'Вид с крыши Австрийского хосписа'),
  st3: L('התבליט מעל תחנה III', 'The relief above Station III', 'Рельеф над остановкой III'),
  st5: L('תחנה V – שמעון הקירני', 'Station V — Simon of Cyrene', 'Остановка V — Симон Киринеянин'),
  st8: L('תחנה VIII', 'Station VIII', 'Остановка VIII'),
  ethiopian: L('המנזר האתיופי על הגג', 'The Ethiopian monastery on the roof', 'Эфиопский монастырь на крыше'),
  sepulchre: L('חזית כנסיית הקבר', 'The façade of the Holy Sepulchre', 'Фасад храма Гроба Господня'),
  ladder: L('הסולם שאף אחד לא מזיז', 'The Immovable Ladder', 'Недвижимая лестница'),
  golgotha: L('קפלת גולגותא', 'The Golgotha chapel', 'Голгофа'),
  anoint: L('אבן המשיחה', 'The Stone of Anointing', 'Камень помазания'),
  graffiti: L('צלבים שחרטו עולי רגל צלבנים', 'Crosses carved by Crusader-era pilgrims', 'Кресты, вырезанные паломниками эпохи крестоносцев'),
  cardo: L('הקרדו ברובע היהודי', 'The Cardo in the Jewish Quarter', 'Кардо в Еврейском квартале'),
  menorah: L('מנורת הזהב', 'The golden menorah', 'Золотая менора'),
  kotel: L('הכותל המערבי', 'The Western Wall', 'Стена Плача'),
  hurva: L('בית הכנסת החורבה, שנבנה מחדש ב־2010', 'The Hurva Synagogue, rebuilt in 2010', 'Синагога Хурва, отстроенная в 2010 году'),
  hurva1967: L('הקשת והחורבות של בית הכנסת, 1967', 'The ruins of the synagogue, 1967', 'Руины синагоги, 1967 год'),
  cenacle: L('חדר הסעודה האחרונה', 'The Room of the Last Supper', 'Сионская горница'),
  ziongate: L('שער ציון וסימני הקרבות', 'Zion Gate and its battle scars', 'Сионские ворота со следами боёв'),
  dormition: L('כנסיית הדורמיציון', 'The Dormition Abbey', 'Аббатство Успения'),
  crypt: L('מרים ה"ישנה" בקריפטה', 'Mary asleep, in the crypt', '«Уснувшая» Мария в крипте'),
  gallicantu: L('סן פייטרו בגליקנטו', 'St. Peter in Gallicantu', 'Церковь Св. Петра in Gallicantu'),
  stjames: L('קתדרלת סנט ג׳יימס ומנורות השמן', 'St. James Cathedral and its oil lamps', 'Собор Св. Иакова и его лампады'),
  jaffa: L('שער יפו והפרצה מ־1898', 'Jaffa Gate and the 1898 breach', 'Яффские ворота и пролом 1898 года'),
  entry1917: L('הכניסה לירושלים, דצמבר 1917 (ציור מאותה שנה)', 'The entry into Jerusalem, December 1917 (painting from that year)', 'Вступление в Иерусалим, декабрь 1917 (картина того же года)')
};
for (const k in cap) IMG[k].cap = cap[k];

const SRC = {
  kjv: L('', 'King James Version', ''),
  syn: L('', '', 'Синодальный перевод'),
  freeHe: 'תרגום חופשי'
};

// ---------- STOPS ----------
const stops = [
{
  id: 'start', ll: [31.78018, 35.22624], min: 15, kind: 'core',
  title: L('פתיחה: סיפור שמתחיל בבית לחם', 'Prologue: A Story That Begins in Bethlehem', 'Пролог: история, которая начинается в Вифлееме'),
  place: L('נוטרדאם, מול שער החדש', 'Notre Dame, opposite the New Gate', 'Нотр-Дам, напротив Новых ворот'),
  img: ['notre', 'star'],
  story: L([
    'הרימו את העיניים לגג הבניין הענק: פסל של אם שמחזיקה תינוק. אלה מרים והתינוק ישו – שתי הדמויות הראשיות של חג המולד. "נוטרדאם" פירושו בצרפתית "גבירתנו", כלומר מרים. עולי רגל צרפתים בנו כאן אכסניה בין 1884 ל־1904, והיום היא שייכת לוותיקן.',
    'חג המולד בדקה אחת: לפני כאלפיים שנה, כשיהודה הייתה תחת שלטון רומא, נערה יהודייה מנצרת בשם מרים הייתה מאורסת לנגר בשם יוסף. לפי הבשורות היא ילדה בבית לחם, כ־9 ק״מ דרומית מכאן, והשכיבה את התינוק באבוס – שוקת האוכל של הבהמות – כי לא היה להם מקום באכסניה. רועים ומגושים (חכמים מן המזרח) באו לראות אותו. שמו: ישוע. הנוצרים מאמינים שהוא המשיח – ו"כריסטוס" ביוונית פירושו בדיוק "משיח": מי שנמשח בשמן.',
    'ועוד סיפור מהמקום הזה: בין 1948 ל־1967 העיר הייתה מחולקת. קו שביתת הנשק עבר ממש כאן – על החומות שממול ישבו חיילי הלגיון הירדני, ובניין נוטרדאם היה עמדה ישראלית בקו החזית, ולכן נפגע קשות. שער החדש ושער יפו נחסמו, והמעבר היחיד בין שני חלקי העיר היה "מעבר מנדלבאום", כקילומטר צפונה מכאן.',
    'בשני הימים האלה נעבור בין שני חגי האור: היום – המצודה, החשמונאים, הורדוס, ואלנבי שנכנס לעיר בחנוכה; מחר – היום האחרון בסיפור של ישו, מהסעודה האחרונה ועד הקבר. ונגלה שחנוכה מסתתר כמעט בכל תחנה.'
  ], [
    'Look up at the roof of this huge building: a statue of a mother holding a baby. That’s Mary and baby Jesus — the two main characters of Christmas. "Notre Dame" is French for "Our Lady", meaning Mary. French pilgrims built this guesthouse between 1884 and 1904; today it belongs to the Vatican.',
    'Christmas in one minute: about 2,000 years ago, when Judea was ruled by Rome, a young Jewish woman from Nazareth named Mary (Miriam) was engaged to a carpenter named Joseph (Yosef). According to the Gospels she gave birth in Bethlehem, about 9 km south of here, and laid the baby in a manger — the animals’ feeding trough — because there was no room at the inn. Shepherds and wise men from the East came to see him. His name: Yeshua — Jesus. Christians believe he is the Messiah, and "Christ" is simply Greek for Messiah: the one anointed with oil.',
    'One more story from this spot: from 1948 to 1967 the city was divided. The armistice line ran right here — Jordanian Arab Legion soldiers held the walls opposite, and Notre Dame was an Israeli front-line position, which is why it was badly damaged. The New Gate and Jaffa Gate were sealed, and the only crossing between the two halves of the city was the "Mandelbaum Gate", about a kilometre north of here.',
    'Over these two days we move between two festivals of light: today — the citadel, the Hasmoneans, Herod, and Allenby, who entered the city on Hanukkah; tomorrow — the last day of Jesus’s story, from the Last Supper to the tomb. And we’ll find Hanukkah hiding at almost every stop.'
  ], [
    'Поднимите глаза на крышу этого огромного здания: статуя матери с младенцем на руках. Это Мария и младенец Иисус — главные герои Рождества. «Нотр-Дам» по-французски значит «Наша Госпожа», то есть Мария. Французские паломники строили этот гостевой дом с 1884 по 1904 год; сегодня он принадлежит Ватикану.',
    'Рождество за одну минуту: около 2000 лет назад, когда Иудеей правил Рим, молодая еврейка из Назарета по имени Мария (Мирьям) была обручена с плотником Иосифом (Йосефом). По Евангелиям, она родила в Вифлееме, примерно в 9 км к югу отсюда, и положила младенца в ясли — кормушку для скота, — потому что им не нашлось места в гостинице. Посмотреть на него пришли пастухи и волхвы с Востока. Его имя — Йешуа, Иисус. Христиане верят, что он Мессия, а «Христос» — это просто греческое слово «Мессия»: помазанный маслом.',
    'И ещё одна история этого места: с 1948 по 1967 год город был разделён. Линия перемирия проходила прямо здесь — на стенах напротив стояли солдаты Иорданского арабского легиона, а Нотр-Дам был израильской позицией на линии фронта, поэтому здание сильно пострадало. Новые и Яффские ворота были заложены, а единственным переходом между двумя частями города были «Ворота Мандельбаума», примерно в километре к северу отсюда.',
    'За эти два дня мы пройдём между двумя праздниками света: сегодня — цитадель, Хасмонеи, Ирод и Алленби, вошедший в город на Хануку; завтра — последний день истории Иисуса, от Тайной вечери до гробницы. И увидим, что Ханука прячется почти на каждой остановке.'
  ]),
  look: [
    L('הפסל על הגג: מרים מחזיקה את ישו התינוק (הוצב ב־1904).', 'The statue on the roof: Mary holding baby Jesus (placed in 1904).', 'Статуя на крыше: Мария с младенцем Иисусом (установлена в 1904 году).'),
    L('שער החדש ממול – נפרץ בחומה בסוף המאה ה־19, כדי שאנשי השכונות החדשות ייכנסו ישר לרובע הנוצרי.', 'The New Gate across the road — cut into the wall at the end of the 19th century, so people from the new neighborhoods could walk straight into the Christian Quarter.', 'Новые ворота напротив — их пробили в стене в конце XIX века, чтобы жители новых кварталов могли сразу попадать в Христианский квартал.'),
    L('החומה שממול – שם עמדו עמדות הלגיון הירדני עד 1967.', 'The wall opposite — where the Jordanian Legion’s posts stood until 1967.', 'Стена напротив — там до 1967 года стояли посты Иорданского легиона.')
  ],
  quotes: [{
    text: L('וַתֵּלֶד אֶת בְּנָהּ הַבְּכוֹר, וַתַּחְתְּלֵהוּ וַתַּשְׁכִּבֵהוּ בָּאֵבוּס, כִּי לֹא הָיָה לָהֶם מָקוֹם בַּמָּלוֹן.',
      'And she brought forth her firstborn son, and wrapped him in swaddling clothes, and laid him in a manger; because there was no room for them in the inn.',
      'и родила Сына своего Первенца, и спеленала Его, и положила Его в ясли, потому что не было им места в гостинице.'),
    src: L('הבשורה על פי לוקס ב, 7 (תרגום חופשי)', 'Luke 2:7 (King James Version)', 'Лк 2:7 (Синодальный перевод)')
  }],
  spark: { t: 'xmas', text: L(
    'שלושה חגי מולד: בירושלים חוגגים את חג המולד שלוש פעמים – ב־25 בדצמבר (קתולים ופרוטסטנטים), ב־7 בינואר (יוונים־אורתודוקסים, רוסים, קופטים ואתיופים) וב־19 בינואר (ארמנים), בגלל שני לוחות שנה – הגרגוריאני והיוליאני. ובשנות החלוקה? בחג המולד הורשו נוצרים מישראל לעבור במעבר מנדלבאום, כדי להגיע לעיר העתיקה ולבית לחם.',
    'Three Christmases: Jerusalem celebrates Christmas three times — Dec 25 (Catholics & Protestants), Jan 7 (Greek Orthodox, Russians, Copts, Ethiopians) and Jan 19 (Armenians), because of two calendars — Gregorian and Julian. And in the years of division? At Christmas, Christians from Israel were allowed through the Mandelbaum Gate to reach the Old City and Bethlehem.',
    'Три Рождества: в Иерусалиме Рождество празднуют трижды — 25 декабря (католики и протестанты), 7 января (греки-православные, русские, копты, эфиопы) и 19 января (армяне) — из-за двух календарей, григорианского и юлианского. А в годы разделения? На Рождество христианам из Израиля разрешали пройти через Ворота Мандельбаума в Старый город и Вифлеем.') }
},
{
  id: 'kanafeh', ll: [31.78060, 35.23040], min: 20, kind: 'food',
  title: L('יהודית ותעלומת הגבינה החסרה', 'Judith and the Case of the Missing Cheese', 'Юдифь и загадка пропавшего сыра'),
  place: L('ג׳עפר – ממתקים, שוק ח׳אן א־זית', 'Ja’far Sweets, Khan ez-Zeit market', 'Сладости Джафара, рынок Хан эз-Зейт'),
  img: ['kanafeh'],
  story: L([
    'כנאפה: גבינה חמה ונמתחת, בצק פריך, סירופ וחמאה מזוקקת. ולמה היא מתאימה לחנוכה? כי יש מנהג יהודי לאכול מאכלי חלב בחנוכה – בגלל אישה אחת: יהודית.',
    'ספר יהודית נכתב לפני יותר מאלפיים שנה, כנראה בימי החשמונאים. הוא שרד רק ביוונית (אולי תורגם ממקור עברי שאבד), לא נכנס לתנ״ך – אבל הוא חלק מהברית הישנה של הקתולים והאורתודוקסים. שימו לב כבר לפסוק הראשון: "נבוכדנאצר, שמלך בנינוה". אבל נבוכדנאצר היה מלך בבל, ונינוה נחרבה עוד לפניו! חוקרים רבים חושבים שהסופר עשה את זה בכוונה – סימן לקורא ש"היה היה פעם": זה סיפור, לא כרוניקה.',
    'העלילה: הולופרנס, שר הצבא של נבוכדנאצר, צר על העיירה היהודית בתוליה וסוגר את מעיינות המים. אחרי 34 ימים של צמא, ראשי העיר מחליטים להיכנע בעוד חמישה ימים. ואז נכנסת לסיפור יהודית – אלמנה צעירה, עשירה ויראת שמיים, שחיה כבר שלוש שנים וארבעה חודשים באבל. היא נוזפת בזקנים ("מי אתם שתנסו את האלוהים?"), מתפללת, פושטת את השק, מתקשטת – ויוצאת עם שפחתה אל מחנה האויב.',
    'מול הולופרנס היא מספרת שהעיר עומדת לחטוא, ושהיא תגלה לו מתי לתקוף. הוא מוקסם. שלושה ימים היא חיה במחנה, אוכלת רק מהאוכל הכשר שהביאה, ויוצאת בכל לילה לטבול במעיין ולהתפלל. ביום הרביעי הולופרנס עורך משתה, שותה יותר יין מבכל יום בחייו – ונרדם. יהודית לוקחת את חרבו שתלויה ליד המיטה, מכה פעמיים בצווארו, שמה את הראש בשק האוכל, ויוצאת מהמחנה כאילו הלכה להתפלל כמו בכל לילה. בבוקר תולים את הראש על חומת בתוליה, והצבא האשורי נס בבהלה. יהודית שרה שיר הלל – ומתה בשיבה טובה, בגיל 105.',
    'ועכשיו לתעלומה: בספר המקורי אין שום גבינה! יהודית לוקחת יין, שמן, קלי, דבלים ולחם. הגבינה מופיעה רק בגרסאות עבריות מימי הביניים ("מעשה יהודית"): שם היא מאכילה את המצביא גבינה מלוחה, הוא צמא, שותה יין לשוכרה ונרדם. באותם סיפורים העלילה גם עוברת לימי היוונים, ויהודית נעשית קרובת משפחה של החשמונאים – וכך היא "עברה" לחנוכה. משם המנהג: הרמ״א פוסק שאוכלים גבינה בחנוכה בזכות החלב של יהודית.',
    'יהודית הפכה לאחת הגיבורות האהובות באמנות האירופית – קאראווג׳ו, ארטמיזיה ג׳נטילסקי וקלימט ציירו אותה. ובתוספות מובא בשם הרשב״ם שנשים חייבות בנר חנוכה כי הנס נעשה על ידן – "בחנוכה, על ידי יהודית". שיעור הבלשות של היום: תמיד לבדוק את המקור!'
  ], [
    'Kanafeh: hot stretchy cheese, crispy dough, syrup and clarified butter. Why does it suit Hanukkah? Because there’s a Jewish custom to eat dairy on Hanukkah — because of one woman: Judith.',
    'The Book of Judith was written more than 2,000 years ago, probably in Hasmonean times. It survived only in Greek (perhaps translated from a lost Hebrew original); it didn’t make it into the Hebrew Bible, but it is part of the Catholic and Orthodox Old Testament. Look at the very first verse: "Nebuchadnezzar, who reigned in Nineveh". But Nebuchadnezzar was king of Babylon, and Nineveh had been destroyed before his time! Many scholars think the author did this on purpose — a signal to the reader that this is "once upon a time": a story, not a chronicle.',
    'The plot: Holofernes, Nebuchadnezzar’s general, besieges the Jewish town of Bethulia and seizes its springs. After 34 days of thirst, the town elders decide to surrender in five more days. Enter Judith — a young, wealthy, God-fearing widow who has mourned for three years and four months. She scolds the elders ("Who are you to put God to the test?"), prays, takes off her sackcloth, dresses in her finest — and walks out with her maid into the enemy camp.',
    'Before Holofernes she claims the town is about to sin, and that she will tell him when to attack. He is charmed. For three days she lives in the camp, eating only the kosher food she brought, and going out every night to bathe at the spring and pray. On the fourth day Holofernes throws a feast, drinks more wine than on any day of his life — and passes out. Judith takes his sword from beside the bed, strikes his neck twice, puts the head in her food bag, and leaves the camp as if going to pray, as every night. In the morning the head hangs on the wall of Bethulia, and the Assyrian army flees in panic. Judith sings a song of praise — and dies in old age, at 105.',
    'Now the mystery: in the original book there is NO cheese! Judith packs wine, oil, roasted grain, fig cakes and bread. The cheese appears only in medieval Hebrew retellings ("The Tale of Judith"): there she feeds the general salty cheese, he gets thirsty, drinks himself drunk and falls asleep. In those stories the plot also moves to the time of the Greeks, and Judith becomes a relative of the Hasmoneans — and so she "moved" to Hanukkah. Hence the custom: the Rema rules that we eat cheese on Hanukkah thanks to Judith’s milk.',
    'Judith became one of the favorite heroines of European art — Caravaggio, Artemisia Gentileschi and Klimt all painted her. And the Tosafot quote the Rashbam: women must light Hanukkah candles because the miracle came through women — "on Hanukkah, through Judith". Today’s detective lesson: always check the original source!'
  ], [
    'Кнафе: горячий тянущийся сыр, хрустящее тесто, сироп и топлёное масло. Почему оно подходит к Хануке? Потому что есть еврейский обычай есть на Хануку молочное — из-за одной женщины: Юдифи.',
    'Книга Юдифи написана более 2000 лет назад, вероятно, во времена Хасмонеев. Она сохранилась только по-гречески (возможно, это перевод утраченного еврейского оригинала); в еврейскую Библию она не вошла, но входит в Ветхий Завет католиков и православных. Посмотрите на самый первый стих: «Навуходоносор, царствовавший в Ниневии». Но Навуходоносор был царём Вавилона, а Ниневию разрушили ещё до него! Многие исследователи считают, что автор сделал это нарочно — знак читателю: «жили-были», это сказание, а не летопись.',
    'Сюжет: Олоферн, полководец Навуходоносора, осаждает еврейский город Ветилую и захватывает его источники. После 34 дней жажды старейшины решают сдаться через пять дней. И тут появляется Юдифь — молодая, богатая и благочестивая вдова, которая уже три года и четыре месяца носит траур. Она упрекает старейшин («Кто вы такие, чтобы испытывать Бога?»), молится, снимает вретище, наряжается — и вместе со служанкой выходит во вражеский лагерь.',
    'Перед Олоферном она говорит, что город вот-вот согрешит и что она укажет ему, когда нападать. Он очарован. Три дня она живёт в лагере, ест только принесённую с собой кошерную еду и каждую ночь выходит омыться у источника и помолиться. На четвёртый день Олоферн устраивает пир, выпивает больше вина, чем в любой день своей жизни, — и засыпает. Юдифь снимает его меч, висящий у постели, дважды ударяет по шее, кладёт голову в мешок для еды и уходит из лагеря, будто на молитву, как каждую ночь. Утром голову вывешивают на стене Ветилуи, и ассирийское войско в панике бежит. Юдифь поёт хвалебную песнь — и умирает в глубокой старости, в 105 лет.',
    'А теперь загадка: в первоначальной книге НЕТ никакого сыра! Юдифь берёт вино, масло, жареное зерно, смоквы и хлеб. Сыр появляется только в средневековых еврейских пересказах («Сказание о Юдифи»): там она кормит полководца солёным сыром, ему хочется пить, он напивается вином и засыпает. В этих рассказах действие к тому же переносится во времена греков, а Юдифь становится родственницей Хасмонеев — так она «переехала» в Хануку. Отсюда и обычай: Рамо постановляет есть на Хануку сыр в память о молоке Юдифи.',
    'Юдифь стала одной из любимых героинь европейского искусства — её писали Караваджо, Артемизия Джентилески и Климт. А Тосафот приводят слова Рашбама: женщины обязаны зажигать ханукальные свечи, потому что чудо произошло через женщин — «на Хануку — через Юдифь». Урок детектива на сегодня: всегда проверяй первоисточник!'
  ]),
  look: [
    L('מגשי הכנאפה העגולים הענקיים – והצבע הכתום של הבצק.', 'The huge round kanafeh trays — and the orange color of the dough.', 'Огромные круглые подносы с кнафе — и оранжевый цвет теста.'),
    L('איך חותכים ומגישים: חתיכה חמה, ומעל – סירופ ופיסטוקים.', 'How they cut and serve it: a hot slice, topped with syrup and pistachios.', 'Как режут и подают: горячий кусок, сверху сироп и фисташки.')
  ],
  quotes: [{
    text: L('בִּשְׁנַת שְׁתֵּים עֶשְׂרֵה לְמַלְכוּת נְבוּכַדְנֶאצַּר, אֲשֶׁר מָלַךְ עַל אַשּׁוּר בְּנִינְוֵה הָעִיר הַגְּדוֹלָה...',
      'In the twelfth year of the reign of Nabuchodonosor, who reigned in Nineve, the great city…',
      'В двенадцатый год царствования Навуходоносора, который царствовал над ассириянами в великом городе Ниневии…'),
    src: L('ספר יהודית א, 1 (תרגום חופשי מהיוונית) – נבוכדנאצר מעולם לא מלך בנינוה!', 'Judith 1:1 (KJV Apocrypha) — Nebuchadnezzar never reigned in Nineveh!', 'Юдифь 1:1 (перевод) — Навуходоносор никогда не царствовал в Ниневии!')
  }, {
    text: L('וַתִּתֵּן לְשִׁפְחָתָהּ נֹאד יַיִן וּפַךְ שֶׁמֶן, וַתְּמַלֵּא שַׂק קָלִי וּדְבֵלָה וְלֶחֶם טָהוֹר, וַתַּעֲטֹף אֶת כָּל כֵּלֶיהָ וַתִּתֵּן עָלֶיהָ.',
      'Then she gave her maid a bottle of wine, and a cruse of oil, and filled a bag with parched corn, and lumps of figs, and with fine bread; so she folded all these things together, and laid them upon her.',
      'И дала служанке своей мех вина и сосуд масла, и наполнила мешок жареным зерном, смоквами и чистым хлебом, и, завернув всё это, возложила на неё.'),
    src: L('ספר יהודית י, 5 (תרגום חופשי מהיוונית) – אין גבינה!', 'Judith 10:5 (KJV Apocrypha, 1611) — no cheese!', 'Юдифь 10:5 (перевод) — сыра нет!')
  }, {
    text: L('וַתַּךְ פַּעֲמַיִם בְּצַוָּארוֹ בְּכָל כֹּחָהּ, וַתָּסַר אֶת רֹאשׁוֹ מֵעָלָיו.',
      'And she smote twice upon his neck with all her might, and she took away his head from him.',
      'И ударила дважды по шее его изо всей силы своей, и отсекла от него голову его.'),
    src: L('ספר יהודית יג, 8 (תרגום חופשי מהיוונית)', 'Judith 13:8 (KJV Apocrypha)', 'Юдифь 13:8 (перевод)')
  }, {
    text: L('יֵשׁ אוֹמְרִים שֶׁיֵּשׁ לֶאֱכֹל גְּבִינָה בַּחֲנֻכָּה, לְפִי שֶׁהַנֵּס נַעֲשָׂה בְּחָלָב שֶׁהֶאֱכִילָה יְהוּדִית אֶת הָאוֹיֵב.',
      'Some say one should eat cheese on Hanukkah, because the miracle was done through the milk that Judith fed the enemy.',
      'Некоторые говорят, что на Хануку следует есть сыр, ибо чудо свершилось через молоко, которым Юдифь накормила врага.'),
    src: L('הרמ״א, שולחן ערוך אורח חיים תרע, ב (המאה ה־16)', 'Rema (R. Moses Isserles), Shulchan Aruch OC 670:2, 16th c. (translated)', 'Рамо (р. Моше Иссерлес), Шульхан арух, ОХ 670:2, XVI в. (перевод)')
  }, {
    text: L('שֶׁעִיקַּר הַנֵּס הָיָה עַל יָדָן... בַּחֲנֻכָּה – עַל יְדֵי יְהוּדִית.',
      '…for the main miracle came through them… on Hanukkah — through Judith.',
      '…ибо главное чудо произошло через них… на Хануку — через Юдифь.'),
    src: L('תוספות, מגילה ד ע״א, בשם הרשב״ם – למה נשים חייבות בנר חנוכה', 'Tosafot on Megillah 4a, citing the Rashbam — why women light Hanukkah candles (translated)', 'Тосафот к Мегила 4а, со слов Рашбама — почему женщины зажигают ханукальные свечи (перевод)')
  }],
  spark: { t: 'hanukkah', text: L('כנאפה = גבינה + חמאה: "מאכל חנוכה" כפול בביס אחד.', 'Kanafeh = cheese + butter: a double "Hanukkah food" in one bite.', 'Кнафе = сыр + масло: двойная «ханукальная» еда в одном кусочке.') }
},
{
  id: 'antonia', ll: [31.78037, 35.23385], min: 15, kind: 'core',
  title: L('המצודה של החשמונאים', 'The Fortress of the Maccabees', 'Крепость Хасмонеев'),
  place: L('תחנות I–II, ליד שער האריות', 'Stations I–II, near the Lions’ Gate', 'Остановки I–II, у Львиных ворот'),
  img: ['antonia', 'flag'],
  story: L([
    'כאן מתחילה ויה דולורוזה – בלטינית "דרך הייסורים". עולי רגל הולכים בה ב־14 "תחנות", מהמקום שבו ישו נשפט ועד הקבר. התחנות מסומנות בעיגולים עם ספרות רומיות – נסו למצוא את כולן!',
    'לפי המסורת המשפט היה כאן. על הסלע הגבוה שמדרום לרחוב (היום בית הספר אל־עומריה) עמדה מצודה ששלטה על הר הבית. מי בנה אותה? החשמונאים – צאצאי המכבים, גיבורי חנוכה! הם קראו לה "בירה". הורדוס בנה אותה מחדש וקרא לה "אנטוניה", על שם חברו ופטרונו, המצביא הרומי מרקוס אנטוניוס (כן, האנטוניוס של קליאופטרה). בימי ישו ישבו בה חיילים רומאים ושמרו על חצרות המקדש.',
    'פונטיוס פילטוס היה הנציב הרומי של יהודה בשנים 26–36 לספירה. לפי הבשורות הוא גזר על ישו צליבה – עונש רומי. תחנה I נמצאת בתוך בית הספר (בדרך כלל סגור); תחנה II – במתחם הפרנציסקני שממול, עם שתי קפלות: "ההלקאה" ו"גזר הדין".',
    'זו המסורת, שהתקבעה בימי הביניים. ואתמול, במגדל דוד, שמענו על המתחרה הרציני שלה: ארמון הורדוס, שבו גרו הנציבים כשבאו לירושלים.'
  ], [
    'Here begins the Via Dolorosa — Latin for "the Way of Sorrow". Pilgrims walk it in 14 "stations", from where Jesus was sentenced to his tomb. The stations are marked with round plaques and Roman numerals — try to spot them all!',
    'According to tradition, the trial took place here. On the high rock south of the street (today the al-Omariya school) stood a fortress overlooking the Temple Mount. Who built it? The Hasmoneans — descendants of the Maccabees, the heroes of Hanukkah! They called it the Baris. Herod rebuilt it and named it Antonia, after his friend and patron, the Roman general Mark Antony (yes, Cleopatra’s Antony). In Jesus’s time Roman soldiers watched over the Temple courts from here.',
    'Pontius Pilate was the Roman governor of Judea in 26–36 CE. According to the Gospels he sentenced Jesus to crucifixion — a Roman punishment. Station I is inside the school (usually closed); Station II is in the Franciscan compound across the street, with two chapels: the Flagellation and the Condemnation.',
    'That’s the tradition, fixed in the Middle Ages. And yesterday, at the Tower of David, we heard about its serious rival: Herod’s palace, where the governors stayed when they came to Jerusalem.'
  ], [
    'Здесь начинается Виа Долороза — по-латыни «Скорбный путь». Паломники проходят его по 14 «остановкам», от места, где Иисуса осудили, до гробницы. Остановки отмечены круглыми табличками с римскими цифрами — попробуйте найти их все!',
    'По преданию, суд был здесь. На высокой скале к югу от улицы (сегодня это школа аль-Омария) стояла крепость, господствовавшая над Храмовой горой. Кто её построил? Хасмонеи — потомки Маккавеев, героев Хануки! Они называли её Барис. Ирод перестроил её и назвал Антонией — в честь своего друга и покровителя, римского полководца Марка Антония (да, того самого, возлюбленного Клеопатры). Во времена Иисуса отсюда римские солдаты следили за дворами Храма.',
    'Понтий Пилат был римским наместником Иудеи в 26–36 годах н. э. По Евангелиям, он приговорил Иисуса к распятию — римской казни. Остановка I — внутри школы (обычно закрыта); остановка II — во францисканском комплексе напротив, где две капеллы: Бичевания и Осуждения.',
    'Таково предание, сложившееся в Средние века. А вчера, в Башне Давида, мы слышали о его серьёзном сопернике — дворце Ирода, где жили наместники, приезжая в Иерусалим.'
  ]),
  look: [
    L('במתחם הפרנציסקני: כיפה בצורת כתר קוצים.', 'In the Franciscan compound: a dome shaped like a crown of thorns.', 'Во францисканском комплексе: купол в форме тернового венца.'),
    L('העיגול עם הספרה I על קיר בית הספר, ו־II ממול.', 'The plaque with "I" on the school wall, and "II" opposite.', 'Табличка «I» на стене школы и «II» напротив.'),
    L('אבני ריצוף רומיות גדולות בקפלת גזר הדין.', 'Large Roman paving stones inside the Chapel of the Condemnation.', 'Большие римские плиты мостовой в капелле Осуждения.')
  ],
  quotes: [{
    text: L('ואשר למצודת אנטוניה – היא שכנה בפינת שני הסטווים של חצר המקדש, המערבי והצפוני, ונבנתה על סלע בגובה חמישים אמה.',
      'Now as to the tower of Antonia, it was situated at the corner of two cloisters of the court of the temple; of that on the west, and that on the north; it was erected upon a rock of fifty cubits in height.',
      'Что же касается башни Антония, то она стояла на углу двух портиков храмового двора — западного и северного — и была воздвигнута на скале высотой в пятьдесят локтей.'),
    src: L('יוסף בן מתתיהו, מלחמת היהודים ה, ה, ח (תרגום חופשי)', 'Josephus, The Jewish War 5.5.8 (Whiston tr.)', 'Иосиф Флавий, Иудейская война 5.5.8 (перевод)')
  }, {
    text: L('בזמן ההוא היה ישוע, איש חכם... וכאשר פילטוס, בעקבות טענותיהם של נכבדינו, דן אותו לצליבה, לא נטשו אותו אלה שאהבו אותו מלכתחילה.',
      'Now there was about this time Jesus, a wise man… And when Pilate, at the suggestion of the principal men amongst us, had condemned him to the cross, those that loved him at the first did not forsake him.',
      'В это время жил Иисус, человек мудрый… И когда Пилат по настоянию наших знатнейших людей приговорил его к кресту, те, кто полюбил его прежде, не отступились от него.'),
    src: L('יוסף בן מתתיהו, קדמוניות היהודים יח, ג, ג (תרגום חופשי). רוב החוקרים חושבים שיוסף אכן כתב על ישו, אבל מעתיקים נוצרים הוסיפו אחר כך כמה משפטים (כמו "הוא היה המשיח").',
      'Josephus, Antiquities 18.3.3 (Whiston tr.). Most historians think Josephus really wrote about Jesus, but later Christian copyists added a few phrases (like "He was the Christ").',
      'Иосиф Флавий, Иудейские древности 18.3.3 (перевод). Большинство историков считают, что Флавий действительно писал об Иисусе, но позднее христианские переписчики добавили несколько фраз (например, «Он был Христос»).')
  }],
  spark: { t: 'hanukkah', text: L('לפי יוסף בן מתתיהו, הרומאים החזיקו את בגדי הכוהן הגדול נעולים במצודה הזו – וכך שלטו בעבודת המקדש.', 'Josephus says the Romans kept the High Priest’s sacred robes locked in this fortress — a way of controlling the Temple.', 'По Флавию, римляне держали священные одежды первосвященника запертыми в этой крепости — так они контролировали Храм.') }
},
{
  id: 'ecce', ll: [31.78030, 35.23324], min: 25, kind: 'core', ticket: true,
  title: L('"הנה האיש!" – באיחור של מאה שנה', '"Behold the Man!" — 100 Years Too Late', '«Се, Человек!» — с опозданием на сто лет'),
  place: L('קשת אקה הומו ומנזר אחיות ציון', 'Ecce Homo Arch & the Sisters of Zion Convent', 'Арка Ecce Homo и монастырь Сестёр Сиона'),
  hours: L('המנזר: 8:00–17:00, כ־10 ש״ח', 'Convent: 8:00–17:00, about 10 NIS', 'Монастырь: 8:00–17:00, около 10 шекелей'),
  img: ['ecce', 'ecceOld'],
  story: L([
    'הקשת מעל הרחוב נקראת "אקה הומו" – בלטינית "הנה האדם!". לפי הבשורה על פי יוחנן, אלה המילים שאמר פילטוס כשהציג לקהל את ישו עם כתר קוצים וגלימת ארגמן. במשך מאות שנים האמינו עולי הרגל שפילטוס עמד בדיוק על הקשת הזו.',
    'מתחת למנזר אחיות ציון יש ריצוף רומי ענק מאבנים מחורצות – "ליתוסטרוטוס", ביוונית "רצפת אבן": זו בדיוק המילה שיוחנן משתמש בה למקום המשפט. על כמה אבנים חרטו חיילים לוחות משחק.',
    'ועכשיו התפנית: הארכיאולוגים גילו שגם הקשת וגם הריצוף נבנו בימי הקיסר אדריאנוס, בסביבות 135 לספירה – כמאה שנה אחרי ישו. הקשת הייתה חלק משער משולש לכיכר העיר הרומית, והריצוף מכסה בריכה עתיקה יותר, "בריכת הסטרותיון", שיוסף בן מתתיהו מזכיר ליד האנטוניה. בימי ישו הבריכה הייתה פתוחה – וכאן עוד לא הייתה רחבה מרוצפת בכלל.'
  ], [
    'The arch over the street is called Ecce Homo — Latin for "Behold the man!". According to the Gospel of John, those were Pilate’s words when he showed Jesus to the crowd wearing a crown of thorns and a purple robe. For centuries pilgrims believed Pilate stood on this very arch.',
    'Under the Sisters of Zion convent lies a huge Roman pavement of grooved stones — the "Lithostrotos", Greek for "stone pavement": exactly the word John uses for the place of judgment. On some stones, soldiers scratched game boards.',
    'Now the twist: archaeologists found that both the arch and the pavement were built under Emperor Hadrian around 135 CE — about 100 years AFTER Jesus. The arch was part of a triple gateway into the Roman city’s forum, and the pavement covers an older pool, the Struthion pool, which Josephus mentions near the Antonia. In Jesus’s time the pool was open — there was no paved square here at all.'
  ], [
    'Арка над улицей называется Ecce Homo — по-латыни «Се, Человек!». По Евангелию от Иоанна, так сказал Пилат, показывая толпе Иисуса в терновом венце и багрянице. Веками паломники верили, что Пилат стоял именно на этой арке.',
    'Под монастырём Сестёр Сиона лежит огромная римская мостовая из рифлёных плит — «Лифостротон», по-гречески «каменный помост»: именно этим словом Иоанн называет место суда. На некоторых плитах солдаты нацарапали игровые доски.',
    'А теперь поворот: археологи выяснили, что и арку, и мостовую построили при императоре Адриане, около 135 года н. э., — примерно через СТО лет после Иисуса. Арка была частью тройных ворот на форум римского города, а мостовая перекрывает более древний бассейн Струфион, который Флавий упоминает рядом с Антонией. Во времена Иисуса бассейн был открытым — никакой мощёной площади здесь ещё не было.'
  ]),
  look: [
    L('הקשת ממשיכה בתוך הבזיליקה של המנזר – מאחורי המזבח.', 'The arch continues inside the convent’s basilica — behind the altar.', 'Арка продолжается внутри базилики монастыря — за алтарём.'),
    L('לוחות משחק חרוטים באבני הריצוף.', 'Game boards scratched into the paving stones.', 'Игровые доски, нацарапанные на плитах.'),
    L('החריצים באבנים – כדי שסוסים לא יחליקו. גם הרומאים שנאו אבנים חלקלקות בגשם!', 'The grooves in the stones — so horses wouldn’t slip. The Romans hated slippery stones in the rain too!', 'Борозды на плитах — чтобы лошади не скользили. Римляне тоже не любили скользкие камни в дождь!')
  ],
  quotes: [{
    text: L('וַיֵּצֵא יֵשׁוּעַ וַעֲטֶרֶת הַקּוֹצִים וּמְעִיל הָאַרְגָּמָן עָלָיו, וַיֹּאמֶר אֲלֵיהֶם פִּילָטוֹס: הִנֵּה הָאִישׁ!',
      'Then came Jesus forth, wearing the crown of thorns, and the purple robe. And Pilate saith unto them, Behold the man!',
      'Тогда вышел Иисус в терновом венце и в багрянице. И сказал им Пилат: се, Человек!'),
    src: L('יוחנן יט, 5 (תרגום חופשי)', 'John 19:5 (King James Version)', 'Ин 19:5 (Синодальный перевод)')
  }, {
    text: L('...וַיֵּשֶׁב עַל כִּסֵּא הַמִּשְׁפָּט בַּמָּקוֹם הַנִּקְרָא "רִצְפַּת הָאֶבֶן", וּבְעִבְרִית: גַּבְּתָא.',
      '…and sat down in the judgment seat in a place that is called the Pavement, but in the Hebrew, Gabbatha.',
      '…и сел на судилище, на месте, называемом Лифостротон, а по-еврейски Гаввафа.'),
    src: L('יוחנן יט, 13 (תרגום חופשי)', 'John 19:13 (King James Version)', 'Ин 19:13 (Синодальный перевод)')
  }]
},
{
  id: 'hospice', ll: [31.78005, 35.23218], min: 30, kind: 'core', ticket: true,
  title: L('שטרודל, "ליל שקט" והגג של ירושלים', 'Strudel, "Silent Night" and the Roof of Jerusalem', 'Штрудель, «Тихая ночь» и крыша Иерусалима'),
  place: L('תחנה III וההוספיס האוסטרי', 'Station III & the Austrian Hospice', 'Остановка III и Австрийский хоспис'),
  hours: L('בית הקפה והגג: 10:00–22:00 · הגג 5 ש״ח · מצלצלים בפעמון', 'Café & roof: 10:00–22:00 · roof 5 NIS · ring the bell', 'Кафе и крыша: 10:00–22:00 · крыша 5 шекелей · позвоните в звонок'),
  img: ['roof', 'st3'],
  story: L([
    'תחנה III – שם, לפי המסורת, ישו נפל בפעם הראשונה תחת הצלב – היא הקפלה הקטנה עם התבליט מעל הדלת. היא שוחזרה ב־1947–1948 בתרומות של חיילים פולנים מצבאו של הגנרל אנדרס, שעבר בארץ בימי מלחמת העולם השנייה. (אגב, הנפילות לא מופיעות בבשורות – הן מסורת מאוחרת.)',
    'בפינה ממול מצלצלים בפעמון של ההוספיס האוסטרי – אכסניית עולי הרגל של אוסטריה מאז שנות ה־60 של המאה ה־19. בפנים: בית קפה וינאי – שטרודל תפוחים, זאכר־טורטה ומלאנז׳ – ועל הגג אחד הנופים היפים בעיר.',
    'ואוסטריה נתנה לעולם את שיר חג המולד המפורסם ביותר: "ליל שקט" (Stille Nacht) הושר לראשונה בערב חג המולד 1818, בכפר אוברנדורף ליד זלצבורג. את המילים כתב הכומר הצעיר יוזף מוהר, ואת הלחן – המורה פרנץ קסאוור גרובר. היום שרים אותו במאות שפות.',
    'ומהגג – הביטו אל כיפת הזהב: שם עמד בית המקדש. הבשורה על פי יוחנן מספרת שישו היה שם בחנוכה, "והעת עת חורף". כן – ישו חגג חנוכה, כ־190 שנה אחרי המכבים.'
  ], [
    'Station III — where, by tradition, Jesus first fell under the cross — is the small chapel with the relief above the door. It was restored in 1947–48 with donations from Polish soldiers of General Anders’ army, which passed through the Land of Israel during WWII. (By the way, the falls are not in the Gospels — they’re a later tradition.)',
    'Across the corner, ring the bell at the Austrian Hospice — Austria’s pilgrim guesthouse since the 1860s. Inside: a Viennese café — apple strudel, Sachertorte, a Melange coffee — and on the roof, one of the best views in the city.',
    'Austria also gave the world the most famous Christmas carol: "Silent Night" (Stille Nacht) was first sung on Christmas Eve 1818 in the village of Oberndorf near Salzburg. The words are by a young priest, Joseph Mohr; the tune by a schoolteacher, Franz Xaver Gruber. Today it’s sung in hundreds of languages.',
    'And from the roof, look at the golden dome: that’s where the Temple stood. The Gospel of John says Jesus was there during Hanukkah — "and it was winter". Yes: Jesus celebrated Hanukkah, about 190 years after the Maccabees.'
  ], [
    'Остановка III — где, по преданию, Иисус впервые упал под тяжестью креста, — это маленькая капелла с рельефом над дверью. Её восстановили в 1947–1948 годах на пожертвования польских солдат армии генерала Андерса, которая прошла через Землю Израиля во время Второй мировой войны. (Кстати, падений в Евангелиях нет — это позднее предание.)',
    'На углу напротив позвоните в звонок Австрийского хосписа — паломнической гостиницы Австрии с 1860-х годов. Внутри — венское кафе: яблочный штрудель, торт «Захер», кофе меланж, — а на крыше один из лучших видов на город.',
    'А ещё Австрия подарила миру самую знаменитую рождественскую песню: «Тихая ночь» (Stille Nacht) впервые прозвучала в сочельник 1818 года в деревне Оберндорф под Зальцбургом. Слова написал молодой священник Йозеф Мор, музыку — школьный учитель Франц Ксавер Грубер. Сегодня её поют на сотнях языков.',
    'А с крыши посмотрите на золотой купол: там стоял Храм. Евангелие от Иоанна рассказывает, что Иисус был там на Хануку, «и была зима». Да — Иисус праздновал Хануку, примерно через 190 лет после Маккавеев.'
  ]),
  panorama: true,
  quotes: [{
    text: L('וַיְהִי חַג הַחֲנֻכָּה בִּירוּשָׁלַיִם, וְהָעֵת עֵת חֹרֶף. וַיִּתְהַלֵּךְ יֵשׁוּעַ בַּמִּקְדָּשׁ בְּאוּלָם שְׁלֹמֹה.',
      'And it was at Jerusalem the feast of the dedication, and it was winter. And Jesus walked in the temple in Solomon’s porch.',
      'Настал же тогда в Иерусалиме праздник обновления, и была зима. И ходил Иисус в храме, в притворе Соломоновом.'),
    src: L('יוחנן י, 22–23 (תרגום חופשי)', 'John 10:22–23 (King James Version)', 'Ин 10:22–23 (Синодальный перевод)')
  }, {
    text: L('וּמֵאָז וְעַד הַיּוֹם אָנוּ חוֹגְגִים אֶת הַחַג הַזֶּה וְקוֹרְאִים לוֹ "אוֹרוֹת".',
      'And from that time to this we celebrate this festival, and call it Lights.',
      'И с того времени до сего дня мы празднуем этот праздник и называем его «Огни».'),
    src: L('יוסף בן מתתיהו, קדמוניות היהודים יב, ז, ז (תרגום חופשי) – הפעם הראשונה שחנוכה נקרא "חג האורות"', 'Josephus, Antiquities 12.7.7 (Whiston tr.) — the first time Hanukkah is called "Lights"', 'Иосиф Флавий, Иудейские древности 12.7.7 (перевод) — впервые Ханука названа «Огнями»')
  }, {
    text: L('Stille Nacht! Heilige Nacht!\nAlles schläft; einsam wacht…', 'Stille Nacht! Heilige Nacht!\nAlles schläft; einsam wacht…', 'Stille Nacht! Heilige Nacht!\nAlles schläft; einsam wacht…'),
    src: L('יוזף מוהר, 1818 – המקור הגרמני של "ליל שקט"', 'Joseph Mohr, 1818 — the original German of "Silent Night"', 'Йозеф Мор, 1818 — немецкий оригинал «Тихой ночи»')
  }],
  spark: { t: 'xmas', text: L('נסו לשיר יחד את הבית הראשון של "ליל שקט" על הגג – בכל שפה שאתם יודעים.', 'Try singing the first verse of "Silent Night" together on the roof — in any language you know.', 'Попробуйте спеть вместе первый куплет «Тихой ночи» на крыше — на любом языке, который знаете.') }
},
{
  id: 'stations456', ll: [31.77944, 35.23200], min: 15, kind: 'core',
  title: L('בבשורות – או אגדה?', 'In the Gospels — or a Legend?', 'В Евангелиях — или легенда?'),
  place: L('תחנות IV–VI', 'Stations IV–VI', 'Остановки IV–VI'),
  img: ['st5'],
  story: L([
    'קטע קצר עם שלוש תחנות – הזדמנות לשחק "בבשורות או אגדה?". נחשו לפני שאתם פותחים את התשובה!',
    'קצת רקע: 14 התחנות הן בעצם המצאה אירופית. בסוף ימי הביניים התפשט באירופה מנהג "דרך הצלב" – תמונות או פסלים על קירות הכנסיות, כדי שמי שלא יכול לנסוע לירושלים "ילך" בדרך בדמיון. המספר 14 התקבע באירופה רק במאה ה־18, ומשם "חזר" לירושלים וסומן ברחובות. כך שחלק מהתחנות כאן – כמו מרים, ורוניקה והנפילות – באו מהמסורת האירופית, לא מהבשורות.',
    'תחנה IV שייכת לכנסייה הארמנית־קתולית, ובה, אומרים, פסיפס עתיק של זוג סנדלים. תחנה V היא קפלה פרנציסקנית קטנה בפינה שבה הרחוב פונה ומתחיל לטפס. בקיר ליד הדלת יש אבן עם שקע שעולי רגל נוגעים בו – "טביעת היד של ישו", לפי המסורת העממית. תחנה VI היא כנסייה יוונית־קתולית קטנה.',
    'ובכל יום שישי אחר הצהריים הפרנציסקנים עדיין מובילים כאן תהלוכה עם צלב, ועוצרים בכל אחת מ־14 התחנות.'
  ], [
    'A short stretch with three stations — time to play "Gospel or legend?". Guess before you reveal the answer!',
    'Some background: the 14 stations are really a European invention. In the late Middle Ages the "Way of the Cross" spread across Europe — pictures or statues on church walls, so people who couldn’t travel to Jerusalem could "walk" it in their imagination. The number 14 was fixed in Europe only in the 18th century, and from there it "came back" to Jerusalem and was marked in the streets. So some stations here — like Mary, Veronica and the falls — come from European tradition, not from the Gospels.',
    'Station IV belongs to the Armenian Catholic church, which is said to have an ancient mosaic of a pair of sandals. Station V is a small Franciscan chapel at the corner where the street turns and starts to climb. In the wall by the door is a stone with a hollow that pilgrims touch — "Jesus’s handprint", by folk tradition. Station VI is a small Greek Catholic church.',
    'And every Friday afternoon the Franciscans still lead a procession here with a cross, stopping at each of the 14 stations.'
  ], [
    'Короткий отрезок с тремя остановками — время сыграть в «Евангелие или легенда?». Угадайте, прежде чем открыть ответ!',
    'Немного истории: 14 остановок — по сути европейское изобретение. В позднее Средневековье по Европе распространился обычай «Крестного пути» — картины или скульптуры на стенах церквей, чтобы тот, кто не может поехать в Иерусалим, «прошёл» этот путь в воображении. Число 14 установилось в Европе лишь в XVIII веке, и уже оттуда «вернулось» в Иерусалим и было отмечено на улицах. Поэтому часть остановок — Мария, Вероника, падения — пришла из европейского предания, а не из Евангелий.',
    'Остановка IV принадлежит армяно-католической церкви, где, говорят, есть древняя мозаика с парой сандалий. Остановка V — маленькая францисканская капелла на углу, где улица поворачивает и начинает подниматься. В стене у двери — камень с углублением, которого касаются паломники, — «отпечаток руки Иисуса», по народному преданию. Остановка VI — небольшая греко-католическая церковь.',
    'А каждую пятницу после полудня францисканцы до сих пор проводят здесь шествие с крестом, останавливаясь на каждой из 14 остановок.'
  ]),
  game: [
    { q: L('תחנה IV: ישו פוגש את אמו, מרים.', 'Station IV: Jesus meets his mother, Mary.', 'Остановка IV: Иисус встречает свою мать Марию.'), a: 'legend',
      ex: L('אגדה. בבשורות אין פגישה בדרך (יוחנן מספר רק שמרים עמדה ליד הצלב).', 'Legend. The Gospels have no meeting on the way (John only says Mary stood by the cross).', 'Легенда. В Евангелиях встречи по дороге нет (Иоанн лишь говорит, что Мария стояла у креста).') },
    { q: L('תחנה V: שמעון הקירני נאלץ לשאת את הצלב.', 'Station V: Simon of Cyrene is forced to carry the cross.', 'Остановка V: Симона Киринеянина заставляют нести крест.'), a: 'gospel',
      ex: L('בבשורות! מרקוס, מתי ולוקס מספרים ששמעון מקירנה (בלוב של היום), שחזר מהשדה, נאלץ לשאת את הצלב. מרקוס אפילו מזכיר את שמות בניו: אלכסנדרוס ורופוס.', 'In the Gospels! Mark, Matthew and Luke say Simon from Cyrene (in today’s Libya), coming in from the fields, was forced to carry the cross. Mark even names his sons: Alexander and Rufus.', 'В Евангелиях! Марк, Матфей и Лука рассказывают, что Симона из Кирены (нынешняя Ливия), шедшего с поля, заставили нести крест. Марк даже называет его сыновей: Александра и Руфа.') },
    { q: L('תחנה VI: ורוניקה מנגבת את פני ישו.', 'Station VI: Veronica wipes Jesus’s face.', 'Остановка VI: Вероника отирает лицо Иисуса.'), a: 'legend',
      ex: L('אגדה. ורוניקה ניגבה את פני ישו בבד – ודיוקנו נשאר עליו. אין לה זכר בבשורות. את שמה הסבירו אחר כך כ־vera icon – "התמונה האמיתית".', 'Legend. Veronica wiped Jesus’s face with a cloth — and his image stayed on it. She’s not in the Gospels. Her name was later explained as "vera icon" — "true image".', 'Легенда. Вероника отёрла лицо Иисуса платом — и на нём остался его образ. В Евангелиях её нет. Имя позже толковали как vera icon — «истинный образ».') }
  ],
  look: [
    L('אבן "טביעת היד" בתחנה V.', 'The "handprint" stone at Station V.', 'Камень с «отпечатком руки» у остановки V.'),
    L('העיגולים עם הספרות IV, V, VI.', 'The plaques with IV, V and VI.', 'Таблички IV, V и VI.')
  ],
  quotes: [{
    text: L('וַיַּכְרִיחוּ אִישׁ עוֹבֵר, שִׁמְעוֹן הַקִּירִינִי, הַבָּא מִן הַשָּׂדֶה, אֲבִי אֲלֶכְּסַנְדְּרוֹס וְרוּפוֹס, לָשֵׂאת אֶת צְלָבוֹ.',
      'And they compel one Simon a Cyrenian, who passed by, coming out of the country, the father of Alexander and Rufus, to bear his cross.',
      'И заставили проходящего некоего Киринеянина Симона, отца Александрова и Руфова, идущего с поля, нести крест Его.'),
    src: L('מרקוס טו, 21 (תרגום חופשי)', 'Mark 15:21 (King James Version)', 'Мк 15:21 (Синодальный перевод)')
  }]
},
{
  id: 'lina', ll: [31.77920, 35.23060], min: 35, kind: 'food',
  title: L('צומת על הרחוב הראשי של אדריאנוס', 'A Crossroads on Hadrian’s Main Street', 'Перекрёсток на главной улице Адриана'),
  place: L('תחנה VII וחומוס לינא', 'Station VII & Lina’s hummus', 'Остановка VII и хумус «Лина»'),
  img: ['madaba'],
  story: L([
    'תחנה VII: לפי המסורת, כאן ישו נפל בפעם השנייה. הסתכלו על רחוב השוק שחוצה כאן: שוק ח׳אן א־זית – "חאן השמן" (שוב שמן!). שימו לב כמה הוא ישר: הוא עובר בתוואי הקרדו, הרחוב הראשי עם העמודים של העיר הרומית של אדריאנוס – אותו רחוב שראינו בפסיפס מידבא, שיוצא דרומה מהעמוד שבשער שכם. תכנון עירוני בן 1,900 שנה, ואנשים עדיין קונים בו ירקות.',
    'בקפלה הפרנציסקנית הקטנה (נפתחת בדרך כלל רק בימי שישי) עומד עמוד רומי ענק מהסטווים של הקרדו. מסורת מימי הביניים קראה למקום "שער המשפט": כאן, אמרו, ישו יצא מחומות העיר, ופסק הדין נתלה על השער. למה מחוץ לעיר? כי הוצאות להורג וקבורה נעשו מחוץ לחומות – גם אצל הרומאים וגם לפי ההלכה היהודית.',
    'אז איפה עברה החומה בימי ישו? יוסף בן מתתיהו מתאר שלוש חומות. המקום של כנסיית הקבר היה אז מחוץ ל"חומה השנייה" – והוכנס לתוך העיר רק כעשר שנים אחרי הצליבה, כשאגריפס הראשון בנה את "החומה השלישית".',
    'ועכשיו – חומוס בלינא, כמה צעדים במעלה הסמטה, לכיוון תחנה VIII.'
  ], [
    'Station VII: by tradition, Jesus fell here for the second time. Look at the market street crossing here: Souq Khan ez-Zeit — "the Olive-Oil Inn" (oil again!). Notice how straight it is: it follows the line of the Cardo, the colonnaded main street of Hadrian’s Roman city — the same street we saw on the Madaba mosaic, running south from the column at Damascus Gate. Town planning 1,900 years old, and people still buy vegetables on it.',
    'In the small Franciscan chapel (usually opened only on Fridays) stands a huge Roman column from the Cardo’s colonnade. Medieval tradition called this spot the "Gate of Judgment": here, they said, Jesus left the city walls, and his sentence was posted on the gate. Why outside the city? Because executions and burials took place outside the walls — both for the Romans and in Jewish law.',
    'So where did the wall run in Jesus’s time? Josephus describes three walls. The site of the Holy Sepulchre was then outside the "second wall" — it was brought inside the city only about ten years after the crucifixion, when Agrippa I built the "third wall".',
    'And now — hummus at Lina’s, a few steps up the alley toward Station VIII.'
  ], [
    'Остановка VII: по преданию, здесь Иисус упал во второй раз. Посмотрите на рыночную улицу, которая здесь пересекает путь: Сук Хан эз-Зейт — «Масляный двор» (опять масло!). Заметьте, какая она прямая: она идёт по линии Кардо — главной улицы с колоннадой римского города Адриана, той самой, что мы видели на мозаике из Мадабы: от колонны у Дамасских ворот на юг. Градостроительство 1900-летней давности — а люди до сих пор покупают здесь овощи.',
    'В маленькой францисканской капелле (обычно открыта только по пятницам) стоит огромная римская колонна из колоннады Кардо. Средневековое предание называло это место «Судными воротами»: здесь, говорили, Иисус вышел за городские стены, а приговор вывесили на воротах. Почему за городом? Потому что казни и погребения совершались за стенами — и у римлян, и по еврейскому закону.',
    'Где же проходила стена во времена Иисуса? Флавий описывает три стены. Место храма Гроба Господня было тогда за «второй стеной» — внутрь города оно попало лишь лет через десять после распятия, когда Агриппа I построил «третью стену».',
    'А теперь — хумус в «Лине», в нескольких шагах вверх по переулку, к остановке VIII.'
  ]),
  look: [
    L('העיגול עם VII בפינת השוק.', 'The VII plaque at the corner of the market.', 'Табличка VII на углу рынка.'),
    L('כמה ישר הרחוב – תכנון רומי!', 'How straight the street is — Roman planning!', 'Какая прямая улица — римская планировка!'),
    L('השוק המקורה – מחסה טוב מהגשם.', 'The covered market — good shelter from the rain.', 'Крытый рынок — хорошее укрытие от дождя.')
  ],
  quotes: [{
    text: L('לָכֵן גַּם יֵשׁוּעַ, לְמַעַן קַדֵּשׁ אֶת הָעָם בְּדָמוֹ, סָבַל מִחוּץ לַשָּׁעַר.',
      'Wherefore Jesus also, that he might sanctify the people with his own blood, suffered without the gate.',
      'То и Иисус, дабы освятить людей Кровию Своею, пострадал вне врат.'),
    src: L('האיגרת אל העברים יג, 12 (תרגום חופשי)', 'Hebrews 13:12 (King James Version)', 'Евр 13:12 (Синодальный перевод)')
  }]
},
{
  id: 'ethiopian', ll: [31.77885, 35.23045], min: 15, kind: 'core',
  title: L('הדלת הסודית שעל הגג', 'The Secret Door on the Roof', 'Тайная дверь на крыше'),
  place: L('תחנות VIII–IX והמנזר האתיופי', 'Stations VIII–IX & the Ethiopian monastery', 'Остановки VIII–IX и эфиопский монастырь'),
  img: ['ethiopian', 'st8'],
  story: L([
    'תחנה VIII, על קיר של מנזר יווני־אורתודוקסי: אבן עם צלב והאותיות IC XC NIKA – ביוונית "ישוע המשיח מנצח". כאן, לפי לוקס, פנה ישו אל נשות ירושלים שבכו עליו: "בנות ירושלים, אל תבכינה עליי...". את זה דווקא יש בבשורות!',
    'חוזרים לשוק ועולים במדרגות עד פתח הפטריארכיה הקופטית – תחנה IX, הנפילה השלישית (מסורת). ממש לידה: כפר אפריקני קטן על גג של כנסייה! נזירים אתיופים חיים בבקתות קטנות על גג כנסיית הקבר, במנזר "דיר א־סולטאן", מאז שאיבדו את מקומותיהם בתוך הכנסייה.',
    'האתיופים מספרים שאמונתם מתחילה במלכת שבא, שביקרה את שלמה המלך – ולפי המסורת שלהם חזרה הביתה בהיריון וילדה את מנליק, הקיסר הראשון של אתיופיה. עוברים דרך שתי הקפלות הקטנות שלהם ויורדים במדרגות – דלת אחורית שמובילה ישר לחצר כנסיית הקבר.'
  ], [
    'Station VIII, on the wall of a Greek Orthodox monastery: a stone with a cross and the letters IC XC NIKA — Greek for "Jesus Christ conquers". Here, according to Luke, Jesus turned to the women of Jerusalem who were weeping for him: "Daughters of Jerusalem, weep not for me…". This one IS in the Gospels!',
    'Back to the market and up the stairs to the entrance of the Coptic Patriarchate — Station IX, the third fall (tradition). Right next to it: a tiny African village on a church roof! Ethiopian monks live in small huts on the roof of the Holy Sepulchre, in the monastery of Deir es-Sultan, ever since they lost their places inside the church.',
    'Ethiopians trace their faith back to the Queen of Sheba, who visited King Solomon — and, in their tradition, went home pregnant and gave birth to Menelik, the first emperor of Ethiopia. Walk through their two small chapels and down the stairs: a back door straight into the courtyard of the Holy Sepulchre.'
  ], [
    'Остановка VIII, на стене греческого православного монастыря: камень с крестом и буквами IC XC NIKA — по-гречески «Иисус Христос побеждает». Здесь, по Луке, Иисус обратился к плачущим о нём женщинам Иерусалима: «Дщери Иерусалимские! не плачьте обо Мне…». А вот это в Евангелиях есть!',
    'Возвращаемся на рынок и поднимаемся по ступеням ко входу в Коптский патриархат — остановка IX, третье падение (предание). Совсем рядом — маленькая африканская деревня на крыше церкви! Эфиопские монахи живут в крошечных кельях на крыше храма Гроба Господня, в монастыре Дейр эс-Султан, с тех пор как лишились своих мест внутри храма.',
    'Эфиопы ведут свою веру от царицы Савской, посетившей царя Соломона, — по их преданию, она вернулась домой беременной и родила Менелика, первого императора Эфиопии. Пройдите через две их маленькие капеллы и спуститесь по лестнице — это задняя дверь прямо во двор храма Гроба Господня.'
  ]),
  look: [
    L('IC XC NIKA על האבן בתחנה VIII.', 'IC XC NIKA on the stone at Station VIII.', 'IC XC NIKA на камне у остановки VIII.'),
    L('בקפלה האתיופית העליונה: ציור של מלכת שבא אצל שלמה – שימו לב לאנשי החצר של שלמה: הם מצוירים כמו חסידים מאירופה של המאה ה־20!', 'In the upper Ethiopian chapel: a painting of the Queen of Sheba visiting Solomon — look at Solomon’s courtiers: they’re painted like 20th-century Hasidic Jews!', 'В верхней эфиопской капелле: картина «Царица Савская у Соломона» — присмотритесь к придворным Соломона: они нарисованы как хасиды XX века!'),
    L('הכיפה באמצע הגג – היא מאירה את קפלת הלנה שמתחת.', 'The dome in the middle of the roof — it lights St. Helena’s chapel below.', 'Купол посреди крыши освещает капеллу святой Елены внизу.')
  ],
  quotes: [{
    text: L('וַיִּפֶן אֲלֵיהֶן יֵשׁוּעַ וַיֹּאמַר: בְּנוֹת יְרוּשָׁלַיִם, אַל תִּבְכֶּינָה עָלַי, כִּי אִם עַל עַצְמְכֶן וְעַל בְּנֵיכֶן.',
      'But Jesus turning unto them said, Daughters of Jerusalem, weep not for me, but weep for yourselves, and for your children.',
      'Иисус же, обратившись к ним, сказал: дщери Иерусалимские! не плачьте обо Мне, но плачьте о себе и о детях ваших.'),
    src: L('לוקס כג, 28 (תרגום חופשי)', 'Luke 23:28 (King James Version)', 'Лк 23:28 (Синодальный перевод)')
  }],
  spark: { t: 'xmas', text: L('האתיופים חוגגים את חג המולד ("גֶנָּה") ב־7 בינואר.', 'Ethiopians celebrate Christmas ("Genna") on January 7.', 'Эфиопы празднуют Рождество («Генна») 7 января.') }
},
{
  id: 'sepulchre', ll: [31.77830, 35.22975], min: 40, kind: 'core',
  title: L('כאן הסיפור נגמר (וסולם שאף אחד לא מזיז)', 'Where the Story Ends (and a Ladder Nobody Moves)', 'Где история заканчивается (и лестница, которую никто не двигает)'),
  place: L('כנסיית הקבר – תחנות X–XIV', 'Church of the Holy Sepulchre — Stations X–XIV', 'Храм Гроба Господня — остановки X–XIV'),
  img: ['sepulchre', 'ladder', 'golgotha', 'anoint', 'graffiti'],
  story: L([
    'חמש התחנות האחרונות נמצאות בפנים. לפי המסורת זה גם גולגותא – הגבעה שעליה נצלב ישו – וגם הקבר שבו נקבר, וממנו, כך מאמינים הנוצרים, קם לתחייה ביום השלישי (חג הפסחא).',
    'ב־326 לספירה ציווה קונסטנטינוס, הקיסר הנוצרי הראשון, לבנות כאן כנסייה גדולה; אמו הלנה הגיעה לארץ ולפי המסורת מצאה את הצלב. והקשר לחג המולד: קונסטנטינוס והלנה בנו באותן שנים גם את כנסיית המולד בבית לחם, מעל המערה שבה לפי המסורת נולד ישו. כלומר – לפרק הראשון ולפרק האחרון של הסיפור הקימה כנסיות אותה משפחה.',
    'זה המקום האמיתי? בימי ישו הוא היה מחוץ לחומה, במחצבה ישנה עם קברים יהודיים חצובים בסלע – ואחד מהם אפשר לראות עד היום מאחורי האדיקולה (מבנה הקבר). זה בדיוק מה שמתאר יוחנן: גן, וקבר חדש ליד מקום הצליבה.',
    'שש עדות חולקות את הבניין – יוונים־אורתודוקסים, קתולים, ארמנים, קופטים, אתיופים וסורים – לפי "הסטטוס קוו" מאמצע המאה ה־19: אסור לשנות כלום בלי הסכמת כולם. ואת המפתח מחזיקות כבר מאות שנים שתי משפחות מוסלמיות.'
  ], [
    'The last five stations are inside. By tradition, this is both Golgotha — the hill where Jesus was crucified — and the tomb where he was buried and, Christians believe, rose from the dead on the third day (Easter).',
    'In 326 CE Constantine, the first Christian emperor, ordered a great church built here; his mother Helena came to the Holy Land and, tradition says, found the cross. The Christmas link: in the same years Constantine and Helena also built the Church of the Nativity in Bethlehem, over the cave where tradition says Jesus was born. So the first and the last chapters of the story got their churches from the same family.',
    'Is it the real place? In Jesus’s time it was outside the wall, in an old quarry with Jewish rock-cut tombs — one of them can still be seen behind the Edicule (the tomb shrine). That’s just what John describes: a garden, and a new tomb, near the place of crucifixion.',
    'Six churches share the building — Greek Orthodox, Catholic, Armenian, Coptic, Ethiopian and Syriac — under a "Status Quo" from the mid-19th century: nothing may be changed without everyone’s agreement. And for centuries the key has been kept by two Muslim families.'
  ], [
    'Последние пять остановок — внутри. По преданию, здесь и Голгофа — холм, где распяли Иисуса, — и гробница, где его похоронили и откуда, как верят христиане, он воскрес на третий день (Пасха).',
    'В 326 году Константин, первый христианский император, повелел построить здесь большую церковь; его мать Елена приехала в Святую землю и, по преданию, нашла крест. Связь с Рождеством: в те же годы Константин и Елена построили и храм Рождества в Вифлееме — над пещерой, где, по преданию, родился Иисус. Так что первой и последней главам этой истории церкви построила одна и та же семья.',
    'Это настоящее место? Во времена Иисуса оно было за городской стеной, в старой каменоломне с высеченными в скале еврейскими гробницами — одну из них можно увидеть и сегодня за Кувуклией (часовней над Гробом). Именно так описывает Иоанн: сад и новый гроб рядом с местом распятия.',
    'Здание делят шесть церквей — греческая православная, католическая, армянская, коптская, эфиопская и сирийская — по «статус-кво» середины XIX века: ничего нельзя изменить без согласия всех. А ключ от храма уже много веков хранят две мусульманские семьи.'
  ]),
  look: [
    L('הסולם שאסור להזיז: מעל הכניסה, על אדן החלון – עומד שם לפחות מהמאה ה־18.', 'The Immovable Ladder: above the entrance, on the window ledge — there since at least the 18th century.', '«Недвижимая лестница»: над входом, на карнизе окна — стоит там как минимум с XVIII века.'),
    L('אבן המשיחה, מיד אחרי הכניסה.', 'The Stone of Anointing, right inside the entrance.', 'Камень помазания — сразу за входом.'),
    L('גולגותא: במדרגות מימין, למעלה. מתחת למזבח אפשר לגעת בסלע דרך פתח.', 'Golgotha: up the stairs on the right. Under the altar you can touch the rock through an opening.', 'Голгофа: вверх по лестнице справа. Под престолом можно коснуться скалы через отверстие.'),
    L('האדיקולה – מבנה הקבר, שנבנה מחדש ב־1810 ושוקם ב־2016–2017.', 'The Edicule — the tomb shrine, rebuilt in 1810 and restored in 2016–17.', 'Кувуклия — часовня над Гробом, перестроенная в 1810 году и отреставрированная в 2016–2017.'),
    L('במדרגות היורדות לקפלת הלנה: מאות צלבים קטנים שחרטו עולי רגל בימי הביניים.', 'On the stairs down to St. Helena’s chapel: hundreds of little crosses carved by medieval pilgrims.', 'На лестнице к капелле святой Елены: сотни маленьких крестиков, вырезанных средневековыми паломниками.'),
    L('הקבר היהודי החצוב מאחורי האדיקולה (בקפלה הסורית).', 'The Jewish rock-cut tomb behind the Edicule (in the Syriac chapel).', 'Высеченная еврейская гробница за Кувуклией (в сирийской капелле).'),
    L('ממש ליד, ברחוב השוק ממזרח לחצר: כנסיית אלכסנדר נייבסקי הרוסית – עם "מפתן שער המשפט" ושרידים מהכנסייה של קונסטנטינוס (מצלצלים בפעמון; לא תמיד פתוח).', 'Right nearby, on the market street east of the courtyard: the Russian Church of St. Alexander Nevsky — with the "Threshold of the Judgment Gate" and remains of Constantine’s church (ring the bell; not always open).', 'Совсем рядом, на рыночной улице к востоку от двора: русское Александровское подворье (церковь Св. Александра Невского) — с «Порогом Судных врат» и остатками Константиновой базилики (позвоните; открыто не всегда).')
  ],
  quotes: [{
    text: L('וּבַמָּקוֹם אֲשֶׁר נִצְלַב בּוֹ הָיָה גַּן, וּבַגַּן קֶבֶר חָדָשׁ אֲשֶׁר עוֹד לֹא הֻשַּׂם בּוֹ אִישׁ.',
      'Now in the place where he was crucified there was a garden; and in the garden a new sepulchre, wherein was never man yet laid.',
      'На том месте, где Он распят, был сад, и в саду гроб новый, в котором еще никто не был положен.'),
    src: L('יוחנן יט, 41 (תרגום חופשי)', 'John 19:41 (King James Version)', 'Ин 19:41 (Синодальный перевод)')
  }]
},
{
  id: 'eveDoors', ll: [31.77503, 35.23090], min: 20, kind: 'core',
  title: L('ערב · על פתח ביתו מבחוץ', 'Evening · At the Door, Outside', 'Вечер · У входа, снаружи'),
  place: L('משער ציון לרובע היהודי · הקרדו', 'From Zion Gate into the Jewish Quarter · the Cardo', 'От Сионских ворот в Еврейский квартал · Кардо'),
  hours: L('השקיעה בסביבות 16:35 · החנוכיות דולקות לפחות חצי שעה', 'Sunset around 16:35 · the candles burn at least half an hour', 'Закат около 16:35 · свечи горят не меньше получаса'),
  img: ['cardo'],
  story: L([
    'ערב חנוכה ברובע היהודי. נכנסים משער ציון, וכמעט בכל פינה יש חנוכיות בקופסאות זכוכית ליד דלתות הבתים. למה בחוץ ולא בחלון? כי כך קבעו חכמים בגמרא: את נר החנוכה מניחים "על פתח ביתו מבחוץ", כדי שכל מי שעובר ברחוב יראה. לזה קוראים "פרסומי ניסא" – לפרסם את הנס. בירושלים משפחות רבות שומרות על המנהג הזה עד היום, ובגלל הרוח והגשם מדליקים בתוך קופסת זכוכית.',
    'ואיפה בדיוק ליד הדלת? לפי הגמרא, בצד שמאל של הפתח: כך המזוזה מימין ונר החנוכה משמאל, ומי שנכנס הביתה "מוקף מצוות". נסו למצוא דלת עם מזוזה מימין וחנוכייה משמאל!',
    'וכמה נרות? הערב, 8 בדצמבר, מדליקים חמישה נרות ועוד השמש. אבל לפי בית שמאי היו מדליקים הערב רק ארבעה: הם אמרו להתחיל בשמונה ולהוריד נר בכל לילה. בית הלל אמרו להתחיל באחד ולהוסיף, כי "מעלין בקודש ואין מורידין" – בקדושה עולים ולא יורדים. ההלכה נקבעה כמו בית הלל.',
    'ואנחנו עומדים בקרדו, הרחוב הראשי עם העמודים שנבנה בימי הקיסר יוסטיניאנוס במאה השישית. זוכרים את מפת מידבא מהבוקר, כשעברנו על החומה מעל שער שכם? אחרי 1967 חפרו כאן הארכיאולוגים בדיוק במקום שבו המפה הראתה את הקרדו ואת הכנסייה הגדולה "הנֵאָה" – ומצאו את שניהם. העתק גדול של המפה תלוי על קיר הקרדו.'
  ], [
    'A Hanukkah evening in the Jewish Quarter. We enter through Zion Gate, and almost every corner has hanukkiot in glass boxes beside the front doors. Why outside and not in the window? Because that is what the Sages ruled in the Talmud: the Hanukkah lamp is placed "at the entrance of one’s house, outside", so that everyone passing in the street can see it. This is called "pirsumei nisa" — publicising the miracle. In Jerusalem many families keep this custom to this day, and because of the wind and rain they light inside a glass box.',
    'And where exactly by the door? According to the Talmud, on the left side of the doorway: that way the mezuzah is on the right and the Hanukkah lamp on the left, and whoever walks in is "surrounded by mitzvot". Try to find a door with a mezuzah on the right and a hanukkiah on the left!',
    'And how many candles? Tonight, 8 December, we light five candles plus the shamash. But according to Beit Shammai, tonight we would light only four: they said to start with eight and take one away each night. Beit Hillel said to start with one and add, because "in holiness we go up, not down". The law follows Beit Hillel.',
    'We are standing in the Cardo, the colonnaded main street built under Emperor Justinian in the 6th century. Remember the Madaba map from this morning, when we walked on the wall above Damascus Gate? After 1967 archaeologists dug here exactly where the map showed the Cardo and the great "Nea" church — and found them both. A large copy of the map hangs on the Cardo wall.'
  ], [
    'Ханукальный вечер в Еврейском квартале. Входим через Сионские ворота, и почти на каждом углу у дверей домов стоят ханукии в стеклянных коробах. Почему снаружи, а не на окне? Потому что так постановили мудрецы в Талмуде: ханукальный светильник ставят «у входа в дом, снаружи», чтобы его видел каждый прохожий. Это называется «пирсумей ниса» — оглашение чуда. В Иерусалиме многие семьи соблюдают этот обычай до сих пор, а из-за ветра и дождя зажигают свечи внутри стеклянного короба.',
    'А где именно у двери? По Талмуду — слева от входа: тогда мезуза справа, а ханукальный светильник слева, и входящий в дом «окружён заповедями». Найдите дверь с мезузой справа и ханукией слева!',
    'А сколько свечей? Сегодня, 8 декабря, зажигают пять свечей и шамаш. Но по школе Шаммая сегодня зажгли бы только четыре: они учили начинать с восьми и каждую ночь убирать по одной. Школа Гиллеля учила начинать с одной и добавлять, потому что «в святости поднимаются, а не опускаются». Закон установлен по Гиллелю.',
    'Мы стоим на Кардо — главной улице с колоннадой, построенной при императоре Юстиниане в VI веке. Помните карту из Мадабы, когда утром мы шли по стене над Дамасскими воротами? После 1967 года археологи копали здесь ровно там, где карта показывала Кардо и большую церковь «Неа», — и нашли обе. Большая копия карты висит на стене Кардо.'
  ]),
  look: [
    L('חנוכיות בקופסאות זכוכית ליד הדלתות – כמה מצאתם?', 'Hanukkiot in glass boxes by the doors — how many can you find?', 'Ханукии в стеклянных коробах у дверей — сколько вы нашли?'),
    L('דלת עם מזוזה מימין וחנוכייה משמאל.', 'A door with a mezuzah on the right and a hanukkiah on the left.', 'Дверь с мезузой справа и ханукией слева.'),
    L('העתק מפת מידבא על קיר הקרדו – מצאו את שער שכם ואת העמוד!', 'The copy of the Madaba map on the Cardo wall — find Damascus Gate and the column!', 'Копия карты из Мадабы на стене Кардо — найдите Дамасские ворота и колонну!')
  ],
  quotes: [{
    text: L('תָּנוּ רַבָּנַן: נֵר חֲנֻכָּה מִצְוָה לְהַנִּיחָהּ עַל פֶּתַח בֵּיתוֹ מִבַּחוּץ. אִם הָיָה דָּר בַּעֲלִיָּה – מַנִּיחָהּ בַּחַלּוֹן הַסְּמוּכָה לִרְשׁוּת הָרַבִּים. וּבִשְׁעַת הַסַּכָּנָה – מַנִּיחָהּ עַל שֻׁלְחָנוֹ, וְדַיּוֹ.',
      'Our Rabbis taught: it is a mitzvah to place the Hanukkah lamp at the entrance of one’s house, outside. If one lives upstairs, one places it in the window facing the street. And in a time of danger, one places it on one’s table, and that is enough.',
      'Учили наши мудрецы: ханукальный светильник положено ставить у входа в дом, снаружи. Если живёшь наверху — ставь на окне, выходящем на улицу. А во время опасности — ставь на свой стол, и этого достаточно.'),
    src: L('תלמוד בבלי, שבת כא ע״ב', 'Babylonian Talmud, Shabbat 21b (translated)', 'Вавилонский Талмуд, Шаббат 21б (перевод)')
  }, {
    text: L('בֵּית שַׁמַּאי אוֹמְרִים: יוֹם רִאשׁוֹן מַדְלִיק שְׁמוֹנָה, מִכָּאן וְאֵילָךְ פּוֹחֵת וְהוֹלֵךְ. וּבֵית הִלֵּל אוֹמְרִים: יוֹם רִאשׁוֹן מַדְלִיק אַחַת, מִכָּאן וְאֵילָךְ מוֹסִיף וְהוֹלֵךְ.',
      'Beit Shammai say: on the first day one lights eight, and from then on one lights one fewer each day. Beit Hillel say: on the first day one lights one, and from then on one adds one more each day.',
      'Школа Шаммая говорит: в первый день зажигают восемь, а дальше каждый день на одну меньше. Школа Гиллеля говорит: в первый день зажигают одну, а дальше каждый день на одну больше.'),
    src: L('תלמוד בבלי, שבת כא ע״ב', 'Babylonian Talmud, Shabbat 21b (translated)', 'Вавилонский Талмуд, Шаббат 21б (перевод)')
  }],
  spark: { t: 'hanukkah', text: L('הערב, 8 בדצמבר: הנר החמישי. לפי בית שמאי – ארבעה.', 'Tonight, 8 December: the fifth candle. According to Beit Shammai — four.', 'Сегодня, 8 декабря, — пятая свеча. По Шаммаю — четыре.') }
},
{
  id: 'eveHurva', ll: [31.77526, 35.23161], min: 20, kind: 'core',
  title: L('החורבה והרמב״ן: נבנה, נשרף ונבנה מחדש', 'The Hurva and the Ramban: Built, Burned, Rebuilt', 'Хурва и Рамбан: построили, сожгли, отстроили'),
  place: L('כיכר החורבה', 'Hurva Square', 'Площадь Хурва'),
  img: ['hurva', 'hurva1967'],
  story: L([
    'הכיפה הלבנה הגדולה היא בית הכנסת "החורבה". ב־1700 הגיעו לירושלים כמה מאות עולים עם רבי יהודה החסיד, שנפטר ימים ספורים אחרי שהגיעו. תלמידיו לוו כסף כדי לבנות כאן בית כנסת, לא הצליחו להחזיר את החוב, ובסביבות 1720 המלווים הציתו את המקום. במשך יותר ממאה שנה עמדה כאן חורבה – ומכאן השם.',
    'ב־1864 בנו כאן תלמידי הגאון מווילנה (ה"פרושים") בית כנסת מפואר, והוא היה במשך שנים בית הכנסת המרכזי של ירושלים. במאי 1948, בקרבות על הרובע, פוצץ בית הכנסת בידי הלגיון הירדני – ראו בתמונה איך נראה המקום ב־1967. ב־2010 נבנה מחדש, כמו שהוא נראה היום. יש אמרה, שמייחסים לגאון מווילנה, שכשהחורבה תיבנה בפעם השלישית ייבנה בית המקדש. כנראה זו אגדה מאוחרת – עוד סיבוב של "מקור או אגדה?".',
    'ממש ליד, מתחת לגובה הרחוב, נמצא בית הכנסת של הרמב״ן – לפי המסורת העתיק ביותר שעדיין פועל בירושלים. רבי משה בן נחמן, מגדולי חכמי ספרד, הגיע לירושלים ב־1267, כמה שנים אחרי שהמונגולים (ה"טטרים") פשטו על הארץ. העיר הייתה כמעט ריקה מיהודים. במכתב לבנו הוא סיפר שמצא רק שני אחים צבעים, ושבשבתות התאסף אצלם מניין. הוא ואנשיו מצאו בית הרוס והפכו אותו לבית כנסת.',
    'שימו לב לצריח שצמוד לבית הכנסת: זה המינרט של מסגד סידנא עומר. שכנים כבר מאות שנים. ועכשיו, כשמסתובבים בכיכר: לפני 750 שנה – שני אחים ומניין בשבת. הערב – חנוכיות כמעט בכל פתח.'
  ], [
    'The big white dome is the "Hurva" Synagogue. In 1700 several hundred immigrants reached Jerusalem with Rabbi Judah the Pious, who died a few days after they arrived. His followers borrowed money to build a synagogue here, couldn’t repay the debt, and around 1720 the lenders set the place on fire. For more than a century a ruin stood here — hence the name: "Hurva" means "ruin".',
    'In 1864 the disciples of the Vilna Gaon (the "Perushim") built a magnificent synagogue here, and for years it was Jerusalem’s main synagogue. In May 1948, in the battle for the Quarter, it was blown up by the Jordanian Legion — see in the photo what the site looked like in 1967. In 2010 it was rebuilt, as you see it today. A saying attributed to the Vilna Gaon claims that when the Hurva is built for the third time, the Temple will be rebuilt. It’s probably a late legend — another round of "source or legend?".',
    'Right next to it, below street level, is the Ramban Synagogue — by tradition the oldest still-active synagogue in Jerusalem. Rabbi Moses ben Nahman, one of the great sages of Spain, reached Jerusalem in 1267, a few years after the Mongols (the "Tatars") had raided the land. The city was almost empty of Jews. In a letter to his son he wrote that he found only two brothers, dyers, and that a minyan gathered at their home on Sabbaths. He and his companions found a ruined house and turned it into a synagogue.',
    'Notice the tower right next to the synagogue: the minaret of the Sidna Omar mosque. Neighbors for centuries. And now, as you look around the square: 750 years ago — two brothers and a Sabbath minyan. Tonight — hanukkiot at almost every door.'
  ], [
    'Большой белый купол — синагога «Хурва». В 1700 году в Иерусалим прибыли несколько сотен переселенцев с рабби Иегудой Хасидом, который умер через несколько дней после приезда. Его ученики взяли в долг деньги, чтобы построить здесь синагогу, не смогли вернуть долг, и около 1720 года кредиторы её подожгли. Больше ста лет здесь стояли руины — отсюда и название: «хурва» значит «руина».',
    'В 1864 году ученики Виленского Гаона («прушим») построили здесь великолепную синагогу, и много лет она была главной синагогой Иерусалима. В мае 1948 года, в боях за квартал, её взорвал Иорданский легион — посмотрите на фото, как это место выглядело в 1967 году. В 2010 году синагогу отстроили заново — такой вы её видите сегодня. Есть изречение, приписываемое Виленскому Гаону: когда Хурву построят в третий раз, будет восстановлен Храм. Скорее всего, это поздняя легенда — ещё один раунд «источник или легенда?».',
    'Рядом, ниже уровня улицы, — синагога Рамбана, по преданию старейшая действующая синагога Иерусалима. Рабби Моше бен Нахман, один из великих мудрецов Испании, прибыл в Иерусалим в 1267 году, через несколько лет после набега монголов («татар»). Евреев в городе почти не осталось. В письме сыну он рассказал, что нашёл лишь двух братьев-красильщиков и что по субботам у них в доме собирался миньян. Он и его спутники нашли разрушенный дом и превратили его в синагогу.',
    'Посмотрите на башню рядом с синагогой: это минарет мечети Сидна Омар. Соседи уже много веков. А теперь оглянитесь вокруг: 750 лет назад — двое братьев и субботний миньян. Сегодня — ханукии почти у каждой двери.'
  ]),
  look: [
    L('הכיפה הלבנה של החורבה.', 'The white dome of the Hurva.', 'Белый купол Хурвы.'),
    L('בית הכנסת של הרמב״ן – יורדים כמה מדרגות מתחת לרחוב.', 'The Ramban Synagogue — a few steps down below the street.', 'Синагога Рамбана — несколько ступенек вниз от улицы.'),
    L('המינרט של סידנא עומר, צמוד לבית הכנסת.', 'The Sidna Omar minaret, right next to the synagogue.', 'Минарет Сидна Омар рядом с синагогой.')
  ],
  quotes: [{
    text: L('ואין בה מישראל... רק שני אחים צבעים, קונים הצביעה מן המושל, ואליהם יאספו עד מנין מתפללים בביתם בשבתות.',
      'And there are no Jews in it… only two brothers, dyers, who buy the dyeing [rights] from the governor, and at their house a minyan gathers to pray on Sabbaths.',
      'И нет в нём евреев… только двое братьев-красильщиков, что покупают право на красильню у правителя, и у них в доме по субботам собирается миньян для молитвы.'),
    src: L('איגרת הרמב״ן לבנו, ירושלים 1267', 'Nahmanides, letter to his son, Jerusalem 1267 (translated)', 'Рамбан, письмо сыну, Иерусалим, 1267 (перевод)')
  }],
  spark: { t: 'hanukkah', text: L('החורבה נבנתה, נהרסה ונבנתה מחדש – כמו המקדש שהמכבים טיהרו. "חנוכה" פירושו בדיוק זה: חניכה מחדש.', 'The Hurva was built, destroyed and rebuilt — like the Temple the Maccabees purified. "Hanukkah" means exactly that: rededication.', 'Хурву строили, разрушали и отстраивали — как Храм, очищенный Маккавеями. «Ханука» и значит «обновление, освящение заново».') }
},
{
  id: 'eveMenorah', ll: [31.77547, 35.23336], min: 10, kind: 'core',
  title: L('שבעה קנים, שמונה נרות', 'Seven Branches, Eight Candles', 'Семь ветвей, восемь свечей'),
  place: L('מנורת הזהב מעל רחבת הכותל', 'The golden menorah above the Western Wall plaza', 'Золотая менора над площадью Стены Плача'),
  img: ['menorah'],
  story: L([
    'מעל רחבת הכותל עומדת מנורת זהב בגודל מלא, ש"מכון המקדש" בנה לפי התיאורים של מנורת בית המקדש – המנורה שהמכבים הדליקו מחדש. ספרו את הקנים: שבעה. ובחנוכייה? שמונה ועוד שמש.',
    'למה החנוכייה לא דומה למנורה? קודם כול, כי חנוכה נמשך שמונה לילות. אבל יש עוד סיבה: חכמים אסרו לעשות העתק של כלי המקדש, ובמיוחד מנורה של שבעה קנים. מנורה של חמישה, שישה או שמונה – מותר; של שבעה – לא.',
    'ומה קרה למנורה המקורית? כשהרומאים החריבו את המקדש בשנת 70, הם לקחו אותה לרומא. יוסף בן מתתיהו מתאר אותה בתהלוכת הניצחון של אספסיאנוס וטיטוס, ועל שער טיטוס ברומא חצוב עד היום תבליט של חיילים רומאים שנושאים את המנורה. לפי התבליט הזה עוצבה המנורה שבסמל מדינת ישראל. ומה קרה לה אחר כך? אף אחד לא יודע. יש אגדות שהיא מוסתרת בוותיקן – אין לזה שום הוכחה.'
  ], [
    'Above the Western Wall plaza stands a full-size golden menorah, made by the Temple Institute after the descriptions of the Temple’s menorah — the lamp the Maccabees relit. Count the branches: seven. And the hanukkiah? Eight, plus the shamash.',
    'Why doesn’t the hanukkiah look like the menorah? First, because Hanukkah lasts eight nights. But there’s another reason: the Sages forbade making a copy of the Temple vessels, and especially a seven-branched menorah. A lamp of five, six or eight branches — allowed; of seven — not.',
    'And what happened to the original menorah? When the Romans destroyed the Temple in 70 CE, they carried it off to Rome. Josephus describes it in the victory procession of Vespasian and Titus, and on the Arch of Titus in Rome a relief still shows Roman soldiers carrying the menorah. The menorah in the emblem of the State of Israel was designed after that relief. And after that? Nobody knows. There are legends that it is hidden in the Vatican — there is no evidence at all.'
  ], [
    'Над площадью Стены Плача стоит золотая менора в натуральную величину, сделанная Институтом Храма по описаниям храмовой меноры — той самой, которую вновь зажгли Маккавеи. Посчитайте ветви: семь. А у ханукии? Восемь и шамаш.',
    'Почему ханукия не похожа на менору? Во-первых, потому что Ханука длится восемь ночей. Но есть и другая причина: мудрецы запретили делать копии храмовой утвари, и особенно семисвечник. Светильник на пять, шесть или восемь ветвей — можно; на семь — нельзя.',
    'А что стало с настоящей менорой? Разрушив Храм в 70 году, римляне увезли её в Рим. Флавий описывает её в триумфальной процессии Веспасиана и Тита, а на арке Тита в Риме до сих пор виден рельеф: римские солдаты несут менору. По этому рельефу нарисована менора на гербе Государства Израиль. А что было с ней потом? Никто не знает. Ходят легенды, что она спрятана в Ватикане, — доказательств нет никаких.'
  ]),
  look: [
    L('ספרו את הקנים של מנורת הזהב.', 'Count the branches of the golden menorah.', 'Посчитайте ветви золотой меноры.'),
    L('המבט מכאן על רחבת הכותל – מחפשים את החנוכייה הגדולה.', 'The view from here over the Western Wall plaza — look for the big hanukkiah.', 'Вид отсюда на площадь Стены Плача — найдите большую ханукию.')
  ],
  quotes: [{
    text: L('לֹא יַעֲשֶׂה אָדָם בַּיִת תַּבְנִית הֵיכָל... מְנוֹרָה תַּבְנִית מְנוֹרָה. אֲבָל עוֹשֶׂה הוּא שֶׁל חֲמִשָּׁה וְשֶׁל שִׁשָּׁה וְשֶׁל שְׁמוֹנָה, וְשֶׁל שִׁבְעָה לֹא יַעֲשֶׂה, וַאֲפִלּוּ מִשְּׁאָר מִינֵי מַתָּכוֹת.',
      'A person may not build a house in the form of the Temple… nor a menorah in the form of the Menorah. But one may make one of five, of six or of eight; one of seven one may not make, even of other metals.',
      'Не строит человек дом по образцу Храма… и светильник по образцу Меноры. Но можно сделать светильник на пять, на шесть или на восемь; на семь же не делают — даже из других металлов.'),
    src: L('תלמוד בבלי, ראש השנה כד ע״א–ע״ב', 'Babylonian Talmud, Rosh Hashanah 24a–b (translated)', 'Вавилонский Талмуд, Рош ха-Шана 24а–б (перевод)')
  }, {
    text: L('...וגם המנורה, שהייתה עשויה זהב... הנרות היו שבעה במספרם, וייצגו את כבודו של המספר שבע אצל היהודים.',
      '…the candlestick also, that was made of gold… These lamps were in number seven, and represented the dignity of the number seven among the Jews.',
      '…и светильник, сделанный из золота… Светильников было семь — в знак почитания числа семь у иудеев.'),
    src: L('יוסף בן מתתיהו, מלחמת היהודים ז, ה, ה (תרגום חופשי) – תהלוכת הניצחון ברומא', 'Josephus, The Jewish War 7.5.5 (Whiston tr.) — the triumph in Rome', 'Иосиф Флавий, Иудейская война 7.5.5 (перевод) — триумф в Риме')
  }],
  spark: { t: 'hanukkah', text: L('ומה הדליקו המכבים? לפי הגמרא, לא הייתה להם מנורת זהב: הם הדליקו במנורה של שיפודי ברזל מצופים בבדיל. כשהתעשרו – עשו של כסף, ואחר כך של זהב.', 'And what did the Maccabees light? According to the Talmud, they had no golden menorah: they lit one made of iron spits coated with tin. When they grew richer they made one of silver, and later of gold.', 'А что зажгли Маккавеи? По Талмуду, золотой меноры у них не было: они зажгли светильник из железных вертелов, покрытых оловом. Разбогатев, сделали серебряный, а потом золотой.') }
},
{
  id: 'eveKotel', ll: [31.77650, 35.23410], min: 25, kind: 'core',
  title: L('הכותל: איפה שחנוכה התחיל', 'The Western Wall: Where Hanukkah Began', 'Стена Плача: где началась Ханука'),
  place: L('רחבת הכותל המערבי', 'Western Wall Plaza', 'Площадь Стены Плача'),
  hours: L('פתוח תמיד · לבוש צנוע · ההדלקה המרכזית הייתה בשנים האחרונות ב־16:30', 'Always open · modest dress · in recent years the main lighting was at 16:30', 'Открыто всегда · скромная одежда · в последние годы главное зажигание было в 16:30'),
  img: ['kotel'],
  story: L([
    'הכותל המערבי הוא חלק מהקיר התומך שבנה הורדוס סביב הר הבית, כשהגדיל את רחבת המקדש. האבנים הגדולות בשורות התחתונות הן מימיו, ושימו לב למסגרת החצובה סביב כל אבן – הסימן של בנייה הרודיאנית.',
    'שם למעלה, בכ״ה בכסלו, לפני כ־2,190 שנה (164 לפני הספירה), טיהרו המכבים את המקדש אחרי שאנטיוכוס טימא אותו, ובנו מזבח חדש – "חנוכת המזבח". ספר מקבים א, שנכתב כמה עשרות שנים אחר כך, מספר על שמונה ימים של שמחה – אבל אין בו שום פך שמן! סיפור נס פך השמן מופיע לראשונה בתלמוד הבבלי, מאות שנים מאוחר יותר. בדיוק כמו עם יהודית והגבינה: תמיד לבדוק את המקור.',
    'וגם חג המולד מגיע לכאן: לפי הבשורה על פי יוחנן, ישו היה במקדש בחנוכה, "וְהָיָה חֹרֶף". כלומר, הדמות שבגללה יש חג מולד חגגה את חנוכה, שם למעלה.',
    'בכל ערב של חנוכה מדליקים ברחבה חנוכייה גדולה; בשנים האחרונות ההדלקה הייתה ב־16:30 ושודרה בשידור חי. וכאן נגמר הסיור: יומיים, שני חגי אור, עיר אחת. חנוכה שמח, חג מולד שמח – ועכשיו לחידון הגדול!'
  ], [
    'The Western Wall is part of the retaining wall Herod built around the Temple Mount when he enlarged the Temple platform. The big stones in the lower courses are from his time — notice the carved frame around each stone, the hallmark of Herodian masonry.',
    'Up there, on the 25th of Kislev, about 2,190 years ago (164 BCE), the Maccabees purified the Temple after Antiochus had defiled it, and built a new altar — the "dedication of the altar". The First Book of Maccabees, written a few decades later, tells of eight days of celebration — but has no jar of oil! The story of the miracle of the oil first appears in the Babylonian Talmud, centuries later. Just like Judith and the cheese: always check the source.',
    'And Christmas reaches here too: according to the Gospel of John, Jesus was in the Temple at Hanukkah, "and it was winter". So the figure Christmas is all about celebrated Hanukkah, right up there.',
    'Every evening of Hanukkah a big hanukkiah is lit in the plaza; in recent years the lighting was at 16:30 and streamed live. And here our tour ends: two days, two festivals of light, one city. Happy Hanukkah, merry Christmas — and now, the big quiz!'
  ], [
    'Стена Плача — часть подпорной стены, которую Ирод построил вокруг Храмовой горы, расширяя храмовую площадь. Большие камни в нижних рядах — его времени; обратите внимание на вытесанную рамку вокруг каждого камня — примету иродианской кладки.',
    'Там, наверху, 25 кислева, около 2190 лет назад (164 год до н. э.), Маккавеи очистили Храм, осквернённый Антиохом, и построили новый жертвенник — «освящение жертвенника». Первая книга Маккавейская, написанная несколькими десятилетиями позже, рассказывает о восьми днях веселья — но никакого кувшина масла в ней нет! История о чуде с маслом впервые появляется в Вавилонском Талмуде, спустя века. Как с Юдифью и сыром: всегда проверяйте источник.',
    'И Рождество доходит сюда: по Евангелию от Иоанна, Иисус был в Храме на Хануку, «и была зима». То есть тот, ради кого празднуют Рождество, праздновал Хануку — прямо там, наверху.',
    'Каждый вечер Хануки на площади зажигают большую ханукию; в последние годы — в 16:30, с прямой трансляцией. И здесь наша экскурсия заканчивается: два дня, два праздника света, один город. С Ханукой, с Рождеством — а теперь большая викторина!'
  ]),
  look: [
    L('החנוכייה הגדולה ברחבה.', 'The big hanukkiah in the plaza.', 'Большая ханукия на площади.'),
    L('המסגרת החצובה סביב האבנים ההרודיאניות.', 'The carved frame around the Herodian stones.', 'Вытесанная рамка вокруг иродианских камней.'),
    L('הפתקים בין האבנים.', 'The notes tucked between the stones.', 'Записки между камнями.')
  ],
  quotes: [{
    text: L('וַיָּקֶם יְהוּדָה וְאֶחָיו וְכָל קְהַל יִשְׂרָאֵל לַעֲשׂוֹת אֶת יְמֵי חֲנֻכַּת הַמִּזְבֵּחַ בְּמוֹעֲדָם שָׁנָה בְשָׁנָה שְׁמוֹנַת יָמִים, מֵחֲמִשָּׁה וְעֶשְׂרִים לְחֹדֶשׁ כִּסְלֵו, בְּשִׂמְחָה וּבְגִיל.',
      'Moreover Judas and his brethren with the whole congregation of Israel ordained, that the days of the dedication of the altar should be kept in their season from year to year by the space of eight days, from the five and twentieth day of the month Casleu, with mirth and gladness.',
      'И постановил Иуда и братья его и всё собрание Израиля, чтобы дни обновления жертвенника праздновались в своё время каждый год восемь дней, с двадцать пятого дня месяца Хаслева, с веселием и радостью.'),
    src: L('ספר מקבים א ד, 59 (תרגום חופשי) – שמונה ימים, בלי פך שמן', '1 Maccabees 4:59 (KJV Apocrypha) — eight days, no jar of oil', '1 Мак 4:59 (перевод) — восемь дней, без кувшина масла')
  }, {
    text: L('...בָּדְקוּ וְלֹא מָצְאוּ אֶלָּא פַּךְ אֶחָד שֶׁל שֶׁמֶן שֶׁהָיָה מֻנָּח בְּחוֹתָמוֹ שֶׁל כֹּהֵן גָּדוֹל, וְלֹא הָיָה בּוֹ אֶלָּא לְהַדְלִיק יוֹם אֶחָד. נַעֲשָׂה בּוֹ נֵס וְהִדְלִיקוּ מִמֶּנּוּ שְׁמוֹנָה יָמִים.',
      '…they searched and found only one jar of oil sealed with the seal of the High Priest, enough to light for only one day. A miracle happened, and they lit from it for eight days.',
      '…искали и нашли лишь один кувшин масла, запечатанный печатью первосвященника, — его хватало, чтобы зажигать только один день. Свершилось чудо, и зажигали из него восемь дней.'),
    src: L('תלמוד בבלי, שבת כא ע״ב', 'Babylonian Talmud, Shabbat 21b (translated)', 'Вавилонский Талмуд, Шаббат 21б (перевод)')
  }, {
    text: L('וַיְהִי חַג הַחֲנֻכָּה בִּירוּשָׁלַיִם, וְהָיָה חֹרֶף. וְיֵשׁוּעַ הִתְהַלֵּךְ בַּמִּקְדָּשׁ בְּאוּלַם שְׁלֹמֹה.',
      'And it was at Jerusalem the feast of the dedication, and it was winter. And Jesus walked in the temple in Solomon’s porch.',
      'Настал же тогда в Иерусалиме праздник обновления, и была зима. И прохаживался Иисус в храме, в притворе Соломоновом.'),
    src: L('הבשורה על פי יוחנן י, 22–23 (תרגום חופשי)', 'John 10:22–23 (King James Version)', 'Ин 10:22–23 (Синодальный перевод)')
  }],
  spark: { t: 'hanukkah', text: L('הערב הנר החמישי – ועוד שלושה לילות עד "זאת חנוכה".', 'Tonight the fifth candle — and three more nights to "Zot Hanukkah".', 'Сегодня пятая свеча — и ещё три ночи до «Зот Ханука».') }
},
{
  id: 'zion', ll: [31.77195, 35.22926], min: 20, kind: 'core',
  title: L('חדר הסעודה: ארוחת פסח אחרונה', 'The Upper Room: A Last Passover Meal', 'Горница: последняя пасхальная трапеза'),
  place: L('הר ציון – חדר הסעודה האחרונה וקבר דוד', 'Mount Zion — the Last Supper Room & David’s Tomb', 'Гора Сион — Сионская горница и гробница Давида'),
  img: ['cenacle', 'ziongate'],
  story: L([
    'אנחנו בהר ציון, ממש מחוץ לחומה – סימני הקליעים על שער ציון הם מהקרבות של 1948. עכשיו חוזרים אחורה בזמן, לערב שלפני הצליבה: כאן, לפי המסורת, התחיל היום האחרון של ישו.',
    'יום חמישי בערב, ערב פסח. ישו ושנים־עשר תלמידיו מתכנסים ב"עלייה" – חדר גדול בקומה השנייה – לסעודת החג. לפי מרקוס, מתי ולוקס זו סעודת פסח: לחם, יין וברכות. ישו בוצע את הלחם ואומר "קחו, זה גופי", ומעביר את כוס היין – ומכאן נולד טקס "הסעודה הקדושה" (האוכריסטיה), שמתקיים עד היום בכל כנסייה בעולם. בסעודה הוא גם אומר שאחד מהם יסגיר אותו – יהודה איש קריות. ובסוף, כמו בכל ליל סדר, שרים הלל ויוצאים – אל הר הזיתים ולגת שמנים, שם ייעצר ישו באותו לילה.',
    'האולם שלפניכם הוא לא החדר מימי ישו: זה אולם גותי שבנו הצלבנים, ושופץ בידי הפרנציסקנים במאה ה־14. ב־1524 הפכו אותו העות׳מאנים למסגד – חפשו את המחראב (גומחת התפילה) ואת הכתובות בערבית. לפי מסורת נוצרית, כאן גם ירדה רוח הקודש על השליחים בחג השבועות – "פנטקוסט", חמישים יום אחרי הפסח.',
    'ומתחת: החדר שנערץ כ"קבר דוד" – אף שהתנ״ך אומר שדוד נקבר ב"עיר דוד", על הגבעה שממזרח, והמסורת שמה אותו כאן רק מימי הביניים. כך יוצא שבבניין אחד יש מקום קדוש ליהודים (קבר דוד), לנוצרים (הסעודה האחרונה) ולמוסלמים (מסגד "הנביא דאוד") – שלוש דתות, בניין אחד.'
  ], [
    'We’re on Mount Zion, just outside the wall — the bullet marks on Zion Gate are from the fighting of 1948. Now we go back in time, to the evening before the crucifixion: here, by tradition, Jesus’s last day began.',
    'Thursday evening, the eve of Passover. Jesus and his twelve disciples gather in an "upper room" — a large room on the second floor — for the festival meal. According to Mark, Matthew and Luke it was a Passover meal: bread, wine and blessings. Jesus breaks the bread and says "Take, this is my body", and passes the cup of wine — and from this came the rite of Holy Communion (the Eucharist), celebrated to this day in every church in the world. At the meal he also says that one of them will betray him — Judas Iscariot. And at the end, as at every seder, they sing Hallel and go out — to the Mount of Olives and Gethsemane, where Jesus will be arrested that night.',
    'The hall in front of you is not the room from Jesus’s time: it’s a Gothic hall built by the Crusaders and renovated by the Franciscans in the 14th century. In 1524 the Ottomans turned it into a mosque — look for the mihrab (prayer niche) and the Arabic inscriptions. Christian tradition also places here the coming of the Holy Spirit on the apostles at the festival of Shavuot — "Pentecost", fifty days after Passover.',
    'And below: the room venerated as "David’s Tomb" — even though the Bible says David was buried in the "City of David", on the hill to the east, and tradition placed him here only in the Middle Ages. So one building holds a holy place for Jews (David’s Tomb), for Christians (the Last Supper) and for Muslims (the mosque of "the Prophet Daud") — three religions, one building.'
  ], [
    'Мы на горе Сион, сразу за стеной — следы пуль на Сионских воротах остались от боёв 1948 года. Теперь вернёмся назад во времени, в вечер накануне распятия: здесь, по преданию, начался последний день Иисуса.',
    'Четверг, вечер, канун Песаха. Иисус и двенадцать учеников собираются в «горнице» — большой комнате на втором этаже — на праздничную трапезу. По Марку, Матфею и Луке, это была пасхальная трапеза: хлеб, вино и благословения. Иисус преломляет хлеб и говорит: «Примите, это тело Моё», и передаёт чашу вина — отсюда родилось таинство причастия (евхаристия), которое и сегодня совершается в каждой церкви мира. За трапезой он также говорит, что один из них предаст его, — Иуда Искариот. А в конце, как на каждом седере, поют Аллель и выходят — на Масличную гору, в Гефсиманию, где той же ночью Иисуса арестуют.',
    'Зал перед вами — не та комната времён Иисуса: это готический зал, построенный крестоносцами и обновлённый францисканцами в XIV веке. В 1524 году османы превратили его в мечеть — найдите михраб (молитвенную нишу) и арабские надписи. Христианское предание помещает сюда и сошествие Святого Духа на апостолов в праздник Шавуот — «Пятидесятницу», через пятьдесят дней после Пасхи.',
    'А внизу — помещение, почитаемое как «гробница Давида», хотя Библия говорит, что Давид погребён в «Городе Давида», на холме к востоку, а предание поместило его сюда лишь в Средние века. Так в одном здании — святыня для евреев (гробница Давида), для христиан (Тайная вечеря) и для мусульман (мечеть «пророка Дауда»): три религии — одно здание.'
  ]),
  look: [
    L('סימני הקליעים על שער ציון.', 'The bullet marks on Zion Gate.', 'Следы пуль на Сионских воротах.'),
    L('המחראב בקיר הדרומי של חדר הסעודה.', 'The mihrab in the south wall of the Upper Room.', 'Михраб в южной стене горницы.'),
    L('הקשתות והעמודים הגותיים – סגנון של כנסייה אירופית.', 'The Gothic arches and columns — a European church style.', 'Готические арки и колонны — стиль европейской церкви.')
  ],
  quotes: [{
    text: L('וּבַיּוֹם הָרִאשׁוֹן לְחַג הַמַּצּוֹת, כַּאֲשֶׁר זָבְחוּ אֶת הַפֶּסַח, אָמְרוּ אֵלָיו תַּלְמִידָיו: אָנָה תֹּאבֶה שֶׁנֵּלֵךְ וְנָכִין לְךָ לֶאֱכֹל אֶת הַפָּסַח?',
      'And the first day of unleavened bread, when they killed the passover, his disciples said unto him, Where wilt thou that we go and prepare that thou mayest eat the passover?',
      'В первый день опресноков, когда заколали пасхального агнца, говорят Ему ученики Его: где хочешь есть пасху? мы пойдём и приготовим.'),
    src: L('מרקוס יד, 12 (תרגום חופשי)', 'Mark 14:12 (King James Version)', 'Мк 14:12 (Синодальный перевод)')
  }, {
    text: L('וַיְהִי בְּאָכְלָם וַיִּקַּח יֵשׁוּעַ לֶחֶם וַיְבָרֶךְ וַיִּבְצַע וַיִּתֵּן לָהֶם וַיֹּאמַר: קְחוּ, זֶה גּוּפִי. וַיִּקַּח אֶת הַכּוֹס וַיְבָרֶךְ וַיִּתֵּן לָהֶם, וַיִּשְׁתּוּ מִמֶּנָּה כֻּלָּם.',
      'And as they did eat, Jesus took bread, and blessed, and brake it, and gave to them, and said, Take, eat: this is my body. And he took the cup, and when he had given thanks, he gave it to them: and they all drank of it.',
      'И когда они ели, Иисус, взяв хлеб, благословил, преломил, дал им и сказал: приимите, ядите; сие есть Тело Мое. И, взяв чашу, благодарив, подал им: и пили из нее все.'),
    src: L('מרקוס יד, 22–23 (תרגום חופשי)', 'Mark 14:22–23 (King James Version)', 'Мк 14:22–23 (Синодальный перевод)')
  }, {
    text: L('וַיָּשִׁירוּ אֶת הַהַלֵּל וַיֵּצְאוּ אֶל הַר הַזֵּיתִים.', 'And when they had sung an hymn, they went out into the mount of Olives.', 'И, воспев, пошли на гору Елеонскую.'),
    src: L('מרקוס יד, 26 (תרגום חופשי) – ה"מזמור" של סוף ליל הסדר', 'Mark 14:26 (King James Version) — the hymn at the end of the seder', 'Мк 14:26 (Синодальный перевод) — гимн в конце седера')
  }, {
    text: L('וַיִּשְׁכַּב דָּוִד עִם אֲבֹתָיו וַיִּקָּבֵר בְּעִיר דָּוִד.', 'So David slept with his fathers, and was buried in the city of David.', 'И почил Давид с отцами своими и погребен был в городе Давидовом.'),
    src: L('מלכים א ב, י', '1 Kings 2:10 (King James Version)', '3 Цар 2:10 (Синодальный перевод)')
  }]
},
{
  id: 'dormition', ll: [31.77197, 35.22870], min: 20, kind: 'core', 
  title: L('כאן נגמר הסיפור של מרים – וחג המולד מתחיל מחדש', 'Where Mary’s Story Ends — and Christmas Begins Again', 'Здесь заканчивается история Марии — и снова начинается Рождество'),
  place: L('כנסיית הדורמיציון', 'Dormition Abbey', 'Аббатство Успения (Дормицион)'),
  hours: L('ב׳–ש׳ 9:00–17:30', 'Mon–Sat 9:00–17:30', 'пн–сб 9:00–17:30'),
  img: ['dormition', 'crypt'],
  story: L([
    'הכנסייה העגולה עם הגג החרוטי: "דורמיציון" – "ההירדמות". לפי המסורת הנוצרית כאן סיימה מרים, אם ישו, את חייה. פתחנו את היום עם מרים שמחזיקה את התינוק על גג נוטרדאם – וכאן נסגר הסיפור שלה.',
    'היסטוריה: בביקורו המפורסם ב־1898 קיבל הקיסר הגרמני וילהלם השני את הקרקע מהסולטן העות׳מאני עבדול חמיד השני, ונתן אותה לקתולים הגרמנים. הכנסייה הושלמה ב־1910, ונזירים בנדיקטינים גרמנים חיים בה עד היום.',
    'חג המולד כאן: בכל ערב חג המולד, אחרי מיסת חצות, הנזירים הולכים ברגל לבית לחם – כמו הרועים – ונושאים מגילה ארוכה עם עשרות אלפי שמות שאנשים מכל העולם שולחים להם, ומתפללים איתה במערת המולד. הרבה ישראלים מגיעים למיסת החצות כאן.',
    'וכאן סוגרים את המעגל של היומיים: התחלנו עם מרים והתינוק על גג נוטרדאם, עברנו בבית שבו לפי המסורת נולדה (סנטה אנה), והגענו למקום שבו נגמר הסיפור שלה. ואחרי ארוחת ערב – נכנסים בשער ציון לסיור החנוכיות ברובע היהודי.'
  ], [
    'The round church with the cone-shaped roof: the "Dormition" — "falling asleep". According to Christian tradition, this is where Mary, the mother of Jesus, ended her life. We opened the day with Mary holding her baby on the roof of Notre Dame — and here her story closes.',
    'History: during his famous 1898 visit, the German Kaiser Wilhelm II received this land from the Ottoman sultan Abdul Hamid II and gave it to German Catholics. The church was completed in 1910, and German Benedictine monks still live here.',
    'Christmas here: every Christmas Eve, after midnight mass, the monks walk on foot to Bethlehem — like the shepherds — carrying a long scroll with tens of thousands of names that people all over the world send them, and pray with it in the Grotto of the Nativity. Many Israelis come to the midnight mass here.',
    'And here we close the circle of our two days: we began with Mary and the baby on the roof of Notre Dame, passed the house where, by tradition, she was born (St. Anne), and reached the place where her story ends. And after dinner — in through Zion Gate for the hanukkiot walk in the Jewish Quarter.'
  ], [
    'Круглая церковь с конической крышей — «Дормицион», «Успение» (буквально «засыпание»). По христианскому преданию, здесь окончила земную жизнь Мария, мать Иисуса. Мы начали день с Марии с младенцем на крыше Нотр-Дама — а здесь её история завершается.',
    'История: во время своего знаменитого визита 1898 года германский кайзер Вильгельм II получил эту землю от османского султана Абдул-Хамида II и передал её немецким католикам. Церковь достроили в 1910 году, и в ней до сих пор живут немецкие монахи-бенедиктинцы.',
    'Рождество здесь: каждый сочельник после полуночной мессы монахи идут пешком в Вифлеем — как пастухи — и несут длинный свиток с десятками тысяч имён, которые им присылают люди со всего мира, и молятся с ним в пещере Рождества. На полуночную мессу сюда приходит много израильтян.',
    'И здесь мы замыкаем круг наших двух дней: начали с Марии с младенцем на крыше Нотр-Дама, прошли дом, где, по преданию, она родилась (Святая Анна), и пришли туда, где её история заканчивается. А после ужина — через Сионские ворота на прогулку по ханукиям Еврейского квартала.'
  ]),
  look: [
    L('בקריפטה (למטה): פסל של מרים "ישנה".', 'In the crypt (downstairs): a statue of Mary "asleep".', 'В крипте (внизу): статуя «уснувшей» Марии.'),
    L('בכיפה שמעליה: שש נשים מהתנ״ך, מחווה ועד אסתר. האם יהודית שלנו ביניהן? בדקו!', 'In the dome above her: six women of the Old Testament, from Eve to Esther. Is our Judith among them? Check!', 'В куполе над ней: шесть женщин Ветхого Завета, от Евы до Есфири. Есть ли среди них наша Юдифь? Проверьте!')
  ],
  quotes: [{
    text: L('וּמִרְיָם שָׁמְרָה אֶת כָּל הַדְּבָרִים הָאֵלֶּה וַתָּשֶׂם אוֹתָם בְּלִבָּהּ.', 'But Mary kept all these things, and pondered them in her heart.', 'А Мария сохраняла все слова сии, слагая в сердце Своем.'),
    src: L('לוקס ב, 19 (תרגום חופשי)', 'Luke 2:19 (King James Version)', 'Лк 2:19 (Синодальный перевод)')
  }],
  spark: { t: 'xmas', text: L('בבית לחם מחכה בסוף המסע כוכב כסף על רצפת המערה – המקום שבו לפי המסורת נולד ישו.', 'At the end of the monks’ walk, in Bethlehem, a silver star on the cave floor marks where tradition says Jesus was born.', 'В конце пути монахов, в Вифлееме, серебряная звезда на полу пещеры отмечает место, где, по преданию, родился Иисус.') }
},
{
  id: 'gallicantu', ll: [31.77129, 35.23208], min: 30, kind: 'core', bonusIn: { day2: true }, 
  title: L('כשהתרנגול קרא', 'When the Rooster Crowed', 'Когда пропел петух'),
  place: L('סן פייטרו בגליקנטו – בית קיפא', 'St. Peter in Gallicantu — the house of Caiaphas', 'Церковь Св. Петра in Gallicantu — дом Каиафы'),
  img: ['gallicantu'],
  story: L([
    'מגת שמנים, באמצע הלילה, מביאים את ישו העצור לבית הכוהן הגדול, יוסף קיפא. המסורת ממקמת את הבית כאן, על המדרון המזרחי של הר ציון, ושם הכנסייה "סן פייטרו בגליקנטו" – בלטינית "פטרוס בקריאת התרנגול". חפשו את תרנגול הזהב על הגג. (זהירות: הירידה תלולה וחלקלקה בגשם.)',
    'קיפא היה הכוהן הגדול בערך בשנים 18–36 לספירה – תקופה ארוכה במיוחד, כנראה כי ידע להסתדר עם הרומאים. יוסף בן מתתיהו מזכיר אותו, וב־1990 נמצאה ביער השלום בירושלים גלוסקמה מעוטרת עם הכתובת "יהוסף בר קיפא" – אולי של קיפא עצמו.',
    'לפי הבשורות, באותו לילה נחקר ישו בבית הכוהן הגדול, ובבוקר נמסר לפילטוס. בינתיים, בחצר, מתחמם פטרוס – התלמיד הקרוב ביותר – ליד מדורה. שפחה מזהה אותו: "גם אתה היית עם ישוע!". שלוש פעמים הוא מכחיש: "אינני מכיר את האיש". ואז התרנגול קורא בפעם השנייה, ופטרוס נזכר שישו אמר לו בדיוק את זה – ובוכה.',
    'מה יש לראות: מתחת לכנסייה יש מערות חצובות ובור עמוק, שלפי המסורת בו הוחזק ישו באותו לילה. וליד הכנסייה – גרם מדרגות אבן עתיק שיורד אל עמק קדרון ועיר דוד, אולי רחוב מימי הבית השני. אם ישו הלך מהסעודה לגת שמנים, ייתכן מאוד שירד במדרגות כמו אלה.'
  ], [
    'From Gethsemane, in the middle of the night, the arrested Jesus is brought to the house of the high priest, Joseph Caiaphas. Tradition places the house here, on the eastern slope of Mount Zion, where the church of "St. Peter in Gallicantu" stands — Latin for "Peter at the cock’s crow". Look for the golden rooster on the roof. (Careful: the way down is steep and slippery in rain.)',
    'Caiaphas was high priest from about 18 to 36 CE — an unusually long time, probably because he knew how to get along with the Romans. Josephus mentions him, and in 1990 an ornate ossuary (bone box) inscribed "Yehosef bar Qayafa" was found in Jerusalem’s Peace Forest — perhaps Caiaphas’s own.',
    'According to the Gospels, that night Jesus was questioned in the high priest’s house, and in the morning handed over to Pilate. Meanwhile, in the courtyard, Peter — his closest disciple — warms himself by a fire. A servant girl recognizes him: "You were with Jesus too!" Three times he denies it: "I don’t know the man." Then the rooster crows a second time, and Peter remembers that Jesus told him exactly this — and he weeps.',
    'What to see: under the church are rock-cut caves and a deep pit where, by tradition, Jesus was held that night. And beside the church an ancient stone staircase goes down toward the Kidron Valley and the City of David — perhaps a street from Second Temple times. If Jesus walked from the supper to Gethsemane, he may well have gone down steps like these.'
  ], [
    'Из Гефсимании среди ночи арестованного Иисуса приводят в дом первосвященника Иосифа Каиафы. Предание помещает этот дом здесь, на восточном склоне горы Сион, где стоит церковь «Св. Петра in Gallicantu» — по-латыни «Петр при пении петуха». Найдите золотого петуха на крыше. (Осторожно: спуск крутой и скользкий в дождь.)',
    'Каиафа был первосвященником примерно в 18–36 годах — необычно долго, вероятно, потому что умел ладить с римлянами. Его упоминает Флавий, а в 1990 году в иерусалимском Лесу мира нашли украшенный оссуарий (костехранилище) с надписью «Йехосеф бар Каяфа» — возможно, самого Каиафы.',
    'По Евангелиям, той ночью Иисуса допрашивали в доме первосвященника, а утром передали Пилату. Тем временем во дворе греется у костра Пётр — ближайший ученик. Служанка узнаёт его: «И ты был с Иисусом!» Трижды он отрекается: «Не знаю этого человека». И тут петух поёт во второй раз, и Пётр вспоминает, что Иисус сказал ему именно это, — и плачет.',
    'Что посмотреть: под церковью — высеченные в скале пещеры и глубокая яма, где, по преданию, Иисуса держали той ночью. А рядом с церковью — древняя каменная лестница, спускающаяся к долине Кедрон и Городу Давида, возможно, улица времён Второго Храма. Если Иисус шёл с вечери в Гефсиманию, он вполне мог спускаться по таким ступеням.'
  ]),
  look: [
    L('תרנגול הזהב על הגג.', 'The golden rooster on the roof.', 'Золотой петух на крыше.'),
    L('הבור העמוק במרתף.', 'The deep pit in the crypt.', 'Глубокая яма в крипте.'),
    L('המדרגות העתיקות שיורדות לעמק.', 'The ancient steps going down to the valley.', 'Древние ступени, ведущие в долину.')
  ],
  quotes: [{
    text: L('וַיּוֹלִיכוּ אֶת יֵשׁוּעַ אֶל הַכֹּהֵן הַגָּדוֹל, וַיִּקָּהֲלוּ אֵלָיו כָּל רָאשֵׁי הַכֹּהֲנִים וְהַזְּקֵנִים וְהַסּוֹפְרִים.',
      'And they led Jesus away to the high priest: and with him were assembled all the chief priests and the elders and the scribes.',
      'И привели Иисуса к первосвященнику; и собрались к нему все первосвященники и старейшины и книжники.'),
    src: L('מרקוס יד, 53 (תרגום חופשי)', 'Mark 14:53 (King James Version)', 'Мк 14:53 (Синодальный перевод)')
  }, {
    text: L('וּמִיָּד קָרָא הַתַּרְנְגֹל שֵׁנִית, וַיִּזְכֹּר פֶּטְרוֹס אֶת הַדָּבָר אֲשֶׁר אָמַר אֵלָיו יֵשׁוּעַ: בְּטֶרֶם יִקְרָא הַתַּרְנְגֹל פַּעֲמַיִם תְּכַחֵשׁ בִּי שָׁלֹשׁ פְּעָמִים. וַיֵּבְךְּ.',
      'And the second time the cock crew. And Peter called to mind the word that Jesus said unto him, Before the cock crow twice, thou shalt deny me thrice. And when he thought thereon, he wept.',
      'Тогда петух запел во второй раз. И вспомнил Петр слово, сказанное ему Иисусом: прежде нежели петух пропоет дважды, трижды отречешься от Меня; и начал плакать.'),
    src: L('מרקוס יד, 72 (תרגום חופשי)', 'Mark 14:72 (King James Version)', 'Мк 14:72 (Синодальный перевод)')
  }]
},
{
  id: 'armenian', ll: [31.77444, 35.22889], min: 15, kind: 'core', bonusIn: { day1: true }, 
  title: L('חג המולד השלישי', 'The Third Christmas', 'Третье Рождество'),
  place: L('הרובע הארמני', 'The Armenian Quarter', 'Армянский квартал'),
  hours: L('הקתדרלה פתוחה רק לתפילות: בערך 6:30–7:30 ו־15:00', 'Cathedral open only for services: about 6:30–7:30 and 15:00', 'Собор открыт только на службы: около 6:30–7:30 и в 15:00'),
  img: ['stjames'],
  story: L([
    'הרובע הארמני הוא בעצם מתחם מנזר ענק עם חומות ושערים משלו. ארמניה הייתה הממלכה הראשונה שקיבלה את הנצרות כדת רשמית – ב־301, עוד לפני רומא! ארמנים חיים בירושלים כבר כ־1,600 שנה, ויש להם גם חלק בכנסיית הקבר.',
    'קתדרלת סנט ג׳יימס, מהמאה ה־12, מוקדשת לשני "יעקב": יעקב בן זבדי, אחד משנים־עשר השליחים, שהמלך אגריפס הראשון הוציא להורג בירושלים – ולפי המסורת ראשו קבור כאן; ויעקב "אחי האדון", ראש הקהילה הנוצרית הראשונה בירושלים. היא מוארת במאות מנורות שמן תלויות (שוב שמן!), אבל נפתחת רק לתפילות – מוקדם בבוקר ובסביבות 15:00 – אז כנראה נראה אותה מבחוץ. ליד הכניסה תלויים לוחות עץ וברזל שמכים בהם בפטיש כדי לקרוא לתפילה.',
    'במאה ה־20 הרובע גדל: אחרי רצח העם הארמני באימפריה העות׳מאנית (1915–1923) מצאו כאן מקלט יתומים ופליטים רבים, ועל הקירות תלויות כרזות לזכרם. וב־1919 הגיעו לעיר קדרים ארמנים כדי לשקם את אריחי כיפת הסלע – ונשארו. מהם התפתחה הקרמיקה הארמנית הכחולה שאתם רואים בכל העיר.',
    'וחג המולד: הפטריארכיה הארמנית בירושלים שומרת על הלוח היוליאני הישן וחוגגת את חג המולד ב־18–19 בינואר – האחרון משלושת חגי המולד של ירושלים.'
  ], [
    'The Armenian Quarter is really one huge monastery compound with its own walls and gates. Armenia was the first kingdom to adopt Christianity as its official religion — in 301, even before Rome! Armenians have lived in Jerusalem for some 1,600 years, and they also hold a share of the Holy Sepulchre.',
    'St. James Cathedral, from the 12th century, is dedicated to two Jameses: James son of Zebedee, one of the twelve apostles, executed in Jerusalem by King Agrippa I — tradition says his head is buried here; and James "the brother of the Lord", the first head of the Christian community in Jerusalem. It is lit by hundreds of hanging oil lamps (oil again!), but it opens only for services — early morning and around 15:00 — so we’ll probably see it from outside. At the entrance hang wooden and iron boards that are struck with a hammer to call the monks to prayer.',
    'In the 20th century the quarter grew: after the Armenian genocide in the Ottoman Empire (1915–1923), many orphans and refugees found shelter here, and posters on the walls remember them. And in 1919 Armenian potters came to the city to restore the tiles of the Dome of the Rock — and stayed. From them grew the blue Armenian ceramics you see all over the city.',
    'And Christmas: the Armenian Patriarchate of Jerusalem keeps the old Julian calendar and celebrates Christmas on January 18–19 — the last of Jerusalem’s three Christmases.'
  ], [
    'Армянский квартал — это, по сути, огромный монастырский комплекс со своими стенами и воротами. Армения стала первым царством, принявшим христианство как государственную религию, — в 301 году, раньше Рима! Армяне живут в Иерусалиме около 1600 лет, и им принадлежит часть храма Гроба Господня.',
    'Собор Святого Иакова XII века посвящён двум Иаковам: Иакову Зеведееву, одному из двенадцати апостолов, казнённому в Иерусалиме царём Агриппой I, — по преданию, здесь погребена его голова; и Иакову, «брату Господню», первому главе христианской общины Иерусалима. Он освещён сотнями висячих масляных лампад (опять масло!), но открывается только на богослужения — рано утром и около 15:00, так что, скорее всего, увидим его снаружи. У входа висят деревянные и железные доски — в них бьют молотком, созывая монахов на молитву.',
    'В XX веке квартал разросся: после геноцида армян в Османской империи (1915–1923) здесь нашли приют многие сироты и беженцы, и плакаты на стенах хранят о них память. А в 1919 году в город приехали армянские гончары реставрировать плитки Купола Скалы — и остались. От них пошла синяя армянская керамика, которую вы видите по всему городу.',
    'И Рождество: Армянский патриархат Иерусалима придерживается старого юлианского календаря и празднует Рождество 18–19 января — это последнее из трёх иерусалимских Рождеств.'
  ]),
  look: [
    L('לוחות העץ והברזל ליד פתח הקתדרלה.', 'The wooden and iron boards by the cathedral door.', 'Деревянные и железные доски у дверей собора.'),
    L('חנויות הקרמיקה הארמנית – אריחים מצוירים בכחול ובטורקיז.', 'Armenian ceramics shops — tiles painted in blue and turquoise.', 'Лавки армянской керамики — плитки, расписанные синим и бирюзовым.'),
    L('האלפבית הארמני על השלטים – 36 אותיות במקור.', 'The Armenian alphabet on the signs — originally 36 letters.', 'Армянский алфавит на вывесках — изначально 36 букв.')
  ],
  quotes: [{
    text: L('וּבָעֵת הַהִיא שָׁלַח הוֹרְדוֹס הַמֶּלֶךְ אֶת יָדוֹ לְהָרַע לְאֲחָדִים מִן הָעֵדָה, וַיַּהֲרֹג אֶת יַעֲקֹב אֲחִי יוֹחָנָן בֶּחָרֶב.',
      'Now about that time Herod the king stretched forth his hands to vex certain of the church. And he killed James the brother of John with the sword.',
      'В то время царь Ирод поднял руки на некоторых из принадлежащих к церкви, чтобы сделать им зло, и убил Иакова, брата Иоаннова, мечом.'),
    src: L('מעשי השליחים יב, 1–2 (תרגום חופשי) – "הורדוס" כאן הוא אגריפס הראשון', 'Acts 12:1–2 (King James Version) — "Herod" here is Agrippa I', 'Деян 12:1–2 (Синодальный перевод) — «Ирод» здесь — Агриппа I')
  }],
  spark: { t: 'xmas', text: L('אצל רוב הכנסיות הארמניות בעולם חג המולד חל ב־6 בינואר – יחד עם חג ההתגלות, כמו בכנסייה הקדומה.', 'Most Armenian churches around the world keep Christmas on January 6 — together with Epiphany, as in the early church.', 'Большинство армянских церквей в мире празднуют Рождество 6 января — вместе с Богоявлением, как в древней церкви.') }
},
{
  id: 'jaffa', ll: [31.77663, 35.22754], min: 15, kind: 'core',
  title: L('שער יפו: קיסר, גנרל ונס חנוכה', 'Jaffa Gate: A Kaiser, a General and a Hanukkah Miracle', 'Яффские ворота: кайзер, генерал и ханукальное чудо'),
  place: L('שער יפו', 'Jaffa Gate', 'Яффские ворота'),
  img: ['jaffa', 'entry1917'],
  story: L([
    'שער יפו נבנה בידי סולימאן המפואר ב־1538. בעברית ובאנגלית הוא נקרא על שם הדרך לנמל יפו; בערבית – באב אל־ח׳ליל, "שער חברון", כי מכאן יוצאת הדרך לחברון, עירו של אברהם "אל־ח׳ליל" – הידיד של אלוהים. מעל הפתח יש כתובת: "אין אלוהים מלבד אללה, ואברהם הוא ידידו".',
    'עברו דרך השער עצמו: צריך לפנות – פתח בצורת L, שנועד לעכב תוקפים, כי אי אפשר לדהור פנימה בקו ישר. מחר, בשער האריות, נראה שער שהפנייה שלו "יושרה".',
    'הפרצה הרחבה בחומה לצד השער נפתחה ב־1898, כדי שהקיסר הגרמני וילהלם השני ייכנס עם הכרכרה שלו. הוא בא לחנוך את כנסיית הגואל הלותרנית, וקיבל מהסולטן את האדמה בהר ציון שעליה נבנתה כנסיית הדורמיציון – שנגיע אליה מחר.',
    '19 שנה אחר כך, ב־11 בדצמבר 1917, נכנס כאן הגנרל הבריטי אדמונד אלנבי – ברגל, מתוך כבוד לעיר הקודש. ראש הממשלה לויד ג׳ורג׳ ביקש ממנו את ירושלים כ"מתנת חג המולד לעם הבריטי" – וליהודי העיר זה היה חנוכה, ורבים ראו בזה נס חנוכה.'
  ], [
    'Jaffa Gate was built by Suleiman the Magnificent in 1538. In Hebrew and English it’s named for the road to the port of Jaffa; in Arabic it’s Bab al-Khalil, "Hebron Gate", because the road to Hebron starts here — the city of Abraham "al-Khalil", the Friend of God. Above the opening is an inscription: "There is no god but God, and Abraham is His friend."',
    'Walk through the gate itself: you have to turn — an L-shaped entrance designed to slow attackers, since you can’t charge straight in. Tomorrow, at Lions’ Gate, we’ll see a gate whose turn was "straightened".',
    'The wide breach in the wall beside the gate was opened in 1898 so that the German Kaiser Wilhelm II could ride in with his carriage. He came to dedicate the Lutheran Church of the Redeemer, and received from the sultan the land on Mount Zion where the Dormition church was built — we’ll get there tomorrow.',
    '19 years later, on 11 December 1917, the British general Edmund Allenby entered here — on foot, out of respect for the holy city. Prime Minister Lloyd George had asked him for Jerusalem as "a Christmas present for the British people" — and for the city’s Jews it was Hanukkah, and many saw it as a Hanukkah miracle.'
  ], [
    'Яффские ворота построил Сулейман Великолепный в 1538 году. На иврите и по-английски они названы по дороге в порт Яффо; по-арабски — Баб аль-Халиль, «Хевронские ворота», потому что отсюда начинается дорога в Хеврон — город Авраама «аль-Халиля», Друга Божия. Над проёмом надпись: «Нет бога, кроме Бога, и Авраам — друг Его».',
    'Пройдите через сами ворота: придётся повернуть — Г-образный проход, чтобы задержать нападающих: напрямую не ворвёшься. Завтра у Львиных ворот мы увидим ворота, поворот которых «выпрямили».',
    'Широкий пролом в стене рядом с воротами пробили в 1898 году, чтобы германский кайзер Вильгельм II мог въехать в своей карете. Он приехал освящать лютеранскую церковь Искупителя и получил от султана землю на горе Сион, где построили Дормицион, — туда мы придём завтра.',
    'Через 19 лет, 11 декабря 1917 года, здесь вошёл британский генерал Эдмунд Алленби — пешком, из уважения к святому городу. Премьер-министр Ллойд Джордж просил у него Иерусалим как «рождественский подарок британскому народу», — а для евреев города была Ханука, и многие увидели в этом ханукальное чудо.'
  ]),
  look: [
    L('הפנייה בתוך השער – צורת L.', 'The turn inside the gate — an L shape.', 'Поворот внутри ворот — буква Г.'),
    L('הפרצה בחומה מ־1898, לצד השער.', 'The 1898 breach in the wall, beside the gate.', 'Пролом 1898 года в стене рядом с воротами.'),
    L('"קברי האדריכלים" מאחורי גדר, ממש בפנים השער – לפי האגדה סולימאן הוציא אותם להורג כי השאירו את הר ציון מחוץ לחומה. (אגדה!)', 'The "architects’ graves" behind a fence just inside the gate — legend says Suleiman executed them for leaving Mount Zion outside the wall. (A legend!)', '«Могилы архитекторов» за оградой сразу за воротами — по легенде, Сулейман казнил их за то, что гора Сион осталась за стеной. (Легенда!)')
  ],
  quotes: [{
    text: L('עֹמְדוֹת הָיוּ רַגְלֵינוּ בִּשְׁעָרַיִךְ יְרוּשָׁלִָם.', 'Our feet shall stand within thy gates, O Jerusalem.', 'Вот, стоят ноги наши во вратах твоих, Иерусалим!'),
    src: L('תהלים קכב, ב', 'Psalm 122:2 (King James Version)', 'Пс 121:2 (Синодальный перевод)')
  }],
  spark: { t: 'hanukkah', text: L('מתנת חג מולד לבריטים, נס חנוכה ליהודים – באותו שבוע של דצמבר 1917.', 'A Christmas present for the British, a Hanukkah miracle for the Jews — in the same week of December 1917.', 'Рождественский подарок для британцев, ханукальное чудо для евреев — в одну и ту же неделю декабря 1917 года.') }
},
{
  id: 'wallsS', ll: [31.77650, 35.22770], min: 25, kind: 'core', ticket: true,
  title: L('על החומה הדרומית: משער יפו לשער ציון', 'The South Wall: Jaffa Gate to Zion Gate', 'Южная стена: от Яффских до Сионских ворот'),
  place: L('טיילת החומות הדרומית', 'Southern Ramparts Walk', 'Южная прогулка по стенам'),
  img: ['ziongate'],
  story: L([
    'מכנסיית הקבר הולכים לשער יפו ועולים שוב לחומה (אותו כרטיס), דרומה, מעל המצודה שביקרנו בה אתמול.',
    'מה רואים: למטה, בפנים – גני הרובע הארמני, שם השתרע פעם ארמון הורדוס – אולי המקום שבו נשפט ישו. בחוץ, ממערב – גיא בן הינום, העמק שממנו הגיעה המילה "גיהינום" (Gehenna). מעבר לו – טחנת הרוח של מונטיפיורי ומשכנות שאננים, השכונה היהודית הראשונה מחוץ לחומות (1860).',
    'יורדים בשער ציון – וחוזרים אחורה בזמן, לערב שלפני הצליבה: הסעודה האחרונה.'
  ], [
    'From the Holy Sepulchre we walk to Jaffa Gate and climb the wall again (same ticket), heading south, above the citadel we visited yesterday.',
    'What you see: below, inside — the gardens of the Armenian Quarter, where Herod’s palace once stretched — perhaps the place where Jesus was tried. Outside, to the west — the Valley of Hinnom, which gave us the word "Gehenna", hell. Beyond it, the Montefiore windmill and Mishkenot Sha’ananim, the first Jewish neighborhood outside the walls (1860).',
    'We climb down at Zion Gate — and go back in time, to the evening before the crucifixion: the Last Supper.'
  ], [
    'От храма Гроба Господня идём к Яффским воротам и снова поднимаемся на стену (тот же билет) — на юг, над цитаделью, где мы были вчера.',
    'Что видно: внизу, внутри — сады Армянского квартала, где когда-то простирался дворец Ирода, — возможно, место суда над Иисусом. Снаружи, на западе — долина Еннома, от которой произошло слово «геенна». За ней — мельница Монтефиоре и Мишкенот-Шаананим, первый еврейский квартал за стенами (1860).',
    'Спускаемся у Сионских ворот — и возвращаемся назад во времени, в вечер накануне распятия: Тайная вечеря.'
  ]),
  look: [
    L('גני הרובע הארמני – מקום ארמון הורדוס.', 'The Armenian Quarter gardens — where Herod’s palace stood.', 'Сады Армянского квартала — там стоял дворец Ирода.'),
    L('טחנת הרוח של מונטיפיורי, מעבר לעמק.', 'The Montefiore windmill across the valley.', 'Мельница Монтефиоре за долиной.'),
    L('גיא בן הינום – "גיהינום".', 'The Valley of Hinnom — "Gehenna".', 'Долина Еннома — «геенна».')
  ],
  quotes: [{
    text: L('סֹבּוּ צִיּוֹן וְהַקִּיפוּהָ, סִפְרוּ מִגְדָּלֶיהָ.', 'Walk about Zion, and go round about her: tell the towers thereof.', 'Пойдите вокруг Сиона и обойдите его, пересчитайте башни его.'),
    src: L('תהלים מח, יג', 'Psalm 48:12 (King James Version)', 'Пс 47:13 (Синодальный перевод)')
  }]
},
{
  id: 'wallsN', ll: [31.77930, 35.22640], min: 45, kind: 'core', ticket: true,
  title: L('יום 2 · על החומה הצפונית: משער החדש לשער האריות', 'Day 2 · The North Wall: New Gate to Lions’ Gate', 'День 2 · Северная стена: от Новых до Львиных ворот'),
  place: L('טיילת החומות הצפונית', 'Northern Ramparts Walk', 'Северная прогулка по стенам'),
  hours: L('כרטיס אחד לכל היום · כניסה בשערים יפו, ציון, האריות והחדש · זהירות בגשם', 'One ticket for the whole day · entry at Jaffa, Zion, Lions’ and New Gates · careful in rain', 'Один билет на весь день · вход у Яффских, Сионских, Львиных и Новых ворот · осторожно в дождь'),
  img: ['damascus', 'madaba'],
  story: L([
    'היום – היום האחרון בסיפור של ישו. נלך בו בלולאה אחת: קודם החומה, אחר כך ויה דולורוזה – המשפט, הדרך לגולגותא והקבר – ובסוף נחזור אחורה בזמן, לערב שלפני: הסעודה האחרונה בהר ציון. עולים לחומה בשער החדש: ממש מולכם נוטרדאם ופסל מרים והתינוק, ובין 1948 ל־1967 ישבו כאן, על החומה, עמדות הלגיון הירדני.',
    'החומות נבנו בידי הסולטן העות׳מאני סולימאן המפואר בשנים 1537–1541: כ־4 ק״מ של חומה, עם שערים ומגדלים. הן לא נבנו נגד תותחים – הן היו בעיקר הצהרה: ירושלים שייכת לסולטן.',
    'בדרך – שער שכם מלמעלה, השער היפה ביותר של ירושלים. בעברית – שער שכם, באנגלית – שער דמשק, ובערבית – באב אל־עמוד, "שער העמוד". איזה עמוד? כאן עמד השער של איליה קפיטולינה, העיר הרומית שהקיסר אדריאנוס בנה על חורבות ירושלים בסביבות 130 לספירה, ומאחוריו רחבה עם עמוד גבוה. איך אנחנו יודעים? בזכות המפה העתיקה ביותר של ירושלים – רצפת פסיפס מהמאה השישית שהתגלתה ב־1884 בכנסייה במידבא שבירדן. רואים בה את השער, את העמוד ואת הרחוב הראשי עם העמודים – הקרדו (היום שוק ח׳אן א־זית). ובמפה גם בית לחם, עם הכנסייה מעל מערת המולד – חג המולד כבר שם.',
    'ממשיכים מזרחה: שער הורדוס (שער הפרחים) – קרוב לכאן, ב־15 ביולי 1099, פרצו הצלבנים לירושלים, והתחילה הממלכה הצלבנית שבנתה חלק גדול מהכנסיות שנראה היום. בפינה הצפונית־מזרחית – מגדל החסידה. ומשם יורדים, בשער האריות.'
  ], [
    'Today — the last day of Jesus’s story. We’ll walk it as one loop: first the wall, then the Via Dolorosa — the trial, the road to Golgotha and the tomb — and at the end we’ll go back in time to the evening before: the Last Supper on Mount Zion. We climb the wall at the New Gate: right opposite is Notre Dame with the statue of Mary and the Child, and from 1948 to 1967 the Jordanian Legion’s posts stood here, on the wall.',
    'The walls were built by the Ottoman sultan Suleiman the Magnificent in 1537–1541: about 4 km of wall, with gates and towers. They weren’t built against cannons — they were mainly a statement: Jerusalem belongs to the sultan.',
    'On the way — Damascus Gate from above, Jerusalem’s most beautiful gate. In Hebrew it’s Sha’ar Shechem, in English Damascus Gate, and in Arabic Bab al-Amud — "the Gate of the Column". Which column? Here stood the gate of Aelia Capitolina, the Roman city Emperor Hadrian built on the ruins of Jewish Jerusalem around 130 CE, with a plaza and a tall column behind it. How do we know? From the oldest map of Jerusalem — a 6th-century mosaic floor found in 1884 in a church in Madaba, Jordan. It shows the gate, the column and the colonnaded main street — the Cardo (today the Khan ez-Zeit market). And the map also shows Bethlehem, with the church over the cave of the Nativity — Christmas is already there.',
    'On eastward: Herod’s Gate (the Flower Gate) — near here, on 15 July 1099, the Crusaders broke into Jerusalem, beginning the Crusader kingdom that built many of the churches we see today. At the north-east corner — the Stork Tower. And from there we climb down, at Lions’ Gate.'
  ], [
    'Сегодня — последний день истории Иисуса. Пройдём его одной петлёй: сначала стена, потом Виа Долороза — суд, путь на Голгофу и гробница, — а в конце вернёмся назад во времени, в вечер накануне: Тайная вечеря на горе Сион. Поднимаемся на стену у Новых ворот: прямо напротив — Нотр-Дам со статуей Марии с Младенцем, а с 1948 по 1967 год здесь, на стене, стояли посты Иорданского легиона.',
    'Стены построил османский султан Сулейман Великолепный в 1537–1541 годах: около 4 км стен с воротами и башнями. Их строили не против пушек — это было прежде всего заявление: Иерусалим принадлежит султану.',
    'По пути — Дамасские ворота сверху, самые красивые ворота Иерусалима. На иврите — Шаар Шхем, по-английски — Дамасские, по-арабски — Баб аль-Амуд, «ворота колонны». Какой колонны? Здесь стояли ворота Элии Капитолины — римского города, построенного императором Адрианом на руинах еврейского Иерусалима около 130 года, а за ними площадь с высокой колонной. Откуда мы это знаем? Из самой древней карты Иерусалима — мозаичного пола VI века, найденного в 1884 году в церкви в Мадабе (Иордания). На ней видны ворота, колонна и главная улица с колоннадой — Кардо (сегодня рынок Хан эз-Зейт). А ещё на карте — Вифлеем с церковью над пещерой Рождества: Рождество уже здесь.',
    'Дальше на восток: Иродовы (Цветочные) ворота — рядом отсюда 15 июля 1099 года крестоносцы ворвались в Иерусалим, и началось Иерусалимское королевство, построившее многие церкви, которые мы видим сегодня. На северо-восточном углу — Башня аиста. А оттуда спускаемся — у Львиных ворот.'
  ]),
  look: [
    L('נוטרדאם ופסל מרים מהחומה.', 'Notre Dame and the statue of Mary, from the wall.', 'Нотр-Дам и статуя Марии со стены.'),
    L('שער שכם מלמעלה – העיטורים וחרכי הירי.', 'Damascus Gate from above — the decorations and arrow slits.', 'Дамасские ворота сверху — украшения и бойницы.'),
    L('מגדל החסידה בפינה הצפונית־מזרחית.', 'The Stork Tower at the north-east corner.', 'Башня аиста на северо-восточном углу.')
  ],
  quotes: [{
    text: L('עַל חוֹמֹתַיִךְ יְרוּשָׁלִַם הִפְקַדְתִּי שֹׁמְרִים, כָּל הַיּוֹם וְכָל הַלַּיְלָה תָּמִיד לֹא יֶחֱשׁוּ.', 'I have set watchmen upon thy walls, O Jerusalem, which shall never hold their peace day nor night.', 'На стенах твоих, Иерусалим, Я поставил сторожей, которые не будут умолкать ни днем, ни ночью.'),
    src: L('ישעיהו סב, ו', 'Isaiah 62:6 (King James Version)', 'Ис 62:6 (Синодальный перевод)')
  }]
},
{
  id: 'tower', ll: [31.77611, 35.22778], min: 90, kind: 'core', ticket: true,
  title: L('מגדל דוד: מהחשמונאים ועד פילטוס', 'The Tower of David: From the Hasmoneans to Pilate', 'Башня Давида: от Хасмонеев до Пилата'),
  place: L('מגדל דוד – מוזיאון תולדות ירושלים', 'Tower of David — Museum of the History of Jerusalem', 'Башня Давида — Музей истории Иерусалима'),
  hours: L('ב׳, ד׳, ה׳ 9:00–17:00 · ג׳ עד 20:00 · כניסה בתשלום', 'Mon, Wed, Thu 9:00–17:00 · Tue until 20:00 · paid entry', 'пн, ср, чт 9:00–17:00 · вт до 20:00 · вход платный'),
  img: ['jaffa'],
  story: L([
    'המצודה הזו – היום מוזיאון תולדות ירושלים – היא עוגת שכבות של יותר מ־2,000 שנה. בחצר אפשר לראות שרידים של חומה מימי החשמונאים – צאצאי המכבים, גיבורי חנוכה – שביצרו כאן את הפינה הצפונית־מערבית של העיר.',
    'מעליהם בנה הורדוס שלושה מגדלים ענקיים ששמרו על ארמונו: פצאל – על שם אחיו, היפיקוס – על שם חברו, ומרים – על שם אשתו האהובה, שאותה הוציא להורג. כשהרומאים החריבו את ירושלים בשנת 70, טיטוס ציווה להשאיר דווקא את שלושת המגדלים עומדים – כדי שכולם יראו איזו עיר חזקה הרומאים כבשו. הבסיס של המגדל הגדול כאן הוא כנראה פצאל.',
    'ולמה "מגדל דוד"? בתקופה הביזנטית חשבו שזה ארמון דוד המלך, והשם נדבק. במאה ה־19 עבר השם לצריח העות׳מאני היפה – זה שמופיע בכל הגלויות.',
    'ומה הקשר לסיפור של ישו? אחרי הורדוס, הנציבים הרומאים גרו בארמון הזה כשבאו לירושלים – בעיקר בפסח, כשהעיר התמלאה עולי רגל. לפי המסורת ישו נשפט במצודת אנטוניה, ליד הר הבית, ומשם מתחילה ויה דולורוזה. אבל יוסף בן מתתיהו מספר שהנציב פלורוס גר בארמון הורדוס והציב את כס המשפט שלו לפניו, ופילון – בן זמנו של ישו – מספר שפילטוס עצמו תלה מגיני זהב בארמון הורדוס. לכן היסטוריונים רבים חושבים שפילטוס שפט את ישו כאן. אם כך, הדרך האמיתית לגולגותא התחילה כאן – כמה מאות מטרים בלבד מכנסיית הקבר.',
    'ועוד רגע היסטורי: ב־11 בדצמבר 1917, אחרי שנכנס בשער יפו, הוקראה לפני המצודה הכרזת אלנבי לתושבי העיר – בכמה שפות.'
  ], [
    'This citadel — today the Museum of the History of Jerusalem — is a layer cake more than 2,000 years deep. In the courtyard you can see remains of a wall from the time of the Hasmoneans — descendants of the Maccabees, the heroes of Hanukkah — who fortified the city’s north-west corner here.',
    'Above them Herod built three huge towers to guard his palace: Phasael, named for his brother; Hippicus, for his friend; and Mariamne, for his beloved wife — whom he had executed. When the Romans destroyed Jerusalem in 70 CE, Titus ordered precisely these three towers left standing — so everyone would see what a strong city the Romans had conquered. The base of the big tower here is probably Phasael.',
    'Why the "Tower of David"? In the Byzantine period people thought this was King David’s palace, and the name stuck. In the 19th century the name moved to the beautiful Ottoman minaret — the one on every postcard.',
    'And the link to Jesus’s story? After Herod, the Roman governors stayed in this palace when they came to Jerusalem — especially at Passover, when the city filled with pilgrims. Tradition says Jesus was tried at the Antonia fortress by the Temple Mount, where the Via Dolorosa begins. But Josephus tells us the governor Florus stayed in Herod’s palace and set up his judgment seat in front of it, and Philo — a contemporary of Jesus — says Pilate himself hung golden shields in Herod’s palace. So many historians think Pilate tried Jesus here. If so, the real road to Golgotha began here — only a few hundred metres from the Holy Sepulchre.',
    'One more historic moment: on 11 December 1917, after Allenby entered through Jaffa Gate, his proclamation to the city’s inhabitants was read out in front of the citadel — in several languages.'
  ], [
    'Эта цитадель — сегодня Музей истории Иерусалима — слоёный пирог глубиной более 2000 лет. Во дворе видны остатки стены времён Хасмонеев — потомков Маккавеев, героев Хануки, — укреплявших здесь северо-западный угол города.',
    'Над ними Ирод построил три огромные башни для охраны своего дворца: Фасаэль — в честь брата, Гиппик — в честь друга и Мариамну — в честь любимой жены, которую он казнил. Когда римляне разрушили Иерусалим в 70 году, Тит приказал оставить стоять именно эти три башни — чтобы все видели, какой сильный город покорили римляне. Основание большой башни здесь — скорее всего, Фасаэль.',
    'Почему «Башня Давида»? В византийское время считали, что здесь был дворец царя Давида, и название прижилось. В XIX веке оно перешло к красивому османскому минарету — тому, что на всех открытках.',
    'А при чём тут история Иисуса? После Ирода в этом дворце жили римские наместники, приезжая в Иерусалим, — особенно на Пасху, когда город наполнялся паломниками. По преданию, Иисуса судили в крепости Антония у Храмовой горы — оттуда и начинается Виа Долороза. Но Флавий рассказывает, что наместник Флор жил во дворце Ирода и ставил судейское кресло перед ним, а Филон — современник Иисуса — пишет, что сам Пилат повесил золотые щиты во дворце Ирода. Поэтому многие историки думают, что Пилат судил Иисуса здесь. Тогда настоящий путь на Голгофу начинался отсюда — всего в нескольких сотнях метров от храма Гроба Господня.',
    'И ещё один исторический момент: 11 декабря 1917 года, после того как Алленби вошёл через Яффские ворота, перед цитаделью зачитали его прокламацию к жителям города — на нескольких языках.'
  ]),
  look: [
    L('שרידי החומה החשמונאית בחצר המצודה.', 'The Hasmonean wall remains in the citadel courtyard.', 'Остатки хасмонейской стены во дворе цитадели.'),
    L('המגדל הגדול (פצאל) – עולים לתצפית מעל כל העיר.', 'The big tower (Phasael) — climb up for a view over the whole city.', 'Большая башня (Фасаэль) — поднимитесь, чтобы увидеть весь город.'),
    L('הצריח העות׳מאני – ה"מגדל דוד" של הגלויות.', 'The Ottoman minaret — the postcard "Tower of David".', 'Османский минарет — «Башня Давида» с открыток.')
  ],
  quotes: [{
    text: L('ציווה הקיסר להרוס את כל העיר ואת המקדש, אך להשאיר עומדים את המגדלים הנישאים ביותר – פצאל, היפיקוס ומרים – ואת קטע החומה שהקיף את העיר ממערב.',
      'Caesar gave orders that they should now demolish the entire city and temple, but should leave as many of the towers standing as were of the greatest eminence; that is, Phasaelus, and Hippicus, and Mariamne; and so much of the wall as enclosed the city on the west side.',
      'Цезарь приказал срыть весь город и храм, оставив лишь самые высокие башни — Фасаил, Гиппик и Мариамну — и ту часть стены, что окружала город с запада.'),
    src: L('יוסף בן מתתיהו, מלחמת היהודים ז, א, א (תרגום חופשי)', 'Josephus, The Jewish War 7.1.1 (Whiston tr.)', 'Иосиф Флавий, Иудейская война 7.1.1 (перевод)')
  }, {
    text: L('בעת ההיא התאכסן פלורוס בארמון, ולמחרת הוצב כס המשפט שלו לפני הארמון, והוא ישב עליו...',
      'Now at this time Florus took up his quarters at the palace; and on the next day he had his tribunal set before it, and sat upon it…',
      'В это время Флор остановился во дворце, а на следующий день перед ним поставили его судейское кресло, и он воссел на нём…'),
    src: L('יוסף בן מתתיהו, מלחמת היהודים ב, יד, ח (תרגום חופשי) – על הנציב פלורוס, 66 לספירה', 'Josephus, The Jewish War 2.14.8 (Whiston tr.) — the governor Florus, 66 CE', 'Иосиф Флавий, Иудейская война 2.14.8 (перевод) — наместник Флор, 66 г.')
  }, {
    text: L('...(פילטוס) הקדיש מגיני זהב בארמון הורדוס, בעיר הקודש.', '…(Pilate) dedicated some gilt shields in the palace of Herod, in the holy city.', '…(Пилат) посвятил позолоченные щиты во дворце Ирода, в святом городе.'),
    src: L('פילון האלכסנדרוני, המשלחת אל גאיוס 299 (תרגום חופשי)', 'Philo of Alexandria, On the Embassy to Gaius 299 (Yonge tr.)', 'Филон Александрийский, О посольстве к Гаю 299 (перевод)')
  }],
  spark: { t: 'hanukkah', text: L('החומה החשמונאית בחצר נבנתה בידי צאצאי המכבים – אותה משפחה שחנכה מחדש את המקדש בחנוכה.', 'The Hasmonean wall in the courtyard was built by the Maccabees’ descendants — the same family that rededicated the Temple at Hanukkah.', 'Хасмонейскую стену во дворе построили потомки Маккавеев — та самая семья, что вновь освятила Храм на Хануку.') }
},
{
  id: 'cafe', ll: [31.780323, 35.232135], min: 40, kind: 'food',
  title: L('קפה וינאי – וזר האדוונט', 'A Viennese Café — and the Advent Wreath', 'Венское кафе — и рождественский венок'),
  place: L('ההוספיס האוסטרי – בית הקפה (הגג מחר)', 'Austrian Hospice — the café (the roof is tomorrow)', 'Австрийский хоспис — кафе (крыша — завтра)'),
  hours: L('10:00–22:00 · מצלצלים בפעמון · או כנאפה – אחד מהשניים', '10:00–22:00 · ring the bell · or kanafeh — one of the two', '10:00–22:00 · позвоните в звонок · или кнафе — одно из двух'),
  img: ['roof'],
  story: L([
    'מצלצלים בפעמון, עולים כמה מדרגות – ופתאום וינה: שטרודל תפוחים, זאכר־טורטה וקפה מלאנז׳. ההוספיס האוסטרי הוא אכסניית עולי הרגל של אוסטריה מאז שנות ה־60 של המאה ה־19. את הגג נשמור למחר.',
    'בזמן שאוכלים: גם לנוצרים יש עכשיו "חנוכייה" משלהם. ארבעת השבועות שלפני חג המולד נקראים "אדוונט" (בלטינית "בואו"), ובבתים ובכנסיות מניחים זר עם ארבעה נרות – ומדליקים נר נוסף בכל יום ראשון, עד חג המולד. השנה האדוונט התחיל ב־29 בנובמבר, אז ביום ראשון האחרון הודלק הנר השני – בדיוק בשבוע של חנוכה.',
    'את הזר המציא ב־1839 יוהאן הינריך ויכרן, שניהל בית לילדים עניים בהמבורג. הילדים לא הפסיקו לשאול "מתי כבר חג המולד?", אז הוא שם על גלגל עגלה נר קטן לכל יום ונר גדול לכל יום ראשון – והם ספרו את הימים עם האור. נשמע מוכר?'
  ], [
    'Ring the bell, climb a few steps — and suddenly you’re in Vienna: apple strudel, Sachertorte and a Melange coffee. The Austrian Hospice has been Austria’s pilgrim guesthouse since the 1860s. We’ll save the roof for tomorrow.',
    'While we eat: Christians have their own "hanukkiah" right now too. The four weeks before Christmas are called "Advent" (Latin for "coming"), and homes and churches set out a wreath with four candles — lighting one more every Sunday until Christmas. This year Advent began on 29 November, so last Sunday the second candle was lit — right in the week of Hanukkah.',
    'The wreath was invented in 1839 by Johann Hinrich Wichern, who ran a home for poor children in Hamburg. The children kept asking "When is it Christmas already?", so he put a small candle for each day and a big candle for each Sunday on a cartwheel — and they counted the days with light. Sound familiar?'
  ], [
    'Звоните в звонок, поднимаетесь на несколько ступенек — и вдруг Вена: яблочный штрудель, торт «Захер» и кофе меланж. Австрийский хоспис — паломническая гостиница Австрии с 1860-х годов. Крышу оставим на завтра.',
    'Пока едим: у христиан сейчас тоже есть своя «ханукия». Четыре недели перед Рождеством называются «Адвент» (по-латыни «пришествие»), и в домах и церквях ставят венок с четырьмя свечами — и каждое воскресенье зажигают ещё одну, до самого Рождества. В этом году Адвент начался 29 ноября, так что в прошлое воскресенье зажгли вторую свечу — как раз в неделю Хануки.',
    'Венок придумал в 1839 году Иоганн Хинрих Вихерн, руководивший домом для бедных детей в Гамбурге. Дети всё спрашивали: «Ну когда же Рождество?» — и он поставил на тележное колесо маленькую свечу на каждый день и большую на каждое воскресенье, и они считали дни светом. Ничего не напоминает?'
  ]),
  look: [
    L('השטרודל, כמובן.', 'The strudel, of course.', 'Штрудель, конечно.'),
    L('זר אדוונט – אולי יש אחד בכניסה או בקפלה.', 'An Advent wreath — there may be one at the entrance or in the chapel.', 'Рождественский венок — может, найдётся у входа или в капелле.')
  ],
  spark: { t: 'hanukkah', text: L('חנוכייה: נר נוסף בכל לילה, שמונה לילות. זר אדוונט: נר נוסף בכל יום ראשון, ארבעה שבועות. שני חגים שסופרים את הזמן באור.', 'Hanukkiah: one more candle each night, eight nights. Advent wreath: one more candle each Sunday, four weeks. Two festivals that count time with light.', 'Ханукия: каждую ночь на одну свечу больше, восемь ночей. Венок Адвента: каждое воскресенье на одну свечу больше, четыре недели. Два праздника, отсчитывающих время светом.') }
},
{
  id: 'lions', ll: [31.78083, 35.23694], min: 15, kind: 'core',
  title: L('שער האריות: שמות, צורה ו־1967', 'Lions’ Gate: Names, Shape and 1967', 'Львиные ворота: имена, форма и 1967 год'),
  place: L('שער האריות', 'Lions’ Gate', 'Львиные ворота'),
  img: [],
  story: L([
    'שער האריות הוא השער היחיד בחומה המזרחית שעדיין פתוח. צאו רגע החוצה דרכו והסתכלו לאחור: על החזית החיצונית, משני צדי הקשת, חצובים שני זוגות של חיות. לשער הרבה שמות: שער האריות; שער סטפנוס, על שם הקדוש הנוצרי הראשון, שלפי המסורת נסקל בסביבה; ובערבית באב אל־אסבאט, "שער השבטים", וגם באב סיתי מרים – "שער גבירתנו מרים", כי הוא מוביל לקבר מרים בעמק קדרון ולכנסיית סנטה אנה.',
    'האריות: לפי האגדה, סולימאן חלם שאריות יטרפו אותו אם לא יבנה חומה לירושלים – ולכן הציב אותם כאן. היסטוריונים חושבים שהאבנים החצובות ישנות יותר, מתקופה ממלוכית, ושהוכנסו לחומה בשימוש חוזר.',
    'הצורה: שערי החומה נבנו עם פנייה חדה – כמו בשער יפו שראינו אתמול – כדי לעכב תוקפים. בשער האריות הפנייה נפרצה בסוף המאה ה־19, כדי שעגלות ומכוניות יוכלו לעבור ישר. בצד הפנימי של השער אפשר עדיין לראות את סימני הפריצה.',
    '1967: ב־7 ביוני, ביום השלישי של מלחמת ששת הימים, פרצו הצנחנים לעיר העתיקה דרך השער הזה, בדרכם להר הבית ולכותל – אחרי 19 שנה שבהן העיר העתיקה הייתה בידי ירדן. מפקד החטיבה, מוטה גור, הודיע בקשר את שלוש המילים שנעשו מפורסמות.'
  ], [
    'Lions’ Gate is the only gate in the eastern wall that is still open. Step outside through it for a moment and look back: on the outer face, on both sides of the arch, two pairs of animals are carved. The gate has many names: Lions’ Gate; St. Stephen’s Gate, after the first Christian martyr, who by tradition was stoned nearby; and in Arabic Bab al-Asbat, "Gate of the Tribes", and also Bab Sitti Maryam — "Gate of Our Lady Mary", because it leads to Mary’s tomb in the Kidron Valley and to the church of St. Anne.',
    'The lions: legend says Suleiman dreamed that lions would devour him unless he built a wall for Jerusalem — so he set them here. Historians think the carved stones are older, from the Mamluk period, and were reused in the wall.',
    'The shape: the wall’s gates were built with a sharp turn — like Jaffa Gate, which we saw yesterday — to slow attackers. At Lions’ Gate the turn was broken through at the end of the 19th century so that carts and cars could drive straight in. On the inner side of the gate you can still see the marks of the breach.',
    '1967: on 7 June, the third day of the Six-Day War, paratroopers broke into the Old City through this gate on their way to the Temple Mount and the Western Wall — after 19 years in which the Old City had been held by Jordan. The brigade commander, Motta Gur, radioed the three words that became famous.'
  ], [
    'Львиные ворота — единственные открытые ворота в восточной стене. Выйдите на минуту наружу и оглянитесь: на внешнем фасаде, по обе стороны арки, высечены две пары зверей. У ворот много имён: Львиные; ворота Святого Стефана — в честь первого христианского мученика, которого, по преданию, побили камнями неподалёку; по-арабски Баб аль-Асбат, «ворота колен (Израилевых)», а также Баб Ситти Марьям — «ворота Госпожи нашей Марии», потому что они ведут к гробнице Марии в Кедронской долине и к церкви Святой Анны.',
    'Львы: по легенде, Сулейману приснилось, что львы растерзают его, если он не построит стену вокруг Иерусалима, — поэтому он поставил их здесь. Историки считают, что резные камни старше, мамлюкского времени, и были вставлены в стену повторно.',
    'Форма: ворота в стене строили с крутым поворотом — как Яффские, которые мы видели вчера, — чтобы задержать нападающих. В Львиных воротах поворот пробили в конце XIX века, чтобы повозки и машины могли проезжать прямо. С внутренней стороны ворот до сих пор видны следы пролома.',
    '1967: 7 июня, на третий день Шестидневной войны, через эти ворота в Старый город ворвались десантники — по дороге к Храмовой горе и Стене Плача, после 19 лет, когда Старый город был у Иордании. Командир бригады Мота Гур передал по рации три слова, ставшие знаменитыми.'
  ]),
  look: [
    L('שני זוגות החיות החצובות בחזית החיצונית.', 'The two pairs of carved animals on the outer face.', 'Две пары резных зверей на внешнем фасаде.'),
    L('סימני הפריצה בצד הפנימי – איפה שהייתה הפנייה.', 'The breach marks on the inner side — where the turn used to be.', 'Следы пролома с внутренней стороны — там, где был поворот.'),
    L('המבט מזרחה, אל הר הזיתים.', 'The view east to the Mount of Olives.', 'Вид на восток, на Масличную гору.')
  ],
  quotes: [{
    text: L('הַר הַבַּיִת בְּיָדֵינוּ.', 'The Temple Mount is in our hands.', 'Храмовая гора в наших руках.'),
    src: L('מוטה גור, בקשר, 7 ביוני 1967', 'Motta Gur, over the radio, 7 June 1967 (translated)', 'Мота Гур, по рации, 7 июня 1967 (перевод)')
  }]
},
{
  id: 'stanne', ll: [31.78125, 35.23570], min: 25, kind: 'core', bonusIn: { day2: true }, ticket: true,
  title: L('סנטה אנה: איפה שנולדה מרים', 'St. Anne: Where Mary Was Born', 'Святая Анна: где родилась Мария'),
  place: L('כנסיית סנטה אנה ובריכות בית חסדא', 'Church of St. Anne & the Pools of Bethesda', 'Церковь Святой Анны и купальня Вифезда'),
  hours: L('8:00–12:00, 14:00–17:00 · ב־8 בדצמבר (חג) סגור בבוקר', '8:00–12:00, 14:00–17:00 · closed the morning of 8 December (feast day)', '8:00–12:00, 14:00–17:00 · 8 декабря (праздник) утром закрыто'),
  img: [],
  story: L([
    'ממש בפנים שער האריות: כנסייה צלבנית פשוטה ויפה, שהושלמה ב־1138. לפי המסורת היא עומדת במקום ביתם של יהויקים וחנה – הוריה של מרים. כלומר: כאן, לפי המסורת, נולדה מרים, אמו של ישו – הדמות שפתחנו איתה את חג המולד על גג נוטרדאם.',
    'אבל בבשורות לא מוזכרים בכלל ההורים של מרים! השמות יהויקים וחנה מגיעים מספר מהמאה השנייה, "הבשורה של יעקב", שלא נכנס לברית החדשה. עוד סיבוב של "בבשורות או אגדה?".',
    'וב־8 בדצמבר חל בכנסייה הקתולית חג "ההתעברות ללא חטא" – היום שבו, לפי האמונה, חנה הרתה את מרים, תשעה חודשים בדיוק לפני 8 בספטמבר, יום הולדתה של מרים. זה החג של הכנסייה הזאת – ולכן ביום הזה היא סגורה בבוקר.',
    'אחרי שכבש את העיר ב־1187, הפך צלאח א־דין את הכנסייה לבית ספר דתי מוסלמי – הכתובת בערבית מעל הפתח עדיין שם. ב־1856, אחרי מלחמת קרים, נתן הסולטן העות׳מאני את המקום לצרפת, ועד היום מנהלים אותו "האבות הלבנים".',
    'האקוסטיקה כאן מפורסמת, וקבוצות נוהגות לשיר בפנים – זה המקום לשיר "ליל שקט" או "מעוז צור". ובחצר: בריכות בית חסדא, שם לפי הבשורה על פי יוחנן ריפא ישו איש משותק. הארכיאולוגים מצאו כאן בריכות גדולות, בדיוק כמו בתיאור.'
  ], [
    'Just inside Lions’ Gate: a simple, beautiful Crusader church, completed in 1138. By tradition it stands on the home of Joachim and Anne — Mary’s parents. So this is where, by tradition, Mary, the mother of Jesus, was born — the figure we opened Christmas with on the roof of Notre Dame.',
    'But the Gospels never mention Mary’s parents at all! The names Joachim and Anne come from a 2nd-century book, the "Gospel of James", which did not make it into the New Testament. Another round of "Gospel or legend?".',
    'And on 8 December the Catholic Church celebrates the feast of the "Immaculate Conception" — the day when, by belief, Anne conceived Mary, exactly nine months before 8 September, Mary’s birthday. It’s this church’s own feast — which is why on that day it is closed in the morning.',
    'After he took the city in 1187, Saladin turned the church into a Muslim religious school — the Arabic inscription above the door is still there. In 1856, after the Crimean War, the Ottoman sultan gave the site to France, and to this day it is run by the "White Fathers".',
    'The acoustics here are famous, and groups like to sing inside — this is the place to sing "Silent Night" or "Maoz Tzur". And in the courtyard: the Pools of Bethesda, where, according to the Gospel of John, Jesus healed a paralysed man. Archaeologists found large pools here, just as described.'
  ], [
    'Сразу за Львиными воротами — простая и красивая церковь крестоносцев, достроенная в 1138 году. По преданию, она стоит на месте дома Иоакима и Анны — родителей Марии. То есть здесь, по преданию, родилась Мария, мать Иисуса, — та, с которой мы начали Рождество на крыше Нотр-Дама.',
    'Но в Евангелиях родители Марии вообще не упоминаются! Имена Иоаким и Анна взяты из книги II века — «Протоевангелия Иакова», не вошедшей в Новый Завет. Ещё один раунд «Евангелие или легенда?».',
    'А 8 декабря Католическая церковь празднует «Непорочное зачатие» — день, когда, по вере, Анна зачала Марию, ровно за девять месяцев до 8 сентября, дня рождения Марии. Это собственный праздник этой церкви — поэтому в этот день утром она закрыта.',
    'Взяв город в 1187 году, Саладин превратил церковь в мусульманскую школу — арабская надпись над дверью сохранилась. В 1856 году, после Крымской войны, османский султан передал это место Франции, и до сих пор им управляют «Белые отцы».',
    'Акустика здесь знаменита, и группы любят петь внутри — самое место спеть «Тихую ночь» или «Маоз Цур». А во дворе — купальня Вифезда, где, по Евангелию от Иоанна, Иисус исцелил расслабленного. Археологи нашли здесь большие бассейны — точно как в описании.'
  ]),
  look: [
    L('הכתובת בערבית מעל הפתח, מימי צלאח א־דין.', 'The Arabic inscription above the door, from Saladin’s time.', 'Арабская надпись над дверью, времён Саладина.'),
    L('ההד בפנים – שירו שורה אחת ותקשיבו.', 'The echo inside — sing one line and listen.', 'Эхо внутри — спойте одну строчку и прислушайтесь.'),
    L('הבריכות העמוקות בחצר.', 'The deep pools in the courtyard.', 'Глубокие бассейны во дворе.')
  ],
  quotes: [{
    text: L('וּבִירוּשָׁלַיִם, אֵצֶל שַׁעַר הַצֹּאן, יֵשׁ בְּרֵכָה הַנִּקְרֵאת בְּעִבְרִית בֵּית חֶסְדָּא, וְלָהּ חֲמִשָּׁה אוּלַמִּים.',
      'Now there is at Jerusalem by the sheep market a pool, which is called in the Hebrew tongue Bethesda, having five porches.',
      'Есть же в Иерусалиме у Овечьих ворот купальня, называемая по-еврейски Вифезда, при которой было пять крытых ходов.'),
    src: L('יוחנן ה, 2 (תרגום חופשי)', 'John 5:2 (King James Version)', 'Ин 5:2 (Синодальный перевод)')
  }],
  spark: { t: 'xmas', text: L('מסלול החיים של מרים בשני הימים: נולדה כאן (סנטה אנה), ילדה בבית לחם (חג המולד), ו"נרדמה" בהר ציון (הדורמיציון).', 'Mary’s life over our two days: born here (St. Anne), gave birth in Bethlehem (Christmas), and "fell asleep" on Mount Zion (the Dormition).', 'Жизнь Марии за наши два дня: родилась здесь (Святая Анна), родила в Вифлееме (Рождество) и «уснула» на горе Сион (Дормицион).') }
}
];

// ---------- ROUTES ----------
const routes = {
  day1: ['start', 'jaffa', 'tower', 'armenian', 'cafe', 'kanafeh'],
  day2: ['wallsN', 'lions', 'stanne', 'antonia', 'ecce', 'hospice', 'stations456', 'lina', 'ethiopian', 'sepulchre', 'wallsS', 'zion', 'gallicantu', 'dormition'],
  eve: ['eveDoors', 'eveHurva', 'eveMenorah', 'eveKotel']
};

// ---------- DETECTIVE CASE ----------
const kase = {
  title: L('תיק חקירה: איפה נשפט ישו?', 'Case File: Where Was Jesus Sentenced?', 'Дело: где судили Иисуса?'),
  intro: L(
    'הבשורות אומרות שפילטוס שפט את ישו ב"פרטוריון" – מקום מושבו של הנציב – על "רצפת האבן", "גבתא". אבל איפה זה היה? אספו את הרמזים לאורך המסלול (כל רמז נפתח כשמגיעים לתחנה שלו), ובסוף – הצביעו.',
    'The Gospels say Pilate judged Jesus at the "Praetorium" — the governor’s residence — on "the Pavement", "Gabbatha". But where was that? Collect the clues along the route (each clue opens when you reach its stop), then vote.',
    'Евангелия говорят, что Пилат судил Иисуса в «претории» — резиденции наместника — на «Лифостротоне», «Гаввафе». Но где это было? Собирайте улики по маршруту (каждая открывается на своей остановке), а в конце — голосуйте.'),
  clues: [
    { id: 'c1', stop: 'antonia', text: L('מסורת: ישו נשפט במצודת אנטוניה. כך קבעה המסורת הנוצרית מימי הביניים, ולפיה נקבע מסלול הוויה דולורוזה.', 'Tradition: Jesus was judged at the Antonia fortress. This has been the Christian tradition since the Middle Ages, and the Via Dolorosa route follows it.', 'Предание: Иисуса судили в крепости Антония. Так считает христианская традиция со Средних веков — и по ней проложена Виа Долороза.') },
    { id: 'c2', stop: 'ecce', text: L('הקשת והריצוף של "אקה הומו" נבנו בסביבות 135 לספירה – מאה שנה מאוחר מדי. הם לא מוכיחים שהמשפט היה כאן.', 'The Ecce Homo arch and pavement date to about 135 CE — a century too late. They don’t prove the trial was here.', 'Арка и мостовая Ecce Homo — около 135 года н. э., на сто лет позже. Они не доказывают, что суд был здесь.') },
    { id: 'c5', stop: 'lina', text: L('גם המסלול עצמו זז: במאה ה־8 עולי רגל הלכו בדרך אחרת, דרך הגבעה המערבית (הר ציון). המסלול של היום התגבש בהדרכת הפרנציסקנים מהמאה ה־14 ואילך.', 'The route itself moved: in the 8th century pilgrims walked a different way, via the western hill (Mount Zion). Today’s route took shape under the Franciscans from the 14th century on.', 'Сам маршрут тоже «переезжал»: в VIII веке паломники шли другим путём, через западный холм (гору Сион). Нынешний маршрут сложился при францисканцах начиная с XIV века.') },
    { id: 'c3', stop: 'jaffa', text: L('יוסף בן מתתיהו: כשהנציב הרומי פלורוס הגיע לירושלים (66 לספירה), הוא גר בארמון הורדוס – והציב את כס המשפט שלו לפני הארמון.', 'Josephus: when the Roman governor Florus came to Jerusalem (66 CE), he stayed in Herod’s palace — and set up his judgment seat in front of it.', 'Флавий: когда римский наместник Флор приехал в Иерусалим (66 г.), он жил во дворце Ирода — и поставил своё судейское кресло перед дворцом.') },
    { id: 'c4', stop: 'jaffa', text: L('פילון האלכסנדרוני, בן זמנו של ישו: פילטוס עצמו תלה מגיני זהב בארמון הורדוס בירושלים.', 'Philo of Alexandria, a contemporary of Jesus: Pilate himself hung golden shields in Herod’s palace in Jerusalem.', 'Филон Александрийский, современник Иисуса: сам Пилат повесил золотые щиты во дворце Ирода в Иерусалиме.') }
  ],
  optA: L('מצודת אנטוניה (המסורת)', 'The Antonia fortress (the tradition)', 'Крепость Антония (предание)'),
  optB: L('ארמון הורדוס, ליד שער יפו', 'Herod’s palace, by Jaffa Gate', 'Дворец Ирода у Яффских ворот'),
  verdict: L(
    'מה אומרים ההיסטוריונים? רוב החוקרים היום נוטים לארמון הורדוס, ליד שער יפו: שם גרו הנציבים כשבאו לירושלים, ושם – כמו שמראה יוסף בן מתתיהו – הם הציבו את כס המשפט. אם זה נכון, "דרך הייסורים" האמיתית עברה בכלל מאזור שער יפו מזרחה וצפונה אל גולגותא – מסלול שונה לגמרי! אבל אף אחד לא יכול להוכיח זאת בוודאות. הוויה דולורוזה שהלכנו בה היא דרך של זיכרון ותפילה שעוצבה במשך מאות שנים – וגם היא חלק מההיסטוריה.',
    'What do historians say? Most scholars today lean toward Herod’s palace by Jaffa Gate: that’s where the governors stayed when they came to Jerusalem, and — as Josephus shows — where they set up their judgment seat. If so, the "real" way of sorrow ran from the Jaffa Gate area east and north to Golgotha — a completely different route! But no one can prove it for certain. The Via Dolorosa we walked is a path of memory and prayer, shaped over centuries — and that is a piece of history too.',
    'Что говорят историки? Большинство исследователей сегодня склоняются к дворцу Ирода у Яффских ворот: там жили наместники, приезжая в Иерусалим, и там — как показывает Флавий — ставили судейское кресло. Если так, «настоящий» скорбный путь шёл от района Яффских ворот на восток и север к Голгофе — совсем другим маршрутом! Но доказать это наверняка никто не может. Виа Долороза, по которой мы прошли, — путь памяти и молитвы, сложившийся за века, — и это тоже часть истории.')
};

// ---------- ROOFTOP PANORAMA ----------
const panorama = [
  L('כיפת הסלע – כיפת הזהב, מזרחה', 'Dome of the Rock — the golden dome, to the east', 'Купол Скалы — золотой купол, на востоке'),
  L('מסגד אל־אקצא – כיפה אפורה, בקצה הדרומי של הר הבית', 'Al-Aqsa Mosque — gray dome, at the south end of the Temple Mount', 'Мечеть аль-Акса — серый купол, в южном конце Храмовой горы'),
  L('הר הזיתים – עם המגדל הרוסי הגבוה', 'Mount of Olives — with the tall Russian bell tower', 'Масличная гора — с высокой русской колокольней'),
  L('הר הצופים – מגדל האוניברסיטה העברית', 'Mount Scopus — the Hebrew University tower', 'Гора Скопус — башня Еврейского университета'),
  L('כיפות כנסיית הקבר – מערבה', 'The domes of the Holy Sepulchre — to the west', 'Купола храма Гроба Господня — на западе'),
  L('מגדל הפעמונים הלבן של כנסיית הגואל הלותרנית', 'The white bell tower of the Lutheran Church of the Redeemer', 'Белая колокольня лютеранской церкви Искупителя'),
  L('הכיפה הלבנה של בית הכנסת החורבה', 'The white dome of the Hurva Synagogue', 'Белый купол синагоги Хурва'),
  L('נוטרדאם – נקודת ההתחלה שלנו, צפון־מערב', 'Notre Dame — where we started, to the north-west', 'Нотр-Дам — откуда мы начали, на северо-западе'),
  L('מגדל ימק״א – רחוק במערב', 'The YMCA tower — far to the west', 'Башня YMCA — далеко на западе')
];

// ---------- QUIZ ----------
const Q = (q, opts, a, ex) => ({ q, opts, a, ex });
const quiz = [
  Q(L('מה פירוש המילה "כריסטוס" (Christ)?', 'What does "Christ" mean?', 'Что значит слово «Христос»?'),
    [L('שם המשפחה של ישו', 'Jesus’s last name', 'Фамилия Иисуса'), L('משיח – מי שנמשח בשמן', 'Messiah — the one anointed with oil', 'Мессия — помазанный маслом'), L('בן האלוהים', 'Son of God', 'Сын Божий'), L('מלך בית לחם', 'King of Bethlehem', 'Царь Вифлеема')], 1,
    L('כריסטוס ביוונית = "משוח", בדיוק כמו "משיח" בעברית.', 'Christos is Greek for "anointed" — exactly like Hebrew "Mashiach".', 'Христос по-гречески — «помазанник», как Машиах на иврите.')),
  Q(L('מי בנה את קשת אקה הומו?', 'Who built the Ecce Homo arch?', 'Кто построил арку Ecce Homo?'),
    [L('הורדוס', 'Herod', 'Ирод'), L('הקיסר אדריאנוס', 'Emperor Hadrian', 'Император Адриан'), L('פונטיוס פילטוס', 'Pontius Pilate', 'Понтий Пилат'), L('סולימאן המפואר', 'Suleiman the Magnificent', 'Сулейман Великолепный')], 1,
    L('בסביבות 135 לספירה – כמאה שנה אחרי ישו.', 'Around 135 CE — about a century after Jesus.', 'Около 135 года н. э. — примерно через сто лет после Иисуса.')),
  Q(L('מה יהודית לא לקחה איתה, לפי המקור היווני?', 'According to the original Greek, what did Judith NOT take with her?', 'Чего Юдифь НЕ взяла с собой по греческому оригиналу?'),
    [L('יין', 'Wine', 'Вина'), L('שמן', 'Oil', 'Масла'), L('גבינה', 'Cheese', 'Сыра'), L('דבלים', 'Fig cakes', 'Смокв')], 2,
    L('הגבינה מופיעה רק בגרסאות העבריות מימי הביניים.', 'The cheese only appears in medieval Hebrew retellings.', 'Сыр появляется только в средневековых еврейских пересказах.')),
  Q(L('באיזו בשורה ישו נמצא במקדש בחנוכה?', 'In which Gospel is Jesus in the Temple at Hanukkah?', 'В каком Евангелии Иисус в Храме на Хануку?'),
    [L('מתי', 'Matthew', 'От Матфея'), L('מרקוס', 'Mark', 'От Марка'), L('לוקס', 'Luke', 'От Луки'), L('יוחנן', 'John', 'От Иоанна')], 3,
    L('יוחנן י, 22: "ויהי חג החנוכה בירושלים, והעת עת חורף".', 'John 10:22: "it was at Jerusalem the feast of the dedication, and it was winter."', 'Ин 10:22: «Настал же тогда в Иерусалиме праздник обновления, и была зима».')),
  Q(L('מי הראשון שקרא לחנוכה "אורות" בכתב?', 'Who was the first to call Hanukkah "Lights" in writing?', 'Кто первым письменно назвал Хануку «Огнями»?'),
    [L('הרמב״ם', 'Maimonides', 'Маймонид'), L('יוסף בן מתתיהו', 'Josephus', 'Иосиф Флавий'), L('רבי עקיבא', 'Rabbi Akiva', 'Рабби Акива'), L('פילון', 'Philo', 'Филон')], 1,
    L('בקדמוניות היהודים, במאה הראשונה לספירה.', 'In his Antiquities of the Jews, 1st century CE.', 'В «Иудейских древностях», I век н. э.')),
  Q(L('על שם מי נקראה מצודת אנטוניה?', 'Who was the Antonia fortress named after?', 'В честь кого названа крепость Антония?'),
    [L('אנטיוכוס', 'Antiochus', 'Антиоха'), L('מרקוס אנטוניוס', 'Mark Antony', 'Марка Антония'), L('אנטוניוס הקדוש', 'Saint Anthony', 'Святого Антония'), L('אנטונינוס פיוס', 'Antoninus Pius', 'Антонина Пия')], 1,
    L('הורדוס קרא לה על שם חברו מרקוס אנטוניוס – זה של קליאופטרה.', 'Herod named it after his friend Mark Antony — Cleopatra’s Antony.', 'Ирод назвал её в честь друга, Марка Антония — того, что с Клеопатрой.')),
  Q(L('לפי היסטוריונים רבים, איפה שפט פילטוס את ישו?', 'According to many historians, where did Pilate try Jesus?', 'Где, по мнению многих историков, Пилат судил Иисуса?'),
    [L('במצודת אנטוניה', 'At the Antonia fortress', 'В крепости Антония'), L('בארמון הורדוס, ליד שער יפו', 'In Herod’s palace, by Jaffa Gate', 'Во дворце Ирода, у Яффских ворот'), L('על קשת אקה הומו', 'On the Ecce Homo arch', 'На арке Ecce Homo'), L('בבית קיפא', 'In Caiaphas’s house', 'В доме Каиафы')], 1,
    L('שם גרו הנציבים כשבאו לירושלים – כך מספרים יוסף בן מתתיהו ופילון. המסורת של ויה דולורוזה מעדיפה את אנטוניה.', 'That’s where the governors stayed in Jerusalem — so Josephus and Philo tell us. The Via Dolorosa tradition prefers the Antonia.', 'Там жили наместники в Иерусалиме — так пишут Флавий и Филон. Предание Виа Долорозы предпочитает Антонию.')),
  Q(L('למה לשערי החומה יש פנייה חדה בפנים?', 'Why do the city gates have a sharp turn inside?', 'Зачем в городских воротах крутой поворот?'),
    [L('כדי לעכב תוקפים', 'To slow down attackers', 'Чтобы задержать нападающих'), L('כדי שיהיה צל', 'For shade', 'Для тени'), L('בשביל הגמלים', 'For the camels', 'Для верблюдов'), L('כדי שיהיה מקום לחנויות', 'To make room for shops', 'Чтобы было место для лавок')], 0,
    L('אי אפשר לדהור פנימה בקו ישר. בשער האריות הפנייה נפרצה בסוף המאה ה־19 בשביל עגלות ומכוניות.', 'You can’t charge straight in. At Lions’ Gate the turn was broken through at the end of the 19th century for carts and cars.', 'Напрямую не ворвёшься. В Львиных воротах поворот пробили в конце XIX века для повозок и машин.')),
  Q(L('לפי בית שמאי, כמה נרות מדליקים בלילה הראשון של חנוכה?', 'According to Beit Shammai, how many candles do you light on the first night of Hanukkah?', 'Сколько свечей, по школе Шаммая, зажигают в первую ночь Хануки?'),
    [L('שמונה', 'Eight', 'Восемь'), L('אחת', 'One', 'Одну'), L('שבע', 'Seven', 'Семь'), L('תשע', 'Nine', 'Девять')], 0,
    L('בית שמאי: מתחילים בשמונה ומורידים נר בכל לילה. בית הלל: מתחילים באחד ומוסיפים – וכך נוהגים (שבת כא ע״ב).', 'Beit Shammai: start with eight and take one away each night. Beit Hillel: start with one and add — and that’s what we do (Shabbat 21b).', 'Шаммай: начинают с восьми и каждую ночь убирают по одной. Гиллель: начинают с одной и добавляют — так и принято (Шаббат 21б).')),
  Q(L('למה בית הכנסת "החורבה" נקרא כך?', 'Why is the Hurva Synagogue called "the Ruin"?', 'Почему синагогу Хурва называют «Руиной»?'),
    [L('כי עמד הרוס יותר ממאה שנה', 'It stood in ruins for over a century', 'Больше ста лет она стояла в руинах'), L('כי נבנה על חורבות המקדש', 'It was built on the Temple ruins', 'Её построили на руинах Храма'), L('על שם רב בשם חורבה', 'After a rabbi named Hurva', 'В честь раввина по имени Хурва'), L('כי נבנה בחורף', 'It was built in winter', 'Её построили зимой')], 0,
    L('המלווים הציתו אותו בסביבות 1720, והמקום עמד חרב עד 1864. הוא פוצץ שוב ב־1948 ונבנה מחדש ב־2010.', 'Creditors set it on fire around 1720, and it lay in ruins until 1864. It was blown up again in 1948 and rebuilt in 2010.', 'Кредиторы подожгли её около 1720 года, и до 1864 года она лежала в руинах. В 1948 году её снова взорвали, а в 2010-м отстроили.')),
  Q(L('איפה הושר לראשונה "ליל שקט"?', 'Where was "Silent Night" first sung?', 'Где впервые прозвучала «Тихая ночь»?'),
    [L('בבית לחם', 'Bethlehem', 'В Вифлееме'), L('באוסטריה', 'Austria', 'В Австрии'), L('באנגליה', 'England', 'В Англии'), L('בירושלים', 'Jerusalem', 'В Иерусалиме')], 1,
    L('באוברנדורף ליד זלצבורג, בערב חג המולד 1818.', 'In Oberndorf near Salzburg, on Christmas Eve 1818.', 'В Оберндорфе под Зальцбургом, в сочельник 1818 года.')),
  Q(L('כמה פעמים חוגגים את חג המולד בירושלים?', 'How many times is Christmas celebrated in Jerusalem?', 'Сколько раз в Иерусалиме празднуют Рождество?'),
    [L('פעם אחת', 'Once', 'Один'), L('פעמיים', 'Twice', 'Два'), L('שלוש', 'Three times', 'Три'), L('שמונה', 'Eight', 'Восемь')], 2,
    L('25 בדצמבר, 7 בינואר ו־19 בינואר.', 'December 25, January 7 and January 19.', '25 декабря, 7 января и 19 января.')),
  Q(L('מי בנה – עם אמו – כנסיות גם בבית לחם וגם במקום כנסיית הקבר?', 'Which emperor built — with his mother — churches both in Bethlehem and at the Holy Sepulchre?', 'Какой император вместе с матерью построил церкви и в Вифлееме, и на месте Гроба Господня?'),
    [L('אדריאנוס', 'Hadrian', 'Адриан'), L('קונסטנטינוס', 'Constantine', 'Константин'), L('יוסטיניאנוס', 'Justinian', 'Юстиниан'), L('הורדוס', 'Herod', 'Ирод')], 1,
    L('קונסטנטינוס ואמו הלנה, במאה הרביעית.', 'Constantine and his mother Helena, in the 4th century.', 'Константин и его мать Елена, в IV веке.')),
  Q(L('איך קרא לויד ג׳ורג׳ לכיבוש ירושלים ב־1917?', 'What did Lloyd George call the capture of Jerusalem in 1917?', 'Как Ллойд Джордж назвал взятие Иерусалима в 1917 году?'),
    [L('נס חנוכה', 'A Hanukkah miracle', 'Ханукальное чудо'), L('מתנת חג המולד', 'A Christmas present', 'Рождественский подарок'), L('מסע הצלב האחרון', 'The last crusade', 'Последний крестовый поход'), L('ניצחון האביב', 'The spring victory', 'Весенняя победа')], 1,
    L('"מתנת חג המולד לעם הבריטי" – והיהודים ראו בזה נס חנוכה.', '"A Christmas present for the British people" — and Jews saw it as a Hanukkah miracle.', '«Рождественский подарок британскому народу» — а евреи увидели в этом ханукальное чудо.')),
  Q(L('מי גרים על הגג של כנסיית הקבר?', 'Who lives on the roof of the Holy Sepulchre?', 'Кто живёт на крыше храма Гроба Господня?'),
    [L('נזירים אתיופים', 'Ethiopian monks', 'Эфиопские монахи'), L('פרנציסקנים', 'Franciscans', 'Францисканцы'), L('שומרי המפתח', 'The key-keepers', 'Хранители ключа'), L('אף אחד', 'Nobody', 'Никто')], 0,
    L('במנזר דיר א־סולטאן.', 'In the monastery of Deir es-Sultan.', 'В монастыре Дейр эс-Султан.')),
  Q(L('באיזה מקור יש שמונה ימי חנוכה – אבל אין פך שמן?', 'Which source has eight days of Hanukkah — but no jar of oil?', 'В каком источнике восемь дней Хануки — но нет кувшина масла?'),
    [L('ספר מקבים א', 'The First Book of Maccabees', 'Первая книга Маккавейская'), L('התלמוד הבבלי', 'The Babylonian Talmud', 'Вавилонский Талмуд'), L('ספר יהודית', 'The Book of Judith', 'Книга Юдифи'), L('הבשורה על פי יוחנן', 'The Gospel of John', 'Евангелие от Иоанна')], 0,
    L('נס פך השמן מופיע לראשונה בתלמוד הבבלי.', 'The miracle of the oil first appears in the Babylonian Talmud.', 'Чудо с маслом впервые появляется в Вавилонском Талмуде.'))
];

// ---------- PRACTICAL TIPS ----------
const tips = [
  L('בגשם, אבני העיר העתיקה והחומות חלקלקות מאוד – נעליים עם סוליה טובה, וזהירות במדרגות. מקומות מקורים: מגדל דוד, שוק ח׳אן א־זית, ההוספיס האוסטרי, כנסיית הקבר.', 'In the rain the Old City stones and the walls are very slippery — wear shoes with good soles and take care on steps. Covered places: the Tower of David, Khan ez-Zeit market, the Austrian Hospice, the Holy Sepulchre.', 'В дождь камни Старого города и стены очень скользкие — обувь с хорошей подошвой и осторожно на ступенях. Крытые места: Башня Давида, рынок Хан эз-Зейт, Австрийский хоспис, храм Гроба Господня.'),
  L('טיילת החומות (יום 2): כרטיס אחד לכל היום. סורקים את הברקוד ונכנסים בשער החדש, בשער יפו, בשער ציון או בשער האריות. פתוח א׳–ה׳ ושבת 9:00–17:00, ו׳ 9:00–14:00 – כדאי להגיע לשער יפו בזמן, לפני הסגירה.', 'Ramparts Walk (day 2): one ticket for the whole day. Scan the barcode to enter at the New Gate, Jaffa Gate, Zion Gate or Lions’ Gate. Open Sun–Thu and Sat 9:00–17:00, Fri 9:00–14:00 — reach Jaffa Gate in good time, before closing.', 'Прогулка по стенам (день 2): один билет на весь день. Сканируете штрихкод и входите у Новых, Яффских, Сионских или Львиных ворот. Открыто вс–чт и сб 9:00–17:00, пт 9:00–14:00 — к Яффским воротам приходите заранее, до закрытия.'),
  L('שעות: מגדל דוד ב׳ 9:00–17:00 · ההוספיס האוסטרי מ־10:00 · אקה הומו 8:00–17:00 · סנטה אנה 8:00–12:00 ו־14:00–17:00, אבל ב־8.12 סגורה בבוקר · הדורמיציון 9:00–17:30 · סנט ג׳יימס רק בתפילות.', 'Hours: Tower of David Mon 9:00–17:00 · Austrian Hospice from 10:00 · Ecce Homo 8:00–17:00 · St. Anne 8:00–12:00 and 14:00–17:00, but closed the morning of 8 Dec · Dormition 9:00–17:30 · St. James only during services.', 'Часы: Башня Давида пн 9:00–17:00 · Австрийский хоспис с 10:00 · Ecce Homo 8:00–17:00 · Св. Анна 8:00–12:00 и 14:00–17:00, но 8.12 утром закрыта · Дормицион 9:00–17:30 · Св. Иаков только во время служб.'),
  L('ערב החנוכיות: מדליקים עם השקיעה (בסביבות 16:35) או בצאת הכוכבים. לא נוגעים בחנוכיות של אחרים; לצלם – בשמחה.', 'Hanukkiot evening: candles are lit at sunset (around 16:35) or at nightfall. Don’t touch other people’s hanukkiot; photos are fine.', 'Вечер ханукий: свечи зажигают на закате (около 16:35) или с появлением звёзд. Чужие ханукии не трогаем; фотографировать — пожалуйста.'),
  L('לבוש צנוע בכנסיות ובכותל: כתפיים וברכיים מכוסות.', 'Modest dress in churches and at the Western Wall: shoulders and knees covered.', 'Скромная одежда в церквях и у Стены Плача: плечи и колени закрыты.'),
  L('מזומן קטן: הגג באוסטרי 5 ש״ח, אקה הומו כ־10 ש״ח, כנאפה וחומוס. מגדל דוד וטיילת החומות – בתשלום.', 'Small cash: Austrian Hospice roof 5 NIS, Ecce Homo about 10 NIS, kanafeh and hummus. Tower of David and the Ramparts Walk are paid.', 'Мелкие наличные: крыша хосписа 5 шекелей, Ecce Homo около 10, кнафе и хумус. Башня Давида и прогулка по стенам — платные.')
];

window.TOUR = { IMG, stops, routes, kase, panorama, quiz, tips };
})();
