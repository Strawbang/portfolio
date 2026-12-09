---
title: semtree
relatedPosts:
  - model-context-protocol-mcp-cli-rust-ide
  - why-i-left-the-ai-ide-for-the-terminal
  - deploying-rust-rag-app-aws-terraform-ec2-bedrock
relatedWork:
  - ippon-technologies
publishDate: 2026-03-01 00:00:00
img: /assets/semtree/demo-poster.webp
img_alt: semtree indexing its own source code, then answering a semantic search in the terminal
role: Author & Maintainer
startDate: 2026-03-01
description: |
  My open-source project: semantic code search that runs locally by default. Tree-sitter parsing across 20 languages, on-device embeddings, hybrid vector and BM25 ranking, and an MCP server for coding agents. 9 crates on crates.io, MIT.
tags:
  - Open Source
  - AI
  - Rust
keywords:
  - Rust
  - Semantic search
  - MCP
  - RAG
  - Tree-sitter
  - Embeddings
  - crates.io
  - Claude Code
  - Cursor
engagementType: opensource
stack:
  Language:
    - Rust
  AI/ML:
    - RAG
    - Embeddings
    - Tree-sitter
  Protocol:
    - MCP
---

### semtree: semantic code search, local by default

<p>semtree finds code by meaning instead of by string: describe what you are looking for in plain words, and it returns the functions and classes that match. It runs on your machine by default: no API key, and your code never leaves the laptop.</p>

<p>It grew out of a problem I kept hitting on large, long-lived codebases at Ippon Technologies: understanding the code is the slow part, and coding agents waste most of their context rediscovering structure.</p>

#### How it works

- Parses a codebase with tree-sitter (20 languages) and chunks it along the syntax tree, so a chunk is a function or a class rather than an arbitrary window of lines.
- Embeds the chunks on your machine with fastembed and stores them in an HNSW index next to the repository.
- Ranks results by fusing vector similarity with BM25 (hybrid by default), with semantic-only and lexical-only modes available.
- Keeps the embedder and the vector store behind traits, so a local Ollama model or a remote API can replace the defaults.
- Ships as a library, a CLI and an MCP server for coding agents, split into 9 crates on crates.io.

```
cargo install semtree-cli
```

#### References

- [semtree on GitHub](https://github.com/Strawbang/semtree)
- [semtree on crates.io](https://crates.io/crates/semtree)
- [All my products and open-source tools](/projects)
