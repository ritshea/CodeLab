/* ==========================================================================
   CodeLab Core Application Logic
   ========================================================================== */

// 1. Topic Database Setup
const topicsData = [
    // Programming Languages
    {
        id: "python",
        name: "Python",
        category: "Programming Languages",
        icon: "fa-brands fa-python",
        desc: "High-level programming language focused on code readability. Widely used in automation, AI, and backend web systems.",
        githubPath: "Python",
        syllabus: [
            { title: "01 Basics & Primitive Types", desc: "Variables, mathematical calculations, typecasting, and dynamic formatting." },
            { title: "02 Control Flow structures", desc: "Boolean logical statements, range loops, break/continue filters, and list comprehensions." },
            { title: "03 Function declarations", desc: "Local scopes, positional/keyword arguments, lambda expressions, and decorators." },
            { title: "04 Data structures in memory", desc: "Slicing, dictionaries, set mathematical intersections, and collection counters." },
            { title: "05 Object-Oriented patterns", desc: "Class constructors, data encapsulation, inheritance overwrites, and dunder methods." }
        ],
        codeSnippet: `def memoize(fn):\n    cache = {}\n    def helper(*args):\n        if args not in cache:\n            cache[args] = fn(*args)\n        return cache[args]\n    return helper`
    },
    {
        id: "javascript",
        name: "JavaScript",
        category: "Programming Languages",
        icon: "fa-brands fa-js",
        desc: "Universal dynamic scripting language powering browser functionality and server environments.",
        githubPath: "JavaScript",
        syllabus: [
            { title: "01 Basics & ES6 Variables", desc: "Scoped variables (let, const), types, logical operators, and loops." },
            { title: "02 Async Control Flows", desc: "Handling async loops via callbacks, promises, and async/await wrappers." },
            { title: "03 DOM Manipulations", desc: "Document selectors, element generation, class updates, and event listeners." }
        ],
        codeSnippet: `// Promise syntax example\nconst fetchData = () => new Promise((resolve) => {\n    setTimeout(() => resolve("Telemetries Loaded"), 1000);\n});`
    },
    {
        id: "typescript",
        name: "TypeScript",
        category: "Programming Languages",
        icon: "fa-solid fa-code-branch",
        desc: "A strongly typed superset of JavaScript compiling to clean standard JavaScript for scalable web apps.",
        githubPath: "TypeScript",
        syllabus: [
            { title: "01 Static Typing Systems", desc: "Type declarations, interfaces, unions, intersections, and enums." },
            { title: "02 Generic Declarations", desc: "Designing reusable, type-safe functions, classes, and abstractions." }
        ]
    },
    {
        id: "csharp",
        name: "C#",
        category: "Programming Languages",
        icon: "fa-solid fa-hashtag",
        desc: "Microsoft's multi-paradigm object-oriented language for Windows apps, .NET networks, and Unity game engines.",
        githubPath: "CSharp",
        syllabus: [
            { title: "01 Language Fundamentals", desc: "Classes, structs, records, interfaces, and namespaces." },
            { title: "02 LINQ Collection Queries", desc: "Performing functional query selections and groupings over collections." },
            { title: "03 Asynchronous TPL", desc: "Designing multi-threaded task completions using async and await." }
        ]
    },
    {
        id: "swift",
        name: "Swift",
        category: "Programming Languages",
        icon: "fa-brands fa-swift",
        desc: "Apple's compiled language for iOS, macOS, watchOS, and tvOS applications.",
        githubPath: "Swift",
        syllabus: [
            { title: "01 Optionals & Bindings", desc: "Handling optional values safely using if-let, guard, and nil-coalescing." },
            { title: "02 SwiftUI View Declarations", desc: "Building state-driven layouts, custom views, and animations." }
        ]
    },
    {
        id: "kotlin",
        name: "Kotlin",
        category: "Programming Languages",
        icon: "fa-solid fa-mobile-screen",
        desc: "Modern statically typed language targeting the JVM and Android, featuring null-safety integrations.",
        githubPath: "Kotlin",
        syllabus: [
            { title: "01 JVM Interoperability", desc: "Calling legacy Java structures, namespaces, and package setups." },
            { title: "02 Jetpack UI Compose", desc: "Building modular Android UI elements with Kotlin declarations." }
        ]
    },
    {
        id: "rust",
        name: "Rust",
        category: "Programming Languages",
        icon: "fa-solid fa-shield-halved",
        desc: "Systems programming language focused on memory safety, concurrency, and performance without garbage collectors.",
        githubPath: "Rust",
        syllabus: [
            { title: "01 Ownership & Lifetimes", desc: "Enforcing memory rules using references, borrow checking, and lifetimes." },
            { title: "02 Concurrency Channels", desc: "Sending safe, thread-synchronized payloads across channels." }
        ]
    },
    {
        id: "go",
        name: "Go",
        category: "Programming Languages",
        icon: "fa-solid fa-terminal",
        desc: "Google's open-source programming language for building simple, reliable, and efficient cloud networks.",
        githubPath: "Go",
        syllabus: [
            { title: "01 Goroutine Schedulers", desc: "Running lightweight concurrent execution threads." },
            { title: "02 Channel Synchronizers", desc: "Passing data blocks between routines safely to avoid race conditions." }
        ]
    },
    {
        id: "cpp",
        name: "C++",
        category: "Programming Languages",
        icon: "fa-solid fa-laptop-code",
        desc: "Powerful general-purpose systems programming language featuring manual memory management and object-oriented architectures.",
        githubPath: "Cpp",
        syllabus: [
            { title: "01 Smart Pointer Classes", desc: "Managing memory scopes using unique_ptr and shared_ptr." }
        ]
    },
    {
        id: "r",
        name: "R",
        category: "Programming Languages",
        icon: "fa-solid fa-chart-line",
        desc: "R is a software environment for statistical computing, data analysis, and graphical visualization.",
        githubPath: "R",
        syllabus: [
            { title: "01 Basics & Data Frames", desc: "Vectors, matrices, factors, and tidy data frame structures." },
            { title: "02 dplyr Data Wrangling", desc: "Filtering rows, selecting columns, mutating values, and summarizing statistics." },
            { title: "03 ggplot2 Visualizations", desc: "Mapping aesthetic components, using geoms, and configuring themes." }
        ]
    },
    {
        id: "ruby",
        name: "Ruby",
        category: "Programming Languages",
        icon: "fa-solid fa-gem",
        desc: "A dynamic, open-source programming language focused on simplicity and developer productivity.",
        githubPath: "Ruby",
        syllabus: [
            { title: "01 Object-Oriented Basics", desc: "Everything is an object, method parameters, and block structures." },
            { title: "02 Gem Manager & Bundler", desc: "Installing libraries, packaging Gemfiles, and managing environments." },
            { title: "03 Ruby on Rails", desc: "MVC application layout, ActiveRecord migrations, routing, and controller rules." }
        ]
    },
    {
        id: "scala",
        name: "Scala",
        category: "Programming Languages",
        icon: "fa-solid fa-sliders",
        desc: "Scala combines object-oriented and functional programming paradigms into a concise, statically typed language.",
        githubPath: "Scala",
        syllabus: [
            { title: "01 Case Classes & Matching", desc: "Defining immutable records and using pattern matching control statements." },
            { title: "02 Functional Principles", desc: "Higher-order mappings, monads, currying, and lazy variables." }
        ]
    },
    {
        id: "haskell",
        name: "Haskell",
        category: "Programming Languages",
        icon: "fa-solid fa-circle-nodes",
        desc: "An advanced, purely functional programming language featuring static typing, lazy evaluation, and type inference.",
        githubPath: "Haskell",
        syllabus: [
            { title: "01 Pure Functions & IO", desc: "Eliminating side effects, lazy valuations, and using the IO Monad." }
        ]
    },
    {
        id: "julia",
        name: "Julia",
        category: "Programming Languages",
        icon: "fa-solid fa-calculator",
        desc: "A high-level, high-performance, dynamic programming language optimized for numerical analysis and computational science.",
        githubPath: "Julia",
        syllabus: [
            { title: "01 Multiple Dispatch", desc: "Defining polymorphic behaviors using combinations of argument types." }
        ]
    },
    {
        id: "assembly",
        name: "Assembly",
        category: "Programming Languages",
        icon: "fa-solid fa-microchip",
        desc: "A low-level human-readable language translating directly into CPU machine code instructions.",
        githubPath: "Assembly",
        syllabus: [
            { title: "01 CPU Registers", desc: "Stack pointers, accumulators, data registers, and memory lookups." },
            { title: "02 Instruction Sets", desc: "Moving memory (MOV), arithmetic (ADD/SUB), and jumping flags (JMP/JE)." }
        ]
    },
    {
        id: "objectivec",
        name: "Objective-C",
        category: "Programming Languages",
        icon: "fa-solid fa-apple-whole",
        desc: "Legacy Smalltalk-style messaging language used historically by Apple for iOS and macOS systems.",
        githubPath: "Objective-C",
        syllabus: [
            { title: "01 Bracket Messages", desc: "Sending messages to objects, category protocols, and memory controls (ARC)." }
        ]
    },

    // Computer Science Core
    {
        id: "algorithms",
        name: "Algorithms",
        category: "Computer Science",
        icon: "fa-solid fa-brain",
        desc: "Core computational patterns, optimization mechanisms, sorting networks, and complexity analyses.",
        githubPath: "Algorithms",
        syllabus: [
            { title: "01 Searching & Sorting", desc: "Binary searches, QuickSort, MergeSort execution steps." },
            { title: "02 Dynamic Programming", desc: "Memoization patterns, tabulation matrices, and greedy algorithms." }
        ]
    },
    {
        id: "datastructures",
        name: "Data Structures",
        category: "Computer Science",
        icon: "fa-solid fa-sitemap",
        desc: "Structures for organizing data efficiently in memory, including trees, graphs, lists, and arrays.",
        githubPath: "Data-Structures",
        syllabus: [
            { title: "01 Core Structures", desc: "Array lists, linked list implementations, stacks, and queues." },
            { title: "02 Non-Linear Structures", desc: "Graphs (Adjacency matrices/lists, DFS/BFS) and Trees (BST, AVL)." }
        ]
    },
    {
        id: "operatingsystems",
        name: "Operating Systems",
        category: "Computer Science",
        icon: "fa-solid fa-window-maximize",
        desc: "Kernel models, CPU scheduling algorithms, virtual memory paging, and system integrations.",
        githubPath: "Operating-Systems",
        syllabus: [
            { title: "01 Paging & Memory", desc: "Translating virtual addresses to physical pages via page tables." },
            { title: "02 Process Contexts", desc: "Context switching execution loops between thread stacks." }
        ]
    },
    {
        id: "rtos",
        name: "RTOS",
        category: "Computer Science",
        icon: "fa-solid fa-stopwatch",
        desc: "Real-time operating systems designing deterministic task schedules for embedded devices.",
        githubPath: "RTOS",
        syllabus: [
            { title: "01 Real-Time Tasks", desc: "Defining priority preemptive tasks, states, and scheduling clocks." },
            { title: "02 Synchronization", desc: "Locking resources using semaphores and mutex priority inheritance." }
        ]
    },

    // Tooling & Infrastructure
    {
        id: "devops",
        name: "DevOps",
        category: "Tooling & Infra",
        icon: "fa-solid fa-infinity",
        desc: "Continuous Integration/Continuous Deployment (CI/CD) pipelines, infrastructure as code, and system automations.",
        githubPath: "DevOps",
        syllabus: [
            { title: "01 CI/CD Workflows", desc: "Automating testing, linting, and cloud deployments on push." }
        ]
    },
    {
        id: "docker",
        name: "Docker",
        category: "Tooling & Infra",
        icon: "fa-brands fa-docker",
        desc: "Containerization platforms for packing applications and their dependencies into self-contained runtime environments.",
        githubPath: "Docker",
        syllabus: [
            { title: "01 Container Engine", desc: "Images, containers, network bridges, and volumes." },
            { title: "02 Dockerfile Designs", desc: "Multi-stage builds to optimize image footprints safely." }
        ]
    },
    {
        id: "cybersecurity",
        name: "Cybersecurity",
        category: "Tooling & Infra",
        icon: "fa-solid fa-user-shield",
        desc: "Threat mitigations, vulnerability reviews, authentication layers, and network defenses.",
        githubPath: "Cybersecurity",
        syllabus: [
            { title: "01 XSS Injections", desc: "Detecting and resolving script injection hazards on servers." },
            { title: "02 SQLi Attacks", desc: "Remediating input manipulation using parameterized queries." }
        ],
        codeSnippet: `import html\n\ndef secure_handler(query_param: str) -> str:\n    # HTML escape prevents XSS execution\n    sanitized_input = html.escape(query_param)\n    return f"<p>Results: {sanitized_input}</p>"`
    },
    {
        id: "shellscripting",
        name: "Shell Scripting",
        category: "Tooling & Infra",
        icon: "fa-solid fa-rectangle-list",
        desc: "Automating server operations using command line interfaces (Bash, PowerShell, Zsh).",
        githubPath: "Shell-Scripting",
        syllabus: [
            { title: "01 Bash Basics", desc: "Input redirection, pipelines, loops, and script execution flags." }
        ]
    },
    {
        id: "webservers",
        name: "Web Servers",
        category: "Tooling & Infra",
        icon: "fa-solid fa-server",
        desc: "Server configurations, reverse proxies, load balancing, and SSL/TLS redirections.",
        githubPath: "Web-Servers",
        syllabus: [
            { title: "01 Nginx Configurations", desc: "Defining server blocks, setting up reverse proxy headers, and rate limiting." }
        ]
    },

    // Hardware & Intelligent Systems
    {
        id: "iot",
        name: "Internet of Things",
        category: "Hardware & AI",
        icon: "fa-solid fa-microchip",
        desc: "Prototyping microcontroller environments, reading analog/digital sensors, and forwarding telemetry packets.",
        githubPath: "IoT",
        syllabus: [
            { title: "01 Microcontrollers", desc: "Pin maps, analog/digital registers, SPI/I2C/UART wiring loops." },
            { title: "02 Telemetry Protocols", desc: "Publishing sensor logs using MQTT QoS brokers and HTTP REST endpoints." }
        ],
        codeSnippet: `StaticJsonDocument<256> doc;\nDeserializationError err = deserializeJson(doc, payload);\nif (!err) {\n    float temp = doc["temp"];\n    Serial.println(temp);\n}`
    },
    {
        id: "machinelearning",
        name: "Machine Learning",
        category: "Hardware & AI",
        icon: "fa-solid fa-network-wired",
        desc: "Supervised and unsupervised models, neural networks, datasets, and regression pipelines.",
        githubPath: "Machine-Learning",
        syllabus: [
            { title: "01 Linear Regression", desc: "Creating linear predictions mapping input features." }
        ]
    }
];

