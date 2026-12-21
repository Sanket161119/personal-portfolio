from fastapi import FastAPI, HTTPException, Request
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import JSONResponse

from app.api.routes.portfolio import router as portfolio_router
from app.api.routes.work import router as work_router
from app.api.routes.contact import router as contact_router



app = FastAPI(title="Sanket Portfolio API", version="1.0.0")

app.add_middleware(
    CORSMiddleware,  # type: ignore[arg-type]
    allow_origins=[
        "http://localhost:5173",
        "http://127.0.0.1:5173",
    ],
    allow_credentials=False,
    allow_methods=["GET", "POST"],
    allow_headers=["*"],
)


@app.exception_handler(HTTPException)
async def http_exception_handler(request: Request, exception: HTTPException) -> JSONResponse:
    return JSONResponse(
        status_code=exception.status_code,
        content={"status": "error", "message": str(exception.detail)},
    )


app.include_router(portfolio_router)
app.include_router(work_router)
app.include_router(contact_router)


@app.get("/health")
def health_check() -> dict:
    return {
        "status": "success",
        "message": "Service is healthy",
        "data": {"status": "ok"},
    }
