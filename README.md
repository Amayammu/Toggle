# Themed Application

A professional React application built with Vite, TypeScript, Material UI.

## Features

- ✅ **Context API Implementation**: Theme state managed with React Context
- ✅ **Custom Hook**: `useThemeToggle` encapsulates theme logic
- ✅ **No Prop Drilling**: Clean component hierarchy with context consumption
- ✅ **TypeScript**: Full type safety throughout the application
- ✅ **Material UI**: Professional design system with MUI components
- ✅ **Emotion Styled**: External styling with MUI styled API powered by Emotion
- ✅ **Smooth Transitions**: Animated theme changes
- ✅ **Light/Dark Mode**: Toggle between themes with custom theme configuration
- ✅ **Type Definitions**: Custom theme type definitions for enhanced type safety

## Tech Stack

- **React 18** - UI library
- **TypeScript** - Type safety
- **Vite** - Build tool and dev server
- **Material UI v5** - Component library
- **Emotion** - CSS-in-JS styling
- **ESLint** - Code quality

## Project Structure

```
Toggle/
├── src/
│   ├── components/
│   │   ├── Header/
│   │   │   ├── Header.tsx           
│   │   │   └── Header.styles.tsx    
│   │   ├── Content/
│   │   │   ├── Content.tsx          
│   │   │   └── Content.styles.tsx   
│   │   └── common/                  
│   ├── context/
│   │   └── ThemeContext.tsx        
│   ├── hooks/
│   │   └── useThemeToggle.ts        
│   ├── theme/
│   │   └── theme.config.ts          
│   ├── types/
│   │   └── theme.types.ts           
│   ├── App.tsx                     
│   ├── main.tsx                     
│   └── vite-env.d.ts               
├── index.html
├── package.json
├── tsconfig.json
├── tsconfig.node.json
├── vite.config.ts
└── README.md
```

## Getting Started

### Installation

```bash
npm install
```

### Development

Start the development server:

```bash
npm run dev
```



