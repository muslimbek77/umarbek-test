# 📝 Online Test Tizimi

**Muallif:** Abdurayimov Umarbek Abdushukur o'g'li  
**Guruh:** 503

## 🎯 Loyiha Haqida

JavaScript texnologiyasi yordamida yaratilgan to'liq funksional online test platformasi. Platforma XLSX formatidagi fayllardan savollarni yuklash, testlarni onlayn ulashish va real-time reyting tizimi imkoniyatini beradi.

## ✨ Asosiy Imkoniyatlar

### 📂 XLSX Fayl Yuklash
- Excel faylidan avtomatik savollar import qilish
- Namuna fayl yuklab olish imkoniyati
- To'g'ri formatlangan fayllarni qabul qilish
- **✅ YANGI:** Yuklangandan keyin testni saqlash va ulashish

### 📝 Test Yaratish
- **Fan/Mavzu tanlash** (masalan: Matematika, Fizika)
- **Test nomi** (masalan: Algebra - 10 savol)
- **Tavsif** kiritish imkoniyati
- Har bir test uchun alohida ma'lumotlar

### 🔗 Test Ulashish
- Har bir test uchun **noyob link** generatsiya
- LocalStorage orqali saqlash
- **Bir klik** bilan linkni nusxalash
- Link orqali testni yuklab olish

### 👤 Test Yechish
- **Ism kiritish** majburiy
- Interaktiv interfeys
- Real-time taymer
- Savollar orasida navigatsiya
- Javoblarni tahrirlash

### 🏆 Reyting Tizimi
- **Real-time reyting jadvali**
- Top 50 natijalar saqlanadi
- **Ball va vaqt** bo'yicha saralash
- 🥇🥈🥉 Medal tizimi (1-3 o'rin)
- Har bir ishtirokchi uchun:
  - Ism
  - Ball (%)
  - Sarflangan vaqt
  - Sana

### 🎉 Natijalar
- Ball foizi
- To'g'ri/noto'g'ri javoblar soni
- Sarflangan vaqt
- **Reyting jadvalidagi o'rni**
- Har savol uchun batafsil tahlil

## 📁 Fayl Strukturasi

```
online-test/
│
├── index.html          # Asosiy HTML strukturasi (121 qator)
├── style.css           # CSS dizayn (614 qator)
├── script.js           # JavaScript mantiq (657 qator)
└── README.md           # Dokumentatsiya
```

## 🚀 Ishga Tushirish

1. Fayllarni yuklab oling
2. `index.html` ni brauzerda oching
3. Yoki local server orqali ishga tushiring:
   ```bash
   python -m http.server 8000
   # yoki
   npx serve
   ```

## 📄 XLSX Fayl Formati

| A ustun | B ustun | C ustun | D ustun | E ustun | F ustun |
|---------|---------|---------|---------|---------|---------|
| Savol   | A variant | B variant | C variant | D variant | To'g'ri javob |

**Namuna:**
| Savol | A | B | C | D | To'g'ri |
|-------|---|---|---|---|---------|
| O'zbekiston mustaqillikka qachon erishgan? | 1990 | 1991 | 1992 | 1993 | B |

## 💡 Qo'llanma

### 1️⃣ Test Yaratish (XLSX orqali)
1. Excel faylini tayyorlang (yuqoridagi formatda)
2. "Fayl Tanlash" tugmasini bosing
3. **Fan/Mavzu kiriting** (masalan: Matematika)
4. **Test nomini kiriting** (masalan: Algebra - 10 savol)
5. **Tavsif qo'shing** (ixtiyoriy)
6. "Testni Saqlash va Ulashish" tugmasini bosing
7. Link avtomatik nusxalanadi! ✅

### 2️⃣ Test Yaratish (Qo'lda)
1. "Yangi Savol Qo'shish" tugmasini bosing
2. Savollar va variantlarni kiriting
3. To'g'ri javobni belgilang
4. "Testni Saqlash" tugmasini bosing
5. Link yaratiladi

### 3️⃣ Test Ulashish
- Saqlangan testlar ro'yxatidan "🔗 Link" tugmasini bosing
- Yoki test yaratishda avtomatik nusxalangan linkni ulashing

### 4️⃣ Test Yechish
1. Link orqali testga kiring
2. **Ismingizni kiriting** (reyting uchun)
3. Test ma'lumotlarini ko'ring
4. **Reyting jadvalini** ko'ring (mavjud bo'lsa)
5. "Testni Boshlash" tugmasini bosing
6. Savollarga javob bering
7. "Testni Yakunlash" tugmasini bosing
8. Natijangiz va reytingdagi o'rningizni ko'ring! 🎉

