// Mind Map Functionality
const detailContents = {
    problem: {
        title: "Problem/Pain Point Addressed",
        content: `
            <div class="space-y-8">
                <div class="bg-red-50 border-l-4 border-red-500 p-6 rounded-lg">
                    <h2 class="text-2xl font-bold text-red-700 mb-4">For Customers:</h2>
                    <div class="grid md:grid-cols-2 gap-4">
                        <div class="bg-white p-4 rounded-lg shadow-sm">
                            <h3 class="font-semibold text-red-600 mb-2">Difficulty Finding Matching Products</h3>
                            <p class="text-gray-700">Trouble finding beauty products that match their exact skin tone</p>
                        </div>
                        <div class="bg-white p-4 rounded-lg shadow-sm">
                            <h3 class="font-semibold text-red-600 mb-2">Skincare Confusion</h3>
                            <p class="text-gray-700">Confusion over which skincare products suit their skin type and goals</p>
                        </div>
                        <div class="bg-white p-4 rounded-lg shadow-sm">
                            <h3 class="font-semibold text-red-600 mb-2">Inability to Try Before Buying</h3>
                            <p class="text-gray-700">No way to try products before buying, leading to wasted money</p>
                        </div>
                        <div class="bg-white p-4 rounded-lg shadow-sm">
                            <h3 class="font-semibold text-red-600 mb-2">Limited Personalized Advice</h3>
                            <p class="text-gray-700">No access to personalized beauty advice without visiting a salon</p>
                        </div>
                        <div class="bg-white p-4 rounded-lg shadow-sm">
                            <h3 class="font-semibold text-red-600 mb-2">Overwhelming Product Variety</h3>
                            <p class="text-gray-700">Too many brands and products without clear guidance</p>
                        </div>
                        <div class="bg-white p-4 rounded-lg shadow-sm">
                            <h3 class="font-semibold text-red-600 mb-2">Difficulty Tracking Skincare</h3>
                            <p class="text-gray-700">Hard to keep track of skincare cycles or product expiry</p>
                        </div>
                        <div class="bg-white p-4 rounded-lg shadow-sm">
                            <h3 class="font-semibold text-red-600 mb-2">No Unified Platform</h3>
                            <p class="text-gray-700">No single platform for all beauty, skincare, and grooming suggestions</p>
                        </div>
                        <div class="bg-white p-4 rounded-lg shadow-sm">
                            <h3 class="font-semibold text-red-600 mb-2">Cannot Visualize Results</h3>
                            <p class="text-gray-700">Inability to visualize nail art, tattoos, or hairstyles before committing</p>
                        </div>
                    </div>
                </div>
                
                <div class="bg-orange-50 border-l-4 border-orange-500 p-6 rounded-lg">
                    <h2 class="text-2xl font-bold text-orange-700 mb-4">For Brands/Beauty Professionals:</h2>
                    <div class="space-y-4">
                        <div class="bg-white p-4 rounded-lg shadow-sm">
                            <h3 class="font-semibold text-orange-600 mb-2">Difficulty Reaching Target Customers</h3>
                            <p class="text-gray-700">Hard to reach targeted, qualified customers who are ready to buy</p>
                        </div>
                        <div class="bg-white p-4 rounded-lg shadow-sm">
                            <h3 class="font-semibold text-orange-600 mb-2">Low Conversion Rates</h3>
                            <p class="text-gray-700">Low conversion from traditional ads due to lack of personalization</p>
                        </div>
                        <div class="bg-white p-4 rounded-lg shadow-sm">
                            <h3 class="font-semibold text-orange-600 mb-2">Inventory Wastage</h3>
                            <p class="text-gray-700">Unsold products leading to inventory wastage</p>
                        </div>
                        <div class="bg-white p-4 rounded-lg shadow-sm">
                            <h3 class="font-semibold text-orange-600 mb-2">Limited Customer Loyalty</h3>
                            <p class="text-gray-700">Lack of continuous engagement leading to low customer loyalty</p>
                        </div>
                        <div class="bg-white p-4 rounded-lg shadow-sm">
                            <h3 class="font-semibold text-orange-600 mb-2">Poor Customer Data</h3>
                            <p class="text-gray-700">Difficulty in collecting customer data and preferences</p>
                        </div>
                        <div class="bg-white p-4 rounded-lg shadow-sm">
                            <h3 class="font-semibold text-orange-600 mb-2">No AR/Try-on Tech</h3>
                            <p class="text-gray-700">No easy way to showcase products with AR/try-on technology</p>
                        </div>
                        <div class="bg-white p-4 rounded-lg shadow-sm">
                            <h3 class="font-semibold text-orange-600 mb-2">Lack of Integration</h3>
                            <p class="text-gray-700">No integrated platform to collaborate with other beauty/grooming services</p>
                        </div>
                    </div>
                </div>
            </div>
        `
    },
    
    solution: {
        title: "Solution (Your Product)",
        content: `
            <div class="space-y-6">
                <div class="bg-green-50 border-l-4 border-green-500 p-6 rounded-lg">
                    <h2 class="text-2xl font-bold text-green-700 mb-4">AI-Powered Personalized Beauty & Body Care Platform</h2>
                    <p class="text-gray-700 text-lg mb-6">GlowGenie provides a comprehensive beauty and skincare platform with AI-powered personalization</p>
                </div>
                
                <div class="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                    <div class="bg-white p-6 rounded-xl shadow-lg border-t-4 border-green-500">
                        <div class="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mb-4">
                            <svg class="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"></path>
                            </svg>
                        </div>
                        <h3 class="font-bold text-gray-800 mb-2">Image-Based Product Recommendations</h3>
                        <p class="text-gray-600 text-sm">Upload face/body image for AI skin tone detection and product suggestions</p>
                    </div>
                    
                    <div class="bg-white p-6 rounded-xl shadow-lg border-t-4 border-blue-500">
                        <div class="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-4">
                            <svg class="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"></path>
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"></path>
                            </svg>
                        </div>
                        <h3 class="font-bold text-gray-800 mb-2">Virtual AR Try-On</h3>
                        <p class="text-gray-600 text-sm">AR technology for makeup, nails, tattoos, and hairstyles</p>
                    </div>
                    
                    <div class="bg-white p-6 rounded-xl shadow-lg border-t-4 border-purple-500">
                        <div class="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mb-4">
                            <svg class="w-6 h-6 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z"></path>
                            </svg>
                        </div>
                        <h3 class="font-bold text-gray-800 mb-2">Brand Filtering</h3>
                        <p class="text-gray-600 text-sm">Include/exclude specific brands based on preferences</p>
                    </div>
                    
                    <div class="bg-white p-6 rounded-xl shadow-lg border-t-4 border-teal-500">
                        <div class="w-12 h-12 bg-teal-100 rounded-lg flex items-center justify-center mb-4">
                            <svg class="w-6 h-6 text-teal-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4"></path>
                            </svg>
                        </div>
                        <h3 class="font-bold text-gray-800 mb-2">Tester Ordering System</h3>
                        <p class="text-gray-600 text-sm">Order testers for ₹5 each, limit of 3/month</p>
                    </div>
                    
                    <div class="bg-white p-6 rounded-xl shadow-lg border-t-4 border-indigo-500">
                        <div class="w-12 h-12 bg-indigo-100 rounded-lg flex items-center justify-center mb-4">
                            <svg class="w-6 h-6 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                            </svg>
                        </div>
                        <h3 class="font-bold text-gray-800 mb-2">AI Skincare Advisor</h3>
                        <p class="text-gray-600 text-sm">Skin survey for personalized routines and recommendations</p>
                    </div>
                    
                    <div class="bg-white p-6 rounded-xl shadow-lg border-t-4 border-orange-500">
                        <div class="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center mb-4">
                            <svg class="w-6 h-6 text-orange-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"></path>
                            </svg>
                        </div>
                        <h3 class="font-bold text-gray-800 mb-2">Family Profile Creation</h3>
                        <p class="text-gray-600 text-sm">Grouped suggestions and tracking for multiple family members</p>
                    </div>
                    
                    <div class="bg-white p-6 rounded-xl shadow-lg border-t-4 border-pink-500">
                        <div class="w-12 h-12 bg-pink-100 rounded-lg flex items-center justify-center mb-4">
                            <svg class="w-6 h-6 text-pink-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                            </svg>
                        </div>
                        <h3 class="font-bold text-gray-800 mb-2">Smart Re-order Reminders</h3>
                        <p class="text-gray-600 text-sm">AI predicts product run-out and sends notifications</p>
                    </div>
                    
                    <div class="bg-white p-6 rounded-xl shadow-lg border-t-4 border-yellow-500">
                        <div class="w-12 h-12 bg-yellow-100 rounded-lg flex items-center justify-center mb-4">
                            <svg class="w-6 h-6 text-yellow-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 8h2a2 2 0 012 2v6a2 2 0 01-2 2h-2v4l-4-4H9a1.994 1.994 0 01-1.414-.586m0 0L11 14h4a2 2 0 002-2V6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2v4l.586-.586z"></path>
                            </svg>
                        </div>
                        <h3 class="font-bold text-gray-800 mb-2">Unified Platform</h3>
                        <p class="text-gray-600 text-sm">Product discovery, purchase, and service booking in one place</p>
                    </div>
                </div>
            </div>
        `
    },
    
    target: {
        title: "Target Market",
        content: `
            <div class="space-y-8">
                <div class="bg-purple-50 border-l-4 border-purple-500 p-6 rounded-lg">
                    <h2 class="text-2xl font-bold text-purple-700 mb-4">Primary Market</h2>
                    <div class="grid md:grid-cols-2 gap-6">
                        <div class="bg-white p-6 rounded-xl shadow-lg">
                            <div class="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mb-4">
                                <svg class="w-6 h-6 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"></path>
                                </svg>
                            </div>
                            <h3 class="font-bold text-gray-800 mb-3">Gen Z & Millennials (18-35)</h3>
                            <p class="text-gray-600 mb-3">Beauty-conscious, tech-savvy young adults</p>
                            <ul class="text-sm text-gray-500 space-y-1">
                                <li>• Active on social media</li>
                                <li>• Comfortable with technology</li>
                                <li>• Value personalization</li>
                                <li>• Experiment with beauty trends</li>
                            </ul>
                        </div>
                        
                        <div class="bg-white p-6 rounded-xl shadow-lg">
                            <div class="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mb-4">
                                <svg class="w-6 h-6 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1 1 0 01-1.414-1.414l4.243-4.243a1 1 0 011.414 1.414z"></path>
                                </svg>
                            </div>
                            <h3 class="font-bold text-gray-800 mb-3">Urban & Semi-urban Areas</h3>
                            <p class="text-gray-600 mb-3">Women and men in metropolitan and tier-2 cities</p>
                            <ul class="text-sm text-gray-500 space-y-1">
                                <li>• Higher disposable income</li>
                                <li>• Access to premium products</li>
                                <li>• Beauty-conscious lifestyle</li>
                                <li>• Active online shopping</li>
                            </ul>
                        </div>
                    </div>
                </div>
                
                <div class="bg-blue-50 border-l-4 border-blue-500 p-6 rounded-lg">
                    <h2 class="text-2xl font-bold text-blue-700 mb-4">Secondary Market (Future Expansion)</h2>
                    <div class="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                        <div class="bg-white p-4 rounded-lg shadow-sm">
                            <h3 class="font-semibold text-blue-600 mb-2">Professional Makeup Artists</h3>
                            <p class="text-gray-600 text-sm">Beauticians and makeup professionals</p>
                        </div>
                        <div class="bg-white p-4 rounded-lg shadow-sm">
                            <h3 class="font-semibold text-blue-600 mb-2">Cosmetic Dermatologists</h3>
                            <p class="text-gray-600 text-sm">Skincare consultants and dermatologists</p>
                        </div>
                        <div class="bg-white p-4 rounded-lg shadow-sm">
                            <h3 class="font-semibold text-blue-600 mb-2">Salons & Spas</h3>
                            <p class="text-gray-600 text-sm">Beauty salons and wellness centers</p>
                        </div>
                        <div class="bg-white p-4 rounded-lg shadow-sm">
                            <h3 class="font-semibold text-blue-600 mb-2">Men's Grooming Brands</h3>
                            <p class="text-gray-600 text-sm">Male grooming and personal care</p>
                        </div>
                        <div class="bg-white p-4 rounded-lg shadow-sm">
                            <h3 class="font-semibold text-blue-600 mb-2">Nail Art Studios</h3>
                            <p class="text-gray-600 text-sm">Nail art and manicure services</p>
                        </div>
                        <div class="bg-white p-4 rounded-lg shadow-sm">
                            <h3 class="font-semibold text-blue-600 mb-2">Tattoo Parlors</h3>
                            <p class="text-gray-600 text-sm">Tattoo and body art studios</p>
                        </div>
                    </div>
                </div>
            </div>
        `
    },
    
    features: {
        title: "Key Features (MVP & Future Enhancements)",
        content: `
            <div class="space-y-8">
                <div class="bg-orange-50 border-l-4 border-orange-500 p-6 rounded-lg">
                    <h2 class="text-2xl font-bold text-orange-700 mb-4">Customer-Facing Features</h2>
                    <div class="space-y-6">
                        <div class="bg-white p-6 rounded-xl shadow-lg">
                            <h3 class="font-bold text-gray-800 mb-4">Image-Based Product Recommendation</h3>
                            <div class="grid md:grid-cols-2 gap-4">
                                <div class="p-3 bg-orange-50 rounded-lg">
                                    <span class="font-medium text-orange-600">Upload Face/Body Image</span>
                                </div>
                                <div class="p-3 bg-orange-50 rounded-lg">
                                    <span class="font-medium text-orange-600">AI Skin Tone Detection</span>
                                </div>
                                <div class="p-3 bg-orange-50 rounded-lg">
                                    <span class="font-medium text-orange-600">Foundation & Concealer Matching</span>
                                </div>
                                <div class="p-3 bg-orange-50 rounded-lg">
                                    <span class="font-medium text-orange-600">Lipstick & Blush Suggestions</span>
                                </div>
                            </div>
                        </div>
                        
                        <div class="bg-white p-6 rounded-xl shadow-lg">
                            <h3 class="font-bold text-gray-800 mb-4">Virtual AR Try-On</h3>
                            <div class="grid md:grid-cols-2 gap-4">
                                <div class="p-3 bg-orange-50 rounded-lg">
                                    <span class="font-medium text-orange-600">Nail Art on Hand Scan</span>
                                </div>
                                <div class="p-3 bg-orange-50 rounded-lg">
                                    <span class="font-medium text-orange-600">Haircut/Hair Color Preview</span>
                                </div>
                                <div class="p-3 bg-orange-50 rounded-lg">
                                    <span class="font-medium text-orange-600">Tattoo Design Preview</span>
                                </div>
                                <div class="p-3 bg-orange-50 rounded-lg">
                                    <span class="font-medium text-orange-600">Makeup Filters for Eyes/Lips/Face</span>
                                </div>
                            </div>
                        </div>
                        
                        <div class="bg-white p-6 rounded-xl shadow-lg">
                            <h3 class="font-bold text-gray-800 mb-4">AI Skincare Advisor</h3>
                            <div class="space-y-3">
                                <div class="flex items-center space-x-3">
                                    <div class="w-2 h-2 bg-orange-500 rounded-full"></div>
                                    <span class="text-gray-700">Skin Survey for Type & Concerns</span>
                                </div>
                                <div class="flex items-center space-x-3">
                                    <div class="w-2 h-2 bg-orange-500 rounded-full"></div>
                                    <span class="text-gray-700">Personalized Routines</span>
                                </div>
                                <div class="flex items-center space-x-3">
                                    <div class="w-2 h-2 bg-orange-500 rounded-full"></div>
                                    <span class="text-gray-700">Budget Options</span>
                                </div>
                            </div>
                        </div>
                        
                        <div class="bg-white p-6 rounded-xl shadow-lg">
                            <h3 class="font-bold text-gray-800 mb-4">Tester Ordering System</h3>
                            <div class="space-y-3">
                                <div class="flex items-center space-x-3">
                                    <div class="w-2 h-2 bg-orange-500 rounded-full"></div>
                                    <span class="text-gray-700">Order Testers for ₹5 Each</span>
                                </div>
                                <div class="flex items-center space-x-3">
                                    <div class="w-2 h-2 bg-orange-500 rounded-full"></div>
                                    <span class="text-gray-700">Limit of 3 Testers/Month</span>
                                </div>
                                <div class="flex items-center space-x-3">
                                    <div class="w-2 h-2 bg-orange-500 rounded-full"></div>
                                    <span class="text-gray-700">No Repeat Orders to Same Address</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                
                <div class="bg-teal-50 border-l-4 border-teal-500 p-6 rounded-lg">
                    <h2 class="text-2xl font-bold text-teal-700 mb-4">Brand & Seller Features</h2>
                    <div class="grid md:grid-cols-2 gap-6">
                        <div class="bg-white p-6 rounded-xl shadow-lg">
                            <h3 class="font-bold text-gray-800 mb-3">Product Listing & AR Integration</h3>
                            <ul class="space-y-2 text-gray-600">
                                <li>• Product listing with AR integration</li>
                                <li>• Access to customer purchase behavior data</li>
                                <li>• Targeted ad placements</li>
                                <li>• Product sampling via tester program</li>
                            </ul>
                        </div>
                        
                        <div class="bg-white p-6 rounded-xl shadow-lg">
                            <h3 class="font-bold text-gray-800 mb-3">Family Profile Creation</h3>
                            <ul class="space-y-2 text-gray-600">
                                <li>• Add multiple family members</li>
                                <li>• Track needs separately</li>
                                <li>• Grouped suggestions</li>
                                <li>• Shared preferences</li>
                            </ul>
                        </div>
                        
                        <div class="bg-white p-6 rounded-xl shadow-lg">
                            <h3 class="font-bold text-gray-800 mb-3">Smart Reminders & Auto-Orders</h3>
                            <ul class="space-y-2 text-gray-600">
                                <li>• AI predicts product run-out</li>
                                <li>• Sends notifications</li>
                                <li>• Auto-order option</li>
                                <li>• Order history & repeat purchase</li>
                            </ul>
                        </div>
                        
                        <div class="bg-white p-6 rounded-xl shadow-lg">
                            <h3 class="font-bold text-gray-800 mb-3">Brand Filtering</h3>
                            <ul class="space-y-2 text-gray-600">
                                <li>• Select only preferred brands</li>
                                <li>• Exclude specific brands</li>
                                <li>• Price range filtering</li>
                                <li>• Ingredient-based filtering</li>
                            </ul>
                        </div>
                    </div>
                </div>
                
                <div class="bg-indigo-50 border-l-4 border-indigo-500 p-6 rounded-lg">
                    <h2 class="text-2xl font-bold text-indigo-700 mb-4">Reporting & Analytics</h2>
                    <div class="grid md:grid-cols-3 gap-4">
                        <div class="bg-white p-4 rounded-lg shadow-sm">
                            <h3 class="font-semibold text-indigo-600 mb-2">Popular Product Shades</h3>
                            <p class="text-gray-600 text-sm">Analysis by region and demographics</p>
                        </div>
                        <div class="bg-white p-4 rounded-lg shadow-sm">
                            <h3 class="font-semibold text-indigo-600 mb-2">Top-Selling Brands/Products</h3>
                            <p class="text-gray-600 text-sm">Revenue tracking and trend analysis</p>
                        </div>
                        <div class="bg-white p-4 rounded-lg shadow-sm">
                            <h3 class="font-semibold text-indigo-600 mb-2">Tester-to-Full-Size Conversion</h3>
                            <p class="text-gray-600 text-sm">Track conversion rates and effectiveness</p>
                        </div>
                        <div class="bg-white p-4 rounded-lg shadow-sm">
                            <h3 class="font-semibold text-indigo-600 mb-2">AR Try-On Engagement</h3>
                            <p class="text-gray-600 text-sm">User engagement with AR features</p>
                        </div>
                        <div class="bg-white p-4 rounded-lg shadow-sm">
                            <h3 class="font-semibold text-indigo-600 mb-2">Customer Preferences</h3>
                            <p class="text-gray-600 text-sm">Skin type and product preference patterns</p>
                        </div>
                        <div class="bg-white p-4 rounded-lg shadow-sm">
                            <h3 class="font-semibold text-indigo-600 mb-2">Revenue Reports</h3>
                            <p class="text-gray-600 text-sm">Comprehensive financial analytics</p>
                        </div>
                    </div>
                </div>
                
                <div class="bg-gray-50 border-l-4 border-gray-500 p-6 rounded-lg">
                    <h2 class="text-2xl font-bold text-gray-700 mb-4">System & Integration Features</h2>
                    <div class="grid md:grid-cols-2 gap-4">
                        <div class="space-y-2">
                            <div class="flex items-center space-x-3">
                                <div class="w-2 h-2 bg-gray-500 rounded-full"></div>
                                <span class="text-gray-700">User Authentication (Email, Phone, Google, Social)</span>
                            </div>
                            <div class="flex items-center space-x-3">
                                <div class="w-2 h-2 bg-gray-500 rounded-full"></div>
                                <span class="text-gray-700">Payment Gateway Integration (Razorpay, Stripe, UPI)</span>
                            </div>
                            <div class="flex items-center space-x-3">
                                <div class="w-2 h-2 bg-gray-500 rounded-full"></div>
                                <span class="text-gray-700">SMS/WhatsApp Integration for Reminders</span>
                            </div>
                            <div class="flex items-center space-x-3">
                                <div class="w-2 h-2 bg-gray-500 rounded-full"></div>
                                <span class="text-gray-700">Cloud-based Deployment</span>
                            </div>
                        </div>
                        <div class="space-y-2">
                            <div class="flex items-center space-x-3">
                                <div class="w-2 h-2 bg-gray-500 rounded-full"></div>
                                <span class="text-gray-700">AR SDK Integration (Banuba, Snap AR)</span>
                            </div>
                            <div class="flex items-center space-x-3">
                                <div class="w-2 h-2 bg-gray-500 rounded-full"></div>
                                <span class="text-gray-700">AI APIs for Image Analysis & Skin Detection</span>
                            </div>
                            <div class="flex items-center space-x-3">
                                <div class="w-2 h-2 bg-gray-500 rounded-full"></div>
                                <span class="text-gray-700">Multi-platform (Web, iOS, Android)</span>
                            </div>
                            <div class="flex items-center space-x-3">
                                <div class="w-2 h-2 bg-gray-500 rounded-full"></div>
                                <span class="text-gray-700">API for Future Integrations</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        `
    },
    
    business: {
        title: "Business Model",
        content: `
            <div class="space-y-8">
                <div class="bg-yellow-50 border-l-4 border-yellow-500 p-6 rounded-lg">
                    <h2 class="text-2xl font-bold text-yellow-700 mb-4">Revenue Streams</h2>
                    <div class="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                        <div class="bg-white p-6 rounded-xl shadow-lg border-t-4 border-green-500">
                            <div class="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mb-4">
                                <svg class="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1"></path>
                                </svg>
                            </div>
                            <h3 class="font-bold text-gray-800 mb-2">Ads from Beauty Brands</h3>
                            <p class="text-gray-600 text-sm">Targeted advertising revenue from beauty brands</p>
                        </div>
                        
                        <div class="bg-white p-6 rounded-xl shadow-lg border-t-4 border-blue-500">
                            <div class="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-4">
                                <svg class="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z"></path>
                                </svg>
                            </div>
                            <h3 class="font-bold text-gray-800 mb-2">Commission on Sales</h3>
                            <p class="text-gray-600 text-sm">Commission on product sales through platform</p>
                        </div>
                        
                        <div class="bg-white p-6 rounded-xl shadow-lg border-t-4 border-purple-500">
                            <div class="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mb-4">
                                <svg class="w-6 h-6 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                                </svg>
                            </div>
                            <h3 class="font-bold text-gray-800 mb-2">Premium Subscriptions</h3>
                            <p class="text-gray-600 text-sm">Advanced AI analysis & unlimited AR try-ons</p>
                        </div>
                        
                        <div class="bg-white p-6 rounded-xl shadow-lg border-t-4 border-teal-500">
                            <div class="w-12 h-12 bg-teal-100 rounded-lg flex items-center justify-center mb-4">
                                <svg class="w-6 h-6 text-teal-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4"></path>
                                </svg>
                            </div>
                            <h3 class="font-bold text-gray-800 mb-2">Tester Program Revenue</h3>
                            <p class="text-gray-600 text-sm">Revenue from tester ordering system</p>
                        </div>
                    </div>
                </div>
                
                <div class="grid md:grid-cols-2 gap-8">
                    <div class="bg-green-50 border-l-4 border-green-500 p-6 rounded-lg">
                        <h2 class="text-2xl font-bold text-green-700 mb-4">Pricing Models</h2>
                        <div class="space-y-4">
                            <div class="bg-white p-4 rounded-lg shadow-sm">
                                <h3 class="font-semibold text-green-600 mb-2">Free Tier</h3>
                                <p class="text-gray-600 text-sm">Limited try-ons & suggestions to attract users</p>
                            </div>
                            <div class="bg-white p-4 rounded-lg shadow-sm">
                                <h3 class="font-semibold text-green-600 mb-2">Paid Tier</h3>
                                <p class="text-gray-600 text-sm">₹199/month or ₹1,999/year for advanced features</p>
                            </div>
                            <div class="bg-white p-4 rounded-lg shadow-sm">
                                <h3 class="font-semibold text-green-600 mb-2">Featured Listings</h3>
                                <p class="text-gray-600 text-sm">Premium placement for beauty brands</p>
                            </div>
                        </div>
                    </div>
                    
                    <div class="bg-blue-50 border-l-4 border-blue-500 p-6 rounded-lg">
                        <h2 class="text-2xl font-bold text-blue-700 mb-4">Additional Revenue</h2>
                        <div class="space-y-4">
                            <div class="bg-white p-4 rounded-lg shadow-sm">
                                <h3 class="font-semibold text-blue-600 mb-2">Featured Listings</h3>
                                <p class="text-gray-600 text-sm">Premium placement for beauty brands</p>
                            </div>
                            <div class="bg-white p-4 rounded-lg shadow-sm">
                                <h3 class="font-semibold text-blue-600 mb-2">Value-Added Services</h3>
                                <p class="text-gray-600 text-sm">Premium support, advanced analytics, custom integrations</p>
                            </div>
                            <div class="bg-white p-4 rounded-lg shadow-sm">
                                <h3 class="font-semibold text-blue-600 mb-2">Partnership Revenue</h3>
                                <p class="text-gray-600 text-sm">Revenue sharing with beauty brands and professionals</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        `
    },
    
    marketing: {
        title: "Marketing & Sales Strategy",
        content: `
            <div class="space-y-8">
                <div class="bg-pink-50 border-l-4 border-pink-500 p-6 rounded-lg">
                    <h2 class="text-2xl font-bold text-pink-700 mb-4">Digital Marketing</h2>
                    <div class="grid md:grid-cols-2 gap-6">
                        <div class="bg-white p-6 rounded-xl shadow-lg">
                            <div class="w-12 h-12 bg-pink-100 rounded-lg flex items-center justify-center mb-4">
                                <svg class="w-6 h-6 text-pink-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path>
                                </svg>
                            </div>
                            <h3 class="font-bold text-gray-800 mb-3">SEO Strategy</h3>
                            <ul class="space-y-2 text-gray-600 text-sm">
                                <li>• "Beauty product finder India"</li>
                                <li>• "Virtual makeup try-on"</li>
                                <li>• "Skincare recommendations"</li>
                                <li>• "Beauty product matching"</li>
                                <li>• Local SEO optimization</li>
                            </ul>
                        </div>
                        
                        <div class="bg-white p-6 rounded-xl shadow-lg">
                            <div class="w-12 h-12 bg-pink-100 rounded-lg flex items-center justify-center mb-4">
                                <svg class="w-6 h-6 text-pink-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M7 4V2a1 1 0 011-1h8a1 1 0 011 1v2m-9 0h10m-9 0V3a1 1 0 011-1h6a1 1 0 011 1v1M7 4l1 16h8l1-16M7 4h10"></path>
                                </svg>
                            </div>
                            <h3 class="font-bold text-gray-800 mb-3">Social Media Marketing</h3>
                            <ul class="space-y-2 text-gray-600 text-sm">
                                <li>• Instagram beauty trends</li>
                                <li>• TikTok beauty challenges</li>
                                <li>• YouTube tutorials & demos</li>
                                <li>• Beauty influencer partnerships</li>
                                <li>• User-generated content</li>
                            </ul>
                        </div>
                        
                        <div class="bg-white p-6 rounded-xl shadow-lg">
                            <div class="w-12 h-12 bg-pink-100 rounded-lg flex items-center justify-center mb-4">
                                <svg class="w-6 h-6 text-pink-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 15l-2 5L9 9l11 4-5 2zm0 0l5 5M7.188 2.239l.777 2.897M5.136 7.965l-2.898-.777M13.95 4.05l-2.122 2.122m-5.657 5.656l-2.12 2.122"></path>
                                </svg>
                            </div>
                            <h3 class="font-bold text-gray-800 mb-3">Google Ads</h3>
                            <ul class="space-y-2 text-gray-600 text-sm">
                                <li>• Targeted beauty keyword campaigns</li>
                                <li>• Location-based advertising</li>
                                <li>• Remarketing to beauty enthusiasts</li>
                                <li>• YouTube beauty video ads</li>
                                <li>• Shopping ads for beauty products</li>
                            </ul>
                        </div>
                        
                        <div class="bg-white p-6 rounded-xl shadow-lg">
                            <div class="w-12 h-12 bg-pink-100 rounded-lg flex items-center justify-center mb-4">
                                <svg class="w-6 h-6 text-pink-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z"></path>
                                </svg>
                            </div>
                            <h3 class="font-bold text-gray-800 mb-3">Content Marketing</h3>
                            <ul class="space-y-2 text-gray-600 text-sm">
                                <li>• "Beauty tips & tutorials" blog posts</li>
                                <li>• "Skincare routines" guides</li>
                                <li>• Case studies & success stories</li>
                                <li>• How-to beauty guides</li>
                                <li>• Beauty trend analysis</li>
                            </ul>
                        </div>
                    </div>
                </div>
                
                <div class="bg-indigo-50 border-l-4 border-indigo-500 p-6 rounded-lg">
                    <h2 class="text-2xl font-bold text-indigo-700 mb-4">Partnerships</h2>
                    <div class="grid md:grid-cols-3 gap-6">
                        <div class="bg-white p-6 rounded-xl shadow-lg">
                            <h3 class="font-bold text-gray-800 mb-3">Beauty Brand Collaborations</h3>
                            <ul class="space-y-2 text-gray-600 text-sm">
                                <li>• Top beauty brands partnerships</li>
                                <li>• Exclusive product listings</li>
                                <li>• Co-marketing campaigns</li>
                                <li>• Revenue sharing agreements</li>
                            </ul>
                        </div>
                        
                        <div class="bg-white p-6 rounded-xl shadow-lg">
                            <h3 class="font-bold text-gray-800 mb-3">Salon Cross-Promotions</h3>
                            <ul class="space-y-2 text-gray-600 text-sm">
                                <li>• Tie-ups with salons</li>
                                <li>• Cross-promotion campaigns</li>
                                <li>• Referral programs</li>
                                <li>• Joint marketing events</li>
                            </ul>
                        </div>
                        
                        <div class="bg-white p-6 rounded-xl shadow-lg">
                            <h3 class="font-bold text-gray-800 mb-3">Influencer Partnerships</h3>
                            <ul class="space-y-2 text-gray-600 text-sm">
                                <li>• Beauty bloggers & YouTubers</li>
                                <li>• Social media influencers</li>
                                <li>• Content creator collaborations</li>
                                <li>• Brand ambassador programs</li>
                            </ul>
                        </div>
                    </div>
                </div>
                
                <div class="bg-teal-50 border-l-4 border-teal-500 p-6 rounded-lg">
                    <h2 class="text-2xl font-bold text-teal-700 mb-4">Referral Programs</h2>
                    <div class="grid md:grid-cols-2 gap-6">
                        <div class="bg-white p-6 rounded-xl shadow-lg">
                            <h3 class="font-bold text-gray-800 mb-3">"Refer & Earn" Program</h3>
                            <div class="space-y-3">
                                <div class="flex items-center space-x-3">
                                    <div class="w-2 h-2 bg-teal-500 rounded-full"></div>
                                    <span class="text-gray-700">Coupons for successful referrals</span>
                                </div>
                                <div class="flex items-center space-x-3">
                                    <div class="w-2 h-2 bg-teal-500 rounded-full"></div>
                                    <span class="text-gray-700">Tester rewards for referrals</span>
                                </div>
                                <div class="flex items-center space-x-3">
                                    <div class="w-2 h-2 bg-teal-500 rounded-full"></div>
                                    <span class="text-gray-700">Tiered rewards system</span>
                                </div>
                            </div>
                        </div>
                        
                        <div class="bg-white p-6 rounded-xl shadow-lg">
                            <h3 class="font-bold text-gray-800 mb-3">User-Generated Content</h3>
                            <div class="space-y-3">
                                <div class="flex items-center space-x-3">
                                    <div class="w-2 h-2 bg-teal-500 rounded-full"></div>
                                    <span class="text-gray-700">Before/after beauty transformations</span>
                                </div>
                                <div class="flex items-center space-x-3">
                                    <div class="w-2 h-2 bg-teal-500 rounded-full"></div>
                                    <span class="text-gray-700">Product review videos</span>
                                </div>
                                <div class="flex items-center space-x-3">
                                    <div class="w-2 h-2 bg-teal-500 rounded-full"></div>
                                    <span class="text-gray-700">Social media challenges</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                
                <div class="bg-orange-50 border-l-4 border-orange-500 p-6 rounded-lg">
                    <h2 class="text-2xl font-bold text-orange-700 mb-4">PR & Influencer Marketing</h2>
                    <div class="grid md:grid-cols-2 gap-6">
                        <div class="bg-white p-6 rounded-xl shadow-lg">
                            <h3 class="font-bold text-gray-800 mb-3">Beauty Community Events</h3>
                            <ul class="space-y-2 text-gray-600 text-sm">
                                <li>• Beauty blogger meetups</li>
                                <li>• Makeup artist collaborations</li>
                                <li>• Beauty industry conferences</li>
                                <li>• Local beauty communities</li>
                            </ul>
                        </div>
                        
                        <div class="bg-white p-6 rounded-xl shadow-lg">
                            <h3 class="font-bold text-gray-800 mb-3">Industry Publications</h3>
                            <ul class="space-y-2 text-gray-600 text-sm">
                                <li>• Fashion & beauty magazines</li>
                                <li>• Beauty technology blogs</li>
                                <li>• Startup ecosystem features</li>
                                <li>• Local newspaper coverage</li>
                            </ul>
                        </div>
                    </div>
                </div>
            </div>
        `
    },
    
    competitive: {
        title: "Competitive Analysis & Differentiation",
        content: `
            <div class="space-y-8">
                <div class="bg-indigo-50 border-l-4 border-indigo-500 p-6 rounded-lg">
                    <h2 class="text-2xl font-bold text-indigo-700 mb-4">Global Competitors</h2>
                    <div class="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
                        <div class="bg-white p-4 rounded-lg shadow-sm border-t-2 border-indigo-400">
                            <h3 class="font-semibold text-indigo-600 mb-2">YouCam Makeup</h3>
                            <p class="text-gray-600 text-sm">AR beauty try-on platform</p>
                        </div>
                        <div class="bg-white p-4 rounded-lg shadow-sm border-t-2 border-indigo-400">
                            <h3 class="font-semibold text-indigo-600 mb-2">Sephora Virtual Artist</h3>
                            <p class="text-gray-600 text-sm">Beauty retailer AR platform</p>
                        </div>
                        <div class="bg-white p-4 rounded-lg shadow-sm border-t-2 border-indigo-400">
                            <h3 class="font-semibold text-indigo-600 mb-2">ModiFace</h3>
                            <p class="text-gray-600 text-sm">AI-powered beauty technology</p>
                        </div>
                        <div class="bg-white p-4 rounded-lg shadow-sm border-t-2 border-indigo-400">
                            <h3 class="font-semibold text-indigo-600 mb-2">Perfect Corp</h3>
                            <p class="text-gray-600 text-sm">Beauty tech solutions</p>
                        </div>
                        <div class="bg-white p-4 rounded-lg shadow-sm border-t-2 border-indigo-400">
                            <h3 class="font-semibold text-indigo-600 mb-2">L'Oréal AR</h3>
                            <p class="text-gray-600 text-sm">Beauty brand AR platform</p>
                        </div>
                        <div class="bg-white p-4 rounded-lg shadow-sm border-t-2 border-indigo-400">
                            <h3 class="font-semibold text-indigo-600 mb-2">BeautyPlus</h3>
                            <p class="text-gray-600 text-sm">Beauty enhancement app</p>
                        </div>
                        <div class="bg-white p-4 rounded-lg shadow-sm border-t-2 border-indigo-400">
                            <h3 class="font-semibold text-indigo-600 mb-2">BeautyCam</h3>
                            <p class="text-gray-600 text-sm">Beauty camera app</p>
                        </div>
                        <div class="bg-white p-4 rounded-lg shadow-sm border-t-2 border-indigo-400">
                            <h3 class="font-semibold text-indigo-600 mb-2">BeautyAI</h3>
                            <p class="text-gray-600 text-sm">AI beauty analysis</p>
                        </div>
                    </div>
                </div>
                
                <div class="bg-yellow-50 border-l-4 border-yellow-500 p-6 rounded-lg">
                    <h2 class="text-2xl font-bold text-yellow-700 mb-4">Local Indian Competitors</h2>
                    <div class="grid md:grid-cols-2 gap-4">
                        <div class="bg-white p-4 rounded-lg shadow-sm">
                            <h3 class="font-semibold text-yellow-600 mb-2">Nykaa</h3>
                            <p class="text-gray-600 text-sm">Beauty e-commerce platform with some AR features</p>
                        </div>
                        <div class="bg-white p-4 rounded-lg shadow-sm">
                            <h3 class="font-semibold text-yellow-600 mb-2">Purplle</h3>
                            <p class="text-gray-600 text-sm">Beauty and personal care marketplace</p>
                        </div>
                        <div class="bg-white p-4 rounded-lg shadow-sm">
                            <h3 class="font-semibold text-yellow-600 mb-2">MyGlamm</h3>
                            <p class="text-gray-600 text-sm">Beauty brand with digital platform</p>
                        </div>
                        <div class="bg-white p-4 rounded-lg shadow-sm">
                            <h3 class="font-semibold text-yellow-600 mb-2">Sugar Cosmetics</h3>
                            <p class="text-gray-600 text-sm">Digital-first beauty brand</p>
                        </div>
                    </div>
                </div>
                
                <div class="bg-green-50 border-l-4 border-green-500 p-6 rounded-lg">
                    <h2 class="text-2xl font-bold text-green-700 mb-4">Differentiation Strategy</h2>
                    <div class="space-y-6">
                        <div class="bg-white p-6 rounded-xl shadow-lg">
                            <div class="flex items-start space-x-4">
                                <div class="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center flex-shrink-0">
                                    <svg class="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"></path>
                                    </svg>
                                </div>
                                <div>
                                    <h3 class="font-bold text-gray-800 mb-2">Integrated AI + AR + Tester System</h3>
                                    <p class="text-gray-600">Combines AI-powered recommendations, AR try-on technology, and affordable tester program in one platform</p>
                                </div>
                            </div>
                        </div>
                        
                        <div class="bg-white p-6 rounded-xl shadow-lg">
                            <div class="flex items-start space-x-4">
                                <div class="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center flex-shrink-0">
                                    <svg class="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"></path>
                                    </svg>
                                </div>
                                <div>
                                    <h3 class="font-bold text-gray-800 mb-2">Family Profiles for Multi-User Households</h3>
                                    <p class="text-gray-600">Unique feature allowing multiple family members to track their beauty and skincare needs separately</p>
                                </div>
                            </div>
                        </div>
                        
                        <div class="bg-white p-6 rounded-xl shadow-lg">
                            <div class="flex items-start space-x-4">
                                <div class="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center flex-shrink-0">
                                    <svg class="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1"></path>
                                    </svg>
                                </div>
                                <div>
                                    <h3 class="font-bold text-gray-800 mb-2">Auto-Order & Smart Reminders</h3>
                                    <p class="text-gray-600">AI predicts when products will run out and automatically suggests reorders with smart reminder system</p>
                                </div>
                            </div>
                        </div>
                        
                        <div class="bg-white p-6 rounded-xl shadow-lg">
                            <div class="flex items-start space-x-4">
                                <div class="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center flex-shrink-0">
                                    <svg class="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 10V3L4 14h7v7l9-11h-7z"></path>
                                    </svg>
                                </div>
                                <div>
                                    <h3 class="font-bold text-gray-800 mb-2">Brand Filtering & Exclusions</h3>
                                    <p class="text-gray-600">Advanced filtering system allowing users to include or exclude specific brands based on preferences</p>
                                </div>
                            </div>
                        </div>
                        
                        <div class="bg-white p-6 rounded-xl shadow-lg">
                            <div class="flex items-start space-x-4">
                                <div class="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center flex-shrink-0">
                                    <svg class="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M18.364 5.636l-3.536 3.536m0 5.656l3.536 3.536M9.172 9.172L5.636 5.636m3.536 9.192L5.636 18.364M12 2.25a9.75 9.75 0 109.75 9.75 9.75 9.75 0 00-9.75-9.75z"></path>
                                    </svg>
                                </div>
                                <div>
                                    <h3 class="font-bold text-gray-800 mb-2">Affordable Tester Program for Indian Market</h3>
                                    <p class="text-gray-600">₹5 tester program specifically designed for price-conscious Indian consumers</p>
                                </div>
                            </div>
                        </div>
                        
                        <div class="bg-white p-6 rounded-xl shadow-lg">
                            <div class="flex items-start space-x-4">
                                <div class="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center flex-shrink-0">
                                    <svg class="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 8h2a2 2 0 012 2v6a2 2 0 01-2 2h-2v4l-4-4H9a1.994 1.994 0 01-1.414-.586m0 0L11 14h4a2 2 0 002-2V6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2v4l.586-.586z"></path>
                                    </svg>
                                </div>
                                <div>
                                    <h3 class="font-bold text-gray-800 mb-2">Unified Platform for Beauty & Grooming</h3>
                                    <p class="text-gray-600">Single platform for product discovery, purchase, and service booking across all beauty and grooming categories</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        `
    },
    
    operations: {
        title: "Operations & Team",
        content: `
            <div class="space-y-8">
                <div class="bg-teal-50 border-l-4 border-teal-500 p-6 rounded-lg">
                    <h2 class="text-2xl font-bold text-teal-700 mb-4">Development Team</h2>
                    <div class="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                        <div class="bg-white p-6 rounded-xl shadow-lg">
                            <div class="w-12 h-12 bg-teal-100 rounded-lg flex items-center justify-center mb-4">
                                <svg class="w-6 h-6 text-teal-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path>
                                </svg>
                            </div>
                            <h3 class="font-bold text-gray-800 mb-3">Frontend Developers</h3>
                            <ul class="space-y-2 text-gray-600 text-sm">
                                <li>• React/Next.js expertise</li>
                                <li>• Mobile-responsive design</li>
                                <li>• User experience optimization</li>
                                <li>• Cross-browser compatibility</li>
                            </ul>
                        </div>
                        
                        <div class="bg-white p-6 rounded-xl shadow-lg">
                            <div class="w-12 h-12 bg-teal-100 rounded-lg flex items-center justify-center mb-4">
                                <svg class="w-6 h-6 text-teal-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 12h14M5 12a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v4a2 2 0 01-2 2M5 12a2 2 0 00-2 2v4a2 2 0 002 2h14a2 2 0 002-2v-4a2 2 0 00-2-2m-2-4h.01M17 16h.01"></path>
                                </svg>
                            </div>
                            <h3 class="font-bold text-gray-800 mb-3">Backend Developers</h3>
                            <ul class="space-y-2 text-gray-600 text-sm">
                                <li>• Node.js/Python expertise</li>
                                <li>• Database design & optimization</li>
                                <li>• API development & integration</li>
                                <li>• Cloud infrastructure management</li>
                            </ul>
                        </div>
                        
                        <div class="bg-white p-6 rounded-xl shadow-lg">
                            <div class="w-12 h-12 bg-teal-100 rounded-lg flex items-center justify-center mb-4">
                                <svg class="w-6 h-6 text-teal-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"></path>
                                </svg>
                            </div>
                            <h3 class="font-bold text-gray-800 mb-3">AI/ML Developers</h3>
                            <ul class="space-y-2 text-gray-600 text-sm">
                                <li>• Machine learning expertise</li>
                                <li>• Computer vision for skin analysis</li>
                                <li>• Recommendation algorithms</li>
                                <li>• Natural language processing</li>
                            </ul>
                        </div>
                        
                        <div class="bg-white p-6 rounded-xl shadow-lg">
                            <div class="w-12 h-12 bg-teal-100 rounded-lg flex items-center justify-center mb-4">
                                <svg class="w-6 h-6 text-teal-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z"></path>
                                </svg>
                            </div>
                            <h3 class="font-bold text-gray-800 mb-3">AR Developers</h3>
                            <ul class="space-y-2 text-gray-600 text-sm">
                                <li>• AR SDK integration</li>
                                <li>• 3D modeling & rendering</li>
                                <li>• Real-time tracking</li>
                                <li>• Mobile AR optimization</li>
                            </ul>
                        </div>
                        
                        <div class="bg-white p-6 rounded-xl shadow-lg">
                            <div class="w-12 h-12 bg-teal-100 rounded-lg flex items-center justify-center mb-4">
                                <svg class="w-6 h-6 text-teal-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z"></path>
                                </svg>
                            </div>
                            <h3 class="font-bold text-gray-800 mb-3">UI/UX Designer</h3>
                            <ul class="space-y-2 text-gray-600 text-sm">
                                <li>• User research & personas</li>
                                <li>• Wireframing & prototyping</li>
                                <li>• Visual design & branding</li>
                                <li>• Usability testing</li>
                            </ul>
                        </div>
                    </div>
                </div>
                
                <div class="bg-pink-50 border-l-4 border-pink-500 p-6 rounded-lg">
                    <h2 class="text-2xl font-bold text-pink-700 mb-4">Marketing & Influencer Outreach Team</h2>
                    <div class="grid md:grid-cols-2 gap-6">
                        <div class="bg-white p-6 rounded-xl shadow-lg">
                            <h3 class="font-bold text-gray-800 mb-3">Marketing Team</h3>
                            <div class="space-y-3">
                                <div class="flex items-center space-x-3">
                                    <div class="w-2 h-2 bg-pink-500 rounded-full"></div>
                                    <span class="text-gray-700">Digital Marketing Specialists</span>
                                </div>
                                <div class="flex items-center space-x-3">
                                    <div class="w-2 h-2 bg-pink-500 rounded-full"></div>
                                    <span class="text-gray-700">Content Marketing Writers</span>
                                </div>
                                <div class="flex items-center space-x-3">
                                    <div class="w-2 h-2 bg-pink-500 rounded-full"></div>
                                    <span class="text-gray-700">Social Media Managers</span>
                                </div>
                                <div class="flex items-center space-x-3">
                                    <div class="w-2 h-2 bg-pink-500 rounded-full"></div>
                                    <span class="text-gray-700">SEO/SEM Specialists</span>
                                </div>
                            </div>
                        </div>
                        
                        <div class="bg-white p-6 rounded-xl shadow-lg">
                            <h3 class="font-bold text-gray-800 mb-3">Influencer Outreach</h3>
                            <div class="space-y-3">
                                <div class="flex items-center space-x-3">
                                    <div class="w-2 h-2 bg-pink-500 rounded-full"></div>
                                    <span class="text-gray-700">Beauty Influencer Relations</span>
                                </div>
                                <div class="flex items-center space-x-3">
                                    <div class="w-2 h-2 bg-pink-500 rounded-full"></div>
                                    <span class="text-gray-700">Brand Partnership Managers</span>
                                </div>
                                <div class="flex items-center space-x-3">
                                    <div class="w-2 h-2 bg-pink-500 rounded-full"></div>
                                    <span class="text-gray-700">Content Creator Collaborations</span>
                                </div>
                                <div class="flex items-center space-x-3">
                                    <div class="w-2 h-2 bg-pink-500 rounded-full"></div>
                                    <span class="text-gray-700">Community Managers</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                
                <div class="bg-blue-50 border-l-4 border-blue-500 p-6 rounded-lg">
                    <h2 class="text-2xl font-bold text-blue-700 mb-4">Customer Support Team</h2>
                    <div class="grid md:grid-cols-3 gap-6">
                        <div class="bg-white p-6 rounded-xl shadow-lg">
                            <h3 class="font-bold text-gray-800 mb-3">Support Channels</h3>
                            <ul class="space-y-2 text-gray-600 text-sm">
                                <li>• Live chat support</li>
                                <li>• Phone support (multi-lingual)</li>
                                <li>• Email ticket system</li>
                                <li>• WhatsApp business support</li>
                                <li>• Video call assistance</li>
                            </ul>
                        </div>
                        
                        <div class="bg-white p-6 rounded-xl shadow-lg">
                            <h3 class="font-bold text-gray-800 mb-3">Beauty Expertise</h3>
                            <ul class="space-y-2 text-gray-600 text-sm">
                                <li>• Skincare consultation support</li>
                                <li>• Product recommendation assistance</li>
                                <li>• AR try-on troubleshooting</li>
                                <li>• Beauty trend guidance</li>
                            </ul>
                        </div>
                        
                        <div class="bg-white p-6 rounded-xl shadow-lg">
                            <h3 class="font-bold text-gray-800 mb-3">Response Targets</h3>
                            <ul class="space-y-2 text-gray-600 text-sm">
                                <li>• Live chat: < 2 minutes</li>
                                <li>• Email: < 4 hours</li>
                                <li>• Phone: < 30 seconds</li>
                                <li>• Critical issues: < 1 hour</li>
                            </ul>
                        </div>
                    </div>
                </div>
                
                <div class="bg-green-50 border-l-4 border-green-500 p-6 rounded-lg">
                    <h2 class="text-2xl font-bold text-green-700 mb-4">Logistics & Tester Fulfillment Team</h2>
                    <div class="grid md:grid-cols-2 gap-6">
                        <div class="bg-white p-6 rounded-xl shadow-lg">
                            <h3 class="font-bold text-gray-800 mb-3">Tester Program Management</h3>
                            <ul class="space-y-2 text-gray-600 text-sm">
                                <li>• Tester inventory management</li>
                                <li>• Order processing & fulfillment</li>
                                <li>• Quality control & safety checks</li>
                                <li>• Shipping & delivery coordination</li>
                                <li>• Return & exchange handling</li>
                            </ul>
                        </div>
                        
                        <div class="bg-white p-6 rounded-xl shadow-lg">
                            <h3 class="font-bold text-gray-800 mb-3">Supply Chain Operations</h3>
                            <ul class="space-y-2 text-gray-600 text-sm">
                                <li>• Vendor relationship management</li>
                                <li>• Product sourcing & procurement</li>
                                <li>• Warehouse management</li>
                                <li>• Inventory tracking & optimization</li>
                                <li>• Cost control & efficiency</li>
                            </ul>
                        </div>
                    </div>
                </div>
                
                <div class="bg-purple-50 border-l-4 border-purple-500 p-6 rounded-lg">
                    <h2 class="text-2xl font-bold text-purple-700 mb-4">Legal & Compliance</h2>
                    <div class="grid md:grid-cols-2 gap-6">
                        <div class="bg-white p-6 rounded-xl shadow-lg">
                            <h3 class="font-bold text-gray-800 mb-3">Data Privacy & Security</h3>
                            <ul class="space-y-2 text-gray-600 text-sm">
                                <li>• GDPR compliance (global customers)</li>
                                <li>• Indian IT Act compliance</li>
                                <li>• Data encryption & security</li>
                                <li>• Regular security audits</li>
                                <li>• Privacy policy management</li>
                            </ul>
                        </div>
                        
                        <div class="bg-white p-6 rounded-xl shadow-lg">
                            <h3 class="font-bold text-gray-800 mb-3">Product Safety & Compliance</h3>
                            <ul class="space-y-2 text-gray-600 text-sm">
                                <li>• Beauty product safety regulations</li>
                                <li>• Cosmetic ingredient compliance</li>
                                <li>• Tester program safety standards</li>
                                <li>• Intellectual property protection</li>
                                <li>• Employment law compliance</li>
                            </ul>
                        </div>
                    </div>
                </div>
            </div>
        `
    },
    
    financials: {
        title: "Financials & Funding",
        content: `
            <div class="space-y-8">
                <div class="bg-red-50 border-l-4 border-red-500 p-6 rounded-lg">
                    <h2 class="text-2xl font-bold text-red-700 mb-4">Startup Costs</h2>
                    <div class="grid md:grid-cols-2 gap-6">
                        <div class="bg-white p-6 rounded-xl shadow-lg">
                            <h3 class="font-bold text-gray-800 mb-4">Development Costs</h3>
                            <div class="space-y-3">
                                <div class="flex justify-between items-center">
                                    <span class="text-gray-600">Development Team (6 months)</span>
                                    <span class="font-semibold text-red-600">₹35,00,000</span>
                                </div>
                                <div class="flex justify-between items-center">
                                    <span class="text-gray-600">AI/ML Development</span>
                                    <span class="font-semibold text-red-600">₹8,00,000</span>
                                </div>
                                <div class="flex justify-between items-center">
                                    <span class="text-gray-600">AR Technology Integration</span>
                                    <span class="font-semibold text-red-600">₹5,00,000</span>
                                </div>
                                <div class="flex justify-between items-center">
                                    <span class="text-gray-600">UI/UX Design</span>
                                    <span class="font-semibold text-red-600">₹5,00,000</span>
                                </div>
                                <hr class="border-gray-200">
                                <div class="flex justify-between items-center font-bold">
                                    <span class="text-gray-800">Development Subtotal</span>
                                    <span class="text-red-600">₹53,00,000</span>
                                </div>
                            </div>
                        </div>
                        
                        <div class="bg-white p-6 rounded-xl shadow-lg">
                            <h3 class="font-bold text-gray-800 mb-4">Operational Costs</h3>
                            <div class="space-y-3">
                                <div class="flex justify-between items-center">
                                    <span class="text-gray-600">Marketing & Advertising</span>
                                    <span class="font-semibold text-red-600">₹20,00,000</span>
                                </div>
                                <div class="flex justify-between items-center">
                                    <span class="text-gray-600">Legal & Compliance</span>
                                    <span class="font-semibold text-red-600">₹3,00,000</span>
                                </div>
                                <div class="flex justify-between items-center">
                                    <span class="text-gray-600">Infrastructure & Hosting</span>
                                    <span class="font-semibold text-red-600">₹4,00,000</span>
                                </div>
                                <div class="flex justify-between items-center">
                                    <span class="text-gray-600">Office Setup & Equipment</span>
                                    <span class="font-semibold text-red-600">₹5,00,000</span>
                                </div>
                                <hr class="border-gray-200">
                                <div class="flex justify-between items-center font-bold">
                                    <span class="text-gray-800">Operational Subtotal</span>
                                    <span class="text-red-600">₹32,00,000</span>
                                </div>
                            </div>
                        </div>
                    </div>
                    
                    <div class="bg-white p-6 rounded-xl shadow-lg mt-6">
                        <div class="text-center">
                            <h3 class="text-xl font-bold text-gray-800 mb-2">Total Startup Investment</h3>
                            <p class="text-4xl font-bold text-red-600">₹85,00,000</p>
                            <p class="text-gray-500 mt-2">Approximately $102,000 USD</p>
                        </div>
                    </div>
                </div>
                
                <div class="bg-green-50 border-l-4 border-green-500 p-6 rounded-lg">
                    <h2 class="text-2xl font-bold text-green-700 mb-4">Revenue Projections</h2>
                    <div class="overflow-x-auto">
                        <table class="w-full bg-white rounded-xl shadow-lg">
                            <thead class="bg-green-100">
                                <tr>
                                    <th class="px-6 py-3 text-left text-green-700 font-semibold">Year</th>
                                    <th class="px-6 py-3 text-left text-green-700 font-semibold">Users</th>
                                    <th class="px-6 py-3 text-left text-green-700 font-semibold">Monthly Revenue</th>
                                    <th class="px-6 py-3 text-left text-green-700 font-semibold">Annual Revenue</th>
                                    <th class="px-6 py-3 text-left text-green-700 font-semibold">Growth Rate</th>
                                </tr>
                            </thead>
                            <tbody class="divide-y divide-gray-200">
                                <tr>
                                    <td class="px-6 py-4 font-medium text-gray-800">Year 1</td>
                                    <td class="px-6 py-4 text-gray-600">10,000</td>
                                    <td class="px-6 py-4 text-green-600 font-semibold">₹5,00,000</td>
                                    <td class="px-6 py-4 text-green-600 font-semibold">₹60,00,000</td>
                                    <td class="px-6 py-4 text-gray-600">-</td>
                                </tr>
                                <tr>
                                    <td class="px-6 py-4 font-medium text-gray-800">Year 2</td>
                                    <td class="px-6 py-4 text-gray-600">50,000</td>
                                    <td class="px-6 py-4 text-green-600 font-semibold">₹25,00,000</td>
                                    <td class="px-6 py-4 text-green-600 font-semibold">₹3,00,00,000</td>
                                    <td class="px-6 py-4 text-green-600">400%</td>
                                </tr>
                                <tr>
                                    <td class="px-6 py-4 font-medium text-gray-800">Year 3</td>
                                    <td class="px-6 py-4 text-gray-600">150,000</td>
                                    <td class="px-6 py-4 text-green-600 font-semibold">₹75,00,000</td>
                                    <td class="px-6 py-4 text-green-600 font-semibold">₹9,00,00,000</td>
                                    <td class="px-6 py-4 text-green-600">200%</td>
                                </tr>
                                <tr>
                                    <td class="px-6 py-4 font-medium text-gray-800">Year 4</td>
                                    <td class="px-6 py-4 text-gray-600">300,000</td>
                                    <td class="px-6 py-4 text-green-600 font-semibold">₹1,50,00,000</td>
                                    <td class="px-6 py-4 text-green-600 font-semibold">₹18,00,00,000</td>
                                    <td class="px-6 py-4 text-green-600">100%</td>
                                </tr>
                                <tr>
                                    <td class="px-6 py-4 font-medium text-gray-800">Year 5</td>
                                    <td class="px-6 py-4 text-gray-600">500,000</td>
                                    <td class="px-6 py-4 text-green-600 font-semibold">₹2,50,00,000</td>
                                    <td class="px-6 py-4 text-green-600 font-semibold">₹30,00,00,000</td>
                                    <td class="px-6 py-4 text-green-600">67%</td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                </div>
                
                <div class="bg-blue-50 border-l-4 border-blue-500 p-6 rounded-lg">
                    <h2 class="text-2xl font-bold text-blue-700 mb-4">Funding Sources</h2>
                    <div class="grid md:grid-cols-2 gap-6">
                        <div class="space-y-4">
                            <div class="bg-white p-6 rounded-xl shadow-lg">
                                <h3 class="font-bold text-gray-800 mb-3">Bootstrap Phase</h3>
                                <div class="space-y-2">
                                    <div class="flex items-center space-x-3">
                                        <div class="w-2 h-2 bg-blue-500 rounded-full"></div>
                                        <span class="text-gray-700">Personal savings: ₹10,00,000</span>
                                    </div>
                                    <div class="flex items-center space-x-3">
                                        <div class="w-2 h-2 bg-blue-500 rounded-full"></div>
                                        <span class="text-gray-700">Family & friends: ₹15,00,000</span>
                                    </div>
                                    <div class="flex items-center space-x-3">
                                        <div class="w-2 h-2 bg-blue-500 rounded-full"></div>
                                        <span class="text-gray-700">Pre-orders & deposits: ₹5,00,000</span>
                                    </div>
                                </div>
                            </div>
                            
                            <div class="bg-white p-6 rounded-xl shadow-lg">
                                <h3 class="font-bold text-gray-800 mb-3">Angel Investment</h3>
                                <div class="space-y-2">
                                    <div class="flex items-center space-x-3">
                                        <div class="w-2 h-2 bg-blue-500 rounded-full"></div>
                                        <span class="text-gray-700">Target: ₹40,00,000</span>
                                    </div>
                                    <div class="flex items-center space-x-3">
                                        <div class="w-2 h-2 bg-blue-500 rounded-full"></div>
                                        <span class="text-gray-700">Equity: 15-20%</span>
                                    </div>
                                    <div class="flex items-center space-x-3">
                                        <div class="w-2 h-2 bg-blue-500 rounded-full"></div>
                                        <span class="text-gray-700">Use: MVP completion & marketing</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                        
                        <div class="space-y-4">
                            <div class="bg-white p-6 rounded-xl shadow-lg">
                                <h3 class="font-bold text-gray-800 mb-3">Seed Funding</h3>
                                <div class="space-y-2">
                                    <div class="flex items-center space-x-3">
                                        <div class="w-2 h-2 bg-blue-500 rounded-full"></div>
                                        <span class="text-gray-700">Target: ₹1,50,00,000</span>
                                    </div>
                                    <div class="flex items-center space-x-3">
                                        <div class="w-2 h-2 bg-blue-500 rounded-full"></div>
                                        <span class="text-gray-700">Equity: 20-25%</span>
                                    </div>
                                    <div class="flex items-center space-x-3">
                                        <div class="w-2 h-2 bg-blue-500 rounded-full"></div>
                                        <span class="text-gray-700">Use: Scale & team expansion</span>
                                    </div>
                                </div>
                            </div>
                            
                            <div class="bg-white p-6 rounded-xl shadow-lg">
                                <h3 class="font-bold text-gray-800 mb-3">Series A</h3>
                                <div class="space-y-2">
                                    <div class="flex items-center space-x-3">
                                        <div class="w-2 h-2 bg-blue-500 rounded-full"></div>
                                        <span class="text-gray-700">Target: ₹5,00,00,000</span>
                                    </div>
                                    <div class="flex items-center space-x-3">
                                        <div class="w-2 h-2 bg-blue-500 rounded-full"></div>
                                        <span class="text-gray-700">Equity: 15-20%</span>
                                    </div>
                                    <div class="flex items-center space-x-3">
                                        <div class="w-2 h-2 bg-blue-500 rounded-full"></div>
                                        <span class="text-gray-700">Use: Market expansion & new features</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                
                <div class="bg-yellow-50 border-l-4 border-yellow-500 p-6 rounded-lg">
                    <h2 class="text-2xl font-bold text-yellow-700 mb-4">Burn Rate & Runway</h2>
                    <div class="grid md:grid-cols-3 gap-6">
                        <div class="bg-white p-6 rounded-xl shadow-lg text-center">
                            <div class="w-16 h-16 bg-yellow-100 rounded-full flex items-center justify-center mx-auto mb-4">
                                <svg class="w-8 h-8 text-yellow-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1"></path>
                                </svg>
                            </div>
                            <h3 class="font-bold text-gray-800 mb-2">Monthly Burn Rate</h3>
                            <p class="text-2xl font-bold text-yellow-600">₹8,00,000</p>
                            <p class="text-gray-500 text-sm mt-1">Average for first 2 years</p>
                        </div>
                        
                        <div class="bg-white p-6 rounded-xl shadow-lg text-center">
                            <div class="w-16 h-16 bg-yellow-100 rounded-full flex items-center justify-center mx-auto mb-4">
                                <svg class="w-8 h-8 text-yellow-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                                </svg>
                            </div>
                            <h3 class="font-bold text-gray-800 mb-2">Current Runway</h3>
                            <p class="text-2xl font-bold text-yellow-600">18 months</p>
                            <p class="text-gray-500 text-sm mt-1">With initial funding</p>
                        </div>
                        
                        <div class="bg-white p-6 rounded-xl shadow-lg text-center">
                            <div class="w-16 h-16 bg-yellow-100 rounded-full flex items-center justify-center mx-auto mb-4">
                                <svg class="w-8 h-8 text-yellow-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6"></path>
                                </svg>
                            </div>
                            <h3 class="font-bold text-gray-800 mb-2">Break-even Point</h3>
                            <p class="text-2xl font-bold text-yellow-600">Month 24</p>
                            <p class="text-gray-500 text-sm mt-1">Projected timeline</p>
                        </div>
                    </div>
                </div>
            </div>
        `
    },
    
    future: {
        title: "Future Vision & Scalability",
        content: `
            <div class="space-y-8">
                <div class="bg-green-50 border-l-4 border-green-500 p-6 rounded-lg">
                    <h2 class="text-2xl font-bold text-green-700 mb-4">Market Expansion</h2>
                    <div class="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                        <div class="bg-white p-6 rounded-xl shadow-lg">
                            <div class="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mb-4">
                                <svg class="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"></path>
                                </svg>
                            </div>
                            <h3 class="font-bold text-gray-800 mb-3">Men's Grooming & Wellness</h3>
                            <p class="text-gray-600 text-sm">Expand to men's grooming and wellness with specialized features for beard care, skincare, and wellness tracking.</p>
                        </div>
                        
                        <div class="bg-white p-6 rounded-xl shadow-lg">
                            <div class="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mb-4">
                                <svg class="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path>
                                </svg>
                            </div>
                            <h3 class="font-bold text-gray-800 mb-3">In-App Marketplace</h3>
                            <p class="text-gray-600 text-sm">Integrated marketplace for salon/spa bookings with real-time availability, reviews, and seamless payment processing.</p>
                        </div>
                        
                        <div class="bg-white p-6 rounded-xl shadow-lg">
                            <div class="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mb-4">
                                <svg class="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                                </svg>
                            </div>
                            <h3 class="font-bold text-gray-800 mb-3">International Expansion</h3>
                            <p class="text-gray-600 text-sm">Starting with Southeast Asia markets, expanding globally with localized versions and regional partnerships.</p>
                        </div>
                    </div>
                </div>
                
                <div class="bg-purple-50 border-l-4 border-purple-500 p-6 rounded-lg">
                    <h2 class="text-2xl font-bold text-purple-700 mb-4">Smart Technology Integration</h2>
                    <div class="grid md:grid-cols-2 gap-6">
                        <div class="bg-white p-6 rounded-xl shadow-lg">
                            <h3 class="font-bold text-gray-800 mb-4">Smart Mirrors for Real-time Try-ons</h3>
                            <div class="space-y-4">
                                <div class="flex items-start space-x-3">
                                    <div class="w-8 h-8 bg-purple-100 rounded-lg flex items-center justify-center flex-shrink-0 mt-1">
                                        <svg class="w-4 h-4 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path>
                                        </svg>
                                    </div>
                                    <div>
                                        <h4 class="font-semibold text-gray-800">Interactive Smart Mirrors</h4>
                                        <p class="text-gray-600 text-sm">Real-time AR try-ons for makeup, hairstyles, and accessories with instant product recommendations</p>
                                    </div>
                                </div>
                                
                                <div class="flex items-start space-x-3">
                                    <div class="w-8 h-8 bg-purple-100 rounded-lg flex items-center justify-center flex-shrink-0 mt-1">
                                        <svg class="w-4 h-4 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z"></path>
                                        </svg>
                                    </div>
                                    <div>
                                        <h4 class="font-semibold text-gray-800">Virtual Styling Sessions</h4>
                                        <p class="text-gray-600 text-sm">Live virtual consultations with beauty experts through smart mirror technology</p>
                                    </div>
                                </div>
                                
                                <div class="flex items-start space-x-3">
                                    <div class="w-8 h-8 bg-purple-100 rounded-lg flex items-center justify-center flex-shrink-0 mt-1">
                                        <svg class="w-4 h-4 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z"></path>
                                        </svg>
                                    </div>
                                    <div>
                                        <h4 class="font-semibold text-gray-800">Gesture Control</h4>
                                        <p class="text-gray-600 text-sm">Touch-free navigation and product selection through hand gestures and voice commands</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                        
                        <div class="bg-white p-6 rounded-xl shadow-lg">
                            <h3 class="font-bold text-gray-800 mb-4">AI-Based Skin Tracking</h3>
                            <div class="space-y-4">
                                <div class="flex items-start space-x-3">
                                    <div class="w-8 h-8 bg-purple-100 rounded-lg flex items-center justify-center flex-shrink-0 mt-1">
                                        <svg class="w-4 h-4 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 10V3L4 14h7v7l9-11h-7z"></path>
                                        </svg>
                                    </div>
                                    <div>
                                        <h4 class="font-semibold text-gray-800">Periodic Progress Reports</h4>
                                        <p class="text-gray-600 text-sm">AI-generated skin analysis reports with tracking of improvements, concerns, and treatment effectiveness</p>
                                    </div>
                                </div>
                                
                                <div class="flex items-start space-x-3">
                                    <div class="w-8 h-8 bg-purple-100 rounded-lg flex items-center justify-center flex-shrink-0 mt-1">
                                        <svg class="w-4 h-4 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z"></path>
                                        </svg>
                                    </div>
                                    <div>
                                        <h4 class="font-semibold text-gray-800">Skin Condition Monitoring</h4>
                                        <p class="text-gray-600 text-sm">Continuous monitoring of skin texture, tone, hydration, and aging markers with trend analysis</p>
                                    </div>
                                </div>
                                
                                <div class="flex items-start space-x-3">
                                    <div class="w-8 h-8 bg-purple-100 rounded-lg flex items-center justify-center flex-shrink-0 mt-1">
                                        <svg class="w-4 h-4 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"></path>
                                        </svg>
                                    </div>
                                    <div>
                                        <h4 class="font-semibold text-gray-800">Personalized Treatment Plans</h4>
                                        <p class="text-gray-600 text-sm">AI-driven recommendations for skincare routines, products, and treatments based on progress tracking</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                
                <div class="bg-indigo-50 border-l-4 border-indigo-500 p-6 rounded-lg">
                    <h2 class="text-2xl font-bold text-indigo-700 mb-4">Advanced AI/ML Features</h2>
                    <div class="grid md:grid-cols-3 gap-6">
                        <div class="bg-white p-6 rounded-xl shadow-lg">
                            <div class="w-12 h-12 bg-indigo-100 rounded-lg flex items-center justify-center mb-4">
                                <svg class="w-6 h-6 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"></path>
                                </svg>
                            </div>
                            <h3 class="font-bold text-gray-800 mb-3">Predictive Analytics</h3>
                            <p class="text-gray-600 text-sm">AI-powered predictions for skin aging, product effectiveness, and personalized beauty trends.</p>
                        </div>
                        
                        <div class="bg-white p-6 rounded-xl shadow-lg">
                            <div class="w-12 h-12 bg-indigo-100 rounded-lg flex items-center justify-center mb-4">
                                <svg class="w-6 h-6 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"></path>
                                </svg>
                            </div>
                            <h3 class="font-bold text-gray-800 mb-3">Virtual Beauty Consultation</h3>
                            <p class="text-gray-600 text-sm">AI-powered virtual beauty advisors providing personalized recommendations and expert advice.</p>
                        </div>
                        
                        <div class="bg-white p-6 rounded-xl shadow-lg">
                            <div class="w-12 h-12 bg-indigo-100 rounded-lg flex items-center justify-center mb-4">
                                <svg class="w-6 h-6 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 8h2a2 2 0 012 2v6a2 2 0 01-2 2h-2v4l-4-4H9a1.994 1.994 0 01-1.414-.586m0 0L11 14h4a2 2 0 002-2V6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2v4l.586-.586z"></path>
                                </svg>
                            </div>
                            <h3 class="font-bold text-gray-800 mb-3">Smart Product Matching</h3>
                            <p class="text-gray-600 text-sm">Advanced algorithms for precise product matching based on skin type, concerns, and preferences.</p>
                        </div>
                        
                        <div class="bg-white p-6 rounded-xl shadow-lg">
                            <div class="w-12 h-12 bg-indigo-100 rounded-lg flex items-center justify-center mb-4">
                                <svg class="w-6 h-6 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                                </svg>
                            </div>
                            <h3 class="font-bold text-gray-800 mb-3">Real-time Skin Analysis</h3>
                            <p class="text-gray-600 text-sm">Instant skin analysis with detailed reports on texture, tone, hydration, and aging markers.</p>
                        </div>
                        
                        <div class="bg-white p-6 rounded-xl shadow-lg">
                            <div class="w-12 h-12 bg-indigo-100 rounded-lg flex items-center justify-center mb-4">
                                <svg class="w-6 h-6 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6"></path>
                                </svg>
                            </div>
                            <h3 class="font-bold text-gray-800 mb-3">Trend Prediction</h3>
                            <p class="text-gray-600 text-sm">AI-driven beauty trend analysis and personalized style recommendations based on global patterns.</p>
                        </div>
                        
                        <div class="bg-white p-6 rounded-xl shadow-lg">
                            <div class="w-12 h-12 bg-indigo-100 rounded-lg flex items-center justify-center mb-4">
                                <svg class="w-6 h-6 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"></path>
                                </svg>
                            </div>
                            <h3 class="font-bold text-gray-800 mb-3">Voice-Activated Assistant</h3>
                            <p class="text-gray-600 text-sm">Intelligent voice assistant for hands-free beauty consultations and product recommendations.</p>
                        </div>
                    </div>
                </div>
                
                <div class="bg-teal-50 border-l-4 border-teal-500 p-6 rounded-lg">
                    <h2 class="text-2xl font-bold text-teal-700 mb-4">Ecosystem Integration</h2>
                    <div class="grid md:grid-cols-2 gap-6">
                        <div class="bg-white p-6 rounded-xl shadow-lg">
                            <h3 class="font-bold text-gray-800 mb-4">Technology Partnerships</h3>
                            <div class="space-y-3">
                                <div class="flex items-center space-x-3">
                                    <div class="w-2 h-2 bg-teal-500 rounded-full"></div>
                                    <span class="text-gray-700">Smart Mirror Manufacturers</span>
                                </div>
                                <div class="flex items-center space-x-3">
                                    <div class="w-2 h-2 bg-teal-500 rounded-full"></div>
                                    <span class="text-gray-700">AR/VR Technology Providers</span>
                                </div>
                                <div class="flex items-center space-x-3">
                                    <div class="w-2 h-2 bg-teal-500 rounded-full"></div>
                                    <span class="text-gray-700">IoT Device Manufacturers</span>
                                </div>
                                <div class="flex items-center space-x-3">
                                    <div class="w-2 h-2 bg-teal-500 rounded-full"></div>
                                    <span class="text-gray-700">AI/ML Platform Providers</span>
                                </div>
                            </div>
                        </div>
                        
                        <div class="bg-white p-6 rounded-xl shadow-lg">
                            <h3 class="font-bold text-gray-800 mb-4">Business Partnerships</h3>
                            <div class="space-y-3">
                                <div class="flex items-center space-x-3">
                                    <div class="w-2 h-2 bg-teal-500 rounded-full"></div>
                                    <span class="text-gray-700">Men's Grooming Brands</span>
                                </div>
                                <div class="flex items-center space-x-3">
                                    <div class="w-2 h-2 bg-teal-500 rounded-full"></div>
                                    <span class="text-gray-700">Wellness & Spa Chains</span>
                                </div>
                                <div class="flex items-center space-x-3">
                                    <div class="w-2 h-2 bg-teal-500 rounded-full"></div>
                                    <span class="text-gray-700">International Beauty Retailers</span>
                                </div>
                                <div class="flex items-center space-x-3">
                                    <div class="w-2 h-2 bg-teal-500 rounded-full"></div>
                                    <span class="text-gray-700">Payment & E-commerce Platforms</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                
                <div class="bg-orange-50 border-l-4 border-orange-500 p-6 rounded-lg">
                    <h2 class="text-2xl font-bold text-orange-700 mb-4">Global Market Expansion</h2>
                    <div class="grid md:grid-cols-3 gap-6">
                        <div class="bg-white p-6 rounded-xl shadow-lg text-center">
                            <div class="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-4">
                                <svg class="w-8 h-8 text-orange-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                                </svg>
                            </div>
                            <h3 class="font-bold text-gray-800 mb-2">Southeast Asia</h3>
                            <p class="text-gray-600 text-sm">Starting with Thailand, Malaysia, Singapore, and Indonesia with localized versions and regional partnerships</p>
                        </div>
                        
                        <div class="bg-white p-6 rounded-xl shadow-lg text-center">
                            <div class="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-4">
                                <svg class="w-8 h-8 text-orange-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                                </svg>
                            </div>
                            <h3 class="font-bold text-gray-800 mb-2">North America</h3>
                            <p class="text-gray-600 text-sm">Expand to US and Canada markets with advanced AR features and premium subscription models</p>
                        </div>
                        
                        <div class="bg-white p-6 rounded-xl shadow-lg text-center">
                            <div class="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-4">
                                <svg class="w-8 h-8 text-orange-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                                </svg>
                            </div>
                            <h3 class="font-bold text-gray-800 mb-2">Europe & Australia</h3>
                            <p class="text-gray-600 text-sm">Enter European and Australian markets with GDPR compliance and localized beauty standards</p>
                        </div>
                    </div>
                </div>
            </div>
        `
    }
};

