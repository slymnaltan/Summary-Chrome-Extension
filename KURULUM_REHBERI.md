# 🚀 Kurulum Rehberi

## Adım 1: Backend Kurulumu

### 1.1 Python Sanal Ortamı Oluştur
```bash
cd backend
python -m venv venv
```

### 1.2 Sanal Ortamı Aktifleştir
**Windows:**
```bash
venv\Scripts\activate
```

**Linux/Mac:**
```bash
source venv/bin/activate
```

### 1.3 Gereksinimleri Yükle
```bash
pip install -r requirements.txt
```

⚠️ **Not:** İlk kurulumda AI modelleri indirilecek, bu 5-10 dakika sürebilir.

### 1.4 Sunucuyu Başlat
```bash
python main.py
```

✅ Sunucu `http://localhost:8000` adresinde çalışacak

## Adım 2: Chrome Eklentisi Kurulumu

### 2.1 İkon Ekle
`chrome-extension/assets/` klasörüne `icon.png` dosyası ekle (128x128 piksel önerilir)

### 2.2 Chrome'da Yükle
1. Chrome'da `chrome://extensions/` adresine git
2. Sağ üstten **"Geliştirici modu"** aktifleştir
3. **"Paketlenmemiş öğe yükle"** butonuna tıkla
4. `chrome-extension` klasörünü seç

✅ Eklenti yüklendi!

## Adım 3: Test Et

1. Backend sunucusunun çalıştığından emin ol
2. Herhangi bir web sayfasına git (örn: Wikipedia)
3. Chrome eklentisi ikonuna tıkla
4. **"Sayfayı Analiz Et"** butonuna bas
5. Sonuçları gör ve **"Sesli Dinle"** ile dinle

## 🔧 Sorun Giderme

### Backend çalışmıyor
- Python 3.8+ yüklü olduğundan emin ol
- Sanal ortamın aktif olduğunu kontrol et
- Port 8000'in kullanımda olmadığını kontrol et

### Eklenti çalışmıyor
- Backend sunucusunun çalıştığından emin ol
- Chrome konsolunda hata var mı kontrol et (F12)
- Eklentiyi yeniden yükle

### TTS çalışmıyor
- İlk çalıştırmada model indiriliyor, bekle
- Disk alanının yeterli olduğunu kontrol et

## 📚 Ek Bilgiler

### TTS Modeli Hakkında
Proje Microsoft SpeechT5 TTS modelini kullanıyor:
- İngilizce destekli
- Yüksek kaliteli ses çıktısı
- İlk kulanımda model ve speaker embeddings indirilir (~500MB)
- Offline çalışır

### Port Değiştirme
`backend/main.py` dosyasının son satırında:
```python
uvicorn.run(app, host="0.0.0.0", port=8000)  # 8000 yerine başka port
```

`chrome-extension/popup.js` dosyasında:
```javascript
const API_URL = 'http://localhost:8000';  // Port numarasını değiştir
```

## ✅ Başarılı Kurulum Kontrolü

- [ ] Backend sunucusu çalışıyor
- [ ] Chrome eklentisi yüklü
- [ ] Test sayfasında analiz çalışıyor
- [ ] Özet ve önemli noktalar görünüyor
- [ ] Sesli anlatım çalışıyor

Tebrikler! 🎉 Sistem hazır.
