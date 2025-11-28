from fastapi import APIRouter,  HTTPException, Body
from database import db
from models import Task, DeleteTask
from bson import ObjectId

router = APIRouter(prefix="/tasks", tags=["Tasks"])

@router.post("/createTask")
async def createTask(task: Task):
    result = await db.teams.update_one(
        {"_id": ObjectId(task.teamId)},
        {"$push": {"tasks": task.task}}
    )
    return result.modified_count

@router.post("/deleteTask")
async def deleteTask(task: DeleteTask):
    await db.teams.update_one(
        {"_id": ObjectId(task.teamId)},
        {"$unset": {f"tasks.{task.index}": 1}}
    )


    result = await db.teams.update_one(
        {"_id": ObjectId(task.teamId)},
        {"$pull": {"tasks": None}}
    )

    return {"modified_count": result.modified_count}