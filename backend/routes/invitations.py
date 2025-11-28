from fastapi import APIRouter,  HTTPException, Body
from database import db
from models import TeamId, Token
import secrets
from bson import ObjectId

router = APIRouter(prefix="/invite", tags=["Invitations"])

@router.post("/createInvite")
async def createInvite(teamId: TeamId):
    token = secrets.token_urlsafe(16)
    invitation_obj = {
        "team_id": teamId.teamId,
        "token": token
    }
    await db.invitations.insert_one(invitation_obj)
    return token

@router.post("/confirmInvite")
async def confirmInvite(token: Token):
    team = await db.invitations.find_one({"token": token.token})

    if not team:
        return {"message": "Invalid or expired token"}
    
    result = await db.teams.update_one(
        {
            "_id": ObjectId(team["team_id"]),
            "members.member_id": {"$ne": ObjectId(token.userId)}
        },
        {
            "$push": {
                "members": {
                    "member_id": ObjectId(token.userId),
                    "role": "Member"
                }
            }
        }
    )
    if result.modified_count == 0:
        return {"message": "You are already in the team!"}

    await db.invitations.delete_one({"token": token.token})

    return {"message": "Successfuly joined the team"}