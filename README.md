# 📄 Sayfa Özet Asistanı

Chrome eklentisi ile web sayfalarını analiz eden, özet çıkaran ve sesli anlatım yapan AI destekli asistan.

## 🚀 Özellikler

- ✅ Web sayfası içeriğini otomatik analiz
- ✅ AI ile akıllı özet çıkarma
- ✅ Önemli noktaları vurgulama
- ✅ Sesli anlatım (TTS)
- ✅ Kullanımı kolay Chrome eklentisi

## 📁 Proje Yapısı

```
project-root/
├── chrome-extension/         # Chrome eklentisi
│   ├── manifest.json
│   ├── popup.html
│   ├── popup.js
│   ├── popup.css
│   ├── background.js
│   ├── content.js
│   └── assets/
│       └── icon.png
├── backend/                  # Python FastAPI API
│   ├── main.py
│   ├── requirements.txt
│   ├── services/
│   │   ├── summarizer.py
│   │   ├── keypoints.py
│   │   └── tts.py
│   ├── models/
│   │   └── schemas.py
│   └── output/
│       └── audio/
└── README.md
```

## 🛠️ Kurulum

### Backend Kurulumu

1. Python sanal ortamı oluştur:
```bash
cd backend
python -m venv venv
```

2. Sanal ortamı aktifleştir:
```bash
# Windows
venv\Scripts\activate

# Linux/Mac
source venv/bin/activate
```

3. Gereksinimleri yükle:
```bash
pip install -r requirements.txt
```

4. Sunucuyu başlat:
```bash
python main.py
```

API şu adreste çalışacak: `http://localhost:8000`

### Chrome Eklentisi Kurulumu

1. Chrome'da `chrome://extensions/` adresine git
2. Sağ üstten "Geliştirici modu"nu aktifleştir
3. "Paketlenmemiş öğe yükle" butonuna tıkla
4. `chrome-extension` klasörünü seç

## 📖 Kullanım

1. Backend sunucusunun çalıştığından emin ol
2. Analiz etmek istediğin web sayfasına git
3. Chrome eklentisi ikonuna tıkla
4. "Sayfayı Analiz Et" butonuna bas
5. Özet ve önemli noktaları gör
6. "Sesli Dinle" ile sesli anlatımı başlat

## 🔧 Teknolojiler

- **Frontend**: Chrome Extension API, Vanilla JavaScript
- **Backend**: FastAPI, Python
- **AI Modelleri**: 
  - Transformers (BART) - Özet çıkarma
  - Microsoft SpeechT5 - Sesli anlatım (TTS)
  - NLTK - Metin işleme

## 📝 Notlar

- İlk çalıştırmada AI modelleri indirilecek (birkaç dakika sürebilir)
- TTS modeli (Microsoft SpeechT5) İngilizce desteklidir
- Backend varsayılan olarak `localhost:8000` portunda çalışır
- İlk TTS çağrısı biraz yavaş olabilir (model yükleniyor)

## 🤝 Katkıda Bulunma

Pull request'ler memnuniyetle karşılanır!

## 📄 Lisans

MIT
