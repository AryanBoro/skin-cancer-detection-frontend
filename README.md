# 🩺 DermaScan AI — Frontend

> Intelligent skin cancer detection interface built with React, TypeScript, Tailwind CSS, and shadcn/ui.

![DermaScan AI](https://img.shields.io/badge/DermaScan-AI-D2A486?style=for-the-badge)
![React](https://img.shields.io/badge/React-18-blue?style=for-the-badge&logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-5-blue?style=for-the-badge&logo=typescript)
![Tailwind](https://img.shields.io/badge/Tailwind-CSS-06B6D4?style=for-the-badge&logo=tailwindcss)

---

<img width="1458" height="813" alt="DermaScan Landing Page" src="public/assets/landing.png" />

## Overview

DermaScan AI is a medical-grade web application that allows users to upload a dermoscopic image and instantly receive an AI-powered skin cancer diagnosis. It utilizes a Deep Learning backend to classify 7 different lesion types and provides a **Grad-CAM heatmap** for clinical transparency.

This repository contains the **frontend only**. All AI inference and data processing is served by the backend API.

---

## Screenshots
![Scanner Interface](public/assets/scanner.png)
![Grad-CAM Heatmap](public/assets/heatmap.png)
![All Predictions](public/assets/predictions.png)

## Features

- 🔍 **Instant Scan** — Upload a dermoscopic image and receive an AI diagnosis in seconds.
- 🩺 **7 Lesion Types** — Detects Melanoma, Basal Cell Carcinoma, Actinic Keratosis, and more.
- 🔥 **Explainable AI** — Generates a Grad-CAM heatmap overlay to highlight the exact regions the AI focused on.
- 🛡️ **Risk Assessment** — Categorizes lesions instantly by risk level (Benign, Pre-cancerous, Malignant).
- 📊 **Detailed Confidence** — View the precise probability scores for all 7 possible diagnoses.

---

## Tech Stack

- **React 18** + **TypeScript**
- **Tailwind CSS** — Custom crème/skin-tone medical design system
- **shadcn/ui** — Component library for sleek, accessible UI
- **GSAP & Three.js** — Animated WebGL shader background and smooth transitions
- **lucide-react** — Minimalist iconography

---

## Design System

A premium, medical aesthetic designed for trust and clarity:
- **Backgrounds**: Soft crème (`hsl(30 20% 98%)`) and warm medical tones.
- **Cards**: Clean white containers with subtle shadows and rounded borders.
- **Accents**: Muted amber (`hsl(25 40% 65%)`) for primary actions.
- **Severity Coding**:
  - 🟢 **Benign** (Green)
  - 🟠 **Pre-cancerous** (Amber)
  - 🔴 **Malignant** (Red)

---

## Getting Started

### 1. Clone the repo
```bash
git clone https://github.com/AryanBoro/skin-cancer-detection-frontend.git
cd skin-cancer-detection-frontend
```

### 2. Install dependencies
```bash
npm install
```

### 3. Set environment variable
Create a `.env` file in the root directory and link it to your backend API:
```env
VITE_API_URL=https://your-huggingface-space-url.hf.space
```

### 4. Run locally
```bash
npm run dev
```

Open `http://localhost:5173` to view the application in your browser.

---

## API Integration

The frontend expects a FastAPI backend that accepts a `multipart/form-data` image upload and returns a prediction JSON containing the predicted class, confidence, and a Base64-encoded Grad-CAM image.

| Function | Method | Endpoint |
|---|---|---|
| `predict()` | POST | `/predict` |

---

## Deployment

Deployed effortlessly on **Vercel**. Ensure you add the `VITE_API_URL` environment variable in your Vercel project settings before deploying.

---

## Related

- 🔧 **Backend Repo:** [skin-cancer-detection](https://github.com/AryanBoro/skin-cancer-detection) — FastAPI + TensorFlow EfficientNetV2S
- 🤗 **Hugging Face Hub:** [Model Architecture](https://huggingface.co/Miguel764/efficientnetv2s-skin-cancer-classifier)

> **Disclaimer:** This tool is intended for educational and research purposes only. It is not a substitute for professional medical diagnosis.
