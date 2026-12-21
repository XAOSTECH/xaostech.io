# webfront worker

<p align="center">
  <a href="https://github.com/XAOSTECH/xaostech.io"><img alt="GitHub repo" src="https://img.shields.io/badge/GitHub-XAOSTECH%2Fxaostech.io-181717?style=for-the-badge&logo=github"></a>
  <a href="https://github.com/XAOSTECH/xaostech.io/releases"><img alt="GitHub release" src="https://img.shields.io/github/v/release/XAOSTECH/xaostech.io?style=for-the-badge&logo=semantic-release&color=blue"></a>
  <a href="https://github.com/XAOSTECH/xaostech.io/blob/main/LICENSE"><img alt="Licence" src="https://img.shields.io/badge/licence-GPL--3.0-green?style=for-the-badge"></a>
</p>

<p align="center">
  <a href="https://github.com/XAOSTECH/xaostech.io/actions">
    <img alt="CI Status" src="https://github.com/XAOSTECH/xaostech.io/actions/workflows/bash-lint.yml/badge.svg?branch=Main>
  </a>
  <a href="https://github.com/XAOSTECH/xaostech.io/issues">
    <img alt="Issues" src="https://img.shields.io/github/issues/XAOSTECH/xaostech.io?style=flat-square&logo=github&color=yellow">
  </a>
  <a href="https://github.com/XAOSTECH/xaostech.io/pulls">
    <img alt="Pull Requests" src="https://img.shields.io/github/issues-pr/XAOSTECH/xaostech.io?style=flat-square&logo=github&color=purple">
  </a>
  <a href="https://github.com/XAOSTECH/xaostech.io/stargazers">
    <img alt="Stars" src="https://img.shields.io/github/stars/XAOSTECH/xaostech.io?style=flat-square&logo=github&color=gold">
  </a>
  <a href="https://github.com/XAOSTECH/xaostech.io/network/members">
    <img alt="Forks" src="https://img.shields.io/github/forks/XAOSTECH/xaostech.io?style=flat-square&logo=github">
  </a>
</p>

<p align="center">
  <img alt="Last Commit" src="https://img.shields.io/github/last-commit/XAOSTECH/xaostech.io?style=flat-square&logo=git&color=blue">
  <img alt="Repo Size" src="https://img.shields.io/github/repo-size/XAOSTECH/xaostech.io?style=flat-square&logo=files&color=teal">
  <img alt="Code Size" src="https://img.shields.io/github/languages/code-size/XAOSTECH/xaostech.io?style=flat-square&logo=files&color=orange">
  <img alt="Contributors" src="https://img.shields.io/github/contributors/XAOSTECH/xaostech.io?style=flat-square&logo=github&color=green">
</p>

<p align="center">
  <img alt="Stability" src="https://img.shields.io/badge/stability-stable-green?style=flat-square">
  <img alt="Maintenance" src="https://img.shields.io/maintenance/yes/2025?style=flat-square">
</p>

---

<p align="center">
  <b>Prototype of future business web front.</b>
</p>

---

## 📋 Table of Contents

