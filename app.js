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
        desc: "High-level scripting language focused on code readability and simplicity. Excellent for automation, data science, and web backends.",
        githubPath: "Python",
        syllabus: [
            { title: "01 Basics & Types", desc: "Variables, primitive types, operators, and basic user inputs." },
            { title: "02 Control Flow", desc: "If-else statements, range loops, and list comprehensions." },
            { title: "03 Functions & Lambdas", desc: "Scope, variadic arguments, mapping decorators, and closures." },
            { title: "04 Data Structures", desc: "Slices, lists, dictionaries, tuples, sets, and collections." },
            { title: "05 Object-Oriented (OOP)", desc: "Classes, encapsulation, class inheritance, and custom dunder methods." }
        ],
        codeSnippet: `def memoize(fn):\n    cache = {}\n    def helper(*args):\n        if args not in cache:\n            cache[args] = fn(*args)\n        return cache[args]\n    return helper`
    },
    {
        id: "javascript",
        name: "JavaScript",
        category: "Programming Languages",
        icon: "fa-brands fa-js",
        desc: "The universal programming language of the web. Powers client-side browser features and server-side runtimes.",
        githubPath: "JavaScript",
        syllabus: [
            { title: "Language Basics", desc: "Variables (let, const), types, truthy/falsy logic." },
            { title: "Async Control Flow", desc: "Callbacks, Promises, async/await syntaxes." },
            { title: "DOM Manipulation", desc: "Dynamic page elements, document selectors, event listeners." }
        ]
    },
    {
        id: "typescript",
        name: "TypeScript",
        category: "Programming Languages",
        icon: "fa-solid fa-code-branch",
        desc: "A strongly typed superset of JavaScript that compiles to plain JavaScript, enabling robust large-scale web apps.",
        githubPath: "TypeScript",
        syllabus: [
            { title: "Static Typing", desc: "Interfaces, Union types, Enums, Type declarations." },
            { title: "Generics", desc: "Building reusable, type-safe functions and structures." }
        ]
    },
    {
        id: "csharp",
        name: "C#",
        category: "Programming Languages",
        icon: "fa-solid fa-hashtag",
        desc: "Microsoft's multi-paradigm object-oriented language for Windows desktop development, .NET Core backends, and Unity game engines.",
        githubPath: "CSharp",
        syllabus: [
            { title: ".NET Core Ecosystem", desc: "Configuring applications, compilation, and dependency injection." },
            { title: "LINQ Queries", desc: "Filtering and selecting data collections in syntax queries." },
            { title: "Asynchronous TPL", desc: "Threading control blocks using async, await, and Task systems." }
        ]
    },
    {
        id: "swift",
        name: "Swift",
        category: "Programming Languages",
        icon: "fa-brands fa-swift",
        desc: "Apple's modern, safe, and fast compiled programming language for iOS, macOS, watchOS, and tvOS apps.",
        githubPath: "Swift",
        syllabus: [
            { title: "Optionables", desc: "Safe nil handling via optional binding (if let, guard)." },
            { title: "SwiftUI UI Rendering", desc: "Declarative UI layout design with live state bindings." }
        ]
    },
    {
        id: "kotlin",
        name: "Kotlin",
        category: "Programming Languages",
        icon: "fa-solid fa-mobile-screen",
        desc: "Modern statically typed language targeting the JVM and Android, featuring null safety and interoperability.",
        githubPath: "Kotlin",
        syllabus: [
            { title: "Android Jetpack", desc: "Kotlin-based Compose layouts, MVVM structures, and Viewmodels." }
        ]
    },
    {
        id: "rust",
        name: "Rust",
        category: "Programming Languages",
        icon: "fa-solid fa-shield-halved",
        desc: "Systems programming language focused on memory safety, concurrency, and high runtime speed without a garbage collector.",
        githubPath: "Rust",
        syllabus: [
            { title: "Ownership & Borrowing", desc: "Rules governing variable lifetimes, references, and borrow checkers." },
            { title: "Concurrency Safety", desc: "Fearless concurrency channels, threads, and sync variables." }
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
            { title: "Goroutines", desc: "Concurrency scheduling threads executing asynchronously." },
            { title: "Channels", desc: "Safe, block-level synchronization messages passing between routines." }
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
            { title: "Smart Pointers", desc: "Modern memory handling using unique_ptr and shared_ptr structures." }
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
            { title: "Searching & Sorting", desc: "Binary searches, QuickSort, MergeSort execution steps." },
            { title: "Dynamic Programming", desc: "Memoization patterns, tabulation matrices, and greedy algorithms." }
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
            { title: "Non-Linear Structures", desc: "Graphs (Adjacency matrices/lists, DFS/BFS) and Trees (BST, AVL)." }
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
            { title: "Paging & Memory", desc: "Translating virtual addresses to physical pages via page tables." },
            { title: "Process Contexts", desc: "Context switching execution loops between thread stacks." }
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
            { title: "Priority Inversion", desc: "Understanding priority inversions and solving them using priority inheritance." }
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
            { title: "CI/CD Workflows", desc: "Automating testing, linting, and cloud deployments on push." }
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
            { title: "Dockerfile Designs", desc: "Multi-stage builds to optimize image footprints safely." }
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
            { title: "XSS Injections", desc: "Detecting and resolving script injection hazards on servers." },
            { title: "SQLi Attacks", desc: "Remediating input manipulation using parameterized queries." }
        ],
        codeSnippet: `import html\n\ndef secure_handler(query_param: str) -> str:\n    # HTML escape prevents XSS execution\n    sanitized_input = html.escape(query_param)\n    return f"<p>Results: {sanitized_input}</p>"`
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
            { title: "Microcontrollers", desc: "Pin maps, analog/digital registers, SPI/I2C/UART wiring loops." },
            { title: "Telemetry Protocols", desc: "Publishing sensor logs using MQTT QoS brokers and HTTP REST endpoints." }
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
            { title: "Linear Regression", desc: "Creating linear predictions mapping input features." }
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

// 3. Render Navigation
function renderNav(filterText = '') {
    sidebarNav.innerHTML = '';
    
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

// 4. Select Topic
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

// 5. Render Topic Details
function renderTopicDetails(topic) {
    let syllabusHTML = '';
    if (topic.syllabus && topic.syllabus.length > 0) {
        syllabusHTML = `
            <div class="syllabus-section">
                <h3 class="section-title"><i class="fa-solid fa-list-check"></i> Curriculum Modules</h3>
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

// 6. Render Landing View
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
                    <div class="stat-value">15+</div>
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

// 7. Search Event Listener
searchInput.addEventListener('input', (e) => {
    renderNav(e.target.value);
});

// 8. Mobile Sidebar Toggle Event Listeners
menuToggleBtn.addEventListener('click', () => {
    sidebar.classList.add('open');
});

closeSidebarBtn.addEventListener('click', () => {
    sidebar.classList.remove('open');
});

// 9. Initial Load
document.addEventListener('DOMContentLoaded', () => {
    renderLanding();
});
