---
title: Neural Network Interpretability
summary: Explaining what neural models compute in inspectable terms, through surrogate automata, interpretable characterizations of errors, and analyses of attention in transformers.
order: 2
---

An extracted automaton is also an explanation. It describes the behavior of a network in a form that can be read, compared with a specification and queried exhaustively. Building on this view, I have worked on property checking that identifies where and how a recurrent network violates a specification, with PAC guarantees on the result (CD-MAKE 2020; _Machine Learning and Knowledge Extraction_, 2021). More recently, I have analyzed constrained text generation in large language models through PDFA learning (LearnAut 2024).

On transformer internals, I co-supervised with Sergio Yovine an undergraduate thesis on the attention patterns and neural activations of transformers trained on Dyck-k languages ([thesis, ORT 2024](https://hdl.handle.net/20.500.12381/3656)). The study found that emergent attention aligns with the hierarchical structure of the sequences, and examined how causal and bidirectional masking affect trainability. It produced [transformer-checker](https://doi.org/10.60895/REDATA/Z8QDEZ), an open-source library for training, evaluating and visualizing attention in transformers on formal languages.
