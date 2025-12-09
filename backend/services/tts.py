import edge_tts
import uuid
import os
from datetime import datetime

async def text_to_speech(summary, keypoints):
    """Metni sese çevir - Edge TTS kullanarak (async)"""
    try:
        # Tam metni oluştur - daha doğal
        full_text = f"Here's a summary of the page. {summary}. "
        
        if keypoints and len(keypoints) > 0:
            full_text += "Now, let me highlight the key points. "
            for i, point in enumerate(keypoints, 1):
                full_text += f"Point {i}: {point}. "
        
        # Dosya adı oluştur
        filename = f"summary_{uuid.uuid4().hex[:8]}_{datetime.now().strftime('%Y%m%d_%H%M%S')}.mp3"
        filepath = os.path.join("output", "audio", filename)
        
        # Klasörün var olduğundan emin ol
        os.makedirs(os.path.dirname(filepath), exist_ok=True)
        
        # Edge TTS ile ses oluştur
        # Sesler:
        # en-US-AriaNeural - Kadın, doğal
        # en-US-GuyNeural - Erkek, doğal
        # en-US-JennyNeural - Kadın, arkadaşça
        # en-GB-SoniaNeural - İngiliz aksanı, kadın
        
        communicate = edge_tts.Communicate(text=full_text, voice="en-US-AriaNeural", rate="+5%", pitch="+0Hz")
        await communicate.save(filepath)
        
        print(f"TTS başarılı: {filename}")
        return filename
    
    except Exception as e:
        print(f"TTS hatası: {e}")
        return None
