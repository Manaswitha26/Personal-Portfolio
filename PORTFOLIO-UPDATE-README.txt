PORTFOLIO UPDATE - IMPORTANT

Included:
- public/resume.pdf (the newly supplied PDF)
- Three project cards: ResearchX, AI Research Assistant for PDFs, Placement Round Planner
- ResearchX GitHub link and Placement Round Planner GitHub link
- AI Research Assistant marked Completed (GitHub URL not supplied yet)
- Both resume links point directly to /resume.pdf
- Project grid uses three columns on wide screens

RUN THE UPDATED FOLDER (not your old portfolio folder):
1. Extract this ZIP into a NEW folder, e.g. Downloads/portfolio-updated.
2. Open the extracted Personal-Portfolio-main folder in VS Code.
3. In the VS Code terminal run:
   Get-Location
   Test-Path .\public\resume.pdf
   npm install
   npm run dev -- --port 5180 --strictPort
4. Confirm Test-Path returns True.
5. Open the exact Local URL printed by Vite, then append /resume.pdf.
   Example: http://localhost:5180/resume.pdf

Expected: the browser displays the PDF, not the portfolio homepage.

If this works locally but the public Vercel site is unchanged, push the updated files
to the connected GitHub repository and wait for Vercel deployment to finish.
