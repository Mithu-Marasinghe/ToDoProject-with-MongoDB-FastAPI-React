from pydantic import BaseModel, EmailStr
from typing import Dict
from bson import ObjectId

class Signup(BaseModel):
    email: EmailStr
    password: str
    confirm_password: str

class Login(BaseModel):
    email: EmailStr
    password: str

class Team(BaseModel):
    name: str
    owner: str

class User(BaseModel):
    userId: str

class TeamId(BaseModel):
    teamId: str

class Task(BaseModel):
    teamId: str
    task: str

class DeleteTask(BaseModel):
    teamId: str
    index: int

class Token(BaseModel):
    token: str
    userId: str