import React from 'react'
import { Link } from 'react-router-dom'

function Navbar() {
  return (
    <header class="text-gray-600 body-font">
      <div class="container mx-auto flex flex-wrap p-5 flex-col md:flex-row items-center">
        <a class="flex title-font font-medium items-center rounded-b-full text-gray-900 mb-4 md:mb-0">
          <img src="favicon.svg" alt="" />
          <span class="ml-3 text-xl">Atiqa's Portfolio</span>
        </a>
        <nav class="md:ml-auto flex flex-wrap items-center text-base justify-center">
          <Link to="/" class="mr-5 text-pink-900 font-bold hover:text-red-700">Home</Link>
          <Link to="/about" class="mr-5 hover:text-red-700 text-pink-900 font-bold">About Me</Link>
          <Link to="/skills" class="mr-5 hover:text-red-700 text-pink-900 font-bold">Tech Stack</Link>
          <Link to="/projects" class="mr-5 hover:text-red-700 text-pink-900 font-bold">My Work</Link>
          <Link to="/contact" class="mr-5 hover:text-red-700 text-pink-900 font-bold">Ler's Connect</Link>
        </nav>
      </div>
    </header>
  )
}

export default Navbar
