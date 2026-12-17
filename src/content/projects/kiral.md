---
title: "Kiral"
summary: "A chirality-aware SE(3)-equivariant diffusion pipeline for protein–ligand docking, evaluated on an internal 20-complex panel."
tech: ["Python", "PyTorch", "PyTorch Geometric", "RDKit"]
date: 2026-01-01
endDate: 2026-09-30
featured: true
github: "https://github.com/src6/kiral"
---

## Problem

Protein–ligand docking pipelines are sensitive to preprocessing, sampling and evaluation choices, which makes it difficult to compare model changes consistently across runs. I wanted a pipeline I could iterate on while keeping experiments reproducible and measurable.

## Approach

- Built a chirality-aware, SE(3)-equivariant diffusion docking pipeline using pocket-cropped 3D molecular graphs, cross-product frames and VP-SDE schedules.
- Implemented cached graph preprocessing and batched PyTorch Geometric training; checked batched losses and gradients against single-complex runs.
- Traced a discretisation error to the reverse sampler and rebuilt it to improve ligand-aligned coordinate accuracy.

## Results

On an internal 20-complex panel with two seeds (40 runs), the pipeline achieved **1.20 Å mean aligned ligand RMSD** and **100% Success@2 Å**, compared with **2.68 Å / 30%** for a same-schedule EGNN baseline.

A fixed-budget data-scaling ablation (300, 3,000 and 18,537 complexes on a fixed 500-complex holdout) showed the PoseBusters pass rate falling from **12.8% to 5.6%**, suggesting that more training data alone did not improve physical validity under that schedule.

## Scope

The 20-complex panel is a small internal evaluation set, not an independent benchmark. Source code and training notes are available in the [Kiral repository](https://github.com/src6/kiral/).
