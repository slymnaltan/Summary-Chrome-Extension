from pydantic import BaseModel
from typing import List, Dict, Optional

class AnalyzeRequest(BaseModel):
    content: Dict[str, str]
    url: str
    title: str

class AnalyzeResponse(BaseModel):
    summary: str
    keypoints: List[str]
    audio_url: Optional[str] = None
