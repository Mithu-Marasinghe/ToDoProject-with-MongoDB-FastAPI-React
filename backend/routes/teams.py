from fastapi import APIRouter,  HTTPException, Body
from database import db
from models import Team, User, TeamId
from bson import ObjectId

router = APIRouter(prefix="/teams", tags=["Teams"])


@router.post("/getTeams")
async def getTeams(userIdVal: User):
    try:
        userId = userIdVal.userId
        user_obj_id = ObjectId(userId)
        teams_data = db.teams.find({
            "members": {"$elemMatch": {"member_id": user_obj_id}}})
        
        teams = []
        async for team in teams_data:
            team["_id"] = str(team["_id"])
            team["owner"] = str(team["owner"])
            for member in team["members"]:
                member["member_id"] = str(member["member_id"])
            teams.append(team)
        return teams
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@router.post("/createTeam")
async def createTeam(data: Team):
    try:
        team_obj = {
            "name": data.name,
            "owner": ObjectId(data.owner),
            "members": [
                {"member_id": ObjectId(data.owner), "role": "Owner"}
            ],
            "tasks": []
        }

        await db.teams.insert_one(team_obj)

        return {"message": "Team created Successfully"}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
    
@router.post("/deleteTeam")
async def deleteTeam(data: TeamId):
    try:
        result = await db.teams.delete_one({"_id": ObjectId(data.teamId)})

        if result.deleted_count == 0:
            return {"message": "No team found with that ID"}

        return {"message": "Team deleted successfully"}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
    

def serialize_doc(doc):
    if isinstance(doc, list):
        return [serialize_doc(d) for d in doc]
    elif isinstance(doc, dict):
        return {k: serialize_doc(v) for k, v in doc.items()}
    elif isinstance(doc, ObjectId):
        return str(doc)
    else:
        return doc

@router.post("/getTeamInfo")
async def getTeamInfo(data: TeamId):
    try:
        result = await db.teams.find_one({"_id": ObjectId(data.teamId)})

        if not result:
            return {"message": "Team not found"}

        return serialize_doc(result)

    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))



