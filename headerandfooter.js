const header =
    `<nav class="fixed w-full z-50 bg-transparent backdrop-blur-md shadow-lg">
        <div class="container mx-auto px-6 py-4">
            <div class="flex justify-between items-center">
                <div class="flex items-center">
                    <div class="w-28 h-28 object-cover rounded-full">
                    <a href="index.html">
                    <img src="images/logo.png" alt="emzeeline logo" class="w-full h-full object-cover rounded-full">
                    </a>
                        
                    </div>
                    <a href="index.html" class="ml-3 text-2xl font-bold text-gray-900">Emzeeline</a>
                </div>
                
                <div class="hidden lg:flex items-center space-x-8">
                    <a href="about-us.html" class="text-gray-700 hover:text-blue-900 font-medium transition">About</a>
                    <a href="mission&vision.html" class="text-gray-700 hover:text-blue-900 font-medium transition">Our Mission</a>
                    <a href="team.html" class="text-gray-700 hover:text-blue-900 font-medium transition">Meet the Team</a>
                    <a href="projects.html" class="text-gray-700 hover:text-blue-900 font-medium transition">Projects</a>
                    <a href="contact.html" class="text-gray-700 hover:text-blue-900 font-medium transition">Contact</a>
                    <a href="#" class="bg-gradient-to-r from-blue-900 to-blue-700 text-white px-6 py-2 rounded-full font-medium hover:shadow-lg transition">Get Quote</a>
                </div>
                
                <button id="mobile-menu-btn" class="lg:hidden text-gray-700">
                    <i class="fas fa-bars text-2xl"></i>
                </button>
            </div>
            
            <!-- Mobile Menu -->
            <div id="mobile-menu" class="hidden lg:hidden mt-4 pb-4 border-t pt-4">
                <div class="flex flex-col space-y-4">
                    <a href="index.html" class="text-gray-700 hover:text-blue-900 font-medium">Home</a>
                    <a href="about-us.html" class="text-blue-900 font-bold">About</a>
                    <a href="mission&vision.html" class="text-gray-700 hover:text-blue-900 font-medium">Our Mission</a>
                    <a href="projects.html" class="text-gray-700 hover:text-blue-900 font-medium">Projects</a>
                    <a href="contact.html" class="text-gray-700 hover:text-blue-900 font-medium">Contact</a>
                    <a href="team.html" class="text-gray-700 hover:text-blue-900 font-medium">Meet the Team</a>
                    <a href="#" class="bg-gradient-to-r from-blue-900 to-blue-700 text-white px-6 py-2 rounded-full font-medium text-center">Get Quote</a>
                </div>
            </div>
        </div>
    </nav>`

const footer = `
       <div class="container mx-auto px-4 lg:px-8 mt-12">
    <div class="grid grid-cols-1 md:grid-cols-4 gap-2">
        <div>
            <!-- Fixed logo and text container -->
           <div class="flex flex-col sm:flex-row sm:items-center gap-3 mb-4 max-w-full">
    <div class="w-12 h-12 rounded-full overflow-hidden flex-shrink-0">
        <a href="index.html">
            <img src="images/logo.png" alt="emzeeline logo" class="w-full h-full object-cover">
        </a>
    </div>

    <a href="#"
       class="text-2xl md:text-xl lg:text-2xl font-heading font-bold text-white leading-tight break-words">
        Emzeeline
    </a>
</div>

            <p class="text-gray-400 mt-4">
                Building excellence with precision, quality, and innovation for over 15 years.
            </p>
        </div>

        <div class="md:pl-6 lg:pl-0">


            <h4 class="text-xl font-bold mb-6 text-white">Quick Links</h4>
            <ul class="space-y-3">
                <li><a href="index.html" class="text-gray-400 hover:text-white transition">Home</a></li>
                <li><a href="about-us.html" class="text-gray-400 hover:text-white transition">About Us</a></li>
                <li><a href="#services" class="text-gray-400 hover:text-white transition">Services</a></li>
                <li><a href="#projects" class="text-gray-400 hover:text-white transition">Projects</a></li>
                <li><a href="#contact" class="text-gray-400 hover:text-white transition">Contact</a></li>
            </ul>
        </div>

        <div>
            <h4 class="text-xl font-bold mb-6 text-white">Services</h4>
            <ul class="space-y-3">
                <li><a href="#" class="text-gray-400 hover:text-white transition">Residential Construction</a>
                </li>
                <li><a href="#" class="text-gray-400 hover:text-white transition">Commercial Construction</a>
                </li>
                <li><a href="#" class="text-gray-400 hover:text-white transition">Industrial Construction</a>
                </li>
                <li><a href="#" class="text-gray-400 hover:text-white transition">Renovation & Remodeling</a>
                </li>
                <li><a href="#" class="text-gray-400 hover:text-white transition">Project Management</a></li>
            </ul>
        </div>

        <div>
            <h4 class="text-xl font-bold mb-6 text-white">Contact Info</h4>
            <ul class="space-y-3 text-gray-400">
                <li class="flex items-start">
                    <i class="fas fa-map-marker-alt mr-3 mt-1 text-secondary"></i>
                    <span>123 Construction Ave, Building City, BC 12345</span>
                </li>
                <li class="flex items-center">
                    <i class="fas fa-phone mr-3 text-secondary"></i>
                    <span>(555) 123-4567</span>
                </li>
                <li class="flex items-center">
                    <i class="fas fa-envelope mr-3 text-secondary"></i>
                    <span>info@emzeelinecontractors.com</span>
                </li>
            </ul>
        </div>
    </div>

    <div class="border-t border-gray-800 mt-10 pt-8 text-center text-gray-500">
        <p>&copy; 2025 Emzeeline Contractors. All rights reserved.</p>
    </div>
</div>`

document.querySelector('#header').innerHTML = header
document.querySelector('#footer').innerHTML = footer