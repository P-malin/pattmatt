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
  unlocked: id => id === 1 || !!(window.PM.progress()[id - 1] || {}).passed,
  PASS: 0.8
};
