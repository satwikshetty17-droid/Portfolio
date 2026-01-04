// ===== PORTFOLIO DATA =====
// Replace these values with your personal information
const PORTFOLIO_DATA = {
    personalInfo: {
        name: "Satwik R Shetty",
        role: "Full Stack Web Developer",
        introduction: "I build sleek, high-performance web applications and experiment with robotics to bridge the gap between software and hardware.",
        resumeFile: "SATWIK_SHETTY .pdf",
        location: "Udupi, Karnataka, India",
        email: "satwikshetty17@gmail.com",
        about: {
            description: "I am a passionate BCA graduate from Milagres College, Kallianpur, with a strong foundation in web development and software engineering. My journey involves building dynamic web applications using React.js, Node.js, and modern development practices. I love solving complex problems and simulating real-world scenarios through code.",
            highlights: [
                "Full Stack Web Development",
                "Robotics & Embedded Systems",
                "Database Management",
                "API Development"
            ],
            experience_years: "Fresh",
            projects_completed: "5+"
        }
    },

    projects: [
        {
            title: "Jobify - Job Portal",
            description: "A full-stack job portal web application to streamline job searching and recruitment processes. Built with MERN stack and Agile methodology.",
            image: "https://th.bing.com/th/id/OIP.9GPNdWVlwb0QxW3AKcryuwHaDt?w=306&h=174&c=7&r=0&o=7&dpr=1.5&pid=1.7&rm=3",
            tech: ["React.js", "Node.js", "Express", "MongoDB", "Agile"],
            github: "https://github.com/satwikshetty17-droid/Jobify-web-App",
            keyFeatures: [
                "User Authentication & Role Management",
                "Resume Upload & Profile Management",
                "Job Search & Application System",
                "Application Tracking Dashboard",
                "Admin Dashboard & Analytics"
            ]
        },
        {
            title: "Human Following Robot Car",
            description: "Autonomous robot using Arduino that follows a human by tracking movement via sensors. Implemented real-time distance measurements and motor control.",
            image: "images/robot_project.png",
            tech: ["Arduino", "C/C++", "Sensors", "Robotics", "Embedded Systems"],
            keyFeatures: [
                "Human Following Capability",
                "Ultrasonic & IR Sensor Integration",
                "Real-Time Distance Monitoring",
                "Intelligent Motor Control System",
                "Obstacle Detection & Avoidance"
            ]
        }
    ],

    experience: [
        {
            type: "education",
            date: "2022 - 2025",
            title: "Bachelor of Computer Applications",
            subtitle: "Milagres College, Kallianpur (Mangalore University)",
            description: "CGPA: 7.83. Gained expert knowledge in programming, web development, and database management."
        },
        {
            type: "education",
            date: "2020 - 2022",
            title: "Pre-University",
            subtitle: "SMS PU College, Brahmavar",
            description: "Karnataka State Board, 78%."
        }
    ],

    skills: [
        { name: "React", icon: "fab fa-react", color: "#61DAFB" },
        { name: "JavaScript", icon: "fab fa-js", color: "#F7DF1E" },
        { name: "Java", icon: "fab fa-java", color: "#007396" },
        { name: "HTML5", icon: "fab fa-html5", color: "#E34F26" },
        { name: "CSS3", icon: "fab fa-css3-alt", color: "#1572B6" },
        { name: "MySQL", icon: "fas fa-database", color: "#4479A1" },
        { name: "MongoDB", icon: "fas fa-database", color: "#47A248" },
        { name: "Git", icon: "fab fa-git-alt", color: "#F05032" }
    ],

    contact: {
        email: "satwikshetty17@gmail.com",
        social: [
            { platform: "LinkedIn", icon: "fab fa-linkedin", url: "https://www.linkedin.com/in/satwik-r-shetty/" },
            { platform: "GitHub", icon: "fab fa-github", url: "https://github.com/satwikshetty17-droid" },
            { platform: "Instagram", icon: "fab fa-instagram", url: "https://www.instagram.com/satwik_shetty_17/?next=%2F" }
        ]
    },

    // EmailJS Configuration
    // Get your keys at https://www.emailjs.com/
    emailjs: {
        publicKey: "nvZXaIgP7i-fzYosm",
        serviceId: "service_ebckgh9",
        templateId: "template_sa1o6tr"
    }
};