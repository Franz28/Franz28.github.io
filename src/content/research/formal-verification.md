---
title: Formal Verification & Model Extraction
summary: Learning automata and probabilistic automata from neural networks, and using these formal models to check properties with probably approximately correct (PAC) guarantees.
order: 1
---

A trained sequence model, such as a recurrent network or a transformer, can be queried as a black box: it accepts or rejects strings, or assigns next-symbol probabilities to them. My work treats the extraction of a formal model from such a network as an active learning problem. An Angluin-style learner queries the network and builds a deterministic finite automaton (DFA) or a probabilistic deterministic finite automaton (PDFA) that approximates its behavior within the PAC framework.

This line of work began with Bounded L\*, an algorithm for extracting DFA from recurrent networks presented at CD-MAKE 2018, and continued with on-the-fly black-box PAC checking of recurrent networks against specifications (CD-MAKE 2020). In my doctoral thesis I developed congruence-based algorithms for the active learning of PDFA from neural language models (LearnAut 2022, ICGI 2023), part of it in collaboration with VERIMAG, Université Grenoble Alpes. Subsequent work studies the theory of congruences over language models and their relation to regularity and recognizability.

The algorithms are implemented in open-source libraries developed with colleagues and students at Universidad ORT Uruguay: [pythautomata](https://github.com/neuralchecker/pythautomata), which provides the automata structures, and [pyModelExtractor](https://github.com/neuralchecker/pyModelExtractor), a framework for black-box active learning of automata. Both are published under the Neural-Checker project, whose results in the Taysir 2023 model-extraction competition were reported at ICGI 2023.
