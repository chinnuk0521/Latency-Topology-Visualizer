# Vercel Deployment Guide

## Project Configuration Details

### Basic Information
- **Project Name**: `latency-topology-visualizer`
- **Framework Preset**: Next.js
- **Root Directory**: `./`
- **GitHub Repository**: `chinnuk0521/Latency-Topology-Visualizer`
- **Branch**: `main`

### Build Settings

#### Build Command
```bash
npm run build
```
or
```bash
next build
```

#### Install Command
```bash
npm install
```
or
```bash
yarn install
```
or
```bash
pnpm install
```
or
```bash
bun install
```

#### Output Directory
- **Next.js default** (`.next` folder is automatically detected by Vercel)

### Environment Variables

Add the following environment variables in Vercel Dashboard:

| Key | Value | Description |
|-----|-------|-------------|
| `EXAMPLE_NAME` | `I9JU23NF394R6HH` | Example environment variable |
| `NODE_ENV` | `production` | Automatically set by Vercel (optional to set manually) |

**Note**: The project currently doesn't use custom environment variables in the code, but you can add them for future use or if you need to configure external services.

### Vercel Configuration Steps

1. **Import Project**
   - Go to Vercel Dashboard
   - Click "New Project"
   - Select "Import Git Repository"
   - Choose `chinnuk0521/Latency-Topology-Visualizer`
   - Select branch: `main`

2. **Configure Project**
   - **Project Name**: `latency-topology-visualizer`
   - **Framework Preset**: Next.js (auto-detected)
   - **Root Directory**: `./` (leave as default)
   - **Build Command**: `npm run build` (auto-detected)
   - **Output Directory**: Next.js default (auto-detected)
   - **Install Command**: `npm install` (auto-detected)

3. **Add Environment Variables**
   - Go to Project Settings → Environment Variables
   - Add `EXAMPLE_NAME` with value `I9JU23NF394R6HH`
   - Select environments: Production, Preview, Development (or as needed)

4. **Deploy**
   - Click "Deploy"
   - Vercel will automatically:
     - Install dependencies
     - Build the project
     - Deploy to production

### Project Dependencies

The project uses the following key dependencies:
- Next.js 14.0.0
- React 18.2.0
- Three.js 0.160.0
- @react-three/fiber 8.15.0
- @react-three/drei 9.92.0
- Zustand 4.4.7
- Recharts 2.10.0
- Tailwind CSS 3.3.0

### Node.js Version

- **Required**: Node.js 18+ (Vercel automatically uses Node.js 18.x by default)
- You can specify a version in `package.json`:
  ```json
  "engines": {
    "node": ">=18.0.0"
  }
  ```

### Build Configuration

The project includes:
- TypeScript configuration (`tsconfig.json`)
- Next.js configuration (`next.config.js`)
- Tailwind CSS configuration (`tailwind.config.ts`)
- PostCSS configuration (`postcss.config.js`)

### Deployment Notes

1. **Automatic Deployments**
   - Vercel will automatically deploy on every push to `main` branch
   - Preview deployments are created for pull requests

2. **Build Time**
   - Typical build time: 2-5 minutes
   - First build may take longer due to dependency installation

3. **Runtime**
   - Next.js runs on Vercel's serverless functions
   - API routes are automatically converted to serverless functions

4. **Custom Domain**
   - After deployment, you can add a custom domain in Project Settings → Domains

### Troubleshooting

#### Build Fails
- Check Node.js version (should be 18+)
- Verify all dependencies are in `package.json`
- Check build logs in Vercel Dashboard

#### Environment Variables Not Working
- Ensure variables are added in Vercel Dashboard
- Restart deployment after adding variables
- Use `NEXT_PUBLIC_` prefix for client-side variables

#### API Routes Not Working
- Verify API routes are in `app/api/` directory
- Check serverless function logs in Vercel Dashboard
- Ensure proper error handling in API routes

### Vercel Dashboard Settings Summary

```
Project Name: latency-topology-visualizer
Framework: Next.js
Root Directory: ./
Build Command: npm run build
Output Directory: (Next.js default)
Install Command: npm install
Node Version: 18.x (default)
```

### Environment Variables Configuration

In Vercel Dashboard → Settings → Environment Variables:

```
EXAMPLE_NAME=I9JU23NF394R6HH
```

Apply to: Production, Preview, Development (or as needed)

---

## Quick Deploy Checklist

- [ ] Import project from GitHub
- [ ] Verify framework preset is Next.js
- [ ] Confirm root directory is `./`
- [ ] Add environment variable `EXAMPLE_NAME`
- [ ] Review build settings
- [ ] Deploy project
- [ ] Verify deployment is successful
- [ ] Test the application
- [ ] Configure custom domain (optional)

---

**Note**: This project uses mock data for demonstration. All latency data is generated algorithmically and updates every 8 seconds.