// 2. DOM Elements
const sidebarNav = document.getElementById('sidebarNav');
const contentBody = document.getElementById('contentBody');
const searchInput = document.getElementById('searchInput');
const activeBreadcrumb = document.getElementById('activeBreadcrumb');
const menuToggleBtn = document.getElementById('menuToggleBtn');
const sidebar = document.getElementById('sidebar');
const closeSidebarBtn = document.getElementById('closeSidebarBtn');
const themeToggleBtn = document.getElementById('themeToggleBtn');

// 3. Theme Toggle State Management
function initTheme() {
    const savedTheme = localStorage.getItem('theme') || 'dark';
    if (savedTheme === 'light') {
        document.body.classList.add('light-mode');
        themeToggleBtn.innerHTML = '<i class="fa-solid fa-sun"></i>';
    } else {
        document.body.classList.remove('light-mode');
        themeToggleBtn.innerHTML = '<i class="fa-solid fa-moon"></i>';
    }
}

themeToggleBtn.addEventListener('click', () => {
    const isLight = document.body.classList.toggle('light-mode');
    if (isLight) {
        localStorage.setItem('theme', 'light');
        themeToggleBtn.innerHTML = '<i class="fa-solid fa-sun"></i>';
    } else {
        localStorage.setItem('theme', 'dark');
        themeToggleBtn.innerHTML = '<i class="fa-solid fa-moon"></i>';
    }
});

