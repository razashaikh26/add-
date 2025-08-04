from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel

app = FastAPI(title="Addition API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)  # Fixed: Added missing closing parenthesis

class AdditionRequest(BaseModel):
    num1: float
    num2: float

class AdditionResponse(BaseModel):
    result: float

# Add a root endpoint to fix 404 error
@app.get("/")
async def root():
    return {"Helloooooo working well"}

@app.post("/add", response_model=AdditionResponse)
async def add_numbers(request: AdditionRequest):
    try:
        result = request.num1 + request.num2
        return AdditionResponse(result=result)
    except Exception as e:
        raise HTTPException(status_code=400, detail=str(e))

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
