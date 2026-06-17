# CODE_QUALITY.md

## Engineering Standards

EcoTwin AI is structured to keep behavior deterministic and maintenance risk low.

- Keep business logic in pure functions.
- Keep components focused on rendering and composition.
- Prefer descriptive names that reflect domain intent.
- Use shared constants for repeated thresholds and limits.
- Document exported functions, hooks, and utilities with JSDoc.

## Maintainability Decisions

- `useCarbonTwin` centralizes validation, persistence, and derived projection state.
- `CarbonFormField` and `InputForm` share a stable `onChange(name, value)` contract.
- `MetricCard`, `ImpactSummary`, `FutureComparison`, and `RecommendationList` remain reusable presentation units.
- `src/services/` contains pure deterministic logic so calculations stay easy to test and reason about.
- Static UI configuration metadata is stored separately in `src/constants/formConfig.js` to separate configuration from rendering logic.
- Low-level mathematical logic is encapsulated in `src/utils/mathUtils.js` to keep calculations and validations clean and modular.
- Robust defensive coding practices are implemented across calculation engines, formatters, and storage handlers to protect the application from runtime exceptions and unexpected data inputs.

## Documentation Practices

- `ARCHITECTURE.md` describes the component hierarchy and data flow.
- `README.md` captures usage, architecture, performance, and maintainability notes.
- This file documents code-quality rules and the rationale behind recent refactors.

## Safe Refactoring Rules

- Do not alter calculations, outputs, UI text, accessibility behavior, or security behavior when making documentation-only changes.
- Do not introduce duplicate business logic or inline handling that reduces readability.
- Prefer small, reviewable updates that keep the source tree easy to navigate.

## Review Checklist

Before merging future maintainability changes, confirm:

1. The public behavior is unchanged.
2. The change adds clarity without adding new dependencies.
3. Exported functions remain documented.
4. The refactor keeps the code path easy to understand.
