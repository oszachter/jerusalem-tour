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
  id: 'start', ll: [31.78018, 35.22624], min: 10, kind: 'core',
  title: L('פתיחה: סיפור שמתחיל בבית לחם', 'Prologue: A Story That Begins in Bethlehem', 'Пролог: история, которая начинается в Вифлееме'),
  place: L('נוטרדאם, מול שער החדש', 'Notre Dame, opposite the New Gate', 'Нотр-Дам, напротив Новых ворот'),
  img: ['notre', 'star'],
  story: L([
    'הרימו את העיניים לגג הבניין הענק: פסל של אם שמחזיקה תינוק. אלה מרים והתינוק ישו – שתי הדמויות הראשיות של חג המולד. "נוטרדאם" פירושו בצרפתית "גבירתנו", כלומר מרים. עולי רגל צרפתים בנו כאן אכסניה בין 1884 ל־1904; ב־1948 הבניין עמד על קו החזית ונפגע קשות, והיום הוא שייך לוותיקן.',
    'חג המולד בדקה אחת: לפני כאלפיים שנה, כשיהודה הייתה תחת שלטון רומא, נערה יהודייה מנצרת בשם מרים הייתה מאורסת לנגר בשם יוסף. לפי הבשורות היא ילדה בבית לחם, כ־9 ק״מ דרומית מכאן, והשכיבה את התינוק באבוס – שוקת האוכל של הבהמות – כי לא היה להם מקום באכסניה. רועים ומגושים (חכמים מן המזרח) באו לראות אותו. שמו: ישוע. הנוצרים מאמינים שהוא המשיח – ו"כריסטוס" ביוונית פירושו בדיוק "משיח": מי שנמשח בשמן.',
    'היום נלך בעקבות הסוף של הסיפור שלו – ונגלה שחנוכה מסתתר כמעט בכל תחנה.'
  ], [
    'Look up at the roof of this huge building: a statue of a mother holding a baby. That’s Mary and baby Jesus — the two main characters of Christmas. "Notre Dame" is French for "Our Lady", meaning Mary. French pilgrims built this guesthouse between 1884 and 1904; in 1948 it stood on the front line and was badly damaged. Today it belongs to the Vatican.',
    'Christmas in one minute: about 2,000 years ago, when Judea was ruled by Rome, a young Jewish woman from Nazareth named Mary (Miriam) was engaged to a carpenter named Joseph (Yosef). According to the Gospels she gave birth in Bethlehem, about 9 km south of here, and laid the baby in a manger — the animals’ feeding trough — because there was no room at the inn. Shepherds and wise men from the East came to see him. His name: Yeshua — Jesus. Christians believe he is the Messiah, and "Christ" is simply Greek for Messiah: the one anointed with oil.',
    'Today we follow the END of his story — and discover that Hanukkah is hiding at almost every stop.'
  ], [
    'Поднимите глаза на крышу этого огромного здания: статуя матери с младенцем на руках. Это Мария и младенец Иисус — главные герои Рождества. «Нотр-Дам» по-французски значит «Наша Госпожа», то есть Мария. Французские паломники строили этот гостевой дом с 1884 по 1904 год; в 1948 году он оказался на линии фронта и сильно пострадал. Сегодня он принадлежит Ватикану.',
    'Рождество за одну минуту: около 2000 лет назад, когда Иудеей правил Рим, молодая еврейка из Назарета по имени Мария (Мирьям) была обручена с плотником Иосифом (Йосефом). По Евангелиям, она родила в Вифлееме, примерно в 9 км к югу отсюда, и положила младенца в ясли — кормушку для скота, — потому что им не нашлось места в гостинице. Посмотреть на него пришли пастухи и волхвы с Востока. Его имя — Йешуа, Иисус. Христиане верят, что он Мессия, а «Христос» — это просто греческое слово «Мессия»: помазанный маслом.',
    'Сегодня мы пройдём по следам КОНЦА его истории — и увидим, что Ханука прячется почти на каждой остановке.'
  ]),
  look: [
    L('הפסל על הגג: מרים מחזיקה את ישו התינוק (הוצב ב־1904).', 'The statue on the roof: Mary holding baby Jesus (placed in 1904).', 'Статуя на крыше: Мария с младенцем Иисусом (установлена в 1904 году).'),
    L('שער החדש ממול – נפרץ בחומה בסוף המאה ה־19, כדי שאנשי השכונות החדשות ייכנסו ישר לרובע הנוצרי.', 'The New Gate across the road — cut into the wall at the end of the 19th century, so people from the new neighborhoods could walk straight into the Christian Quarter.', 'Новые ворота напротив — их пробили в стене в конце XIX века, чтобы жители новых кварталов могли сразу попадать в Христианский квартал.')
  ],
  quotes: [{
    text: L('וַתֵּלֶד אֶת בְּנָהּ הַבְּכוֹר, וַתַּחְתְּלֵהוּ וַתַּשְׁכִּבֵהוּ בָּאֵבוּס, כִּי לֹא הָיָה לָהֶם מָקוֹם בַּמָּלוֹן.',
      'And she brought forth her firstborn son, and wrapped him in swaddling clothes, and laid him in a manger; because there was no room for them in the inn.',
      'и родила Сына своего Первенца, и спеленала Его, и положила Его в ясли, потому что не было им места в гостинице.'),
    src: L('הבשורה על פי לוקס ב, 7 (תרגום חופשי)', 'Luke 2:7 (King James Version)', 'Лк 2:7 (Синодальный перевод)')
  }],
  spark: { t: 'xmas', text: L(
    'שלושה חגי מולד: בירושלים חוגגים את חג המולד שלוש פעמים – ב־25 בדצמבר (קתולים ופרוטסטנטים), ב־7 בינואר (יוונים־אורתודוקסים, רוסים, קופטים ואתיופים) וב־19 בינואר (ארמנים). ההבדל נובע משני לוחות שנה, הגרגוריאני והיוליאני. וגם חנוכה וגם חג המולד חלים בימים החשוכים ביותר בשנה – שניהם חגי אור.',
    'Three Christmases: Jerusalem celebrates Christmas three times — Dec 25 (Catholics & Protestants), Jan 7 (Greek Orthodox, Russians, Copts, Ethiopians) and Jan 19 (Armenians). The difference comes from two calendars: Gregorian and Julian. And both Hanukkah and Christmas fall in the darkest days of the year — both are festivals of light.',
    'Три Рождества: в Иерусалиме Рождество празднуют трижды — 25 декабря (католики и протестанты), 7 января (греки-православные, русские, копты, эфиопы) и 19 января (армяне). Разница — из-за двух календарей, григорианского и юлианского. А Ханука и Рождество приходятся на самые тёмные дни года — оба праздника света.') }
},
{
  id: 'damascus', ll: [31.78150, 35.23045], min: 10, kind: 'core',
  title: L('שער שכם: שער העמוד', 'Damascus Gate: The Gate of the Column', 'Дамасские ворота: ворота колонны'),
  place: L('שער שכם', 'Damascus Gate', 'Дамасские ворота'),
  img: ['damascus', 'madaba'],
  story: L([
    'השער היפה ביותר של ירושלים נבנה בשנים 1537–1538 בידי הסולטן העות׳מאני סולימאן המפואר. בעברית – שער שכם (הדרך לשכם מתחילה כאן), באנגלית – שער דמשק, ובערבית – באב אל־עמוד: "שער העמוד".',
    'איזה עמוד? כאן עמד השער של איליה קפיטולינה, העיר הרומית שהקיסר אדריאנוס בנה על חורבות ירושלים היהודית בסביבות 130 לספירה. מאחוריו הייתה רחבה ובמרכזה עמוד גבוה. איך אנחנו יודעים? בזכות המפה העתיקה ביותר של ירושלים: רצפת פסיפס מהמאה השישית שהתגלתה ב־1884 בכנסייה במידבא שבירדן. רואים בה את השער, את העמוד ואת הרחוב הראשי עם העמודים שיוצא דרומה – הקרדו. זה בדיוק הרחוב שנלך בו (שוק ח׳אן א־זית).',
    'ועוד משהו במפה: בית לחם, עם הכנסייה שנבנתה מעל מערת הלידה. חג המולד כבר שם. ושימו לב לשם אדריאנוס – הוא עוד יופיע בתיק החקירה שלנו.'
  ], [
    'Jerusalem’s most beautiful gate was built in 1537–38 by the Ottoman sultan Suleiman the Magnificent. In Hebrew it’s Sha’ar Shechem (the road to Shechem/Nablus starts here), in English the Damascus Gate, and in Arabic Bab al-Amud — "the Gate of the Column".',
    'Which column? Here stood the gate of Aelia Capitolina, the Roman city Emperor Hadrian built on the ruins of Jewish Jerusalem around 130 CE. Behind it was a plaza with a tall column in the middle. How do we know? From the oldest map of Jerusalem: a 6th-century mosaic floor found in 1884 in a church in Madaba, Jordan. It shows the gate, the column and the main colonnaded street running south — the Cardo. That’s exactly the street we’ll walk along (today’s Khan ez-Zeit market).',
    'One more thing on that map: Bethlehem, with the church built over the cave of the Nativity. Christmas is already there. And remember the name Hadrian — he’ll turn up again in our detective case.'
  ], [
    'Самые красивые ворота Иерусалима построил в 1537–1538 годах османский султан Сулейман Великолепный. На иврите они называются Шаар Шхем (отсюда начинается дорога на Шхем/Наблус), по-английски — Дамасские ворота, а по-арабски — Баб аль-Амуд, «ворота колонны».',
    'Какой колонны? Здесь стояли ворота Элии Капитолины — римского города, который император Адриан около 130 года н. э. построил на руинах еврейского Иерусалима. За воротами была площадь с высокой колонной посередине. Откуда мы это знаем? Из самой древней карты Иерусалима — мозаичного пола VI века, найденного в 1884 году в церкви в Мадабе (Иордания). На ней видны ворота, колонна и главная улица с колоннадой, идущая на юг, — Кардо. Именно по этой улице мы и пойдём (сегодня это рынок Хан эз-Зейт).',
    'И ещё одна деталь на карте: Вифлеем с церковью над пещерой Рождества. Рождество уже здесь. И запомните имя Адриан — оно ещё появится в нашем расследовании.'
  ]),
  look: [
    L('משמאל לגשר, מתחת לגובה הרחוב: קשת אבן עתיקה – חלק מהשער הרומי של אדריאנוס.', 'Left of the bridge, below street level: an ancient stone arch — part of Hadrian’s Roman gate.', 'Слева от моста, ниже уровня улицы: древняя каменная арка — часть римских ворот Адриана.'),
    L('בפסיפס מידבא (בתמונה): העמוד ברחבה שמאחורי השער.', 'On the Madaba mosaic (photo): the column in the plaza behind the gate.', 'На мозаике из Мадабы (на фото): колонна на площади за воротами.'),
    L('הכתובת הערבית מעל הפתח, עם שמו של סולימאן.', 'The Arabic inscription above the opening, naming Suleiman.', 'Арабская надпись над проёмом с именем Сулеймана.')
  ],
  quotes: [{
    text: L('עֹמְדוֹת הָיוּ רַגְלֵינוּ בִּשְׁעָרַיִךְ יְרוּשָׁלִָם.', 'Our feet shall stand within thy gates, O Jerusalem.', 'Вот, стоят ноги наши во вратах твоих, Иерусалим!'),
    src: L('תהלים קכב, ב', 'Psalm 122:2 (King James Version)', 'Пс 121:2 (Синодальный перевод)')
  }]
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
    'זו המסורת, שהתקבעה בימי הביניים. אבל יש לה מתחרה רציני: ארמון הורדוס ליד שער יפו, שבו גרו הנציבים כשבאו לירושלים. על כך – בפרק של שער יפו.'
  ], [
    'Here begins the Via Dolorosa — Latin for "the Way of Sorrow". Pilgrims walk it in 14 "stations", from where Jesus was sentenced to his tomb. The stations are marked with round plaques and Roman numerals — try to spot them all!',
    'According to tradition, the trial took place here. On the high rock south of the street (today the al-Omariya school) stood a fortress overlooking the Temple Mount. Who built it? The Hasmoneans — descendants of the Maccabees, the heroes of Hanukkah! They called it the Baris. Herod rebuilt it and named it Antonia, after his friend and patron, the Roman general Mark Antony (yes, Cleopatra’s Antony). In Jesus’s time Roman soldiers watched over the Temple courts from here.',
    'Pontius Pilate was the Roman governor of Judea in 26–36 CE. According to the Gospels he sentenced Jesus to crucifixion — a Roman punishment. Station I is inside the school (usually closed); Station II is in the Franciscan compound across the street, with two chapels: the Flagellation and the Condemnation.',
    'That’s the tradition, fixed in the Middle Ages. But it has a serious rival: Herod’s palace by Jaffa Gate, where the governors stayed when they came to Jerusalem. More on that in the Jaffa Gate chapter.'
  ], [
    'Здесь начинается Виа Долороза — по-латыни «Скорбный путь». Паломники проходят его по 14 «остановкам», от места, где Иисуса осудили, до гробницы. Остановки отмечены круглыми табличками с римскими цифрами — попробуйте найти их все!',
    'По преданию, суд был здесь. На высокой скале к югу от улицы (сегодня это школа аль-Омария) стояла крепость, господствовавшая над Храмовой горой. Кто её построил? Хасмонеи — потомки Маккавеев, героев Хануки! Они называли её Барис. Ирод перестроил её и назвал Антонией — в честь своего друга и покровителя, римского полководца Марка Антония (да, того самого, возлюбленного Клеопатры). Во времена Иисуса отсюда римские солдаты следили за дворами Храма.',
    'Понтий Пилат был римским наместником Иудеи в 26–36 годах н. э. По Евангелиям, он приговорил Иисуса к распятию — римской казни. Остановка I — внутри школы (обычно закрыта); остановка II — во францисканском комплексе напротив, где две капеллы: Бичевания и Осуждения.',
    'Таково предание, сложившееся в Средние века. Но у него есть серьёзный соперник — дворец Ирода у Яффских ворот, где жили наместники, приезжая в Иерусалим. Об этом — в главе про Яффские ворота.'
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
  id: 'jq', ll: [31.77530, 35.23200], min: 35, kind: 'core', bonusIn: { rain: true, dry: true }, ticket: true,
  title: L('פינת חנוכה: המפה, המנורה והבית השרוף', 'Hanukkah Corner: the Map, the Menorah and the Burnt House', 'Ханукальный уголок: карта, менора и Сожжённый дом'),
  place: L('הרובע היהודי', 'The Jewish Quarter', 'Еврейский квартал'),
  hours: L('הבית השרוף: א׳–ה׳, בתשלום', 'Burnt House: Sun–Thu, paid entry', 'Сожжённый дом: вс–чт, вход платный'),
  img: ['cardo', 'menorah', 'kotel'],
  story: L([
    'מכנסיית הקבר זה 5–10 דקות דרומה. הקרדו: זוכרים את מפת הפסיפס משער שכם? הנה הרחוב עם העמודים שלה. החלק הזה נבנה בימי הקיסר יוסטיניאנוס במאה השישית. אחרי 1967 חפרו הארכיאולוגים בדיוק במקום שבו המפה הראתה את הקרדו ואת הכנסייה הגדולה "הנֵאָה" – ומצאו את שניהם! העתק גדול של המפה תלוי על קיר הקרדו.',
    'במדרגות היורדות לרחבת הכותל עומדת מנורת זהב בגודל מלא, שבנה "מכון המקדש" לפי התיאורים של מנורת בית המקדש – המנורה שהמכבים הדליקו מחדש. ובכל ערב של חנוכה מדליקים חנוכייה ענקית ליד הכותל.',
    'הבית השרוף: מרתף של בית משפחת כוהנים שנשרף בידי הרומאים בשנת 70 – כמו שיוסף בן מתתיהו מתאר את שריפת העיר העליונה. נמצאה בו משקולת אבן עם השם "בר קתרוס" – משפחת כוהנים ידועה.',
    'ועוד תעלומה בנוסח יהודית: ספר מקבים א מספר על שמונה ימים של חנוכת המזבח – אבל אין בו שום פך שמן! סיפור נס פך השמן מופיע לראשונה בתלמוד הבבלי, מאות שנים אחר כך.'
  ], [
    'From the Holy Sepulchre it’s 5–10 minutes south. The Cardo: remember the mosaic map at Damascus Gate? Here’s its colonnaded street. This section was built under Emperor Justinian in the 6th century. After 1967, archaeologists dug exactly where the map showed the Cardo and the great "Nea" church — and found them both! A large copy of the map hangs on the Cardo wall.',
    'On the steps down to the Western Wall plaza stands a full-size golden menorah, made by the Temple Institute after the descriptions of the Temple’s menorah — the lamp the Maccabees relit. And every evening of Hanukkah a giant hanukkiah is lit at the Western Wall.',
    'The Burnt House: the basement of a priestly family’s house, burned by the Romans in 70 CE — just as Josephus describes the burning of the Upper City. A stone weight inscribed "Bar Kathros" — a known priestly family — was found inside.',
    'And one more Judith-style mystery: the First Book of Maccabees tells of eight days of dedicating the altar — but has no jar of oil! The story of the miracle of the oil first appears in the Babylonian Talmud, hundreds of years later.'
  ], [
    'От храма Гроба Господня — 5–10 минут на юг. Кардо: помните мозаичную карту у Дамасских ворот? Вот её улица с колоннадой. Этот участок построен при императоре Юстиниане в VI веке. После 1967 года археологи копали ровно там, где карта показывала Кардо и большую церковь «Неа», — и нашли обе! Большая копия карты висит на стене Кардо.',
    'На лестнице, ведущей к площади Стены Плача, стоит золотая менора в натуральную величину, сделанная Институтом Храма по описаниям храмовой меноры — той самой, которую вновь зажгли Маккавеи. А каждый вечер Хануки у Стены Плача зажигают огромную ханукию.',
    'Сожжённый дом: подвал дома семьи священников, сожжённого римлянами в 70 году, — точно как Флавий описывает пожар Верхнего города. Внутри нашли каменную гирю с надписью «Бар Катрос» — известный род священников.',
    'И ещё одна загадка «в стиле Юдифи»: Первая книга Маккавейская рассказывает о восьми днях обновления жертвенника — но никакого кувшина масла там нет! История о чуде с маслом впервые появляется в Вавилонском Талмуде, спустя сотни лет.'
  ]),
  look: [
    L('העתק מפת מידבא על קיר הקרדו – מצאו את שער שכם ואת העמוד!', 'The copy of the Madaba map on the Cardo wall — find Damascus Gate and the column!', 'Копия карты из Мадабы на стене Кардо — найдите Дамасские ворота и колонну!'),
    L('מנורת הזהב מעל רחבת הכותל.', 'The golden menorah above the Western Wall plaza.', 'Золотая менора над площадью Стены Плача.'),
    L('הכיפה הלבנה של בית הכנסת החורבה.', 'The white dome of the Hurva Synagogue.', 'Белый купол синагоги Хурва.')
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
  }],
  spark: { t: 'hanukkah', text: L('הלילה מדליקים כאן ליד הכותל – ואצלכם בבית.', 'Tonight they light the hanukkiah here at the Wall — and at home.', 'Сегодня вечером ханукию зажгут здесь, у Стены, — и у вас дома.') }
},
{
  id: 'zion', ll: [31.77195, 35.22926], min: 20, kind: 'core',
  title: L('חדר הסעודה: ארוחת פסח אחרונה', 'The Upper Room: A Last Passover Meal', 'Горница: последняя пасхальная трапеза'),
  place: L('הר ציון – חדר הסעודה האחרונה וקבר דוד', 'Mount Zion — the Last Supper Room & David’s Tomb', 'Гора Сион — Сионская горница и гробница Давида'),
  img: ['cenacle', 'ziongate'],
  story: L([
    'אנחנו בהר ציון, ממש מחוץ לחומה – סימני הקליעים על שער ציון הם מהקרבות של 1948. כאן מתחיל, לפי המסורת, הסיפור של היום האחרון של ישו.',
    'יום חמישי בערב, ערב פסח. ישו ושנים־עשר תלמידיו מתכנסים ב"עלייה" – חדר גדול בקומה השנייה – לסעודת החג. לפי מרקוס, מתי ולוקס זו סעודת פסח: לחם, יין וברכות. ישו בוצע את הלחם ואומר "קחו, זה גופי", ומעביר את כוס היין – ומכאן נולד טקס "הסעודה הקדושה" (האוכריסטיה), שמתקיים עד היום בכל כנסייה בעולם. בסעודה הוא גם אומר שאחד מהם יסגיר אותו – יהודה איש קריות. ובסוף, כמו בכל ליל סדר, שרים הלל ויוצאים – אל הר הזיתים ולגת שמנים, שם ייעצר ישו באותו לילה.',
    'האולם שלפניכם הוא לא החדר מימי ישו: זה אולם גותי שבנו הצלבנים, ושופץ בידי הפרנציסקנים במאה ה־14. ב־1524 הפכו אותו העות׳מאנים למסגד – חפשו את המחראב (גומחת התפילה) ואת הכתובות בערבית. לפי מסורת נוצרית, כאן גם ירדה רוח הקודש על השליחים בחג השבועות – "פנטקוסט", חמישים יום אחרי הפסח.',
    'ומתחת: החדר שנערץ כ"קבר דוד" – אף שהתנ״ך אומר שדוד נקבר ב"עיר דוד", על הגבעה שממזרח, והמסורת שמה אותו כאן רק מימי הביניים. כך יוצא שבבניין אחד יש מקום קדוש ליהודים (קבר דוד), לנוצרים (הסעודה האחרונה) ולמוסלמים (מסגד "הנביא דאוד") – שלוש דתות, בניין אחד.'
  ], [
    'We’re on Mount Zion, just outside the wall — the bullet marks on Zion Gate are from the fighting of 1948. Here, by tradition, the story of Jesus’s last day begins.',
    'Thursday evening, the eve of Passover. Jesus and his twelve disciples gather in an "upper room" — a large room on the second floor — for the festival meal. According to Mark, Matthew and Luke it was a Passover meal: bread, wine and blessings. Jesus breaks the bread and says "Take, this is my body", and passes the cup of wine — and from this came the rite of Holy Communion (the Eucharist), celebrated to this day in every church in the world. At the meal he also says that one of them will betray him — Judas Iscariot. And at the end, as at every seder, they sing Hallel and go out — to the Mount of Olives and Gethsemane, where Jesus will be arrested that night.',
    'The hall in front of you is not the room from Jesus’s time: it’s a Gothic hall built by the Crusaders and renovated by the Franciscans in the 14th century. In 1524 the Ottomans turned it into a mosque — look for the mihrab (prayer niche) and the Arabic inscriptions. Christian tradition also places here the coming of the Holy Spirit on the apostles at the festival of Shavuot — "Pentecost", fifty days after Passover.',
    'And below: the room venerated as "David’s Tomb" — even though the Bible says David was buried in the "City of David", on the hill to the east, and tradition placed him here only in the Middle Ages. So one building holds a holy place for Jews (David’s Tomb), for Christians (the Last Supper) and for Muslims (the mosque of "the Prophet Daud") — three religions, one building.'
  ], [
    'Мы на горе Сион, сразу за стеной — следы пуль на Сионских воротах остались от боёв 1948 года. Здесь, по преданию, начинается история последнего дня Иисуса.',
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
  id: 'dormition', ll: [31.77197, 35.22870], min: 20, kind: 'core', bonusIn: { dry: true },
  title: L('כאן נגמר הסיפור של מרים – וחג המולד מתחיל מחדש', 'Where Mary’s Story Ends — and Christmas Begins Again', 'Здесь заканчивается история Марии — и снова начинается Рождество'),
  place: L('כנסיית הדורמיציון', 'Dormition Abbey', 'Аббатство Успения (Дормицион)'),
  hours: L('ב׳–ש׳ 9:00–17:30', 'Mon–Sat 9:00–17:30', 'пн–сб 9:00–17:30'),
  img: ['dormition', 'crypt'],
  story: L([
    'הכנסייה העגולה עם הגג החרוטי: "דורמיציון" – "ההירדמות". לפי המסורת הנוצרית כאן סיימה מרים, אם ישו, את חייה. פתחנו את היום עם מרים שמחזיקה את התינוק על גג נוטרדאם – וכאן נסגר הסיפור שלה.',
    'היסטוריה: בביקורו המפורסם ב־1898 קיבל הקיסר הגרמני וילהלם השני את הקרקע מהסולטן העות׳מאני עבדול חמיד השני, ונתן אותה לקתולים הגרמנים. הכנסייה הושלמה ב־1910, ונזירים בנדיקטינים גרמנים חיים בה עד היום.',
    'חג המולד כאן: בכל ערב חג המולד, אחרי מיסת חצות, הנזירים הולכים ברגל לבית לחם – כמו הרועים – ונושאים מגילה ארוכה עם עשרות אלפי שמות שאנשים מכל העולם שולחים להם, ומתפללים איתה במערת המולד. הרבה ישראלים מגיעים למיסת החצות כאן.'
  ], [
    'The round church with the cone-shaped roof: the "Dormition" — "falling asleep". According to Christian tradition, this is where Mary, the mother of Jesus, ended her life. We opened the day with Mary holding her baby on the roof of Notre Dame — and here her story closes.',
    'History: during his famous 1898 visit, the German Kaiser Wilhelm II received this land from the Ottoman sultan Abdul Hamid II and gave it to German Catholics. The church was completed in 1910, and German Benedictine monks still live here.',
    'Christmas here: every Christmas Eve, after midnight mass, the monks walk on foot to Bethlehem — like the shepherds — carrying a long scroll with tens of thousands of names that people all over the world send them, and pray with it in the Grotto of the Nativity. Many Israelis come to the midnight mass here.'
  ], [
    'Круглая церковь с конической крышей — «Дормицион», «Успение» (буквально «засыпание»). По христианскому преданию, здесь окончила земную жизнь Мария, мать Иисуса. Мы начали день с Марии с младенцем на крыше Нотр-Дама — а здесь её история завершается.',
    'История: во время своего знаменитого визита 1898 года германский кайзер Вильгельм II получил эту землю от османского султана Абдул-Хамида II и передал её немецким католикам. Церковь достроили в 1910 году, и в ней до сих пор живут немецкие монахи-бенедиктинцы.',
    'Рождество здесь: каждый сочельник после полуночной мессы монахи идут пешком в Вифлеем — как пастухи — и несут длинный свиток с десятками тысяч имён, которые им присылают люди со всего мира, и молятся с ним в пещере Рождества. На полуночную мессу сюда приходит много израильтян.'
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
  id: 'gallicantu', ll: [31.77129, 35.23208], min: 30, kind: 'core', bonusIn: { rain: true },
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
  id: 'armenian', ll: [31.77444, 35.22889], min: 15, kind: 'core', bonusIn: { dry: true },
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
  id: 'jaffa', ll: [31.77663, 35.22754], min: 20, kind: 'core',
  title: L('בבוקר, אל פילטוס: ארמון הורדוס', 'In the Morning, to Pilate: Herod’s Palace', 'Утром — к Пилату: дворец Ирода'),
  place: L('שער יפו ומגדל דוד', 'Jaffa Gate & the Tower of David', 'Яффские ворота и Башня Давида'),
  img: ['jaffa', 'entry1917'],
  story: L([
    'בבוקר, מספר מרקוס, כפתו את ישו ומסרו אותו לפילטוס. אבל איפה ישב פילטוס? הנציבים הרומאים גרו בקיסריה, על חוף הים, והגיעו לירושלים רק בחגים – בעיקר בפסח, כשהעיר התמלאה עולי רגל וחששו מהתקוממות. כשבאו, הם גרו בארמון שהשאיר אחריו הורדוס – כאן, ליד שער יפו.',
    'המצודה שלפניכם נקראת "מגדל דוד", אבל הבסיס של המגדל הגדול הוא כנראה "פצאל" – אחד משלושה מגדלים ענקיים שבנה הורדוס לשמירה על ארמונו. הוא קרא להם על שם שלושה אנשים: פצאל – אחיו, היפיקוס – חברו, ומרים – אשתו האהובה, שאותה הוציא להורג. הארמון עצמו השתרע מכאן דרומה לאורך החומה. בחפירות בבניין הכלא העות׳מאני "קישלה", שליד המצודה, נמצאו קירות שייתכן שהם של הארמון.',
    'ולמה זה חשוב? כי לפי המסורת, ישו נשפט במצודת אנטוניה ליד הר הבית – ומשם מתחילה ויה דולורוזה. אבל יוסף בן מתתיהו מספר שהנציב פלורוס גר בארמון הורדוס והציב את כס המשפט שלו לפניו, ופילון – בן זמנו של ישו – מספר שפילטוס עצמו תלה מגיני זהב בארמון הורדוס. לכן היסטוריונים רבים היום חושבים שהמשפט היה כאן. אם כך, הדרך האמיתית לגולגותא הייתה מכאן – כמה מאות מטרים בלבד, אל כנסיית הקבר. אף אחד לא יכול להוכיח בוודאות – וזה בדיוק מה שמעניין.',
    'וקפיצה של 1,900 שנה: הפרצה הרחבה בחומה לצד השער נפתחה ב־1898, כדי שהקיסר הגרמני וילהלם השני ייכנס עם הכרכרה שלו (אותו קיסר שקיבל את אדמת הדורמיציון). 19 שנה אחר כך, ב־11 בדצמבר 1917, נכנס כאן הגנרל הבריטי אדמונד אלנבי – ברגל, מתוך כבוד לעיר הקודש. ראש הממשלה לויד ג׳ורג׳ ביקש ממנו את ירושלים כ"מתנת חג המולד לעם הבריטי" – וליהודי העיר זה היה חנוכה, ורבים ראו בזה נס חנוכה.'
  ], [
    'In the morning, Mark tells us, they bound Jesus and handed him over to Pilate. But where was Pilate? The Roman governors lived in Caesarea, on the coast, and came to Jerusalem only for festivals — above all Passover, when the city filled with pilgrims and they feared an uprising. When they came, they stayed in the palace Herod had left behind — here, by Jaffa Gate.',
    'The citadel in front of you is called the "Tower of David", but the base of its big tower is probably Phasael — one of three huge towers Herod built to guard his palace. He named them after three people: Phasael, his brother; Hippicus, his friend; and Mariamne, his beloved wife — whom he had executed. The palace itself stretched south from here along the wall. In excavations in the old Ottoman prison, the "Kishle", next to the citadel, walls were found that may belong to the palace.',
    'Why does it matter? Because tradition says Jesus was tried at the Antonia fortress by the Temple Mount — and that’s where the Via Dolorosa begins. But Josephus tells us the governor Florus stayed in Herod’s palace and set up his judgment seat in front of it, and Philo — a contemporary of Jesus — says Pilate himself hung golden shields in Herod’s palace. So many historians today think the trial was here. If so, the real road to Golgotha started here — just a few hundred meters to the Holy Sepulchre. No one can prove it for certain — and that’s exactly what makes it interesting.',
    'And a jump of 1,900 years: the wide breach in the wall beside the gate was opened in 1898 so that the German Kaiser Wilhelm II could ride in with his carriage (the same Kaiser who received the Dormition land). 19 years later, on 11 December 1917, the British general Edmund Allenby entered here — on foot, out of respect for the holy city. Prime Minister Lloyd George had asked him for Jerusalem as "a Christmas present for the British people" — and for the city’s Jews it was Hanukkah, and many saw it as a Hanukkah miracle.'
  ], [
    'Утром, рассказывает Марк, Иисуса связали и передали Пилату. Но где находился Пилат? Римские наместники жили в Кесарии, на побережье, и приезжали в Иерусалим только на праздники — прежде всего на Пасху, когда город заполнялся паломниками и опасались восстания. Приезжая, они жили во дворце, оставшемся от Ирода, — здесь, у Яффских ворот.',
    'Цитадель перед вами называют «Башней Давида», но основание её большой башни — скорее всего, Фасаэль, одна из трёх огромных башен, построенных Иродом для охраны дворца. Он назвал их в честь трёх людей: Фасаэль — брат, Гиппик — друг и Мариамна — любимая жена, которую он казнил. Сам дворец тянулся отсюда на юг вдоль стены. При раскопках в старой османской тюрьме «Кишле», рядом с цитаделью, нашли стены, которые, возможно, принадлежали дворцу.',
    'Почему это важно? Потому что, по преданию, Иисуса судили в крепости Антония у Храмовой горы — оттуда и начинается Виа Долороза. Но Флавий рассказывает, что наместник Флор жил во дворце Ирода и ставил судейское кресло перед ним, а Филон — современник Иисуса — пишет, что сам Пилат повесил золотые щиты во дворце Ирода. Поэтому многие историки сегодня считают, что суд был здесь. Тогда настоящий путь на Голгофу начинался отсюда — всего несколько сотен метров до храма Гроба Господня. Доказать наверняка не может никто — и именно это интересно.',
    'И прыжок на 1900 лет: широкий пролом в стене рядом с воротами пробили в 1898 году, чтобы германский кайзер Вильгельм II мог въехать в своей карете (тот самый кайзер, получивший землю для Дормициона). Через 19 лет, 11 декабря 1917 года, здесь вошёл британский генерал Эдмунд Алленби — пешком, из уважения к святому городу. Премьер-министр Ллойд Джордж просил у него Иерусалим как «рождественский подарок британскому народу», — а для евреев города была Ханука, и многие увидели в этом ханукальное чудо.'
  ]),
  look: [
    L('הפרצה בחומה מ־1898, לצד השער.', 'The 1898 breach in the wall, beside the gate.', 'Пролом 1898 года в стене рядом с воротами.'),
    L('"קברי האדריכלים" מאחורי גדר, ממש בפנים השער – לפי האגדה סולימאן הוציא אותם להורג כי השאירו את הר ציון מחוץ לחומה. (אגדה!)', 'The "architects’ graves" behind a fence just inside the gate — legend says Suleiman executed them for leaving Mount Zion outside the wall. (A legend!)', '«Могилы архитекторов» за оградой сразу за воротами — по легенде, Сулейман казнил их за то, что гора Сион осталась за стеной. (Легенда!)'),
    L('הצריח של "מגדל דוד" – הוא עות׳מאני, ולא קשור לדוד המלך.', 'The minaret of the "Tower of David" — Ottoman, nothing to do with King David.', 'Минарет «Башни Давида» — османский, к царю Давиду отношения не имеет.')
  ],
  quotes: [{
    text: L('וּמִיָּד בַּבֹּקֶר נוֹעֲצוּ רָאשֵׁי הַכֹּהֲנִים עִם הַזְּקֵנִים וְהַסּוֹפְרִים וְכָל הַסַּנְהֶדְרִין, וַיַּאַסְרוּ אֶת יֵשׁוּעַ וַיּוֹלִיכוּהוּ וַיִּמְסְרוּהוּ לְפִילָטוֹס.',
      'And straightway in the morning the chief priests held a consultation with the elders and scribes and the whole council, and bound Jesus, and carried him away, and delivered him to Pilate.',
      'Немедленно поутру первосвященники со старейшинами и книжниками и весь синедрион составили совещание и, связав Иисуса, отвели и предали Пилату.'),
    src: L('מרקוס טו, 1 (תרגום חופשי)', 'Mark 15:1 (King James Version)', 'Мк 15:1 (Синодальный перевод)')
  }, {
    text: L('בעת ההיא התאכסן פלורוס בארמון, ולמחרת הוצב כס המשפט שלו לפני הארמון, והוא ישב עליו...',
      'Now at this time Florus took up his quarters at the palace; and on the next day he had his tribunal set before it, and sat upon it…',
      'В это время Флор остановился во дворце, а на следующий день перед ним поставили его судейское кресло, и он воссел на нём…'),
    src: L('יוסף בן מתתיהו, מלחמת היהודים ב, יד, ח (תרגום חופשי) – על הנציב פלורוס, 66 לספירה', 'Josephus, The Jewish War 2.14.8 (Whiston tr.) — the governor Florus, 66 CE', 'Иосиф Флавий, Иудейская война 2.14.8 (перевод) — наместник Флор, 66 г.')
  }, {
    text: L('...(פילטוס) הקדיש מגיני זהב בארמון הורדוס, בעיר הקודש.', '…(Pilate) dedicated some gilt shields in the palace of Herod, in the holy city.', '…(Пилат) посвятил позолоченные щиты во дворце Ирода, в святом городе.'),
    src: L('פילון האלכסנדרוני, המשלחת אל גאיוס 299 (תרגום חופשי)', 'Philo of Alexandria, On the Embassy to Gaius 299 (Yonge tr.)', 'Филон Александрийский, О посольстве к Гаю 299 (перевод)')
  }],
  spark: { t: 'hanukkah', text: L('מתנת חג מולד לבריטים, נס חנוכה ליהודים – באותו שבוע של דצמבר 1917.', 'A Christmas present for the British, a Hanukkah miracle for the Jews — in the same week of December 1917.', 'Рождественский подарок для британцев, ханукальное чудо для евреев — в одну и ту же неделю декабря 1917 года.') }
},
{
  id: 'wallsS', ll: [31.77860, 35.22600], min: 30, kind: 'core', ticket: true,
  title: L('על החומות של סולימאן', 'On Suleiman’s Walls', 'На стенах Сулеймана'),
  place: L('טיילת החומות: משער החדש לשער ציון', 'Ramparts Walk: New Gate to Zion Gate', 'Прогулка по стенам: от Новых до Сионских ворот'),
  hours: L('טיילת החומות בתשלום · לא מומלצת בגשם', 'Ramparts Walk: paid · not recommended in rain', 'Прогулка по стенам платная · не рекомендуется в дождь'),
  img: ['jaffa'],
  story: L([
    'החומות שעליהן אתם הולכים נבנו בידי הסולטן העות׳מאני סולימאן המפואר בשנים 1537–1541: כ־4 ק״מ של חומה, עם שערים ומגדלים. הן לא נבנו נגד תותחים – הן בעיקר הצהרה: ירושלים שייכת לסולטן. סולימאן גם בנה את שער שכם ואת שער יפו, ועיטר את כיפת הסלע באריחים.',
    'אגדה: סולימאן חלם שאריות טורפים אותו, וחכמיו הסבירו שזה עונש על שהזניח את ירושלים – אז בנה את החומות. ואגדה נוספת: כשראה שהאדריכלים השאירו את הר ציון וקבר דוד מחוץ לחומה, הוציא אותם להורג. את "קבריהם" אפשר לראות מאחורי גדר ממש בפנים שער יפו. (אגדות!)',
    'מה רואים בדרך: אחרי שער יפו – מבט מערבה אל גיא בן הינום, העמק שממנו הגיעה המילה "גיהינום" (בלטינית Gehenna). מעבר לו – טחנת הרוח של מונטיפיורי ומשכנות שאננים, השכונה היהודית הראשונה מחוץ לחומות (1860). ובסוף – הר ציון, שם מתחיל הסיפור של הלילה האחרון.'
  ], [
    'The walls under your feet were built by the Ottoman sultan Suleiman the Magnificent in 1537–1541: about 4 km of wall, with gates and towers. They weren’t built against cannons — they were mainly a statement: Jerusalem belongs to the sultan. Suleiman also built Damascus Gate and Jaffa Gate, and covered the Dome of the Rock with tiles.',
    'A legend: Suleiman dreamed that lions were devouring him, and his wise men explained it was punishment for neglecting Jerusalem — so he built the walls. Another legend: when he saw that his architects had left Mount Zion and David’s Tomb outside the walls, he had them executed. Their "graves" can be seen behind a fence just inside Jaffa Gate. (Legends!)',
    'What you see on the way: after Jaffa Gate, look west to the Valley of Hinnom — the valley that gave us the word "Gehenna", hell. Beyond it, the Montefiore windmill and Mishkenot Sha’ananim, the first Jewish neighborhood outside the walls (1860). And at the end — Mount Zion, where the story of the last night begins.'
  ], [
    'Стены под вашими ногами построил османский султан Сулейман Великолепный в 1537–1541 годах: около 4 км стен с воротами и башнями. Их строили не против пушек — это было прежде всего заявление: Иерусалим принадлежит султану. Сулейман построил также Дамасские и Яффские ворота и облицевал Купол Скалы плиткой.',
    'Легенда: Сулейману приснилось, что его терзают львы, и мудрецы объяснили, что это кара за то, что он не позаботился об Иерусалиме, — и он построил стены. И ещё легенда: увидев, что архитекторы оставили гору Сион и гробницу Давида за стенами, он их казнил. Их «могилы» видны за оградой сразу у Яффских ворот. (Легенды!)',
    'Что видно по пути: после Яффских ворот — взгляд на запад, на долину Еннома, от которой произошло слово «геенна». За ней — мельница Монтефиоре и Мишкенот-Шаананим, первый еврейский квартал за стенами (1860). А в конце — гора Сион, где начинается история последней ночи.'
  ]),
  look: [
    L('חרכי הירי בחומה – פתחים צרים לקשתים.', 'The arrow slits in the wall — narrow openings for archers.', 'Бойницы в стене — узкие щели для лучников.'),
    L('טחנת הרוח של מונטיפיורי, מעבר לעמק.', 'The Montefiore windmill across the valley.', 'Мельница Монтефиоре за долиной.'),
    L('גיא בן הינום – "גיהינום".', 'The Valley of Hinnom — "Gehenna".', 'Долина Еннома — «геенна».')
  ],
  quotes: [{
    text: L('סֹבּוּ צִיּוֹן וְהַקִּיפוּהָ, סִפְרוּ מִגְדָּלֶיהָ.', 'Walk about Zion, and go round about her: tell the towers thereof.', 'Пойдите вокруг Сиона и обойдите его, пересчитайте башни его.'),
    src: L('תהלים מח, יג', 'Psalm 48:12 (King James Version)', 'Пс 47:13 (Синодальный перевод)')
  }]
},
{
  id: 'wallsN', ll: [31.78030, 35.22850], min: 25, kind: 'core', ticket: true,
  title: L('על החומה הצפונית: קו הגבול הישן', 'Along the North Wall: The Old Border', 'Северная стена: старая граница'),
  place: L('טיילת החומות: משער יפו לשער שכם', 'Ramparts Walk: Jaffa Gate to Damascus Gate', 'Прогулка по стенам: от Яффских до Дамасских ворот'),
  hours: L('טיילת החומות בתשלום · לא מומלצת בגשם', 'Ramparts Walk: paid · not recommended in rain', 'Прогулка по стенам платная · не рекомендуется в дождь'),
  img: ['notre', 'damascus'],
  story: L([
    'עולים שוב לחומה וממשיכים צפונה. עכשיו אתם הולכים על מה שהיה, בין 1948 ל־1967, קו הגבול בין ישראל לירדן: החומה ועמדותיה היו בצד הירדני, ובניין נוטרדאם שמולכם – עמדה ישראלית. מכאן רואים כמה ירושלים החדשה צמודה לעיר העתיקה.',
    'מעל שער החדש: השער נפרץ בסוף המאה ה־19 כדי לחבר את הרובע הנוצרי לשכונות החדשות. מכאן רואים היטב את פסל מרים והתינוק על גג נוטרדאם – הפרק הראשון של הסיפור שלנו, חג המולד.',
    'בהמשך – הגגות של הרובע הנוצרי והמוסלמי: כיפות, דודי שמש, ובאופק כיפות כנסיית הקבר, היעד שלנו. ובסוף – שער שכם מלמעלה: שימו לב לעיטורים ולחרכי הירי. שם יורדים, ומשם הולכים בעקבות הדרך שהמסורת קבעה – ויה דולורוזה.'
  ], [
    'Back up on the wall, heading north. Now you are walking on what was, from 1948 to 1967, the border between Israel and Jordan: the wall and its posts were on the Jordanian side, and the Notre Dame building opposite was an Israeli position. From here you can see how close the new city is to the old one.',
    'Above the New Gate: the gate was cut through at the end of the 19th century to connect the Christian Quarter with the new neighborhoods. From here you get a great view of the statue of Mary and the Child on the roof of Notre Dame — the first chapter of our story, Christmas.',
    'Further on — the rooftops of the Christian and Muslim Quarters: domes, solar water heaters, and on the horizon the domes of the Holy Sepulchre, our destination. And at the end — Damascus Gate from above: notice the decorations and the arrow slits. There we climb down, and from there we follow the route that tradition laid out — the Via Dolorosa.'
  ], [
    'Снова поднимаемся на стену и идём на север. Сейчас вы идёте по тому, что с 1948 по 1967 год было границей между Израилем и Иорданией: стена и её посты были на иорданской стороне, а здание Нотр-Дама напротив — израильской позицией. Отсюда видно, как близко новый город к старому.',
    'Над Новыми воротами: их пробили в конце XIX века, чтобы соединить Христианский квартал с новыми районами. Отсюда прекрасно видна статуя Марии с Младенцем на крыше Нотр-Дама — первая глава нашей истории, Рождество.',
    'Дальше — крыши Христианского и Мусульманского кварталов: купола, солнечные бойлеры, а на горизонте — купола храма Гроба Господня, нашей цели. А в конце — Дамасские ворота сверху: обратите внимание на украшения и бойницы. Там спускаемся и идём по пути, который проложило предание, — по Виа Долорозе.'
  ]),
  look: [
    L('פסל מרים והתינוק על גג נוטרדאם.', 'The statue of Mary and the Child on Notre Dame’s roof.', 'Статуя Марии с Младенцем на крыше Нотр-Дама.'),
    L('כיפות כנסיית הקבר באופק.', 'The domes of the Holy Sepulchre on the horizon.', 'Купола храма Гроба Господня на горизонте.'),
    L('העיטורים של שער שכם מלמעלה.', 'The decorations of Damascus Gate from above.', 'Украшения Дамасских ворот сверху.')
  ],
  quotes: [{
    text: L('עַל חוֹמֹתַיִךְ יְרוּשָׁלִַם הִפְקַדְתִּי שֹׁמְרִים, כָּל הַיּוֹם וְכָל הַלַּיְלָה תָּמִיד לֹא יֶחֱשׁוּ.', 'I have set watchmen upon thy walls, O Jerusalem, which shall never hold their peace day nor night.', 'На стенах твоих, Иерусалим, Я поставил сторожей, которые не будут умолкать ни днем, ни ночью.'),
    src: L('ישעיהו סב, ו', 'Isaiah 62:6 (King James Version)', 'Ис 62:6 (Синодальный перевод)')
  }]
}
];

// ---------- ROUTES ----------
const routes = {
  rain: ['start', 'damascus', 'kanafeh', 'antonia', 'ecce', 'hospice', 'stations456', 'lina', 'ethiopian', 'sepulchre', 'jq', 'zion', 'dormition', 'gallicantu', 'armenian', 'jaffa'],
  dry: ['start', 'wallsS', 'zion', 'dormition', 'gallicantu', 'jaffa', 'wallsN', 'damascus', 'kanafeh', 'antonia', 'ecce', 'hospice', 'stations456', 'lina', 'ethiopian', 'sepulchre', 'armenian', 'jq']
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
  L('בגשם, אבני העיר העתיקה חלקלקות מאוד – נעליים עם סוליה טובה, וזהירות במדרגות. מקומות מקורים: שוק ח׳אן א־זית, ההוספיס האוסטרי, כנסיית הקבר.', 'In the rain the Old City stones are very slippery — wear shoes with good soles and take care on steps. Covered places: Khan ez-Zeit market, the Austrian Hospice, the Holy Sepulchre.', 'В дождь камни Старого города очень скользкие — обувь с хорошей подошвой и осторожно на ступенях. Крытые места: рынок Хан эз-Зейт, Австрийский хоспис, храм Гроба Господня.'),
  L('לבוש צנוע בכנסיות: כתפיים וברכיים מכוסות.', 'Modest dress in churches: shoulders and knees covered.', 'Скромная одежда в церквях: плечи и колени закрыты.'),
  L('מזומן קטן: הגג באוסטרי 5 ש״ח, אקה הומו כ־10 ש״ח, כנאפה וחומוס.', 'Small cash: Austrian Hospice roof 5 NIS, Ecce Homo about 10 NIS, kanafeh and hummus.', 'Мелкие наличные: крыша хосписа 5 шекелей, Ecce Homo около 10, кнафе и хумус.'),
  L('שעות: אקה הומו 8:00–17:00 · ההוספיס האוסטרי מ־10:00 · הדורמיציון ב׳–ש׳ 9:00–17:30 · סנט ג׳יימס רק בתפילות.', 'Hours: Ecce Homo 8:00–17:00 · Austrian Hospice from 10:00 · Dormition Mon–Sat 9:00–17:30 · St. James only during services.', 'Часы: Ecce Homo 8:00–17:00 · Австрийский хоспис с 10:00 · Дормицион пн–сб 9:00–17:30 · собор Св. Иакова только во время служб.')
];

window.TOUR = { IMG, stops, routes, kase, panorama, quiz, tips };
})();
