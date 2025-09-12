# 📝 Todo Manager (Angular App)
A simple yet powerful **Todo Manager** built with **Angular**.  

This app demonstrates core Angular concepts with a **Angular fundamentals, component-driven design, services, and state management basic,clean UI and modern design**, perfect for learning and showcasing in interviews.

A modern and colorful **Todo Manager** built with **Angular**, designed to showcase clean UI, reusable components, and CRUD functionality.  
 
It’s perfect to highlight in interviews as a **real-world mini-project**.

--------------------------------------------------------------------------------

## 🚀 Features

- ➕ **Add Task** – Quickly add new todos with a single click or Enter key.  
- ✏️ **Edit Task** – Modify tasks inline with auto-save support.  
- ❌ **Delete Task** – Remove tasks instantly.  
- ✔ **Mark Complete** – Toggle tasks between complete and pending.  
- 📅 **Timestamps** – Show "Added on" and "Edited on" with formatted date/time.  
- 🗂 **Grid View Layout** – Tasks displayed as modern cards (like sticky notes).  
- 🎨 **Modern UI** – Styled with CSS for a clean, mobile-friendly look.  

--------------------------------------------------------------------------------

## 📂 Project Structure
todo-manager/
┣ src/
┃ ┣ app/
┃ ┃ ┣ features/
┃ ┃ ┃ ┗ todo/ # Todo module with component
┃ ┃ ┣ models/ # Todo model (id, title, completed, createdAt, updatedAt)
┃ ┃ ┣ services/ # Todo service (CRUD operations)
┃ ┃ ┣ shared/ # Shared UI components (Navbar, Footer)
┃ ┃ ┗ app.module.ts
┣ Screenshots/ # Screenshots for demo
┣ README.md
┗ angular.json

--------------------------------------------------------------------------------
## 🖼 Screenshots 

All application snapshots are available in the [`screenshorts`](./screenshorts) folder.  
Please check them to see the app in action (Add, Edit, Delete, Grid View with timestamps).

--------------------------------------------------------------------------------

## 🛠️ Tech Stack
- **Frontend:** Angular, TypeScript, HTML, CSS  
- **Styling:** Responsive, modern UI with custom CSS  
- **Data Handling:** Angular Services & Models


## ⚙️ Environment
- **Angular CLI:** 20.3.0
- **Node:** 22.19.0
- **Package Manager:** npm 10.9.3
- **OS:** win32 x64


--------------------------------------------------------------------------------

## 📦 How to Run Locally

1. ## Clone this repo:  
   ```bash
   git clone https://github.com/kajalprajapati/Angular-App.git
   cd Angular-App/todo-manager

2. ## Install dependencies:
npm install
npm install -g @angular/cli

3. ## Run the app:
ng serve

4. ## Open in browser:
http://localhost:4200
