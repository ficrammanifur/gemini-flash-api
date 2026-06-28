# 🍽️ ChefMate AI

ChefMate AI adalah asisten kuliner virtual yang dirancang untuk membantu Anda menemukan inspirasi masakan, merencanakan menu harian, serta memberikan informasi seputar resep dan gizi. Aplikasi ini dibangun dengan mengintegrasikan Google Gemini API secara langsung melalui antarmuka web yang sederhana dan interaktif.

---

## ✨ Fitur

* Chat dengan Gemini AI
* Rekomendasi resep makanan
* Rekomendasi menu
* Meal Plan sederhana
* Tips memasak
* Informasi gizi

---

## 📂 Struktur Project

```text
gemini-chatbot-api/
│
├── public/
│   ├── index.html
│   ├── style.css
│   └── script.js
│
├── index.js
├── package.json
├── .env.example
├── .gitignore
└── README.md
```

---

## 🛠️ Teknologi

* Node.js
* Express.js
* Google Gemini API (@google/genai)
* HTML5
* CSS3
* Vanilla JavaScript
* dotenv

---

## ⚙️ Instalasi

1. Clone repository
   ```bash
   git clone <repository_url>
   ```
2. Masuk ke folder project
   ```bash
   cd gemini-chatbot-api
   ```
3. Install dependensi
   ```bash
   npm install
   ```
4. Salin `.env.example` menjadi `.env`
   ```bash
   cp .env.example .env
   ```
5. Isi `GEMINI_API_KEY`
   Buka file `.env` dan masukkan API Key Gemini Anda.
6. Jalankan project menggunakan perintah:
   ```bash
   npm start
   ```

---

## 🌐 Menjalankan Aplikasi

Aplikasi dapat diakses melalui browser pada alamat berikut:

http://localhost:3000

atau 

http://IP_RASPBERRY_PI:3000

jika diakses dari perangkat lain dalam jaringan yang sama.

---

## 📡 API Endpoint

### GET /

Menampilkan halaman utama.

Response:
HTML

---

### POST /api/chat

Content-Type:
application/json

Request:

```json
{
  "message": "Saya punya telur, mie, dan keju. Masak apa ya?"
}
```

Response:

```json
{
  "result": "..."
}
```

Endpoint ini mengirim pesan ke Gemini API dan mengembalikan jawaban AI untuk kemudian ditampilkan di antarmuka chat.

---

## 🏗️ Arsitektur Aplikasi

```text
Browser
↓
HTML + CSS + JavaScript
↓
Express Server
↓
Gemini API
↓
Response JSON
↓
Browser
```

---

## 📸 Tampilan Aplikasi

![ChefMate AI](docs/screenshot.png)

---

## 🚀 Pengembangan Selanjutnya

* Riwayat Chat
* Upload Gambar Makanan
* Analisis Nutrisi
* Meal Planner Mingguan
* Export Chat
* Dark Mode

---

## 👨💻 Pembuat

Nama:
**Ficram Manifur Farissa**

Project:
ChefMate AI

Dibuat sebagai project pembelajaran Google Gemini API menggunakan Node.js dan Express.
