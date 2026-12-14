import React from 'react'

function Hero() {
  return (
    <section class="text-gray-600 body-font">
        <div class="container mx-auto flex px-5 py-24 items-center justify-center flex-col">
            <img class="lg:w-2/6 md:w-3/6 w-5/6 mb-10 object-cover object-center rounded-4xl rounded-b-md" alt="hero" src="./photo.avif" />
            <div class="text-center lg:w-2/3 w-full">
            <h1 class="title-font sm:text-4xl text-3xl mb-4 font-medium text-pink-900">Atiqa Akbar</h1>
            <h2 class="title-font sm:text-2xl text-2xl mb-4 font-medium text-pink-900">Full Stack MERN Developer</h2>
            <p class="mb-8 leading-relaxed">I'm an aspiring MERN Stack Developer passionate about building modern, responsive, and user-friendly web applications. Currently expanding my skills in MongoDB, Express.js, React, and Node.js while turning ideas into meaningful digital experiences. Always eager to learn, explore new technologies, and grow as a developer.</p>
            <div class="flex justify-center">
                <button class="inline-flex text-white font-bold bg-pink-400 border-0 py-2 px-6 focus:outline-none hover:bg-pink-600 rounded text-lg">View Projects</button>
                
            </div>
            </div>
        </div>
    </section>
  )
}

export default Hero
