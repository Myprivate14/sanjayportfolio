/* ---------------------------------------------------------------------------
 * Research & Publications — central editable list (3 entries).
 *
 * Honest states only: `status` is 'Completed' or 'Ongoing' as confirmed by
 * Sanjay. `url` / `pdf` stay null until a real paper link exists — the UI
 * then hides the View Paper button instead of faking one. Never invent
 * venues, DOIs, dates, authors or citations here.
 * ------------------------------------------------------------------------- */

export const publicationStatuses = ['Completed', 'Ongoing']

export const publications = [
  {
    id: 'advanced-fake-news',
    title:
      'Advanced Fake News Detection in Social Media Using Machine Learning Models and Natural Language Processing',
    status: 'Completed',
    points: [
      'Focused on detecting fake news circulating on social media platforms using machine-learning models.',
      'Combined natural-language-processing techniques with ML classifiers for text-based credibility analysis.',
      'Research completed — paper PDF or official link can be added here when available.'
    ],
    technologies: ['Machine Learning', 'NLP', 'Python', 'Text Classification'],
    url: null,
    pdf: null
  },
  {
    id: 'deepfake-detection',
    title: 'Deepfake Detection Using Deep Learning',
    status: 'Completed',
    points: [
      'Explored deep-learning approaches for identifying deepfake media content.',
      'Studied model-driven detection methods as part of academic research.',
      'Research completed — paper PDF or official link can be added here when available.'
    ],
    technologies: ['Deep Learning', 'Python', 'Neural Networks', 'Media Forensics'],
    url: null,
    pdf: null
  },
  {
    id: 'osint-research',
    title: 'OSINT Research for Cybercrime Awareness and Social Media Investigation',
    status: 'Ongoing',
    points: [
      'Ongoing public-source intelligence research using openly available information and online investigation resources.',
      'Connected to the cybercrime awareness and social-media investigation work from my volunteer experience.',
      'Findings and write-up will be added here once the research is complete.'
    ],
    technologies: ['OSINT', 'Open-Source Research', 'Social Media Investigation'],
    url: null,
    pdf: null
  }
]
