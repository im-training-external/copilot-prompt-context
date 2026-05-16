# Project Standards

## Project Overview
Full-stack application: React JS frontend, Java Spring Boot backend, Python data pipelines.

## Frontend Standards (React)
- Use functional components with hooks
- Prefer named exports
- Use React Query (TanStack Query) for server state
- Tailwind CSS for styling
- Always include PropTypes or TypeScript props interfaces

## Backend Standards (Java)
- Java 21 with Spring Boot 3.x
- Constructor injection (no field @Autowired)
- JUnit 5 + Mockito for testing
- Jakarta Bean Validation for input validation
- SLF4J for logging

## Python Standards
- Python 3.12+
- Type hints on all function signatures
- Use dataclasses or Pydantic models
- pytest for testing
- Follow PEP 8

## Security
- Never log PII
- Always hash passwords with BCrypt
- Use parameterized queries (JPA for Java, parameterized for Python)
- Sanitize all user inputs in React

## DO NOT
- Use `var` in JavaScript (use `const`/`let`)
- Use `any` in TypeScript
- Use raw SQL strings in Python
- Commit secrets or API keys
