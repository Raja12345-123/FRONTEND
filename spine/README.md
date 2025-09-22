# 📦 SPINE

The **SPINE** platform is a Unified, Modular Web Application that integrates **Generative AI** and AI-driven automation. It leverages advanced AI models for intelligent search, automated documentation, voice-based assistance, and dynamic content generation. It is designed to streamline critical OEM processes including:

- Parts Management  
- Service Support  
- Diagnostics  
- Technical Training

<br />

## 📁 Project Structure

```
├── public/                    # Static assets
├── src/
│   ├── assets/                # Images and media
│   ├── components/            # Reusable UI components
│   ├── hooks/                 # Custom React hooks
│   ├── lib/                   # Utility libraries
│   ├── pages/                 # Page components
│   ├── redux/                 # Redux store setup
│   ├── routes/                # App route definitions
│   ├── theme/                 # Theme configuration
│   ├── types/                 # TypeScript interfaces
│   ├── utils/                 # Utility functions
│   ├── App.tsx                # Main app component
│   ├── index.css              # Global styles
│   └── main.tsx               # Entry point
├── .env.example               # Env variable template
├── .env                       # Default environment config
├── .env.prod                  # Production environment config
├── vite.config.ts             # Vite configuration
```

<br />

## 🛠️ Tech Stack

| Category              | Tools / Libraries |
|----------------------|-------------------|
| **Framework**         | React (with Hooks) |
| **Styling**           | Tailwind CSS, `tailwindcss-animate`, `tw-animate-css`, `tailwind-merge` |
| **State Management**  | Redux Toolkit, React Redux |
| **API Handling**      | RTK Query, Fetch |
| **Routing**           | React Router (v7) |
| **Forms & Validation**| react-hook-form, @hookform/resolvers, zod |
| **Table/Data Grid**   | @tanstack/react-table |
| **3D & Visualization**| three, @react-three/fiber, @react-three/drei |
| **UI Components**     | @radix-ui/react-*, lucide-react, react-icons |
| **Utilities**         | clsx, class-variance-authority, date-fns |
| **i18n**              | react-i18next |
| **Misc. Tools**       | react-hot-toast, react-spinners, react-easy-panzoom, react-simple-captcha, react-player, jwt-decode, xlsx, reactjs-tiptap-editor, slate |
| **Build Tools**       | Vite, TypeScript, ESLint, PostCSS, Autoprefixer |

<br />

## 📦 Installation

### 1. Clone the Repository

```bash
git clone https://github.com/VECV-SPINE/frontend-portal.git
```

> 🔧 Always take the `develpment` branch for latest code. 


### 2. Navigate to the Project

```bash
cd spine
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Setup Environment Variables

```bash
cp .env.example .env
cp .env.example .env.prod
```

> 🔧 Update the `.env` and `.env.prod` files with your environment-specific values.

### 5. Run the Development Server

```bash
npm run dev
```

### 6. Run the Production Server

```bash
npm run prod
```

<br />

## 🚀 Build for Production

```bash
npm run build
```

The optimized production build will be available in the `dist/` folder.

