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
,{
  id: 11, name: "In cucina", th: "ห้องครัว", em: "🍳", color: "#ffd1b3",
  intro: "ของใช้ในครัว วัตถุดิบ และคำสั่งง่ายๆ ตอนทำอาหารด้วยกัน",
  vocab: [
    {"art":"il","w":"frigorifero","th":"ตู้เย็น","en":"fridge","em":"🧊"},
    {"art":"il","w":"fornello","th":"เตา","en":"stove","em":"🔥"},
    {"art":"il","w":"bollitore","th":"กาต้มน้ำ","en":"kettle","em":"🫖"},
    {"art":"la","w":"pentola","th":"หม้อ","en":"pot","em":"🍲"},
    {"art":"la","w":"padella","th":"กระทะ","en":"frying pan","em":"🍳"},
    {"art":"il","w":"coltello","th":"มีด","en":"knife","em":"🔪"},
    {"art":"il","w":"tagliere","th":"เขียง","en":"cutting board","em":"🪵"},
    {"art":"il","w":"mestolo","th":"ทัพพี","en":"ladle","em":"🥄"},
    {"art":"la","w":"bilancia","th":"ตาชั่ง","en":"scale","em":"⚖️"},
    {"art":"il","w":"barattolo","th":"โหล","en":"jar","em":"🫙"},
    {"art":"la","w":"ricetta","th":"สูตรอาหาร","en":"recipe","em":"📝"},
    {"art":"il","w":"sale","th":"เกลือ","en":"salt","em":"🧂"},
    {"art":"l'","w":"olio","th":"น้ำมัน","en":"oil","em":"🫗"},
    {"art":"la","w":"farina","th":"แป้ง","en":"flour","em":"🌾"},
    {"art":"","w":"tagliare","th":"หั่น","en":"to cut","em":"✂️"},
    {"art":"","w":"friggere","th":"ทอด","en":"to fry","em":"🍟"},
    {"art":"","w":"bollire","th":"ต้ม","en":"to boil","em":"♨️"},
    {"art":"","w":"assaggiare","th":"ชิม","en":"to taste","em":"😋"}
  ],
  phrases: [
    {it:"Che cosa cuciniamo stasera?",th:"คืนนี้เราทำอะไรกินดี",en:"What shall we cook tonight?"},
    {it:"L'acqua bolle.",th:"น้ำเดือดแล้ว",en:"The water is boiling."},
    {it:"Taglia le cipolle, per favore.",th:"ช่วยหั่นหัวหอมหน่อย",en:"Cut the onions, please.",alt:["per favore taglia le cipolle"]},
    {it:"Il latte è nel frigorifero.",th:"นมอยู่ในตู้เย็น",en:"The milk is in the fridge."},
    {it:"Assaggia la salsa!",th:"ชิมซอสดูสิ!",en:"Taste the sauce!"},
    {it:"Manca il sale.",th:"ยังขาดเกลือ",en:"It needs salt."},
    {it:"Accendi il fornello.",th:"เปิดเตาหน่อย",en:"Turn on the stove."},
    {it:"Mi passi la padella?",th:"ส่งกระทะให้หน่อยได้ไหม",en:"Can you pass me the pan?"},
    {it:"La cena è pronta!",th:"อาหารเย็นพร้อมแล้ว!",en:"Dinner is ready!"}
  ],
  grammar: {
    title: "คำสั่งแบบเป็นกันเอง: Taglia! Assaggia!",
    intro: "เวลาบอกให้คนสนิททำอะไร ใช้รูปคำสั่ง กริยา -are ลงท้าย -a ส่วน -ere / -ire ลงท้าย -i",
    table: [["tagliare → taglia!", "หั่นสิ"], ["mescolare → mescola!", "คนสิ"], ["assaggiare → assaggia!", "ชิมสิ"], ["accendere → accendi!", "เปิด (เตา) สิ"], ["spegnere → spegni!", "ปิด (เตา) สิ"], ["aprire → apri!", "เปิด (ประตูตู้เย็น) สิ"]],
    examples: [["Assaggia la pasta!", "ชิมพาสต้าดูสิ!"], ["Spegni il fornello.", "ปิดเตาด้วย"], ["Mi passi il sale?", "ส่งเกลือให้หน่อยได้ไหม"]],
    tips: ["เติม per favore ท้ายประโยคให้สุภาพขึ้น: Taglia il pane, per favore.", "ถามว่า Mi passi…? (ส่ง…ให้หน่อยได้ไหม) นุ่มนวลกว่าการสั่งตรงๆ", "รูปคำสั่งนี้ใช้กับคนที่สนิท ถ้าเป็นคนแปลกหน้าหรือผู้ใหญ่ ใช้ Vorrei… หรือ Potrebbe…? แทน"]
  },
  games: ["parole", "immagini", "memory", "duello", "il-o-la", "frasi"]
},
{
  id: 12, name: "Come ti senti?", th: "อารมณ์ความรู้สึก", em: "😊", color: "#ffe3f1",
  intro: "บอกความรู้สึกของตัวเอง ถามคนอื่นว่ารู้สึกยังไง และพูดว่าหิว ง่วง กลัว",
  vocab: [
    {"art":"","w":"felice","th":"มีความสุข","en":"happy","em":"😊"},
    {"art":"","w":"triste","th":"เศร้า","en":"sad","em":"😢"},
    {"art":"","w":"arrabbiato","th":"โกรธ","en":"angry","em":"😠"},
    {"art":"","w":"stanco","th":"เหนื่อย","en":"tired","em":"😩"},
    {"art":"","w":"annoiato","th":"เบื่อ","en":"bored","em":"😑"},
    {"art":"","w":"sorpreso","th":"ประหลาดใจ","en":"surprised","em":"😲"},
    {"art":"","w":"spaventato","th":"กลัว","en":"scared","em":"😨"},
    {"art":"","w":"nervoso","th":"ประหม่า","en":"nervous","em":"😬"},
    {"art":"","w":"innamorato","th":"ตกหลุมรัก","en":"in love","em":"😍"},
    {"art":"","w":"calmo","th":"สงบ","en":"calm","em":"😌"},
    {"art":"","w":"geloso","th":"หึง","en":"jealous","em":"😒"},
    {"art":"","w":"emozionato","th":"ตื่นเต้น","en":"excited","em":"🤩"},
    {"art":"","w":"malato","th":"ไม่สบาย","en":"ill","em":"🤒"},
    {"art":"","w":"avere fame","th":"หิว","en":"to be hungry","em":"🤤"},
    {"art":"","w":"avere sete","th":"กระหายน้ำ","en":"to be thirsty","em":"💧"},
    {"art":"","w":"avere sonno","th":"ง่วง","en":"to be sleepy","em":"😴"},
    {"art":"","w":"ridere","th":"หัวเราะ","en":"to laugh","em":"😂"},
    {"art":"","w":"piangere","th":"ร้องไห้","en":"to cry","em":"😭"}
  ],
  phrases: [
    {it:"Come ti senti?",th:"เธอรู้สึกยังไงบ้าง",en:"How do you feel?"},
    {it:"Sono molto felice.",th:"ฉันมีความสุขมาก",en:"I'm very happy."},
    {it:"Oggi sono stanca.",th:"วันนี้ฉันเหนื่อย (ผู้หญิงพูด)",en:"I'm tired today.",alt:["sono stanca oggi"]},
    {it:"Perché sei triste?",th:"ทำไมเธอเศร้า",en:"Why are you sad?"},
    {it:"Ho fame!",th:"ฉันหิว!",en:"I'm hungry!"},
    {it:"Ho sonno.",th:"ฉันง่วง",en:"I'm sleepy."},
    {it:"Non essere arrabbiato.",th:"อย่าโกรธเลยนะ",en:"Don't be angry."},
    {it:"Sono emozionata per il viaggio.",th:"ฉันตื่นเต้นกับการเดินทาง (ผู้หญิงพูด)",en:"I'm excited about the trip."},
    {it:"Sono innamorato di te.",th:"ฉันตกหลุมรักเธอ (ผู้ชายพูด)",en:"I'm in love with you."}
  ],
  grammar: {
    title: "คำบอกความรู้สึกเปลี่ยนตามเพศ",
    intro: "คำที่ลงท้าย -o เปลี่ยนเป็น -a เมื่อผู้หญิงพูดถึงตัวเอง ส่วนคำที่ลงท้าย -e ใช้ได้ทั้งสองเพศ",
    table: [["stanco → stanca", "เหนื่อย (ชาย → หญิง)"], ["arrabbiato → arrabbiata", "โกรธ"], ["innamorato → innamorata", "ตกหลุมรัก"], ["felice · triste", "ใช้ได้ทั้งชายและหญิง"], ["stanchi · stanche", "เหนื่อย (หลายคน ชาย · หญิง)"]],
    examples: [["Patt è stanca.", "แพทเหนื่อย"], ["Matt è stanco.", "แมตเหนื่อย"], ["Siamo felici.", "เรามีความสุข"]],
    tips: ["หิว กระหาย ง่วง กลัว ใช้ avere ไม่ใช่ essere: Ho fame, Ho sete, Ho sonno, Ho paura", "ถามความรู้สึกแบบสุภาพใช้ Come si sente? ส่วนกับเพื่อนใช้ Come ti senti?", "ใส่ molto ข้างหน้าเพื่อเพิ่มน้ำหนัก: molto felice = มีความสุขมาก"]
  },
  games: ["parole", "immagini", "memory", "duello", "frasi"]
},
{
  id: 13, name: "Il corpo", th: "ร่างกายและสุขภาพ", em: "💪", color: "#cfe8ff",
  intro: "ชื่อส่วนต่างๆ ของร่างกาย บอกว่าเจ็บตรงไหน และไปหาหมอ",
  vocab: [
    {"art":"la","w":"testa","th":"หัว","en":"head","em":"🗣️"},
    {"art":"l'","w":"occhio","th":"ตา","en":"eye","em":"👁️"},
    {"art":"l'","w":"orecchio","th":"หู","en":"ear","em":"👂"},
    {"art":"il","w":"naso","th":"จมูก","en":"nose","em":"👃"},
    {"art":"la","w":"bocca","th":"ปาก","en":"mouth","em":"👄"},
    {"art":"il","w":"dente","th":"ฟัน","en":"tooth","em":"🦷"},
    {"art":"la","w":"lingua","th":"ลิ้น","en":"tongue","em":"👅"},
    {"art":"la","w":"mano","th":"มือ","en":"hand","em":"✋"},
    {"art":"il","w":"dito","th":"นิ้ว","en":"finger","em":"☝️"},
    {"art":"il","w":"braccio","th":"แขน","en":"arm","em":"💪"},
    {"art":"la","w":"gamba","th":"ขา","en":"leg","em":"🦵"},
    {"art":"il","w":"piede","th":"เท้า","en":"foot","em":"🦶"},
    {"art":"il","w":"cuore","th":"หัวใจ","en":"heart","em":"🫀"},
    {"art":"il","w":"cervello","th":"สมอง","en":"brain","em":"🧠"},
    {"art":"l'","w":"osso","th":"กระดูก","en":"bone","em":"🦴"},
    {"art":"i","w":"capelli","th":"ผม","en":"hair","em":"💇"},
    {"art":"la","w":"faccia","th":"ใบหน้า","en":"face","em":"🙂"}
  ],
  phrases: [
    {it:"Mi fa male la testa.",th:"ฉันปวดหัว",en:"I have a headache."},
    {it:"Mi fa male la pancia.",th:"ฉันปวดท้อง",en:"I have a stomach ache."},
    {it:"Mi fanno male i piedi.",th:"ฉันปวดเท้า",en:"My feet hurt."},
    {it:"Ho la febbre.",th:"ฉันมีไข้",en:"I have a fever."},
    {it:"Devo andare dal medico.",th:"ฉันต้องไปหาหมอ",en:"I need to go to the doctor."},
    {it:"Dov'è la farmacia?",th:"ร้านขายยาอยู่ที่ไหน",en:"Where is the pharmacy?"},
    {it:"Lavati le mani!",th:"ไปล้างมือ!",en:"Wash your hands!"},
    {it:"Ho gli occhi castani.",th:"ฉันมีตาสีน้ำตาล",en:"I have brown eyes."}
  ],
  grammar: {
    title: "Mi fa male… = ฉันเจ็บ / ปวด…",
    intro: "ใช้ fa กับส่วนของร่างกายสิ่งเดียว และ fanno กับหลายสิ่ง ส่วนพหูพจน์ของร่างกายหลายคำเปลี่ยนแบบพิเศษ",
    table: [["Mi fa male la testa.", "ปวดหัว (สิ่งเดียว ใช้ fa)"], ["Mi fanno male i piedi.", "ปวดเท้า (หลายสิ่ง ใช้ fanno)"], ["la mano → le mani", "มือ → มือทั้งสองข้าง"], ["il braccio → le braccia", "แขน → แขนสองข้าง"], ["il dito → le dita", "นิ้ว → นิ้วหลายนิ้ว"], ["l'occhio → gli occhi", "ตา → ตาสองข้าง"], ["l'orecchio → le orecchie", "หู → หูสองข้าง"]],
    examples: [["Mi fa male il dente.", "ฉันปวดฟัน"], ["Mi fanno male le gambe.", "ฉันปวดขา"], ["Ho mal di testa.", "ฉันปวดหัว (อีกแบบหนึ่ง)"]],
    tips: ["la mano ลงท้าย -o แต่เป็นเพศหญิง และพหูพจน์คือ le mani", "บอกว่าเจ็บอีกแบบหนึ่ง: Ho mal di testa, Ho mal di denti, Ho mal di pancia", "ส่วนของร่างกายไม่ต้องใช้ “ของฉัน”: Mi lavo le mani. ไม่ใช่ le mie mani"]
  },
  games: ["parole", "immagini", "memory", "duello", "il-o-la", "frasi"]
},
{
  id: 14, name: "Che tempo fa?", th: "สภาพอากาศและฤดูกาล", em: "🌦️", color: "#d6f0ff",
  intro: "ถามและบอกสภาพอากาศ ฤดูกาล และพูดว่าร้อน หนาว ฝนตก",
  vocab: [
    {"art":"il","w":"sole","th":"แดด","en":"sun","em":"☀️"},
    {"art":"la","w":"pioggia","th":"ฝน","en":"rain","em":"🌧️"},
    {"art":"la","w":"neve","th":"หิมะ","en":"snow","em":"❄️"},
    {"art":"il","w":"vento","th":"ลม","en":"wind","em":"🌬️"},
    {"art":"la","w":"nuvola","th":"เมฆ","en":"cloud","em":"☁️"},
    {"art":"il","w":"temporale","th":"พายุฝนฟ้าคะนอง","en":"storm","em":"⛈️"},
    {"art":"il","w":"fulmine","th":"ฟ้าผ่า","en":"lightning","em":"⚡"},
    {"art":"la","w":"nebbia","th":"หมอก","en":"fog","em":"🌫️"},
    {"art":"l'","w":"arcobaleno","th":"รุ้ง","en":"rainbow","em":"🌈"},
    {"art":"l'","w":"ombrello","th":"ร่ม","en":"umbrella","em":"☂️"},
    {"art":"il","w":"caldo","th":"ความร้อน","en":"heat","em":"🥵"},
    {"art":"il","w":"freddo","th":"ความหนาว","en":"cold","em":"🥶"},
    {"art":"la","w":"temperatura","th":"อุณหภูมิ","en":"temperature","em":"🌡️"},
    {"art":"l'","w":"estate","th":"ฤดูร้อน","en":"summer","em":"🏖️"},
    {"art":"l'","w":"inverno","th":"ฤดูหนาว","en":"winter","em":"⛄"},
    {"art":"la","w":"primavera","th":"ฤดูใบไม้ผลิ","en":"spring","em":"🌸"},
    {"art":"l'","w":"autunno","th":"ฤดูใบไม้ร่วง","en":"autumn","em":"🍂"}
  ],
  phrases: [
    {it:"Che tempo fa?",th:"อากาศเป็นยังไงบ้าง",en:"What's the weather like?"},
    {it:"Oggi fa caldo.",th:"วันนี้อากาศร้อน",en:"It's hot today.",alt:["fa caldo oggi"]},
    {it:"Fa molto freddo.",th:"อากาศหนาวมาก",en:"It's very cold."},
    {it:"Oggi piove molto.",th:"วันนี้ฝนตกหนัก",en:"It's raining a lot today.",alt:["piove molto oggi"]},
    {it:"C'è il sole.",th:"แดดออก",en:"It's sunny."},
    {it:"Nevica in montagna.",th:"หิมะตกบนภูเขา",en:"It's snowing in the mountains."},
    {it:"C'è molto vento.",th:"ลมแรงมาก",en:"It's very windy."},
    {it:"Prendi l'ombrello!",th:"เอาร่มไปด้วยนะ!",en:"Take the umbrella!"},
    {it:"In Thailandia fa caldo tutto l'anno.",th:"ที่ประเทศไทยอากาศร้อนทั้งปี",en:"In Thailand it's hot all year round."}
  ],
  grammar: {
    title: "บอกสภาพอากาศ: fa / c'è / piove",
    intro: "ภาษาอิตาลีบอกอากาศได้ 3 แบบ คือ fa + คำบอกอุณหภูมิ, c'è + สิ่งที่มี และกริยาที่เป็นอากาศเอง",
    table: [["fa caldo · fa freddo", "อากาศร้อน · อากาศหนาว"], ["fa bel tempo", "อากาศดี"], ["c'è il sole", "แดดออก"], ["c'è vento · c'è nebbia", "ลมแรง · มีหมอก"], ["piove", "ฝนตก"], ["nevica", "หิมะตก"]],
    examples: [["Che tempo fa oggi?", "วันนี้อากาศเป็นยังไง"], ["Fa bel tempo.", "อากาศดี"], ["In inverno nevica.", "หน้าหนาวหิมะตก"]],
    tips: ["ฤดูกาลใช้ in: in estate (หน้าร้อน), in inverno (หน้าหนาว)", "บอกตัวเองว่าร้อนหรือหนาว ใช้ avere: Ho caldo = ฉันร้อน ส่วน Fa caldo = อากาศร้อน", "คนอิตาลีบอกอุณหภูมิเป็นองศาเซลเซียส: Ci sono trenta gradi = 30 องศา"]
  },
  games: ["parole", "immagini", "memory", "duello", "il-o-la", "frasi"]
}
,{
  id: 15, name: "I numeri", th: "ตัวเลขและเงิน", em: "🔢", color: "#e0f0ff",
  intro: "นับเลข บอกอายุ บอกราคา และจ่ายเงิน",
  vocab: [
    {"art":"","w":"uno","th":"หนึ่ง","en":"one","em":"1️⃣"},
    {"art":"","w":"due","th":"สอง","en":"two","em":"2️⃣"},
    {"art":"","w":"tre","th":"สาม","en":"three","em":"3️⃣"},
    {"art":"","w":"quattro","th":"สี่","en":"four","em":"4️⃣"},
    {"art":"","w":"cinque","th":"ห้า","en":"five","em":"5️⃣"},
    {"art":"","w":"sei","th":"หก","en":"six","em":"6️⃣"},
    {"art":"","w":"sette","th":"เจ็ด","en":"seven","em":"7️⃣"},
    {"art":"","w":"otto","th":"แปด","en":"eight","em":"8️⃣"},
    {"art":"","w":"nove","th":"เก้า","en":"nine","em":"9️⃣"},
    {"art":"","w":"dieci","th":"สิบ","en":"ten","em":"🔟"},
    {"art":"","w":"venti","th":"ยี่สิบ","en":"twenty","em":"20"},
    {"art":"","w":"cinquanta","th":"ห้าสิบ","en":"fifty","em":"50"},
    {"art":"","w":"cento","th":"หนึ่งร้อย","en":"one hundred","em":"100"},
    {"art":"","w":"mille","th":"หนึ่งพัน","en":"one thousand","em":"1000"},
    {"art":"l'","w":"euro","th":"ยูโร","en":"euro","em":"💶"},
    {"art":"il","w":"centesimo","th":"เซ็นต์","en":"cent","em":"🪙"},
    {"art":"i","w":"soldi","th":"เงิน","en":"money","em":"💰"},
    {"art":"la","w":"carta di credito","th":"บัตรเครดิต","en":"credit card","em":"💳"},
    {"art":"lo","w":"scontrino","th":"ใบเสร็จ","en":"receipt","em":"🧾"},
    {"art":"il","w":"bancomat","th":"ตู้เอทีเอ็ม","en":"ATM","em":"🏧"}
  ],
  phrases: [
    {"it":"Quanti anni hai?","th":"เธออายุเท่าไหร่","en":"How old are you?"},
    {"it":"Ho trentadue anni.","th":"ฉันอายุสามสิบสองปี","en":"I'm thirty-two years old."},
    {"it":"Quant'è?","th":"ทั้งหมดเท่าไหร่","en":"How much is it altogether?"},
    {"it":"Sono dodici euro e cinquanta.","th":"สิบสองยูโรห้าสิบเซ็นต์","en":"It's twelve euros fifty."},
    {"it":"Posso pagare in contanti?","th":"จ่ายเงินสดได้ไหม","en":"Can I pay in cash?"},
    {"it":"Qual è il tuo numero di telefono?","th":"เบอร์โทรของเธอคืออะไร","en":"What's your phone number?"},
    {"it":"Dov'è un bancomat?","th":"ตู้เอทีเอ็มอยู่ที่ไหน","en":"Where is an ATM?"},
    {"it":"Mi dà lo scontrino, per favore?","th":"ขอใบเสร็จด้วยได้ไหม","en":"Could I have the receipt, please?"},
    {"it":"Tenga il resto.","th":"ไม่ต้องทอน","en":"Keep the change."}
  ],
  grammar: {
    title: "ตัวเลข 11–100",
    intro: "ตัวเลข 11–19 มีชื่อเฉพาะ ส่วนหลักสิบเอามาต่อกับเลขหลักหน่วยได้เลย",
    table: [["11 · 12 · 13", "undici · dodici · tredici"], ["14 · 15 · 16", "quattordici · quindici · sedici"], ["17 · 18 · 19", "diciassette · diciotto · diciannove"], ["20 · 30 · 40", "venti · trenta · quaranta"], ["50 · 60 · 70", "cinquanta · sessanta · settanta"], ["80 · 90 · 100", "ottanta · novanta · cento"], ["21 · 28", "ventuno · ventotto (ตัดสระท้ายของหลักสิบ)"]],
    examples: [["Ho trentadue anni.", "ฉันอายุสามสิบสองปี"], ["Sono tre euro e cinquanta.", "สามยูโรห้าสิบเซ็นต์"], ["Il numero è trentatré.", "เลขที่สามสิบสาม"]],
    tips: ["บอกอายุใช้ avere: Ho trent'anni ไม่ใช่ Sono trent'anni", "euro ไม่เปลี่ยนรูปพหูพจน์: un euro, due euro", "ราคาอ่านว่า … euro e … (centesimi): 3,50 € = tre euro e cinquanta", "ภาษาอิตาลีใช้จุลภาคแทนจุดทศนิยม: 3,50 ไม่ใช่ 3.50"]
  },
  games: ["parole", "immagini", "memory", "duello", "frasi"]
},
{
  id: 16, name: "Le domande", th: "คำถาม", em: "❓", color: "#fff0c2",
  intro: "คำที่ใช้ถาม ใคร อะไร ที่ไหน เมื่อไหร่ ทำไม อย่างไร และวิธีตอบสั้นๆ",
  vocab: [
    {"art":"","w":"chi","th":"ใคร","en":"who","em":"👤"},
    {"art":"","w":"che cosa","th":"อะไร","en":"what","em":"❓"},
    {"art":"","w":"dove","th":"ที่ไหน","en":"where","em":"📍"},
    {"art":"","w":"quando","th":"เมื่อไหร่","en":"when","em":"📅"},
    {"art":"","w":"perché","th":"ทำไม / เพราะว่า","en":"why / because","em":"🤔"},
    {"art":"","w":"come","th":"อย่างไร","en":"how","em":"🧐"},
    {"art":"","w":"quanto","th":"เท่าไหร่","en":"how much","em":"💲"},
    {"art":"","w":"quanti","th":"กี่ (อัน / คน)","en":"how many","em":"🔢"},
    {"art":"","w":"quale","th":"อันไหน","en":"which","em":"👉"},
    {"art":"","w":"a che ora","th":"กี่โมง","en":"at what time","em":"🕒"},
    {"art":"","w":"di dove","th":"มาจากไหน","en":"where from","em":"🌍"},
    {"art":"","w":"non lo so","th":"ไม่รู้","en":"I don't know","em":"🤷"},
    {"art":"","w":"forse","th":"บางที","en":"maybe","em":"🤞"},
    {"art":"","w":"certo","th":"แน่นอน","en":"of course","em":"👌"},
    {"art":"","w":"va bene","th":"ตกลง","en":"OK","em":"👍"}
  ],
  phrases: [
    {"it":"Chi è?","th":"นั่นใคร","en":"Who is it?"},
    {"it":"Che cosa fai?","th":"เธอทำอะไรอยู่","en":"What are you doing?"},
    {"it":"Dove vai?","th":"เธอจะไปไหน","en":"Where are you going?"},
    {"it":"Quando parti?","th":"เธอจะออกเดินทางเมื่อไหร่","en":"When are you leaving?"},
    {"it":"Perché studi l'italiano?","th":"ทำไมเธอเรียนภาษาอิตาลี","en":"Why are you studying Italian?"},
    {"it":"Come si chiama?","th":"เขาชื่ออะไร","en":"What's his / her name?"},
    {"it":"Quanto costa questo libro?","th":"หนังสือเล่มนี้ราคาเท่าไหร่","en":"How much is this book?"},
    {"it":"Quale preferisci?","th":"เธอชอบอันไหนมากกว่า","en":"Which one do you prefer?"},
    {"it":"Quanti fratelli hai?","th":"เธอมีพี่น้องผู้ชายกี่คน","en":"How many brothers do you have?"}
  ],
  grammar: {
    title: "คำถามและการเรียงคำ",
    intro: "วางคำถามไว้หน้าสุด ตามด้วยกริยา ส่วนคำถามแบบใช่/ไม่ใช่ไม่ต้องสลับคำ แค่ขึ้นเสียงท้ายประโยค",
    table: [["chi", "ใคร: Chi è?"], ["(che) cosa", "อะไร: Cosa mangi?"], ["dove", "ที่ไหน: Dove abiti?"], ["quando", "เมื่อไหร่: Quando arrivi?"], ["perché", "ทำไม และเพราะว่า: Perché? – Perché sì!"], ["come", "อย่างไร: Come stai?"], ["quanto · quanta · quanti · quante", "เท่าไหร่ / กี่ (เปลี่ยนตามเพศและจำนวน)"]],
    examples: [["Parli italiano?", "เธอพูดภาษาอิตาลีได้ไหม (แค่ขึ้นเสียงท้าย)"], ["Quante sorelle hai?", "เธอมีพี่สาวน้องสาวกี่คน"], ["Perché è buono!", "เพราะมันอร่อย!"]],
    tips: ["dove + è รวมเป็น dov'è: Dov'è il bagno?", "quanto เปลี่ยนตามคำนาม: quanti fratelli (ชาย) · quante sorelle (หญิง)", "ตอบไม่รู้ใช้ Non lo so ส่วนตอบได้เลยใช้ Certo! หรือ Va bene!"]
  },
  games: ["parole", "immagini", "memory", "duello", "frasi"]
},
{
  id: 17, name: "In città", th: "ในเมืองและการถามทาง", em: "🗺️", color: "#d9f7d0",
  intro: "สถานที่ในเมือง และการถามทางกับบอกทางแบบสุภาพ",
  vocab: [
    {"art":"la","w":"banca","th":"ธนาคาร","en":"bank","em":"🏦"},
    {"art":"la","w":"farmacia","th":"ร้านขายยา","en":"pharmacy","em":"💊"},
    {"art":"il","w":"supermercato","th":"ซูเปอร์มาร์เก็ต","en":"supermarket","em":"🛒"},
    {"art":"l'","w":"ospedale","th":"โรงพยาบาล","en":"hospital","em":"🏥"},
    {"art":"la","w":"posta","th":"ไปรษณีย์","en":"post office","em":"🏤"},
    {"art":"la","w":"scuola","th":"โรงเรียน","en":"school","em":"🏫"},
    {"art":"il","w":"bar","th":"ร้านกาแฟ","en":"café","em":"☕"},
    {"art":"il","w":"ristorante","th":"ร้านอาหาร","en":"restaurant","em":"🍽️"},
    {"art":"la","w":"piazza","th":"จัตุรัส","en":"square","em":"⛲"},
    {"art":"il","w":"parco","th":"สวนสาธารณะ","en":"park","em":"🌳"},
    {"art":"il","w":"ponte","th":"สะพาน","en":"bridge","em":"🌉"},
    {"art":"il","w":"semaforo","th":"ไฟจราจร","en":"traffic light","em":"🚦"},
    {"art":"la","w":"fermata dell'autobus","th":"ป้ายรถเมล์","en":"bus stop","em":"🚏"},
    {"art":"il","w":"negozio","th":"ร้านค้า","en":"shop","em":"🏬"},
    {"art":"","w":"a destra","th":"ทางขวา","en":"to the right","em":"➡️"},
    {"art":"","w":"a sinistra","th":"ทางซ้าย","en":"to the left","em":"⬅️"},
    {"art":"","w":"dritto","th":"ตรงไป","en":"straight on","em":"⬆️"},
    {"art":"","w":"vicino","th":"ใกล้","en":"near","em":"🤏"},
    {"art":"","w":"lontano","th":"ไกล","en":"far","em":"🔭"}
  ],
  phrases: [
    {"it":"Scusi, dov'è la farmacia?","th":"ขอโทษค่ะ ร้านขายยาอยู่ที่ไหน","en":"Excuse me, where is the pharmacy?"},
    {"it":"Vada sempre dritto.","th":"ตรงไปเรื่อยๆ","en":"Go straight on."},
    {"it":"Giri a destra.","th":"เลี้ยวขวา","en":"Turn right."},
    {"it":"Giri a sinistra al semaforo.","th":"เลี้ยวซ้ายที่ไฟจราจร","en":"Turn left at the traffic light."},
    {"it":"È vicino alla piazza.","th":"อยู่ใกล้จัตุรัส","en":"It's near the square."},
    {"it":"C'è un supermercato qui vicino?","th":"แถวนี้มีซูเปอร์มาร์เก็ตไหม","en":"Is there a supermarket near here?"},
    {"it":"Quanto dista la stazione?","th":"สถานีอยู่ไกลแค่ไหน","en":"How far is the station?"},
    {"it":"La banca è accanto alla posta.","th":"ธนาคารอยู่ข้างไปรษณีย์","en":"The bank is next to the post office."}
  ],
  grammar: {
    title: "บอกทางแบบสุภาพ และคำบอกตำแหน่ง",
    intro: "บอกทางคนแปลกหน้าใช้คำสั่งแบบสุภาพ (Lei) และใช้คำบอกตำแหน่งตามด้วย a หรือ da",
    table: [["giri", "เลี้ยว (สุภาพ): Giri a destra."], ["vada", "ไป (สุภาพ): Vada dritto."], ["prenda", "ขึ้น / ใช้ (สุภาพ): Prenda l'autobus."], ["accanto a", "ข้างๆ: accanto alla banca"], ["davanti a · dietro a", "ข้างหน้า · ข้างหลัง"], ["di fronte a", "ตรงข้าม: di fronte al parco"], ["vicino a · lontano da", "ใกล้ · ไกลจาก"]],
    examples: [["Prenda la prima a destra.", "เลี้ยวขวาที่แยกแรก"], ["Il bar è di fronte al parco.", "ร้านกาแฟอยู่ตรงข้ามสวนสาธารณะ"], ["È lontano da qui?", "ไกลจากที่นี่ไหม"]],
    tips: ["ขึ้นต้นด้วย Scusi เพื่อเรียกคนแปลกหน้าอย่างสุภาพ", "a + la = alla, a + il = al: vicino alla piazza, accanto al bar", "ถามคนรู้จักใช้รูปเป็นกันเอง: Gira a destra! ส่วนคนแปลกหน้าใช้ Giri a destra."]
  },
  games: ["parole", "immagini", "memory", "duello", "il-o-la", "frasi"]
},
{
  id: 18, name: "Il tempo libero", th: "งานอดิเรก", em: "🎨", color: "#ffd9ec",
  intro: "งานอดิเรก กีฬา ดนตรี และบอกว่าชอบหรือไม่ชอบทำอะไร",
  vocab: [
    {"art":"la","w":"musica","th":"ดนตรี","en":"music","em":"🎵"},
    {"art":"il","w":"calcio","th":"ฟุตบอล","en":"football","em":"⚽"},
    {"art":"il","w":"nuoto","th":"ว่ายน้ำ","en":"swimming","em":"🏊"},
    {"art":"la","w":"fotografia","th":"การถ่ายรูป","en":"photography","em":"📷"},
    {"art":"la","w":"pittura","th":"การวาดภาพ","en":"painting","em":"🎨"},
    {"art":"la","w":"danza","th":"การเต้น","en":"dance","em":"💃"},
    {"art":"la","w":"lettura","th":"การอ่าน","en":"reading","em":"📚"},
    {"art":"i","w":"videogiochi","th":"วิดีโอเกม","en":"video games","em":"🎮"},
    {"art":"il","w":"cinema","th":"ภาพยนตร์","en":"cinema","em":"🎬"},
    {"art":"la","w":"chitarra","th":"กีตาร์","en":"guitar","em":"🎸"},
    {"art":"il","w":"ciclismo","th":"ปั่นจักรยาน","en":"cycling","em":"🚴"},
    {"art":"lo","w":"yoga","th":"โยคะ","en":"yoga","em":"🧘"},
    {"art":"il","w":"giardinaggio","th":"การทำสวน","en":"gardening","em":"🌱"},
    {"art":"il","w":"tennis","th":"เทนนิส","en":"tennis","em":"🎾"},
    {"art":"","w":"viaggiare","th":"ท่องเที่ยว","en":"to travel","em":"🧳"},
    {"art":"","w":"cantare","th":"ร้องเพลง","en":"to sing","em":"🎤"},
    {"art":"","w":"ballare","th":"เต้นรำ","en":"to dance","em":"🕺"},
    {"art":"","w":"camminare","th":"เดินเล่น","en":"to walk","em":"🚶"}
  ],
  phrases: [
    {"it":"Che cosa fai nel tempo libero?","th":"ยามว่างเธอทำอะไร","en":"What do you do in your free time?"},
    {"it":"Mi piace ballare.","th":"ฉันชอบเต้นรำ","en":"I like dancing."},
    {"it":"Mi piace molto la musica italiana.","th":"ฉันชอบเพลงอิตาลีมาก","en":"I really like Italian music."},
    {"it":"Gioco a calcio il sabato.","th":"ฉันเล่นฟุตบอลทุกวันเสาร์","en":"I play football on Saturdays.","alt":["il sabato gioco a calcio"]},
    {"it":"Suono la chitarra.","th":"ฉันเล่นกีตาร์","en":"I play the guitar."},
    {"it":"Non mi piace correre.","th":"ฉันไม่ชอบวิ่ง","en":"I don't like running."},
    {"it":"Andiamo al cinema stasera?","th":"คืนนี้ไปดูหนังกันไหม","en":"Shall we go to the cinema tonight?"},
    {"it":"Il mio hobby è la fotografia.","th":"งานอดิเรกของฉันคือการถ่ายรูป","en":"My hobby is photography."}
  ],
  grammar: {
    title: "giocare · suonare · fare และ mi piace",
    intro: "ภาษาไทยใช้ “เล่น” คำเดียว แต่ภาษาอิตาลีแยกเล่นกีฬากับเล่นดนตรี",
    table: [["giocare a …", "เล่นกีฬา / เกม: gioco a calcio, a tennis"], ["suonare …", "เล่นดนตรี: suono la chitarra, il piano"], ["fare …", "ทำกิจกรรม: faccio yoga, faccio sport"], ["mi piace + กริยา", "ชอบทำ…: Mi piace cantare."], ["non mi piace", "ไม่ชอบ: Non mi piace correre."], ["ti piace…?", "เธอชอบ…ไหม: Ti piace ballare?"]],
    examples: [["Ti piace il calcio?", "เธอชอบฟุตบอลไหม"], ["Gioco ai videogiochi.", "ฉันเล่นวิดีโอเกม"], ["Faccio yoga la mattina.", "ฉันเล่นโยคะตอนเช้า"]],
    tips: ["giocare a + กีฬา: a + il = al, a + i = ai: giocare ai videogiochi", "lo yoga ใช้ lo เพราะขึ้นต้นด้วย y", "ชอบหลายอย่างใช้ mi piacciono: Mi piacciono i film italiani."]
  },
  games: ["parole", "immagini", "memory", "duello", "il-o-la", "frasi"]
},
{
  id: 19, name: "Paesi e lingue", th: "ประเทศและภาษา", em: "🌍", color: "#e2e0ff",
  intro: "ชื่อประเทศ บอกว่ามาจากไหน สัญชาติอะไร และพูดภาษาอะไรได้บ้าง",
  vocab: [
    {"art":"l'","w":"Italia","th":"ประเทศอิตาลี","en":"Italy","em":"🇮🇹"},
    {"art":"la","w":"Thailandia","th":"ประเทศไทย","en":"Thailand","em":"🇹🇭"},
    {"art":"la","w":"Francia","th":"ฝรั่งเศส","en":"France","em":"🇫🇷"},
    {"art":"la","w":"Spagna","th":"สเปน","en":"Spain","em":"🇪🇸"},
    {"art":"la","w":"Germania","th":"เยอรมนี","en":"Germany","em":"🇩🇪"},
    {"art":"l'","w":"Inghilterra","th":"อังกฤษ","en":"England","em":"🏴󠁧󠁢󠁥󠁮󠁧󠁿"},
    {"art":"gli","w":"Stati Uniti","th":"สหรัฐอเมริกา","en":"United States","em":"🇺🇸"},
    {"art":"il","w":"Giappone","th":"ญี่ปุ่น","en":"Japan","em":"🇯🇵"},
    {"art":"la","w":"Cina","th":"จีน","en":"China","em":"🇨🇳"},
    {"art":"la","w":"Corea","th":"เกาหลี","en":"Korea","em":"🇰🇷"},
    {"art":"il","w":"Brasile","th":"บราซิล","en":"Brazil","em":"🇧🇷"},
    {"art":"la","w":"Svizzera","th":"สวิตเซอร์แลนด์","en":"Switzerland","em":"🇨🇭"},
    {"art":"l'","w":"Europa","th":"ยุโรป","en":"Europe","em":"🇪🇺"},
    {"art":"l'","w":"Asia","th":"เอเชีย","en":"Asia","em":"🌏"},
    {"art":"il","w":"mondo","th":"โลก","en":"world","em":"🌍"},
    {"art":"la","w":"lingua","th":"ภาษา","en":"language","em":"💬"}
  ],
  phrases: [
    {"it":"Di dove sei?","th":"เธอมาจากไหน","en":"Where are you from?"},
    {"it":"Sono thailandese.","th":"ฉันเป็นคนไทย","en":"I'm Thai."},
    {"it":"Lui è italiano.","th":"เขาเป็นคนอิตาลี","en":"He's Italian."},
    {"it":"Abito in Italia.","th":"ฉันอาศัยอยู่ที่อิตาลี","en":"I live in Italy."},
    {"it":"Parli inglese?","th":"เธอพูดภาษาอังกฤษได้ไหม","en":"Do you speak English?"},
    {"it":"Parlo thailandese e un po' di italiano.","th":"ฉันพูดภาษาไทยได้ และพูดอิตาลีได้นิดหน่อย","en":"I speak Thai and a little Italian."},
    {"it":"Sei mai stato in Giappone?","th":"เธอเคยไปญี่ปุ่นไหม","en":"Have you ever been to Japan?"},
    {"it":"Vorrei visitare la Spagna.","th":"ฉันอยากไปเที่ยวสเปน","en":"I'd like to visit Spain."}
  ],
  grammar: {
    title: "สัญชาติและภาษา",
    intro: "คำบอกสัญชาติที่ลงท้าย -o เปลี่ยนเป็น -a สำหรับผู้หญิง ส่วนที่ลงท้าย -ese ใช้ได้ทั้งสองเพศ ชื่อภาษาใช้คำเดียวกับสัญชาติ",
    table: [["italiano · italiana", "คนอิตาลี (ชาย · หญิง)"], ["thailandese", "คนไทย (ทั้งชายและหญิง)"], ["francese · inglese", "คนฝรั่งเศส · คนอังกฤษ"], ["giapponese · cinese", "คนญี่ปุ่น · คนจีน"], ["spagnolo · tedesco", "คนสเปน · คนเยอรมัน"], ["in Italia · a Roma", "ประเทศใช้ in · เมืองใช้ a"]],
    examples: [["Patt è thailandese.", "แพทเป็นคนไทย"], ["Parlo italiano.", "ฉันพูดภาษาอิตาลีได้"], ["Vado in Francia.", "ฉันไปฝรั่งเศส"]],
    tips: ["ชื่อสัญชาติและภาษาเขียนด้วยตัวพิมพ์เล็ก: italiano, thailandese แต่ชื่อประเทศใช้ตัวพิมพ์ใหญ่: Italia", "ชื่อประเทศมีคำนำหน้า: l'Italia è bella แต่หลัง in ไม่ต้องใส่: in Italia", "ภาษาอิตาลีเรียกประเทศไทยว่า Thailandia หรือ Tailandia ก็ได้"]
  },
  games: ["parole", "immagini", "memory", "duello", "il-o-la", "frasi"]
},
{
  id: 20, name: "I contrari", th: "คำตรงข้าม", em: "↔️", color: "#ffe7c7",
  intro: "คำคุณศัพท์ที่ใช้บ่อยเป็นคู่ตรงข้าม เพื่อบรรยายคน สิ่งของ และสถานที่",
  vocab: [
    {"art":"","w":"grande","th":"ใหญ่","en":"big","em":"🐘"},
    {"art":"","w":"piccolo","th":"เล็ก","en":"small","em":"🐭"},
    {"art":"","w":"alto","th":"สูง","en":"tall","em":"🦒"},
    {"art":"","w":"basso","th":"เตี้ย","en":"short","em":"🐧"},
    {"art":"","w":"caldo","th":"ร้อน","en":"hot","em":"🔥"},
    {"art":"","w":"freddo","th":"เย็น","en":"cold","em":"🧊"},
    {"art":"","w":"bello","th":"สวย","en":"beautiful","em":"🌹"},
    {"art":"","w":"brutto","th":"น่าเกลียด","en":"ugly","em":"👹"},
    {"art":"","w":"nuovo","th":"ใหม่","en":"new","em":"✨"},
    {"art":"","w":"vecchio","th":"เก่า","en":"old","em":"🏚️"},
    {"art":"","w":"veloce","th":"เร็ว","en":"fast","em":"🐆"},
    {"art":"","w":"lento","th":"ช้า","en":"slow","em":"🐢"},
    {"art":"","w":"pieno","th":"เต็ม","en":"full","em":"🔋"},
    {"art":"","w":"vuoto","th":"ว่างเปล่า","en":"empty","em":"🪫"},
    {"art":"","w":"aperto","th":"เปิด","en":"open","em":"🔓"},
    {"art":"","w":"chiuso","th":"ปิด","en":"closed","em":"🔒"},
    {"art":"","w":"facile","th":"ง่าย","en":"easy","em":"👌"},
    {"art":"","w":"difficile","th":"ยาก","en":"difficult","em":"🧩"},
    {"art":"","w":"giovane","th":"อายุน้อย","en":"young","em":"🧒"},
    {"art":"","w":"anziano","th":"สูงอายุ","en":"elderly","em":"👵"}
  ],
  phrases: [
    {"it":"La casa è grande ma la cucina è piccola.","th":"บ้านหลังใหญ่แต่ห้องครัวเล็ก","en":"The house is big but the kitchen is small."},
    {"it":"Il negozio è chiuso.","th":"ร้านปิดแล้ว","en":"The shop is closed."},
    {"it":"Questo esercizio è facile.","th":"แบบฝึกหัดนี้ง่าย","en":"This exercise is easy."},
    {"it":"L'italiano è difficile?","th":"ภาษาอิตาลียากไหม","en":"Is Italian difficult?"},
    {"it":"Il treno è molto veloce.","th":"รถไฟเร็วมาก","en":"The train is very fast."},
    {"it":"Ho una macchina vecchia.","th":"ฉันมีรถเก่าอยู่คันหนึ่ง","en":"I have an old car."},
    {"it":"Che bella giornata!","th":"วันนี้อากาศดีจัง!","en":"What a beautiful day!"},
    {"it":"Il bicchiere è vuoto.","th":"แก้วว่างแล้ว","en":"The glass is empty."}
  ],
  grammar: {
    title: "คำคุณศัพท์เปลี่ยนตามคำนาม",
    intro: "คำคุณศัพท์มักวางหลังคำนาม และเปลี่ยนท้ายคำตามเพศกับจำนวนของคำนาม",
    table: [["il gatto piccolo", "แมวตัวเล็ก (ชาย)"], ["la casa piccola", "บ้านหลังเล็ก (หญิง)"], ["i gatti piccoli · le case piccole", "พหูพจน์ ชาย · หญิง"], ["il letto grande · la casa grande", "คำลงท้าย -e ใช้ได้ทั้งสองเพศ"], ["molto · troppo", "มาก · เกินไป: troppo caro = แพงเกินไป"], ["più … di", "…กว่า: più grande di = ใหญ่กว่า"]],
    examples: [["Roma è più grande di Firenze.", "โรมใหญ่กว่าฟลอเรนซ์"], ["Il caffè è troppo caldo.", "กาแฟร้อนเกินไป"], ["Le scarpe sono nuove.", "รองเท้าคู่นี้ใหม่"]],
    tips: ["คำบางคำวางหน้าคำนามได้และให้ความรู้สึกต่างไป: una bella casa (บ้านสวย) · un grande amico (เพื่อนที่ดีมาก)", "bello วางหน้าคำนามจะเปลี่ยนรูปคล้ายคำนำหน้า: bel tempo, bella giornata", "vecchio ใช้กับคนอาจฟังไม่สุภาพ ใช้ anziano จะสุภาพกว่า"]
  },
  games: ["parole", "immagini", "memory", "duello", "frasi"]
},
{
  id: 21, name: "Buon Natale!", th: "คริสต์มาสและปีใหม่", em: "🎄", color: "#ffd6d6",
  intro: "คำอวยพร ของตกแต่ง อาหาร และประเพณีช่วงคริสต์มาสถึงปีใหม่ของอิตาลี",
  vocab: [
    {"art":"","w":"Buon Natale!","th":"สุขสันต์วันคริสต์มาส","en":"Merry Christmas!","em":"🎄"},
    {"art":"l'","w":"albero di Natale","th":"ต้นคริสต์มาส","en":"Christmas tree","em":"🌲"},
    {"art":"","w":"Babbo Natale","th":"ซานตาคลอส","en":"Santa Claus","em":"🎅"},
    {"art":"il","w":"regalo","th":"ของขวัญ","en":"present","em":"🎁"},
    {"art":"la","w":"stella","th":"ดาว","en":"star","em":"⭐"},
    {"art":"la","w":"candela","th":"เทียน","en":"candle","em":"🕯️"},
    {"art":"il","w":"pupazzo di neve","th":"ตุ๊กตาหิมะ","en":"snowman","em":"⛄"},
    {"art":"la","w":"renna","th":"กวางเรนเดียร์","en":"reindeer","em":"🦌"},
    {"art":"la","w":"campana","th":"ระฆัง","en":"bell","em":"🔔"},
    {"art":"il","w":"panettone","th":"ขนมปาเนตโตเน","en":"panettone","em":"🍞"},
    {"art":"la","w":"vigilia","th":"คืนก่อนวันคริสต์มาส","en":"Christmas Eve","em":"🌃"},
    {"art":"il","w":"Capodanno","th":"วันขึ้นปีใหม่","en":"New Year's Day","em":"🎆"},
    {"art":"lo","w":"spumante","th":"สปาร์กลิงไวน์","en":"sparkling wine","em":"🍾"},
    {"art":"la","w":"Befana","th":"แม่มดเบฟานา","en":"the Befana","em":"🧹"},
    {"art":"la","w":"calza","th":"ถุงเท้าคริสต์มาส","en":"Christmas stocking","em":"🧦"},
    {"art":"il","w":"biglietto di auguri","th":"การ์ดอวยพร","en":"greeting card","em":"💌"},
    {"art":"la","w":"festa","th":"งานฉลอง","en":"party","em":"🎉"},
    {"art":"","w":"Auguri!","th":"ขอให้มีความสุข!","en":"Best wishes!","em":"🥳"},
    {"art":"","w":"Buon anno!","th":"สวัสดีปีใหม่!","en":"Happy New Year!","em":"🥂"}
  ],
  phrases: [
    {"it":"Buon Natale e felice anno nuovo!","th":"สุขสันต์วันคริสต์มาสและสวัสดีปีใหม่!","en":"Merry Christmas and Happy New Year!"},
    {"it":"Che cosa fai a Natale?","th":"วันคริสต์มาสเธอทำอะไร","en":"What are you doing for Christmas?"},
    {"it":"Passo il Natale con la famiglia.","th":"ฉันฉลองคริสต์มาสกับครอบครัว","en":"I spend Christmas with my family."},
    {"it":"Questo regalo è per te.","th":"ของขวัญชิ้นนี้ให้เธอ","en":"This present is for you."},
    {"it":"Grazie, è bellissimo!","th":"ขอบคุณ สวยมากเลย!","en":"Thank you, it's beautiful!"},
    {"it":"Facciamo l'albero di Natale?","th":"มาตกแต่งต้นคริสต์มาสกันไหม","en":"Shall we put up the Christmas tree?"},
    {"it":"Mangiamo il panettone.","th":"เรากินปาเนตโตเนกัน","en":"Let's eat panettone."},
    {"it":"Tanti auguri a tutti!","th":"ขอให้ทุกคนมีความสุข!","en":"Best wishes to everyone!"}
  ],
  grammar: {
    title: "ปฏิทินเทศกาลของอิตาลี",
    intro: "ช่วงเทศกาลของอิตาลียาวเกือบหนึ่งเดือน แต่ละวันมีชื่อและธรรมเนียมของตัวเอง",
    table: [["8 dicembre · l'Immacolata", "หลายบ้านเริ่มตั้งต้นคริสต์มาส"], ["24 dicembre · la Vigilia", "คืนก่อนคริสต์มาส หลายบ้านกินอาหารทะเล"], ["25 dicembre · Natale", "วันคริสต์มาส กินข้าวกลางวันกับครอบครัว"], ["26 dicembre · Santo Stefano", "วันหยุดต่อจากคริสต์มาส"], ["31 dicembre · San Silvestro", "คืนส่งท้ายปีเก่า"], ["1 gennaio · Capodanno", "วันขึ้นปีใหม่"], ["6 gennaio · l'Epifania", "เบฟานานำขนมมาให้เด็กๆ ในถุงเท้า"]],
    examples: [["A Natale mangiamo insieme.", "ตอนคริสต์มาสเรากินข้าวด้วยกัน"], ["Buone feste!", "สุขสันต์วันหยุดเทศกาล!"], ["Auguri!", "ขอให้มีความสุข!"]],
    tips: ["“ตอนคริสต์มาส” ใช้ a Natale: Cosa fai a Natale?", "Auguri! ใช้อวยพรได้ทุกโอกาส ทั้งวันเกิด คริสต์มาส และปีใหม่", "ขนมประจำเทศกาลมี panettone (มีลูกเกดและผลไม้เชื่อม) กับ pandoro (เนื้อนุ่ม ไม่มีไส้)", "เด็กที่ซนอาจได้ “ถ่าน” ในถุงเท้าจากเบฟานา ซึ่งที่จริงเป็นลูกกวาดสีดำ"]
  },
  games: ["parole", "immagini", "memory", "duello", "il-o-la", "frasi"]
},
{
  id: 22, name: "Amore mio", th: "คำหวานคู่รัก", em: "💕", color: "#ffc9d9",
  intro: "คำเรียกคนรัก คำบอกรัก และประโยคที่ใช้ระหว่างคู่รัก",
  vocab: [
    {"art":"l'","w":"amore","th":"ความรัก","en":"love","em":"❤️"},
    {"art":"","w":"amore mio","th":"ที่รักของฉัน","en":"my love","em":"💕"},
    {"art":"","w":"tesoro","th":"ที่รัก (สุดที่รัก)","en":"darling","em":"💎"},
    {"art":"il","w":"bacio","th":"จูบ","en":"kiss","em":"💋"},
    {"art":"l'","w":"abbraccio","th":"กอด","en":"hug","em":"🤗"},
    {"art":"il","w":"fidanzato","th":"แฟน (ผู้ชาย)","en":"boyfriend","em":"🙋‍♂️"},
    {"art":"la","w":"fidanzata","th":"แฟน (ผู้หญิง)","en":"girlfriend","em":"🙋‍♀️"},
    {"art":"il","w":"matrimonio","th":"งานแต่งงาน","en":"wedding","em":"💒"},
    {"art":"l'","w":"anello di fidanzamento","th":"แหวนหมั้น","en":"engagement ring","em":"💍"},
    {"art":"l'","w":"appuntamento","th":"นัดเดท","en":"date","em":"🌹"},
    {"art":"","w":"ti amo","th":"ฉันรักเธอ","en":"I love you","em":"😍"},
    {"art":"","w":"ti voglio bene","th":"ฉันรักเธอ (แบบห่วงใย)","en":"I love you (family & friends)","em":"🥰"},
    {"art":"","w":"mi manchi","th":"ฉันคิดถึงเธอ","en":"I miss you","em":"🥺"},
    {"art":"","w":"sei bellissima","th":"เธอสวยมาก","en":"you're beautiful","em":"✨"},
    {"art":"","w":"baci","th":"จุ๊บๆ","en":"kisses","em":"😘"},
    {"art":"","w":"sposarsi","th":"แต่งงาน","en":"to get married","em":"👫"},
    {"art":"","w":"litigare","th":"ทะเลาะกัน","en":"to argue","em":"💢"},
    {"art":"","w":"fare pace","th":"คืนดีกัน","en":"to make up","em":"🕊️"}
  ],
  phrases: [
    {"it":"Ti amo tanto.","th":"ฉันรักเธอมาก","en":"I love you so much."},
    {"it":"Mi manchi tanto, amore mio.","th":"ฉันคิดถึงเธอมากนะที่รัก","en":"I miss you so much, my love."},
    {"it":"Ti voglio bene, mamma.","th":"แม่ หนูรักแม่นะ","en":"I love you, Mum."},
    {"it":"Vuoi uscire con me stasera?","th":"คืนนี้ไปเดทกับฉันไหม","en":"Would you like to go out with me tonight?"},
    {"it":"Sei la donna della mia vita.","th":"เธอคือผู้หญิงในชีวิตของฉัน","en":"You're the woman of my life."},
    {"it":"Ci siamo conosciuti a Bangkok.","th":"เราเจอกันครั้งแรกที่กรุงเทพฯ","en":"We met in Bangkok."},
    {"it":"Facciamo pace?","th":"คืนดีกันนะ","en":"Shall we make up?"},
    {"it":"Un bacio, a domani!","th":"จุ๊บๆ เจอกันพรุ่งนี้!","en":"A kiss, see you tomorrow!"}
  ],
  grammar: {
    title: "ti amo กับ ti voglio bene",
    intro: "ภาษาอิตาลีมีคำว่ารัก 2 แบบ และคำว่าคิดถึงเรียงประโยคกลับกับภาษาไทย",
    table: [["Ti amo.", "ฉันรักเธอ (ใช้กับคนรักเท่านั้น)"], ["Ti voglio bene.", "ฉันรักเธอ (ใช้กับครอบครัว เพื่อน และคนรัก)"], ["Mi manchi.", "ฉันคิดถึงเธอ (แปลตรงตัว: เธอขาดหายไปจากฉัน)"], ["Mi ami?", "เธอรักฉันไหม"], ["caro · cara", "ที่รัก (เรียกผู้ชาย · ผู้หญิง)"], ["amore · tesoro", "ที่รัก ใช้เรียกได้ทั้งชายและหญิง"]],
    examples: [["Mi manca l'Italia.", "ฉันคิดถึงอิตาลี"], ["Ti voglio bene, papà.", "พ่อ หนูรักพ่อนะ"], ["Ciao amore!", "หวัดดีที่รัก!"]],
    tips: ["Ti amo ฟังจริงจังมาก คนอิตาลีจึงใช้ Ti voglio bene บ่อยกว่าในชีวิตประจำวัน", "mi manchi สิ่งที่คิดถึงเป็นประธาน: Mi manca la Thailandia (ฉันคิดถึงเมืองไทย)", "ปิดท้ายข้อความด้วย Baci! หรือ Un bacio! เหมือนส่งจุ๊บ"]
  },
  games: ["parole", "immagini", "memory", "duello", "frasi"]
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
