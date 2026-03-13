import { Code, Briefcase, GraduationCap, Trophy, Mail, Github, Linkedin, TerminalSquare, Heart } from "lucide-react";

export const conversationData = [
    {
        id: "greet_user",
        sender: "user",
        text: "Hey there! Tell me about yourself.",
        triggerProgress: 2,
    },
    {
        id: "greet_dev",
        sender: "developer",
        text: "Hey! I'm Yash Desai — a Software Engineer based in Gujarat, India.\n\nI have 2+ years of experience building enterprise-scale platforms at Thomson Reuters. I specialize in microservices, AI-powered services, and full-stack development.\n\nScroll down and I'll walk you through my journey. 🚀",
        triggerProgress: 6,
    },
    {
        id: "summary_user",
        sender: "user",
        text: "What kind of problems do you solve?",
        triggerProgress: 12,
    },
    {
        id: "summary_dev",
        sender: "developer",
        component: "SummarySection",
        triggerProgress: 16,
    },
    {
        id: "skills_user",
        sender: "user",
        text: "What's your tech stack?",
        triggerProgress: 24,
    },
    {
        id: "skills_dev_text",
        sender: "developer",
        text: "I'm a full-stack engineer. Here's what I work with daily:",
        triggerProgress: 28,
    },
    {
        id: "skills_dev",
        sender: "developer",
        component: "SkillsSection",
        triggerProgress: 32,
    },
    {
        id: "exp_user",
        sender: "user",
        text: "Walk me through your experience at Thomson Reuters.",
        triggerProgress: 38,
    },
    {
        id: "exp_dev",
        sender: "developer",
        component: "ExperienceSection",
        triggerProgress: 42,
    },
    {
        id: "metrics_user",
        sender: "user",
        text: "Any numbers to back that up?",
        triggerProgress: 55,
    },
    {
        id: "metrics_dev",
        sender: "developer",
        component: "MetricsSection",
        triggerProgress: 58,
    },
    {
        id: "achieve_user",
        sender: "user",
        text: "Any achievements you're proud of?",
        triggerProgress: 66,
    },
    {
        id: "achieve_dev",
        sender: "developer",
        component: "AchievementsSection",
        triggerProgress: 70,
    },
    {
        id: "edu_user",
        sender: "user",
        text: "Where did you study?",
        triggerProgress: 78,
    },
    {
        id: "edu_dev",
        sender: "developer",
        component: "EducationSection",
        triggerProgress: 82,
    },
    {
        id: "volunteer_user",
        sender: "user",
        text: "Do you do anything outside of work?",
        triggerProgress: 88,
    },
    {
        id: "volunteer_dev",
        sender: "developer",
        text: "Absolutely! I volunteered at Mitali Primary School in Anand, where I organized wall painting sessions, STEM model building workshops, bicycle assembly, and games — all to enhance student learning and well-being. Giving back matters to me. ❤️",
        triggerProgress: 91,
    },
    {
        id: "contact_user",
        sender: "user",
        text: "Great profile! How can I reach you?",
        triggerProgress: 95,
    },
    {
        id: "contact_dev",
        sender: "developer",
        text: "Let's connect and build something amazing together!",
        component: "ContactSection",
        triggerProgress: 98,
    }
];

export const summaryPoints = [
    { emoji: "🏗️", text: "Microservices architecture & API integration for enterprise-scale platforms" },
    { emoji: "🤖", text: "Led AI-powered innovation projects improving performance & reliability" },
    { emoji: "📈", text: "Delivered solutions that increased system reliability & minimized downtime" },
    { emoji: "🔄", text: "Full-stack development with advanced automation across product lifecycles" },
    { emoji: "⚡", text: "Java, SpringBoot, Python, ReactJS, Azure & Micro Frontend engineering" },
];

