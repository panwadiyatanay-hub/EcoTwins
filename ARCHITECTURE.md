# ARCHITECTURE.md

## Overview

EcoTwin AI is a privacy-first React application that converts lifestyle inputs into deterministic carbon footprint calculations and personalized future projections.

The architecture is intentionally split into three layers:

- Presentation layer: React components in `src/components/` and page composition in `src/pages/`
- Logic layer: pure calculation, validation, storage, and recommendation services in `src/services/`, `src/utils/`, and `src/hooks/`
- Configuration layer: constants and seed data in `src/constants/` and `src/data/`

## Component Hierarchy

```mermaid
flowchart TD
  App[App.jsx] --> ErrorBoundary[ErrorBoundary]
  ErrorBoundary --> HomePage[HomePage]
  HomePage --> InputForm[InputForm]
  HomePage --> ImpactSummary[ImpactSummary]
  HomePage --> FutureComparison[FutureComparison]
  HomePage --> RecommendationList[RecommendationList]
  InputForm --> CarbonFormField[CarbonFormField]
  ImpactSummary --> MetricCard[MetricCard]
```

## Data Flow

```mermaid
flowchart LR
  User[User Input] --> Hook[useCarbonTwin]
  Hook --> Validation[validateCarbonInput]
  Validation --> Calculator[calculateCarbonResult]
  Validation --> Recommendations[generateRecommendations]
  Validation --> Projection[projectFutures]
  Validation --> Storage[localStorage]
  Calculator --> Summary[ImpactSummary]
  Projection --> Comparison[FutureComparison]
  Recommendations --> List[RecommendationList]
```

## Responsibilities by Folder

- `src/components/`: reusable visual components with memoized rendering where appropriate
- `src/pages/`: top-level page composition
- `src/hooks/`: orchestration hooks that connect validation, storage, and derived state
- `src/services/`: deterministic business logic and projections
- `src/utils/`: formatting, validation, and mathematical helpers (such as `mathUtils.js`)
- `src/constants/`: shared thresholds, limits, emission factors, and UI configurations (such as `formConfig.js`)
- `src/data/`: initial/default input values
- `src/tests/`: unit and render tests for the logic and accessibility surfaces
- `src/styles/`: application-wide styling

## Design Principles

- Keep calculations pure and isolated from React rendering.
- Keep UI components thin and data-driven.
- Use local storage only for optional persistence.
- Prefer explicit constants and JSDoc for maintainability.
- Preserve stable handler signatures to keep memoization effective.

## Data Ownership

All user data is owned by the browser session. The app does not send data to a server and does not require an account.
