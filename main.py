from fastapi import FastAPI
from pydantic import BaseModel
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI()

# ✅ CORS FIX (VERY IMPORTANT)
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class StudyInput(BaseModel):
    subjects: list[str]
    total_hours: int

# 🧠 Agent Logic
def generate_plan(subjects, total_hours):
    if len(subjects) == 0:
        return {}

    hours_per_subject = round(total_hours / len(subjects), 2)
    plan = {}

    for subject in subjects:
        plan[subject] = hours_per_subject

    return plan

@app.post("/plan")
def create_plan(data: StudyInput):
    plan = generate_plan(data.subjects, data.total_hours)
    return {"plan": plan}

@app.get("/")
def home():
    return {"message": "AI Study Planner Running"}