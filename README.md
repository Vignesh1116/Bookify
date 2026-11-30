# Bookified 📚🎙️

Transform your books into interactive AI voice conversations. Upload PDFs, extract text and auto-generate covers, and converse with your documents using voice with low-latency AI assistants.

---

## 🌟 Features

- **Interactive AI Voice Chat**: Talk directly to your books using real-time voice streaming powered by VAPI AI.
- **Automated Book Ingestion**: Drag-and-drop PDF uploads with automatic first-page cover generation and client-side rendering.
- **Smart Text Chunking**: Automatic segmentation of books for accurate semantic context retrieval during voice conversations.
- **Dynamic AI Book Personas**: Custom voice personas and system prompts tailored to each uploaded book.
- **Live Conversation Transcripts**: Real-time transcript tracking between the user and assistant.
- **Robust Authentication**: Powered by Clerk with protected routes, customizable session limits, and role management.
- **Subscription & Usage Management**: Tiered subscription plans (Free, Standard, Pro) tracking session duration and book limits.
- **Modern Responsive Design**: Built with Tailwind CSS, Next.js 16 App Router, and Turbopack.

---

## 🛠️ Tech Stack

- **Framework**: [Next.js 16 (App Router)](https://nextjs.org/)
- **Language**: [TypeScript](https://www.typescriptlang.org/)
- **Styling**: [Tailwind CSS v4](https://tailwindcss.com/)
- **Authentication**: [Clerk](https://clerk.com/)
- **Voice AI**: [VAPI Web SDK](https://vapi.ai/)
- **Database & ODM**: [MongoDB](https://www.mongodb.com/) & [Mongoose](https://mongoosejs.com/)
- **File Storage**: [Vercel Blob](https://vercel.com/docs/storage/vercel-blob)
- **PDF Processing**: [pdfjs-dist](https://github.com/mozilla/pdf.js)
- **UI Components**: [Shadcn UI](https://ui.shadcn.com/), Lucide Icons, Sonner Toast
- **Form Management**: React Hook Form & Zod

---

## 🚀 Getting Started

### Prerequisites

Ensure you have the following installed:
- [Node.js](https://nodejs.org/) (v20.9.0 or later)
- [MongoDB](https://www.mongodb.com/) (Local service or MongoDB Atlas cluster)
- Package manager: `npm` (or `pnpm`, `yarn`, `bun`)

### 1. Clone the Repository

```bash
git clone https://github.com/Vignesh1116/Bookify.git
cd Bookify/my-app
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Environment Variables Configuration

Create a `.env.local` file inside the `my-app` directory and add the following keys:

```env
# Clerk Authentication
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=pk_test_...
CLERK_SECRET_KEY=sk_test_...

# MongoDB Connection
MONGODB_URI=mongodb+srv://<username>:<password>@cluster.mongodb.net/bookify?retryWrites=true&w=majority
# Or for local MongoDB:
# MONGODB_URI=mongodb://127.0.0.1:27017/bookified

# Vercel Blob Storage (for PDF and cover uploads)
BLOB_READ_WRITE_TOKEN=vercel_blob_rw_...

# VAPI AI (Real-time voice assistant)
NEXT_PUBLIC_VAPI_PUBLIC_KEY=your_vapi_public_key
VAPI_PRIVATE_KEY=your_vapi_private_key
```

### 4. Run the Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## 📂 Project Structure

```text
Bookify/
├── my-app/
│   ├── app/
│   │   ├── (root)/
│   │   │   ├── books/new/page.tsx       # PDF upload & book registration
│   │   │   ├── subscriptions/page.tsx   # Pricing & plan limits
│   │   │   └── page.tsx                 # Library homepage & live search
│   │   ├── api/
│   │   │   ├── upload/route.ts          # Vercel Blob file handler
│   │   │   └── vapi/search-book/route.ts# VAPI semantic search tool hook
│   │   ├── books/[slug]/page.tsx        # Voice assistant & transcript page
│   │   ├── sign-in/ & sign-up/          # Clerk authentication routes
│   │   ├── layout.tsx                   # Root layout with ClerkProvider & fonts
│   │   └── globals.css                  # Tailwind styles & theme variables
│   ├── components/
│   │   ├── ui/                          # Button, Input, Form, Label, Sonner
│   │   ├── BookCard.tsx                 # Book card display
│   │   ├── FileUploader.tsx             # PDF drag & drop with canvas preview
│   │   ├── HeroSection.tsx              # Banner component
│   │   ├── Navbar.tsx                   # Top navigation with user profile
│   │   ├── Search.tsx                   # Debounced search bar
│   │   ├── Transcript.tsx               # Live conversation dialog
│   │   ├── UploadForm.tsx               # Book creation form & validation
│   │   ├── VapiControls.tsx             # Call controls, mute/unmute, timers
│   │   └── VoiceSelector.tsx            # Custom voice selector dropdown
│   ├── database/
│   │   ├── models/                      # Book, BookSegment, VoiceSession
│   │   └── mongoose.ts                  # Cached connection handler
│   ├── hooks/
│   │   ├── useSubscription.ts           # Tier & limits authorization
│   │   └── useVapi.ts                   # VAPI Web SDK state & events
│   ├── lib/
│   │   ├── actions/                     # Server actions for books & sessions
│   │   ├── constants.ts                 # Personas, voice options, file limits
│   │   └── utils.ts                     # PDF text parsing & helpers
│   └── types.d.ts                       # Shared TypeScript definitions
└── README.md                            # Documentation
```

---

## 📜 License

This project is licensed under the MIT License.

## 🛠️ Scripts & Commands

From the `my-app` directory, you can run:

| Command | Description |
|---|---|
| `npm run dev` | Starts the Next.js development server with Turbopack |
| `npm run build` | Builds the optimized production application |
| `npm run start` | Starts the Next.js production server |
| `npm run lint` | Runs ESLint to check for code quality and style |
