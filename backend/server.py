from fastapi import FastAPI, APIRouter, HTTPException, Depends
from fastapi.security import HTTPBearer, HTTPAuthorizationCredentials
from dotenv import load_dotenv
from starlette.middleware.cors import CORSMiddleware
from motor.motor_asyncio import AsyncIOMotorClient
import os
import logging
from pathlib import Path
from pydantic import BaseModel, Field, ConfigDict
from typing import List, Optional
import uuid
from datetime import datetime, timezone, timedelta
import jwt
import secrets

ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

# MongoDB connection
mongo_url = os.environ.get('MONGO_URL', 'mongodb://localhost:27017')
client = AsyncIOMotorClient(mongo_url, serverSelectionTimeoutMS=1000)
db = client[os.environ.get('DB_NAME', 'coe_portal')]

# JWT Configuration
JWT_SECRET = os.environ.get('JWT_SECRET', secrets.token_hex(32))
JWT_ALGORITHM = "HS256"
JWT_EXPIRATION_HOURS = 24

# Valid credentials (hardcoded for this portal)
VALID_CREDENTIALS = {
    "student_id": "E23CSEU0240",
    "password": "BU@#0240"
}

# Student data
STUDENT_DATA = {
    "student_id": "E23CSEU0240",
    "name": "SUMUKH CHHABRA",
    "program": "B.Tech CSE",
    "academic_year": "2025–2026",
    "semester": 6,
    "profile_photo": "https://customer-assets.emergentagent.com/job_coe-portal-1/artifacts/k7zpnk48_IMG_4367.JPG"
}

# Create the main app without a prefix
app = FastAPI()

# Create a router with the /api prefix
api_router = APIRouter(prefix="/api")

security = HTTPBearer()

# Define Models
class LoginRequest(BaseModel):
    student_id: str
    password: str

class LoginResponse(BaseModel):
    token: str
    student: dict

class StudentProfile(BaseModel):
    student_id: str
    name: str
    program: str
    academic_year: str
    semester: int
    profile_photo: str

class StatusCheck(BaseModel):
    model_config = ConfigDict(extra="ignore")
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    client_name: str
    timestamp: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))

class StatusCheckCreate(BaseModel):
    client_name: str

# JWT Helper functions
def create_token(student_id: str) -> str:
    payload = {
        "sub": student_id,
        "exp": datetime.now(timezone.utc) + timedelta(hours=JWT_EXPIRATION_HOURS),
        "iat": datetime.now(timezone.utc)
    }
    return jwt.encode(payload, JWT_SECRET, algorithm=JWT_ALGORITHM)

def verify_token(token: str) -> Optional[str]:
    try:
        payload = jwt.decode(token, JWT_SECRET, algorithms=[JWT_ALGORITHM])
        return payload.get("sub")
    except jwt.ExpiredSignatureError:
        return None
    except jwt.InvalidTokenError:
        return None

async def get_current_user(credentials: HTTPAuthorizationCredentials = Depends(security)) -> str:
    token = credentials.credentials
    student_id = verify_token(token)
    if not student_id:
        raise HTTPException(status_code=401, detail="Invalid or expired token")
    return student_id

# Auth endpoints
@api_router.post("/auth/login", response_model=LoginResponse)
async def login(request: LoginRequest):
    if request.student_id != VALID_CREDENTIALS["student_id"] or request.password != VALID_CREDENTIALS["password"]:
        raise HTTPException(
            status_code=401, 
            detail="Invalid credentials. Please contact COE Office."
        )
    
    token = create_token(request.student_id)
    
    # Log the login
    try:
        await db.login_logs.insert_one({
            "id": str(uuid.uuid4()),
            "student_id": request.student_id,
            "timestamp": datetime.now(timezone.utc).isoformat(),
            "action": "login"
        })
    except Exception as e:
        logger.warning(f"Failed to log login due to database error: {e}")
    
    return LoginResponse(token=token, student=STUDENT_DATA)