## 🏆 Reyting Tizimi

### Saralash Tartibi:
1. **Ball** (yuqoridan pastga)
2. **Vaqt** (tez yechganlar yuqorida)

### Namuna Reyting:
```
🥇 #1 - Ali Valiyev      95% ⏱️ 8:45
🥈 #2 - Vali Aliyev      92% ⏱️ 9:12
🥉 #3 - Sardor Karimov   90% ⏱️ 8:30
#4 - Kamola Rahimova     88% ⏱️ 10:05
```

## 🛠️ Texnologiyalar

- **HTML5** - Markup
- **CSS3** - Dizayn va animatsiya
- **JavaScript (ES6+)** - Mantiq va funksiyalar
- **SheetJS (XLSX.js)** - Excel fayllarni o'qish
- **LocalStorage** - Ma'lumotlarni saqlash
- **SessionStorage** - Foydalanuvchi ismini vaqtinchalik saqlash

## 🎨 Xususiyatlar

- ✅ Responsive dizayn (mobil qurilmalar uchun)
- ✅ Zamonaviy gradient ranglar
- ✅ Smooth animatsiyalar
- ✅ Intuitiv interfeys
- ✅ Real-time validatsiya
- ✅ Offline ishlash
- ✅ **Real-time reyting tizimi**
- ✅ **Fan/Mavzu belgilash**
- ✅ **Ishtirokchilar ismi bilan**

## 📊 Browser Qo'llab-quvvatlash

- ✅ Chrome (tavsiya etiladi)
- ✅ Firefox
- ✅ Safari
- ✅ Edge
- ⚠️ IE11 (cheklangan)

## 🔒 Ma'lumotlar Xavfsizligi

- Barcha ma'lumotlar faqat foydalanuvchi brauzerida (LocalStorage) saqlanadi
- Serverga hech qanday ma'lumot yuborilmaydi
- Offline rejimda ishlaydi
- Reyting ma'lumotlari har bir qurilmada alohida

## 🆕 Yangi Xususiyatlar (v2.0)

### ✨ Qo'shilgan:
- 🏆 **Real-time reyting tizimi**
- 📝 **Fan/Mavzu tanlash**
- 👤 **Ishtirokchilar ismi**
- ⏱️ **Vaqtni hisoblash**
- 🥇 **Medal tizimi** (Top 3)
- 🔗 **Bir klik bilan link nusxalash**
- 📊 **Top 50 reyting**
- 🎯 **Test ma'lumotlari** (fan, nom, tavsif)

### 🐛 Tuzatilgan:
- ✅ XLSX fayl yuklanganda "savollar yo'q" xatosi
- ✅ Yuklangan test uchun ulashish funksiyasi
- ✅ Test linkini nusxalash imkoniyati

## 📝 Versiya Tarixi

### v2.0.0 (2025-12-01) 🎉
- 🏆 Reyting tizimi qo'shildi
- 📝 Fan/Mavzu tanlash
- 👤 Ishtirokchilar ismi
- ⏱️ Vaqt hisoblash
- 🔗 Link ulashish yaxshilandi
- 🐛 XLSX yuklash muammosi hal qilindi

