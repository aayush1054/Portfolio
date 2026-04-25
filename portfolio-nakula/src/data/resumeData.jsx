// src/data/resumeData.js

export const projects = [
    {
        title: "Alzheimer's MRI Classification",
        category: "DEEP LEARNING",
        date: "June, 2025",
        description: "Built deep learning models with 99.92% accuracy for medical image classification[cite: 21].",
        image: "alzheimer.jpg",
    },
    {
        title: "Secure E-Voting Mechanism",
        category: "BLOCKCHAIN",
        date: "October, 2024",
        description: "Built a secure blockchain-based system using smart contracts and biometrics[cite: 24, 25, 26].",
        image: "evoting.png",
    },
    {
        title: "Algorithmic Trading",
        category: "REINFORCEMENT LEARNING",
        date: "March, 2025",
        description: "Research on Neural Architecture Search (NAS) based algorithmic trading[cite: 28, 31].",
        image: "algo-trading.jpg",
    },
    {
        title: "IoT Smart City Solutions",
        category: "EDGE COMPUTING",
        date: "Research",
        description: "Developed edge models for real-time IoT data in smart cities to improve latency[cite: 33, 34, 35].",
        image: "iot-smart-city.jpg",
    }
];

export const reviews = [
    {
        quote: "Working with Ayush was a great experience. His deep learning models for Alzheimer's classification showed high precision.",
        name: "Dr. Arup Sarkar",
        role: "Assistant Professor, KIIT [cite: 27]"
    },
    {
        quote: "His research on Reinforcement Learning based algorithmic trading was highly innovative and technically sound.",
        name: "Vishal Meena",
        role: "Assistant Professor, KIIT [cite: 32]"
    }
];
// Ensure you have these exports clearly defined at the bottom of the file
export const services = [
    {
        title: "AI & Machine Learning",
        desc: "Developing intelligent, data-driven systems, ranging from predictive analytics to deep learning architectures for complex problem solving."
    },
    {
        title: "Cybersecurity & Auditing",
        desc: "Ensuring digital infrastructure integrity through vulnerability assessment, ethical hacking practices, and secure system design."
    },
    {
        title: "Full-Stack Development",
        desc: "Building high-performance, responsive web applications using the MERN stack, with a focus on scalability and modern UI/UX."
    }
];
// src/data/resumeData.jsx  

export const skillCategories = [
    {
        title: "Programming Languages",
        skills: [
            { name: "Python", src: "./assets/python.png" },
            { name: "C Programming", src: "../assets/c.png" },
            { name: "Java", src: "../assets/java.png" },
        ]
    },
    {
        title: "AI & Data Science",
        skills: [
            { name: "PyTorch", src: "/assets/pytorch.png" },
            { name: "Pandas", src: "/assets/pandas.png" },
            { name: "NumPy", src: "/assets/numpy.png" },
        ]
    },
    {
        title: "Tools & Databases",
        skills: [
            { name: "MySQL", src: "/assets/mysql.png" },
            { name: "MongoDB", src: "/assets/mongodb.png" },
            { name: "VS Code", src: "/assets/vscode.png" },
        ]
    }
];