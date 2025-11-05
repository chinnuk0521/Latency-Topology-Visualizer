# Quick Setup Guide

## Prerequisites
- Node.js 18+ installed
- npm or yarn package manager

## Installation Steps

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Run Development Server**
   ```bash
   npm run dev
   ```

3. **Open in Browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## Build for Production

```bash
npm run build
npm start
```

## Project Commands

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm start` - Start production server
- `npm run lint` - Run ESLint

## Troubleshooting

### Build Errors
If you encounter build errors, try:
1. Delete `node_modules` folder
2. Delete `package-lock.json`
3. Run `npm install` again

### Port Already in Use
If port 3000 is already in use:
```bash
npm run dev -- -p 3001
```

### TypeScript Errors
Make sure all dependencies are installed:
```bash
npm install
```

