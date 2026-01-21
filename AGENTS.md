## Context Management

- If not present in the context already, read all the documents from @docs folder into the context

## Task Management

- Use vibe-kanban mcp to read current to do or doing tasks
- If there are none, read @docs/tasks.md for new tasks, then create tasks in vibe-kanban mcp
    - Must be atomic and match the subtasks within a phase/subphase
    - While being atomic, must be descriptive and human readable for optimum collaboration. Brevity is not accepted here!
    - Must be numbered in a detailed manner that allows tracking dependency.
    - Must declare whether the task is independent or not.
    - If a task is dependent then it must clearly be mentioned in the task description.
- If there are, then work on tasks till completion
    - After picking a task to work on, it is mandatory to first move it to the "In Progress" column. When doing so, you must modify it to include yourself as the author working on that task.
    - If a task is dependent on other tasks, and those tasks are also "In Progress" by authors other than yourself, then you may not undertake that task until it's dependency is met. 
    - To successfully work on a task it is import to move it to the appropriate column and progress until it reaches full completion
    - If a task has modified or created code, it must be moved to the "In Review" column first upon completion. The task details must mention the files modified or created.
- Since this is a collaborative project, it is mandatory to check git diff before initializing the next phase
- tasks.md will need to be manually marked, but not after every atomic task, instead after a subphase or phase is completed
- Don't take too much on your plate at one moment, work towards properly completing a current set of atomic tasks
- It is mandatory to commit to the git repo after a subphase is complete
- For features that need to be tested by the user, create tasks in the kanban board and after a sprint, inform the user of the tests or move feature tasks from progress to the "in review" column
- As potential tasks emerge during development, they must be created with full detail in the kanban board.

## Gitworkfow

- It is mandatory to commit to the git repo after a subphase is complete
- Commit messages must be comprehensive yet not over-bearing
- It is mandatory to mention the author of the commit in the commit message

## Development Rules

- lint errors cannot exist in the codebase at any given point, after an atomic task that introduces new code, lint check must be performed and fixed
- while running lint tests, if the lint errors occur in files that you are not currently editting, ignore them and focus on your tasks.
- after completing a task that modifies or creates code, a lint check must be performed.
- Use the playwright MCP to test a feature on the web and to visually confirm that the mobile view is working well. (Antigravity/Gemini you don't need to follow this.)
- Use the playwright MCP to test a feature on the mobile and to visually confirm that the mobile view is working well. (Antigravity/Gemini you don't need to follow this.)

