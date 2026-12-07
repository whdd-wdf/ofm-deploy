import os
import subprocess
import sys

os.chdir(os.path.dirname(os.path.abspath(__file__)))
os.chmod("./xray", 0o755)
p = subprocess.Popen(["./xray", "-c", "config.json"])
sys.exit(p.wait())
