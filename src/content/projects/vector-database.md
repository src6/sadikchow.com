---
title: "Vector Database"
summary: "A single-node, in-memory HNSW vector search engine in Rust with an Axum HTTP API and benchmark CLI."
tech: ["Rust", "Axum", "Rayon", "Serde"]
date: 2025-11-01
endDate: 2026-09-30
featured: true
github: "https://github.com/src6/vector-db"
---

## Problem

Approximate nearest-neighbour search involves trade-offs between recall, memory use and concurrent access. I wanted to build the index and the surrounding API and evaluation tooling myself, rather than treating a vector store as a black box.

## Approach

- Implemented an in-memory HNSW index with L2 and cosine metrics, i8 scalar quantisation, segmented mutable/immutable storage and Rayon-parallel batch search behind a coarse lock.
- Built a versioned Axum HTTP API for insertion, search, logical deletion and compaction, with an OpenAPI contract.
- Wrote a seeded benchmark CLI comparing build time, batch throughput and recall@k against exact search.
- Added CI covering formatting, Clippy, tests and OpenAPI linting.

## Scope

The current implementation is an in-memory, single-node index. A memory-mapped backend is present but is not integration-tested through the index, so no durable persistence or benchmark performance figures are claimed here. Source and tests are available in the [vector-db repository](https://github.com/src6/vector-db/).
