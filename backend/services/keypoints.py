import nltk
from collections import Counter
import re

# NLTK verilerini indir (ilk çalıştırmada)
try:
    nltk.data.find('tokenizers/punkt_tab')
except LookupError:
    print("NLTK verileri indiriliyor...")
    nltk.download('punkt_tab')
    nltk.download('punkt')
    nltk.download('stopwords')

def extract_keypoints(text, summary, num_points=5):
    """Metinden önemli noktaları çıkar"""
    try:
        # Cümlelere ayır
        sentences = nltk.sent_tokenize(text)
        
        # Çok kısa cümleleri filtrele
        sentences = [s for s in sentences if len(s.split()) > 5]
        
        if len(sentences) == 0:
            return ["İçerik analiz edilemedi"]
        
        # Özetteki anahtar kelimeleri bul
        summary_words = set(summary.lower().split())
        
        # Her cümlenin önem skorunu hesapla
        sentence_scores = []
        for sentence in sentences:
            words = set(sentence.lower().split())
            # Özetteki kelimelerle kesişim
            score = len(words.intersection(summary_words))
            sentence_scores.append((sentence, score))
        
        # En yüksek skorlu cümleleri al
        sentence_scores.sort(key=lambda x: x[1], reverse=True)
        
        # En önemli noktaları seç
        keypoints = []
        for sentence, score in sentence_scores[:num_points]:
            # Cümleyi temizle ve kısalt
            clean_sentence = sentence.strip()
            if len(clean_sentence) > 150:
                clean_sentence = clean_sentence[:150] + "..."
            keypoints.append(clean_sentence)
        
        return keypoints if keypoints else ["Önemli nokta bulunamadı"]
    
    except Exception as e:
        print(f"Anahtar nokta çıkarma hatası: {e}")
        return ["Analiz sırasında hata oluştu"]
