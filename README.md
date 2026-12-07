# 🏨 Vaapi Comfort Inn - Beginner's Guide & Documentation

Welcome to the **Vaapi Comfort Inn** website project! 

This guide is specifically written for beginners. It will explain exactly how the website works, how the files are organized, and how you can easily make changes to it yourself as you learn web development.

> **What does this project do?** It's a complete, modern hotel website. It has a beautiful homepage, a secure contact form to receive booking requests directly in your email, a gallery, and room listings.

---

## 🚀 1. How to Start the Project on Your Computer

To see the website on your own computer, you need to "run the local server". 

1. Open your terminal or command prompt.
2. Make sure you are inside the project folder.
3. Type the following command and press Enter:
   ```bash
   npm run dev
   ```
4. Open your web browser (like Google Chrome).
5. In the internet address bar, type: **http://localhost:5000** 

*That's it! You should now see the website running.*

---

## 📁 2. Understanding the Folder Structure

When you open the project in your code editor (like VS Code), you will see several folders and files. Here is a simple breakdown of what everything does:

```text
Vaapi-Comfort-In/
│
├── public/                 # 🌐 THE FRONTEND (What the user sees in the browser)
│   ├── index.html          # The main homepage
│   ├── rooms.html          # Room details and rates
│   ├── css/site.css        # Colors, fonts, layouts
│   ├── js/
│   │   ├── main.js         # Menu, gallery, booking form, animations
│   │   └── api.js          # Small helpers (pop-up messages, header on scroll)
│   ├── images/
│   │   ├── brand/          # Logo
│   │   ├── property/       # Building, gate, aerial views
│   │   ├── rooms/          # Bedrooms and bathroom
│   │   ├── interiors/      # Lobby, restaurant, conference hall
│   │   └── garden/         # Lawn and outdoor seating
│   ├── robots.txt          # For search engines (must stay here)
│   └── sitemap.xml         # For search engines (must stay here)
│
├── api/index.js            # ⚙️ THE SERVER that runs the website
│
├── backend/                # 🗄️ Database version (accounts, bookings, payments). NOT connected today
├── scripts/                # Helper tools: image converter, old one-time GitHub setup
├── docs/                   # Redesign notes and the list of moved files
├── archive/                # Old and duplicate files. Not uploaded to GitHub
│
├── package.json            # 📦 The "Menu" of your project (lists dependencies/commands)
├── package-lock.json       # Exact versions of the tools used
└── vercel.json             # Hosting settings
```

> ⚠️ Do not run `scripts/setup-github.sh` as it is. It was written for another computer: it changes your global Git name, rewrites `.gitignore` and pushes to GitHub.

---

## 🛠️ 3. How to Modify the Website Yourself (A Step-by-Step Guide)

You can easily change the website by editing the code. Whenever you save a file, just refresh your browser to see the changes!

### 📝 A. How to Change Text (Headings, Paragraphs)
1. Open `public/index.html` in your code editor.
2. Scroll to find the text you want to change. For example, to change the main title:
   *Find this:*
   ```html
   <h1><span>Vaapi</span> <span>Comfort Inn</span></h1>
   ```
   *Change it to:*
   ```html
   <h1><span>My Custom</span> <span>Hotel name!</span></h1>
   ```
3. Save the file and refresh your browser.

### 🖼️ B. How to Change Images
1. Put your photo in the matching folder inside `public/images/`.
2. In `public/index.html` or `public/rooms.html`, change the `src="..."`, for example `<img src="images/rooms/my-photo.jpg" />`.
3. Some photos appear in more than one place, so search both files for the old name.
4. Match capital letters exactly. The live server treats `Photo.jpg` and `photo.jpg` as different files.

### 🎨 C. How to Change Colors and Branding
All the colors for the website are at the very top of `public/css/site.css`, using "CSS Variables". 

1. Open `public/css/site.css`.
2. Look at the top for the `:root` section:
   ```css
   :root {
     --gold:  #c9a96e;   /* The main gold color */
     --ink:   #0d0d1a;   /* The darkest background color */
     --ivory: #f0ece4;   /* Light sections, and text on dark */
     /* ... */
   }
   ```
3. Change the Hex Code (e.g., `#c9a96e`) to any color you like (e.g., `#ff0000` for bright red). 
4. Because variables are used, changing it here updates the color across the whole website.

### 🛏️ D. How to Change Room Pricing or Room Types
Since this website specifically avoids confusing databases to be beginner-friendly, you change the rooms directly in the HTML.
1. To change the homepage rooms: open `public/index.html` and look for the `<!-- Rooms -->` section. Edit text like `₹4,500`.
2. To change the detailed rooms page: open `public/rooms.html`.

---

## 📩 4. How the Contact Form Works

If you scroll to the bottom, there is a "Contact Us" / Booking Request form. 
- The form does **not** need a complicated database! 
- It uses a free tool called **Web3Forms** to grab the information users type in and emails it straight to your inbox.
- If you want to connect it to your own email:
  1. Go to [Web3Forms Website](https://web3forms.com/).
  2. Create a free Access Key for your email address.
  3. Save it as `WEB3FORMS_KEY` in your `.env` file, and in your Vercel project settings.

---

## 🚀 5. Saving Your Learning Progress to GitHub

Whenever you make changes and are happy with them, you should back them up to GitHub. Run these three commands in your terminal:

```bash
git add .
git commit -m "update: learning how to change text and colors"
git push origin main
```

---
*Happy Coding! Don't be afraid to break things — changing code and seeing what happens is the absolute best way to learn!*