- [Overview](#-overview)
- [Features](#-features)
- [Installation](#-installation)
- [Usage](#-usage)
- [Configuration](#-configuration)
- [Documentation](#-documentation)
- [Contributing](#-contributing)
- [Roadmap](#-roadmap)
- [Support](#-support)
- [Licence](#-licence)
- [Acknowledgements](#-acknowledgements)

---

## 🔍 Overview

Landing page & main website for **xaostech.io**:
- Marketing & product information
- React components for interactivity
- Three.js animations
- Links to worker services (blog, portfolio, etc.)
- Tools catalogue pages at `/tools` and `/tools/foss`
- Bubble-side account bridge routes for protected API/edu data polling

### Why xaostech.io?

Root domain landing page. Handles:
- SEO & marketing content
- Service discovery
- Brand presence

---

## ✨ Features

- 🎨 **React Components** - Reusable UI elements
- 🌀 **Three.js Animations** - Eye-catching visuals
- 📱 **Responsive Design** - Mobile-optimised
- ⚡ **Static Generation** - Astro SSG
- 🔍 **SEO Optimised** - Meta tags, OG images
- 🧰 **Tools Catalogue** - `/tools/foss` with GitHub README and release metadata

---

## 📥 Installation

### Prerequisites

- Node.js 18+
- Cloudflare account (for Pages deployment)

### Quick Start

```bash
# Clone the repository
git clone https://github.com/XAOSTECH/xaostech.io.git
cd xaostech.io

# Install dependencies
npm install

# Local development
npm run dev

# Build for production
npm run build

# Deploy to Cloudflare Pages
npm run preview
```bash
# Clone the repository
git clone https://github.com/XAOSTECH/xaostech.io.git
cd xaostech.io

# Run installation
./install.sh

# Or manual installation
{{MANUAL_INSTALL_STEPS}}
```

### Package Managers

```bash
# npm
npm install {{PACKAGE_NAME}}

# yarn
yarn add {{PACKAGE_NAME}}

# apt (Debian/Ubuntu)
sudo apt install {{PACKAGE_NAME}}

# brew (macOS)
brew install {{PACKAGE_NAME}}
```

---

## 🚀 Usage

### Basic Usage

```bash
{{BASIC_USAGE_EXAMPLE}}
```

### Advanced Usage

```bash
{{ADVANCED_USAGE_EXAMPLE}}
```

### Examples

<details>
<summary>📘 Example 1: {{EXAMPLE_1_TITLE}}</summary>

```bash
{{EXAMPLE_1_CODE}}
```

</details>

<details>
<summary>📗 Example 2: {{EXAMPLE_2_TITLE}}</summary>

```bash
{{EXAMPLE_2_CODE}}
```

</details>

---

## ⚙️ Configuration

### Environment Variables

| Variable | Description | Default |
|----------|-------------|---------|
| `{{ENV_VAR_1}}` | {{ENV_VAR_1_DESC}} | `{{ENV_VAR_1_DEFAULT}}` |
| `{{ENV_VAR_2}}` | {{ENV_VAR_2_DESC}} | `{{ENV_VAR_2_DEFAULT}}` |

### Configuration File

```yaml
# config.yml
{{CONFIG_FILE_EXAMPLE}}
```

---

## 📚 Documentation

| Document | Description |
|----------|-------------|
| [📖 Getting Started](docs/GETTING_STARTED.md) | Quick start guide |
| [📋 API Reference](docs/API.md) | Complete API documentation |
| [🔧 Configuration](docs/CONFIGURATION.md) | Configuration options |
| [❓ FAQ](docs/FAQ.md) | Frequently asked questions |

---

## 🤝 Contributing

Contributions are welcome! Please read our [Contributing Guidelines](CONTRIBUTING.md) before submitting PRs.

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

See also: [Code of Conduct](CODE_OF_CONDUCT.md) | [Security Policy](SECURITY.md)

---

## 🗺️ Roadmap

- [x] {{COMPLETED_FEATURE_1}}
- [x] {{COMPLETED_FEATURE_2}}
- [ ] {{PLANNED_FEATURE_1}}
- [ ] {{PLANNED_FEATURE_2}}
- [ ] {{PLANNED_FEATURE_3}}

See the [open issues](https://github.com/XAOSTECH/xaostech.io/issues) for a full list of proposed features and known issues.

---

## 💬 Support

- 📧 **Email**: {{SUPPORT_EMAIL}}
- 💻 **Issues**: [GitHub Issues](https://github.com/XAOSTECH/xaostech.io/issues)
- 💬 **Discussions**: [GitHub Discussions](https://github.com/XAOSTECH/xaostech.io/discussions)
- 📝 **Wiki**: [GitHub Wiki](https://github.com/XAOSTECH/xaostech.io/wiki)

---

## 📄 Licence

Distributed under the GPL-3.0 License. See [`LICENSE`](LICENSE) for more information.

---

## 🙏 Acknowledgements

- {{ACKNOWLEDGMENT_1}}
- {{ACKNOWLEDGMENT_2}}
- {{ACKNOWLEDGMENT_3}}

---

<p align="center">
  <a href="https://github.com/XAOSTECH">
    <img src="https://img.shields.io/badge/Made%20with%20%E2%9D%A4%EF%B8%8F%20by-XAOSTECH-red?style=for-the-badge">
  </a>
</p>

<p align="center">
  <a href="#xaostech.io">⬆️ Back to Top</a>
</p>

<!-- TREE-VIZ-START -->

## Git Tree Visualisation

![Git Tree Visualisation](../.github/static/tree-viz/git-tree-mini.svg)

[Full SVG](../.github/static/tree-viz/git-tree.svg) · [Interactive version](../.github/static/tree-viz/git-tree.html) · [View data](../.github/static/tree-viz/git-tree-data.json)

<!-- TREE-VIZ-END -->
