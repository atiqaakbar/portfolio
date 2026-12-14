import React from 'react'

function Blog() {
  return (
    <section class="text-pink-800 body-font overflow-hidden">
        <div class="container px-5 py-24 mx-auto">
            <div class="-my-8 divide-y-2 divide-gray-100">
            <div class="py-8 flex flex-wrap md:flex-nowrap">
                <div class="md:w-64 md:mb-0 mb-6 flex-shrink-0 flex flex-col">
                <span class="font-semibold title-font text-pink-900">To do app</span>
                <span class="mt-1 text-gray-500 text-sm">12 Jun 2019</span>
                </div>
                <div class="md:flex-grow">
                <h2 class="text-2xl font-medium text-pink-900 title-font mb-2">TaskFlow – Task Management App</h2>
                <p class="leading-relaxed">A simple task management application designed to help users organize daily activities, manage priorities, and track their productivity.</p>
                
                </div>
            </div>
            <div class="py-8 flex flex-wrap md:flex-nowrap">
                <div class="md:w-64 md:mb-0 mb-6 flex-shrink-0 flex flex-col">
                <span class="font-semibold title-font text-pink-900">E-commerce</span>
                <span class="mt-1 text-gray-500 text-sm">12 Jun 2019</span>
                </div>
                <div class="md:flex-grow">
                <h2 class="text-2xl font-medium text-pink-900 title-font mb-2">ShopSphere – E-Commerce Platform</h2>
                <p class="leading-relaxed">A modern online shopping platform featuring product listings, category filtering, shopping cart functionality, and a user-friendly interface.</p>
                
                </div>
            </div>
            <div class="py-8 flex flex-wrap md:flex-nowrap">
                <div class="md:w-64 md:mb-0 mb-6 flex-shrink-0 flex flex-col">
                <span class="font-semibold title-font text-pink-900">Weather check app</span>
                <span class="text-sm text-gray-500">12 Jun 2019</span>
                </div>
                <div class="md:flex-grow">
                <h2 class="text-2xl font-medium text-pink-900 title-font mb-2">WeatherWise – Weather Application</h2>
                <p class="leading-relaxed">A responsive weather application that provides real-time weather updates, temperature information, and location-based forecasts.</p>
                
                </div>
            </div>
            </div>
            
        </div>
    </section>
  )
}

export default Blog
