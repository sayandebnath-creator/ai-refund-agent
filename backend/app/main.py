from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel

from app.agent.agent import process_refund_request

app = FastAPI(title="AI Refund Agent")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class ChatRequest(BaseModel):
    message: str

@app.get("/")
def health_check():
    return {"status": "running"}

@app.post("/chat")
def chat(req: ChatRequest):
    result = process_refund_request(req.message)
    return result