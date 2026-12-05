---
title: Privacy-Preserving Machine Learning
summary: Differential privacy for machine learning on sensitive and sequential data, including private aggregation of model ensembles and privatization methods that preserve analytical utility.
principal: false
order: 4
---

Sharing data, or models trained on private data, requires guarantees that individuals cannot be re-identified. Differential privacy provides such guarantees, but applying it naively can substantially reduce the usefulness of the data. My work in this area studies how to retain utility under formal privacy constraints, with applications in cybersecurity and health.

In the project _Data Anonymization Based on Generative Adversarial Networks_ (2020–2021), we considered several organizations that share data and models trained on their own private data. We proposed a mixed differential-privacy scheme. It combines a central mechanism, in which a trusted curator publishes an ensemble of models and adds random noise to its predictions, with a local mechanism that protects the data a third party submits when querying the ensemble. The approach extends private aggregation of teacher ensembles (PATE) to more realistic settings and was evaluated in cybersecurity and health applications (_Machine Learning and Knowledge Extraction_, 2021).

A second project, _A Sequential Data Privatization Tool for Collective Anomaly Detection in Cybersecurity_ (2020–2022), addressed sequential data in which anomalies are collective: they arise from the joint occurrence of events, possibly far apart in time. The goal was to privatize discrete sequences with generative adversarial networks while preserving the sequential dependencies needed to detect such anomalies.
