import { Module } from "@/types";

export const modules: Module[] = [
  {
    id: "what-is-ai",
    title: "What is AI?",
    description: "Discover what artificial intelligence really means, how it differs from simple automation, and the basics of machine learning.",
    icon: "Brain",
    order: 1,
    color: "from-blue-500 to-blue-700",
    lessons: [
      {
        id: "what-is-ai-1",
        moduleId: "what-is-ai",
        title: "Introduction to Artificial Intelligence",
        order: 1,
        xpReward: 10,
        content: `
          <h2>What Exactly is AI?</h2>
          <p>Artificial Intelligence (AI) is the ability of a computer or machine to perform tasks that typically require human intelligence. This includes things like:</p>
          <ul>
            <li><strong>Understanding language</strong> — reading text, listening to speech</li>
            <li><strong>Recognizing patterns</strong> — identifying faces in photos, spotting trends in data</li>
            <li><strong>Making decisions</strong> — recommending a movie, filtering spam emails</li>
            <li><strong>Learning from experience</strong> — getting better at a task over time</li>
          </ul>

          <div class="callout">
            <strong>🎯 Key Takeaway:</strong> AI doesn't mean a robot that thinks like a human. It's software that can handle specific tasks that normally need human smarts.
          </div>

          <h3>AI is Already Everywhere</h3>
          <p>You're probably using AI every single day without realizing it:</p>
          <ul>
            <li>When Netflix suggests a show you might like — that's AI</li>
            <li>When your phone unlocks with your face — that's AI</li>
            <li>When Gmail finishes your sentence — that's AI</li>
            <li>When Google Maps finds the fastest route — that's AI</li>
          </ul>

          <h3>A Brief History</h3>
          <p>The idea of AI isn't new. The term "Artificial Intelligence" was coined in <strong>1956</strong> by computer scientist John McCarthy. But for decades, computers weren't powerful enough to do much with it.</p>
          <p>It wasn't until the 2010s that AI really took off, thanks to three things coming together:</p>
          <ol>
            <li><strong>Massive amounts of data</strong> (the internet generates billions of data points daily)</li>
            <li><strong>Powerful computer chips</strong> (GPUs that can process data incredibly fast)</li>
            <li><strong>Better algorithms</strong> (smarter ways to teach computers to learn)</li>
          </ol>
        `,
      },
      {
        id: "what-is-ai-2",
        moduleId: "what-is-ai",
        title: "AI vs. Simple Automation",
        order: 2,
        xpReward: 10,
        content: `
          <h2>What's the Difference Between AI and Automation?</h2>
          <p>People often confuse AI with regular automation. While they're related, they're quite different.</p>

          <h3>Simple Automation</h3>
          <p>Automation follows <strong>fixed rules</strong> that humans program in advance. It does the exact same thing every time.</p>
          <div class="example-box">
            <strong>Example:</strong> A thermostat turns on the heater when the temperature drops below 68°F. It doesn't "think" — it just follows a rule.
          </div>

          <h3>Artificial Intelligence</h3>
          <p>AI can <strong>learn, adapt, and handle new situations</strong> it wasn't explicitly programmed for.</p>
          <div class="example-box">
            <strong>Example:</strong> A smart thermostat (like Nest) learns your schedule, notices you leave for work at 8am, and automatically adjusts temperatures. It adapts when your routine changes.
          </div>

          <h3>Side-by-Side Comparison</h3>
          <table>
            <thead>
              <tr><th>Feature</th><th>Simple Automation</th><th>AI</th></tr>
            </thead>
            <tbody>
              <tr><td>How it works</td><td>Follows fixed rules</td><td>Learns from data</td></tr>
              <tr><td>Handles new situations?</td><td>No</td><td>Yes</td></tr>
              <tr><td>Improves over time?</td><td>No</td><td>Yes</td></tr>
              <tr><td>Needs data to learn?</td><td>No</td><td>Yes</td></tr>
              <tr><td>Example</td><td>Email auto-reply</td><td>Spam filter</td></tr>
            </tbody>
          </table>

          <div class="callout">
            <strong>🎯 Key Takeaway:</strong> Automation = follows rules. AI = learns patterns. A spam filter is AI because it learns what spam looks like and adapts to new types of spam over time.
          </div>
        `,
      },
      {
        id: "what-is-ai-3",
        moduleId: "what-is-ai",
        title: "Machine Learning Basics",
        order: 3,
        xpReward: 10,
        content: `
          <h2>Machine Learning: How AI Actually Learns</h2>
          <p><strong>Machine Learning (ML)</strong> is the most common type of AI today. Instead of programming every rule by hand, you feed the computer lots of examples and it figures out the patterns on its own.</p>

          <h3>The Cookie Analogy 🍪</h3>
          <p>Imagine you're teaching a friend to bake the perfect chocolate chip cookie:</p>
          <ul>
            <li><strong>Traditional programming:</strong> You write a detailed recipe with exact instructions — "add 2 cups flour, 1 cup sugar, bake at 350°F for 12 minutes"</li>
            <li><strong>Machine learning:</strong> You give your friend 1,000 cookies to taste, tell them which ones are "good" and which are "bad," and they figure out the recipe themselves</li>
          </ul>

          <h3>Three Types of Machine Learning</h3>

          <h4>1. Supervised Learning</h4>
          <p>You give the computer labeled examples. "Here's a picture of a cat. Here's a picture of a dog." After seeing thousands of examples, it learns the difference.</p>
          <div class="example-box">
            <strong>Used in:</strong> Email spam detection, medical diagnosis, voice recognition
          </div>

          <h4>2. Unsupervised Learning</h4>
          <p>You give the computer data without labels and let it find patterns on its own. "Here are 10,000 customer profiles — group similar ones together."</p>
          <div class="example-box">
            <strong>Used in:</strong> Customer segmentation, anomaly detection, recommendation systems
          </div>

          <h4>3. Reinforcement Learning</h4>
          <p>The computer learns by trial and error, getting "rewards" for good actions and "penalties" for bad ones. Like training a puppy with treats!</p>
          <div class="example-box">
            <strong>Used in:</strong> Game-playing AI (like AlphaGo), robotics, self-driving cars
          </div>

          <div class="callout">
            <strong>🎯 Key Takeaway:</strong> Machine learning is like teaching by example rather than writing a rulebook. The more examples it sees, the better it gets.
          </div>
        `,
      },
      {
        id: "what-is-ai-4",
        moduleId: "what-is-ai",
        title: "Neural Networks Simplified",
        order: 4,
        xpReward: 10,
        content: `
          <h2>Neural Networks: Inspired by the Brain</h2>
          <p>A <strong>neural network</strong> is a type of machine learning model inspired by how the human brain works. But don't worry — you don't need to understand biology to get this!</p>

          <h3>The Office Analogy 🏢</h3>
          <p>Think of a neural network like a company processing a job application:</p>
          <ol>
            <li><strong>Reception (Input Layer):</strong> Takes in the raw information — your resume, cover letter, test scores</li>
            <li><strong>Departments (Hidden Layers):</strong> Different teams evaluate different aspects — one checks your education, another your experience, another your skills</li>
            <li><strong>CEO (Output Layer):</strong> Makes the final decision — hire or not hire</li>
          </ol>

          <h3>What is Deep Learning?</h3>
          <p>When a neural network has many "departments" (hidden layers), it's called <strong>Deep Learning</strong>. More layers means the network can understand more complex patterns.</p>
          <ul>
            <li><strong>Simple neural network:</strong> Can tell cats from dogs</li>
            <li><strong>Deep neural network:</strong> Can identify specific dog breeds, their mood, and what they're doing in a photo</li>
          </ul>

          <h3>Why Does This Matter?</h3>
          <p>Deep learning is behind the biggest AI breakthroughs of the last decade:</p>
          <ul>
            <li>ChatGPT and other language models</li>
            <li>Self-driving cars</li>
            <li>AI-generated art and music</li>
            <li>Real-time language translation</li>
            <li>Medical image analysis</li>
          </ul>

          <div class="callout">
            <strong>🎯 Key Takeaway:</strong> Neural networks process information in layers, each layer understanding a bit more complexity. Deep learning = many layers = understanding complex patterns. It's the technology behind most modern AI breakthroughs.
          </div>
        `,
      },
    ],
    quiz: [
      {
        id: "what-is-ai-q1",
        moduleId: "what-is-ai",
        question: "What best describes Artificial Intelligence?",
        options: [
          "A robot that looks like a human",
          "Software that can perform tasks requiring human-like intelligence",
          "Any computer program",
          "A supercomputer",
        ],
        correctAnswer: 1,
        explanation: "AI is software that can handle tasks that typically require human intelligence, like understanding language, recognizing patterns, and making decisions.",
      },
      {
        id: "what-is-ai-q2",
        moduleId: "what-is-ai",
        question: "What's the key difference between AI and simple automation?",
        options: [
          "AI is faster",
          "AI is more expensive",
          "AI can learn and adapt; automation follows fixed rules",
          "There is no difference",
        ],
        correctAnswer: 2,
        explanation: "The core difference is that AI learns from data and adapts to new situations, while simple automation just follows pre-programmed rules without learning.",
      },
      {
        id: "what-is-ai-q3",
        moduleId: "what-is-ai",
        question: "In supervised learning, what does the computer need?",
        options: [
          "A human supervisor watching at all times",
          "Labeled examples to learn from",
          "An internet connection",
          "A reward system",
        ],
        correctAnswer: 1,
        explanation: "Supervised learning uses labeled examples — data where the correct answer is provided — so the computer can learn patterns and make predictions on new data.",
      },
      {
        id: "what-is-ai-q4",
        moduleId: "what-is-ai",
        question: 'What does "Deep Learning" mean?',
        options: [
          "Learning that takes a long time",
          "A neural network with many hidden layers",
          "Learning very difficult topics",
          "An AI that thinks deeply about problems",
        ],
        correctAnswer: 1,
        explanation: "Deep learning refers to neural networks with many hidden layers (hence 'deep'), allowing them to understand very complex patterns in data.",
      },
      {
        id: "what-is-ai-q5",
        moduleId: "what-is-ai",
        question: "Which of these is NOT a factor that caused AI to take off in the 2010s?",
        options: [
          "Massive amounts of data",
          "Powerful computer chips (GPUs)",
          "Better algorithms",
          "Faster internet speeds",
        ],
        correctAnswer: 3,
        explanation: "The three key factors were: massive data, powerful GPUs, and better algorithms. While faster internet helps, it wasn't the primary driver of the AI revolution.",
      },
    ],
  },
  {
    id: "llms-chatgpt",
    title: "How ChatGPT & LLMs Work",
    description: "Understand how large language models like ChatGPT generate text, get trained, and why they sometimes make things up.",
    icon: "MessageSquare",
    order: 2,
    color: "from-purple-500 to-purple-700",
    lessons: [
      {
        id: "llms-chatgpt-1",
        moduleId: "llms-chatgpt",
        title: "What Are Large Language Models?",
        order: 1,
        xpReward: 10,
        content: `
          <h2>Large Language Models (LLMs) Explained</h2>
          <p>A <strong>Large Language Model</strong> is an AI system trained on enormous amounts of text to understand and generate human language. ChatGPT, Claude, Gemini, and Llama are all examples of LLMs.</p>

          <h3>The World's Best Autocomplete</h3>
          <p>At its core, an LLM is like an incredibly sophisticated autocomplete system. When you type a message, it predicts the most likely next word, then the next, then the next — creating flowing, coherent responses.</p>
          <div class="example-box">
            <strong>Example:</strong> If you type "The capital of France is..." the model predicts "Paris" because it has seen that pattern countless times in its training data.
          </div>

          <h3>Why "Large"?</h3>
          <p>These models are called "large" because of two things:</p>
          <ul>
            <li><strong>Training data:</strong> They're trained on hundreds of billions of words — books, websites, articles, code, and more</li>
            <li><strong>Model size:</strong> They have billions of "parameters" (like adjustable knobs) that store what they've learned. GPT-4 has over a trillion parameters!</li>
          </ul>

          <h3>What Can LLMs Do?</h3>
          <ul>
            <li>Answer questions in natural language</li>
            <li>Write essays, emails, stories, and code</li>
            <li>Summarize long documents</li>
            <li>Translate between languages</li>
            <li>Analyze and explain complex topics</li>
            <li>Help brainstorm ideas</li>
          </ul>

          <div class="callout">
            <strong>🎯 Key Takeaway:</strong> LLMs are AI systems trained on massive text datasets that generate responses by predicting the most likely next words. Think of them as the world's most sophisticated autocomplete.
          </div>
        `,
      },
      {
        id: "llms-chatgpt-2",
        moduleId: "llms-chatgpt",
        title: "How ChatGPT Gets Trained",
        order: 2,
        xpReward: 10,
        content: `
          <h2>Training ChatGPT: A Three-Step Process</h2>
          <p>Building a model like ChatGPT involves three main phases. Think of it like teaching a student to become a helpful assistant.</p>

          <h3>Step 1: Pre-training (Reading Everything)</h3>
          <p>The model reads a massive amount of text from the internet — books, websites, Wikipedia, news articles, and more. During this phase:</p>
          <ul>
            <li>It learns grammar, facts, reasoning patterns, and writing styles</li>
            <li>It processes hundreds of billions of words</li>
            <li>This takes weeks or months on thousands of specialized computer chips</li>
            <li>It costs millions of dollars in computing power</li>
          </ul>
          <div class="example-box">
            <strong>Analogy:</strong> This is like a student reading every book in the world's biggest library. They absorb a lot of knowledge, but they don't yet know how to be helpful.
          </div>

          <h3>Step 2: Fine-tuning (Learning to Be Helpful)</h3>
          <p>Human trainers show the model examples of good conversations — questions and ideal answers. The model learns to:</p>
          <ul>
            <li>Follow instructions</li>
            <li>Give helpful, clear responses</li>
            <li>Be polite and professional</li>
            <li>Refuse harmful requests</li>
          </ul>

          <h3>Step 3: RLHF (Learning from Human Feedback)</h3>
          <p><strong>Reinforcement Learning from Human Feedback</strong> is the secret sauce. Human raters compare different responses and rank them from best to worst. The model learns to prefer the kind of answers humans rate highly.</p>
          <div class="example-box">
            <strong>Analogy:</strong> This is like a restaurant chef getting feedback from food critics. "This dish was great, but this one needs more seasoning." Over time, the chef learns exactly what people want.
          </div>

          <div class="callout">
            <strong>🎯 Key Takeaway:</strong> ChatGPT is trained in three stages: (1) reading massive text data, (2) learning from example conversations, and (3) improving based on human feedback ratings.
          </div>
        `,
      },
      {
        id: "llms-chatgpt-3",
        moduleId: "llms-chatgpt",
        title: "Tokens and Text Generation",
        order: 3,
        xpReward: 10,
        content: `
          <h2>Understanding Tokens</h2>
          <p>LLMs don't actually read words the way we do. They break text into <strong>tokens</strong> — small chunks that might be words, parts of words, or even individual characters.</p>

          <h3>What Are Tokens?</h3>
          <ul>
            <li>Common words = 1 token: "the", "hello", "cat"</li>
            <li>Longer words = multiple tokens: "un-believ-able" = 3 tokens</li>
            <li>A typical sentence = 15–20 tokens</li>
            <li>1 page of text ≈ 500 tokens</li>
          </ul>
          <div class="example-box">
            <strong>Example:</strong> "ChatGPT is amazing" breaks into roughly 4 tokens: "Chat", "GPT", " is", " amazing"
          </div>

          <h3>How Text Generation Works</h3>
          <p>When you send ChatGPT a message, here's what happens behind the scenes:</p>
          <ol>
            <li>Your message is broken into tokens</li>
            <li>The model processes all tokens and calculates probabilities for what should come next</li>
            <li>It picks the next token (with some randomness to keep things creative)</li>
            <li>It adds that token to the response and repeats the process</li>
            <li>This continues until it generates a complete answer</li>
          </ol>

          <h3>Why Does This Matter?</h3>
          <p>Understanding tokens helps explain:</p>
          <ul>
            <li><strong>Pricing:</strong> AI services charge per token, so longer conversations cost more</li>
            <li><strong>Context limits:</strong> Models can only handle a certain number of tokens at once (their "context window")</li>
            <li><strong>Speed:</strong> Responses are generated one token at a time, which is why you see text appearing word by word</li>
          </ul>

          <div class="callout">
            <strong>🎯 Key Takeaway:</strong> LLMs process text as tokens (word chunks) and generate responses one token at a time by predicting the most likely next piece. This is why AI responses appear to stream in gradually.
          </div>
        `,
      },
      {
        id: "llms-chatgpt-4",
        moduleId: "llms-chatgpt",
        title: "Hallucinations and Limitations",
        order: 4,
        xpReward: 10,
        content: `
          <h2>When AI Gets Things Wrong</h2>
          <p>Despite being impressive, LLMs have significant limitations. Understanding these helps you use AI tools more effectively and safely.</p>

          <h3>What Are Hallucinations?</h3>
          <p>An AI <strong>hallucination</strong> is when the model confidently generates information that is completely made up. It doesn't "know" it's wrong — it's just predicting plausible-sounding text.</p>
          <div class="example-box">
            <strong>Example:</strong> Ask ChatGPT for a list of academic papers on a topic, and it might invent realistic-looking paper titles, author names, and journal references that don't actually exist.
          </div>

          <h3>Why Do Hallucinations Happen?</h3>
          <ul>
            <li>The model is trained to generate <em>plausible</em> text, not necessarily <em>true</em> text</li>
            <li>It doesn't have a real understanding of truth — it patterns match</li>
            <li>When it doesn't have the answer, it fills in the gaps with what "sounds right"</li>
            <li>It can't verify facts against a database in real-time (unless given tools to do so)</li>
          </ul>

          <h3>Other Key Limitations</h3>
          <ul>
            <li><strong>Knowledge cutoff:</strong> The model only knows what was in its training data up to a certain date</li>
            <li><strong>No real understanding:</strong> It processes patterns in text, but doesn't truly "understand" concepts the way humans do</li>
            <li><strong>Bias:</strong> It inherits biases present in its training data</li>
            <li><strong>Math struggles:</strong> LLMs are not calculators — they can make arithmetic mistakes</li>
            <li><strong>Context limits:</strong> Very long conversations may cause it to "forget" earlier parts</li>
          </ul>

          <h3>How to Protect Yourself</h3>
          <ol>
            <li><strong>Always verify</strong> important facts from AI responses</li>
            <li><strong>Don't blindly trust</strong> citations, statistics, or dates</li>
            <li><strong>Cross-reference</strong> with reliable sources</li>
            <li><strong>Be especially careful</strong> with medical, legal, or financial advice</li>
          </ol>

          <div class="callout">
            <strong>🎯 Key Takeaway:</strong> AI can confidently say things that are completely wrong (hallucinate). Always verify important information. LLMs are powerful tools, but they're not infallible truth machines.
          </div>
        `,
      },
    ],
    quiz: [
      {
        id: "llms-chatgpt-q1",
        moduleId: "llms-chatgpt",
        question: "At its core, how does an LLM generate text?",
        options: [
          "It searches the internet for answers",
          "It predicts the most likely next token based on patterns",
          "It copies text from its training data",
          "It understands concepts like a human brain",
        ],
        correctAnswer: 1,
        explanation: "LLMs generate text by predicting the most probable next token (word chunk) based on patterns learned during training. They don't search the internet or copy text directly.",
      },
      {
        id: "llms-chatgpt-q2",
        moduleId: "llms-chatgpt",
        question: 'What is "RLHF" in the context of training ChatGPT?',
        options: [
          "Really Large Hidden Files",
          "Reinforcement Learning from Human Feedback",
          "Rapid Language Handling Framework",
          "Real-time Language Help Feature",
        ],
        correctAnswer: 1,
        explanation: "RLHF stands for Reinforcement Learning from Human Feedback. Human raters rank AI responses, and the model learns to produce the kind of answers humans prefer.",
      },
      {
        id: "llms-chatgpt-q3",
        moduleId: "llms-chatgpt",
        question: 'What is an AI "hallucination"?',
        options: [
          "When AI sees things in images that aren't there",
          "When AI confidently generates false information",
          "When AI crashes or freezes",
          "When AI becomes self-aware",
        ],
        correctAnswer: 1,
        explanation: "An AI hallucination is when the model generates information that sounds confident and plausible but is actually made up or factually incorrect.",
      },
      {
        id: "llms-chatgpt-q4",
        moduleId: "llms-chatgpt",
        question: "What is a 'token' in the context of LLMs?",
        options: [
          "A security code for accessing the AI",
          "A small chunk of text (word or part of a word)",
          "A type of cryptocurrency",
          "A physical device needed to use AI",
        ],
        correctAnswer: 1,
        explanation: "A token is a small chunk of text — often a word or part of a word — that LLMs use to process and generate language. Models read and produce text one token at a time.",
      },
    ],
  },
  {
    id: "prompt-engineering",
    title: "Prompt Engineering Basics",
    description: "Learn how to write effective prompts to get better results from AI tools like ChatGPT.",
    icon: "Pencil",
    order: 3,
    color: "from-green-500 to-green-700",
    lessons: [
      {
        id: "prompt-engineering-1",
        moduleId: "prompt-engineering",
        title: "What is Prompt Engineering?",
        order: 1,
        xpReward: 10,
        content: `
          <h2>The Art of Talking to AI</h2>
          <p><strong>Prompt engineering</strong> is the skill of crafting instructions (prompts) that help AI give you the best possible responses. Think of it as learning to ask the right questions.</p>

          <h3>Why Does It Matter?</h3>
          <p>The same AI can give you a mediocre answer or an amazing one, depending entirely on how you ask. The quality of your prompt determines the quality of the output.</p>

          <div class="example-box">
            <strong>Weak prompt:</strong> "Tell me about dogs"<br/>
            <strong>Strong prompt:</strong> "Write a 200-word beginner's guide to adopting a rescue dog, covering the top 3 things first-time dog owners should know. Use a friendly, encouraging tone."
          </div>

          <h3>The GIGO Principle</h3>
          <p><strong>Garbage In, Garbage Out.</strong> Vague, unclear prompts produce vague, unhelpful responses. Specific, well-structured prompts produce specific, useful responses.</p>

          <h3>Key Elements of a Good Prompt</h3>
          <ul>
            <li><strong>Context:</strong> Give background information the AI needs</li>
            <li><strong>Task:</strong> Clearly state what you want the AI to do</li>
            <li><strong>Format:</strong> Specify how you want the output structured</li>
            <li><strong>Tone:</strong> Indicate the style or voice you want</li>
            <li><strong>Constraints:</strong> Set boundaries (word count, what to include/exclude)</li>
          </ul>

          <div class="callout">
            <strong>🎯 Key Takeaway:</strong> Prompt engineering is about giving AI clear, specific instructions. Better prompts = better results. It's like being a good manager — the clearer your instructions, the better your team performs.
          </div>
        `,
      },
      {
        id: "prompt-engineering-2",
        moduleId: "prompt-engineering",
        title: "Writing Effective Prompts",
        order: 2,
        xpReward: 10,
        content: `
          <h2>Five Rules for Better Prompts</h2>

          <h3>Rule 1: Be Specific</h3>
          <p>Don't say "write something about marketing." Instead, say exactly what you need.</p>
          <div class="example-box">
            <strong>Before:</strong> "Help me with marketing"<br/>
            <strong>After:</strong> "Write 5 Instagram caption ideas for a small bakery promoting their new sourdough bread. Include relevant hashtags."
          </div>

          <h3>Rule 2: Give Context</h3>
          <p>Tell the AI who you are, who it's writing for, and any relevant background.</p>
          <div class="example-box">
            <strong>Before:</strong> "Write an email"<br/>
            <strong>After:</strong> "I'm a freelance designer. Write a polite follow-up email to a client who hasn't responded to my project proposal in 2 weeks."
          </div>

          <h3>Rule 3: Assign a Role</h3>
          <p>Tell the AI to act as a specific expert. This focuses its responses.</p>
          <div class="example-box">
            "Act as an experienced nutritionist. Create a simple 7-day meal plan for someone trying to eat healthier on a budget of $50/week."
          </div>

          <h3>Rule 4: Specify the Format</h3>
          <p>Tell the AI exactly how you want the information structured.</p>
          <div class="example-box">
            "List the pros and cons of remote work in a two-column table format. Include at least 5 items in each column."
          </div>

          <h3>Rule 5: Iterate and Refine</h3>
          <p>Your first prompt doesn't have to be perfect. Review the response and ask for adjustments.</p>
          <div class="example-box">
            "That's good, but make it more casual and add a personal anecdote about working from a coffee shop."
          </div>

          <div class="callout">
            <strong>🎯 Key Takeaway:</strong> Great prompts are specific, provide context, assign roles, specify formats, and get refined through iteration. You don't need to get it perfect on the first try!
          </div>
        `,
      },
      {
        id: "prompt-engineering-3",
        moduleId: "prompt-engineering",
        title: "Common Prompt Patterns",
        order: 3,
        xpReward: 10,
        content: `
          <h2>Prompt Patterns That Always Work</h2>
          <p>Here are proven prompt patterns you can reuse for different situations.</p>

          <h3>1. The Step-by-Step Pattern</h3>
          <p>Ask the AI to think through a problem step by step. This leads to more thorough, accurate answers.</p>
          <div class="example-box">
            "Explain step by step how to start a YouTube channel from scratch. Number each step and include a brief explanation for each."
          </div>

          <h3>2. The Expert Panel Pattern</h3>
          <p>Ask the AI to consider multiple perspectives.</p>
          <div class="example-box">
            "I want to start a small business. Give me advice from three perspectives: a financial advisor, a marketing expert, and a seasoned entrepreneur."
          </div>

          <h3>3. The Before/After Pattern</h3>
          <p>Ask the AI to improve something you've already written.</p>
          <div class="example-box">
            "Here's my LinkedIn bio: [your text]. Rewrite it to sound more professional and engaging while keeping it under 300 characters."
          </div>

          <h3>4. The Template Pattern</h3>
          <p>Ask the AI to create a reusable template you can fill in later.</p>
          <div class="example-box">
            "Create a template for a weekly team status update email. Include sections for: accomplishments, challenges, next week's priorities, and help needed."
          </div>

          <h3>5. The Simplify Pattern</h3>
          <p>Ask the AI to explain complex things in simple terms.</p>
          <div class="example-box">
            "Explain blockchain technology as if I'm a 10-year-old. Use a simple analogy."
          </div>

          <div class="callout">
            <strong>🎯 Key Takeaway:</strong> You don't need to reinvent the wheel every time. Use proven patterns — step-by-step, expert panel, before/after, templates, and simplification — as starting points for your prompts.
          </div>
        `,
      },
      {
        id: "prompt-engineering-4",
        moduleId: "prompt-engineering",
        title: "Advanced Tips and Tricks",
        order: 4,
        xpReward: 10,
        content: `
          <h2>Level Up Your Prompting</h2>

          <h3>Few-Shot Prompting</h3>
          <p>Give the AI examples of what you want before asking it to generate something. This is incredibly effective.</p>
          <div class="example-box">
            "Here are examples of product descriptions I like:<br/>
            Product: Blue sneakers → 'Step into comfort with our cloud-soft blue sneakers — perfect for all-day wear.'<br/>
            Product: Red jacket → 'Turn heads with this bold red jacket that combines style with warmth.'<br/><br/>
            Now write one for: Product: Green backpack"
          </div>

          <h3>Chain of Thought</h3>
          <p>For complex problems, explicitly ask the AI to show its reasoning.</p>
          <div class="example-box">
            "A store has 45 apples. It sells 12 in the morning and receives a shipment of 30. Then 18 more are sold. How many apples are left? Show your reasoning step by step."
          </div>

          <h3>Setting Constraints</h3>
          <p>Use specific constraints to get more useful outputs.</p>
          <ul>
            <li>"In exactly 3 sentences..."</li>
            <li>"Using only words a 5th grader would know..."</li>
            <li>"Without using any jargon..."</li>
            <li>"In bullet point format with no more than 7 points..."</li>
          </ul>

          <h3>Negative Prompting</h3>
          <p>Tell the AI what you DON'T want. This can be just as helpful as saying what you do want.</p>
          <div class="example-box">
            "Write a product description for a smartwatch. Don't use buzzwords like 'revolutionary' or 'game-changing.' Don't make it longer than 50 words. Don't use exclamation marks."
          </div>

          <h3>System-Level Thinking</h3>
          <p>For ongoing tasks, set up a "system message" at the start of your conversation.</p>
          <div class="example-box">
            "For the rest of this conversation, you are my personal writing coach. Always: (1) give specific, actionable feedback (2) provide an improved version of any text I share (3) explain WHY each change makes the writing better."
          </div>

          <div class="callout">
            <strong>🎯 Key Takeaway:</strong> Advanced techniques like few-shot examples, chain of thought, constraints, and negative prompting help you get precise, high-quality output from AI. Experiment with these in your daily AI use!
          </div>
        `,
      },
    ],
    quiz: [
      {
        id: "prompt-engineering-q1",
        moduleId: "prompt-engineering",
        question: "What does 'GIGO' stand for in prompt engineering?",
        options: [
          "Get Input, Get Output",
          "Garbage In, Garbage Out",
          "Generate Ideas, Generate Outcomes",
          "Good Interface, Good Output",
        ],
        correctAnswer: 1,
        explanation: "GIGO stands for 'Garbage In, Garbage Out' — vague prompts produce vague responses, while specific prompts produce specific, useful responses.",
      },
      {
        id: "prompt-engineering-q2",
        moduleId: "prompt-engineering",
        question: "What is 'few-shot prompting'?",
        options: [
          "Asking very short questions",
          "Only using the AI a few times",
          "Providing examples of desired output before asking for new content",
          "Taking multiple screenshots of AI responses",
        ],
        correctAnswer: 2,
        explanation: "Few-shot prompting means giving the AI a few examples of the kind of output you want before asking it to generate something new. The examples help guide the AI's style and format.",
      },
      {
        id: "prompt-engineering-q3",
        moduleId: "prompt-engineering",
        question: "Which of these is the BEST prompt?",
        options: [
          "Write about cooking",
          "Tell me something interesting",
          "Act as a chef. Write a beginner-friendly recipe for pasta carbonara with exactly 5 steps. Keep ingredients to under 6 items.",
          "Help me",
        ],
        correctAnswer: 2,
        explanation: "This prompt is best because it assigns a role (chef), gives a specific task (recipe for pasta carbonara), specifies format (5 steps), and sets constraints (under 6 ingredients).",
      },
      {
        id: "prompt-engineering-q4",
        moduleId: "prompt-engineering",
        question: "What is 'negative prompting'?",
        options: [
          "Being rude to the AI",
          "Telling the AI what NOT to include in its response",
          "Giving the AI negative feedback",
          "Using the AI for negative purposes",
        ],
        correctAnswer: 1,
        explanation: "Negative prompting means specifying what you don't want in the output, like 'Don't use jargon' or 'Avoid buzzwords.' It helps narrow down the response to exactly what you need.",
      },
    ],
  },
  {
    id: "ai-ethics",
    title: "AI Ethics & Bias",
    description: "Understand the ethical challenges of AI, including bias, fairness, privacy, and responsible use.",
    icon: "Scale",
    order: 4,
    color: "from-orange-500 to-orange-700",
    lessons: [
      {
        id: "ai-ethics-1",
        moduleId: "ai-ethics",
        title: "Understanding AI Bias",
        order: 1,
        xpReward: 10,
        content: `
          <h2>Where Does AI Bias Come From?</h2>
          <p>AI systems can be biased — and often are. But the bias doesn't come from the AI itself. It comes from <strong>the data it's trained on</strong> and <strong>the humans who build it</strong>.</p>

          <h3>The Mirror Problem</h3>
          <p>AI holds up a mirror to society. If the training data contains biases (and it inevitably does, because human-generated data reflects human biases), the AI will learn and potentially amplify those biases.</p>

          <div class="example-box">
            <strong>Real-World Example:</strong> In 2018, Amazon discovered their AI recruiting tool was biased against women. Why? It was trained on 10 years of resumes — and most came from men (because tech has historically been male-dominated). The AI learned to prefer male candidates.
          </div>

          <h3>Types of Bias in AI</h3>
          <ul>
            <li><strong>Training data bias:</strong> The data doesn't represent all groups equally</li>
            <li><strong>Selection bias:</strong> Choosing data that isn't representative of the real world</li>
            <li><strong>Confirmation bias:</strong> Building AI that confirms existing beliefs rather than challenging them</li>
            <li><strong>Measurement bias:</strong> Using proxy measurements that unfairly advantage or disadvantage certain groups</li>
          </ul>

          <h3>Why It's Dangerous</h3>
          <p>Unlike human bias (which we can sometimes catch and correct), AI bias can affect millions of decisions at scale — in hiring, lending, criminal justice, and healthcare — often without anyone noticing.</p>

          <div class="callout">
            <strong>🎯 Key Takeaway:</strong> AI bias comes from biased training data and the choices humans make when building AI systems. Because AI operates at scale, even small biases can have massive real-world impact.
          </div>
        `,
      },
      {
        id: "ai-ethics-2",
        moduleId: "ai-ethics",
        title: "Fairness and Transparency",
        order: 2,
        xpReward: 10,
        content: `
          <h2>Making AI Fair and Transparent</h2>

          <h3>The Black Box Problem</h3>
          <p>Many AI systems are "black boxes" — even their creators can't fully explain <em>why</em> the AI made a specific decision. This is a problem when AI is making important decisions about people's lives.</p>
          <div class="example-box">
            <strong>Example:</strong> If an AI denies your loan application, don't you deserve to know why? But if even the bank can't explain the AI's reasoning, that's a transparency problem.
          </div>

          <h3>Explainable AI (XAI)</h3>
          <p>There's a growing movement toward <strong>Explainable AI</strong> — AI systems that can show their work and explain their decisions in terms humans can understand.</p>

          <h3>Principles of Fair AI</h3>
          <ul>
            <li><strong>Equal treatment:</strong> AI should treat similar cases similarly regardless of race, gender, age, or other protected characteristics</li>
            <li><strong>Equal opportunity:</strong> AI should provide equal access to opportunities across all groups</li>
            <li><strong>Accountability:</strong> Someone should be responsible when AI makes mistakes</li>
            <li><strong>Transparency:</strong> People should know when AI is being used in decisions that affect them</li>
            <li><strong>Right to appeal:</strong> People should be able to challenge AI-made decisions</li>
          </ul>

          <h3>What Companies Are Doing</h3>
          <p>Many organizations now have AI ethics boards, conduct regular bias audits, and publish transparency reports. Regulations like the EU AI Act are also being developed to ensure AI is used responsibly.</p>

          <div class="callout">
            <strong>🎯 Key Takeaway:</strong> Fair AI means being transparent about how AI makes decisions, ensuring equal treatment, and having accountability when things go wrong. It's an ongoing challenge that requires constant vigilance.
          </div>
        `,
      },
      {
        id: "ai-ethics-3",
        moduleId: "ai-ethics",
        title: "Privacy and AI",
        order: 3,
        xpReward: 10,
        content: `
          <h2>AI and Your Privacy</h2>
          <p>AI systems are hungry for data — and much of that data is personal. Understanding the privacy implications helps you make informed choices about the AI tools you use.</p>

          <h3>How AI Uses Your Data</h3>
          <ul>
            <li><strong>Training:</strong> Your conversations, searches, and interactions may be used to train AI models</li>
            <li><strong>Personalization:</strong> AI uses your behavior data to customize experiences (recommendations, ads)</li>
            <li><strong>Analysis:</strong> Companies use AI to analyze patterns in customer data</li>
          </ul>

          <div class="example-box">
            <strong>Things to consider:</strong> When you type a message into ChatGPT, where does that data go? Is it stored? Could it be used to train future models? Is it possible someone else could see it?
          </div>

          <h3>Privacy Concerns</h3>
          <ul>
            <li><strong>Data collection:</strong> AI systems often collect more data than necessary</li>
            <li><strong>Facial recognition:</strong> AI can identify you in public without your knowledge or consent</li>
            <li><strong>Voice data:</strong> Smart speakers record and process conversations</li>
            <li><strong>Deepfakes:</strong> AI can create convincing fake videos/audio of real people</li>
            <li><strong>Data breaches:</strong> Stored personal data can be hacked or leaked</li>
          </ul>

          <h3>Protecting Your Privacy</h3>
          <ol>
            <li>Read privacy policies (or at least the summary) of AI tools you use</li>
            <li>Don't share sensitive personal information (SSN, passwords) with AI chatbots</li>
            <li>Use privacy settings when available (opt-out of training data collection)</li>
            <li>Be cautious with AI apps that request unnecessary permissions</li>
            <li>Understand that "free" AI tools often mean <em>you're</em> the product (your data pays)</li>
          </ol>

          <div class="callout">
            <strong>🎯 Key Takeaway:</strong> AI tools collect and use personal data in various ways. Be mindful of what you share, check privacy settings, and remember that your data has value. Stay informed and make conscious choices.
          </div>
        `,
      },
      {
        id: "ai-ethics-4",
        moduleId: "ai-ethics",
        title: "Responsible AI Use",
        order: 4,
        xpReward: 10,
        content: `
          <h2>Being a Responsible AI User</h2>
          <p>As AI becomes a bigger part of daily life, each of us has a role to play in using it responsibly. Here's your practical guide.</p>

          <h3>The Responsibility Framework</h3>

          <h4>1. Verify Before You Trust</h4>
          <p>AI can make mistakes. Always double-check important information, especially for:</p>
          <ul>
            <li>Medical or health advice</li>
            <li>Legal information</li>
            <li>Financial decisions</li>
            <li>Academic citations and facts</li>
          </ul>

          <h4>2. Be Honest About AI Use</h4>
          <p>If you use AI to help write something, be transparent about it when appropriate. Many schools and workplaces now have AI use policies.</p>

          <h4>3. Don't Weaponize AI</h4>
          <p>Using AI to create misinformation, deepfakes, spam, or to harass others is unethical and often illegal.</p>

          <h4>4. Consider the Impact</h4>
          <p>Think about how your use of AI affects others. AI-generated content that spreads misinformation can harm real people.</p>

          <h4>5. Stay Informed</h4>
          <p>AI is evolving rapidly. Stay up-to-date on new capabilities, risks, and best practices.</p>

          <h3>AI in the Workplace</h3>
          <ul>
            <li>Follow your company's AI usage policy</li>
            <li>Don't input confidential business data into public AI tools</li>
            <li>Use AI as a tool to enhance your work, not replace critical thinking</li>
            <li>Be transparent with colleagues about AI-assisted work</li>
          </ul>

          <div class="callout">
            <strong>🎯 Key Takeaway:</strong> Responsible AI use means verifying outputs, being transparent about AI usage, protecting sensitive data, and considering the broader impact. AI is a powerful tool — use it wisely and ethically.
          </div>
        `,
      },
    ],
    quiz: [
      {
        id: "ai-ethics-q1",
        moduleId: "ai-ethics",
        question: "Where does AI bias primarily come from?",
        options: [
          "The AI deliberately chooses to be biased",
          "Biased training data and human decisions during development",
          "Computer hardware limitations",
          "The programming language used",
        ],
        correctAnswer: 1,
        explanation: "AI bias comes from biased training data (which reflects existing human biases) and the decisions humans make when designing and building AI systems.",
      },
      {
        id: "ai-ethics-q2",
        moduleId: "ai-ethics",
        question: "What is the 'black box problem' in AI?",
        options: [
          "AI computers are painted black",
          "AI systems can break down unexpectedly",
          "Even creators can't fully explain why AI made a specific decision",
          "AI only works in dark environments",
        ],
        correctAnswer: 2,
        explanation: "The 'black box problem' refers to the fact that many AI systems make decisions through processes so complex that even their creators can't fully explain why a particular decision was made.",
      },
      {
        id: "ai-ethics-q3",
        moduleId: "ai-ethics",
        question: "What should you NEVER share with AI chatbots?",
        options: [
          "General knowledge questions",
          "Creative writing requests",
          "Sensitive personal information like passwords or SSN",
          "Recipe ideas",
        ],
        correctAnswer: 2,
        explanation: "You should never share sensitive personal information like passwords, Social Security numbers, or confidential data with AI chatbots, as this data could be stored, leaked, or used in training.",
      },
      {
        id: "ai-ethics-q4",
        moduleId: "ai-ethics",
        question: "What is a 'deepfake'?",
        options: [
          "A very deep website on the internet",
          "An AI-generated fake video or audio of a real person",
          "A type of computer virus",
          "A deep learning algorithm",
        ],
        correctAnswer: 1,
        explanation: "A deepfake is an AI-generated fake video or audio that makes it appear a real person said or did something they didn't. They're a growing concern for misinformation and privacy.",
      },
    ],
  },
  {
    id: "ai-everyday",
    title: "AI in Everyday Life",
    description: "Explore how AI powers the technology you use daily — from Netflix recommendations to voice assistants.",
    icon: "Home",
    order: 5,
    color: "from-teal-500 to-teal-700",
    lessons: [
      {
        id: "ai-everyday-1",
        moduleId: "ai-everyday",
        title: "Recommendation Systems",
        order: 1,
        xpReward: 10,
        content: `
          <h2>How AI Knows What You'll Like</h2>
          <p>Ever wonder how Netflix seems to know exactly what you want to watch? Or how Spotify creates playlists that feel personally curated? That's AI-powered recommendation systems at work.</p>

          <h3>How Recommendations Work</h3>

          <h4>Content-Based Filtering</h4>
          <p>The AI looks at <em>what</em> you've liked before and finds similar things.</p>
          <div class="example-box">
            <strong>Example:</strong> You watched 3 sci-fi movies → Netflix recommends more sci-fi movies. Simple pattern matching.
          </div>

          <h4>Collaborative Filtering</h4>
          <p>The AI finds people with similar tastes to yours and recommends what <em>they</em> liked.</p>
          <div class="example-box">
            <strong>Example:</strong> Users who liked Movies A, B, and C (like you did) also loved Movie D → Netflix recommends Movie D to you.
          </div>

          <h4>Hybrid Approach</h4>
          <p>Most modern systems combine both methods, plus consider factors like time of day, trending content, and even your mood patterns.</p>

          <h3>Where You See Recommendations</h3>
          <ul>
            <li><strong>Netflix/YouTube:</strong> "Because you watched..."</li>
            <li><strong>Amazon:</strong> "Customers who bought this also bought..."</li>
            <li><strong>Spotify:</strong> Discover Weekly, Daily Mix playlists</li>
            <li><strong>Social media:</strong> Your entire feed is AI-curated</li>
            <li><strong>News apps:</strong> Stories selected based on your reading habits</li>
          </ul>

          <h3>The Filter Bubble</h3>
          <p>There's a downside: recommendations can create a <strong>filter bubble</strong> — where you only see content that reinforces your existing preferences and views, missing diverse perspectives.</p>

          <div class="callout">
            <strong>🎯 Key Takeaway:</strong> Recommendation AI analyzes your behavior and finds patterns to suggest content you'll probably enjoy. It's incredibly useful but can create echo chambers. Be aware and actively seek diverse content!
          </div>
        `,
      },
      {
        id: "ai-everyday-2",
        moduleId: "ai-everyday",
        title: "Voice Assistants & Smart Devices",
        order: 2,
        xpReward: 10,
        content: `
          <h2>Hey Siri, How Do You Work?</h2>
          <p>Voice assistants like Siri, Alexa, and Google Assistant use multiple AI technologies working together to understand and respond to you.</p>

          <h3>The Pipeline: From Sound to Response</h3>
          <ol>
            <li><strong>Wake word detection:</strong> The device listens for "Hey Siri" or "Alexa" using a small, always-on AI model</li>
            <li><strong>Speech-to-text:</strong> Your voice is converted to text using speech recognition AI</li>
            <li><strong>Natural Language Understanding:</strong> AI figures out what you <em>mean</em>, not just what you said</li>
            <li><strong>Action:</strong> The system performs the task (set timer, play music, answer question)</li>
            <li><strong>Text-to-speech:</strong> The response is converted back to natural-sounding speech</li>
          </ol>

          <div class="example-box">
            <strong>Example:</strong> "Hey Siri, what's the weather like tomorrow?"<br/>
            → Wake word detected → Speech converted to text → AI understands you want a weather forecast for tomorrow → Fetches weather data → Speaks the answer back to you. All in about 2 seconds!
          </div>

          <h3>Smart Home AI</h3>
          <p>Beyond voice assistants, AI powers many smart home devices:</p>
          <ul>
            <li><strong>Smart thermostats:</strong> Learn your schedule and adjust temperature automatically</li>
            <li><strong>Robot vacuums:</strong> Map your home and plan efficient cleaning routes</li>
            <li><strong>Smart cameras:</strong> Distinguish between people, pets, and packages</li>
            <li><strong>Smart lighting:</strong> Adjust based on time, weather, and your habits</li>
          </ul>

          <div class="callout">
            <strong>🎯 Key Takeaway:</strong> Voice assistants combine multiple AI systems (speech recognition, language understanding, text-to-speech) to create a seamless conversational experience. Smart home devices use AI to learn your habits and automate your environment.
          </div>
        `,
      },
      {
        id: "ai-everyday-3",
        moduleId: "ai-everyday",
        title: "AI in Search & Social Media",
        order: 3,
        xpReward: 10,
        content: `
          <h2>How AI Shapes What You See Online</h2>
          <p>Every time you search Google or scroll through social media, AI is working behind the scenes to decide what you see.</p>

          <h3>AI in Search Engines</h3>
          <p>When you Google something, AI does much more than match keywords:</p>
          <ul>
            <li><strong>Understanding intent:</strong> "Apple" — are you looking for the fruit or the company? AI figures it out from context</li>
            <li><strong>Ranking results:</strong> AI evaluates thousands of factors to rank the most relevant pages first</li>
            <li><strong>Featured snippets:</strong> AI extracts the best answer and shows it at the top</li>
            <li><strong>Spell checking:</strong> "Did you mean..." is powered by AI</li>
            <li><strong>Image search:</strong> AI understands what's in photos so you can search for "sunset over mountains"</li>
          </ul>

          <h3>AI in Social Media</h3>
          <p>Social media platforms use AI extensively:</p>
          <ul>
            <li><strong>News feed:</strong> AI decides the order of posts you see (not chronological!)</li>
            <li><strong>Content moderation:</strong> AI flags and removes harmful content</li>
            <li><strong>Ad targeting:</strong> AI matches ads to users most likely to be interested</li>
            <li><strong>Face tagging:</strong> AI suggests who's in your photos</li>
            <li><strong>Trending topics:</strong> AI identifies emerging conversations</li>
          </ul>

          <h3>The Engagement Algorithm</h3>
          <p>Social media AI is designed to maximize <strong>engagement</strong> — keeping you scrolling, clicking, and interacting. It learns what you respond to emotionally and shows you more of that. This can be problematic when:</p>
          <ul>
            <li>Outrage-inducing content gets more engagement (and thus more visibility)</li>
            <li>Misinformation spreads because it generates strong reactions</li>
            <li>You get trapped in feedback loops that can affect mental health</li>
          </ul>

          <div class="callout">
            <strong>🎯 Key Takeaway:</strong> AI curates everything you see online — search results, social media feeds, and ads. Understanding this helps you be a more critical consumer of online information and recognize when algorithms are influencing your behavior.
          </div>
        `,
      },
      {
        id: "ai-everyday-4",
        moduleId: "ai-everyday",
        title: "AI in Healthcare & Transportation",
        order: 4,
        xpReward: 10,
        content: `
          <h2>AI Making a Real Difference</h2>
          <p>Some of the most exciting AI applications are in healthcare and transportation, where AI can literally save lives.</p>

          <h3>AI in Healthcare</h3>

          <h4>Medical Imaging</h4>
          <p>AI can analyze X-rays, MRIs, and CT scans to detect diseases — sometimes more accurately than human doctors.</p>
          <div class="example-box">
            <strong>Real Impact:</strong> AI systems can detect breast cancer in mammograms with 11.5% more accuracy than human radiologists, and can spot diabetic eye disease from retinal scans.
          </div>

          <h4>Drug Discovery</h4>
          <p>Developing a new drug traditionally takes 10-15 years. AI can analyze molecular structures and predict which compounds might work, potentially cutting this time dramatically.</p>

          <h4>Personalized Medicine</h4>
          <p>AI analyzes your genetic data, medical history, and lifestyle to recommend treatments tailored specifically to you, rather than one-size-fits-all approaches.</p>

          <h3>AI in Transportation</h3>

          <h4>Self-Driving Cars</h4>
          <p>Autonomous vehicles use AI to:</p>
          <ul>
            <li>See the road using cameras, radar, and lidar sensors</li>
            <li>Identify pedestrians, other cars, traffic signs, and lane markings</li>
            <li>Predict what other drivers and pedestrians might do</li>
            <li>Make driving decisions in real time</li>
          </ul>

          <h4>Traffic Management</h4>
          <p>Cities use AI to optimize traffic flow, adjust traffic light timing, and reduce congestion. Google Maps uses AI to predict traffic and suggest the fastest routes.</p>

          <h4>Ride-Sharing</h4>
          <p>Uber and Lyft use AI to match riders with drivers, calculate fares, predict demand (surge pricing), and optimize driver routes.</p>

          <div class="callout">
            <strong>🎯 Key Takeaway:</strong> AI is transforming healthcare (faster diagnoses, drug discovery, personalized treatment) and transportation (self-driving cars, traffic optimization). These applications show AI's potential to improve and save lives at scale.
          </div>
        `,
      },
    ],
    quiz: [
      {
        id: "ai-everyday-q1",
        moduleId: "ai-everyday",
        question: "What is 'collaborative filtering' in recommendation systems?",
        options: [
          "Multiple humans manually selecting recommendations",
          "Finding people with similar tastes and recommending what they liked",
          "AI collaborating with other AI systems",
          "Filtering out collaborative content",
        ],
        correctAnswer: 1,
        explanation: "Collaborative filtering finds users with similar tastes to yours and recommends items that those similar users enjoyed, based on the idea that people with overlapping preferences tend to like the same things.",
      },
      {
        id: "ai-everyday-q2",
        moduleId: "ai-everyday",
        question: "What is a 'filter bubble'?",
        options: [
          "A water filtration device",
          "When AI only shows you content that matches your existing views and preferences",
          "A type of spam filter",
          "A privacy protection tool",
        ],
        correctAnswer: 1,
        explanation: "A filter bubble is when recommendation algorithms only show you content that aligns with your existing interests and views, potentially isolating you from diverse perspectives and opposing viewpoints.",
      },
      {
        id: "ai-everyday-q3",
        moduleId: "ai-everyday",
        question: "What is the FIRST thing a voice assistant does when you speak to it?",
        options: [
          "Searches the internet",
          "Converts your speech to text",
          "Detects the wake word (like 'Hey Siri')",
          "Sends data to the cloud",
        ],
        correctAnswer: 2,
        explanation: "The first step is wake word detection — the device listens for its activation phrase (like 'Hey Siri' or 'Alexa') before doing anything else. Only after the wake word is detected does it start processing your request.",
      },
      {
        id: "ai-everyday-q4",
        moduleId: "ai-everyday",
        question: "How can AI help in drug discovery?",
        options: [
          "It replaces all human scientists",
          "It analyzes molecular structures to predict effective compounds faster",
          "It manufactures the drugs",
          "It runs clinical trials on its own",
        ],
        correctAnswer: 1,
        explanation: "AI helps in drug discovery by analyzing vast numbers of molecular structures and predicting which compounds might be effective, significantly speeding up the research process that traditionally takes 10-15 years.",
      },
    ],
  },
  {
    id: "hands-on-ai",
    title: "Hands-On: Using AI Tools",
    description: "Get practical experience using AI tools for writing, learning, research, and creative projects — no coding required.",
    icon: "Rocket",
    order: 6,
    color: "from-pink-500 to-pink-700",
    lessons: [
      {
        id: "hands-on-ai-1",
        moduleId: "hands-on-ai",
        title: "Getting Started with AI Assistants",
        order: 1,
        xpReward: 10,
        content: `
          <h2>Your First Steps with AI Tools</h2>
          <p>Ready to start using AI? Here's a practical guide to getting started with AI assistants like ChatGPT, Claude, and Gemini.</p>

          <h3>Popular AI Assistants</h3>
          <table>
            <thead>
              <tr><th>Tool</th><th>Made By</th><th>Best For</th><th>Free Tier?</th></tr>
            </thead>
            <tbody>
              <tr><td>ChatGPT</td><td>OpenAI</td><td>General purpose, coding, writing</td><td>Yes</td></tr>
              <tr><td>Claude</td><td>Anthropic</td><td>Long documents, analysis, careful reasoning</td><td>Yes</td></tr>
              <tr><td>Gemini</td><td>Google</td><td>Integration with Google services, multimodal</td><td>Yes</td></tr>
              <tr><td>Copilot</td><td>Microsoft</td><td>Integration with Office apps, web search</td><td>Yes</td></tr>
            </tbody>
          </table>

          <h3>Getting Started Checklist</h3>
          <ol>
            <li>Choose a tool (ChatGPT is a great starting point)</li>
            <li>Create a free account</li>
            <li>Start with simple questions to get comfortable</li>
            <li>Gradually try more complex prompts</li>
            <li>Experiment with different types of requests</li>
          </ol>

          <h3>Your First 5 Things to Try</h3>
          <ol>
            <li><strong>Ask a question:</strong> "Explain quantum computing in simple terms"</li>
            <li><strong>Get help writing:</strong> "Help me write a professional email declining a meeting invitation"</li>
            <li><strong>Brainstorm:</strong> "Give me 10 creative date night ideas that cost under $20"</li>
            <li><strong>Learn something:</strong> "Teach me the basics of photography composition in 5 key tips"</li>
            <li><strong>Solve a problem:</strong> "I have leftover chicken, rice, and vegetables. Suggest 3 easy dinner recipes."</li>
          </ol>

          <div class="callout">
            <strong>🎯 Key Takeaway:</strong> Start simple, experiment often, and don't be afraid to try new things. AI assistants are tools — the more you practice using them, the better results you'll get. All major AI assistants have free tiers, so there's no cost to start learning!
          </div>
        `,
      },
      {
        id: "hands-on-ai-2",
        moduleId: "hands-on-ai",
        title: "AI for Writing & Communication",
        order: 2,
        xpReward: 10,
        content: `
          <h2>Supercharge Your Writing with AI</h2>
          <p>AI is an amazing writing partner. It won't replace your unique voice, but it can help you write faster, clearer, and more effectively.</p>

          <h3>How to Use AI for Writing</h3>

          <h4>1. Drafting</h4>
          <p>Let AI create a first draft that you can then edit and personalize.</p>
          <div class="example-box">
            "Write a first draft of a cover letter for a marketing position at a startup. I have 3 years of experience in social media management and a passion for data-driven campaigns."
          </div>

          <h4>2. Editing & Improving</h4>
          <p>Paste your writing and ask AI to improve it.</p>
          <div class="example-box">
            "Here's a paragraph from my blog post: [your text]. Make it more engaging and fix any grammatical errors. Keep my voice but make it punchier."
          </div>

          <h4>3. Changing Tone</h4>
          <p>Transform the same content for different audiences.</p>
          <div class="example-box">
            "Rewrite this technical explanation for a non-technical audience: [technical text]"
          </div>

          <h4>4. Email Templates</h4>
          <p>AI excels at professional communication templates.</p>
          <div class="example-box">
            "Write a diplomatic email asking a coworker to stop CCing me on irrelevant email threads, without damaging the relationship."
          </div>

          <h3>Important Ethics Note</h3>
          <p>When using AI for writing:</p>
          <ul>
            <li>Always review and fact-check AI-generated content</li>
            <li>Add your personal voice and experiences</li>
            <li>Disclose AI assistance when required (school, work policies)</li>
            <li>Use AI as a starting point, not the finished product</li>
          </ul>

          <div class="callout">
            <strong>🎯 Key Takeaway:</strong> AI is your writing co-pilot — use it for drafting, editing, tone adjustment, and templates. Always add your personal touch and review the output. The best results come from human creativity + AI efficiency.
          </div>
        `,
      },
      {
        id: "hands-on-ai-3",
        moduleId: "hands-on-ai",
        title: "AI for Learning & Research",
        order: 3,
        xpReward: 10,
        content: `
          <h2>Learn Anything with AI</h2>
          <p>AI is like having a tireless personal tutor available 24/7. Here's how to use it effectively for learning and research.</p>

          <h3>AI as a Personal Tutor</h3>

          <h4>The Socratic Method</h4>
          <p>Instead of just asking for answers, have the AI guide you with questions.</p>
          <div class="example-box">
            "I want to learn about climate change. Instead of giving me a lecture, ask me questions one at a time to test what I know and teach me new things. Start with the basics."
          </div>

          <h4>Customized Explanations</h4>
          <p>Get explanations tailored to your level and learning style.</p>
          <div class="example-box">
            "Explain how the stock market works. I'm a complete beginner. Use analogies to a farmer's market to help me understand."
          </div>

          <h4>Study Tools</h4>
          <ul>
            <li><strong>Flashcards:</strong> "Create 20 flashcard Q&As for introductory Spanish vocabulary related to food"</li>
            <li><strong>Practice quizzes:</strong> "Give me a 10-question quiz on World War II causes, then grade my answers"</li>
            <li><strong>Summaries:</strong> "Summarize the key points of [topic] in bullet points I can study"</li>
            <li><strong>Study plans:</strong> "Create a 4-week study plan for learning basic accounting"</li>
          </ul>

          <h3>AI for Research</h3>
          <ul>
            <li><strong>Topic exploration:</strong> "What are the main debates in [topic]? Give me different perspectives."</li>
            <li><strong>Source suggestions:</strong> "What books and resources should I read to learn about [topic]?"</li>
            <li><strong>Breaking down complexity:</strong> "This research paper abstract says [text]. Explain what it means in plain English."</li>
          </ul>

          <h3>⚠️ Research Caution</h3>
          <p>Remember: AI can hallucinate! Always verify specific facts, statistics, dates, and citations from primary sources. Use AI as a starting point for research, not the final source of truth.</p>

          <div class="callout">
            <strong>🎯 Key Takeaway:</strong> AI is an incredible learning tool — use it as a tutor, study buddy, and research assistant. Customize explanations to your level, create study materials, and explore topics interactively. But always verify facts independently!
          </div>
        `,
      },
      {
        id: "hands-on-ai-4",
        moduleId: "hands-on-ai",
        title: "AI for Creative Projects",
        order: 4,
        xpReward: 10,
        content: `
          <h2>Get Creative with AI</h2>
          <p>AI isn't just for work and studying — it's an incredible creative partner. Here's how to use AI tools for creative projects.</p>

          <h3>AI Image Generation</h3>
          <p>Tools like DALL-E, Midjourney, and Stable Diffusion can create images from text descriptions.</p>
          <div class="example-box">
            <strong>Example prompts:</strong><br/>
            "A cozy coffee shop on a rainy day, watercolor style"<br/>
            "A futuristic city with flying cars, cyberpunk aesthetic, neon lights"<br/>
            "A minimalist logo for a bakery called 'Golden Crust', clean design"
          </div>

          <h3>AI for Music</h3>
          <p>AI tools can now compose music, create backing tracks, and even generate lyrics.</p>
          <ul>
            <li><strong>Suno / Udio:</strong> Generate complete songs from text descriptions</li>
            <li><strong>ChatGPT:</strong> Write lyrics and song structures</li>
            <li><strong>AIVA:</strong> Compose background music for videos</li>
          </ul>

          <h3>AI for Writing Creative Content</h3>
          <ul>
            <li><strong>Story starters:</strong> "Give me 5 unique story prompts in the sci-fi genre"</li>
            <li><strong>Character development:</strong> "Help me flesh out a character — a retired detective who now runs a bookshop"</li>
            <li><strong>World building:</strong> "Design a fantasy world where gravity works differently on each continent"</li>
            <li><strong>Poetry:</strong> "Write a haiku about the feeling of a Sunday morning"</li>
          </ul>

          <h3>AI for Video and Design</h3>
          <ul>
            <li><strong>Canva AI:</strong> Generate designs, remove backgrounds, suggest layouts</li>
            <li><strong>Runway:</strong> AI-powered video editing and generation</li>
            <li><strong>ChatGPT:</strong> Write video scripts, plan content calendars</li>
          </ul>

          <h3>The Human Touch</h3>
          <p>Remember: AI is a creative <strong>tool</strong>, not a creative <strong>replacement</strong>. The best creative work combines:</p>
          <ul>
            <li>Your unique perspective and experiences</li>
            <li>AI's ability to generate, iterate, and explore possibilities quickly</li>
            <li>Your taste and judgment for selecting and refining the best ideas</li>
          </ul>

          <div class="callout">
            <strong>🎯 Key Takeaway:</strong> AI can be an amazing creative partner for generating images, music, writing, and designs. Use it to explore ideas quickly and overcome creative blocks. But always add your unique human creativity — that's what makes your work truly special.
          </div>

          <h3>🎉 Congratulations!</h3>
          <p>You've completed all 6 modules of AI Academy! You now have a solid foundation in understanding AI, from how it works to how to use it effectively and responsibly. Keep exploring, stay curious, and remember — AI is a tool that's most powerful when guided by an informed human. That's you!</p>
        `,
      },
    ],
    quiz: [
      {
        id: "hands-on-ai-q1",
        moduleId: "hands-on-ai",
        question: "Which is the BEST way to use AI for writing?",
        options: [
          "Copy AI output directly without any changes",
          "Use AI to generate a first draft, then edit and personalize it",
          "Never use AI for writing",
          "Use AI only for spell-checking",
        ],
        correctAnswer: 1,
        explanation: "The best approach is to use AI as a starting point for drafting, then add your personal voice, fact-check the content, and refine it. AI + human creativity = best results.",
      },
      {
        id: "hands-on-ai-q2",
        moduleId: "hands-on-ai",
        question: "What should you always do with facts and statistics from AI?",
        options: [
          "Trust them completely — AI is always accurate",
          "Ignore them — AI can't provide facts",
          "Verify them from reliable primary sources",
          "Share them immediately on social media",
        ],
        correctAnswer: 2,
        explanation: "You should always verify facts, statistics, dates, and citations from AI against primary sources. AI can hallucinate convincing-sounding but false information.",
      },
      {
        id: "hands-on-ai-q3",
        moduleId: "hands-on-ai",
        question: "What is the 'Socratic method' when learning with AI?",
        options: [
          "Asking the AI to write an essay about Socrates",
          "Having the AI teach through questions rather than lectures",
          "Using AI in a Greek philosophy class",
          "Arguing with the AI",
        ],
        correctAnswer: 1,
        explanation: "The Socratic method with AI means asking it to guide you with questions rather than just giving you information, creating an interactive learning experience that tests and builds your understanding.",
      },
      {
        id: "hands-on-ai-q4",
        moduleId: "hands-on-ai",
        question: "AI is best used as a creative ___.",
        options: [
          "Replacement for human artists",
          "Tool and partner alongside human creativity",
          "Competitor to prove AI is better",
          "Way to avoid doing any creative work",
        ],
        correctAnswer: 1,
        explanation: "AI is best used as a creative tool and partner — combining AI's ability to generate and iterate quickly with your unique human perspective, creativity, and judgment.",
      },
    ],
  },
];

export function getModule(moduleId: string): Module | undefined {
  return modules.find((m) => m.id === moduleId);
}

export function getLesson(moduleId: string, lessonId: string): { module: Module; lesson: typeof modules[0]["lessons"][0] } | undefined {
  const mod = getModule(moduleId);
  if (!mod) return undefined;
  const lesson = mod.lessons.find((l) => l.id === lessonId);
  if (!lesson) return undefined;
  return { module: mod, lesson };
}

export function getModuleLessonCounts(): Record<string, number> {
  const counts: Record<string, number> = {};
  for (const mod of modules) {
    counts[mod.id] = mod.lessons.length;
  }
  return counts;
}
