from fastapi import APIRouter,  HTTPException, Body
from database import db
from models import Signup, Login
from auth import hash_password, verify_password
import traceback

router = APIRouter(prefix="/auth", tags=["Auth"])

@router.post("/signup")
async def signup(data: Signup):
    MAX_PASSWORD_BYTES = 72
    try:
        if data.password != data.confirm_password:
            raise HTTPException(status_code=400, detail="Passwords do not match")
        
        existing = await db.users.find_one({"email": data.email})
        if existing:
            raise HTTPException(status_code=400, detail="Account already exists")

        hashed = hash_password(data.password)

        user_obj = {
            "email": data.email,
            "password": hashed
        }

        await db.users.insert_one(user_obj)

        return {"message": "User registered successfully"}
    except Exception as e:
        traceback.print_exc()
        raise HTTPException(status_code=500, detail=str(e))

@router.post('/login')
async def login(data: Login):
    try:
        user = await db.users.find_one({"email": data.email})
        if not user:
            raise HTTPException(status_code=400, detail="Invalid email or password")

        if not verify_password(data.password, user["password"]):
            raise HTTPException(status_code=400, detail="Invalid email or password")
        
        return {"message": "Login successful", "user_id": str(user["_id"])}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))