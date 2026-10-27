export type Material = {
  id: string;
  title: string;
  type: "pdf" | "docx" | "pptx" | "image" | "url";
  size: string;
  added: string;
  pages?: number;
  color: string;
};

export const materials: Material[] = [
  {
    id: "m1",
    title: "Neural Networks — Lecture 04",
    type: "pdf",
    size: "3.2 MB",
    added: "2h ago",
    pages: 42,
    color: "from-blue-500 to-indigo-500",
  },
  {
    id: "m2",
    title: "Organic Chemistry Notes",
    type: "image",
    size: "1.8 MB",
    added: "Yesterday",
    pages: 6,
    color: "from-purple-500 to-pink-500",
  },
  {
    id: "m3",
    title: "World History — Cold War.pptx",
    type: "pptx",
    size: "8.4 MB",
    added: "2 days ago",
    pages: 28,
    color: "from-orange-500 to-red-500",
  },
  {
    id: "m4",
    title: "Microeconomics Textbook Ch.5",
    type: "docx",
    size: "2.1 MB",
    added: "3 days ago",
    pages: 24,
    color: "from-emerald-500 to-teal-500",
  },
  {
    id: "m5",
    title: "stanford.edu/ai-syllabus",
    type: "url",
    size: "—",
    added: "1 week ago",
    color: "from-cyan-500 to-blue-500",
  },
];

export const flashcards = [
  {
    q: "What is backpropagation?",
    a: "An algorithm that computes gradients of the loss function with respect to network weights using the chain rule, enabling efficient training of neural networks.",
  },
  {
    q: "Define a perceptron.",
    a: "The simplest neural network unit: a linear classifier that outputs 1 if the weighted sum of inputs exceeds a threshold, else 0.",
  },
  {
    q: "Why use ReLU activation?",
    a: "ReLU mitigates vanishing gradients, is computationally cheap, and introduces non-linearity that helps deep networks learn complex patterns.",
  },
  {
    q: "What is overfitting?",
    a: "When a model learns training-set noise rather than general patterns, leading to poor performance on unseen data.",
  },
  {
    q: "Purpose of dropout?",
    a: "A regularization technique that randomly disables neurons during training to prevent co-adaptation and improve generalization.",
  },
];

export const quiz = [
  {
    q: "Which optimizer adapts the learning rate per parameter using running averages of gradients?",
    options: ["SGD", "Adam", "RMSProp", "Momentum"],
    correct: 1,
  },
  {
    q: "What does the softmax function output?",
    options: ["A binary value", "A probability distribution", "Raw logits", "A single class label"],
    correct: 1,
  },
  {
    q: "Which loss is most appropriate for multi-class classification?",
    options: ["MSE", "Hinge loss", "Cross-entropy", "Huber loss"],
    correct: 2,
  },
  {
    q: "What is the vanishing gradient problem?",
    options: [
      "Gradients become too large to compute",
      "Gradients shrink toward zero in deep networks, slowing learning",
      "The model converges too fast",
      "Weights initialize randomly",
    ],
    correct: 1,
  },
];

export const summary = `Neural networks are layered computational models inspired by the brain. Each layer applies a linear transformation followed by a non-linear activation, allowing the network to approximate complex functions.

Training relies on **backpropagation** with gradient descent, where the loss is differentiated through every layer using the chain rule. Modern variants such as **Adam** combine momentum and per-parameter adaptive rates for fast, stable convergence.

Key challenges include **overfitting** (addressed with dropout, weight decay, and data augmentation) and **vanishing gradients** (mitigated by ReLU activations, batch normalization, and residual connections).

In practice, careful initialization, learning-rate scheduling, and regularization combine to produce robust deep models that generalize well to unseen data.`;

export const mindMap = {
  root: "Neural Networks",
  branches: [
    {
      label: "Architecture",
      color: "from-blue-500 to-indigo-500",
      children: ["Layers", "Activations", "Connections"],
    },
    {
      label: "Training",
      color: "from-purple-500 to-fuchsia-500",
      children: ["Backprop", "Optimizers", "Loss functions"],
    },
    {
      label: "Regularization",
      color: "from-pink-500 to-rose-500",
      children: ["Dropout", "Weight decay", "Augmentation"],
    },
    {
      label: "Applications",
      color: "from-emerald-500 to-teal-500",
      children: ["Vision", "NLP", "Speech"],
    },
  ],
};

export const podcastEpisodes = [
  { title: "Episode 1 · Foundations of Neural Networks", duration: "12:34", host: "AI Host" },
  { title: "Episode 2 · Optimizers Deep Dive", duration: "9:08", host: "AI Host" },
];
