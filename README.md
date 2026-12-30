# การ์ดอวยพรปีใหม่

เว็บหน้าเดียว ทำด้วย Vue 3 + Vite ไม่มี backend

## รันในเครื่อง

ต้องมี Node 22 ขึ้นไป

```bash
npm install
npm run dev
```

เปิดลิงก์ที่ขึ้นใน terminal ถ้าอยากล้างผลแล้วเริ่มใหม่ ให้เติม `?reset=1` ท้ายลิงก์

## แก้ข้อความและของขวัญ

แก้ที่ `src/config.js` ไฟล์เดียว รวมถึงชื่อที่ขึ้นตอนส่งลิงก์ (`pageTitle`)

## เปิด GitHub Pages

1. สร้าง repo แบบ public ชื่อ `hpny-2027` แล้ว push โค้ดขึ้น branch `main`
2. ไปที่ Settings > Pages ตรง Source เลือก **GitHub Actions**
3. ไปที่แท็บ Actions เลือก **Deploy to GitHub Pages** แล้วกด Run workflow
4. เปิดเว็บที่ `https://<username>.github.io/hpny-2027/`

ครั้งต่อไปแค่ push เข้า `main` เว็บจะอัปเดตเอง

ถ้าใช้ชื่อ repo อื่น ตอน deploy จะใช้ชื่อจริงให้เอง ส่วนตอนรันในเครื่องแก้ที่ `repo` ใน `vite.config.js`
