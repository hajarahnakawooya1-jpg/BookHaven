const learningCourses = [
  {
    id: 'entrepreneurship',
    title: 'Introduction to Entrepreneurship',
    description:
      'Learn how to explore a customer need, test a business idea, and plan a small first step.',
    level: 'Beginner',
    duration: '2 hours',
    image:
      'https://images.unsplash.com/photo-1556761175-b413da4baf72?auto=format&fit=crop&w=1200&q=85',
    objectives: [
      'Describe a customer problem in clear terms.',
      'Compare simple ways to test a business idea.',
      'Outline basic costs and a practical next step.',
    ],
    modules: [
      {
        title: 'Finding a useful idea',
        lessons: [
          {
            title: 'Notice problems worth solving',
            content: [
              'Entrepreneurship begins with paying attention. Look for a repeated task, delay, or frustration that affects a specific group of people.',
              'Write down who experiences the problem, when it happens, and how they currently manage it. This keeps an idea connected to real people rather than assumptions.',
            ],
          },
          {
            title: 'Talk to potential customers',
            content: [
              'Ask open questions about customer experiences. For example, ask what they do today when the problem occurs, rather than asking whether they like your proposed solution.',
              'Listen for patterns across conversations. A few thoughtful conversations can help you decide what to investigate next, though they do not represent every customer.',
            ],
          },
        ],
      },
      {
        title: 'Testing and planning',
        lessons: [
          {
            title: 'Test a small version',
            content: [
              'A first test should be small enough to change. You might sketch a service, show a sample, or manually deliver a simple version to a few willing participants.',
              'Decide what you hope to learn before testing. Record observations and feedback, then change the idea based on evidence rather than trying to defend the first version.',
            ],
          },
          {
            title: 'Map basic costs',
            content: [
              'List the materials, time, transport, and recurring expenses needed to provide your idea. Separate one-time setup costs from costs that happen for each sale.',
              'This simple map is not a full business plan, but it helps you ask better questions about price, resources, and whether the next test is affordable.',
            ],
          },
        ],
      },
    ],
  },
  {
    id: 'financial-management',
    title: 'Basic Financial Management',
    description:
      'Practice budgeting, recording transactions, and making a simple monthly money plan.',
    level: 'Beginner',
    duration: '1.5 hours',
    image:
      'https://images.unsplash.com/photo-1554224154-22dec7ec8818?auto=format&fit=crop&w=1200&q=85',
    objectives: [
      'Group income and expenses into useful categories.',
      'Create a simple budget for a month.',
      'Explain why regular financial records are useful.',
    ],
    modules: [
      {
        title: 'Know your numbers',
        lessons: [
          {
            title: 'Income and expenses',
            content: [
              'Income is money received, while expenses are amounts paid for goods, services, and obligations. Recording both gives you a clearer view of your current position.',
              'Use categories that make sense for your life, such as food, transport, study costs, savings, and flexible spending. Review the categories after a month and adjust them if needed.',
            ],
          },
          {
            title: 'Keep simple records',
            content: [
              'A record can be a notebook or a basic spreadsheet. Write down the date, what the transaction was for, and the amount.',
              'Update records regularly so you do not have to rely on memory. Keep receipts or other evidence for important transactions where practical.',
            ],
          },
        ],
      },
      {
        title: 'Make a workable plan',
        lessons: [
          {
            title: 'Build a monthly budget',
            content: [
              'List expected income, then plan for essential costs and known commitments. Decide what amount is realistic for savings and optional spending after those needs.',
              'A budget is a guide, not a punishment. If actual spending differs from the plan, learn why and make a reasonable adjustment for next month.',
            ],
          },
          {
            title: 'Plan for irregular costs',
            content: [
              'Some expenses happen only a few times a year. Write down likely dates and estimates, then set aside a manageable amount over time if possible.',
              'Planning ahead can reduce the need to make rushed decisions when a bill arrives. Review the plan when your income or responsibilities change.',
            ],
          },
        ],
      },
    ],
  },
  {
    id: 'computer-literacy',
    title: 'Computer Literacy',
    description:
      'Get comfortable with essential computer tasks, files, web searches, and online safety.',
    level: 'Beginner',
    duration: '2 hours',
    image:
      'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1200&q=85',
    objectives: [
      'Describe common computer parts and their roles.',
      'Organise files and folders using clear names.',
      'Use safer habits when browsing and signing in.',
    ],
    modules: [
      {
        title: 'Using a computer',
        lessons: [
          {
            title: 'Hardware and software',
            content: [
              'Hardware is the physical equipment, such as a keyboard, screen, and storage device. Software is the set of programs and instructions that tell the hardware what to do.',
              'Knowing the difference helps you describe a problem. For example, an unresponsive key may be a hardware issue, while an application that closes unexpectedly may need software troubleshooting.',
            ],
          },
          {
            title: 'Files and folders',
            content: [
              'Folders help group related files. Create a small number of clear folders and use descriptive filenames that include a topic or date when useful.',
              'Save important work regularly and learn where your device stores downloads. Before deleting files, check that you have another copy if you may need them.',
            ],
          },
        ],
      },
      {
        title: 'Working online',
        lessons: [
          {
            title: 'Search and evaluate information',
            content: [
              'Use a specific search phrase and check the source, date, and evidence behind a result. Important facts should be confirmed with more than one trustworthy source.',
              'Be cautious of headlines that create urgency or ask you to share personal information. A familiar logo does not guarantee a message is genuine.',
            ],
          },
          {
            title: 'Protect your accounts',
            content: [
              'Use long, unique passwords and enable an additional sign-in step when a service offers it. Do not share one-time codes with people who request them.',
              'Sign out of shared devices and avoid entering private information on pages you cannot verify. If something feels suspicious, pause and check through an official channel.',
            ],
          },
        ],
      },
    ],
  },
  {
    id: 'communication-skills',
    title: 'Communication Skills',
    description:
      'Build practical habits for clear writing, active listening, and constructive conversations.',
    level: 'Beginner',
    duration: '1 hour',
    image:
      'https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=1200&q=85',
    objectives: [
      'Organise a message around its purpose and audience.',
      'Use active listening to understand another person.',
      'Give feedback that is specific and respectful.',
    ],
    modules: [
      {
        title: 'Clear messages',
        lessons: [
          {
            title: 'Know your audience',
            content: [
              'Before speaking or writing, decide what the other person needs to know and what you want them to do or understand.',
              'Use familiar words, group related points, and provide context. A short message can still be complete when it answers the important questions.',
            ],
          },
          {
            title: 'Listen actively',
            content: [
              'Give the speaker your attention and avoid preparing a reply while they are still explaining. Ask a question when a detail is unclear.',
              'Summarise the main point in your own words. This gives the speaker a chance to confirm or correct your understanding.',
            ],
          },
        ],
      },
      {
        title: 'Working with others',
        lessons: [
          {
            title: 'Give useful feedback',
            content: [
              'Focus feedback on a specific action or result rather than judging a person. Explain what worked, what could change, and why the change may help.',
              'Choose a respectful time and invite a response. Feedback is a conversation, not a verdict.',
            ],
          },
          {
            title: 'Handle misunderstandings',
            content: [
              'Pause before reacting to a message that seems upsetting. Ask what the other person meant instead of assuming their intention.',
              'State your own understanding calmly and agree on a clear next step. Good communication aims to solve the problem, not to win an argument.',
            ],
          },
        ],
      },
    ],
  },
  {
    id: 'introduction-programming',
    title: 'Introduction to Programming',
    description:
      'Explore algorithms, variables, decisions, and repetition through beginner-friendly examples.',
    level: 'Beginner',
    duration: '2.5 hours',
    image:
      'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1200&q=85',
    objectives: [
      'Explain an algorithm as a sequence of instructions.',
      'Recognise variables and simple data values.',
      'Describe decisions and loops in a program.',
    ],
    modules: [
      {
        title: 'Thinking like a programmer',
        lessons: [
          {
            title: 'Algorithms and instructions',
            content: [
              'An algorithm is a clear sequence of steps for completing a task. A recipe, for example, describes actions in an order that a person can follow.',
              'A computer needs instructions that are precise. If a step is missing or ambiguous, the program may not produce the result you expect.',
            ],
          },
          {
            title: 'Variables and values',
            content: [
              'A variable is a named place to keep a value that a program can use. The value might be a number, a word, or a yes-or-no choice.',
              'Clear names make code easier to understand. A name such as readingGoal communicates more than a generic name such as x.',
            ],
          },
        ],
      },
      {
        title: 'Making programs respond',
        lessons: [
          {
            title: 'Decisions with conditions',
            content: [
              'A condition lets a program choose between actions. For example, a program might show a message if a task is complete and a different message if it is not.',
              'Write the condition in plain language first. This makes it easier to check that both possible outcomes have a sensible action.',
            ],
          },
          {
            title: 'Repetition with loops',
            content: [
              'A loop repeats a group of instructions. Repetition is useful when the same action must happen for several items or continue until a condition changes.',
              'Every loop needs a clear stopping point. Without one, the program may keep repeating and fail to finish the task.',
            ],
          },
        ],
      },
    ],
  },
]

export default learningCourses
