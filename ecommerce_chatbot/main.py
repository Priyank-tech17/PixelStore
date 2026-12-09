from fastapi import FastAPI
from pydantic import BaseModel
from chatbot import chat_with_bot
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_methods=["*"],
    allow_headers=["*"],
)


class ChatRequest(BaseModel):
    message: str


@app.post("/chat")
async def chat(request: ChatRequest):

    response = chat_with_bot(request.message)

    return {
        "reply": response
    }