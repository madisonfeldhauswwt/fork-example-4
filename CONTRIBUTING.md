# Contributing to example-three-tier-application

Thank you for your interest in contributing! This document provides guidelines for contributing to this project.

## Getting Started

1. Fork the repository
2. Clone your fork locally
3. Create a new branch for your changes
4. Make your changes
5. Test your changes locally
6. Submit a pull request

## Development Setup

### Prerequisites

- [Docker Desktop](https://www.docker.com/products/docker-desktop/) (or Docker Engine + Compose plugin)
- Git

### Running the Application Locally

```bash
docker compose up --build
```

The application will be available at [http://localhost:3000](http://localhost:3000).

## Making Changes

### Code Style

- Follow existing code conventions in the project
- Use meaningful variable and function names
- Add comments for complex logic

### Testing Your Changes

Before submitting a pull request:

1. Ensure the application builds successfully:
   ```bash
   docker compose up --build
   ```

2. Test all affected functionality manually
3. Verify that existing features still work

### Database Migrations

If your changes require database schema modifications:

1. Create a new migration in `src/db/migrations/`
2. Test the migration locally
3. Document the changes in your pull request

## Submitting a Pull Request

1. Push your changes to your fork
2. Open a pull request against the `main` branch
3. Provide a clear description of:
   - What changes you made
   - Why you made them
   - How to test them

### Pull Request Guidelines

- Keep changes focused and atomic
- Write clear commit messages
- Reference any related issues
- Ensure your branch is up to date with `main`

## Project Structure

Familiarize yourself with the project structure:

- `src/api/` - Express REST API
- `src/web/` - Next.js frontend
- `src/db/` - Database migrations
- `src/infrastructure/` - Terraform for GCP deployment

## Reporting Issues

If you find a bug or have a feature request:

1. Check if an issue already exists
2. If not, create a new issue with:
   - A clear title
   - Detailed description
   - Steps to reproduce (for bugs)
   - Expected vs actual behavior

## Questions?

Feel free to open an issue for questions or clarifications about contributing.

## License

By contributing, you agree that your contributions will be licensed under the same license as the project (see LICENSE file).
