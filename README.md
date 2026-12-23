# Akshaya Ayyasamy Thiravida Mani

[Visit my portfolio](https://akshaya-atm.vercel.app/) · [Browse projects](https://akshaya-atm.vercel.app/#projects)

I build Java services and AI applications. This repository contains the HTML, CSS and JavaScript for my portfolio. Each project below links to its source and documentation or a published example.

## Java and AI projects

| Project | Engineering focus | Documentation |
| --- | --- | --- |
| [ELMS](https://github.com/akshaya-atm/ELMS) | A Spring AI assistant and MCP clients share nine leave management tools. PostgreSQL row locks protect balances during concurrent requests. | [ELMS README](https://github.com/akshaya-atm/ELMS/blob/main/README.md) |
| [AI Outlast](https://github.com/akshaya-atm/AI-Outlast) | A Java simulation where AI agents form alliances and vote using private memories and trust scores. | [AI Outlast README](https://github.com/akshaya-atm/AI-Outlast/blob/main/README.md) |
| [Lift Management System](https://github.com/akshaya-atm/Lift-Management-System) | One worker thread per lift and directional priority queues for dispatch. | [Lift README](https://github.com/akshaya-atm/Lift-Management-System/blob/main/README.md) |
| [ShopSphere](https://github.com/akshaya-atm/ShopSphere) | An online store with role-based assistant tools, Jakarta Servlets and JDBC. | [ShopSphere README](https://github.com/akshaya-atm/ShopSphere/blob/main/README.md) |
| [MindClash Debater](https://github.com/akshaya-atm/AI-And-LLD-Systems/tree/main/MindClash-Debater) | A multi-agent debate platform with live updates and automated judging. | [MindClash README](https://github.com/akshaya-atm/AI-And-LLD-Systems/blob/main/MindClash-Debater/README.md) |
| [Hyperloop Booking System](https://github.com/akshaya-atm/AI-And-LLD-Systems/tree/main/HyperloopBookingSystem) | A Java-based Hyperloop booking simulator combining Dijkstra’s shortest-path routing, priority-based passenger boarding, destination-based grouping and asynchronous pod fleet management. | [Hyperloop README](https://github.com/akshaya-atm/AI-And-LLD-Systems/blob/main/HyperloopBookingSystem/README.md) |

## Iniyan & Vayu

A Tamil animated series that explains science and engineering through a child’s conversations with a hornbill.

I designed a workflow that turns Tamil scripts, character artwork and voice recordings into animated videos. AI agents wrote the code from my instructions. I maintained a handoff guide across sessions, reviewed scene previews and turned recurring issues into checks for future episodes.

### AI Video Production Harness workflow

```mermaid
flowchart TD
    A["Tamil script, character artwork and voice recordings"] --> B["I define scene instructions and review criteria"]
    B --> C["AI agents write or revise the animation code"]
    C --> D["Generate a scene preview"]
    D --> E{"I review the animation and audio timing"}
    E -->|Needs revision| F["I update the instructions and record recurring issues in the guide"]
    F --> C
    E -->|Approved| G["Render the final video"]
    G --> H["Publish on YouTube"]
```

[View the AI Video Production Harness project](https://akshaya-atm.vercel.app/?category=shorts#projects) or watch [How Do Mosquitoes Find You in the Dark?](https://www.youtube.com/shorts/VPRd6bK727U) or [How Heavy Is a Cloud?](https://www.youtube.com/shorts/2RUS5jTEgBs).

## Run the portfolio locally

From the repository root, run `python3 -m http.server 8000 --bind 127.0.0.1`, then open [the local site](http://127.0.0.1:8000/). The site needs no build step.

## Update the site

- Edit [js/projects.js](js/projects.js) to change project descriptions, categories and destinations. Each project has one entry shared by all filters.
- Edit [index.html](index.html) for the introduction, experience, contact information and resume links. Put the corresponding files in [assets](assets/).
- Check the Featured, All, AI, Web, Backend and AI Video Production Harness filters on desktop and mobile. Open each image and action link before publishing through the GitHub integration with Vercel.
