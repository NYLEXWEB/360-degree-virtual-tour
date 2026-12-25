# Green Valley Resort Demo — Minimalist 360° Virtual Experience

Clean, minimalist Resort Demo Website built exclusively with **HTML5, CSS3, and Vanilla JavaScript**, featuring **Gemini-generated Wayanad resort photography** and your **4 Momento360 interactive 360° embeds**.

## 360° Virtual Tour Scene Mapping

| Order | Space | Momento360 Embed ID | Preview Image |
| --- | --- | --- | --- |
| 01 | Bedroom | `679c68f94b70420eb6b01cbd58d21fbb` | `media_1797175777278_eceda68a.jpg` |
| 02 | Bathroom | `aea901765fba416088e54e65ffb119e3` | `media_1797175800685_1cd9382e.jpg` |
| 03 | Reception Hall | `64e2afb96cd24f5fa93ec76c42e65326` | `media_1797175818414_9e2133ec.jpg` |
| 04 | Swimming Pool | `06e6e8bf723947bdb785bc6cdd642e80` | `media_1797175735118_e2f6555c.jpg` |

## Optional: Copy Images Locally & Delete Unused Files

If you run via VS Code Live Server or deploy online, copy the generated & uploaded `.jpg` files into `resort-demo/assets/images/` and delete unused folders/placeholders in PowerShell:

```powershell
$brain = "C:\Users\hnith\.gemini\antigravity\brain\3f4a5886-69b5-4bc7-8a29-eba8632a0daa"
$dst   = "C:\Users\hnith\OneDrive\Desktop\360 TOUR RESORT\resort-demo\assets\images"

Copy-Item "$brain\hero_resort_1797247827302.jpg" "$dst\hero-resort.jpg"
Copy-Item "$brain\reception_main_1797247834412.jpg" "$dst\reception-main.jpg"
Copy-Item "$brain\reception_lounge_1797247829960.jpg" "$dst\reception-lounge.jpg"
Copy-Item "$brain\reception_courtyard_1797247834424.jpg" "$dst\reception-courtyard.jpg"
Copy-Item "$brain\gallery_pool_1797247893273.jpg" "$dst\gallery-pool.jpg"
Copy-Item "$brain\gallery_bedroom_1797247892268.jpg" "$dst\gallery-bedroom.jpg"
Copy-Item "$brain\gallery_bathroom_1797247894505.jpg" "$dst\gallery-bathroom.jpg"
Copy-Item "$brain\gallery_dining_1797247900535.jpg" "$dst\gallery-dining.jpg"
Copy-Item "$brain\gallery_veranda_1797247904139.jpg" "$dst\gallery-veranda.jpg"
Copy-Item "$brain\gallery_evening_1797247901904.jpg" "$dst\gallery-evening.jpg"

Copy-Item "$brain\.user_uploaded\media_1797175777278_eceda68a.jpg" "$dst\tour-bedroom.jpg"
Copy-Item "$brain\.user_uploaded\media_1797175800685_1cd9382e.jpg" "$dst\tour-bathroom.jpg"
Copy-Item "$brain\.user_uploaded\media_1797175818414_9e2133ec.jpg" "$dst\tour-hall.jpg"
Copy-Item "$brain\.user_uploaded\media_1797175735118_e2f6555c.jpg" "$dst\tour-pool.jpg"

# Remove unused older folder & SVG placeholders
Remove-Item "C:\Users\hnith\OneDrive\Desktop\360 TOUR RESORT\green-valley-resort" -Recurse -Force
Remove-Item "$dst\*.svg" -Force
```

## Running Locally

Double-click `index.html` in Chrome/Edge, or open `resort-demo/` in **VS Code** → right-click `index.html` → **Open with Live Server**.
