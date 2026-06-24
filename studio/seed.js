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
    supportedLanguages: ['en','de']
  }

  const experience = {
    _id: 'experience-samichinam',
    _type: 'experience',
    company: 'Samichinam Solutions Pvt. Ltd',
    position: 'Customer Success Associate',
    employmentType: 'Full-time',
    location: 'Pune, India',
    startDate: '2022-08',
    endDate: '2024-08',
    currentRole: false,
    summary: 'Application configuration, data orchestration, and device interfacing within GxP-regulated pharmaceutical environments.',
    technologies: ['JavaScript','SQL','ERP systems']
  }

  const project1 = {
    _id: 'project-simaas',
    _type: 'project',
    title: 'SIMAAS – Distributed Digital Twin Platform for Electrical Grids',
    slug: { _type: 'slug', current: 'simaas' },
    shortDescription: 'A distributed digital twin platform for electrical grid simulation built for IEEE and TU Dortmund.',
    featured: true,
    order: 1,
    status: 'Completed',
    technologies: ['Python','FastAPI','Streamlit','Docker','GarageHQ','Boto3','Celery','RabbitMQ','Jinja2'],
    category: 'Research',
    year: 2025
  }

  const project2 = {
    _id: 'project-iot-industrial-monitoring',
    _type: 'project',
    title: 'IoT-Based Industrial Parameters Monitoring System',
    slug: { _type: 'slug', current: 'iot-industrial-monitoring' },
    shortDescription: 'An embedded IoT system for real-time acquisition and monitoring of critical industrial environmental data.',
    featured: false,
    order: 2,
    status: 'Completed',
    technologies: ['Arduino','C++','LabVIEW','ThingSpeak'],
    category: 'Engineering',
    year: 2022
  }

  const education1 = {
    _id: 'education-tu-dortmund',
    _type: 'education',
    institution: 'Technische Universität Dortmund',
    degree: 'Master of Science',
    program: 'Automation and Robotics',
    location: 'Dortmund, Germany',
    startDate: '2024-10',
    currentlyStudying: true,
    language: 'German / English'
  }

  const education2 = {
    _id: 'education-pune-university',
    _type: 'education',
    institution: 'Savitribai Phule Pune University',
    degree: 'Bachelor of Engineering',
    program: 'Electrical Engineering',
    location: 'Pune, India',
    startDate: '2018-08',
    endDate: '2022-08',
    currentlyStudying: false,
    language: 'English'
  }

  const docs = [siteSettings, experience, project1, project2, education1, education2]

  for (const doc of docs) {
    await client.createOrReplace(doc)
  }

  console.log('Sanity seed complete')
}

run().catch(console.error)
