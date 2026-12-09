<div align="center">

# 🕷️ 8-Legged Spider Climb & Web Pull Clock

**An interactive SVG analog clock featuring real-time hands, meshed spider-web gears, and a 20-second climbing and web-pulling animation cycle.**

[![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/HTML)
[![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/CSS)
[![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)](https://developer.mozilla.org/en-US/docs/Web/JavaScript)
[![SVG Animation](https://img.shields.io/badge/SVG-Animation-FF6B6B?style=for-the-badge&logo=svg&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/SVG)

</div>

---

## ✨ Features

* **🕰️ Real-Time Analog Clock:** Smoothly rotates hour, minute, and second hands based on the current system time (`new Date()`) using `requestAnimationFrame`.
* **⚙️ Meshed Web-Gear System:** Procedurally generates SVG gears with web rings and spokes, calculating tooth pitch and phase offsets so interlocking gears rotate in opposite directions cleanly.
* **🕷️ 20-Second Spider Climb & Web Pull Cycle:** Animates an 8-legged spider with articulated legs and fangs climbing upward, extending silk tethers, and pulling itself back down on a continuous 20-second loop.
* **📱 Responsive Scaling:** Uses `clamp()`, `min()`, and `aspect-ratio: 16 / 10` to adapt cleanly across desktop and mobile viewports.
* **🔗 Social Links:** Includes quick-access GitHub and Telegram buttons in the top-right corner.

---

## 🔄 20-Second Animation Cycle

| Time Window | Spider & Web Behavior |
| :--- | :--- |
| **0.0s – 16.8s** | Rests at the center of the clock with a subtle fang movement between `8.0s` and `8.6s`. |
| **16.8s – 17.85s** | Climbs upward with an 8-leg walking gait, slight horizontal sway, and opening fangs. |
| **17.85s – 18.25s** | Reaches peak climb height and extends silk tether lines (`tether-left`, `tether-mid`, `tether-right`) and snare. |
| **18.25s – 19.3s** | Pulls along the web tethers back toward the center with drag and recoil easing. |
| **19.3s – 20.0s** | Fades out the tethers and settles back into position for the next cycle. |

---

## 📁 Project Structure

```text
├── index.html   # Markup structure for the clock, SVG layers, spider, and social buttons
├── style.css    # Radial dark background, responsive sizing, clock hands, and button styles
└── script.js    # Procedural SVG gear builder, real-time clock loop, and 20s spider animation
```

---

## 🚀 Getting Started

1. Clone or download the project files into a single directory:
   ```bash
   git clone https://github.com/arkar76011-cmd/8-Legged-Spider-Climb-Web-Pull-Clock.git
   ```
2. Open `index.html` directly in any modern web browser (no build tools or external dependencies required).

---

## 🛠️ Built With

* **HTML5** (`<svg>`, semantic markup, accessible `aria-label` attributes)
* **CSS3** (`radial-gradient`, `clamp()`, `aspect-ratio`, Flexbox, hover transitions)
* **Vanilla JavaScript** (`requestAnimationFrame`, `performance.now()`, `Date` API, SVG DOM generation)

---

## 👤 Author

* **Telegram:** [@viper728](https://t.me/viper728)
