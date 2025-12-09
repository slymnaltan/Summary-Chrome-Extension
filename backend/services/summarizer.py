from transformers import pipeline
import re

# Özet modeli (ilk çalıştırmada indirilecek)
summarizer = None

def get_summarizer():
    global summarizer
    if summarizer is None:
        # Türkçe destekli özet modeli
        summarizer = pipeline("summarization", model="facebook/bart-large-cnn")
    return summarizer

def clean_text(text):
    """Metni temizle"""
    # Fazla boşlukları temizle
    text = re.sub(r'\s+', ' ', text)
    # Özel karakterleri temizle
    text = re.sub(r'[^\w\s.,!?;:\-()]', '', text)
    return text.strip()

def summarize_text(text, max_length=300, min_length=100):
    """Metni özetle"""
    try:
        # Metni temizle
        text = clean_text(text)
        
        # Çok uzun metinleri parçala
        max_input_length = 1024
        if len(text) > max_input_length:
            text = text[:max_input_length]
        
        # Çok kısa metinler için özet yapma
        if len(text) < 100:
            return text
        
        # Özet oluştur
        model = get_summarizer()
        summary = model(text, max_length=max_length, min_length=min_length, do_sample=False)
        
        return summary[0]['summary_text']
    
    except Exception as e:
        print(f"Özetleme hatası: {e}")
        # Hata durumunda basit özet
        sentences = text.split('.')
        return '. '.join(sentences[:3]) + '.'
