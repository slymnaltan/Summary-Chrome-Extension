from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from fastapi.staticfiles import StaticFiles
from fastapi.responses import FileResponse
import os
from models.schemas import AnalyzeRequest, AnalyzeResponse
from services.summarizer import summarize_text
from services.keypoints import extract_keypoints
from services.tts import text_to_speech

app = FastAPI(title="Sayfa Özet Asistanı API")

# CORS ayarları
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Audio dosyaları için static mount
os.makedirs("output/audio", exist_ok=True)
app.mount("/audio", StaticFiles(directory="output/audio"), name="audio")

@app.get("/")
async def root():
    return {"message": "Sayfa Özet Asistanı API çalışıyor"}

@app.post("/analyze", response_model=AnalyzeResponse)
async def analyze_page(request: AnalyzeRequest):
    try:
        # İçeriği al
        content = request.content.get('fullText', '')
        
        if not content or len(content) < 50:
            raise HTTPException(status_code=400, detail="İçerik çok kısa veya boş")
        
        # Özet çıkar
        summary = summarize_text(content)
        
        # Önemli noktaları çıkar
        keypoints = extract_keypoints(content, summary)
        
        # TTS oluştur (async)
        audio_filename = await text_to_speech(summary, keypoints)
        audio_url = f"/audio/{audio_filename}" if audio_filename else None
        
        return AnalyzeResponse(
            summary=summary,
            keypoints=keypoints,
            audio_url=audio_url
        )
    
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
