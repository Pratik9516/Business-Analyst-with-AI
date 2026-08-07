import subprocess
import os
import sys
import time
import signal

def run_service(name, command, cwd):
    print(f"Starting {name}...")
    # shell=True is needed on Windows for commands like 'npm'
    return subprocess.Popen(command, cwd=cwd, shell=True)

if __name__ == "__main__":
    processes = []
    
    try:
        # 1. Start Node.js Backend (Root directory)
        p1 = run_service("Node.js Backend", "npm run dev", cwd=".")
        processes.append(p1)
        
        # 2. Start Frontend Client (client directory)
        p2 = run_service("Frontend Client", "npm run dev", cwd="./client")
        processes.append(p2)
        
        # 3. Start Python ML Service (ml-service directory)
        # Check if a virtual environment exists in ml-service/.venv
        if os.path.exists("ml-service/.venv"):
            ml_cmd = ".venv\\Scripts\\python -m uvicorn app.main:app --host 0.0.0.0 --port 8000 --reload"
        else:
            ml_cmd = "uvicorn app.main:app --host 0.0.0.0 --port 8000 --reload"
            
        p3 = run_service("ML Service", ml_cmd, cwd="./ml-service")
        processes.append(p3)
        
        print("=======================================================")
        print("All services started successfully!")
        print("- Node.js Backend: http://localhost:5000")
        print("- Frontend Client: http://localhost:5173")
        print("- Python ML API:   http://localhost:8000")
        print("=======================================================")
        print("Press Ctrl+C to stop all services.")
        print("=======================================================")
        
        # Keep main process alive
        while True:
            time.sleep(1)
            
    except KeyboardInterrupt:
        print("\nStopping all services...")
        for p in processes:
            p.terminate()
        sys.exit(0)
