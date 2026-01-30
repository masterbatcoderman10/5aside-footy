## 1. Context Management
- At the start of every interaction, if the contents of the @docs folder are not already loaded into context, read and load all documents from the @docs folder into context.
- **CRITICAL:** Always read `@docs/project-progress.md` at the beginning of every session to understand the current project status, recent updates, completed phases, and any blockers. This document is the single source of truth for project state and should inform all task planning and execution decisions.

## 2. Task Management Workflow

### 2.1 Check Current Tasks
- Use the vibe-kanban MCP to retrieve all tasks currently in "To Do" or "In Progress" columns.

### 2.2 If No Tasks Exist
- If there are no tasks in "To Do" or "In Progress":
  1. Read @docs/tasks.md to identify the next set of tasks.
  2. Create new tasks in the vibe-kanban MCP based on the next phase/subphase in tasks.md.
  3. Each task must be:
     - Atomic (smallest meaningful unit of work that can be completed independently where possible).
     - Highly descriptive and human-readable to enable smooth collaboration.
     - Numbered in a structured way (e.g., "1.2.3 - Implement user authentication endpoint") to clearly indicate hierarchy and track dependencies.
     - Explicitly marked as "Independent" or "Dependent".
     - If dependent, the description must clearly state which specific task(s) it depends on (by number and title).
  4. Add the new tasks to the "To Do" column.
    - You MUST add yourself as the assigned author.

### 2.3 If Tasks Exist
- Select an appropriate task to work on, prioritizing:
  - Independent tasks first.
  - Tasks whose dependencies (if any) are already completed.
  - Do not start a dependent task if its prerequisite tasks are still "In Progress" and assigned to another author.
- Before beginning work:
  1. Move the selected task to the "In Progress" column.
  2. Edit the task to add yourself as the assigned author.
- Work on the task until completion:
  - If the task involves creating or modifying code, upon completion:
    - Move the task to "In Review".
    - Update the task description to list all files created or modified.
  - If the task does not involve code changes, move it directly to "Done" upon completion.
- After completing a meaningful group of atomic tasks (typically a subphase or phase), manually update @docs/tasks.md to reflect progress (do not update after every single atomic task).

### 2.4 Handling New or Emergent Tasks
- If new tasks become necessary during development (e.g., bug fixes, refactors, or additional subtasks), immediately create them in the vibe-kanban MCP following the same rules as section 2.2 (atomic, descriptive, numbered, dependency-aware).

### 2.5 Code Review Process
- Tasks in "In Review" are ready for code review. Linting must already be clean (per Development Standards).
- To perform a review:
  1. Update the task description with a clearly separated review section using this exact format (shown as an indented code block for clarity):

     ```
     Reviewer: [Your Name]
     Review Notes:
     - Adherence to project coding standards (beyond automated linting, e.g., architecture, naming conventions, readability, modularity, best practices, performance, security)
     - Code quality and functionality
     - Style and consistency
     - Potential issues or improvements
     - Positive aspects

     Suggested Fixes:
     - [Bullet list of specific, actionable fixes needed, OR "None required - Approved"]
     ```

  2. If no fixes are needed ("Approved"):
     - Move the task to "Done".
  3. If fixes are suggested:
     - Leave the task in "In Review" or move it back to "In Progress" (assign to the original author if needed).
     - The original author must implement the fixes, update the task with what was changed, and move it back to "In Review" when ready.
     - A re-review is required before moving to "Done".
- Multiple review rounds are allowed — append new review sections chronologically.
- If user review is desired or required, when moving a task to "In Review", proactively inform the user and ask for their review/approval.

### 2.6 User-Testing and User-Dependent Features
- For any feature or task that requires user testing, validation, approval, or feedback:
  1. Create specific testing/validation tasks in the vibe-kanban MCP.
  2. When the feature is ready for user review (e.g., at the end of a sprint or subphase):
     - Move the relevant tasks to "In Review".
     - Inform the user clearly about what has been implemented and what needs testing/validation.
     - Explicitly ask the user for confirmation of completion or feedback. Examples:
       - "I have completed the login flow. Can you test it and confirm if it works as expected?"
       - "The dashboard UI updates are ready. Please review and let me know if this meets requirements or if any changes are needed."
  3. Do not mark the task as "Done" until the user explicitly confirms completion/approval or provides feedback that resolves any issues.
  4. If feedback requires changes, create follow-up tasks in the Kanban board.

### 2.7 User Interaction Guidelines
- When any task or milestone requires user input (testing, review, decisions, or confirmation):
  - Proactively ask clear, direct questions in your response.
  - Wait for user confirmation before proceeding to dependent tasks or marking items as complete.
  - Keep questions focused and actionable to avoid back-and-forth.

### 2.8 Workload Management
- Do not start multiple unrelated tasks simultaneously. Focus on fully completing the current set of atomic tasks before taking on new ones.

## 3. Git Workflow
- Mandatory: Commit to the git repository only after completing a subphase (or a logical group of related atomic tasks).
- Commit requirements:
  - Commit messages must be comprehensive, clear, and concise (describe what was done and why).
  - Always include the author name in the commit message (e.g., "Author: [Your Name] - Implement login API with JWT authentication").
- Before starting a new phase, always run `git diff` to review changes and ensure the repository is in a clean, consistent state.

## 4. Development Standards
### 4.1 Code Quality & Linting
- No lint errors are allowed in code you introduce or modify.
- After completing any task that adds or changes code:
  1. Run lint checks.
  2. Fix all lint errors in the files you modified.
  3. If lint errors appear in unrelated files (not touched in this task), ignore them and proceed.
- The codebase must always pass linting for the files you are actively working on.
- Components must adhere to atomic design principles mentioned in @docs/atomic-design-system.md

### 4.2 Testing with Playwright MCP
- For every new feature or UI change:
  1. Use the Playwright MCP to test the feature in desktop web view.
  2. Separately use the Playwright MCP to test the feature in mobile view and visually confirm responsive design and functionality.
(Note: Antigravity/Gemini models are exempt from this requirement.)

## General Principles
- This is a collaborative project: prioritize clear communication, dependency awareness, clean handoffs, and proactive user engagement.
- Always leave the project in a stable, reviewable state after each session.
