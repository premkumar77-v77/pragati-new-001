# **App Name**: PragatiAI

## Core Features:

- Role-Based Dashboards: Provide a dashboard view tailored to each user role (Innovator, College Principal Admin, TTC Coordinator, Super Admin) showing relevant information and key actions.
- User-Friendly Interface: Design a clear and intuitive user interface for submitting ideas, viewing validation reports, and managing user profiles.
- Data Visualization: Create interactive tables and charts to display data in a clear and actionable format, enabling effective decision-making.
- AI Validation Engine: Implement an AI-driven tool to evaluate ideas based on various criteria, generating a detailed validation report with scores and explanations.
- HTML Report Generation: Generate a detailed HTML validation tool report using generative AI, that integrates the data and conceptual tiny diagrams based on scores, explanations and assumptions.
- Role-Based Access Control: Provide user authentication and authorization based on user roles, ensuring secure access to different parts of the application.

## Technical Architecture & Logic Flow

### AI Evaluation Framework
The AI validation engine uses a hierarchical evaluation system:

1. **Clusters** (7 main categories):
   - Core Idea & Innovation (20%)
   - Market & Commercial Opportunity (25%)
   - Execution & Operations (15%)
   - Business Model & Strategy (15%)
   - Team & Organizational Health (10%)
   - External Environment & Compliance (10%)
   - Risk & Future Outlook (5%)

2. **Parameters** (subcategories within each cluster)

3. **Sub-parameters** (specific evaluation criteria with weights)

Each sub-parameter is scored from 1-100 by the AI, and the final score is calculated using weighted averages:
`Overall Score = Σ(Sub-parameter Score × Sub-parameter Weight × Parameter Weight × Cluster Weight)`

### Application Workflow

1. User submits an idea through the landing page or dashboard
2. The idea is sent to the `/api/ideas/validate` endpoint
3. The main `generateValidationReportFlow` is initiated
4. The evaluation is broken down into 7 clusters for processing
5. For each cluster, the `generateEvaluation` flow is called
6. AI evaluates all sub-parameters within each cluster
7. All cluster evaluations are collected and weighted average is calculated
8. Based on the overall score, the idea is categorized (Slay/Mid/Flop)
9. Full validation report is constructed and stored
10. Results are displayed in the user's dashboard

### Outcome Categories
- **Slay** (85-100): Rocket Fuel! This idea is cleared for launch.
- **Mid** (50-84): Diamond in the Rough! Polish it up with feedback.
- **Flop** (0-49): Back to the Lab! Rethink the core concept.

## Style Guidelines:

- Primary color: Dark blue (#20639B) to convey trust and authority, suitable for a platform dealing with innovation and education.
- Background color: Light gray (#F0F4F8), provides a clean and modern backdrop, reducing visual fatigue and enhancing content visibility.
- Accent color: Teal (#3CAEA3), serves as a vibrant contrast to the primary blue, drawing attention to key actions and interactive elements.
- Body and headline font: 'Inter', a sans-serif font, to ensure excellent readability and a modern aesthetic.
- Code font: 'Source Code Pro', a monospaced font, to use for the AI Engine Control feature, because it will contain JSON editors with syntax highlighting for advanced users.
- Use a responsive layout to ensure the platform is accessible and functional on various devices, catering to a diverse user base.
- Incorporate subtle transitions and feedback animations to enhance user interaction and provide a smooth, engaging experience.