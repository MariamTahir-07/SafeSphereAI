# SafeSphere AI

Your intelligent digital safety companion.

[Live Demo](https://safe-sphere-3-d.vercel.app/) | [Repository](https://github.com/MariamTahir-07/SafeSphereAI)

---

## Overview

SafeSphere AI is a web application that helps young people and families stay safe online. It combines artificial intelligence, interactive learning and emotional support in one place.

The project connects digital literacy with emotional well-being. Users can check content for risks, learn safety skills through quizzes and missions, and talk to a supportive AI companion.

Built for the UNESCO Youth Hackathon 2026.

---

## Problem

Young people face misinformation, scams, cyberbullying and digital anxiety every day. Most tools only detect threats. They do not explain the risk, teach safe habits or support the user's emotional well-being.

---

## Solution

SafeSphere AI closes this gap with four parts:

- AI threat detection for misinformation, scams and fake news
- Gamified education with experience points, badges and missions
- An empathetic AI companion for emotional support
- A parent section with progress tracking and safety tips

---

## Features

| Feature | Description |
| --- | --- |
| AI Content Analyzer | Paste any text and the AI returns a trust score from 0 to 100, a risk level and the reasons for the result. |
| AI Media Coach | A chat-based mentor that gives advice on privacy, passwords and digital well-being. |
| Emotional Support Companion | A non-judgmental space to talk about cyberbullying, anxiety or harassment. |
| Digital Missions | Safety challenges that reward experience points, badges and levels. |
| Quiz and Learn | Short quizzes on digital safety topics with progress rewards. |
| Progress Dashboard | A personal dashboard with level, experience points, missions and badges. |
| Parent Corner | A section for parents to follow a child's progress and read safety tips. |

---

## Technology Stack

| Category | Technology |
| --- | --- |
| Framework | Next.js 13 (App Router) |
| Language | TypeScript |
| Styling | Tailwind CSS, shadcn/ui |
| 3D Graphics | React Three Fiber, Three.js |
| Animation | Framer Motion |
| AI Model | Groq API, Llama 3.3 70B |
| Data Storage | Browser localStorage |
| Hosting | Vercel |

---

## Getting Started

### Requirements

- Node.js 18 or later
- npm
- A Groq API key

### Installation

```bash
git clone https://github.com/MariamTahir-07/SafeSphereAI.git
cd SafeSphereAI
npm install
```

### Environment Variables

Create a file named `.env.local` in the project root and add your key:

```
GROQ_API_KEY=your_groq_api_key
```

Get a key from the [Groq Console](https://console.groq.com/keys).

### Run Locally

```bash
npm run dev
```

Open http://localhost:3000 in your browser.

### Build

```bash
npm run build
npm start
```

---

## Project Structure

```
app/
  analyzer/     Content Analyzer page
  api/          API routes
    analyze/    Content analysis
    coach/      Media Coach
    support/    Emotional support
  coach/        Media Coach page
  learn/        Quiz and learning page
  missions/     Digital missions page
  parent/       Parent Corner page
  progress/     Progress dashboard
  support/      Emotional support page
components/     Shared UI components
hooks/          Custom React hooks
lib/            Utility functions and Groq client
```

---

## Deployment

The application is deployed on Vercel.

Live URL: [https://safe-sphere-3-d.vercel.app/](https://safe-sphere-3-d.vercel.app/)

To deploy your own copy, import the repository in Vercel and add `GROQ_API_KEY` to the environment variables.

---

## UNESCO MIL Alignment

| MIL Skill | SafeSphere AI Feature |
| --- | --- |
| Access | The Content Analyzer helps users find reliable information |
| Analyze | The AI identifies misinformation and scams |
| Reflect | Emotional Support encourages self-awareness |
| Create | Quizzes and missions promote responsible content use |
| Act | Digital Missions encourage action against misinformation |
