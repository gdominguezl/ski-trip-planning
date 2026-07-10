# Frontend Template

Frontend template with React and Hexagonal Architecture following XP practices.

## Features

- **React 19** with TypeScript
- **Vite 6** for fast development and building
- **Hexagonal Architecture** with clear separation of concerns
- **TDD** with Jest and Testing Library
- **E2E Testing** with Playwright
- **CSS Modules** for styling

## Project Structure

```
src/
├── main.tsx                          # Entry point
├── shared/
│   ├── domain/
│   │   ├── DomainError.ts
│   │   ├── Maybe.ts
│   │   └── value-objects/
│   │       └── Id.ts
│   ├── infrastructure/
│   │   ├── http/
│   │   │   ├── HttpClient.ts
│   │   │   └── endpoints.ts          # Backend API endpoints
│   │   ├── ui/
│   │   │   ├── App.tsx
│   │   │   ├── globals.css
│   │   │   └── routes.ts             # Frontend routes
│   │   └── factory.ts
│   └── tests/
│       ├── TestFactory.ts            # Test dependencies
│       └── unit/
├── health/
│   ├── domain/
│   │   ├── entities/
│   │   │   └── Health.ts
│   │   └── repositories/
│   │       └── HealthRepository.ts   # Interface + InMemory
│   ├── application/
│   │   ├── HealthUseCase.ts
│   │   └── HealthDTO.ts
│   ├── infrastructure/
│   │   ├── adapters/
│   │   │   └── HttpHealthRepository.ts
│   │   └── ui/
│   │       ├── Health.tsx
│   │       ├── Health.hook.ts
│   │       └── Health.module.css
│   └── tests/
│       ├── unit/
│       ├── integration/
│       └── e2e/
```

## Getting Started

### Prerequisites

- Node.js 20+
- npm 10+

### Installation

```bash
npm install
```

### Development

```bash
# Start development server
npm start
```

### Environment Variables

Copy `.env.example` to `.env` and configure:

```bash
cp .env.example .env
```

| Variable | Description | Default |
|----------|-------------|---------|
| `VITE_API_URL` | Backend API URL | `/api` |

### Testing

```bash
# Run all unit tests
npm test

# Run unit tests only
npm run test:unit

# Run integration tests (requires backend)
npm run test:integration

# Run E2E tests
npm run test:e2e

# Run E2E tests with UI
npm run test:e2e:ui

# Watch mode
npm run test:watch

# Coverage report
npm run test:coverage
```

### Building

```bash
# Build for production
npm run build

# Preview production build
npm run preview
```

### Code Quality

```bash
# Run linter
npm run lint

# Fix lint issues
npm run lint:fix

# Type check
npm run compile

# Full validation
npm run validate
```

## Architecture

This project follows **Hexagonal Architecture** (Ports & Adapters):

### Layers

1. **Domain** - Business logic, entities, value objects
2. **Application** - Use cases, DTOs
3. **Infrastructure** - Adapters HTTP, UI

### Dependency Rule

```
Infrastructure → Application → Domain
```

Dependencies always point inward. Domain has no external dependencies.

### Testing Strategy

- **Unit Tests**: Domain entities, value objects, use cases, hooks
- **Integration Tests**: HTTP adapters against real API
- **E2E Tests**: Full UI flows with Playwright

## Connecting to Backend

This frontend is designed to work with the `backend-template`:

1. Start the backend on port 8080
2. Run `npm start`

## AI-Assisted Development

This project includes comprehensive workflows, rules, and skills for AI-assisted development following Extreme Programming (XP) principles.

### Global Agent Rules

Located in `.devin/AGENTS.md`:

Defines the role of agents (Navigator + Driver) in pair programming with a human Technical Lead. Covers:
- XP values: Communication, Simplicity, Feedback, Courage, Respect
- TDD cycle (REASON → RED → GREEN → REFACTOR → RE-EVALUATE)
- Inside-out development flow
- Design standards (naming, functions, classes, comments, error handling)
- Non-negotiable rules and scope control

### Workflows & Procedures

Located in `.devin/procedures/`:

**Validate Procedure** (`validate.md`):
- Full project validation workflow
- Executes: TypeScript compilation → Linting → Unit tests → Integration tests → E2E tests
- Success criteria and failure handling
- Shortcut commands: `npm run validate` and `npm run validate:full`

### Skills

Located in `.devin/skills/`:

**Test-Driven Development** (`test-driven-development/SKILL.md`):
- Complete TDD cycle with Transformation Priority Premise (TPP)
- 5 phases: REASON → RED → GREEN → REFACTOR → RE-EVALUATE
- Preconditions and human intervention points
- Evidence required before completion
- Procedural verification steps

### Architecture Rules

Located in `.devin/rules/architecture/`:

- `hexagonal.mdc` - Hexagonal architecture overview and dependency rules
- `domain-entities.mdc` - Domain entity standards
- `domain-value-objects.mdc` - Value object patterns
- `domain-repositories.mdc` - Repository interface definitions
- `domain-services.mdc` - Domain service patterns
- `application-usecases.mdc` - Use case implementation rules
- `application-dtos.mdc` - Data Transfer Object standards
- `infrastructure-adapters.mdc` - Adapter implementation patterns
- `infrastructure-factory.mdc` - Factory and dependency injection

### Design Rules

Located in `.devin/rules/`:

- `design-naming.mdc` - Naming conventions and standards
- `design-functions.mdc` - Function design principles
- `design-classes-modules.mdc` - Class and module organization
- `design-comments.mdc` - Code documentation guidelines
- `design-errors.mdc` - Error handling patterns

### Frontend Rules

Located in `.devin/rules/frontend/`:

- `components.mdc` - React component standards
- `hooks.mdc` - React hooks best practices
- `css-modules.mdc` - CSS Modules styling conventions

### Testing Rules

Located in `.devin/rules/testing/`:

- `testing-standards.mdc` - Testing standards and best practices

## License

MIT
