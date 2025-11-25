from motor.motor_asyncio import AsyncIOMotorClient

MONGO_URI = "mongodb://localhost:27017"
DB_NAME = "TeamToDo"

client = AsyncIOMotorClient("mongodb://localhost:27017")
db = client["TeamToDo"]