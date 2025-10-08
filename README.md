# PragatiAI - Innovation Validation Platform

PragatiAI is an AI-powered innovation validation platform designed to help innovators, institutions, and organizations validate and refine their ideas. The application uses Google's Genkit AI framework to provide structured feedback and guidance through a comprehensive evaluation process.

## Table of Contents
- [Overview](#overview)
- [Core Architecture](#core-architecture)
- [AI Evaluation Framework](#ai-evaluation-framework)
- [Application Workflow](#application-workflow)
- [Role-Based Access](#role-based-access)
- [Key Features](#key-features)
- [Technology Stack](#technology-stack)
- [Development Setup](#development-setup)
- [Project Structure](#project-structure)

## Overview

PragatiAI transforms raw innovative concepts into market-ready solutions through AI-powered validation. The platform evaluates ideas across multiple dimensions using a structured framework, providing detailed feedback and actionable recommendations.

## Core Architecture

The application follows a modular architecture with distinct layers:

```
src/
├── ai/              # AI Engine (Genkit flows and schemas)
├── app/             # Frontend application (Next.js pages and components)
├── components/      # Reusable UI components
├── hooks/           # Custom React hooks
└── lib/             # Utility functions and data layer
```

### AI Engine (`src/ai/`)
The AI module is the heart of the application, consisting of several flows:
- **[generate-validation-report.ts](file:///c:/Users/prem%20kumar/Desktop/pragathi-new-001/src/ai/flows/generate-validation-report.ts)**: Main flow that orchestrates the entire validation process
- **[generate-evaluation.ts](file:///c:/Users/prem%20kumar/Desktop/pragathi-new-001/src/ai/flows/generate-evaluation.ts)**: Evaluates individual clusters of an idea
- **[summarize-validation-data.ts](file:///c:/Users/prem%20kumar/Desktop/pragathi-new-001/src/ai/flows/summarize-validation-data.ts)**: Summarizes validation data and can generate reports
- **[generate-html-report.ts](file:///c:/Users/prem%20kumar/Desktop/pragathi-new-001/src/ai/flows/generate-html-report.ts)**: Generates HTML reports
- **[schemas.ts](file:///c:/Users/prem%20kumar/Desktop/pragathi-new-001/src/ai/schemas.ts)**: Zod schemas for data validation
- **[genkit.ts](file:///c:/Users/prem%20kumar/Desktop/pragathi-new-001/src/ai/genkit.ts)**: Genkit initialization with Google AI
- **[dev.ts](file:///c:/Users/prem%20kumar/Desktop/pragathi-new-001/src/ai/dev.ts)**: Development entry point

### Frontend (`src/app/`)
Built with Next.js 15, featuring:
- Landing page with idea submission
- Role-based dashboards for different user types
- API routes for backend functionality
- Protected routes with authentication

### Data Layer (`src/lib/data/`)
- **[reports.ts](file:///c:/Users/prem%20kumar/Desktop/pragathi-new-001/src/lib/data/reports.ts)**: Evaluation weights, cluster definitions, and mock data
- **[ideas.ts](file:///c:/Users/prem%20kumar/Desktop/pragathi-new-001/src/lib/data/ideas.ts)**: Mock idea data
- **[auth.ts](file:///c:/Users/prem%20kumar/Desktop/pragathi-new-001/src/lib/data/auth.ts)**: Authentication mock data

## AI Evaluation Framework

PragatiAI uses a hierarchical evaluation system with weighted scoring:

### Evaluation Hierarchy
1. **Clusters** (7 main categories)
   - Core Idea & Innovation (20%)
   - Market & Commercial Opportunity (25%)
   - Execution & Operations (15%)
   - Business Model & Strategy (15%)
   - Team & Organizational Health (10%)
   - External Environment & Compliance (10%)
   - Risk & Future Outlook (5%)

2. **Parameters** (subcategories within each cluster)

3. **Sub-parameters** (specific evaluation criteria)

### Scoring System
Each sub-parameter is scored from 1-100 by the AI, with the final score calculated using weighted averages:
```
Overall Score = Σ(Sub-parameter Score × Sub-parameter Weight × Parameter Weight × Cluster Weight)
```

### Outcome Categories
- **Slay** (85-100): Rocket Fuel! This idea is cleared for launch.
- **Mid** (50-84): Diamond in the Rough! Polish it up with feedback.
- **Flop** (0-49): Back to the Lab! Rethink the core concept.

## Application Workflow

```mermaid
graph TD
    A[User Submits Idea] --> B[API Validation Request]
    B --> C[Generate Validation Report Flow]
    C --> D[Break Down into Clusters]
    D --> E[Evaluate Each Cluster]
    E --> F[AI Generates Scores & Feedback]
    F --> G[Calculate Weighted Average]
    G --> H[Determine Outcome Category]
    H --> I[Generate Comprehensive Report]
    I --> J[Store in Database]
    J --> K[Display in User Dashboard]
```

### Detailed Workflow Steps

1. **Idea Submission**
   - User submits an idea through the landing page or dashboard
   - Idea details include: title, description, domain/category

2. **Validation Request**
   - The idea is sent to the `/api/ideas/validate` endpoint
   - Unique IDs are generated for the idea, validation, and report

3. **Report Generation Orchestration**
   - The main `generateValidationReportFlow` is initiated
   - The evaluation is broken down into 7 clusters for processing

4. **Cluster Evaluation**
   - For each cluster, the `generateEvaluation` flow is called
   - AI evaluates all sub-parameters within the cluster
   - Returns scores (1-100) and detailed feedback for each sub-parameter

5. **Score Aggregation**
   - All cluster evaluations are collected
   - Weighted average calculation is performed in code (not by AI)
   - Overall score is determined based on predefined weights

6. **Outcome Determination**
   - Based on the overall score, the idea is categorized:
     - 85-100: Slay
     - 50-84: Mid
     - 0-49: Flop

7. **Report Assembly**
   - Full validation report is constructed with:
     - Executive summary
     - Detailed evaluation results
     - Recommendations
     - Conclusion

8. **Data Storage**
   - Idea and report are stored in the database (mocked with in-memory array)
   - Associated with the submitting user

9. **Dashboard Display**
   - Results are shown in the user's dashboard
   - Users can view reports, track history, and take next steps

## Role-Based Access

PragatiAI supports multiple user roles with tailored dashboards:

- **Innovator**: Submit ideas, view validation reports, track progress
- **Coordinator**: Manage assigned ideas and innovators
- **Principal**: Oversee all college ideas and innovators
- **Mentor**: Provide guidance to assigned innovators
- **Team Member**: Collaborate on ideas
- **Super Admin**: Platform-wide administration

Each role has specific permissions and views designed for their responsibilities.

## Key Features

1. **AI-Powered Idea Validation**: Comprehensive evaluation across 7 clusters with detailed scoring
2. **Role-Based Dashboards**: Different views for different user types
3. **Psychometric Analysis**: User profiling to understand innovator strengths
4. **Report Generation**: Detailed validation reports with scores and recommendations
5. **Idea Tracking**: History and version tracking for submitted ideas
6. **Data Visualization**: Interactive charts and tables for insights
7. **Consultation Scheduling**: Schedule expert consultations for approved ideas

## Technology Stack

- **Frontend**: Next.js 15, React, TypeScript
- **Styling**: Tailwind CSS, Radix UI
- **AI Engine**: Genkit with Google AI (Gemini 2.0 Flash)
- **State Management**: React Query
- **Validation**: Zod
- **UI Components**: Radix UI, Recharts
- **Animations**: Framer Motion

## Development Setup

### Prerequisites
- Node.js 18+
- npm or yarn

### Installation
```bash
npm install
```

### Running the Application
```bash
# Run the Next.js frontend
npm run dev

# Run the Genkit AI development server
npm run genkit:dev
```

### Available Scripts
- `dev`: Start Next.js development server
- `genkit:dev`: Start Genkit AI development server
- `genkit:watch`: Start Genkit with file watching
- `build`: Build the Next.js application
- `start`: Start the production server
- `lint`: Run ESLint
- `typecheck`: Run TypeScript type checking

## Project Structure

```
.
├── src/
│   ├── ai/
│   │   ├── flows/              # AI evaluation flows
│   │   ├── dev.ts              # AI development entry point
│   │   ├── genkit.ts           # Genkit initialization
│   │   └── schemas.ts          # Zod schemas
│   ├── app/                    # Next.js pages and routes
│   │   ├── (legal)/            # Legal pages
│   │   ├── api/                # API routes
│   │   ├── dashboard/          # Role-based dashboards
│   │   ├── login/              # Authentication pages
│   │   ├── signup/             # Registration pages
│   │   ├── support/            # Support pages
│   │   ├── layout.tsx          # Root layout
│   │   └── page.tsx            # Landing page
│   ├── components/             # UI components
│   ├── hooks/                  # Custom React hooks
│   └── lib/
│       ├── data/               # Mock data and constants
│       ├── constants.ts        # Application constants
│       └── utils.ts            # Utility functions
├── docs/                       # Documentation
├── public/                     # Static assets
├── next.config.ts              # Next.js configuration
├── tailwind.config.ts          # Tailwind CSS configuration
├── tsconfig.json               # TypeScript configuration
└── package.json                # Project dependencies and scripts
```