---
title: Suez IWS
relatedPosts:
  - claude-code-jira-mcp-legacy-codebase
  - software-craftsmanship-ai-era
relatedWork:
  - ippon-technologies
publishDate: 2026-03-01 00:00:00
img: /assets/optimized/suez.webp
img_alt: Suez IWS logo
imgType: logo
role: Full-Stack Software Engineer
startDate: 2026-03-01
description: |
  Frontend modernization of Pléco at Suez IWS: migrating a legacy Liferay UI to Angular micro frontends, full design overhaul, and security hardening on a mission-critical enterprise B2B platform
tags:
  - Legacy Modernization
  - Front-End
  - Software Engineering
keywords:
  - Angular
  - Micro Frontend
  - TypeScript
  - Java
  - Liferay
  - Security
  - B2B
  - Enterprise
engagementType: client
companySize: "~90,000"
context: legacy
workplace: Hybrid
stack:
  Language:
    - Java
    - TypeScript
  Framework:
    - Liferay
    - Angular
  DevOps:
    - CI/CD Pipeline
    - Git
  Methodology:
    - Agile
---

### Full-Stack Development on Pléco: SUEZ IWS Enterprise Extranet

<p>SUEZ IWS (Industrial Waste Specialties) is a specialist in hazardous waste recycling and valorization, serving companies, local authorities, industrial sites, and waste management service providers. Originally developed by Ippon Technologies, Pléco is SUEZ IWS's enterprise B2B extranet digitizing the full lifecycle of hazardous waste management. As a Full-Stack Developer via Ippon Technologies since March 2026, I contribute to the ongoing development and maintenance of the platform.</p>

#### Pléco: A Mission-Critical B2B Platform

<p>Pléco is a multilingual (FR/EN/IT) extranet centralizing previously paper-based and fragmented processes into a unified digital workflow. Used by industrial clients across France, it provides:</p>

- **Document dematerialization**: Digital FID/FIDA management (waste identification and acceptance forms)
- **Trackdéchets integration**: BSD/BSDA tracking via France's national digital waste traceability system
- **Invoicing & deliveries**: Consolidated access to invoices, credits, and site reception records
- **Asbestos loading plans**: Geographic optimization of vehicle loading with PDF export and real-time tracking
- **ADR label generation**: Custom hazard labels from UN codes with CMR and environmental pictograms
- **Appointment scheduling**: Centralized waste removal scheduling with slot selection and charter mode

#### Frontend Modernization: From Liferay UI to Angular Micro Frontends

<p>A key ongoing initiative is the progressive modernization of Pléco's frontend. The platform previously relied on Liferay's built-in UI layer, tightly coupled and hard to evolve. The team is incrementally migrating toward an Angular-based micro frontend architecture, decoupling UI modules from the Liferay backend to enable independent evolution of each feature area. This is a long-term effort requiring careful, phased execution alongside ongoing feature delivery.</p>

<p>This architectural direction mirrors the broader industry shift away from monolithic portals toward composable, maintainable front-end systems.</p>

#### CI/CD Pipeline Rebuild

<p>Alongside the frontend and backend work, I am rebuilding the CI/CD pipeline from the ground up to re-establish proper industrialization of the continuous integration process. This includes restoring automated test execution, structuring independent build and deployment cycles per micro frontend module, and making the pipeline reliable enough to support ongoing feature delivery without regressions.</p>

#### Design Overhaul & Security Hardening

<p>The modernization extends beyond architecture: a complete design system overhaul improves UX consistency across the platform's multilingual interface (FR/EN/IT). In parallel, security improvements address authentication flows, access control, and data exposure surface, critical requirements for a platform handling regulated hazardous waste data for industrial clients.</p>

#### References

- [Pléco, Official SUEZ IWS page](https://www.suez.com/fr/dechets/gestion-dechets/traitement-dechets/dechets-dangereux/pleco)
- [Ippon & SUEZ: Digitizing hazardous waste management, IT Social](https://itsocial.fr/partenaires/ippon-partenaire/videos-ippon/ippon-suez-la-digitalisation-de-la-gestion-des-dechets-dangereux/)