export const skillsData = [
    { name: "Java", category: "Languages", proficiency: 95, desc: "Primary language for enterprise microservices at Thomson Reuters" },
    { name: "Python", category: "Languages", proficiency: 85, desc: "Used for AI/ML services, Django backends, and automation scripts" },
    { name: "JavaScript", category: "Languages", proficiency: 90, desc: "Frontend development with React and MFE architecture" },
    { name: "TypeScript", category: "Languages", proficiency: 85, desc: "Type-safe development for scalable frontend applications" },
    { name: "Spring Boot", category: "Frameworks", proficiency: 95, desc: "Core framework for building production microservices" },
    { name: "ReactJS", category: "Frameworks", proficiency: 90, desc: "Micro Frontend architecture delivering 40+ major features" },
    { name: "Django", category: "Frameworks", proficiency: 75, desc: "Python web framework for rapid API prototyping" },
    { name: "Firebase", category: "Frameworks", proficiency: 70, desc: "Real-time database and authentication for side projects" },
    { name: "Azure", category: "Cloud", proficiency: 85, desc: "Cloud platform powering Thomson Reuters infrastructure" },
    { name: "Kubernetes", category: "Cloud", proficiency: 80, desc: "Container orchestration for production deployments" },
    { name: "Service Bus", category: "Cloud", proficiency: 80, desc: "Azure messaging for async risk analysis workflows" },
    { name: "Microservices", category: "Cloud", proficiency: 90, desc: "Architecture pattern for enterprise-scale platforms" },
    { name: "Redis", category: "Database", proficiency: 80, desc: "In-memory caching for high-performance data access" },
    { name: "SQL", category: "Database", proficiency: 85, desc: "Relational data modeling and complex query optimization" },
    { name: "Celery", category: "Tools", proficiency: 75, desc: "Distributed task queue for background job processing" },
    { name: "Git", category: "Tools", proficiency: 90, desc: "Version control across 120+ work item projects" },
    { name: "Docker", category: "Tools", proficiency: 85, desc: "Containerization for consistent dev-to-prod deployments" },
    { name: "Datadog", category: "Tools", proficiency: 75, desc: "Application monitoring and performance observability" },
    { name: "API Design", category: "Tools", proficiency: 90, desc: "RESTful API architecture for enterprise integrations" },
];

export const experienceData = [
    {
        id: 1,
        role: "Software Engineer",
        company: "Thomson Reuters",
        period: "Apr 2024 – Present",
        bullets: [
            "Led development of MFE architecture and agentic AI-powered services, delivering 40+ major features",
            "Built document review workflows with hyperlinked citations and asynchronous risk analysis",
            "Improved due diligence accuracy through AI-powered document analysis",
            "Implemented async risk analysis workflows, reducing processing time by 30%",
            "Resolved 50+ critical bugs improving system stability and reliability",
        ],
    },
    {
        id: 2,
        role: "Associate Software Engineer",
        company: "Thomson Reuters",
        period: "Aug 2022 – Mar 2024",
        bullets: [
            "Completed iSheet modernization project with 120+ work items, increasing performance by 25%",
            "Engineered comprehensive integration testing frameworks, securing code quality",
            "Delivered background job processing — encryption, decryption, and migration pipelines",
            "Developed robust template management systems for enterprise use",
            "Boosted integration test coverage from 4% to 75%, reducing production issues by 40%",
        ],
    },
    {
        id: 3,
        role: "Technology Intern",
        company: "Thomson Reuters",
        period: "Jan 2022 – July 2022",
        bullets: [
            "Removed 200+ deprecated methods, improving codebase efficiency",
            "Enhanced formula validation and search functionalities for 1000+ enterprise clients",
            "Built new expression query features for advanced data manipulation",
        ],
    }
];

export const metricsData = [
    { value: "40+", label: "Major Features Shipped", color: "blue" },
    { value: "30%", label: "Faster Processing Time", color: "green" },
    { value: "75%", label: "Test Coverage (from 4%)", color: "purple" },
    { value: "40%", label: "Fewer Production Bugs", color: "orange" },
    { value: "50+", label: "Critical Bugs Resolved", color: "red" },
    { value: "1000+", label: "Enterprise Clients Served", color: "cyan" },
];

export const achievementsData = [
    {
        title: "🏆 Global AI Hackathon Winner",
        organization: "Thomson Reuters 2024",
        description: "Developed an innovative AI solution that won the Thomson Reuters Global AI Hackathon from across the entire company — competing with engineers worldwide."
    },
    {
        title: "❤️ Community Volunteer",
        organization: "Mitali Primary School, Anand",
        description: "Organized wall painting, STEM model building workshops, bicycle assembly, and educational games to enhance student learning and well-being."
    }
];

export const educationData = [
    {
        degree: "B.Tech in Computer Engineering",
        university: "Charotar University of Science and Technology",
        location: "Changa, Gujarat",
        period: "July 2018 – Apr 2022",
        gpa: "8.87/10"
    }
];

export const contactLinks = [
    { name: "GitHub", url: "https://github.com", icon: Github },
    { name: "LinkedIn", url: "https://linkedin.com/in/yash-desai-33471916b", icon: Linkedin },
    { name: "Email", url: "mailto:yashdesai3011@gmail.com", icon: Mail }
];