// 4. Render Navigation
function renderNav(filterText = '') {
    sidebarNav.innerHTML = '';
    
    // Add static Overview link at the top
    const homeSection = document.createElement('div');
    homeSection.className = 'nav-section';
    const homeList = document.createElement('ul');
    homeList.className = 'nav-list';
    const homeItem = document.createElement('li');
    homeItem.className = `nav-item ${activeTopicId === null ? 'active' : ''}`;
    const homeLink = document.createElement('a');
    homeLink.className = 'nav-link';
    homeLink.innerHTML = `<i class="fa-solid fa-house"></i> <span>Overview</span>`;
    homeLink.addEventListener('click', () => {
        renderLanding();
    });
    homeItem.appendChild(homeLink);
    homeList.appendChild(homeItem);
    homeSection.appendChild(homeList);
    sidebarNav.appendChild(homeSection);
    
    // Group topics by category
    const categories = {};
    const filtered = topicsData.filter(topic => 
        topic.name.toLowerCase().includes(filterText.toLowerCase()) || 
        topic.category.toLowerCase().includes(filterText.toLowerCase())
    );

    filtered.forEach(topic => {
        if (!categories[topic.category]) {
            categories[topic.category] = [];
        }
        categories[topic.category].push(topic);
    });

    for (const [catName, topics] of Object.entries(categories)) {
        const section = document.createElement('div');
        section.className = 'nav-section';
        
        const title = document.createElement('div');
        title.className = 'nav-section-title';
        title.textContent = catName;
        section.appendChild(title);

        const list = document.createElement('ul');
        list.className = 'nav-list';

        topics.forEach(topic => {
            const item = document.createElement('li');
            item.className = `nav-item ${topic.id === activeTopicId ? 'active' : ''}`;
            
            const link = document.createElement('a');
            link.className = 'nav-link';
            link.innerHTML = `<i class="${topic.icon}"></i> <span>${topic.name}</span>`;
            link.addEventListener('click', () => selectTopic(topic.id));
            
            item.appendChild(link);
            list.appendChild(item);
        });

        section.appendChild(list);
        sidebarNav.appendChild(section);
    }
}

