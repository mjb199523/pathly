export type SkillQuestion = {
    id: number;
    question: string;
    options: { id: string; text: string; score: number }[];
};

export type SkillCategory = {
    id: string;
    name: string;
    icon: string;
    color: string;
    description: string;
    questions: SkillQuestion[];
};

export const skillCategories: SkillCategory[] = [
    {
        id: 'logical-reasoning',
        name: 'Logical Reasoning',
        icon: '🧠',
        color: '#6366f1',
        description: 'Test your ability to analyze problems and find patterns.',
        questions: [
            { id: 1, question: 'If all cats are animals, and some animals are pets, which statement must be true?', options: [{ id: 'a', text: 'All cats are pets', score: 0 }, { id: 'b', text: 'Some pets might be cats', score: 10 }, { id: 'c', text: 'No cats are pets', score: 0 }, { id: 'd', text: 'All pets are cats', score: 0 }] },
            { id: 2, question: 'What comes next in the pattern: 2, 6, 18, 54, ?', options: [{ id: 'a', text: '108', score: 0 }, { id: 'b', text: '162', score: 10 }, { id: 'c', text: '72', score: 0 }, { id: 'd', text: '216', score: 0 }] },
            { id: 3, question: 'A clock shows 3:15. What is the angle between the hour and minute hands?', options: [{ id: 'a', text: '0°', score: 0 }, { id: 'b', text: '7.5°', score: 10 }, { id: 'c', text: '15°', score: 5 }, { id: 'd', text: '90°', score: 0 }] },
            { id: 4, question: 'If it takes 5 machines 5 minutes to make 5 widgets, how long would it take 100 machines to make 100 widgets?', options: [{ id: 'a', text: '100 minutes', score: 0 }, { id: 'b', text: '5 minutes', score: 10 }, { id: 'c', text: '50 minutes', score: 0 }, { id: 'd', text: '1 minute', score: 0 }] },
            { id: 5, question: 'Which number does not belong: 2, 3, 5, 7, 9, 11, 13?', options: [{ id: 'a', text: '2', score: 0 }, { id: 'b', text: '9', score: 10 }, { id: 'c', text: '7', score: 0 }, { id: 'd', text: '13', score: 0 }] },
            { id: 6, question: 'If APPLE = 50, BANANA = 42, what could CHERRY = ?', options: [{ id: 'a', text: '63', score: 10 }, { id: 'b', text: '55', score: 0 }, { id: 'c', text: '48', score: 5 }, { id: 'd', text: '72', score: 0 }] },
            { id: 7, question: 'A farmer has 17 sheep. All but 9 die. How many are left?', options: [{ id: 'a', text: '8', score: 0 }, { id: 'b', text: '9', score: 10 }, { id: 'c', text: '17', score: 0 }, { id: 'd', text: '0', score: 0 }] },
            { id: 8, question: 'If you rearrange "CIFAIPC", you get the name of a(n):', options: [{ id: 'a', text: 'Country', score: 0 }, { id: 'b', text: 'Ocean', score: 10 }, { id: 'c', text: 'Animal', score: 0 }, { id: 'd', text: 'City', score: 0 }] },
            { id: 9, question: 'Three friends share a bill of ₹300 equally. If one friend gets ₹10 back, how much did each actually pay?', options: [{ id: 'a', text: '₹100', score: 5 }, { id: 'b', text: '₹96.67', score: 10 }, { id: 'c', text: '₹90', score: 0 }, { id: 'd', text: '₹110', score: 0 }] },
            { id: 10, question: 'If the day after tomorrow is Wednesday, what day was it yesterday?', options: [{ id: 'a', text: 'Sunday', score: 10 }, { id: 'b', text: 'Monday', score: 0 }, { id: 'c', text: 'Saturday', score: 0 }, { id: 'd', text: 'Tuesday', score: 0 }] }
        ]
    },
    {
        id: 'creativity',
        name: 'Creativity',
        icon: '🎨',
        color: '#ec4899',
        description: 'Explore your creative thinking and out-of-the-box ideas.',
        questions: [
            { id: 1, question: 'Which approach is most creative for solving traffic congestion?', options: [{ id: 'a', text: 'Building more roads', score: 3 }, { id: 'b', text: 'Flying cars and underground tunnels', score: 7 }, { id: 'c', text: 'Redesigning cities so people live closer to work', score: 10 }, { id: 'd', text: 'More traffic signals', score: 1 }] },
            { id: 2, question: 'How would you use a paperclip in an unusual way?', options: [{ id: 'a', text: 'Clip papers together', score: 1 }, { id: 'b', text: 'Use it as a tiny sculpture material', score: 10 }, { id: 'c', text: 'Throw it away', score: 0 }, { id: 'd', text: 'Put it in a drawer', score: 0 }] },
            { id: 3, question: 'What is the best way to learn a new language?', options: [{ id: 'a', text: 'Read a textbook', score: 3 }, { id: 'b', text: 'Immerse yourself in the culture and create stories', score: 10 }, { id: 'c', text: 'Use flashcards only', score: 5 }, { id: 'd', text: 'Memorize grammar rules', score: 2 }] },
            { id: 4, question: 'If you could combine two animals to create a new one, which combination would be most useful?', options: [{ id: 'a', text: 'Dog + Fish (underwater rescue)', score: 10 }, { id: 'b', text: 'Cat + Cat (same cat)', score: 0 }, { id: 'c', text: 'Elephant + Mouse (contradictory)', score: 5 }, { id: 'd', text: 'Bird + Bird (same bird)', score: 0 }] },
            { id: 5, question: 'Your school\'s art exhibition starts tomorrow but all paint is missing. What do you do?', options: [{ id: 'a', text: 'Cancel the exhibition', score: 0 }, { id: 'b', text: 'Create art from found materials, nature, and digital mediums', score: 10 }, { id: 'c', text: 'Wait for new paint', score: 1 }, { id: 'd', text: 'Show only old artwork', score: 3 }] },
            { id: 6, question: 'What makes a story truly creative?', options: [{ id: 'a', text: 'Long descriptions', score: 2 }, { id: 'b', text: 'Unexpected twists that challenge readers\' assumptions', score: 10 }, { id: 'c', text: 'Following a standard template', score: 1 }, { id: 'd', text: 'Using big words', score: 0 }] },
            { id: 7, question: 'You\'re designing a school of the future. What\'s the most innovative feature?', options: [{ id: 'a', text: 'More classrooms', score: 1 }, { id: 'b', text: 'AI-personalized learning paths with VR field trips', score: 10 }, { id: 'c', text: 'Longer school hours', score: 0 }, { id: 'd', text: 'Stricter rules', score: 0 }] },
            { id: 8, question: 'How would you explain the internet to someone from the 1800s?', options: [{ id: 'a', text: 'It\'s like a library', score: 5 }, { id: 'b', text: 'Imagine every person, book, and idea connected by invisible threads of light', score: 10 }, { id: 'c', text: 'It\'s a computer thing', score: 1 }, { id: 'd', text: 'You wouldn\'t understand', score: 0 }] },
            { id: 9, question: 'Which activity best develops creativity?', options: [{ id: 'a', text: 'Following instructions perfectly', score: 2 }, { id: 'b', text: 'Experimenting with combining unrelated ideas', score: 10 }, { id: 'c', text: 'Copying expert work', score: 3 }, { id: 'd', text: 'Memorizing facts', score: 1 }] },
            { id: 10, question: 'If you could invent one thing to help students, what would be most impactful?', options: [{ id: 'a', text: 'A homework machine', score: 3 }, { id: 'b', text: 'A device that converts learning into experiences you can feel', score: 10 }, { id: 'c', text: 'Faster exam results', score: 2 }, { id: 'd', text: 'Bigger textbooks', score: 0 }] }
        ]
    },
    {
        id: 'leadership',
        name: 'Leadership',
        icon: '👑',
        color: '#f59e0b',
        description: 'Assess your ability to lead, inspire, and manage teams.',
        questions: [
            { id: 1, question: 'Your team disagrees on a project direction. What do you do?', options: [{ id: 'a', text: 'Decide yourself since you\'re the leader', score: 3 }, { id: 'b', text: 'Listen to all perspectives, then build consensus', score: 10 }, { id: 'c', text: 'Go with the majority vote without discussion', score: 5 }, { id: 'd', text: 'Avoid the conflict', score: 0 }] },
            { id: 2, question: 'A team member is underperforming. How do you handle it?', options: [{ id: 'a', text: 'Remove them from the team', score: 1 }, { id: 'b', text: 'Understand their challenges and support their growth', score: 10 }, { id: 'c', text: 'Ignore it and hope it improves', score: 0 }, { id: 'd', text: 'Publicly criticize them', score: 0 }] },
            { id: 3, question: 'You made a mistake that affected the whole team\'s project. What do you do?', options: [{ id: 'a', text: 'Blame external factors', score: 0 }, { id: 'b', text: 'Own the mistake, fix it, and share learnings', score: 10 }, { id: 'c', text: 'Stay quiet and fix it secretly', score: 3 }, { id: 'd', text: 'Blame a team member', score: 0 }] },
            { id: 4, question: 'How do you motivate a team during a difficult project?', options: [{ id: 'a', text: 'Threaten consequences for poor performance', score: 0 }, { id: 'b', text: 'Celebrate small wins and show how work connects to the bigger goal', score: 10 }, { id: 'c', text: 'Just push harder', score: 2 }, { id: 'd', text: 'Offer only monetary rewards', score: 4 }] },
            { id: 5, question: 'A great idea comes from the newest team member. What do you do?', options: [{ id: 'a', text: 'Take credit since you\'re the leader', score: 0 }, { id: 'b', text: 'Publicly praise them and champion their idea', score: 10 }, { id: 'c', text: 'Modify the idea and present it as yours', score: 0 }, { id: 'd', text: 'Ignore it — they\'re too new', score: 0 }] },
            { id: 6, question: 'Two team members are in a personal conflict. How do you intervene?', options: [{ id: 'a', text: 'Tell them to figure it out', score: 2 }, { id: 'b', text: 'Meet each separately, then mediate together with ground rules', score: 10 }, { id: 'c', text: 'Take one person\'s side', score: 0 }, { id: 'd', text: 'Transfer one of them', score: 3 }] },
            { id: 7, question: 'What\'s the most important quality of a good leader?', options: [{ id: 'a', text: 'Being the smartest person', score: 3 }, { id: 'b', text: 'Empowering others to do their best work', score: 10 }, { id: 'c', text: 'Having strict control', score: 2 }, { id: 'd', text: 'Making all decisions quickly', score: 4 }] },
            { id: 8, question: 'Your team missed a deadline. What\'s your response?', options: [{ id: 'a', text: 'Punish the team', score: 0 }, { id: 'b', text: 'Analyze what went wrong, adjust the plan, and prevent recurrence', score: 10 }, { id: 'c', text: 'Make excuses to management', score: 1 }, { id: 'd', text: 'Work overtime to catch up without addressing the root cause', score: 4 }] },
            { id: 9, question: 'How do you handle delegating tasks?', options: [{ id: 'a', text: 'Do everything yourself', score: 0 }, { id: 'b', text: 'Match tasks to strengths and provide clear expectations', score: 10 }, { id: 'c', text: 'Give tasks randomly', score: 2 }, { id: 'd', text: 'Only delegate boring tasks', score: 1 }] },
            { id: 10, question: 'What would you do if you realized your leadership style isn\'t working?', options: [{ id: 'a', text: 'Stick with it anyway', score: 0 }, { id: 'b', text: 'Seek feedback, learn from other leaders, and adapt', score: 10 }, { id: 'c', text: 'Blame the team for not adapting', score: 0 }, { id: 'd', text: 'Step down immediately', score: 2 }] }
        ]
    },
    {
        id: 'communication',
        name: 'Communication',
        icon: '💬',
        color: '#06b6d4',
        description: 'Evaluate your ability to express ideas and listen effectively.',
        questions: [
            { id: 1, question: 'What is the most important part of communication?', options: [{ id: 'a', text: 'Speaking loudly', score: 0 }, { id: 'b', text: 'Active listening and understanding the audience', score: 10 }, { id: 'c', text: 'Using complex vocabulary', score: 2 }, { id: 'd', text: 'Talking a lot', score: 0 }] },
            { id: 2, question: 'You need to present a complex topic to a young audience. What approach works best?', options: [{ id: 'a', text: 'Use technical jargon to sound professional', score: 0 }, { id: 'b', text: 'Use stories, analogies, and simple examples', score: 10 }, { id: 'c', text: 'Read from a script', score: 2 }, { id: 'd', text: 'Skip the difficult parts', score: 1 }] },
            { id: 3, question: 'During a debate, someone makes a strong opposing argument. What do you do?', options: [{ id: 'a', text: 'Interrupt and argue louder', score: 0 }, { id: 'b', text: 'Acknowledge their point, then present your counter-argument respectfully', score: 10 }, { id: 'c', text: 'Attack their character', score: 0 }, { id: 'd', text: 'Give up on your point', score: 1 }] },
            { id: 4, question: 'How do you handle miscommunication in a group project?', options: [{ id: 'a', text: 'Blame the person who misunderstood', score: 0 }, { id: 'b', text: 'Clarify expectations and set up regular check-ins', score: 10 }, { id: 'c', text: 'Just redo the work yourself', score: 3 }, { id: 'd', text: 'Send a long angry email', score: 0 }] },
            { id: 5, question: 'What makes written communication effective?', options: [{ id: 'a', text: 'Long detailed paragraphs', score: 2 }, { id: 'b', text: 'Clear structure, concise language, and purposeful formatting', score: 10 }, { id: 'c', text: 'Lots of emojis', score: 1 }, { id: 'd', text: 'Using all capital letters for emphasis', score: 0 }] },
            { id: 6, question: 'A colleague shares a personal problem during work. How do you respond?', options: [{ id: 'a', text: 'Tell them to focus on work', score: 1 }, { id: 'b', text: 'Listen empathetically and offer support while respecting boundaries', score: 10 }, { id: 'c', text: 'Share their problem with others', score: 0 }, { id: 'd', text: 'Compare it to your own problems', score: 2 }] },
            { id: 7, question: 'You receive negative feedback on your work. How do you respond?', options: [{ id: 'a', text: 'Get defensive and argue', score: 0 }, { id: 'b', text: 'Thank them, reflect on the feedback, and ask for specific improvements', score: 10 }, { id: 'c', text: 'Ignore it completely', score: 1 }, { id: 'd', text: 'Take it personally and feel bad', score: 2 }] },
            { id: 8, question: 'How do you persuade someone who disagrees with you?', options: [{ id: 'a', text: 'Repeat your point louder', score: 0 }, { id: 'b', text: 'Understand their perspective first, then find common ground', score: 10 }, { id: 'c', text: 'Use guilt or pressure', score: 0 }, { id: 'd', text: 'Just agree with them', score: 1 }] },
            { id: 9, question: 'What\'s the best approach to asking for help?', options: [{ id: 'a', text: 'Demand help immediately', score: 0 }, { id: 'b', text: 'Be specific about what you need and show what you\'ve already tried', score: 10 }, { id: 'c', text: 'Never ask for help — figure it out alone', score: 1 }, { id: 'd', text: 'Ask everyone at once', score: 2 }] },
            { id: 10, question: 'In a virtual meeting, how do you ensure everyone participates?', options: [{ id: 'a', text: 'Let the most vocal people dominate', score: 0 }, { id: 'b', text: 'Actively invite input from quieter members and use structured discussion', score: 10 }, { id: 'c', text: 'Make participation mandatory with penalties', score: 2 }, { id: 'd', text: 'Keep the meeting short regardless of agenda', score: 3 }] }
        ]
    },
    {
        id: 'analytical-thinking',
        name: 'Analytical Thinking',
        icon: '📊',
        color: '#8b5cf6',
        description: 'Measure your ability to break down problems and analyze data.',
        questions: [
            { id: 1, question: 'A school\'s test scores dropped by 20%. What\'s the best first step to understand why?', options: [{ id: 'a', text: 'Blame the teachers', score: 0 }, { id: 'b', text: 'Analyze which subjects and demographics are most affected', score: 10 }, { id: 'c', text: 'Make tests easier', score: 1 }, { id: 'd', text: 'Ignore it — scores fluctuate naturally', score: 0 }] },
            { id: 2, question: 'You notice your phone battery drains faster on some days. How would you investigate?', options: [{ id: 'a', text: 'Buy a new phone', score: 0 }, { id: 'b', text: 'Track usage patterns, apps running, and environmental factors systematically', score: 10 }, { id: 'c', text: 'Blame the phone brand', score: 0 }, { id: 'd', text: 'Just charge it more often', score: 2 }] },
            { id: 3, question: 'An experiment gives unexpected results. What does an analytical thinker do?', options: [{ id: 'a', text: 'Discard the results', score: 0 }, { id: 'b', text: 'Question assumptions, check methodology, and look for confounding variables', score: 10 }, { id: 'c', text: 'Accept the results without questioning', score: 2 }, { id: 'd', text: 'Change the experiment to get expected results', score: 0 }] },
            { id: 4, question: 'A chart shows sales increased when marketing budget was cut. What conclusion is most analytical?', options: [{ id: 'a', text: 'Cut more marketing budget next time', score: 2 }, { id: 'b', text: 'Correlation doesn\'t mean causation — investigate other factors', score: 10 }, { id: 'c', text: 'Marketing is useless', score: 0 }, { id: 'd', text: 'The chart must be wrong', score: 1 }] },
            { id: 5, question: 'You have conflicting data from two reliable sources. What do you do?', options: [{ id: 'a', text: 'Pick the one that supports your view', score: 0 }, { id: 'b', text: 'Investigate methodology differences and find the root of the discrepancy', score: 10 }, { id: 'c', text: 'Average the two results', score: 4 }, { id: 'd', text: 'Ignore both sources', score: 0 }] },
            { id: 6, question: 'How would you decide between two equally good solutions to a problem?', options: [{ id: 'a', text: 'Flip a coin', score: 1 }, { id: 'b', text: 'Create evaluation criteria and score each solution against them', score: 10 }, { id: 'c', text: 'Go with your gut feeling', score: 4 }, { id: 'd', text: 'Ask someone else to decide', score: 2 }] },
            { id: 7, question: 'What\'s the biggest risk when analyzing data?', options: [{ id: 'a', text: 'Having too much data', score: 3 }, { id: 'b', text: 'Confirmation bias — only seeing what you want to see', score: 10 }, { id: 'c', text: 'Using computers for analysis', score: 0 }, { id: 'd', text: 'Taking too long', score: 2 }] },
            { id: 8, question: 'A complex problem seems overwhelming. What\'s the best approach?', options: [{ id: 'a', text: 'Avoid it until it becomes simpler', score: 0 }, { id: 'b', text: 'Break it into smaller, manageable sub-problems', score: 10 }, { id: 'c', text: 'Try to solve everything at once', score: 2 }, { id: 'd', text: 'Ask someone smarter to solve it', score: 3 }] },
            { id: 9, question: 'How do you verify if a solution actually works?', options: [{ id: 'a', text: 'If it feels right, it works', score: 1 }, { id: 'b', text: 'Test it against multiple scenarios including edge cases', score: 10 }, { id: 'c', text: 'Ask friends if they agree', score: 2 }, { id: 'd', text: 'Only test the expected case', score: 3 }] },
            { id: 10, question: 'What\'s the most important analytical skill?', options: [{ id: 'a', text: 'Memorizing formulas', score: 1 }, { id: 'b', text: 'Asking the right questions about the problem', score: 10 }, { id: 'c', text: 'Being fast at calculations', score: 3 }, { id: 'd', text: 'Having access to the best tools', score: 2 }] }
        ]
    }
];