### v1.0.0 (2025-12-01)
- ✨ Asosiy funksiyalar qo'shildi
- 📂 XLSX yuklash
- ✍️ Qo'lda savol qo'shish
- 🔗 Link orqali ulashish
- 📊 Natijalarni ko'rsatish

## 👨‍💻 Muallif

**Abdurayimov Umarbek Abdushukur o'g'li**  
503-Guruh

## 📞 Aloqa

Savol va takliflar uchun:
- Email: [sizning@email.uz]
- GitHub: [github.com/sizning-profil]

## 📜 Litsenziya

MIT License - Bu loyihani erkin foydalanish, o'zgartirish va tarqatish mumkin.

---

**© 2025 Abdurayimov Umarbek. Barcha huquqlar himoyalangan.**

## 🚀 Ishga Tushirish

1. Fayllarni yuklab oling
2. `index.html` ni brauzerda oching
3. Yoki local server orqali ishga tushiring:
   ```bash
   python -m http.server 8000
   # yoki
   npx serve
   ```

## 📄 XLSX Fayl Formati

| A ustun | B ustun | C ustun | D ustun | E ustun | F ustun |
|---------|---------|---------|---------|---------|---------|
| Savol   | A variant | B variant | C variant | D variant | To'g'ri javob |

**Namuna:**
| Savol | A | B | C | D | To'g'ri |
|-------|---|---|---|---|---------|
| O'zbekiston mustaqillikka qachon erishgan? | 1990 | 1991 | 1992 | 1993 | B |

## 💡 Qo'llanma

### Test Yaratish
1. XLSX fayl tayyorlang yoki qo'lda savol kiriting
2. "Testni Saqlash" tugmasini bosing
3. Test nomi bering

### Test Ulashish
1. Test yarating va saqlang
2. Paydo bo'lgan linkni nusxalang
3. Boshqalar bilan ulashing

### Test Yechish
1. Link orqali yoki saqlovdan testni yuklang
2. "Testni Boshlash" tugmasini bosing
3. Savollarga javob bering
4. "Testni Yakunlash" tugmasini bosing

## 🛠️ Texnologiyalar

- **HTML5** - Markup
- **CSS3** - Dizayn va animatsiya
- **JavaScript (ES6+)** - Mantiq va funksiyalar
- **SheetJS (XLSX.js)** - Excel fayllarni o'qish
- **LocalStorage** - Ma'lumotlarni saqlash

## 🎨 Xususiyatlar

- ✅ Responsive dizayn (mobil qurilmalar uchun)
- ✅ Zamonaviy gradient ranglar
- ✅ Smooth animatsiyalar
- ✅ Intuitiv interfeys
- ✅ Real-time validatsiya
- ✅ Offline ishlash

## 📊 Browser Qo'llab-quvvatlash

- ✅ Chrome (tavsiya etiladi)
- ✅ Firefox
- ✅ Safari
- ✅ Edge
- ⚠️ IE11 (cheklangan)

## 🔒 Ma'lumotlar Xavfsizligi

- Barcha ma'lumotlar faqat foydalanuvchi brauzerida (LocalStorage) saqlanadi
- Serverga hech qanday ma'lumot yuborilmaydi
- Offline rejimda ishlaydi

## 📝 Versiya Tarixi

### v1.0.0 (2025-12-01)
- ✨ Asosiy funksiyalar qo'shildi
- 📂 XLSX yuklash
- ✍️ Qo'lda savol qo'shish
- 🔗 Link orqali ulashish
- 📊 Natijalarni ko'rsatish

## 👨‍💻 Muallif

**Abdurayimov Umarbek Abdushukur o'g'li**  
503-Guruh

## 📞 Aloqa

Savol va takliflar uchun:
- Email: [sizning@email.uz]
- GitHub: [github.com/sizning-profil]

## 📜 Litsenziya

MIT License - Bu loyihani erkin foydalanish, o'zgartirish va tarqatish mumkin.

---

**© 2025 Abdurayimov Umarbek. Barcha huquqlar himoyalangan.**
