# Shiplog 🚀

**Shiplog** is an automated changelog and social media management tool tailored for open-source developers and projects. It monitors GitHub activities such as Pull Requests (PRs), Issues, Releases, and Milestones via webhooks.

Using AI (powered by Gemini), it analyzes these events to generate engaging social media drafts. Users can then review, edit, schedule, or publish these drafts to platforms like Discord, X (formerly Twitter), and LinkedIn.

The goal is to build hype, attract contributors, impressions, and sponsors by making project updates effortless and viral-worthy.

## ✨ Features

- **Automated Monitoring**: Listens for GitHub events (PRs, Issues, Releases).
- **AI Analysis**: Uses Gemini to analyze technical content and generate "hype" scores.
- **Content Generation**: Automatically creates social media drafts tailored for different platforms.
- **Multi-Platform**: Supports Discord, Twitter/X, and LinkedIn.
- **Workflow Management**: Review, edit, schedule, and publish drafts.
- **Weekly Digests**: Automatically compiles weekly summaries of project activity.

## 🛠️ Tech Stack

- **Framework**: [Motia](https://motia.dev) (Event-driven backend framework)
- **Language**: TypeScript
- **AI**: Google Gemini
- **Database**: Motia State (Built-in)

## 🚀 Getting Started

### Prerequisites

- Node.js (v18+)
- npm
- A Google Gemini API Key
- GitHub Webhook Secret (for receiving events)

### Installation

1.  **Clone the repository**
    ```bash
    git clone <repository-url>
    cd backend
    ```

2.  **Install dependencies**
    ```bash
    npm install
    ```

3.  **Environment Setup**
    Create a `.env` file in the root directory with the following variables:
    ```env
    GEMINI_API_KEY=your_gemini_api_key
    DISCORD_BOT_TOKEN=your_discord_token
    DISCORD_CHANNEL_ID=your_channel_id
    # Add other platform keys as needed
    ```

4.  **Start the development server**
    ```bash
    npm run dev
    ```

5.  **Generate Types**
    If you make changes to steps or configurations, regenerate the types:
    ```bash
    npx motia generate-types
    ```

## 📖 Documentation

- **[AGENTS.md](AGENTS.md)**: Guide for AI agents working on this project.
- **[APIUSAGE.md](APIUSAGE.md)**: API documentation and usage examples.
- **[FRONTEND_PROMPT.md](FRONTEND_PROMPT.md)**: Specifications for the frontend dashboard.

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.