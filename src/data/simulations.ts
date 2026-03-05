export type SimulationStep = {
    id: number;
    scenario: string;
    options: {
        id: string;
        text: string;
        scores: {
            problem_solving: number;
            decision_making: number;
            empathy: number;
            logic: number;
        };
        feedback: string;
    }[];
};

export type CareerSimulation = {
    id: string;
    career: string;
    icon: string;
    color: string;
    description: string;
    difficulty: 'Easy' | 'Medium' | 'Hard';
    duration: string;
    steps: SimulationStep[];
};

export const careerSimulations: CareerSimulation[] = [
    {
        id: 'doctor',
        career: 'Doctor',
        icon: '🩺',
        color: '#ef4444',
        description: 'Experience life-or-death medical decisions in a hospital emergency room.',
        difficulty: 'Hard',
        duration: '15 min',
        steps: [
            {
                id: 1,
                scenario: 'A 55-year-old patient arrives at the ER with severe chest pain and difficulty breathing. Their blood pressure is elevated and they appear distressed. What is your first action?',
                options: [
                    {
                        id: 'a',
                        text: 'Order an ECG immediately and check vital signs',
                        scores: { problem_solving: 9, decision_making: 9, empathy: 7, logic: 10 },
                        feedback: 'Excellent! Ordering an ECG is the correct first step for chest pain. It helps identify cardiac issues quickly and follows standard emergency protocols.'
                    },
                    {
                        id: 'b',
                        text: 'Give pain medication right away to ease suffering',
                        scores: { problem_solving: 4, decision_making: 3, empathy: 9, logic: 3 },
                        feedback: 'While empathetic, giving medication before diagnosis could mask symptoms and delay critical treatment. Always diagnose first.'
                    },
                    {
                        id: 'c',
                        text: 'Call a specialist and wait for their arrival',
                        scores: { problem_solving: 5, decision_making: 4, empathy: 5, logic: 5 },
                        feedback: 'Calling a specialist may be needed later, but waiting without initial assessment wastes precious time in an emergency.'
                    },
                    {
                        id: 'd',
                        text: 'Ask the patient about their medical history first',
                        scores: { problem_solving: 7, decision_making: 6, empathy: 8, logic: 7 },
                        feedback: 'Good thinking! Medical history is important, but in acute chest pain, prioritizing ECG and vitals while simultaneously gathering history is the standard approach.'
                    }
                ]
            },
            {
                id: 2,
                scenario: 'The ECG shows ST-elevation — a sign of a possible heart attack. The patient is anxious and asking if they will be okay. How do you proceed?',
                options: [
                    {
                        id: 'a',
                        text: 'Calmly reassure the patient while preparing for emergency treatment',
                        scores: { problem_solving: 8, decision_making: 9, empathy: 10, logic: 8 },
                        feedback: 'Perfect balance! You are addressing both the medical emergency and the patient\'s emotional needs. This is what great doctors do.'
                    },
                    {
                        id: 'b',
                        text: 'Tell them directly it\'s a heart attack and rush them to surgery',
                        scores: { problem_solving: 6, decision_making: 7, empathy: 3, logic: 7 },
                        feedback: 'While accurate, delivering news this bluntly can cause panic. Honest but compassionate communication is essential.'
                    },
                    {
                        id: 'c',
                        text: 'Administer aspirin and blood thinners immediately',
                        scores: { problem_solving: 9, decision_making: 8, empathy: 5, logic: 9 },
                        feedback: 'Medically sound! Aspirin and anticoagulants are standard for MI. But don\'t forget to communicate with your patient.'
                    },
                    {
                        id: 'd',
                        text: 'Run additional tests to confirm before taking action',
                        scores: { problem_solving: 5, decision_making: 4, empathy: 6, logic: 6 },
                        feedback: 'In STEMI cases, time is critical. "Time is muscle" — delayed treatment can cause permanent heart damage.'
                    }
                ]
            },
            {
                id: 3,
                scenario: 'The patient is stabilized after treatment. Their family arrives, very worried and demanding answers. A younger patient in the next bed also needs urgent attention. What do you do?',
                options: [
                    {
                        id: 'a',
                        text: 'Briefly update the family, delegate a nurse to stay with them, then attend to the other patient',
                        scores: { problem_solving: 10, decision_making: 10, empathy: 9, logic: 9 },
                        feedback: 'Outstanding! This shows excellent prioritization, delegation, and empathy. You managed multiple responsibilities effectively.'
                    },
                    {
                        id: 'b',
                        text: 'Spend time with the family first to explain everything in detail',
                        scores: { problem_solving: 5, decision_making: 4, empathy: 10, logic: 4 },
                        feedback: 'Empathetic, but another patient needs urgent care. Learning to balance multiple priorities is crucial in medicine.'
                    },
                    {
                        id: 'c',
                        text: 'Immediately go to the other patient — every second counts',
                        scores: { problem_solving: 7, decision_making: 7, empathy: 3, logic: 8 },
                        feedback: 'Medically focused, but ignoring worried family members can erode trust. A brief update takes only moments.'
                    },
                    {
                        id: 'd',
                        text: 'Ask a colleague to handle the other patient while you manage the family',
                        scores: { problem_solving: 7, decision_making: 6, empathy: 8, logic: 6 },
                        feedback: 'Delegation is good, but as the attending physician, you should assess the new patient yourself if possible.'
                    }
                ]
            }
        ]
    },
    {
        id: 'software-developer',
        career: 'Software Developer',
        icon: '💻',
        color: '#6366f1',
        description: 'Navigate the challenges of building software in a fast-paced tech startup.',
        difficulty: 'Medium',
        duration: '12 min',
        steps: [
            {
                id: 1,
                scenario: 'Your startup\'s main app is crashing for 10% of users after a new update was deployed. The CEO is asking for an immediate fix. What\'s your approach?',
                options: [
                    {
                        id: 'a',
                        text: 'Roll back the update immediately while investigating the bug',
                        scores: { problem_solving: 9, decision_making: 10, empathy: 7, logic: 9 },
                        feedback: 'Excellent decision! Rolling back stops the bleeding while giving you time to properly fix the issue. This is industry best practice.'
                    },
                    {
                        id: 'b',
                        text: 'Start debugging the code right away to find and fix the bug',
                        scores: { problem_solving: 7, decision_making: 5, empathy: 4, logic: 7 },
                        feedback: 'Good technical instinct, but users are suffering now. It could take hours to find the bug while users keep crashing.'
                    },
                    {
                        id: 'c',
                        text: 'Check the error logs and monitoring dashboard first',
                        scores: { problem_solving: 8, decision_making: 7, empathy: 5, logic: 8 },
                        feedback: 'Smart approach to gather data first! But consider rolling back while you investigate to minimize user impact.'
                    },
                    {
                        id: 'd',
                        text: 'Tell the CEO it\'s a minor issue and will be fixed by tomorrow',
                        scores: { problem_solving: 2, decision_making: 2, empathy: 3, logic: 2 },
                        feedback: 'Never downplay production issues! 10% of users is significant. Transparency and quick action build trust.'
                    }
                ]
            },
            {
                id: 2,
                scenario: 'After rolling back, you found the bug — a database query that works in testing but fails with large datasets in production. How do you fix it properly?',
                options: [
                    {
                        id: 'a',
                        text: 'Optimize the query, add database indexing, and write tests with production-sized data',
                        scores: { problem_solving: 10, decision_making: 9, empathy: 6, logic: 10 },
                        feedback: 'Perfect! This addresses the root cause, prevents future occurrences, and follows engineering best practices.'
                    },
                    {
                        id: 'b',
                        text: 'Add a try-catch block to handle the error gracefully',
                        scores: { problem_solving: 4, decision_making: 4, empathy: 5, logic: 4 },
                        feedback: 'This hides the problem instead of fixing it. The query still fails — users just see a different error.'
                    },
                    {
                        id: 'c',
                        text: 'Rewrite the entire module from scratch to ensure quality',
                        scores: { problem_solving: 5, decision_making: 3, empathy: 4, logic: 5 },
                        feedback: 'Rewriting everything is overkill. Targeted fixes are more efficient and less risky than complete rewrites.'
                    },
                    {
                        id: 'd',
                        text: 'Add pagination to limit the data returned by the query',
                        scores: { problem_solving: 8, decision_making: 7, empathy: 6, logic: 8 },
                        feedback: 'Good practical solution! Pagination helps, but also consider indexing for long-term performance.'
                    }
                ]
            },
            {
                id: 3,
                scenario: 'A junior developer on your team is struggling and their code has caused several bugs. Their performance review is coming up. What do you do?',
                options: [
                    {
                        id: 'a',
                        text: 'Set up pair programming sessions and mentor them with constructive feedback',
                        scores: { problem_solving: 9, decision_making: 9, empathy: 10, logic: 8 },
                        feedback: 'Excellent leadership! Mentoring grows the team\'s capability and shows you value people. Great developers are also great mentors.'
                    },
                    {
                        id: 'b',
                        text: 'Report their poor performance to management',
                        scores: { problem_solving: 3, decision_making: 4, empathy: 2, logic: 4 },
                        feedback: 'Going straight to management without offering help first is not supportive. Most struggles can be resolved with guidance.'
                    },
                    {
                        id: 'c',
                        text: 'Implement stricter code review processes',
                        scores: { problem_solving: 7, decision_making: 7, empathy: 5, logic: 8 },
                        feedback: 'Code reviews help catch bugs but don\'t address the root issue. Combine processes with personal development support.'
                    },
                    {
                        id: 'd',
                        text: 'Fix their bugs yourself to keep the project on track',
                        scores: { problem_solving: 4, decision_making: 3, empathy: 6, logic: 3 },
                        feedback: 'This doesn\'t scale and doesn\'t help them improve. Teaching is more valuable than fixing in the long run.'
                    }
                ]
            }
        ]
    },
    {
        id: 'ias-officer',
        career: 'IAS Officer',
        icon: '🏛️',
        color: '#f59e0b',
        description: 'Make critical decisions as a district collector managing public welfare.',
        difficulty: 'Hard',
        duration: '15 min',
        steps: [
            {
                id: 1,
                scenario: 'You are the newly appointed District Collector. A severe flood has hit rural areas, displacing 5,000 families. Resources are limited and help is delayed. What\'s your priority?',
                options: [
                    {
                        id: 'a',
                        text: 'Set up emergency shelters and coordinate rescue teams immediately',
                        scores: { problem_solving: 9, decision_making: 10, empathy: 9, logic: 8 },
                        feedback: 'Perfect prioritization! Saving lives and providing immediate shelter is the top priority in any disaster response.'
                    },
                    {
                        id: 'b',
                        text: 'Call a meeting with all department heads to plan a comprehensive response',
                        scores: { problem_solving: 6, decision_making: 5, empathy: 5, logic: 7 },
                        feedback: 'Coordination is important but meetings take time. In emergencies, act first with available resources, then refine the plan.'
                    },
                    {
                        id: 'c',
                        text: 'Contact the central government for additional funding and resources',
                        scores: { problem_solving: 7, decision_making: 6, empathy: 6, logic: 7 },
                        feedback: 'You\'ll need central support, but waiting for it while people suffer isn\'t ideal. Use local resources first while requesting backup.'
                    },
                    {
                        id: 'd',
                        text: 'Issue a public statement assuring citizens of support',
                        scores: { problem_solving: 3, decision_making: 3, empathy: 7, logic: 3 },
                        feedback: 'Communication matters, but actions speak louder. People need real help, not just statements during a crisis.'
                    }
                ]
            },
            {
                id: 2,
                scenario: 'A powerful local politician demands that relief supplies be sent to their constituency first, even though the most affected area is elsewhere. How do you handle this?',
                options: [
                    {
                        id: 'a',
                        text: 'Politely decline and distribute based on severity data, documenting everything',
                        scores: { problem_solving: 10, decision_making: 10, empathy: 7, logic: 10 },
                        feedback: 'Outstanding! Data-driven decisions with proper documentation protect you and ensure fair distribution. This is ethical governance.'
                    },
                    {
                        id: 'b',
                        text: 'Agree partially to maintain political relations',
                        scores: { problem_solving: 4, decision_making: 3, empathy: 4, logic: 3 },
                        feedback: 'Compromising on fair distribution to appease politicians undermines public trust and can cost lives.'
                    },
                    {
                        id: 'c',
                        text: 'Report the politician\'s interference to higher authorities',
                        scores: { problem_solving: 7, decision_making: 7, empathy: 5, logic: 7 },
                        feedback: 'Reporting is valid but may create delays. Handle the distribution fairly first, then address the interference through proper channels.'
                    },
                    {
                        id: 'd',
                        text: 'Send equal supplies to all areas regardless of need',
                        scores: { problem_solving: 5, decision_making: 5, empathy: 6, logic: 4 },
                        feedback: 'Equal isn\'t always equitable. Areas hit harder need more resources. Distribution should be proportional to damage.'
                    }
                ]
            },
            {
                id: 3,
                scenario: 'After the immediate crisis, you discover that corrupt officials have been siphoning relief funds. What action do you take?',
                options: [
                    {
                        id: 'a',
                        text: 'Launch a formal investigation, suspend the officials, and set up audit mechanisms',
                        scores: { problem_solving: 10, decision_making: 10, empathy: 8, logic: 10 },
                        feedback: 'Excellent! Taking decisive action against corruption while establishing systems to prevent future misuse. This is exemplary governance.'
                    },
                    {
                        id: 'b',
                        text: 'Quietly replace the officials without making it public',
                        scores: { problem_solving: 5, decision_making: 5, empathy: 5, logic: 5 },
                        feedback: 'This doesn\'t address the root cause and sends a message that corruption can go unpunished.'
                    },
                    {
                        id: 'c',
                        text: 'Hold a press conference to expose the corruption publicly',
                        scores: { problem_solving: 6, decision_making: 6, empathy: 7, logic: 5 },
                        feedback: 'Public accountability is important, but ensure you have evidence and due process before making accusations. Media trials aren\'t proper governance.'
                    },
                    {
                        id: 'd',
                        text: 'Warn the officials and give them a chance to return the funds',
                        scores: { problem_solving: 3, decision_making: 2, empathy: 5, logic: 3 },
                        feedback: 'Corruption shouldn\'t be treated leniently. Giving warnings for fund theft undermines the system and public trust.'
                    }
                ]
            }
        ]
    },
    {
        id: 'engineer',
        career: 'Engineer',
        icon: '⚙️',
        color: '#06b6d4',
        description: 'Design and build solutions to real engineering problems in infrastructure.',
        difficulty: 'Medium',
        duration: '12 min',
        steps: [
            {
                id: 1,
                scenario: 'You are leading the construction of a bridge in a seismic zone. During foundation testing, you discover the soil is weaker than expected. The project deadline is tight. What do you do?',
                options: [
                    {
                        id: 'a',
                        text: 'Halt construction, conduct detailed soil analysis, and redesign the foundation',
                        scores: { problem_solving: 10, decision_making: 10, empathy: 7, logic: 10 },
                        feedback: 'Safety first! A weak foundation in an earthquake zone is catastrophic. Professional engineers never compromise on structural safety.'
                    },
                    {
                        id: 'b',
                        text: 'Proceed with the original design but add extra reinforcement',
                        scores: { problem_solving: 5, decision_making: 4, empathy: 4, logic: 5 },
                        feedback: 'Adding reinforcement without understanding the soil properly is guesswork. Engineering decisions must be based on data.'
                    },
                    {
                        id: 'c',
                        text: 'Consult with a geotechnical expert while continuing other work',
                        scores: { problem_solving: 8, decision_making: 8, empathy: 6, logic: 8 },
                        feedback: 'Good approach! Getting expert help while progressing on non-foundation work shows good project management.'
                    },
                    {
                        id: 'd',
                        text: 'Inform the client about delays and request deadline extension',
                        scores: { problem_solving: 6, decision_making: 6, empathy: 8, logic: 6 },
                        feedback: 'Communication is important, but you should also have a plan for how to proceed. Don\'t just report problems — propose solutions.'
                    }
                ]
            },
            {
                id: 2,
                scenario: 'Your soil analysis reveals you need deep pile foundations, increasing costs by 30%. The client is unhappy and pressuring you to find cheaper alternatives. What\'s your response?',
                options: [
                    {
                        id: 'a',
                        text: 'Present the technical data, explain risks, and explore cost-optimized deep foundation designs',
                        scores: { problem_solving: 10, decision_making: 9, empathy: 8, logic: 10 },
                        feedback: 'Brilliant! Using data to educate the client while finding optimized solutions shows both technical expertise and leadership.'
                    },
                    {
                        id: 'b',
                        text: 'Use a slightly cheaper foundation type to keep the client happy',
                        scores: { problem_solving: 3, decision_making: 2, empathy: 5, logic: 3 },
                        feedback: 'Never compromise structural integrity to save costs. A failed bridge costs infinitely more than a proper foundation.'
                    },
                    {
                        id: 'c',
                        text: 'Refuse to change the design and insist on the full specification',
                        scores: { problem_solving: 6, decision_making: 7, empathy: 3, logic: 7 },
                        feedback: 'Standing firm on safety is right, but being inflexible about approach limits your problem-solving. There might be optimized solutions.'
                    },
                    {
                        id: 'd',
                        text: 'Suggest value engineering in other aspects to offset foundation costs',
                        scores: { problem_solving: 9, decision_making: 8, empathy: 8, logic: 8 },
                        feedback: 'Great creative thinking! Finding savings elsewhere while maintaining safety shows excellent engineering management.'
                    }
                ]
            },
            {
                id: 3,
                scenario: 'The bridge is nearing completion when a monsoon causes temporary flooding. Your team discovers minor cracks in one support pillar. Some team members say it\'s just surface damage. What do you do?',
                options: [
                    {
                        id: 'a',
                        text: 'Stop work, perform detailed non-destructive testing (NDT) on all pillars',
                        scores: { problem_solving: 10, decision_making: 10, empathy: 8, logic: 10 },
                        feedback: 'Perfect! Minor cracks can indicate major structural issues. NDT is essential. Never assume damage is "just surface" without testing.'
                    },
                    {
                        id: 'b',
                        text: 'Patch the visible cracks and continue construction',
                        scores: { problem_solving: 3, decision_making: 2, empathy: 3, logic: 2 },
                        feedback: 'Surface patching without investigation is dangerous. Cracks in concrete can indicate internal issues like rebar corrosion or structural weakness.'
                    },
                    {
                        id: 'c',
                        text: 'Monitor the cracks for a few days to see if they grow',
                        scores: { problem_solving: 6, decision_making: 5, empathy: 5, logic: 6 },
                        feedback: 'Monitoring is passive when active investigation is needed. In structural engineering, uncertainty must be resolved before proceeding.'
                    },
                    {
                        id: 'd',
                        text: 'Replace the entire pillar to be completely safe',
                        scores: { problem_solving: 5, decision_making: 5, empathy: 7, logic: 4 },
                        feedback: 'Replacing without testing is expensive and may be unnecessary. Test first to make an informed decision.'
                    }
                ]
            }
        ]
    },
    {
        id: 'entrepreneur',
        career: 'Entrepreneur',
        icon: '🚀',
        color: '#ec4899',
        description: 'Build and scale a startup from idea to funding in the real business world.',
        difficulty: 'Medium',
        duration: '12 min',
        steps: [
            {
                id: 1,
                scenario: 'You have an idea for an app that helps students find study groups. You have limited savings and no team. What\'s your first step?',
                options: [
                    {
                        id: 'a',
                        text: 'Validate the idea by talking to 50+ students about their study habits',
                        scores: { problem_solving: 10, decision_making: 9, empathy: 9, logic: 10 },
                        feedback: 'Brilliant! Customer validation is the #1 rule of entrepreneurship. Building without validation is the biggest startup mistake.'
                    },
                    {
                        id: 'b',
                        text: 'Start building the app immediately to launch fast',
                        scores: { problem_solving: 4, decision_making: 4, empathy: 3, logic: 4 },
                        feedback: 'Building before validating often leads to products no one wants. 42% of startups fail because there\'s no market need.'
                    },
                    {
                        id: 'c',
                        text: 'Write a detailed business plan and seek investors first',
                        scores: { problem_solving: 5, decision_making: 5, empathy: 4, logic: 6 },
                        feedback: 'Business plans are useful, but investors want to see traction, not just plans. Validate first, plan later.'
                    },
                    {
                        id: 'd',
                        text: 'Create social media pages to build hype before launching',
                        scores: { problem_solving: 5, decision_making: 4, empathy: 6, logic: 4 },
                        feedback: 'Marketing without a validated product creates empty hype. Build something people want first.'
                    }
                ]
            },
            {
                id: 2,
                scenario: 'Your validation shows strong demand! You build a basic version (MVP). After 3 months, you have 500 users but no revenue. An investor offers ₹50 lakhs for 40% equity. What do you decide?',
                options: [
                    {
                        id: 'a',
                        text: 'Negotiate for better terms — 40% is too much equity at this stage',
                        scores: { problem_solving: 9, decision_making: 10, empathy: 6, logic: 9 },
                        feedback: 'Smart negotiation! 40% equity at MVP stage is indeed high. Successful founders protect their equity while being fair.'
                    },
                    {
                        id: 'b',
                        text: 'Accept immediately — the money will help you grow faster',
                        scores: { problem_solving: 5, decision_making: 4, empathy: 5, logic: 4 },
                        feedback: 'Giving away 40% this early means you\'ll own very little after future rounds. Always negotiate!'
                    },
                    {
                        id: 'c',
                        text: 'Decline and try to grow organically or find grants',
                        scores: { problem_solving: 7, decision_making: 7, empathy: 5, logic: 7 },
                        feedback: 'Bootstrap growth is admirable but can be slow. Consider if alternative funding sources could complement organic growth.'
                    },
                    {
                        id: 'd',
                        text: 'Ask the investor to become an advisor instead with 5% equity',
                        scores: { problem_solving: 8, decision_making: 8, empathy: 7, logic: 8 },
                        feedback: 'Creative solution! Getting expertise without excessive dilution. This shows entrepreneurial thinking.'
                    }
                ]
            },
            {
                id: 3,
                scenario: 'Your app grows to 10,000 users. A competitor launches a similar product with more funding. Users start switching. What\'s your strategy?',
                options: [
                    {
                        id: 'a',
                        text: 'Focus on your unique value, deepen user engagement, and build a community moat',
                        scores: { problem_solving: 10, decision_making: 9, empathy: 9, logic: 9 },
                        feedback: 'Excellent strategy! Community and engagement are the strongest competitive moats. Users stay where they feel valued.'
                    },
                    {
                        id: 'b',
                        text: 'Copy their features and compete on price',
                        scores: { problem_solving: 3, decision_making: 3, empathy: 3, logic: 3 },
                        feedback: 'Copying and price wars are a race to the bottom. Differentiation, not imitation, builds lasting businesses.'
                    },
                    {
                        id: 'c',
                        text: 'Pivot to a different market where there\'s less competition',
                        scores: { problem_solving: 6, decision_making: 5, empathy: 5, logic: 6 },
                        feedback: 'Pivoting can work but abandoning 10K users is risky. Competition validates the market — stand your ground and differentiate.'
                    },
                    {
                        id: 'd',
                        text: 'Raise a large funding round to outspend the competitor',
                        scores: { problem_solving: 6, decision_making: 6, empathy: 4, logic: 6 },
                        feedback: 'Money helps but doesn\'t guarantee winning. Many well-funded startups lost to scrappier competitors with better products.'
                    }
                ]
            }
        ]
    },
    {
        id: 'scientist',
        career: 'Scientist',
        icon: '🔬',
        color: '#10b981',
        description: 'Conduct groundbreaking research in a biotech lab solving real-world problems.',
        difficulty: 'Hard',
        duration: '15 min',
        steps: [
            {
                id: 1,
                scenario: 'You\'re a research scientist investigating a new antibiotic compound. Initial lab results show promise, but you notice an anomaly in your data that contradicts your hypothesis. What do you do?',
                options: [
                    {
                        id: 'a',
                        text: 'Investigate the anomaly thoroughly — it could lead to a breakthrough',
                        scores: { problem_solving: 10, decision_making: 9, empathy: 6, logic: 10 },
                        feedback: 'This is the heart of scientific inquiry! Many great discoveries came from investigating unexpected results. Penicillin was discovered this way!'
                    },
                    {
                        id: 'b',
                        text: 'Ignore the anomaly as it\'s probably an experimental error',
                        scores: { problem_solving: 2, decision_making: 2, empathy: 3, logic: 2 },
                        feedback: 'Never ignore unexpected data! Dismissing anomalies is unscientific and could mean missing important findings.'
                    },
                    {
                        id: 'c',
                        text: 'Repeat the experiment to see if the anomaly reproduces',
                        scores: { problem_solving: 8, decision_making: 8, empathy: 5, logic: 9 },
                        feedback: 'Great scientific method! Reproducibility is key. If the anomaly repeats, it\'s real and worth investigating.'
                    },
                    {
                        id: 'd',
                        text: 'Adjust your hypothesis to fit the new data',
                        scores: { problem_solving: 6, decision_making: 5, empathy: 4, logic: 5 },
                        feedback: 'Adapting hypotheses is part of science, but don\'t rush to conclusions. Investigate why the data differs first.'
                    }
                ]
            },
            {
                id: 2,
                scenario: 'Your investigation reveals the compound works differently than expected — it\'s not antibacterial, but it shows anti-cancer properties! However, your funding is specifically for antibiotic research. What do you do?',
                options: [
                    {
                        id: 'a',
                        text: 'Document the anti-cancer findings, publish a paper, and apply for new funding',
                        scores: { problem_solving: 9, decision_making: 9, empathy: 7, logic: 9 },
                        feedback: 'Excellent! Proper documentation and publication ensure your discovery benefits science while seeking appropriate funding.'
                    },
                    {
                        id: 'b',
                        text: 'Secretly redirect your resources to study the anti-cancer property',
                        scores: { problem_solving: 5, decision_making: 3, empathy: 4, logic: 4 },
                        feedback: 'Misusing designated funds is unethical, even for promising research. Always maintain research integrity.'
                    },
                    {
                        id: 'c',
                        text: 'Discuss with your supervisor and propose a collaborative study',
                        scores: { problem_solving: 10, decision_making: 10, empathy: 8, logic: 9 },
                        feedback: 'Perfect approach! Collaboration and transparency are fundamental to good science. Your supervisor can help navigate funding and partnerships.'
                    },
                    {
                        id: 'd',
                        text: 'Stay focused on antibiotic research — that\'s what you were funded for',
                        scores: { problem_solving: 4, decision_making: 5, empathy: 5, logic: 5 },
                        feedback: 'While fulfilling your obligations is important, ignoring potential cancer treatment would be a missed opportunity. You can do both!'
                    }
                ]
            },
            {
                id: 3,
                scenario: 'Your anti-cancer compound paper gets published and receives attention. A pharmaceutical company wants to use your research commercially. They offer significant funding but want exclusive rights. What\'s your decision?',
                options: [
                    {
                        id: 'a',
                        text: 'Negotiate a deal that ensures affordable access while funding continued research',
                        scores: { problem_solving: 10, decision_making: 10, empathy: 10, logic: 9 },
                        feedback: 'Outstanding! Balancing commercial viability with public health access is the gold standard in ethical science.'
                    },
                    {
                        id: 'b',
                        text: 'Accept the exclusive deal for maximum funding',
                        scores: { problem_solving: 5, decision_making: 5, empathy: 3, logic: 6 },
                        feedback: 'Maximum funding is tempting, but exclusive rights could make the treatment unaffordable. Consider broader impact.'
                    },
                    {
                        id: 'c',
                        text: 'Refuse commercial involvement to keep the research open-source',
                        scores: { problem_solving: 6, decision_making: 6, empathy: 9, logic: 5 },
                        feedback: 'Noble intent, but without commercial development, the compound may never reach patients. Practical idealism is key.'
                    },
                    {
                        id: 'd',
                        text: 'Ask your institution to handle all commercial negotiations',
                        scores: { problem_solving: 7, decision_making: 7, empathy: 6, logic: 7 },
                        feedback: 'Institutional support is helpful, but stay involved to ensure your values and vision for affordable access are represented.'
                    }
                ]
            }
        ]
    }
];
