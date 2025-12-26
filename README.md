# Profile HTML Scraper (Chrome Extension + Node.js Backend)

## 📌 Project Overview
This project is a **Profile HTML Scraper** that captures the full HTML content of a profile page (such as LinkedIn or Instagram) from the browser using a **Chrome Extension** and sends it to a **Node.js backend server** for processing or storage.

The goal of this assignment is to demonstrate:
- Browser extension development
- Communication between frontend (extension) and backend (server)
- Handling large HTML payloads
- Basic backend routing and logging

---

## 🛠️ Tech Stack
- **Frontend (Extension)**:  
  - JavaScript  
  - Chrome Extension APIs  

- **Backend**:  
  - Node.js  
  - Express.js  

- **Tools**:  
  - Git & GitHub  
  - OBS (for demo recording)

---

## 📂 Project Structure
profile-html-scraper/
│
├── backend/
│ ├── server.js
│ ├── router.js
│ ├── linkedin.scraper.js
│ ├── instagram.scraper.js
│ ├── package.json
│ └── node_modules/ (ignored in git)
│
├── extension/
│ ├── manifest.json
│ ├── popup.html
│ ├── popup.js
│ └── content.js
│
├── .gitignore
└── README.md

yaml
Copy code

---

## ⚙️ How It Works
1. User opens a profile page (e.g., LinkedIn).
2. Chrome Extension injects a content script.
3. On clicking **“Send Page to Backend”**, the extension:
   - Extracts the full HTML of the page.
   - Sends it to the backend via HTTP POST request.
4. Backend server:
   - Receives URL and HTML content.
   - Logs request details in the terminal.
   - Routes the data to the respective scraper file.

---

## 🚀 How to Run the Project

### 1️⃣ Backend Setup
```bash
cd backend
npm install
node server.js
Backend runs at:

arduino
Copy code
http://localhost:3000
2️⃣ Chrome Extension Setup
Open Chrome → chrome://extensions

Enable Developer mode

Click Load unpacked

Select the extension folder

Extension will appear in the browser toolbar

3️⃣ Using the Extension
Open a profile page (LinkedIn / Instagram)

Click the extension icon

Click Send Page to Backend

Check backend terminal for logs:

URL received

HTML length (400,000+ characters)

🧪 Sample Backend Log Output
less
Copy code
🔵 Request received
URL: https://www.linkedin.com/in/username
HTML length: 400000+
🎥 Demo Video
A screen recording has been created using OBS Studio, demonstrating:

Backend running

Extension loading

HTML being sent successfully to backend

Terminal logs confirmation

📌 Notes
node_modules and .env are excluded using .gitignore

This project is for educational and assignment purposes only

No scraped data is stored or misused

👤 Author
Jaydip Jujar
Assignment Submission – Profile HTML Scraper

✅ Submission Checklist
 Chrome Extension working

 Backend receiving HTML

 Clean GitHub repository

 README documentation

 Demo video recorded

yaml
Copy code

---

## ✅ NEXT STEP (VERY IMPORTANT)

Now do **one of these**:

1️⃣ Tell me **where you are submitting** (Google Form / Portal / Email)  
2️⃣ Want a **short submission description** (2–3 lines)  
3️⃣ Want help **recording final OBS video script (what to speak)**  

Just reply 👍






