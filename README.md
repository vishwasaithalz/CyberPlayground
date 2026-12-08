<p align="center"><a href="https://vishwas-cyber-simulator.karmapsych.chatgpt.site/"><img src="simulator/threat-map.svg" width="100%" alt="CyberPlayground fictional threat map"></a></p>

<h1 align="center">CYBERPLAYGROUND // MISSION CONTROL</h1>
<p align="center"><strong>THE NETWORK IS NEVER QUIET.</strong><br>Interactive defensive security simulation by Vishwas Aithal.</p>
<p align="center"><a href="https://vishwas-cyber-simulator.karmapsych.chatgpt.site/"><strong>▶ LAUNCH MISSION CONTROL</strong></a> · <a href="foundations.html">Foundations</a> · <a href="tools/network.html">Network toolkit</a></p>
<p align="center"><img src="https://github.com/vishwasaithalz/CyberPlayground/actions/workflows/tests.yml/badge.svg" alt="Tests"> <img src="https://img.shields.io/badge/THREAT_LABS-10-c3ff4a?style=flat-square" alt="10 threat labs"> <img src="https://img.shields.io/badge/SIMULATION-LOCAL-5debd5?style=flat-square" alt="Local simulation"></p>

**Official website:** [https://vishwas-cyber-simulator.karmapsych.chatgpt.site/](https://vishwas-cyber-simulator.karmapsych.chatgpt.site/)

The former Vercel deployment is not the official site. GitHub is the source and local-learning archive.

## Mission briefing

Investigate fictional incidents, inspect evidence, use interactive analysis tools and choose a defensive response. Progress is saved in your browser.

| Mission | Training focus |
| --- | --- |
| 01 / Phishing | Sender, message and destination analysis |
| 02 / XSS | Untrusted input and browser security |
| 03 / SQL injection | Input handling and database defense |
| 04 / Password lab | Authentication fundamentals |
| 05 / Malware | Suspicious host indicators |
| 06 / Virus | Fictional infection investigation |
| 07 / Ransomware | Incident containment and recovery |
| 08 / Social engineering | Manipulation and verification |
| 09 / Weak passwords | Password hygiene |
| 10 / Data leakage | Information protection |
| 11 / Final quiz | Knowledge review |

## Additional workspaces

- [Foundations](foundations.html): the original HTTP headers, password entropy and safe input-handling exercises, including the three-step learning path.
- [Network toolkit](tools/network.html): public IP, ownership and speed diagnostics. Unlike the fictional missions, this optional workspace uses external providers for real network requests.
- [Simulator source](simulator/): shared styles, scripts and threat-map artwork; the original standalone entry remains available.
- [Original walkthrough](https://www.youtube.com/watch?v=R08b4WmejfY).

## Run locally

```powershell
git clone https://github.com/vishwasaithalz/CyberPlayground.git
cd CyberPlayground
py -m http.server 8000
```

Open http://localhost:8000 to enter Mission Control. No framework or account is required. The simulator stylesheet loads Google Fonts when available, with local font fallbacks. Exercises run locally and use synthetic data; never enter real credentials or target third-party systems. 

Run the existing foundation unit tests with `npm test` (Node.js 20+).

See [CONTRIBUTING.md](CONTRIBUTING.md) and [SECURITY.md](SECURITY.md).

<details><summary>Archived project documentation and artwork</summary>

<!-- VISHWAS.EXE UNIFIED THEME START -->
<p align="center"><a href="https://vishwas-cyber-simulator.karmapsych.chatgpt.site/"><img src="https://raw.githubusercontent.com/vishwasaithalz/vishwasaithalz/main/assets/brand/vishwas-exe-cyberplayground.svg" width="100%" alt="VISHWAS.EXE uniform retro GitHub interface for CyberPlayground, created by Vishwas Aithal" /></a></p>
<p align="center"><strong>VISHWAS.EXE / CyberPlayground</strong><br/>Browser-based security education<br/><sub>Designed and built by <strong>Vishwas Aithal</strong> · Same computer universe, its own personality</sub></p>
<p align="center">
  <a href="https://vishwasaithalz.github.io/vishwasaithalz/"><strong>💾 BOOT MANAGER</strong></a> &nbsp;·&nbsp;
  <a href="https://vishwasaithalz.github.io/vishwasaithalz/overload/"><strong>🖥️ OVERLOAD OS</strong></a> &nbsp;·&nbsp;
  <a href="https://vishwasaithalz.github.io/vishwasaithalz/arcade/"><strong>🎮 ARCADE</strong></a> &nbsp;·&nbsp;
  <a href="https://github.com/vishwasaithalz?tab=repositories"><strong>📁 ALL PROJECTS</strong></a> &nbsp;·&nbsp;
  <a href="https://vishwasaithal.ai.studio/"><strong>🌐 PORTFOLIO</strong></a>
</p>
<!-- VISHWAS.EXE UNIFIED THEME END -->

<details>
<summary><strong>🎞 Open legacy project visuals and original navigation</strong></summary>

<p align="center"><a href="https://vishwas-cyber-simulator.karmapsych.chatgpt.site/"><img src="https://raw.githubusercontent.com/vishwasaithalz/vishwasaithalz/main/assets/tiles/cyberplayground.svg" width="68%" alt="Open 🎮 CyberPlayground project" /></a></p>
<p align="center"><strong>🎮 CyberPlayground</strong> · Safe interactive security learning</p>
<p align="center">
<a href="https://vishwasaithalz.github.io/vishwasaithalz/arcade/#snake"><img src="https://raw.githubusercontent.com/vishwasaithalz/vishwasaithalz/main/assets/nav/arcade.svg" width="46%" alt="Play the related security arcade" /></a>
<a href="https://karma-ops-monitor.vercel.app"><img src="https://raw.githubusercontent.com/vishwasaithalz/vishwasaithalz/main/assets/nav/portfolio.svg" width="46%" alt="Explore the live portfolio" /></a>
</p>

<details><summary>🎨 Open original full-size project artwork</summary>
<p align="center"><img src="assets/cyberplayground-hero.svg" alt="CyberPlayground custom project artwork" width="90%" /></p>
</details>

</details>

<p align="center">
  <a href="https://github.com/vishwasaithalz/CyberPlayground/actions/workflows/tests.yml"><img src="https://github.com/vishwasaithalz/CyberPlayground/actions/workflows/tests.yml/badge.svg" alt="CyberPlayground tests" /></a>
  <img src="https://img.shields.io/badge/HTML5-E34F26?style=flat-square&logo=html5&logoColor=white" alt="HTML5" />
  <img src="https://img.shields.io/badge/CSS3-1572B6?style=flat-square&logo=css3&logoColor=white" alt="CSS3" />
  <img src="https://img.shields.io/badge/JavaScript-Vanilla-F7DF1E?style=flat-square&logo=javascript&logoColor=111827" alt="JavaScript" />
  <img src="https://img.shields.io/badge/Network%20access-None-0f766e?style=flat-square" alt="No network access" />
</p>

<p align="center"><strong>A hands-on browser playground for understanding defensive web security concepts.</strong></p>

<p align="center"><a href="#-the-labs">Labs</a> · <a href="#-run-locally">Run locally</a> · <a href="#-safety-model">Safety model</a> · <a href="https://vishwas-cyber-simulator.karmapsych.chatgpt.site/">Live demo</a> · <a href="#-roadmap">Roadmap</a></p>

## 🎬 Project walkthrough on YouTube

**[Watch the original CyberPlayground project Short](https://www.youtube.com/watch?v=R08b4WmejfY)** · [See all project videos and their original source links](https://vishwasaithalz.github.io/vishwasaithalz/youtube/)

The Short introduces the real learning labs. For a reproducible experience, run the source locally or use the live demo below. No actual passwords or third-party targets are used.

## CyberLab simulator

[Open the source](simulator/) · [Open the public live version](https://vishwas-cyber-simulator.karmapsych.chatgpt.site/)

A separate, browser-only threat simulator in this repository. It covers Phishing, XSS, SQL Injection, Password Lab, Malware, Virus, Ransomware, Social Engineering, Weak Passwords, Data Leakage, and a Final Quiz. The original CyberPlayground tools are preserved in foundations.html. The simulator runs with static HTML, CSS, and JavaScript, and its exercises use fictional data.

To run it locally, open `simulator/index.html`. The official public site is hosted on ChatGPT Sites. This repository contains a local runnable copy; it is not the canonical hosted experience.

## 🧪 The labs

CyberPlayground is a small static site. Each exercise runs locally in your browser and uses example or user-supplied text only.

| Lab | What you learn | Boundary |
|---|---|---|
| HTTP security headers | Recognise common browser security headers | Analyses pasted text only |
| Password entropy concepts | Understand character pools and rough entropy estimates | Never enter a real password |
| Input handling | Compare safe text rendering with unsafe HTML handling | Demonstration does not execute supplied input |

A three-checkpoint beginner learning path connects these labs in sequence. Completion is stored in browser local storage only and can be cleared by removing this site data.

## 🌐 Previous homepage

The original interface is preserved at [foundations.html](foundations.html).

## ⚡ Run locally

No framework, package installation, or build step is required.

```powershell
git clone https://github.com/vishwasaithalz/CyberPlayground.git
cd CyberPlayground
py -m http.server 8000
```

Open [http://localhost:8000](http://localhost:8000).

The current root opens Mission Control.

## 🧰 Test

Requires Node.js 20 or newer:

```powershell
node --test
```

## 🔐 Safety model

- No target scanning, exploitation, credential collection, or external requests.
- No analytics or telemetry in the original exercises. The optional network toolkit uses external services.
- All calculations and demonstrations run in the browser.
- Do not paste real passwords, tokens, cookies, customer information, or confidential headers.

The exercises teach concepts. They do not certify that a website or application is secure.

## 🗂️ Project structure

```text
foundations.html    Original learning interface
assets/styles.css   Visual system and responsive layout
assets/app.js       Lab logic
tests/app.test.js   Automated tests
.github/            CI workflow
```

## 🗺️ Roadmap

- [x] Add a guided beginner learning path with local progress.
- [ ] Add richer, standards-linked explanations for each finding.
- [ ] Add more defensive browser-security exercises.
- [ ] Improve accessibility and keyboard navigation.
- [x] Publish the official CyberPlayground experience on ChatGPT Sites.

## 🤝 Contributing

Suggestions should include the learning objective, safe boundaries, and a reproducible example. See [CONTRIBUTING.md](CONTRIBUTING.md) and [SECURITY.md](SECURITY.md).

<p align="center"><sub>Learn the mechanics. Respect the boundaries. Build safer software.</sub></p>


<!-- KARMA VISUAL IDENTITY: START -->
<div align="center">

**SECURITY EDUCATION / LABS**

<img src="https://img.shields.io/badge/Vishwas_Aithal-SYSTEMS-0f172a?style=for-the-badge" alt="Vishwas Aithal Systems" /> <img src="https://img.shields.io/badge/BUILD-VERIFY-0f766e?style=for-the-badge" alt="Build and verify" />

<sub>Designed for clarity. Built for evidence. No invented status metrics.</sub>

</div>
<!-- KARMA VISUAL IDENTITY: END -->


<!-- KARMA ANIMATED SIGNAL -->
<p align="center"><img src="assets/karma-signal.svg" alt="CyberPlayground animated signal graphic" width="100%" /></p>
<details><summary><strong>🎛 Explore the interactive Vishwas Aithal universe</strong></summary><p><a href="https://karma-ops-monitor.vercel.app">Launch the music-enabled Vishwas Aithal homepage</a>. Sound is user-controlled. Motion can be reduced.</p></details>


<!-- KARMA AVATAR GALLERY -->
<p align="center"><img src="assets/karma-avatar.svg" width="112" alt="CyberPlayground original illustrated animated avatar" /></p>
<p align="center"><a href="https://karma-ops-monitor.vercel.app/#gallery">Explore the animated project gallery</a></p>


### Original motion gallery

![CyberPlayground original animated project signal](assets/karma-motion.gif)

[Download this project's GIF](assets/karma-motion.gif) · [View the animated SVG](assets/karma-signal.svg)

</details>
