const TTS=("speechSynthesis" in window)&&typeof SpeechSynthesisUtterance!=="undefined";
let ttsWarned=false,ttsUnlocked=false;
function noTTS(){if(ttsWarned)return;ttsWarned=true;const d=document.createElement("div");d.setAttribute("role","status");
d.style.cssText="position:fixed;left:50%;bottom:16px;transform:translateX(-50%);z-index:99;max-width:92vw;background:#12224a;color:#fff;font:15px/1.4 Sarabun,sans-serif;padding:12px 16px;border-radius:14px;box-shadow:0 8px 24px rgba(0,0,0,.35);text-align:center";
d.textContent="เครื่องนี้เล่นเสียงในแอปไม่ได้ ลองเปิดลิงก์เกมใน Chrome หรือ Safari แทน";document.body.appendChild(d);setTimeout(()=>d.remove(),7000)}
function say(text,lang){
  if(!TTS){noTTS();return}
  try{const s=speechSynthesis;if(s.speaking||s.pending)s.cancel();if(s.paused)s.resume();
    const u=new SpeechSynthesisUtterance(text);u.lang=lang;u.rate=.9;u.volume=1;
    const vs=s.getVoices(),L=lang.toLowerCase();
    const v=vs.find(x=>x.lang.replace("_","-").toLowerCase()===L)||vs.find(x=>x.lang.toLowerCase().startsWith(L.slice(0,2)));
    if(v)u.voice=v;else if(vs.length&&!vs.some(x=>x.lang.toLowerCase().startsWith(L.slice(0,2))))noTTS();
    s.speak(u)}catch(e){noTTS()}
}
if(TTS){try{speechSynthesis.getVoices();speechSynthesis.addEventListener&&speechSynthesis.addEventListener("voiceschanged",()=>{})}catch(e){}}
document.addEventListener("pointerup",()=>{if(!TTS||ttsUnlocked)return;ttsUnlocked=true;try{const u=new SpeechSynthesisUtterance(" ");u.volume=0;speechSynthesis.speak(u)}catch(e){}},{capture:true});
