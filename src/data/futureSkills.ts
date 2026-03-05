export type FutureSkillModule = {
    id: string;
    title: string;
    icon: string;
    color: string;
    description: string;
    difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
    duration: string;
    lessons: {
        id: number;
        title: string;
        content: string;
        keyPoints: string[];
    }[];
    challenge: {
        question: string;
        options: { id: string; text: string; correct: boolean; explanation: string }[];
    };
};

export const futureSkillModules: FutureSkillModule[] = [
    {
        id: 'ai-basics',
        title: 'AI Basics',
        icon: '🤖',
        color: '#6366f1',
        description: 'Understand how AI works, from machine learning to neural networks.',
        difficulty: 'Beginner',
        duration: '20 min',
        lessons: [
            {
                id: 1,
                title: 'What is Artificial Intelligence?',
                content: 'Artificial Intelligence (AI) is the ability of machines to mimic human intelligence — learning from experience, adjusting to new inputs, and performing tasks that typically require human thinking.\n\nThink of AI like teaching a computer to think! Just as you learn from examples in school, AI learns from data. When you show an AI millions of cat photos, it learns to recognize cats — not because someone programmed "what a cat looks like" but because it found patterns on its own.\n\nThere are different levels of AI:\n• **Narrow AI**: Good at one specific task (like Siri, Google Search, or Netflix recommendations)\n• **General AI**: Could do any intellectual task a human can (this doesn\'t exist yet!)\n• **Super AI**: Surpasses human intelligence (this is science fiction... for now)',
                keyPoints: ['AI learns from data, not explicit programming', 'Current AI is "narrow" — specialized in specific tasks', 'AI finds patterns that humans might miss']
            },
            {
                id: 2,
                title: 'How Does Machine Learning Work?',
                content: 'Machine Learning (ML) is the most common type of AI today. Instead of programming rules, you give the machine examples and it learns the rules itself!\n\n**Example**: Teaching a spam filter\n• Old way: Program rules like "if email contains \'free money\', mark as spam"\n• ML way: Show the system millions of spam and non-spam emails, and it figures out the patterns itself!\n\nThe three types of Machine Learning:\n1. **Supervised Learning**: Learning with labeled examples (like studying with an answer key)\n2. **Unsupervised Learning**: Finding patterns without labels (like grouping similar things together)\n3. **Reinforcement Learning**: Learning by trial and error (like how you learned to ride a bike)',
                keyPoints: ['ML learns rules from examples instead of being programmed', 'Three types: Supervised, Unsupervised, Reinforcement', 'More data = better learning']
            }
        ],
        challenge: {
            question: 'Which type of AI can currently beat the best human players at chess?',
            options: [
                { id: 'a', text: 'General AI', correct: false, explanation: 'General AI doesn\'t exist yet! Chess-playing AI is Narrow AI — it\'s amazing at chess but can\'t do anything else.' },
                { id: 'b', text: 'Narrow AI', correct: true, explanation: 'Correct! Chess engines like Stockfish and DeepMind\'s AlphaZero are Narrow AI — they\'re superhuman at chess but can\'t make you a sandwich.' },
                { id: 'c', text: 'Super AI', correct: false, explanation: 'Super AI is theoretical and doesn\'t exist yet. Current chess AI is Narrow AI.' },
                { id: 'd', text: 'AI can\'t beat humans at chess', correct: false, explanation: 'AI has been beating chess grandmasters since IBM\'s Deep Blue beat Kasparov in 1997!' }
            ]
        }
    },
    {
        id: 'entrepreneurship',
        title: 'Entrepreneurship',
        icon: '💡',
        color: '#f59e0b',
        description: 'Learn the fundamentals of starting and growing a business.',
        difficulty: 'Intermediate',
        duration: '25 min',
        lessons: [
            {
                id: 1,
                title: 'The Entrepreneurial Mindset',
                content: 'Entrepreneurship isn\'t just about starting a business — it\'s a way of thinking. Entrepreneurs see problems as opportunities and take action to create solutions.\n\n**Key traits of successful entrepreneurs:**\n• **Curiosity**: Always asking "Why?" and "What if?"\n• **Resilience**: Getting back up after failures (most successful entrepreneurs failed multiple times!)\n• **Action-oriented**: Starting with what they have instead of waiting for perfect conditions\n• **Customer-focused**: Building solutions people actually want\n\n**Famous Example**: When 13-year-old Moziah Bridges couldn\'t find stylish bow ties, he didn\'t just complain — he started Mo\'s Bows, a company that now sells in major department stores!\n\nThe biggest myth about entrepreneurship? You don\'t need a lot of money to start. You need a good idea, the willingness to learn, and the courage to start.',
                keyPoints: ['Entrepreneurship is a mindset, not just a business', 'Failure is part of the journey', 'Start with a problem worth solving']
            },
            {
                id: 2,
                title: 'From Idea to MVP',
                content: 'Every business starts with an idea, but ideas are worthless without execution. Here\'s how to turn an idea into reality:\n\n**Step 1: Identify a Problem**\nThe best businesses solve real problems. Look around you — what frustrates people? What could be better?\n\n**Step 2: Validate Your Idea**\nBefore building anything, talk to potential customers:\n• Would they use this solution?\n• How much would they pay?\n• What exists today that they use instead?\n\n**Step 3: Build an MVP (Minimum Viable Product)**\nAn MVP is the simplest version of your product that solves the core problem. Don\'t try to build everything — build the most important thing first.\n\n**Step 4: Get Feedback and Iterate**\nLaunch your MVP, collect feedback, and improve. This cycle of build → measure → learn is called the Lean Startup method.',
                keyPoints: ['Validate before building', 'MVP = simplest version that solves the problem', 'Build → Measure → Learn cycle']
            }
        ],
        challenge: {
            question: 'What should an entrepreneur do FIRST with a new business idea?',
            options: [
                { id: 'a', text: 'Build the complete product', correct: false, explanation: 'Building the complete product before validation is risky. You might build something no one wants!' },
                { id: 'b', text: 'Validate by talking to potential customers', correct: true, explanation: 'Correct! The #1 reason startups fail is "no market need." Always validate that people actually want your solution before building it.' },
                { id: 'c', text: 'Create a detailed 50-page business plan', correct: false, explanation: 'Long business plans are outdated. Modern entrepreneurs use lean approaches — validate fast, plan iteratively.' },
                { id: 'd', text: 'Seek investment immediately', correct: false, explanation: 'Investors want to see traction and validation, not just ideas. Validate first, then seek funding.' }
            ]
        }
    },
    {
        id: 'financial-literacy',
        title: 'Financial Literacy',
        icon: '💰',
        color: '#10b981',
        description: 'Master the basics of money management and financial planning.',
        difficulty: 'Beginner',
        duration: '20 min',
        lessons: [
            {
                id: 1,
                title: 'Understanding Money and Budgeting',
                content: 'Financial literacy is one of the most important life skills — yet it\'s rarely taught in school! Let\'s fix that.\n\n**The 50/30/20 Rule** (a simple budgeting framework):\n• **50% Needs**: Things you must have (food, housing, transportation)\n• **30% Wants**: Things you enjoy but don\'t need (entertainment, dining out)\n• **20% Savings**: Pay yourself first! (savings, investments, emergency fund)\n\n**Why Saving Matters — The Power of Compound Interest:**\nIf you save ₹1,000/month starting at age 18 with 10% annual returns:\n• At age 30: ₹2.7 lakhs\n• At age 40: ₹7.6 lakhs\n• At age 60: ₹63.5 lakhs!\n\nThe earlier you start, the more time your money has to grow. This is why understanding money early gives you a massive advantage!',
                keyPoints: ['50/30/20 rule for budgeting', 'Compound interest is extremely powerful over time', 'Starting early gives the biggest advantage']
            },
            {
                id: 2,
                title: 'Investing Basics',
                content: 'Investing means putting your money to work so it grows over time. Here are the basic investment options:\n\n**1. Fixed Deposits (FD)**: Low risk, low return. Your money is safe but grows slowly.\n\n**2. Stocks**: You buy a tiny piece of a company. Higher risk but potentially higher returns.\n\n**3. Mutual Funds**: A professional manages a pool of investments for you. Good for beginners!\n\n**4. SIP (Systematic Investment Plan)**: Invest a fixed amount regularly (like ₹500/month). This reduces risk through "rupee cost averaging."\n\n**Key Rules of Investing:**\n• Never invest money you might need soon\n• Diversify — don\'t put all eggs in one basket\n• Think long-term (5+ years minimum for stocks)\n• Understand what you\'re investing in\n• Start small and learn as you go',
                keyPoints: ['Diversify your investments', 'SIP is great for beginners', 'Long-term thinking beats short-term trading']
            }
        ],
        challenge: {
            question: 'If you save ₹500/month with 10% annual compound interest starting at age 15, approximately how much will you have at age 25?',
            options: [
                { id: 'a', text: '₹60,000', correct: false, explanation: '₹60,000 would be if you just saved without interest. Compound interest makes your money grow much more!' },
                { id: 'b', text: '₹1,02,000', correct: true, explanation: 'Correct! With compound interest, your ₹60,000 in savings grows to about ₹1,02,000. That\'s ₹42,000 in free money from interest alone!' },
                { id: 'c', text: '₹6,00,000', correct: false, explanation: 'That would be amazing but unrealistic at 10% interest with ₹500/month in just 10 years.' },
                { id: 'd', text: '₹50,000', correct: false, explanation: 'This is less than what you\'d save without any interest! ₹500 × 12 × 10 = ₹60,000 minimum.' }
            ]
        }
    },
    {
        id: 'coding-fundamentals',
        title: 'Coding Fundamentals',
        icon: '💻',
        color: '#8b5cf6',
        description: 'Learn the building blocks of programming and computational thinking.',
        difficulty: 'Beginner',
        duration: '25 min',
        lessons: [
            {
                id: 1,
                title: 'What is Programming?',
                content: 'Programming is giving instructions to a computer to solve problems. Think of it like writing a very specific recipe — computers follow your instructions exactly, step by step.\n\n**Why Learn to Code?**\n• It\'s the language of the future — every industry uses technology\n• Develops logical and structured thinking\n• Turns your ideas into real products\n• High-demand career skill globally\n\n**Basic Concepts Every Programmer Needs:**\n\n1. **Variables**: Storage boxes for data (like x = 5, name = "Aman")\n2. **Conditions**: Making decisions (if-else statements)\n3. **Loops**: Repeating actions (for and while loops)\n4. **Functions**: Reusable blocks of code\n5. **Data Structures**: Organizing data efficiently\n\n**Example in Python:**\n```\nname = "Student"\nif age >= 18:\n    print("You can vote!")\nelse:\n    print("Almost there!")\n```',
                keyPoints: ['Programming = giving precise instructions to computers', '5 core concepts: Variables, Conditions, Loops, Functions, Data Structures', 'Python is great for beginners']
            },
            {
                id: 2,
                title: 'Computational Thinking',
                content: 'Before writing code, you need to think like a programmer. This is called Computational Thinking:\n\n**1. Decomposition**: Break big problems into smaller ones\nExample: "Make a game" → Design characters → Create levels → Add scoring → Build UI\n\n**2. Pattern Recognition**: Find similarities and patterns\nExample: All social media apps have: profiles, posts, likes, comments → there\'s a pattern!\n\n**3. Abstraction**: Focus on what\'s important, ignore the rest\nExample: A map abstracts the real world — it shows roads but not every tree\n\n**4. Algorithm Design**: Create step-by-step solutions\nExample: How to make tea:\n1. Boil water\n2. Add tea leaves\n3. Add sugar\n4. Strain and serve\n\nThese four skills are useful not just in coding, but in every aspect of life! Scientists, doctors, and entrepreneurs all use computational thinking.',
                keyPoints: ['Decomposition: break problems into parts', 'Pattern recognition: find similarities', 'Abstraction: focus on what matters', 'Algorithms: step-by-step solutions']
            }
        ],
        challenge: {
            question: 'What is a "variable" in programming?',
            options: [
                { id: 'a', text: 'A type of computer virus', correct: false, explanation: 'Variables have nothing to do with viruses! They\'re fundamental building blocks of all programs.' },
                { id: 'b', text: 'A named container that stores data', correct: true, explanation: 'Correct! A variable is like a labeled box where you store information. For example, score = 100 stores the number 100 in a box labeled "score."' },
                { id: 'c', text: 'A programming language', correct: false, explanation: 'Variables exist in ALL programming languages. They\'re not a language themselves.' },
                { id: 'd', text: 'A type of computer hardware', correct: false, explanation: 'Variables are software concepts, not hardware components.' }
            ]
        }
    },
    {
        id: 'communication-skills',
        title: 'Communication Skills',
        icon: '🎤',
        color: '#06b6d4',
        description: 'Master the art of effective speaking, writing, and listening.',
        difficulty: 'Beginner',
        duration: '20 min',
        lessons: [
            {
                id: 1,
                title: 'The Power of Effective Communication',
                content: 'Communication is the #1 skill employers look for. Whether you become a doctor, engineer, or entrepreneur — your success depends on how well you communicate.\n\n**The 7 Cs of Communication:**\n1. **Clear**: Say exactly what you mean\n2. **Concise**: Use fewer words for greater impact\n3. **Concrete**: Give specific details, not vague statements\n4. **Correct**: Check facts and grammar\n5. **Coherent**: Keep ideas logically connected\n6. **Complete**: Include all necessary information\n7. **Courteous**: Be respectful and considerate\n\n**The 55-38-7 Rule** (Mehrabian\'s research):\n• 55% of communication is body language\n• 38% is tone of voice\n• Only 7% is the actual words!\n\nThis is why HOW you say something matters more than WHAT you say.',
                keyPoints: ['Communication is the #1 employability skill', 'Body language matters more than words', 'Follow the 7 Cs for effective communication']
            },
            {
                id: 2,
                title: 'Public Speaking Without Fear',
                content: 'Fear of public speaking (glossophobia) affects 75% of people! Here\'s how to overcome it:\n\n**Preparation is Everything:**\n• Know your material well\n• Practice out loud at least 3 times\n• Record yourself and watch it back\n• Know your first 30 seconds by heart (that\'s when nervousness peaks)\n\n**During the Speech:**\n• Start with a story, question, or surprising fact\n• Make eye contact with different parts of the audience\n• Pause for emphasis — silence is powerful!\n• Use gestures naturally\n• Speak slower than you think you should\n\n**Handling Nervousness:**\n• Deep breathing before speaking (4-7-8 technique)\n• Reframe anxiety as excitement (same physical sensation!)\n• Focus on helping the audience, not on being perfect\n• Remember: the audience wants you to succeed!\n\n**Pro Tip**: The best speakers aren\'t born that way — they practice. Every single TED Talk is rehearsed 50+ times!',
                keyPoints: ['Preparation eliminates 90% of nervousness', 'Start with a hook: story, question, or surprising fact', 'Practice is the secret of great speakers']
            }
        ],
        challenge: {
            question: 'According to research, what percentage of communication is conveyed through body language?',
            options: [
                { id: 'a', text: '7%', correct: false, explanation: '7% is the contribution of actual words! Body language contributes much more than the words we choose.' },
                { id: 'b', text: '55%', correct: true, explanation: 'Correct! Albert Mehrabian\'s research shows 55% of communication is body language, 38% is tone, and only 7% is words.' },
                { id: 'c', text: '38%', correct: false, explanation: '38% is the tone of voice contribution. Body language is even more impactful at 55%!' },
                { id: 'd', text: '90%', correct: false, explanation: 'While non-verbal communication is dominant (93% combined), body language alone accounts for about 55%.' }
            ]
        }
    },
    {
        id: 'problem-solving',
        title: 'Problem Solving',
        icon: '🧩',
        color: '#ef4444',
        description: 'Develop structured approaches to tackle any challenge.',
        difficulty: 'Intermediate',
        duration: '22 min',
        lessons: [
            {
                id: 1,
                title: 'The Problem-Solving Framework',
                content: 'Great problem solvers don\'t just "figure things out" — they follow a structured process:\n\n**The 5-Step Problem-Solving Framework:**\n\n1. **Define the Problem**: What exactly is wrong? (Most people skip this and jump to solutions!)\n   Example: "Students score low in math" vs "Students lack foundational concepts from class 5-6 that later topics build upon"\n\n2. **Gather Information**: What do you know? What don\'t you know? What assumptions are you making?\n\n3. **Generate Solutions**: Brainstorm multiple options (aim for at least 5 ideas before evaluating)\n\n4. **Evaluate and Choose**: Use criteria like feasibility, impact, cost, and time\n\n5. **Implement and Review**: Execute your solution and measure results\n\n**Common Mistake**: \"Solution jumping\" — immediately trying to fix something without understanding the root cause. This is like taking medicine without knowing what disease you have!',
                keyPoints: ['Define the problem before solving it', 'Generate multiple solutions before choosing', 'Avoid "solution jumping" — understand the root cause first']
            },
            {
                id: 2,
                title: 'Creative Problem-Solving Techniques',
                content: 'Sometimes standard approaches don\'t work. Here are powerful creative techniques:\n\n**1. First Principles Thinking** (used by Elon Musk)\nBreak the problem down to its most fundamental truths, then build up from there.\nExample: "Rockets are too expensive" → What are rockets made of? → Raw materials cost only 2% of the rocket price → Build your own rockets!\n\n**2. Inversion Thinking**\nInstead of asking "How do I succeed?", ask "How would I guarantee failure?" Then avoid those things.\n\n**3. The 5 Whys**\nKeep asking "Why?" until you reach the root cause.\n"The machine stopped" → Why? "Fuse blew" → Why? "Overloaded" → Why? "Bearing not lubricated" → Why? "Pump not working" → Why? "Pump shaft worn out" → ROOT CAUSE!\n\n**4. Constraints as Creativity**\nWhen you have limited resources, you often find more creative solutions. Some of the best companies started in garages with no money!',
                keyPoints: ['First principles: question everything', 'Inversion: think about what would cause failure', 'The 5 Whys: dig to the root cause', 'Constraints fuel creativity']
            }
        ],
        challenge: {
            question: 'What is "solution jumping" and why is it a problem?',
            options: [
                { id: 'a', text: 'Trying multiple solutions quickly — it\'s actually a good thing', correct: false, explanation: 'Trying solutions without understanding the problem wastes time and might make things worse!' },
                { id: 'b', text: 'Trying to fix something without understanding the root cause', correct: true, explanation: 'Correct! Solution jumping means jumping to solutions before properly defining the problem. It\'s like a doctor prescribing medicine before diagnosing the illness.' },
                { id: 'c', text: 'A technique for rapid problem solving', correct: false, explanation: 'Solution jumping isn\'t a technique — it\'s a common mistake that leads to ineffective solutions.' },
                { id: 'd', text: 'Switching between different software tools', correct: false, explanation: 'Solution jumping is about the thinking process, not tools. It means acting before understanding.' }
            ]
        }
    }
];
