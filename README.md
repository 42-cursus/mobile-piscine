# 42 Mobile Piscine

## Folder Structure

Each module is a **separate turn-in**. 42's Moulinette expects each module as its own Git repository.

```
mobileModule00/          (git repo: mobileModule00)
  ex00/                  - Basic display
  ex01/                  - Say Hello to the World
  ex02/                  - Calculator UI
  calculator_app/        - Working calculator
  en.subject.0.pdf
  requirements.md

mobileModule01/          (git repo: mobileModule01)
  weather_app/           - BottomBar + TopBar
  en.subject.1.pdf
  requirements.md

mobileModule02/          (git repo: mobileModule02)
  medium_weather_app/    - GPS + Open-Meteo API
  en.subject.2.pdf
  requirements.md

mobileModule03/          (git repo: mobileModule03)
  advanced_weather_app/  - Design + charts
  en.subject.3.pdf
  requirements.md

mobileModule04/          (git repo: mobileModule04)
  diary_app/             - OAuth + Firebase CRUD
  en.subject.4.pdf
  requirements.md

mobileModule05/          (git repo: mobileModule05)
  advanced_diary_app/    - Stats + calendar
  en.subject.5.pdf
  requirements.md
```

## Important Rules

1. **One repo per module** - Do not turn in a monorepo. Each `mobileModule0X` folder must be its own Git repository on 42's intra.
2. **Exact folder names** - The turn-in directory and project names must match the subject exactly (e.g., `calculator_app`, not `ex03`).
3. **Copy forward** - Modules 01-03 build on the weather app (rename each time). Modules 04-05 build on the diary app (rename each time).
4. **Remove non-turn-in files** - Clean up any extra folders (templates, tests, etc.) before pushing.

## Notes

- `mobileModule00/55-00/` is not part of the piscine subject. Remove or move outside before turn-in.
- Subjects say Flutter, but Expo (React Native) is also valid if you adapt widgets/concepts.
