// ข้อมูลบทเรียน Patt&Matt
// แต่ละคำ: art = คำนำหน้า (il / la / l' / ว่าง), w = คำอิตาลี, th = ไทย, en = อังกฤษ, em = รูป
// แต่ละประโยค: it, th, en, alt = ลำดับคำอื่นที่ถูกด้วย (ถ้ามี)
window.PM_UNITS = [
{
  id: 1, name: "Ciao!", th: "ทักทายและแนะนำตัว", em: "👋", color: "#f6d23a",
  intro: "คำทักทายที่ใช้ทุกวัน การขอบคุณ ขอโทษ และแนะนำตัวเองแบบง่ายๆ",
  vocab: [
    {art:"",w:"ciao",th:"สวัสดี (กันเอง)",en:"hi / bye",em:"🙋"},
    {art:"",w:"buongiorno",th:"สวัสดีตอนเช้า",en:"good morning",em:"☀️"},
    {art:"",w:"buonasera",th:"สวัสดีตอนเย็น",en:"good evening",em:"🌆"},
    {art:"",w:"buonanotte",th:"ราตรีสวัสดิ์",en:"good night",em:"🌙"},
    {art:"",w:"arrivederci",th:"ลาก่อน",en:"goodbye",em:"👋"},
    {art:"",w:"a dopo",th:"แล้วเจอกัน",en:"see you later",em:"⏰"},
    {art:"",w:"grazie",th:"ขอบคุณ",en:"thank you",em:"🙏"},
    {art:"",w:"prego",th:"ด้วยความยินดี",en:"you're welcome",em:"😊"},
    {art:"",w:"per favore",th:"กรุณา",en:"please",em:"🥺"},
    {art:"",w:"scusi",th:"ขอโทษ",en:"excuse me / sorry",em:"🙇"},
    {art:"",w:"sì",th:"ใช่",en:"yes",em:"✅"},
    {art:"",w:"no",th:"ไม่",en:"no",em:"❌"},
    {art:"",w:"come stai?",th:"สบายดีไหม",en:"how are you?",em:"🤔"},
    {art:"",w:"sto bene",th:"สบายดี",en:"I'm fine",em:"👍"},
    {art:"",w:"piacere",th:"ยินดีที่ได้รู้จัก",en:"nice to meet you",em:"🤝"}
  ],
  phrases: [
    {it:"Ciao, come stai?",th:"สวัสดี สบายดีไหม",en:"Hi, how are you?"},
    {it:"Mi chiamo Patt.",th:"ฉันชื่อแพท",en:"My name is Patt."},
    {it:"Vengo dalla Thailandia.",th:"ฉันมาจากประเทศไทย",en:"I come from Thailand."},
    {it:"Piacere di conoscerti.",th:"ยินดีที่ได้รู้จัก",en:"Nice to meet you."},
    {it:"Parlo un po' di italiano.",th:"ฉันพูดภาษาอิตาลีได้นิดหน่อย",en:"I speak a little Italian."},
    {it:"Non capisco, puoi ripetere?",th:"ไม่เข้าใจ พูดอีกทีได้ไหม",en:"I don't understand, can you repeat?"},
    {it:"Buona giornata a tutti!",th:"ขอให้ทุกคนมีวันที่ดี!",en:"Have a nice day, everyone!"},
    {it:"Ci vediamo domani.",th:"แล้วเจอกันพรุ่งนี้",en:"See you tomorrow."}
  ],
  grammar: {
    title: "essere = เป็น / คือ",
    intro: "คำกริยาที่ใช้บ่อยที่สุด ใช้บอกว่าเราเป็นใคร มาจากไหน หรือรู้สึกอย่างไร",
    table: [["io sono","ฉันเป็น"],["tu sei","เธอเป็น"],["lui / lei è","เขาเป็น"],["Lei è","คุณเป็น (สุภาพ)"],["noi siamo","เราเป็น"],["voi siete","พวกเธอเป็น"],["loro sono","พวกเขาเป็น"]],
    examples: [["Sono Patt.","ฉันคือแพท"],["Sono thailandese.","ฉันเป็นคนไทย"],["Lui è italiano.","เขาเป็นคนอิตาลี"]],
    tips: ["ภาษาอิตาลีมักไม่พูดประธาน แค่ Sono Patt ก็รู้แล้วว่าหมายถึง “ฉัน”",
           "ciao ใช้กับเพื่อนและคนสนิท ส่วน buongiorno กับ buonasera สุภาพกว่า ใช้ได้กับทุกคน"]
  },
  games: ["parole","immagini","memory","duello","frasi"]
},
{
  id: 2, name: "La famiglia", th: "ครอบครัว", em: "👨‍👩‍👧", color: "#8fd3ff",
  intro: "เรียกสมาชิกในครอบครัว บอกว่ามีพี่น้องกี่คน และใช้คำว่า “ของฉัน”",
  vocab: [
    {art:"il",w:"padre",th:"พ่อ",en:"father",em:"👨"},
    {art:"la",w:"madre",th:"แม่",en:"mother",em:"👩"},
    {art:"il",w:"nonno",th:"ปู่ / ตา",en:"grandfather",em:"👴"},
    {art:"la",w:"nonna",th:"ย่า / ยาย",en:"grandmother",em:"👵"},
    {art:"il",w:"figlio",th:"ลูกชาย",en:"son",em:"👦"},
    {art:"la",w:"figlia",th:"ลูกสาว",en:"daughter",em:"👧"},
    {art:"il",w:"neonato",th:"ทารก",en:"baby",em:"👶"},
    {art:"il",w:"marito",th:"สามี",en:"husband",em:"🤵"},
    {art:"la",w:"moglie",th:"ภรรยา",en:"wife",em:"👰"},
    {art:"il",w:"fratello",th:"พี่ชาย / น้องชาย",en:"brother",em:"👬"},
    {art:"la",w:"sorella",th:"พี่สาว / น้องสาว",en:"sister",em:"👭"},
    {art:"la",w:"famiglia",th:"ครอบครัว",en:"family",em:"👨‍👩‍👧"},
    {art:"la",w:"coppia",th:"คู่รัก",en:"couple",em:"💑"},
    {art:"l'",w:"amico",th:"เพื่อน (ผู้ชาย)",en:"friend (male)",em:"🧑‍🤝‍🧑"},
    {art:"il",w:"cane",th:"สุนัข",en:"dog",em:"🐶"},
    {art:"la",w:"casa",th:"บ้าน",en:"house",em:"🏠"}
  ],
  phrases: [
    {it:"Questa è mia madre.",th:"นี่คือแม่ของฉัน",en:"This is my mother."},
    {it:"Questo è mio padre.",th:"นี่คือพ่อของฉัน",en:"This is my father."},
    {it:"Ho un fratello.",th:"ฉันมีพี่ชายหรือน้องชายหนึ่งคน",en:"I have a brother."},
    {it:"Ho due sorelle.",th:"ฉันมีพี่สาวหรือน้องสาวสองคน",en:"I have two sisters."},
    {it:"La mia famiglia è grande.",th:"ครอบครัวของฉันเป็นครอบครัวใหญ่",en:"My family is big."},
    {it:"Mia nonna ha ottanta anni.",th:"ยายของฉันอายุแปดสิบปี",en:"My grandmother is eighty years old."},
    {it:"Hai fratelli o sorelle?",th:"คุณมีพี่น้องไหม",en:"Do you have brothers or sisters?",alt:["hai sorelle o fratelli"]},
    {it:"Siamo una coppia felice.",th:"เราเป็นคู่รักที่มีความสุข",en:"We are a happy couple."}
  ],
  grammar: {
    title: "avere = มี และ mio / mia = ของฉัน",
    intro: "ใช้ avere บอกว่ามีอะไรหรือมีใคร และใช้ mio / mia บอกว่าเป็นของเรา",
    table: [["io ho","ฉันมี"],["tu hai","เธอมี"],["lui / lei ha","เขามี"],["noi abbiamo","เรามี"],["voi avete","พวกเธอมี"],["loro hanno","พวกเขามี"]],
    examples: [["Ho una sorella.","ฉันมีพี่สาวหรือน้องสาวหนึ่งคน"],["mio padre","พ่อของฉัน"],["mia madre","แม่ของฉัน"]],
    tips: ["ตัว h ใน ho, hai, ha, hanno ไม่ออกเสียง",
           "mio ใช้กับคำเพศชาย (mio fratello) ส่วน mia ใช้กับคำเพศหญิง (mia sorella)",
           "พูดถึงสมาชิกครอบครัวคนเดียว ไม่ต้องใส่ il / la: พูดว่า mia madre ไม่ใช่ la mia madre แต่ถ้าเป็นคำว่าครอบครัว ต้องมี: la mia famiglia",
           "บอกอายุใช้ avere ไม่ใช่ essere: Ho trent'anni = ฉันอายุสามสิบปี"]
  },
  games: ["parole","immagini","memory","duello","il-o-la","frasi"]
},
{
  id: 3, name: "Al ristorante", th: "ที่ร้านอาหาร", em: "🍝", color: "#ff8a7a",
  intro: "สั่งอาหารและเครื่องดื่ม เรียกของบนโต๊ะ และขอเช็กบิล",
  vocab: [
    {art:"il",w:"pane",th:"ขนมปัง",en:"bread",em:"🍞"},
    {art:"la",w:"pasta",th:"พาสต้า",en:"pasta",em:"🍝"},
    {art:"la",w:"pizza",th:"พิซซ่า",en:"pizza",em:"🍕"},
    {art:"il",w:"formaggio",th:"ชีส",en:"cheese",em:"🧀"},
    {art:"la",w:"carne",th:"เนื้อสัตว์",en:"meat",em:"🥩"},
    {art:"il",w:"pesce",th:"ปลา",en:"fish",em:"🐟"},
    {art:"l'",w:"insalata",th:"สลัด",en:"salad",em:"🥗"},
    {art:"la",w:"zuppa",th:"ซุป",en:"soup",em:"🍲"},
    {art:"l'",w:"acqua",th:"น้ำ",en:"water",em:"💧"},
    {art:"il",w:"vino",th:"ไวน์",en:"wine",em:"🍷"},
    {art:"il",w:"caffè",th:"กาแฟ",en:"coffee",em:"☕"},
    {art:"la",w:"birra",th:"เบียร์",en:"beer",em:"🍺"},
    {art:"il",w:"gelato",th:"ไอศกรีม",en:"ice cream",em:"🍦"},
    {art:"la",w:"torta",th:"เค้ก",en:"cake",em:"🍰"},
    {art:"il",w:"piatto",th:"จาน",en:"plate",em:"🍽️"},
    {art:"il",w:"bicchiere",th:"แก้ว",en:"glass",em:"🥃"},
    {art:"la",w:"forchetta",th:"ส้อม",en:"fork",em:"🍴"},
    {art:"il",w:"coltello",th:"มีด",en:"knife",em:"🔪"},
    {art:"il",w:"cucchiaio",th:"ช้อน",en:"spoon",em:"🥄"},
    {art:"il",w:"conto",th:"บิล",en:"bill",em:"🧾"}
  ],
  phrases: [
    {it:"Vorrei un caffè, per favore.",th:"ขอกาแฟหนึ่งแก้ว",en:"I'd like a coffee, please.",alt:["per favore vorrei un caffè"]},
    {it:"Il conto, per favore.",th:"ขอเช็กบิลด้วย",en:"The bill, please.",alt:["per favore il conto"]},
    {it:"Posso vedere il menù?",th:"ขอดูเมนูได้ไหม",en:"Can I see the menu?"},
    {it:"Un tavolo per due persone.",th:"ขอโต๊ะสำหรับสองคน",en:"A table for two people."},
    {it:"È molto buono!",th:"อร่อยมาก!",en:"It's very good!"},
    {it:"Vorrei una pizza margherita.",th:"ขอพิซซ่ามาร์เกริต้าหนึ่งถาด",en:"I'd like a margherita pizza."},
    {it:"Non mangio la carne.",th:"ฉันไม่กินเนื้อสัตว์",en:"I don't eat meat."},
    {it:"Dov'è il bagno?",th:"ห้องน้ำอยู่ที่ไหน",en:"Where is the bathroom?"},
    {it:"Un bicchiere di vino rosso.",th:"ไวน์แดงหนึ่งแก้ว",en:"A glass of red wine."}
  ],
  grammar: {
    title: "คำนำหน้านาม il · lo · la · l'",
    intro: "คำนามอิตาลีทุกคำมีเพศ และคำนำหน้าจะเปลี่ยนตามเพศกับเสียงขึ้นต้นของคำ",
    table: [["il","คำเพศชายทั่วไป: il vino, il pane"],["lo","เพศชายที่ขึ้นต้นด้วย s + พยัญชนะ หรือ z: lo zucchero"],["la","คำเพศหญิง: la pizza, la torta"],["l'","คำที่ขึ้นต้นด้วยสระ: l'acqua, l'insalata"]],
    examples: [["Vorrei un caffè.","ขอกาแฟหนึ่งแก้ว"],["Vorrei una birra.","ขอเบียร์หนึ่งแก้ว"],["Il conto, per favore.","ขอเช็กบิลด้วย"]],
    tips: ["ส่วนใหญ่คำที่ลงท้าย -o เป็นเพศชาย และคำที่ลงท้าย -a เป็นเพศหญิง ส่วนคำที่ลงท้าย -e ต้องจำเป็นคำๆ",
           "un = หนึ่ง ใช้กับคำเพศชาย ส่วน una ใช้กับคำเพศหญิง",
           "Vorrei… = ฉันอยากได้… เป็นวิธีสั่งของที่สุภาพที่สุด"]
  },
  games: ["parole","immagini","memory","duello","il-o-la","frasi"]
}
,{
  id: 4, name: "Al mercato", th: "ที่ตลาด", em: "🧺", color: "#a8e6a1",
  intro: "ซื้อผักผลไม้ ถามราคา บอกจำนวน และใช้คำพหูพจน์",
  vocab: [
    {art:"la",w:"mela",th:"แอปเปิล",en:"apple",em:"🍎"},
    {art:"la",w:"banana",th:"กล้วย",en:"banana",em:"🍌"},
    {art:"l'",w:"arancia",th:"ส้ม",en:"orange",em:"🍊"},
    {art:"la",w:"fragola",th:"สตรอว์เบอร์รี",en:"strawberry",em:"🍓"},
    {art:"l'",w:"uva",th:"องุ่น",en:"grapes",em:"🍇"},
    {art:"il",w:"limone",th:"มะนาว",en:"lemon",em:"🍋"},
    {art:"il",w:"pomodoro",th:"มะเขือเทศ",en:"tomato",em:"🍅"},
    {art:"la",w:"patata",th:"มันฝรั่ง",en:"potato",em:"🥔"},
    {art:"la",w:"carota",th:"แครอท",en:"carrot",em:"🥕"},
    {art:"la",w:"cipolla",th:"หัวหอม",en:"onion",em:"🧅"},
    {art:"l'",w:"aglio",th:"กระเทียม",en:"garlic",em:"🧄"},
    {art:"il",w:"peperone",th:"พริกหวาน",en:"bell pepper",em:"🫑"},
    {art:"la",w:"melanzana",th:"มะเขือม่วง",en:"eggplant",em:"🍆"},
    {art:"il",w:"fungo",th:"เห็ด",en:"mushroom",em:"🍄"},
    {art:"il",w:"mercato",th:"ตลาด",en:"market",em:"🏪"},
    {art:"il",w:"sacchetto",th:"ถุง",en:"bag",em:"🛍️"},
    {art:"il",w:"prezzo",th:"ราคา",en:"price",em:"🏷️"},
    {art:"il",w:"chilo",th:"กิโลกรัม",en:"kilo",em:"⚖️"},
    {art:"",w:"rosso",th:"สีแดง",en:"red",em:"🔴"},
    {art:"",w:"verde",th:"สีเขียว",en:"green",em:"🟢"},
    {art:"",w:"giallo",th:"สีเหลือง",en:"yellow",em:"🟡"}
  ],
  phrases: [
    {it:"Quanto costa?",th:"ราคาเท่าไหร่",en:"How much is it?"},
    {it:"Quanto costano le mele?",th:"แอปเปิลราคาเท่าไหร่",en:"How much are the apples?"},
    {it:"Vorrei un chilo di pomodori.",th:"ขอมะเขือเทศหนึ่งกิโล",en:"I'd like a kilo of tomatoes."},
    {it:"Sono tre euro.",th:"สามยูโร",en:"That's three euros."},
    {it:"Posso pagare con la carta?",th:"จ่ายด้วยบัตรได้ไหม",en:"Can I pay by card?"},
    {it:"Basta così, grazie.",th:"แค่นี้พอ ขอบคุณ",en:"That's all, thank you.",alt:["grazie basta così"]},
    {it:"Le fragole sono fresche?",th:"สตรอว์เบอร์รีสดไหม",en:"Are the strawberries fresh?"},
    {it:"Vorrei una mela rossa.",th:"ขอแอปเปิลสีแดงหนึ่งลูก",en:"I'd like a red apple."}
  ],
  grammar: {
    title: "พหูพจน์: หนึ่งชิ้น → หลายชิ้น",
    intro: "เวลามีหลายชิ้น ทั้งท้ายคำและคำนำหน้าจะเปลี่ยน",
    table: [["il pomodoro → i pomodori","-o เปลี่ยนเป็น -i"],["la mela → le mele","-a เปลี่ยนเป็น -e"],["il limone → i limoni","-e เปลี่ยนเป็น -i"],["l'arancia → le arance","l' เพศหญิงเปลี่ยนเป็น le"],["il fungo → i funghi","-go เติม h ให้เสียงเหมือนเดิม"]],
    examples: [["due mele","แอปเปิลสองลูก"],["tre pomodori","มะเขือเทศสามลูก"],["una mela rossa","แอปเปิลสีแดงหนึ่งลูก"]],
    tips: ["il เปลี่ยนเป็น i ส่วน la เปลี่ยนเป็น le",
           "คำบอกสีเปลี่ยนตามคำนามด้วย: pomodoro rosso, mela rossa, mele rosse แต่ verde ใช้ได้ทั้งสองเพศ: mela verde",
           "นับ 1–10: uno, due, tre, quattro, cinque, sei, sette, otto, nove, dieci"]
  },
  games: ["parole","immagini","memory","duello","il-o-la","frasi"]
},
{
  id: 5, name: "La casa", th: "บ้านและสัตว์เลี้ยง", em: "🏠", color: "#ffc58a",
  intro: "ห้องและของในบ้าน สัตว์เลี้ยง และบอกว่าอะไรอยู่ตรงไหน",
  vocab: [
    {art:"la",w:"casa",th:"บ้าน",en:"house",em:"🏠"},
    {art:"la",w:"porta",th:"ประตู",en:"door",em:"🚪"},
    {art:"la",w:"finestra",th:"หน้าต่าง",en:"window",em:"🪟"},
    {art:"la",w:"cucina",th:"ห้องครัว",en:"kitchen",em:"🍳"},
    {art:"il",w:"bagno",th:"ห้องน้ำ",en:"bathroom",em:"🚽"},
    {art:"il",w:"letto",th:"เตียง",en:"bed",em:"🛏️"},
    {art:"la",w:"sedia",th:"เก้าอี้",en:"chair",em:"🪑"},
    {art:"il",w:"divano",th:"โซฟา",en:"sofa",em:"🛋️"},
    {art:"la",w:"chiave",th:"กุญแจ",en:"key",em:"🔑"},
    {art:"la",w:"lampada",th:"โคมไฟ",en:"lamp",em:"💡"},
    {art:"l'",w:"orologio",th:"นาฬิกา",en:"clock",em:"🕰️"},
    {art:"il",w:"giardino",th:"สวน",en:"garden",em:"🌳"},
    {art:"il",w:"cane",th:"สุนัข",en:"dog",em:"🐶"},
    {art:"il",w:"gatto",th:"แมว",en:"cat",em:"🐱"},
    {art:"il",w:"pesce rosso",th:"ปลาทอง",en:"goldfish",em:"🐠"},
    {art:"l'",w:"uccello",th:"นก",en:"bird",em:"🐦"},
    {art:"il",w:"coniglio",th:"กระต่าย",en:"rabbit",em:"🐰"},
    {art:"il",w:"cavallo",th:"ม้า",en:"horse",em:"🐴"},
    {art:"la",w:"mucca",th:"วัว",en:"cow",em:"🐮"},
    {art:"il",w:"topo",th:"หนู",en:"mouse",em:"🐭"}
  ],
  phrases: [
    {it:"Dove abiti?",th:"คุณอยู่ที่ไหน",en:"Where do you live?"},
    {it:"Abito in una casa piccola.",th:"ฉันอยู่บ้านหลังเล็ก",en:"I live in a small house."},
    {it:"Il gatto è sul divano.",th:"แมวอยู่บนโซฟา",en:"The cat is on the sofa."},
    {it:"Ho un cane e due gatti.",th:"ฉันมีสุนัขหนึ่งตัวกับแมวสองตัว",en:"I have a dog and two cats."},
    {it:"La cucina è grande.",th:"ห้องครัวใหญ่",en:"The kitchen is big."},
    {it:"C'è un giardino?",th:"มีสวนไหม",en:"Is there a garden?"},
    {it:"Dov'è la chiave?",th:"กุญแจอยู่ที่ไหน",en:"Where is the key?"},
    {it:"Il cane dorme nel giardino.",th:"สุนัขนอนอยู่ในสวน",en:"The dog sleeps in the garden."}
  ],
  grammar: {
    title: "c'è / ci sono = มี และ nel / sul = ใน / บน",
    intro: "ใช้บอกว่ามีอะไรอยู่ที่ไหน และอยู่ในหรืออยู่บนอะไร",
    table: [["c'è","มี (สิ่งเดียว): C'è un gatto."],["ci sono","มี (หลายสิ่ง): Ci sono due gatti."],["in + il = nel","ใน: nel giardino"],["in + la = nella","ใน: nella cucina"],["su + il = sul","บน: sul divano"],["su + la = sulla","บน: sulla sedia"]],
    examples: [["C'è un cane nel giardino.","มีสุนัขอยู่ในสวน"],["Ci sono due sedie.","มีเก้าอี้สองตัว"],["La chiave è sul tavolo.","กุญแจอยู่บนโต๊ะ"]],
    tips: ["ho = ฉันมี (เป็นเจ้าของ) ส่วน c'è = มีอยู่ตรงนั้น: Ho un cane. ≠ C'è un cane.",
           "in กับ su รวมกับคำนำหน้าเป็นคำเดียว: in + il = nel, su + la = sulla",
           "Dove abiti? = คุณอยู่ที่ไหน ตอบว่า Abito a Bangkok. (เมืองใช้ a)"]
  },
  games: ["parole","immagini","memory","duello","il-o-la","frasi"]
},
{
  id: 6, name: "In viaggio", th: "เดินทาง", em: "✈️", color: "#c9b8ff",
  intro: "ยานพาหนะ ที่เที่ยว ซื้อตั๋ว ถามทาง และจองที่พัก",
  vocab: [
    {art:"il",w:"treno",th:"รถไฟ",en:"train",em:"🚆"},
    {art:"l'",w:"aereo",th:"เครื่องบิน",en:"airplane",em:"✈️"},
    {art:"la",w:"macchina",th:"รถยนต์",en:"car",em:"🚗"},
    {art:"l'",w:"autobus",th:"รถบัส",en:"bus",em:"🚌"},
    {art:"la",w:"bicicletta",th:"จักรยาน",en:"bicycle",em:"🚲"},
    {art:"la",w:"barca",th:"เรือ",en:"boat",em:"⛵"},
    {art:"la",w:"stazione",th:"สถานีรถไฟ",en:"station",em:"🚉"},
    {art:"l'",w:"aeroporto",th:"สนามบิน",en:"airport",em:"🛫"},
    {art:"il",w:"biglietto",th:"ตั๋ว",en:"ticket",em:"🎫"},
    {art:"la",w:"valigia",th:"กระเป๋าเดินทาง",en:"suitcase",em:"🧳"},
    {art:"la",w:"mappa",th:"แผนที่",en:"map",em:"🗺️"},
    {art:"l'",w:"albergo",th:"โรงแรม",en:"hotel",em:"🏨"},
    {art:"la",w:"spiaggia",th:"ชายหาด",en:"beach",em:"🏖️"},
    {art:"il",w:"mare",th:"ทะเล",en:"sea",em:"🌊"},
    {art:"la",w:"montagna",th:"ภูเขา",en:"mountain",em:"⛰️"},
    {art:"la",w:"città",th:"เมือง",en:"city",em:"🏙️"},
    {art:"il",w:"passaporto",th:"หนังสือเดินทาง",en:"passport",em:"🛂"},
    {art:"la",w:"strada",th:"ถนน",en:"road",em:"🛣️"},
    {art:"il",w:"museo",th:"พิพิธภัณฑ์",en:"museum",em:"🏛️"},
    {art:"la",w:"chiesa",th:"โบสถ์",en:"church",em:"⛪"}
  ],
  phrases: [
    {it:"Dov'è la stazione?",th:"สถานีรถไฟอยู่ที่ไหน",en:"Where is the station?"},
    {it:"Un biglietto per Roma, per favore.",th:"ขอตั๋วไปโรมหนึ่งใบ",en:"A ticket to Rome, please."},
    {it:"A che ora parte il treno?",th:"รถไฟออกกี่โมง",en:"What time does the train leave?"},
    {it:"Vorrei prenotare una camera.",th:"ฉันอยากจองห้องพัก",en:"I'd like to book a room."},
    {it:"Mi sono perso.",th:"ฉันหลงทาง",en:"I'm lost."},
    {it:"È lontano da qui?",th:"ไกลจากที่นี่ไหม",en:"Is it far from here?"},
    {it:"Andiamo al mare!",th:"ไปทะเลกันเถอะ!",en:"Let's go to the sea!"},
    {it:"Vado in Italia in aereo.",th:"ฉันไปอิตาลีโดยเครื่องบิน",en:"I'm going to Italy by plane."}
  ],
  grammar: {
    title: "andare = ไป และ a / in",
    intro: "ใช้บอกว่าจะไปไหน และไปด้วยอะไร",
    table: [["io vado","ฉันไป"],["tu vai","เธอไป"],["lui / lei va","เขาไป"],["noi andiamo","เราไป"],["voi andate","พวกเธอไป"],["loro vanno","พวกเขาไป"]],
    examples: [["Vado a Roma.","ฉันไปโรม"],["Vado in Italia.","ฉันไปอิตาลี"],["Andiamo in treno.","เราไปโดยรถไฟ"]],
    tips: ["ไปเมืองใช้ a: Vado a Milano ส่วนไปประเทศใช้ in: Vado in Thailandia",
           "ไปด้วยพาหนะใช้ in: in treno, in macchina, in aereo แต่เดินไปใช้ a piedi",
           "Andiamo! = ไปกันเถอะ ใช้ชวนคนอื่นได้ทุกสถานการณ์"]
  },
  games: ["parole","immagini","memory","duello","il-o-la","frasi"]
}
,{
  id: 7, name: "Che ore sono?", th: "เวลาและวันในสัปดาห์", em: "⏰", color: "#ffe08a",
  intro: "ถามและบอกเวลา วันในสัปดาห์ และนัดเจอกัน",
  vocab: [
    {art:"il",w:"lunedì",th:"วันจันทร์",en:"Monday",em:"🟡"},
    {art:"il",w:"martedì",th:"วันอังคาร",en:"Tuesday",em:"🩷"},
    {art:"il",w:"mercoledì",th:"วันพุธ",en:"Wednesday",em:"🟢"},
    {art:"il",w:"giovedì",th:"วันพฤหัสบดี",en:"Thursday",em:"🟠"},
    {art:"il",w:"venerdì",th:"วันศุกร์",en:"Friday",em:"🔵"},
    {art:"il",w:"sabato",th:"วันเสาร์",en:"Saturday",em:"🟣"},
    {art:"la",w:"domenica",th:"วันอาทิตย์",en:"Sunday",em:"🔴"},
    {art:"l'",w:"ora",th:"ชั่วโมง",en:"hour",em:"⏳"},
    {art:"il",w:"minuto",th:"นาที",en:"minute",em:"⏱️"},
    {art:"il",w:"giorno",th:"วัน",en:"day",em:"☀️"},
    {art:"la",w:"settimana",th:"สัปดาห์",en:"week",em:"📅"},
    {art:"il",w:"mese",th:"เดือน",en:"month",em:"🗓️"},
    {art:"l'",w:"anno",th:"ปี",en:"year",em:"🎆"},
    {art:"la",w:"mattina",th:"ตอนเช้า",en:"morning",em:"🌅"},
    {art:"il",w:"pomeriggio",th:"ตอนบ่าย",en:"afternoon",em:"🌤️"},
    {art:"la",w:"sera",th:"ตอนเย็น",en:"evening",em:"🌆"},
    {art:"la",w:"notte",th:"กลางคืน",en:"night",em:"🌙"},
    {art:"",w:"oggi",th:"วันนี้",en:"today",em:"📍"},
    {art:"",w:"domani",th:"พรุ่งนี้",en:"tomorrow",em:"⏭️"},
    {art:"",w:"ieri",th:"เมื่อวาน",en:"yesterday",em:"⏮️"}
  ],
  phrases: [
    {it:"Che ore sono?",th:"กี่โมงแล้ว",en:"What time is it?"},
    {it:"Sono le tre.",th:"สามโมงแล้ว",en:"It's three o'clock."},
    {it:"Sono le otto e mezza.",th:"แปดโมงครึ่ง",en:"It's half past eight."},
    {it:"Che giorno è oggi?",th:"วันนี้วันอะไร",en:"What day is it today?"},
    {it:"Oggi è lunedì.",th:"วันนี้วันจันทร์",en:"Today is Monday."},
    {it:"Ci vediamo sabato.",th:"เจอกันวันเสาร์",en:"See you on Saturday."},
    {it:"A che ora apre il museo?",th:"พิพิธภัณฑ์เปิดกี่โมง",en:"What time does the museum open?"},
    {it:"Lavoro dal lunedì al venerdì.",th:"ฉันทำงานวันจันทร์ถึงวันศุกร์",en:"I work from Monday to Friday."},
    {it:"Domani mattina vado al mercato.",th:"พรุ่งนี้เช้าฉันจะไปตลาด",en:"Tomorrow morning I'm going to the market.",alt:["vado al mercato domani mattina"]}
  ],
  grammar: {
    title: "บอกเวลา: Che ore sono?",
    intro: "หนึ่งนาฬิกาใช้ È l'una ส่วนชั่วโมงอื่นใช้ Sono le… แล้วเติมนาที",
    table: [["Che ore sono?","กี่โมงแล้ว"],["È l'una.","หนึ่งนาฬิกา (ใช้รูปเอกพจน์)"],["Sono le due / le tre","สองโมง / สามโมง (ใช้รูปพหูพจน์)"],["e un quarto","และสิบห้านาที"],["e mezza","ครึ่ง (สามสิบนาที)"],["meno un quarto","อีกสิบห้านาทีจะถึง…"],["a mezzogiorno","ตอนเที่ยงวัน"],["a mezzanotte","ตอนเที่ยงคืน"]],
    examples: [["Sono le otto e mezza.","แปดโมงครึ่ง"],["Sono le cinque meno un quarto.","สี่โมงสี่สิบห้า (อีก 15 นาทีห้าโมง)"],["Ci vediamo alle sette.","เจอกันตอนเจ็ดโมง"]],
    tips: ["บอกว่าทำอะไร “ตอนกี่โมง” ใช้ alle: alle tre = ตอนสามโมง ยกเว้นหนึ่งนาฬิกาใช้ all'una",
           "คนอิตาลีใช้ระบบ 24 ชั่วโมงบ่อย: Sono le quindici = บ่ายสามโมง",
           "วันในสัปดาห์เป็นเพศชายทั้งหมด ยกเว้น la domenica และเขียนด้วยตัวพิมพ์เล็ก",
           "lunedì = วันจันทร์นี้ ส่วน il lunedì = ทุกวันจันทร์",
           "สีของการ์ดวันเป็นสีประจำวันแบบไทย: จันทร์เหลือง อังคารชมพู พุธเขียว ช่วยให้จำง่ายขึ้น"]
  },
  games: ["parole","immagini","memory","duello","il-o-la","frasi"]
}

,{
  id: 8, name: "I vestiti", th: "เสื้อผ้าและการช้อปปิ้ง", em: "👗", color: "#f7b6d2",
  intro: "เรียกเสื้อผ้าและเครื่องแต่งกาย ถามไซซ์ ขอลองใส่ และบอกว่าชอบอะไร",
  vocab: [
    {"art":"la","w":"maglietta","th":"เสื้อยืด","en":"T-shirt","em":"👕"},
    {"art":"la","w":"camicia","th":"เสื้อเชิ้ต","en":"shirt","em":"👔"},
    {"art":"i","w":"pantaloni","th":"กางเกงขายาว","en":"trousers","em":"👖"},
    {"art":"i","w":"pantaloncini","th":"กางเกงขาสั้น","en":"shorts","em":"🩳"},
    {"art":"il","w":"vestito","th":"ชุดเดรส","en":"dress","em":"👗"},
    {"art":"la","w":"giacca","th":"แจ็กเก็ต","en":"jacket","em":"🧥"},
    {"art":"la","w":"scarpa","th":"รองเท้า","en":"shoe","em":"👞"},
    {"art":"la","w":"scarpa da ginnastica","th":"รองเท้าผ้าใบ","en":"sneaker","em":"👟"},
    {"art":"lo","w":"stivale","th":"รองเท้าบูท","en":"boot","em":"👢"},
    {"art":"il","w":"sandalo","th":"รองเท้าแตะรัดส้น","en":"sandal","em":"👡"},
    {"art":"il","w":"cappello","th":"หมวก","en":"hat","em":"👒"},
    {"art":"il","w":"berretto","th":"หมวกแก๊ป","en":"cap","em":"🧢"},
    {"art":"la","w":"sciarpa","th":"ผ้าพันคอ","en":"scarf","em":"🧣"},
    {"art":"il","w":"guanto","th":"ถุงมือ","en":"glove","em":"🧤"},
    {"art":"il","w":"calzino","th":"ถุงเท้า","en":"sock","em":"🧦"},
    {"art":"la","w":"borsa","th":"กระเป๋าถือ","en":"handbag","em":"👜"},
    {"art":"lo","w":"zaino","th":"กระเป๋าเป้","en":"backpack","em":"🎒"},
    {"art":"gli","w":"occhiali","th":"แว่นตา","en":"glasses","em":"👓"},
    {"art":"gli","w":"occhiali da sole","th":"แว่นกันแดด","en":"sunglasses","em":"🕶️"},
    {"art":"il","w":"costume da bagno","th":"ชุดว่ายน้ำ","en":"swimsuit","em":"🩱"},
    {"art":"il","w":"bikini","th":"บิกินี","en":"bikini","em":"👙"},
    {"art":"l'","w":"anello","th":"แหวน","en":"ring","em":"💍"}
  ],
  phrases: [
    {it:"Posso provare questa giacca?",th:"ขอลองแจ็กเก็ตตัวนี้ได้ไหม",en:"Can I try on this jacket?"},
    {it:"Che taglia porti?",th:"คุณใส่ไซซ์อะไร",en:"What size do you wear?"},
    {it:"Porto la taglia M.",th:"ฉันใส่ไซซ์ M",en:"I wear size M."},
    {it:"Quanto costa questa maglietta?",th:"เสื้อยืดตัวนี้ราคาเท่าไหร่",en:"How much is this T-shirt?"},
    {it:"È troppo grande.",th:"ใหญ่เกินไป",en:"It's too big."},
    {it:"Avete una taglia più piccola?",th:"มีไซซ์เล็กกว่านี้ไหม",en:"Do you have a smaller size?"},
    {it:"Mi piace questo vestito.",th:"ฉันชอบชุดนี้",en:"I like this dress."},
    {it:"Dov'è il camerino?",th:"ห้องลองเสื้ออยู่ที่ไหน",en:"Where is the fitting room?"},
    {it:"Mi piacciono queste scarpe.",th:"ฉันชอบรองเท้าคู่นี้",en:"I like these shoes."}
  ],
  grammar: {
    title: "lo / gli และ questo = อันนี้",
    intro: "คำนำหน้าเพศชายบางคำใช้ lo และคำว่า “อันนี้” เปลี่ยนตามเพศกับจำนวน",
    table: [["lo zaino → gli zaini","lo ใช้กับคำเพศชายที่ขึ้นต้นด้วย z หรือ s + พยัญชนะ พหูพจน์ใช้ gli"],["lo stivale → gli stivali","รองเท้าบูท → รองเท้าบูทหลายคู่"],["questo cappello","หมวกใบนี้ (เพศชาย)"],["questa borsa","กระเป๋าใบนี้ (เพศหญิง)"],["questi pantaloni","กางเกงตัวนี้ (พหูพจน์ เพศชาย)"],["queste scarpe","รองเท้าคู่นี้ (พหูพจน์ เพศหญิง)"]],
    examples: [["Questa borsa è bella.","กระเป๋าใบนี้สวย"],["Mi piace la giacca.","ฉันชอบแจ็กเก็ต"],["Mi piacciono le scarpe.","ฉันชอบรองเท้า"]],
    tips: ["บางคำเป็นพหูพจน์เสมอ แม้จะมีชิ้นเดียว: i pantaloni (กางเกง), gli occhiali (แว่นตา)",
           "ชอบสิ่งเดียวใช้ Mi piace ส่วนชอบหลายสิ่งใช้ Mi piacciono",
           "ไซซ์เสื้อผ้าใช้ taglia ส่วนเบอร์รองเท้าใช้ numero: Porto il numero 38.",
           "portare แปลว่า “ใส่” ได้ด้วย: Porto gli occhiali = ฉันใส่แว่น"]
  },
  games: ["parole","immagini","memory","duello","il-o-la","frasi"]
}

,{
  id: 9, name: "Le pulizie", th: "ทำความสะอาดบ้าน", em: "🧹", color: "#b8f0e6",
  intro: "ของใช้ทำความสะอาด งานบ้านที่ทำทุกวัน และการแบ่งงานบ้านกัน",
  vocab: [
    {"art":"la","w":"scopa","th":"ไม้กวาด","en":"broom","em":"🧹"},
    {"art":"il","w":"secchio","th":"ถังน้ำ","en":"bucket","em":"🪣"},
    {"art":"la","w":"spugna","th":"ฟองน้ำ","en":"sponge","em":"🧽"},
    {"art":"il","w":"sapone","th":"สบู่","en":"soap","em":"🧼"},
    {"art":"il","w":"detersivo","th":"น้ำยาทำความสะอาด","en":"detergent","em":"🧴"},
    {"art":"la","w":"spazzatura","th":"ขยะ","en":"rubbish","em":"🗑️"},
    {"art":"il","w":"guanto di gomma","th":"ถุงมือยาง","en":"rubber glove","em":"🧤"},
    {"art":"il","w":"lavandino","th":"อ่างล้างจาน","en":"sink","em":"🚰"},
    {"art":"il","w":"water","th":"ชักโครก","en":"toilet","em":"🚽"},
    {"art":"la","w":"polvere","th":"ฝุ่น","en":"dust","em":"💨"},
    {"art":"","w":"lavare i piatti","th":"ล้างจาน","en":"to wash the dishes","em":"🍽️"},
    {"art":"","w":"fare il letto","th":"ปูที่นอน","en":"to make the bed","em":"🛏️"},
    {"art":"","w":"buttare la spazzatura","th":"ทิ้งขยะ","en":"to take out the rubbish","em":"🚮"},
    {"art":"","w":"fare il bucato","th":"ซักผ้า","en":"to do the laundry","em":"🧺"},
    {"art":"","w":"stirare","th":"รีดผ้า","en":"to iron","em":"👔"},
    {"art":"","w":"spolverare","th":"ปัดฝุ่น","en":"to dust","em":"🪶"},
    {"art":"","w":"annaffiare le piante","th":"รดน้ำต้นไม้","en":"to water the plants","em":"🪴"},
    {"art":"","w":"pulire","th":"ทำความสะอาด","en":"to clean","em":"✨"}
  ],
  phrases: [
    {it:"Oggi faccio le pulizie.",th:"วันนี้ฉันทำความสะอาดบ้าน",en:"Today I'm cleaning the house.",alt:["faccio le pulizie oggi"]},
    {it:"Chi lava i piatti?",th:"ใครล้างจาน",en:"Who washes the dishes?"},
    {it:"Lavo i piatti dopo cena.",th:"ฉันล้างจานหลังมื้อเย็น",en:"I wash the dishes after dinner."},
    {it:"Butti tu la spazzatura?",th:"เธอเอาขยะไปทิ้งได้ไหม",en:"Will you take out the rubbish?"},
    {it:"Dov'è la scopa?",th:"ไม้กวาดอยู่ที่ไหน",en:"Where is the broom?"},
    {it:"Il bagno è pulito.",th:"ห้องน้ำสะอาดแล้ว",en:"The bathroom is clean."},
    {it:"La cucina è sporca.",th:"ห้องครัวสกปรก",en:"The kitchen is dirty."},
    {it:"Faccio il bucato il sabato.",th:"ฉันซักผ้าทุกวันเสาร์",en:"I do the laundry on Saturdays.",alt:["il sabato faccio il bucato"]},
    {it:"Mi aiuti a pulire?",th:"ช่วยฉันทำความสะอาดหน่อยได้ไหม",en:"Can you help me clean?"}
  ],
  grammar: {
    title: "ผันกริยา lavare (ล้าง) และ fare (ทำ)",
    intro: "lavare เป็นกริยาแบบปกติที่ลงท้าย -are ส่วน fare ผันไม่ตามกฎ แต่ใช้กับงานบ้านบ่อยมาก",
    table: [["io lavo · faccio","ฉันล้าง · ฉันทำ"],["tu lavi · fai","เธอล้าง · เธอทำ"],["lui / lei lava · fa","เขาล้าง · เขาทำ"],["noi laviamo · facciamo","เราล้าง · เราทำ"],["voi lavate · fate","พวกเธอล้าง · พวกเธอทำ"],["loro lavano · fanno","พวกเขาล้าง · พวกเขาทำ"]],
    examples: [["Lavo i piatti.","ฉันล้างจาน"],["Facciamo le pulizie insieme.","เราทำความสะอาดบ้านด้วยกัน"],["Il bagno è pulito.","ห้องน้ำสะอาดแล้ว"]],
    tips: ["กริยาที่ลงท้าย -are ส่วนใหญ่ผันแบบเดียวกับ lavare เช่น stirare → io stiro, buttare → io butto",
           "pulire ลงท้าย -ire และผันว่า io pulisco, tu pulisci, lui / lei pulisce",
           "งานบ้านหลายอย่างใช้ fare: fare il letto, fare il bucato, fare le pulizie",
           "pulito = สะอาด ส่วน sporco = สกปรก และเปลี่ยนตามเพศ: il bagno è sporco, la cucina è sporca"]
  },
  games: ["parole","immagini","memory","duello","il-o-la","frasi"]
},
{
  id: 10, name: "La mia giornata", th: "กิจวัตรประจำวัน", em: "🌞", color: "#d9f2a6",
  intro: "เล่าว่าแต่ละวันทำอะไรบ้าง ตั้งแต่ตื่นนอนจนเข้านอน",
  vocab: [
    {"art":"","w":"svegliarsi","th":"ตื่นนอน","en":"to wake up","em":"⏰"},
    {"art":"","w":"alzarsi","th":"ลุกจากเตียง","en":"to get up","em":"🛏️"},
    {"art":"","w":"fare la doccia","th":"อาบน้ำ","en":"to take a shower","em":"🚿"},
    {"art":"","w":"lavarsi i denti","th":"แปรงฟัน","en":"to brush your teeth","em":"🪥"},
    {"art":"","w":"vestirsi","th":"แต่งตัว","en":"to get dressed","em":"👕"},
    {"art":"","w":"pettinarsi","th":"หวีผม","en":"to comb your hair","em":"💇"},
    {"art":"","w":"truccarsi","th":"แต่งหน้า","en":"to put on make-up","em":"💄"},
    {"art":"","w":"fare colazione","th":"กินข้าวเช้า","en":"to have breakfast","em":"🥐"},
    {"art":"","w":"bere il caffè","th":"ดื่มกาแฟ","en":"to drink coffee","em":"☕"},
    {"art":"","w":"andare al lavoro","th":"ไปทำงาน","en":"to go to work","em":"💼"},
    {"art":"","w":"lavorare","th":"ทำงาน","en":"to work","em":"💻"},
    {"art":"","w":"pranzare","th":"กินข้าวกลางวัน","en":"to have lunch","em":"🍝"},
    {"art":"","w":"tornare a casa","th":"กลับบ้าน","en":"to go home","em":"🏠"},
    {"art":"","w":"cucinare","th":"ทำอาหาร","en":"to cook","em":"🍳"},
    {"art":"","w":"cenare","th":"กินข้าวเย็น","en":"to have dinner","em":"🍽️"},
    {"art":"","w":"guardare la TV","th":"ดูทีวี","en":"to watch TV","em":"📺"},
    {"art":"","w":"leggere un libro","th":"อ่านหนังสือ","en":"to read a book","em":"📖"},
    {"art":"","w":"fare sport","th":"ออกกำลังกาย","en":"to exercise","em":"🏃"},
    {"art":"","w":"andare a letto","th":"เข้านอน","en":"to go to bed","em":"🌙"},
    {"art":"","w":"dormire","th":"นอนหลับ","en":"to sleep","em":"😴"}
  ],
  phrases: [
    {it:"Mi sveglio alle sette.",th:"ฉันตื่นตอนเจ็ดโมง",en:"I wake up at seven."},
    {it:"Faccio la doccia la mattina.",th:"ฉันอาบน้ำตอนเช้า",en:"I take a shower in the morning.",alt:["la mattina faccio la doccia"]},
    {it:"Mi lavo i denti.",th:"ฉันแปรงฟัน",en:"I brush my teeth."},
    {it:"Faccio colazione con un caffè.",th:"ฉันกินข้าวเช้ากับกาแฟหนึ่งแก้ว",en:"I have breakfast with a coffee."},
    {it:"Vado al lavoro in autobus.",th:"ฉันไปทำงานด้วยรถบัส",en:"I go to work by bus.",alt:["vado in autobus al lavoro"]},
    {it:"Torno a casa alle sei.",th:"ฉันกลับบ้านตอนหกโมงเย็น",en:"I get home at six."},
    {it:"La sera guardo la TV.",th:"ตอนเย็นฉันดูทีวี",en:"In the evening I watch TV.",alt:["guardo la tv la sera"]},
    {it:"Vado a letto alle undici.",th:"ฉันเข้านอนตอนห้าทุ่ม",en:"I go to bed at eleven."},
    {it:"A che ora ti svegli?",th:"เธอตื่นกี่โมง",en:"What time do you wake up?"}
  ],
  grammar: {
    title: "กริยาที่ทำกับตัวเอง: svegliarsi",
    intro: "กริยาที่ลงท้าย -si คือทำกับตัวเอง เช่น ตื่น แต่งตัว แปรงฟัน ต้องมี mi / ti / si นำหน้า",
    table: [["io mi sveglio","ฉันตื่น"],["tu ti svegli","เธอตื่น"],["lui / lei si sveglia","เขาตื่น"],["noi ci svegliamo","เราตื่น"],["voi vi svegliate","พวกเธอตื่น"],["loro si svegliano","พวกเขาตื่น"]],
    examples: [["Mi vesto in cinque minuti.","ฉันแต่งตัวเสร็จในห้านาที"],["Ti lavi i denti?","เธอแปรงฟันหรือยัง"],["Ci alziamo presto.","เราตื่นเช้า"]],
    tips: ["lavare = ล้างของ ส่วน lavarsi = ล้างตัวเอง: Lavo i piatti. / Mi lavo le mani.",
           "บอกเวลาที่ทำใช้ alle: alle sette = ตอนเจ็ดโมง (ทบทวน Unit 7)",
           "ส่วนของร่างกายใช้ il / i แทนคำว่า “ของฉัน”: Mi lavo i denti. ไม่ใช่ i miei denti",
           "la mattina, il pomeriggio, la sera ใช้บอกว่าทำตอนไหนของวัน"]
  },
  games: ["parole","immagini","memory","duello","frasi"]
}
];

