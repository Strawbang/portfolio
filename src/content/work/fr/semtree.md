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
img_alt: semtree indexe son propre code source, puis répond à une recherche sémantique dans le terminal
role: Auteur & Mainteneur
startDate: 2026-03-01
description: |
  Mon projet open source : une recherche sémantique de code, locale par défaut. Parsing tree-sitter sur 20 langages, embeddings calculés sur la machine, classement hybride vecteurs et BM25, et un serveur MCP pour les agents de code. 9 crates sur crates.io, licence MIT.
tags:
  - Open Source
  - IA
  - Rust
keywords:
  - Rust
  - Recherche sémantique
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

### semtree : la recherche sémantique de code, locale par défaut

<p>semtree trouve du code par son sens plutôt que par une chaîne de caractères : décrivez ce que vous cherchez en langage courant, et il renvoie les fonctions et les classes qui correspondent. Il tourne sur votre machine par défaut : pas de clé d'API, et votre code ne quitte pas votre poste.</p>

<p>Il est né d'un problème que je rencontrais sans cesse sur de grandes bases de code anciennes chez Ippon Technologies : comprendre le code est la partie lente, et les agents de code gaspillent l'essentiel de leur contexte à redécouvrir la structure.</p>

#### Comment ça marche

- Parse une base de code avec tree-sitter (20 langages) et la découpe en suivant l'arbre syntaxique : un morceau est une fonction ou une classe, pas une fenêtre arbitraire de lignes.
- Calcule les embeddings sur votre machine avec fastembed et les range dans un index HNSW à côté du dépôt.
- Classe les résultats en combinant similarité vectorielle et BM25 (hybride par défaut), avec des modes purement sémantique ou purement lexical.
- Garde le modèle d'embeddings et le stockage vectoriel derrière des traits, pour qu'un modèle Ollama local ou une API distante puisse remplacer ceux par défaut.
- Disponible en bibliothèque, en CLI et en serveur MCP pour les agents de code, découpé en 9 crates sur crates.io.

```
cargo install semtree-cli
```

#### Références

- [semtree sur GitHub](https://github.com/Strawbang/semtree)
- [semtree sur crates.io](https://crates.io/crates/semtree)
- [Tous mes produits et outils open source](/fr/projets)
