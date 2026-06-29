import client from '../lib/sanity.js'

async function run() {
  const siteSettings = {
    _id: 'siteSettings',
    _type: 'siteSettings',
    fullName: 'Hritik Biswas',
    preferredName: 'Hritik',
    professionalTitle: "Master's Student in Automation & Robotics",
    tagline: 'Building at the intersection of robotics, software, and systems.',
    status: 'Available for Werkstudent positions and internships',
    location: 'Dortmund, North Rhine-Westphalia, Germany',
    email: 'hritik.biswas44@gmail.com',
    github: 'https://github.com/hritikbiswas5',
    linkedin: 'https://linkedin.com/in/hritikbiswas',
    footerText: 'Built with Next.js and Sanity. Designed with intent.',
    copyright: '© 2026 Hritik Biswas',
    defaultLanguage: 'en',
    supportedLanguages: ['en', 'de'],
    availability: 'Available from January 2025',
    employmentType: 'Werkstudent / Internship',
    lookingFor: 'Robotics, Automation, Embedded Systems, Industrial Software',
    areasOfInterest: [
      'Robotics',
      'Digital Twins',
      'Industrial Automation',
      'Distributed Systems',
      'Embedded Systems'
    ]
  }

  const home = {
    _id: 'home',
    _type: 'home',
    heroHeading: 'HRITIK BISWAS',
    heroSubheading: 'Automation & Robotics Engineer',
    heroDescription:
      "Master's student at TU Dortmund building systems at the intersection of robotics, software, and industrial automation.",
    primaryCtaLabel: 'VIEW PROJECTS',
    primaryCtaLink: '/projects',
    building: 'A distributed digital twin platform for electrical grid simulation',
    learning: 'ROS2, Docker, and distributed systems architecture',
    lookingFor: 'Werkstudent or internship in robotics, automation, or embedded systems',
    aboutTitle: 'ABOUT ME',
    aboutPreview:
      'Automation and Robotics student at TU Dortmund with a background in electrical engineering and industrial software. I build systems that are precise, maintainable, and grounded in real engineering problems.',
    aboutButtonLabel: 'READ MORE',
    technicalSnapshot: [
      'Python',
      'ROS2',
      'Docker',
      'FastAPI',
      'TypeScript',
      'Next.js',
      'C++',
      'LabVIEW',
      'SQL',
      'Linux'
    ],
    featuredProjectsTitle: 'FEATURED PROJECTS',
    featuredProjectsDescription:
      'Selected engineering work spanning robotics, distributed systems, and industrial automation.',
    contactHeading: "LET'S WORK TOGETHER",
    contactDescription:
      'Open to Werkstudent positions, internships, and research collaborations in robotics and automation.',
    contactButtonLabel: 'GET IN TOUCH'
  }

  const experience = {
    _id: 'experience-samichinam',
    _type: 'experience',
    company: 'Samichinam Solutions Pvt. Ltd',
    position: 'Customer Success Associate',
    employmentType: 'Full-time',
    location: 'Pune, India',
    startDate: '2022-08-01',
    endDate: '2024-08-01',
    currentRole: false,
    summary:
      'Application configuration, data orchestration, and device interfacing within GxP-regulated pharmaceutical environments.',
    technologies: ['JavaScript', 'SQL', 'ERP Systems'],
    skillsDeveloped: [
      'ERP Configuration',
      'Data Orchestration',
      'GxP Compliance',
      'Client Communication',
      'Technical Documentation'
    ]
  }

  const project1 = {
    _id: 'project-simaas',
    _type: 'project',
    title: 'SIMAAS – Distributed Digital Twin Platform for Electrical Grids',
    slug: { _type: 'slug', current: 'simaas' },
    shortDescription:
      'A distributed digital twin platform for electrical grid simulation built for IEEE and TU Dortmund.',
    featured: true,
    order: 1,
    status: 'Completed',
    overview:
      'A distributed digital twin platform built for IEEE and TU Dortmund that enables real-time simulation of electrical grid behavior across multiple nodes using a microservices architecture.',
    problemStatement:
      'Existing grid simulation tools lack scalability and real-time collaboration. SIMAAS addresses this by distributing simulation workloads across containerized services with a message queue backbone.',
    technologies: ['Python', 'FastAPI', 'Streamlit', 'Docker', 'GarageHQ', 'Boto3', 'Celery', 'RabbitMQ', 'Jinja2'],
    role: 'Lead Developer',
    teamSize: 3,
    duration: '6 months',
    github: 'https://github.com/hritikbiswas5',
    category: 'Research',
    year: 2025,
    skills: ['Distributed Systems', 'Microservices', 'Digital Twins', 'Python', 'Docker']
  }

  const project2 = {
    _id: 'project-iot-industrial-monitoring',
    _type: 'project',
    title: 'IoT-Based Industrial Parameters Monitoring System',
    slug: { _type: 'slug', current: 'iot-industrial-monitoring' },
    shortDescription:
      'An embedded IoT system for real-time acquisition and monitoring of critical industrial environmental data.',
    featured: false,
    order: 2,
    status: 'Completed',
    overview:
      'An embedded IoT system for real-time acquisition and monitoring of critical industrial environmental parameters including temperature, humidity, pressure, and gas concentration.',
    problemStatement:
      'Manual monitoring of industrial environment parameters is error-prone and slow. This system provides continuous automated data acquisition with cloud-based visualization.',
    technologies: ['Arduino', 'C++', 'LabVIEW', 'ThingSpeak'],
    role: 'Sole Developer',
    teamSize: 1,
    duration: '3 months',
    category: 'Engineering',
    year: 2022,
    skills: ['Embedded Systems', 'IoT', 'Data Acquisition', 'C++', 'Cloud Visualization']
  }

  const education1 = {
    _id: 'education-tu-dortmund',
    _type: 'education',
    institution: 'Technische Universität Dortmund',
    degree: 'Master of Science',
    program: 'Automation and Robotics',
    location: 'Dortmund, Germany',
    institutionWebsite: 'https://www.tu-dortmund.de',
    startDate: '2024-10-01',
    currentlyStudying: true,
    academicFocus: [
      'Robot Programming',
      'Control Systems',
      'Industrial Automation',
      'Machine Learning for Robotics'
    ],
    technologiesLearned: ['ROS2', 'MATLAB', 'Simulink', 'Python', 'C++'],
    language: 'German / English'
  }

  const education2 = {
    _id: 'education-pune-university',
    _type: 'education',
    institution: 'Savitribai Phule Pune University',
    degree: 'Bachelor of Engineering',
    program: 'Electrical Engineering',
    location: 'Pune, India',
    startDate: '2018-08-01',
    endDate: '2022-08-01',
    currentlyStudying: false,
    academicFocus: [
      'Electrical Machines',
      'Power Systems',
      'Control Theory',
      'Embedded Systems'
    ],
    technologiesLearned: ['Arduino', 'C', 'LabVIEW', 'MATLAB'],
    language: 'English'
  }

  const docs = [siteSettings, home, experience, project1, project2, education1, education2]

  for (const doc of docs) {
    await client.createOrReplace(doc)
    console.log(`Seeded: ${doc._id}`)
  }

  console.log('Seed complete.')
}

run().catch(console.error)