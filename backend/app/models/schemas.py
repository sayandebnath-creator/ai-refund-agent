from pydantic import BaseModel
from typing import List


class LogStep(BaseModel):
    step: str
    result: str


class ChatResponse(BaseModel):
    reply: str
    logs: List[LogStep]