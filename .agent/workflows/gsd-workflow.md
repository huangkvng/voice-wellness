---
description: How to apply the Get Shit Done (GSD) framework to this project
---

# GSD (Get Shit Done) Framework Workflow

This workflow is designed to accelerate development while ensuring high quality through atomic tasks and rigorous verification.

## 1. Plan (Atomic Breakdown)
Before writing any code, break the objective into "Atomic Tasks".
- **Rule**: Each task must be small enough to complete and verify in <15 minutes.
- **Action**: Update `task.md` with these atomic IDs.

## 2. Execute (Implementation)
Focus on ONE atomic task at a time.
- **Rule**: Do not start Task B until Task A is verified.
- **Action**: Update `task.md` to `[/]` for the current task.

## 3. Verify (Proof of Work)
Every change requires a proof.
- **Primary**: Automated tests (`npm test`).
- **Secondary**: Manual verification (screenshot, console log, or `curl` trigger).
- **Action**: Update `task.md` to `[x]` only AFTER verification.

## 4. Learn & Pivot
If a task proves too complex, break it down further rather than "pushing through" with messy code.

---

### Example GSD Cycle for a new Route:
1. **Plan**: Add `/api/health` check. (ID: health-1)
2. **Execute**: Add route in `server.js`.
3. **Verify**: Run `curl http://localhost:5001/api/health` and check for `200 OK`.
4. **Done**: Mark `[x]` in `task.md`.
