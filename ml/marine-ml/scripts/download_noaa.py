
from pathlib import Path
from datetime import date
import requests

# Download one sample file first
DOWNLOAD_DATE = "20200101"

BASE_URL = (
    "https://www.ncei.noaa.gov/data/"
    "sea-surface-temperature-optimum-interpolation/"
    "v2.1/access/avhrr"
)

output_dir = Path("datasets/raw")
output_dir.mkdir(parents=True, exist_ok=True)

year_month = DOWNLOAD_DATE[:6]
filename = f"oisst-avhrr-v02r01.{DOWNLOAD_DATE}.nc"

url = f"{BASE_URL}/{year_month}/{filename}"
output_path = output_dir / filename

if output_path.exists():
    print("File already exists:", output_path)
else:
    print("Downloading:", filename)

    response = requests.get(url, timeout=120)
    response.raise_for_status()

    output_path.write_bytes(response.content)

    print("Download completed!")
    print("Saved at:", output_path)
    print("File size:", round(output_path.stat().st_size / 1024, 2), "KB")
