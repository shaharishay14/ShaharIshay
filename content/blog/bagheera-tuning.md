---
title: "Tuning a pathology model with no labels: what I learned at Sheba"
date: 2026-12-21
summary: "With Sheba Medical Center researchers, I trained and tuned PANTHER, a model that finds tissue patterns in whole-slide images on its own. Here's how we judged a model when there's no accuracy score to look at."
tags: [Deep dive, ML]
cover: /blog/bagheera-tuning.webp
---

With researchers at Sheba Medical Center, I trained and tuned PANTHER, a model that learns tissue patterns from pathology scans without any labels. The hard part wasn't running the training. It was deciding which model was better when there's no accuracy number to compare.

## The model

PANTHER comes from the Mahmood Lab at Harvard Medical School (CVPR 2024). It works on whole-slide images, the huge scans a pathologist reads under a digital microscope. One slide is cut into thousands of small patches, and another pipeline from the same lab, TRIDENT, turns each patch into a feature vector.

PANTHER then clusters those vectors into a small set of **prototypes**: recurring tissue patterns, like fat, muscle or tumor. Every slide can then be described by how much of each prototype it has. Nobody tells the model what fat or tumor looks like. It finds the groups itself, and a pathologist names them afterwards.

That's also the catch. With no labels, there's no test accuracy. "Is this model good?" turns into "do these groups mean something to a pathologist?"

## What we trained on

We worked on Camelyon16, a public dataset of lymph node slides from breast cancer patients, about 300 slides in total. To turn patches into features we tried two encoders, UNI v1 and UNI v2. A complete run, from features to a trained model and its visual checks, took about an hour.

Training one model is one command. These are the knobs we ended up tuning:

```bash
python -m training.main_prototype \
  --mode kmeans \            # or faiss (GPU)
  --data_source $FEATURES_DIR \
  --split_dir splits/$DATASET \
  --split_names train \
  --in_dim 1024 \            # size of each patch's feature vector
  --n_proto 16 \             # how many tissue patterns to find
  --n_proto_patches 1000000 \
  --n_init 5 \               # k-means restarts
  --seed 1
```

The most important one is `n_proto`, the number of prototypes. Too few, and different tissues get merged into one group. Too many, and one tissue gets split into near-duplicates that a pathologist can't tell apart.

We trained several models on the same data and changed one thing at a time:

| What we changed | Options we tried |
|---|---|
| Patch encoder | UNI v1, UNI v2 |
| Number of prototypes (`n_proto`) | several values |
| Clustering mode | kmeans (CPU), faiss (GPU) |
| How we split the data | 5-fold cross-validation, and one model on all the data |

With about an hour per run, we could try a setting, look at the results the same day, and decide what to try next.

## How we judged a model with no score

Since there's no single metric, we made the model show its work. After every training run, the app renders a set of views:

1. **Assignment heatmap:** the slide with every patch colored by its prototype. You see at a glance whether the model separates tumor from healthy tissue.
2. **Mixture plot:** how much of the slide falls into each prototype.
3. **Top patches per prototype:** for each prototype, the patches in the whole dataset closest to its center. If a column mixes fat and tumor, that prototype is no good.
4. **UMAP:** the top patches projected to 2D. Clean, separate clusters are a good sign.

Then a pathologist does what the model can't: looks at each prototype's top patches and labels it, for example "fat" or "tumor". A good model is one where every prototype gets a clear label quickly.

To compare tuning choices, we built a view that shows up to four models trained on the same dataset side by side, on the same slide. Zoom or pan on one, and all four move together, so the researcher compares the exact same tissue.

## Two things that went wrong

**The training plan followed the paper, not the users.** My first version trained five models with 5-fold cross-validation, like the paper does for its downstream tasks. But the researchers weren't training a classifier on top. They wanted the best set of prototypes for their data, and K-fold gave them five slightly different models to read and nothing to gain. They asked for one model trained on all the data, so we switched to that and put the effort into comparing models instead.

**A silent bug in the visualization code.** While wiring up the visual checks, we found that the helper that loads a trained model for drawing assumed exactly 16 prototypes. A model trained with any other number would load wrong, and the pictures would still look plausible. When the visual check is your evaluation, a bug like that quietly breaks your evaluation. We fixed it in our loader, and it taught me to test the checks, not just the model.

We also noticed the slowest step, assigning every patch of a slide to a prototype, ran again for each picture. We compute it once per slide and reuse it across all the views, which matters most on the compare page, where four models draw the same slide.

## What I'd do differently

I'd agree on how we judge a model before training the first one. We got there in the end with the heatmaps, the top patches and the pathologist's labels, but deciding it on day one would have saved a few rounds of retraining.

## Where it is now

All of this lives in Bagheera, the app we built so the lab can run the whole flow from a browser: extract features, train, look at the results, and run models on new slides. Researchers at Sheba use it today.

Repo: [shaharishay14/Bagheera](https://github.com/shaharishay14/Bagheera)
