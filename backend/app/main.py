from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from .routers import quizzes, attempts

app = FastAPI(title="E-Learning Quiz Platform API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_headers=["*"],
    allow_methods=["*"],
)

app.include_router(quizzes.router)
app.include_router(attempts.router)

@app.get("/")
def root():
    return {"message": "Welcome to the E-Learning Quiz Platform API"}