export function getCareerSuggestions(scores: Record<string, number>): string[] {
    const suggestions: { career: string; score: number }[] = [];

    const lr = scores['logical-reasoning'] || 0;
    const cr = scores['creativity'] || 0;
    const ld = scores['leadership'] || 0;
    const cm = scores['communication'] || 0;
    const at = scores['analytical-thinking'] || 0;

    suggestions.push({ career: 'Software Developer', score: lr * 0.3 + at * 0.3 + cr * 0.2 + cm * 0.1 + ld * 0.1 });
    suggestions.push({ career: 'Data Scientist', score: at * 0.35 + lr * 0.3 + cr * 0.15 + cm * 0.1 + ld * 0.1 });
    suggestions.push({ career: 'Doctor', score: at * 0.25 + lr * 0.2 + cm * 0.25 + ld * 0.15 + cr * 0.15 });
    suggestions.push({ career: 'IAS Officer', score: ld * 0.3 + cm * 0.25 + at * 0.2 + lr * 0.15 + cr * 0.1 });
    suggestions.push({ career: 'Entrepreneur', score: cr * 0.25 + ld * 0.25 + cm * 0.2 + at * 0.15 + lr * 0.15 });
    suggestions.push({ career: 'Scientist', score: lr * 0.3 + at * 0.3 + cr * 0.2 + cm * 0.1 + ld * 0.1 });
    suggestions.push({ career: 'Product Manager', score: cm * 0.25 + ld * 0.25 + cr * 0.2 + at * 0.2 + lr * 0.1 });
    suggestions.push({ career: 'UX Designer', score: cr * 0.35 + cm * 0.25 + at * 0.2 + ld * 0.1 + lr * 0.1 });
    suggestions.push({ career: 'Journalist', score: cm * 0.35 + cr * 0.25 + at * 0.2 + lr * 0.1 + ld * 0.1 });
    suggestions.push({ career: 'Teacher', score: cm * 0.3 + ld * 0.25 + cr * 0.2 + at * 0.15 + lr * 0.1 });

    suggestions.sort((a, b) => b.score - a.score);
    return suggestions.slice(0, 3).map(s => s.career);
}
