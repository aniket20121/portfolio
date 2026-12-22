/* Editable site content. Client-facing text: clean professional English.
   Avatar fun lines: Hinglish (filled in Step 4). */
export const content = {
  name: 'Aniket Bhati',
  role: 'Reel editor · Web creator',
  avatarLines: [
    'Namaste! Main Aniket ka digital avatar hu 👋',
    'Oye! Gudgudi ho rahi hai 😂',
    'Reels edit karwani hai? Neeche Hire Me dabao 🎬',
    'Pehla 15-30 sec ka test cut free hai bhai!',
    'Gaana sunna hai? 🎧 dabao, island nachega!',
    'Baarish ya sunset? Weather buttons try karo 🌧️🌅',
    'Scorpio se stars pakdo, high score banao 🦂⭐',
    'Car chalani hai? 🚗 dabao, island ghum lo!',
    'Bas bas, ab kaam ki baat karo 😎',
  ],
  hire: {
    /* ONE constant: digits only, country code first. Used by the hire form
       and every WhatsApp link on the site. */
    whatsappNumber: ['9197', '1173', '1768'].join(''), // split so the plain number is not greppable in source; wa.me links still contain it at runtime
    heading: "Let's work together",
    sub: 'Tell me about your project. This opens WhatsApp with your message ready to send — no account, no spam.',
    labels: {
      name: 'Your name',
      service: 'What do you need?',
      budget: 'Budget (optional)',
      deadline: 'Deadline (optional)',
      details: 'Project details',
      reference: 'Reference link (optional)',
    },
    placeholders: {
      details: 'e.g. I run a gym in Delhi and need 12 reels a month — hooks, captions and trending audio.',
      reference: 'https://instagram.com/yourpage',
    },
    services: [
      'Reels/Shorts editing',
      'TikTok editing',
      'Canva graphic design',
      'Social media copywriting',
      'Free 15-30s test cut',
    ],
    budgets: ['Under ₹2,000', '₹2,000–5,000', '₹5,000–10,000', '₹10,000+'],
    deadlines: ['24 hours', '3 days', '1 week', 'Flexible'],
    detailsMin: 20,
    detailsMax: 500,
    errors: {
      name: 'Please enter your name.',
      service: 'Please choose a service.',
      detailsShort: 'Please add a little more detail (at least 20 characters).',
      detailsLong: 'Please keep it under 500 characters.',
      reference: 'That link does not look valid.',
    },
    submit: 'Send on WhatsApp',
    sending: 'Preparing…',
    sent: 'Opening WhatsApp…',
    blocked: 'Your browser blocked the pop-up. Use one of these instead:',
    openWhatsapp: 'Open WhatsApp',
    copyMessage: 'Copy message',
    copied: 'Copied ✓',
  },
}
export default content
