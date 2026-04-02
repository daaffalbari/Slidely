# Slidely

**Slidely** is an open-source carousel generator tool that allows you to easily create and customize carousels for your Social Media.

---

## ✨ Features

Slidely comes packed with a variety of features to help you create stunning carousels effortlessly:

- 🪄 **AI Generation** — Generate carousels with AI ([OpenAI](https://platform.openai.com/account/api-keys) and [OpenRouter](https://openrouter.ai/) support)
- ✍️ **Forms** — Powered by [react-hook-form](https://react-hook-form.com/)
- 🎨 **UI Components** — Sleek components from [Shadcn/ui](https://ui.shadcn.com/)
- ✅ **Validation** — Input validation using [ZOD](https://zod.dev/)
- 🌐 **Responsive** — Adaptive layout for various screen sizes
- 🔄 **Live Updates** — Automatic updates on changes
- 🍥 **Icons** — From [Lucide Dev](https://lucide.dev/)
- 🆎 **Title Balancing** — Titles auto-balance (no orphan words)
- 💾 **Persistence** — Data persists with browser refresh
- ⚙️ **Settings** — Configure the carousel with various options
- ➕ **Slide Management** — Add, remove, or reorder slides with ease
- 🖼️ **Slide Types** — Intro, Content, and Outro slide types
- 📤 **Export / Import** — Export and import both settings and slide content
- ⬇️ **Download** — Export as PDF or bulk download images (PNG, JPG) as ZIP
- 😃 **Emoji Support** — Spark joy with emoji-powered carousels
- 📝 **Custom Fonts** — Select fonts for titles and content to match your style

---

## 🚀 Installation

To get started with Slidely, follow these simple steps:

### 1. Clone the repository

```bash
git clone https://github.com/your-username/slidely.git
cd slidely
```

### 2. Set up environment variables

```bash
cp .env.example .env.local
```

Open `.env.local` and update the values:

| Variable | Description |
|---|---|
| `OPENAI_API_KEY` | Your [OpenAI API key](https://platform.openai.com/account/api-keys) |
| `OPENROUTER_API_KEY` | *(Optional)* Your [OpenRouter](https://openrouter.ai/) API key |
| `KV_*` | *(Optional)* [Vercel KV credentials](https://vercel.com/docs/storage/vercel-kv/quickstart#quickstart) for rate limiting |

> **Note:** Remember to include these environment variables on your server if you are deploying this application.

### 3. Install dependencies

```bash
pnpm i
```

or

```bash
npm install
```

### 4. Start the development server

```bash
pnpm dev
```

or

```bash
npm run dev
```

Now you're all set to start using Slidely! 🎉

---

## 📄 License

This project is licensed under the [MIT License](LICENSE).

---

🚀 Thank you for using Slidely!