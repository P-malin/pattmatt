Patt&Matt — เว็บไซต์เกมฝึกภาษาอิตาลี
=====================================

ไฟล์ในโฟลเดอร์นี้
- index.html            หน้ารวมเกม (หน้าแรก)
- games/                เกมทั้ง 6 เกม
- logo.jpg, icon-*.png  โลโก้และไอคอน
- manifest.webmanifest  ให้กด "เพิ่มลงหน้าจอโฮม" แล้วเปิดเหมือนแอป

ใส่ลิงก์ TikTok
- เปิด index.html ด้วยโปรแกรมแก้ข้อความ หาบรรทัด
  const TIKTOK_URL="";
  แล้วใส่ลิงก์ช่อง เช่น const TIKTOK_URL="https://www.tiktok.com/@ชื่อช่อง";

ขึ้นเว็บฟรี (เลือกทางใดทางหนึ่ง)
1) Netlify Drop (ง่ายสุด)
   - สมัคร/ล็อกอิน netlify.com แล้วเปิด app.netlify.com/drop
   - ลากโฟลเดอร์นี้ (หรือไฟล์ zip) วางลงในกรอบ ได้ลิงก์ ...netlify.app ทันที
   - จะแก้เว็บ: ลากโฟลเดอร์ใหม่ไปวางในหน้า Deploys ของโปรเจกต์เดิม
2) GitHub Pages
   - สร้าง repository แบบ Public แล้วอัปโหลดไฟล์ทั้งหมด
   - Settings > Pages > Branch: main > Save ได้ลิงก์ ชื่อผู้ใช้.github.io/ชื่อrepo
3) Cloudflare Pages
   - Workers & Pages > Create > Pages > Upload assets แล้วลาก zip วาง ได้ลิงก์ ...pages.dev

เครดิต
- flags.woff2: ฟอนต์ธงชาติจาก Twemoji (CC BY 4.0) ผ่าน country-flag-emoji-polyfill (MIT)
  ช่วยให้ธงชาติแสดงเป็นรูปบน Windows
