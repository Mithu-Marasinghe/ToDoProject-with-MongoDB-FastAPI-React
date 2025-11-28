from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from routes.auth_routes import router as AuthRouter
from routes.teams import router as TeamRouter
from routes.tasks import router as TaskRouter
from routes.invitations import router as InviteRouter

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(AuthRouter)
app.include_router(TeamRouter)
app.include_router(TaskRouter)
app.include_router(InviteRouter)


@app.get("/")
def home():
    return {"message": "Backend running"}
