# Nexus - Investor & Entrepreneur Platform

##  Project Description
A platform that connects investors and entrepreneurs for collaboration.

## Features
- User authentication (Login/Register/OTP)
- Role-based dashboards (Investor / Entrepreneur)
- Meeting calendar scheduling
- Video calling feature
- Document chamber
- Wallet system (Deposit/Withdraw/Transfer)

## User authentication
- Users can log in or register if they do not already have an account. 
- We also have a password meter which shows us that how much our password is strong ,weak or tells us is it at medium level

## Role-based dashboards
- Then after it we will redirect to the OTP page where we have to add OTP for the verification and then we will redirect to the desired dashboard after the following steps 
## Meeting Scheduling Calendar
- Here can schedule a meeting on calendar
- Join meetings 
- Accept or Decline a  call for meeting
- We can edit the meeting details and also view the meeting details by clicking on the date on  which we have scheduled our meeting 

## Video calling
- From here we can see the view of different persons are connected on a video call
- We can also end this call and redirect to the page where we have 2 buttons 
- By clicking on first button we can go return back to our call
- By clicking on second button we will redirect to our calendar page

## Document Chamber
- From here we can upload our documents 
- We are also able to see the detail of recent documents along with their status whether they are in draft or get signed

## Wallet System
- We can deposit amount here
- We can withdraw amount here
- We can transfer amount here
- From here we can also see the transaction history
## Tech Stack
- React
- TypeScript
- Tailwind CSS
- FullCalendar
- React Router

## Folder Structure
- This project follows a modular folder structure with separation of concerns for scalability and maintainability.
Nexus-main/
│── node_modules/
│── public/
│ └── logo.svg
│
│── src/
│ │── components/
│ │── context/
│ │── data/
│ │
│ │── pages/
│ │ │── auth/
│ │ │── calendar/
│ │ │── chat/
│ │ │── dashboard/
│ │ │── deals/
│ │ │── documentChamber/
│ │ │── documents/
│ │ │── entrepreneurs/
│ │ │── help/
│ │ │── investors/
│ │ │── meetingRoom/
│ │ │── messages/
│ │ │── notifications/
│ │ │── OtpPage/
│ │ │── payments/
│ │ │── profile/
│ │ │── settings/
│ │
│ │── types/
│
│── App.tsx
│── main.tsx
│── index.css
│── vite-env.d.ts
│
│── .gitignore
│── components.json
|── eslint.config.js
|── index.html
|── package-lock.json
|── package.json
|── postcss.config.js
|── README.md
|── tailwind.config.js
|──tsconfig.app.json
|── tsconfig.json
|── tsconfig.node.json
|── vercel.json
|── vite.config.tss

## Author / Developer

Maheen Imran
Internship Project: Nexus Platform
Date:25 May 2026
##  How to Run
```bash
npm install
npm run dev