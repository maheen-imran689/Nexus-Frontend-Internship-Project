# Nexus - Investor & Entrepreneur Platform

## Project Description
A platform that connects investors and entrepreneurs for collaboration.

---

## Features

- User authentication (Login/Register/OTP)
- Role-based dashboards (Investor / Entrepreneur)
- Meeting calendar scheduling
- Video calling feature
- Document chamber
- Wallet system (Deposit/Withdraw/Transfer)

---

## User Authentication

- Users can log in or register if they do not already have an account.
- Password strength meter shows whether the password is weak, medium, or strong.

---

## Role-Based Dashboards

- After OTP verification, users are redirected to their respective dashboard according to their role.

---

## Meeting Scheduling Calendar

- Schedule meetings on calendar
- Join meetings
- Accept or decline meeting requests
- Edit meeting details
- View scheduled meeting details by clicking calendar dates

---

## Video Calling

- Users can view connected participants in video call UI
- End call functionality
- Redirect options:
  - Return to call
  - Go to calendar page

---

## Document Chamber

- Upload documents
- View recent documents
- Check document status (Draft / Signed)

---

## Wallet System

- Deposit money
- Withdraw money
- Transfer money
- View transaction history

---

## Tech Stack

- React
- TypeScript
- Tailwind CSS
- FullCalendar
- React Router
- Vite

---

## Folder Structure

```bash
Nexus-main/
│── public/
│
│── src/
│   │── components/
│   │── context/
│   │── data/
│   │
│   │── pages/
│   │   │── auth/
│   │   │── calendar/
│   │   │── chat/
│   │   │── dashboard/
│   │   │── deals/
│   │   │── documentChamber/
│   │   │── documents/
│   │   │── entrepreneurs/
│   │   │── meetingRoom/
│   │   │── messages/
│   │   │── notifications/
│   │   │── OtpPage/
│   │   │── payments/
│   │   │── profile/
│   │   │── settings/
│   │
│   │── types/
│
│── App.tsx
│── main.tsx
│── index.css
│
│── package.json
│── tailwind.config.js
│── vite.config.ts
```

---

## Author / Developer

Maheen Imran  
Frontend Internship Project – Nexus Platform  
Date: 25 May 2026

---

## How to Run Project

```bash
npm install
npm run dev
```