// 5. Select Topic
let activeTopicId = null;

function selectTopic(id) {
    activeTopicId = id;
    const topic = topicsData.find(t => t.id === id);
    
    if (topic) {
        activeBreadcrumb.textContent = topic.name;
        renderTopicDetails(topic);
        
        // Mark active item in navbar list
        document.querySelectorAll('.nav-item').forEach(item => {
            item.classList.remove('active');
        });
        
        // Find and highlight links
        renderNav(searchInput.value);
    }
    
    // Close sidebar on mobile devices
    sidebar.classList.remove('open');
}

// 6. Render Topic Details
function renderTopicDetails(topic) {
    let syllabusHTML = '';
    if (topic.syllabus && topic.syllabus.length > 0) {
        syllabusHTML = `
            <div class="syllabus-section">
                <h3 class="section-title"><i class="fa-solid fa-list-check"></i> Table of Contents (TOC)</h3>
                <div class="timeline">
                    ${topic.syllabus.map((item, idx) => `
                        <div class="timeline-item">
                            <h4 class="timeline-title">${idx + 1}. ${item.title}</h4>
                            <p class="timeline-desc">${item.desc}</p>
                        </div>
                    `).join('')}
                </div>
            </div>
        `;
    }

    let codeHTML = '';
    if (topic.codeSnippet) {
        codeHTML = `
            <div class="code-panel">
                <div class="code-header">
                    <span class="code-title"><i class="fa-solid fa-code"></i> Code Verification Snippet</span>
                </div>
                <pre class="code-body">${topic.codeSnippet}</pre>
            </div>
        `;
    }

    contentBody.innerHTML = `
        <div class="topic-card">
            <div class="topic-header">
                <div class="topic-info-main">
                    <div class="topic-logo"><i class="${topic.icon}"></i></div>
                    <div>
                        <span class="topic-category">${topic.category}</span>
                        <h2 class="topic-name">${topic.name}</h2>
                    </div>
                </div>
                <a href="https://github.com/ritshea/CodeLab/tree/master/${topic.githubPath}" target="_blank" class="btn btn-github">
                    <i class="fa-solid fa-arrow-up-right-from-square"></i> Open Folder
                </a>
            </div>

            <p class="hero-desc" style="font-size: 16px; margin-bottom: 30px;">${topic.desc}</p>

            ${syllabusHTML}
            ${codeHTML}
        </div>
    `;
}

