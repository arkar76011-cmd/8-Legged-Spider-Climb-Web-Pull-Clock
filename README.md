# 🕷️ 8-Legged Spider Climb & Web Pull Clock (20s Cycle)

> **An interactive web clock featuring interlocking gear webs, real-time hands, and a 20-second spider climb and web-pull animation.**

`ghh.html` is a standalone, single-file interactive web clock that runs directly in any modern browser with zero build steps or external dependencies. It combines a real-time analog clock with meshing web-patterned gears and a choreographed 20-second spider animation cycle.

## ✨ Key Features

* **🕒 Real-Time Analog Clock:** Smoothly rotates hour, minute, and second hands based on your device's current local time.
* **⚙️ Interlocking Gear Webs:** Meshing spider-web gears (`leftGear`, `topGear`, `rightGear`, `botLeft`, `botRight`, plus subtle background gears) rotate in opposing directions at tooth-proportioned speeds.
* **🕷️ 20-Second Spider Action Cycle:**
  * **0s – 16.8s:** Calm resting phase with a brief fang movement around the 8-second mark.
  * **16.8s – 17.85s:** Climbing upward with an 8-leg walking gait, slight lateral sway, and open fangs.
  * **17.85s – 18.25s:** Deploying the silk tether and snare lines toward the target position.
  * **18.25s – 19.3s:** Pulling back along the silk line to return toward the center with elastic easing.
  * **19.3s – 20.0s:** Retracting the tether and settling before the next cycle begins.
* **📱 Responsive Vector Layout:** Uses `clamp()`, `aspect-ratio: 16 / 10`, and SVG `viewBox` scaling so the clock stays crisp across screen sizes.
* **🔗 Quick Social Links:** Includes floating GitHub and Telegram buttons in the top-right corner.

## 📂 Project Structure

```text
├── ghh.html       # Self-contained HTML, CSS styling, SVG layers, and animation logic
└── README.md      # Project documentation and overview
```

## 🚀 Getting Started

1. Save `ghh.html` to your computer or mobile device.
2. Open the file in any modern web browser (such as Chrome, Edge, Firefox, or Safari).
3. No server setup, package installation, or compilation is required.

## 🛠️ Technical Overview

* **HTML5 & SVG:** Clock hands, web-patterned gears, silk tethers, and the 8-legged spider with articulated fangs are rendered with Scalable Vector Graphics (`<svg>`).
* **CSS3:** Uses a radial gradient backdrop, `clamp()` sizing, `drop-shadow` depth, and smooth hover transitions for the social buttons.
* **Vanilla JavaScript (`requestAnimationFrame`):** Drives continuous gear rotation, real-time clock hand angles, and the 20-second spider timeline using `easeOutCubic` and `easeInOutBack` easing functions.

## 👤 Author & Links

* **GitHub:** [arkar76011-cmd](https://github.com/arkar76011-cmd)
* **Telegram:** [@viper728](https://t.me/viper728)

## 📄 License

Feel free to use, modify, and experiment with this project for personal learning and creative exploration.
