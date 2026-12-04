import type { ContentItem } from '@/content/types'

export default {
  title: 'Hero Imagined',
  description: 'Helps you become the childhood hero of your imaginations.',
  date: '2025-11',
  tags: ['Python', 'Agentic Workflow', 'Creative Storytelling', 'vibe-coding', 'Google Gemini', 'ElevenLabs'],
  slug: 'hero-imagined',
  type: 'project',
  image: '/hero_imagined.png',
  content: `

![Cool Output](/hero_imagined.png)

## Overview

An AI-powered storytelling platform that helps users explore and develop their inner hero narratives.

Otherwise known as: ccc's CS1100 Agentic Workflow demo for section A3. 😎

I was surprised to get *Best Demo* for the section! Very motivating for me to continue vibe-building cool things...

## [Inspiration & Story behind]{This was my script for the demo}

When I watched star wars when I was 9, I wanted above all else to become a hero in the story.
Now, 8 years later, I have the AI tools at my disposal to be such a person! That’s why I built this agentic workflow to tell an adventure about me (at least, the version of me with a lightsaber, even though it’s just in my imagination.)

Demo: https://hero-imagined.onrender.com
(❗️ Might not work, since the API keys have probably expired)

Now. Is this going to replace creative writing?
Short answer, no. I’ve done creative writing myself, and this sucks.
But still, I like the story. I see the progress and effort that AI has made and the story mostly aligns with my imagination. It’s a cooler way to kill time than doomscrolling reels.
In addition, some friends that have tested this have told me that the questions AI ask can be really intriguing and inspiring.
Aside from wanting to build this as a fun project, I really want to showcase the possibility of AI to inspire. 
The process of answering questions about a character and a fantasy world is in fact an integral part of creative writing.
If it asks you an interesting question and you think of a great answer, then grab on to that inspiration! If the story sucks and you see places that can definitely be better, then why not just start writing and creating?

So to wrap it up, I want this project to remind us of the hero that we had always dreamed of being, and to make you the center of the adventure. 
To stay loyal to 9-yr old self that lives on inside you and never be afraid to imagine.
I hope you enjoy what I made, and thank you!

## Tech

Built with pytorch. Vibe-coded with whoever was in my Github Copilot for VSCode.

AI APIs:
- Google Gemini for story generation and image generation
- ElevenLabs for [bgm generation]{Very sad that my ElevenLabs free trial from AI ATL was over 😭}

[Fun fact]{One entire workflow requires 11 AI calls!}

## Try it out!
Github: https://github.com/ccc-0731/hero_imagined

[OnRender Demo]{takes ~2min to load}: https://hero-imagined.onrender.com/
`
} satisfies ContentItem