@api_router.get("/auth/verify")
async def verify_auth(student_id: str = Depends(get_current_user)):
    return {"valid": True, "student_id": student_id}

@api_router.get("/auth/profile", response_model=StudentProfile)
async def get_profile(student_id: str = Depends(get_current_user)):
    return StudentProfile(**STUDENT_DATA)

@api_router.post("/auth/logout")
async def logout(student_id: str = Depends(get_current_user)):
    try:
        await db.login_logs.insert_one({
            "id": str(uuid.uuid4()),
            "student_id": student_id,
            "timestamp": datetime.now(timezone.utc).isoformat(),
            "action": "logout"
        })
    except Exception as e:
        logger.warning(f"Failed to log logout due to database error: {e}")
    return {"message": "Logged out successfully"}

# Result endpoint
@api_router.get("/result/sem5")
async def get_semester5_result(student_id: str = Depends(get_current_user)):
    results = {
        "student": STUDENT_DATA,
        "semester": 5,
        "exam_date": "Mar 2026",
        "courses": [
            {"code": "CSET301-R23", "name": "Artificial Intelligence and Machine Learning", "credits": 6, "grade_point": 8, "grade": "B+"},
            {"code": "CSET302-R23", "name": "Automata Theory and Computability", "credits": 4, "grade_point": 8, "grade": "B+"},
            {"code": "CSET303-R23", "name": "Seminar on Special Topics in Emerging Areas", "credits": 1, "grade_point": 9, "grade": "A"},
            {"code": "CSET304-R23", "name": "Competitive Programming", "credits": 2, "grade_point": 9, "grade": "A"},
            {"code": "CSET305-R23", "name": "High Performance Computing", "credits": 4, "grade_point": 7, "grade": "B"},
            {"code": "CSET324-R23", "name": "Software Project Management", "credits": 3, "grade_point": 8, "grade": "B+"},
            {"code": "CSET369-R23", "name": "Time Series Analysis", "credits": 3, "grade_point": 8, "grade": "B+"},
            {"code": "CSET381-R23", "name": "Applications of AI", "credits": 3, "grade_point": 8, "grade": "B+"}
        ],
        "summary": {
            "sgpa": 7.96,
            "cgpa": 8.16,
            "credits_completed": 26,
            "credits_registered": 26
        },
        "pdf_url": "https://customer-assets.emergentagent.com/job_8a6cb823-46f2-49d8-827f-0fde6e11a0d5/artifacts/tfbhhlv5_Result%20Statement%20sem%205.pdf"
    }
    return results

# Status endpoints
@api_router.get("/")
async def root():
    return {"message": "Bennett University COE Portal API"}

@api_router.post("/status", response_model=StatusCheck)
async def create_status_check(input: StatusCheckCreate):
    status_dict = input.model_dump()
    status_obj = StatusCheck(**status_dict)
    doc = status_obj.model_dump()
    doc['timestamp'] = doc['timestamp'].isoformat()
    try:
        _ = await db.status_checks.insert_one(doc)
    except Exception as e:
        logger.warning(f"Failed to log status check due to database error: {e}")
    return status_obj

@api_router.get("/status", response_model=List[StatusCheck])
async def get_status_checks():
    try:
        status_checks = await db.status_checks.find({}, {"_id": 0}).to_list(1000)
    except Exception as e:
        logger.warning(f"Failed to fetch status checks due to database error: {e}")
        status_checks = []
    for check in status_checks:
        if isinstance(check['timestamp'], str):
            check['timestamp'] = datetime.fromisoformat(check['timestamp'])
    return status_checks

# Include the router in the main app
app.include_router(api_router)

app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=os.environ.get('CORS_ORIGINS', '*').split(','),
    allow_methods=["*"],
    allow_headers=["*"],
)

# Configure logging
logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s'
)
logger = logging.getLogger(__name__)

@app.on_event("shutdown")
async def shutdown_db_client():
    client.close()
