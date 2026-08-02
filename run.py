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
        ml_venv_python = os.path.join(".", "ml-service", ".venv", "Scripts", "python.exe")
        
        if os.path.exists(ml_venv_python):
            ml_cmd = f'"{ml_venv_python}" -m uvicorn app.main:app --reload --port 8000'
        else:
            # Fallback to global python if no virtual environment is found
            ml_cmd = "python -m uvicorn app.main:app --reload --port 8000"
            
        p3 = run_service("Python ML Service", ml_cmd, cwd="./ml-service")
        processes.append(p3)
        
        print("\n=======================================================")
        print("✅ All services started successfully!")
        print("Press Ctrl+C in this terminal to stop all services.")
        print("=======================================================\n")
        
        # Keep the script running to keep child processes alive
        while True:
            time.sleep(1)
            
    except KeyboardInterrupt:
        print("\nStopping all services...")
        for p in processes:
            p.terminate()
        sys.exit(0)
