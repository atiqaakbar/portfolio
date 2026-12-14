import React from 'react'
import About_intro from '../components/ui/About_intro'
import Education from '../components/ui/Education'
import Experience from '../components/ui/Experience'
import Goals from '../components/ui/Goals'
import Hobbies from '../components/ui/Hobbies'

function About() {
  return (
    <div>
      <About_intro />
      <Education />
      <Experience />
      <Goals />
    </div>
  )
}

export default About
