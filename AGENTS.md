# Agent Guidelines for text-transform

## Build Commands
- `npm run build` - Type check and build for production
- `npm run lint` - Run ESLint on all files
- `npm run preview` - Preview production build locally
- No test setup currently configured
- FORBIDDEN: Do NOT run `npm run dev`

## Tech Stack
- React 19 + TypeScript + Vite + Tailwind CSS v4
- ES modules with "type": "module"
- React Compiler enabled with babel-plugin-react-compiler
- shadcn/ui utilities (cn function with clsx + tailwind-merge)

## Code Style
- Use TypeScript strict mode with all linting rules enabled
- Imports: ES6 imports, use absolute paths with @ alias (e.g., @/components)
- Components: Function components with TypeScript interfaces, export default
- Naming: camelCase for variables/functions, PascalCase for components/types
- JSX: react-jsx transform, prefer fragments <> over <React.Fragment>
- CSS: Only shadcn components allowed, NO inline CSS or custom styles
- Use cn() helper for conditional classes with shadcn components
- Error handling: TypeScript strict mode, noUnusedLocals/Parameters enabled
- No comments unless explicitly requested

## File Structure
- Components in src/ with .tsx extension
- Utilities in src/lib/ (utils.ts with cn helper)
- Assets in src/assets/, public assets in public/
- Absolute imports via @/* alias pointing to src/*