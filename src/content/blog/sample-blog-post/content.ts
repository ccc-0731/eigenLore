import type { ContentItem } from '@/content/types'

export default {
  title: 'Template 😄',
  description: 'Go-to for markdown rendering and LaTeX support',
  date: '2026-03-25',
  tags: ['markdown', 'latex', 'demo'],
  slug: 'sample-blog-post',
  type: 'blog',
  unlisted: true,
  content: `# Markdown & LaTEX Template Info

AI helped demonstration of markdown rendering with LaTeX support.

## Introduction

This post showcases various markdown elements and mathematical expressions.

![Parodi Pi Creature](/Parodi_Pi%20creature.png)

*Figure 1: A mysterious creature that embodies the spirit of mathematical parody.*

### Lists

Here are some features:

- Headings (H1, H2, H3)
- Lists (ordered and unordered)
- Inline math: $E = mc^2$
- Block math equations
- Tooltips: [hover over me]{This is a tooltip comment!}

### Mathematics

The famous Pythagorean theorem:

$$
a^2 + b^2 = c^2
$$

And the integral of a Gaussian:

$$
\\int_{-\\infty}^{\\infty} e^{-x^2} \\, dx = \\sqrt{\\pi}
$$
`
} satisfies ContentItem