// 7. Render Landing View
function renderLanding() {
    activeBreadcrumb.textContent = "Overview";
    activeTopicId = null;
    
    contentBody.innerHTML = `
        <div class="hero-card">
            <h1 class="hero-title">Welcome to <span>CodeLab</span></h1>
            <p class="hero-desc">An interactive portfolio cataloging solved courses, system architectures, and learning syllabus pathways covering world-class programming languages and hardware networks.</p>
            <a href="https://github.com/ritshea/CodeLab" target="_blank" class="btn btn-github">
                <i class="fa-brands fa-github"></i> Star on GitHub
            </a>
        </div>

        <div class="dashboard-stats">
            <div class="stat-card">
                <div class="stat-icon"><i class="fa-solid fa-code"></i></div>
                <div>
                    <div class="stat-value">20+</div>
                    <div class="stat-label">Programming Languages</div>
                </div>
            </div>
            <div class="stat-card">
                <div class="stat-icon"><i class="fa-solid fa-microchip"></i></div>
                <div>
                    <div class="stat-value">18</div>
                    <div class="stat-label">IoT Submodules</div>
                </div>
            </div>
            <div class="stat-card">
                <div class="stat-icon"><i class="fa-solid fa-user-shield"></i></div>
                <div>
                    <div class="stat-value">100%</div>
                    <div class="stat-label">Exercises Solved</div>
                </div>
            </div>
        </div>

        <h3 style="margin-bottom: 20px; font-weight: 700;">Featured Learning Pathways</h3>
        <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); gap: 20px;">
            <div class="stat-card" style="cursor: pointer;" onclick="selectTopic('python')">
                <div class="stat-icon" style="color: var(--primary);"><i class="fa-brands fa-python"></i></div>
                <div>
                    <h4 style="font-weight: 700;">Python Full Course</h4>
                    <p style="font-size: 13px; color: var(--text-secondary);">Comprehensively solved exercises covering OOP, libraries, and JSON databases.</p>
                </div>
            </div>
            <div class="stat-card" style="cursor: pointer;" onclick="selectTopic('iot')">
                <div class="stat-icon" style="color: var(--accent);"><i class="fa-solid fa-microchip"></i></div>
                <div>
                    <h4 style="font-weight: 700;">Internet of Things</h4>
                    <p style="font-size: 13px; color: var(--text-secondary);">Prototyping local board connections and parsing server telemetry.</p>
                </div>
            </div>
            <div class="stat-card" style="cursor: pointer;" onclick="selectTopic('cybersecurity')">
                <div class="stat-icon" style="color: var(--neon-green);"><i class="fa-solid fa-user-shield"></i></div>
                <div>
                    <h4 style="font-weight: 700;">Cybersecurity Lab</h4>
                    <p style="font-size: 13px; color: var(--text-secondary);">Practice scripts simulating XSS injection vectors and sql protections.</p>
                </div>
            </div>
        </div>
    `;
    
    renderNav();
}

// 8. Search Event Listener
searchInput.addEventListener('input', (e) => {
    renderNav(e.target.value);
});

// 9. Mobile Sidebar Toggle Event Listeners
menuToggleBtn.addEventListener('click', () => {
    sidebar.classList.add('open');
});

closeSidebarBtn.addEventListener('click', () => {
    sidebar.classList.remove('open');
});

// 10. Initial Load
document.addEventListener('DOMContentLoaded', () => {
    initTheme();
    renderLanding();
    
    // Bind click event listener on the Logo to reset to Overview page
    const logoElement = document.querySelector('.logo');
    if (logoElement) {
        logoElement.addEventListener('click', () => {
            renderLanding();
        });
    }
});
