# 🖥️ SystemMonitorX – Real-Time System Monitoring Dashboard

A clean and responsive web-based **system monitoring dashboard** built with **Python (Flask)**, **HTML/CSS/JS**, and **psutil**.  
It displays real-time CPU, Memory, and Disk usage with pastel-colored visuals and auto-refreshes every 2 seconds.

---

## 🚀 Features

- 🧠 Real-time updates of **CPU**, **Memory**, and **Disk** usage
- 🎨 Soft **pastel color theme** with a modern minimalist UI
- ⚙️ Built using **Flask** + **psutil**
- 📊 Responsive layout (works on desktop and mobile)
- 🔄 Live data updates every 2 seconds (AJAX/Fetch)

---

## 🗂️ Project Structure

system_monitoring_project/
│
├── app.py # Flask backend
├── requirements.txt # Python dependencies
│
├── templates/
│ └── index.html # Frontend HTML
│
└── static/
├── style.css # Styling (pastel theme)
└── script.js # JS to fetch stats periodically