window.PM_GAMES = {
  "parole":   {name:"Parole",   th:"จับคู่คำศัพท์", em:"🔤"},
  "immagini": {name:"Immagini", th:"จับคู่รูปภาพ",  em:"🖼️"},
  "memory":   {name:"Memory",   th:"เปิดไพ่จำคู่",  em:"🃏"},
  "duello":   {name:"Patt vs Matt", th:"แข่งกัน 2 คน", em:"⚔️"},
  "il-o-la":  {name:"il o la?", th:"ทายเพศคำ",     em:"↔️"},
  "frasi":    {name:"Frasi",    th:"เรียงประโยค",   em:"🧩"}
};

// ใช้ร่วมกันทุกหน้า
window.PM = {
  full: v => v.art ? (v.art === "l'" ? "l'" + v.w : v.art + " " + v.w) : v.w,
  unitFromHash: () => { const m = location.hash.match(/^#u(\d+)$/); return m ? window.PM_UNITS.find(u => u.id === Number(m[1])) || null : null; },
  progress: () => { try { return JSON.parse(localStorage.getItem("pm-progress") || "{}"); } catch (e) { return {}; } },
  save: p => { try { localStorage.setItem("pm-progress", JSON.stringify(p)); } catch (e) {} },
  // LOCK: true = ต้องผ่าน Unit ก่อนหน้าถึงจะเปิด Unit ถัดไป · false = เปิดทุก Unit (โหมดตรวจเนื้อหา)
  LOCK: false,
  unlocked: id => !window.PM.LOCK || id === 1 || !!(window.PM.progress()[id - 1] || {}).passed,
  PASS: 0.8
};
