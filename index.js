import express from 'express';
import { GoogleGenAI } from '@google/genai';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';

dotenv.config();

const app = express();
const port = process.env.PORT || 3000;

// Resolve __dirname in ES modules
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Middleware
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

// Initialize Google Gen AI
const ai = new GoogleGenAI({
    apiKey: process.env.GEMINI_API_KEY
});

app.post('/api/chat', async (req, res) => {
    try {
        const { message } = req.body;
        
        if (!message) {
            return res.status(400).json({ error: 'Pesan tidak boleh kosong' });
        }

        const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: message,
            config: {
                systemInstruction: "Kamu adalah ChefMate AI, asisten kuliner yang membantu pengguna mengenai resep makanan, rekomendasi menu, tips memasak, meal plan, dan informasi gizi.",
            }
        });

        res.json({ result: response.text });
    } catch (error) {
        console.error('Error in chat API:', error);
        res.status(500).json({ error: 'Terjadi kesalahan pada server saat memproses pesan.' });
    }
});

// Start the server
app.listen(port, () => {
    console.log(`ChefMate AI server berjalan di http://localhost:${port}`);
});