function showDetail(section) {
    const mindMapView = document.getElementById('mindMapView');
    const detailView = document.getElementById('detailView');
    const detailTitle = document.getElementById('detailTitle');
    const detailContent = document.getElementById('detailContent');
    
    // Hide mind map and show detail view
    mindMapView.classList.add('hidden');
    detailView.classList.remove('hidden');
    detailView.classList.add('fade-in');
    
    // Set content
    const content = detailContents[section];
    detailTitle.textContent = content.title;
    detailContent.innerHTML = content.content;
    
    // Scroll to top
    window.scrollTo(0, 0);
}

function showMindMap() {
    const mindMapView = document.getElementById('mindMapView');
    const detailView = document.getElementById('detailView');
    
    // Add fade out effect
    detailView.classList.add('fade-out');
    
    setTimeout(() => {
        detailView.classList.add('hidden');
        detailView.classList.remove('fade-out');
        mindMapView.classList.remove('hidden');
    }, 300);
}

// Add keyboard navigation
document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') {
        const detailView = document.getElementById('detailView');
        if (!detailView.classList.contains('hidden')) {
            showMindMap();
        }
    }
});

// Add smooth scrolling for better UX
document.addEventListener('DOMContentLoaded', function() {
    // Add loading animation
    document.body.style.opacity = '0';
    setTimeout(() => {
        document.body.style.transition = 'opacity 0.5s ease-in-out';
        document.body.style.opacity = '1';
    }, 100);
});