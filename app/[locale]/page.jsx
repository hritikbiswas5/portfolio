import { setRequestLocale, getTranslations } from 'next-intl/server'
import HeroSection from '@/components/sections/HeroSection'
import FocusGrid from '@/components/sections/FocusGrid'
import TechSnapshot from '@/components/sections/TechSnapshot'
import ProjectGrid from '@/components/sections/ProjectGrid'

export default async function HomePage({ params }) {
  const { locale } = await params
  setRequestLocale(locale)
  const t = await getTranslations({ locale, namespace: 'hero' })

  const heroData = {
    title: 'HRITIK BISWAS',
    subtitle: t('subtitle'),
    description: 'Automation & Robotics student at TU Dortmund building intelligent systems, software, and robots.',
    cta: { label: 'VIEW PROJECTS >>>', href: `/${locale}/projects` },
    metadata: ['STATUS: AVAILABLE FOR WORK', 'LOC: DORTMUND, DE', 'REV 1.0'],
  }

  const focusData = [
    { title: 'BUILDING', items: ['Portfolio CMS', 'ROS2 Navigation Stack', 'Machine Learning Pipeline'] },
    { title: 'LEARNING', items: ['Next.js App Router', 'Sanity v3', 'Computer Vision'] },
    { title: 'LOOKING FOR', items: ['Working Student Role', 'Robotics Projects', 'Open Source Collaboration'] },
  ]

  const techTags = [
    'Python', 'TypeScript', 'ROS2', 'Next.js', 'React',
    'Tailwind CSS', 'Sanity', 'Docker', 'Linux', 'Git',
    'OpenCV', 'PyTorch', 'C++', 'Framer Motion',
  ]

  const projects = [
    {
      title: 'Portfolio Website',
      description: 'Personal portfolio built with Next.js, Sanity CMS, and Tailwind CSS v4.',
      image: '',
      tags: ['Next.js', 'Sanity', 'Tailwind CSS'],
      status: 'IN PROGRESS',
      href: `/${locale}/projects/portfolio`,
    },
    {
      title: 'ROS2 Navigation',
      description: 'Autonomous mobile robot navigation stack using ROS2 and Nav2.',
      image: '',
      tags: ['ROS2', 'Python', 'C++'],
      status: 'COMPLETED',
      href: `/${locale}/projects/ros2-navigation`,
    },
    {
      title: 'ML Pipeline',
      description: 'End-to-end machine learning pipeline for image classification tasks.',
      image: '',
      tags: ['Python', 'PyTorch', 'OpenCV'],
      status: 'COMPLETED',
      href: `/${locale}/projects/ml-pipeline`,
    },
  ]

  return (
    <main>
      <HeroSection {...heroData} />
      <FocusGrid items={focusData} />
      <TechSnapshot tags={techTags} />
      <ProjectGrid projects={projects} />
    </main>
  )
}