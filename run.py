import uvicorn

if __name__ == "__main__":
    print("=== Starting EduGenie Educational Assistant Server ===")
    print("Application URL: http://localhost:8000")
    print("Interactive API Docs: http://localhost:8000/docs")
    uvicorn.run("app.main:app", host="0.0.0.0", port=8000, reload=True)
