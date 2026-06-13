# AI Usage Declaration

## Project: Gemstone Recommendation App
## Submitted by: [Candidate Name]
## Date: June 12, 2026

---

## AI Tools Used

### 1. Cursor (AI-assisted development)
- **Purpose**: Primary coding assistant used throughout development
- **Usage**: Code generation, debugging, refactoring, boilerplate creation
- **Scope**: Used to scaffold components, API routes, database queries, and TypeScript types
- **Human oversight**: All generated code was reviewed, tested, and modified as needed

### 2. OpenAI GPT-4o-mini (In-product AI feature)
- **Purpose**: Core feature of the application — generates personalized gemstone recommendations
- **Usage**: Processes user quiz input and returns structured JSON recommendations
- **Integration**: Called via OpenAI API in `/app/api/recommend/route.ts`
- **Prompt engineering**: Custom prompt designed by the developer to ensure structured, personalized output

---

## What Was AI-Generated vs Human-Written

| Component | AI-assisted | Human-authored |
|-----------|-------------|----------------|
| Folder structure & architecture | Partially | Yes (decisions made by developer) |
| Component boilerplate | Yes | Reviewed & modified |
| Business logic (quiz flow, scoring) | No | Yes |
| OpenAI prompt engineering | No | Yes |
| Database schema | No | Yes |
| README & documentation | Partially | Yes |
| Styling decisions | No | Yes |

---

## Notes

- AI tools were used to accelerate development, not replace engineering judgment
- All architectural decisions, data modeling, and feature design were made by the developer
- The AI recommendation feature is a deliberate product feature, not a development shortcut
