# **Code0 Usage Log – SkillSpring**

## **Activity 1: React Dashboard and Career-Based Skill Selection**

- **Task I performed:** Used Code0 to review the React dashboard and career-based skill selection functionality in `frontend/src/App.jsx`.
- **Prompt I gave Code0:** "Review my SkillSpring React dashboard. Explain how career selection, skill recommendations, learned skill tracking and progress percentage work. Identify possible bugs and suggest improvements."
- **How Code0 helped:** Code0 assisted in understanding React state management, career-based skill mapping, conditional rendering and progress calculation.
- **What I independently verified (and how):** Checked the dashboard by changing career selections between Full Stack Developer, Frontend Developer, Data Analyst and UI/UX Designer. Tested skill selection and progress updates.
- **Final outcome:** Reviewed the dashboard implementation and evaluated possible improvements without unnecessarily changing the existing working functionality.

## **Activity 2: Backend Authentication and API Review**

- **Task I performed:** Used Code0 to review user registration, login and JWT authentication in `backend/server.js`.
- **Prompt I gave Code0:** "Review my Express.js authentication implementation. Explain how registration, bcrypt password hashing, login verification and JWT authentication work. Identify possible security and validation improvements."
- **How Code0 helped:** Code0 helped explain the backend authentication flow, password hashing, token generation and protected API routes.
- **What I independently verified (and how):** Compared the suggestions with the existing registration and login implementation and tested the authentication flow using the application.
- **Final outcome:** Improved my understanding of authentication and identified areas for future security improvements while retaining the existing implementation.

## **Activity 3: Reviewing server.js – Backend Authentication**

- **Task I performed:** Asked Code0 to review my Express.js backend authentication code for bugs and possible improvements.
- **Prompt I gave Code0:** "Review my SkillSpring `server.js` file for authentication issues, input validation, and backend coding improvements."
- **How Code0 helped:** It suggested using consistent email formatting during registration and login.

**Earlier:** `email`

**Improved:** `email.trim().toLowerCase()`

- **What I independently verified (and how):** I checked the registration and login code to confirm that email addresses are trimmed and converted to lowercase before database operations.
- **Final outcome:** Retained the email normalization approach to ensure consistent email handling during user registration and login.

## **Activity 4: Reviewing App.jsx**

- **Task I performed:** Asked Code0 to review my main React component for bugs, unnecessary re-renders and bad practices.
- **Prompt I gave Code0:** "Review my SkillSpring App.jsx component for bugs, unnecessary re-renders and bad practices. Suggest improvements without changing the existing functionality."
- **How Code0 helped:** It suggested replacing the hardcoded progress value with a dynamic skill count.

**Earlier:** `learnedCount / 6`

**Improved:** `learnedCount / skills.length`

- **What I independently verified (and how):** I checked the progress percentage for different career selections and verified that it matched the number of learned skills.
- **Final outcome:** Adopted the dynamic `skills.length` calculation to ensure accurate progress tracking across different career paths.

## **Activity 5: Learning Roadmap and Skill Gap Analysis Review**

- **Task I performed:** Used Code0 to review the career skill mapping, remaining skill identification and learning resource functionality in SkillSpring.
- **Prompt I gave Code0:** "Review my SkillSpring skill gap analysis and learning roadmap logic. Explain how the application identifies remaining skills, calculates learning progress and displays relevant learning resources. Suggest improvements."
- **How Code0 helped:** Code0 assisted in understanding the relationship between selected career paths, required skills, completed skills, remaining skills and learning resources.
- **What I independently verified (and how):** Tested different career selections, marked skills as learned and checked the displayed progress, remaining skills and learning resources.
- **Final outcome:** Reviewed the existing rule-based learning roadmap and identified possible improvements to make career-based learning recommendations more useful.