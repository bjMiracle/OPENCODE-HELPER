# Agent Guidelines for opencode-helper

This is a VS Code extension project using TypeScript, Webpack, and vscode-test.

## Build/Lint/Test Commands

### Development
```bash
npm run watch        # Watch mode with webpack (recompiles on changes)
npm run compile      # Compile with webpack (one-time)
```

### Building for Production
```bash
npm run package      # Production build with webpack, outputs to dist/
```

### Linting
```bash
npm run lint         # Run ESLint on src/
```

### Testing
```bash
# Compile and run all tests
npm test

# Compile tests only (outputs to out/test/)
npm run compile-tests

# Run tests in watch mode
npm run watch-tests

# Run a specific test file
npx vscode-test --files "out/test/**/*.test.js"

# Run a specific test (use grep pattern)
npx vscode-test --grep "Sample test" --files "out/test/**/*.test.js"
```

### Type Checking
```bash
npx tsc --noEmit      # Type-check without emitting files
```

## Code Style Guidelines

### TypeScript
- **Strict mode enabled** - all strict type-checking options are on
- Target: ES2022, Module: Node16
- Always use explicit types for function parameters and return values
- Prefer `const` over `let`, avoid `var`

### Imports
- Use named imports where possible: `import { something } from 'module'`
- VS Code imports: `import * as vscode from 'vscode'`
- Import naming: `camelCase` or `PascalCase` (enforced by ESLint)

### Naming Conventions
- Functions/variables: `camelCase`
- Classes/types: `PascalCase`
- Constants: `SCREAMING_SNAKE_CASE` if truly constant, otherwise `camelCase`
- File names: `kebab-case.ts` for utilities, `PascalCase.ts` for classes/components

### Formatting
- 4-space indentation (from tsconfig.json rootDir setting)
- Semicolons required (enforced by ESLint rule `semi: warn`)
- Use braces for all conditionals (enforced by ESLint rule `curly: warn`)
- Use `===` instead of `==` (enforced by ESLint rule `eqeqeq: warn`)

### Error Handling
- Never throw literals - throw `Error` objects (enforced by ESLint rule `no-throw-literal`)
- Always handle promise rejections with try/catch or `.catch()`
- Provide meaningful error messages

### VS Code Extension Patterns
- Use `vscode.ExtensionContext` for managing subscriptions
- Register commands with `vscode.commands.registerCommand`
- Always push disposables to `context.subscriptions`
- Use `async/await` for VS Code API calls where applicable

## Project Structure

```
src/
  extension.ts       # Main extension entry point (activate/deactivate)
  test/
    extension.test.ts  # Test suite using vscode-test and Mocha
```

## Extension Development

- Entry point: `src/extension.ts`
- Built output: `dist/extension.js`
- Test output: `out/test/**/*.test.js`
- Use the "Run Extension" launch config in `.vscode/launch.json` for debugging

## Dependencies

- **@vscode/test-cli** and **@vscode/test-electron** for testing
- **typescript-eslint** for linting TypeScript
- **webpack** and **ts-loader** for building
- **@types/vscode** for VS Code type definitions
