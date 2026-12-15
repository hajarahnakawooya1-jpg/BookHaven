const learningArticles = [
  {
    id: 'reading-habit',
    title: 'How to Develop a Reading Habit',
    category: 'Reading',
    date: '12 November 2026',
    readTime: '6 min read',
    author: 'BookHaven Learning Team',
    image:
      'https://images.unsplash.com/photo-1516979187457-637abb4f9353?auto=format&fit=crop&w=1200&q=85',
    introduction:
      'A lasting reading habit is built with small, repeatable choices rather than a perfect reading schedule. Start with a clear reason to read, make books easy to reach, and let consistency do the work.',
    sections: [
      {
        heading: 'Make the first step small',
        paragraphs: [
          'Choose a daily target that feels almost too easy, such as five pages or ten minutes. A small goal is easier to keep on busy days, and keeping it builds trust in your routine.',
          'Attach reading to something you already do. Read after breakfast, during a commute, or just before bed. A familiar cue helps your brain remember the new habit without relying on motivation alone.',
        ],
      },
      {
        heading: 'Choose books that interest you',
        paragraphs: [
          'Reading should feel rewarding, not like another assignment. Pick a subject, story, or question you genuinely want to explore. It is perfectly reasonable to pause a book that is not working for you.',
          'Keep a short list of books you might enjoy next. When you finish one, choosing another is simple and the reading rhythm is less likely to stop.',
        ],
      },
      {
        heading: 'Notice your progress',
        paragraphs: [
          'Mark the days you read or note one idea from each session. The record is not a competition; it is a reminder that small efforts add up over weeks and months.',
          'If you miss a day, start again the next day. A habit is defined by returning to it, not by never missing a session.',
        ],
      },
    ],
    takeaways: [
      'Begin with a small daily target and build gradually.',
      'Connect reading to an existing part of your routine.',
      'Choose books that match your curiosity and give yourself permission to change books.',
      'Track effort gently and return to the habit after a missed day.',
    ],
    relatedArticles: ['student-time-management', 'digital-literacy'],
    recommendedBookIds: [1, 4],
  },
  {
    id: 'personal-finance',
    title: 'Understanding Personal Finance',
    category: 'Finance',
    date: '08 November 2026',
    readTime: '8 min read',
    author: 'BookHaven Learning Team',
    image:
      'https://images.unsplash.com/photo-1554224155-6726b3ff858f?auto=format&fit=crop&w=1200&q=85',
    introduction:
      'Personal finance is the everyday practice of making informed decisions about money. A simple budget, a clear savings purpose, and regular reviews can help you feel more in control of your finances.',
    sections: [
      {
        heading: 'Understand what comes in and goes out',
        paragraphs: [
          'Start by writing down your income and expenses for a typical month. Group spending into useful categories such as essentials, transport, education, savings, and optional purchases.',
          'The goal is not to judge every choice. A clear picture helps you notice patterns, prepare for bills, and decide which changes would make the biggest difference.',
        ],
      },
      {
        heading: 'Give your money a plan',
        paragraphs: [
          'A budget is a plan for assigning money before it is spent. Set aside amounts for regular needs first, then choose a realistic amount for savings and flexible spending.',
          'If your income varies, base essential commitments on a conservative estimate. Keep a note of irregular costs, such as school fees or annual renewals, so they do not arrive as a surprise.',
        ],
      },
      {
        heading: 'Build resilience one step at a time',
        paragraphs: [
          'An emergency fund can reduce the pressure of unexpected costs. Begin with a modest goal and contribute consistently, even if each contribution is small.',
          'Before taking on a loan or investment, understand the fees, risks, repayment terms, and whether the offer suits your circumstances. If the terms are unclear, seek independent guidance before committing.',
        ],
      },
    ],
    takeaways: [
      'Record income and spending before deciding what to change.',
      'Plan for essentials and irregular expenses.',
      'Build savings gradually and understand borrowing costs.',
      'Review your plan when your needs or income change.',
    ],
    relatedArticles: ['business-skills', 'student-time-management'],
    recommendedBookIds: [3, 2],
  },
  {
    id: 'business-skills',
    title: 'Essential Business Skills for Beginners',
    category: 'Business',
    date: '03 November 2026',
    readTime: '7 min read',
    author: 'BookHaven Learning Team',
    image:
      'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=85',
    introduction:
      'Business skills are practical tools for solving customer problems, working with people, and making sound decisions. You can begin developing them through small projects and careful observation.',
    sections: [
      {
        heading: 'Start with the customer',
        paragraphs: [
          'A useful business idea begins with a real need. Talk to potential customers, listen for repeated frustrations, and ask what they currently do to solve the problem.',
          'Separate what people say they like from what they are willing and able to use. A small, low-cost test can reveal whether an idea is useful before you invest heavily in it.',
        ],
      },
      {
        heading: 'Understand basic costs and value',
        paragraphs: [
          'List the costs required to provide a product or service. Include materials, transport, time, and any recurring expenses. This helps you understand what a fair price must cover.',
          'Revenue is not the same as profit. Compare money received with the full cost of earning it, then use the difference to plan responsibly.',
        ],
      },
      {
        heading: 'Communicate and keep learning',
        paragraphs: [
          'Clear communication builds trust. Explain what you offer, what it costs, and what customers can expect. If something goes wrong, respond promptly and focus on a practical solution.',
          'Keep simple records of sales, expenses, and customer feedback. Review them regularly and use what you learn to improve the next version of your idea.',
        ],
      },
    ],
    takeaways: [
      'Investigate a genuine customer need before building a solution.',
      'Understand costs, revenue, and profit as different ideas.',
      'Set clear expectations and respond constructively to feedback.',
      'Use simple records to guide your next decision.',
    ],
    relatedArticles: ['personal-finance', 'digital-literacy'],
    recommendedBookIds: [2, 1],
  },
  {
    id: 'student-time-management',
    title: 'How to Manage Your Time as a Student',
    category: 'Study Skills',
    date: '28 October 2026',
    readTime: '6 min read',
    author: 'BookHaven Learning Team',
    image:
      'https://images.unsplash.com/photo-1506784983877-45594efa4cbe?auto=format&fit=crop&w=1200&q=85',
    introduction:
      'Good time management is not about filling every hour. It is about choosing what matters, starting work early enough, and leaving room for rest and unexpected changes.',
    sections: [
      {
        heading: 'Turn deadlines into smaller tasks',
        paragraphs: [
          'A large assignment can feel difficult to begin. Break it into actions such as choosing a topic, finding sources, outlining, drafting, and checking your work.',
          'Give each action a date before the final deadline. Smaller milestones make progress visible and make it easier to ask for help while there is still time.',
        ],
      },
      {
        heading: 'Plan a realistic week',
        paragraphs: [
          'At the start of the week, list classes, work, travel, family responsibilities, and rest. Then add focused study blocks around those commitments.',
          'Plan fewer tasks than you think you can complete. A realistic schedule has space for meals, breaks, and changes; an overloaded plan can make normal interruptions feel like failure.',
        ],
      },
      {
        heading: 'Protect focus and recovery',
        paragraphs: [
          'Choose one task for a study session and put distracting notifications away if you can. A short focused session is often more useful than a long session spent switching between tasks.',
          'Take short breaks and make sleep part of the plan. Rest supports attention and memory, so it is part of studying rather than a reward you must earn.',
        ],
      },
    ],
    takeaways: [
      'Break large assignments into dated actions.',
      'Plan around existing responsibilities and include recovery time.',
      'Work on one clear task during a focused study session.',
      'Adjust the plan when life changes instead of abandoning it.',
    ],
    relatedArticles: ['reading-habit', 'digital-literacy'],
    recommendedBookIds: [1, 4],
  },
  {
    id: 'digital-literacy',
    title: 'Introduction to Digital Literacy',
    category: 'Digital Skills',
    date: '21 October 2026',
    readTime: '7 min read',
    author: 'BookHaven Learning Team',
    image:
      'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1200&q=85',
    introduction:
      'Digital literacy means using technology thoughtfully, safely, and effectively. It includes finding information, judging whether it is reliable, communicating respectfully, and protecting personal data.',
    sections: [
      {
        heading: 'Search with a question in mind',
        paragraphs: [
          'A focused question makes online research more useful. Use specific terms, compare more than one result, and check who created a page and when it was updated.',
          'A polished website is not proof that its claims are correct. Look for evidence, references, and agreement from independent, trustworthy sources.',
        ],
      },
      {
        heading: 'Protect your accounts and information',
        paragraphs: [
          'Use a different, strong password for important accounts and turn on an additional sign-in check when available. Never share verification codes with someone who contacts you unexpectedly.',
          'Before entering personal information, check that the service is genuine and understand what it will do with your data. Share only what is needed.',
        ],
      },
      {
        heading: 'Communicate with care',
        paragraphs: [
          'Written messages can be misunderstood because readers cannot always hear your tone. Be clear, respectful, and careful about forwarding claims you have not checked.',
          'Digital tools change quickly. Practice with the tools you need, use help materials from trusted providers, and ask questions when a process is unclear.',
        ],
      },
    ],
    takeaways: [
      'Use focused questions and check information across reliable sources.',
      'Protect accounts with strong passwords and extra sign-in checks.',
      'Think carefully before sharing personal information or content.',
      'Communicate respectfully and keep developing practical skills.',
    ],
    relatedArticles: ['student-time-management', 'business-skills'],
    recommendedBookIds: [3, 1],
  },
]

export default learningArticles
