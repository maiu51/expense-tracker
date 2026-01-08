# Change: Setup Project Structure

## Why
Initialize the full-stack monorepo project structure with all necessary configuration files, dependencies, and directory scaffolding. This establishes the foundation for both frontend and backend development, ensuring proper TypeScript, build tools, and development environment setup before implementing features.

## What Changes
- Create monorepo directory structure (client/, server/, openspec/)
- Initialize frontend project (Vite + React + TypeScript)
- Initialize backend project (Express + TypeScript)
- Set up TypeScript configurations (strict mode)
- Set up ESLint configurations
- Configure package.json files with dependencies and scripts
- Create environment variable templates (.env.example)
- Set up Vite proxy configuration for API
- Create Prisma directory structure
- Add root package.json for workspace management

## Impact
- Affected specs: None (project setup only, no features)
- Affected code: 
  - New directory structure
  - Configuration files (tsconfig, eslint, vite.config, package.json)
  - Environment variable templates

