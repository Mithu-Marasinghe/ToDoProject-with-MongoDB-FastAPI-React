import asyncio
from motor.motor_asyncio import AsyncIOMotorClient

async def test_db():
    client = AsyncIOMotorClient("mongodb://localhost:27017")
    db = client["TeamToDo"]
    result = await db.users.insert_one({"email": "tessomethingt@example.com",
                                        "password": "something"})
    print("Inserted ID:", result.inserted_id)
    user = await db.users.find_one({"email": "test@example.com"})
    print(user)

asyncio.run(test_db())
