
        // Mobile menu toggle
        document.getElementById('mobileMenuButton').addEventListener('click', function() {
            const menu = document.getElementById('mobileMenu');
            menu.classList.toggle('hidden');
        });

        // Close mobile menu when a link is clicked
        document.querySelectorAll('.mobile-nav-link').forEach(link => {
            link.addEventListener('click', function() {
                document.getElementById('mobileMenu').classList.add('hidden');
            });
        });

        // Update visitor count (simulated)
        function updateVisitorCount() {
            // In a real app, this would come from your analytics or database
            const count = Math.floor(Math.random() * 1000) + 500;
            document.getElementById('visitorCount').textContent = `Visitors: ${count.toLocaleString()}`;
        }

        // Update date, time and location
        function updateDateTime() {
            const now = new Date();
            const options = { 
                weekday: 'long', 
                year: 'numeric', 
                month: 'long', 
                day: 'numeric',
                hour: '2-digit',
                minute: '2-digit',
                second: '2-digit'
            };
            document.getElementById('dateTime').textContent = now.toLocaleDateString('en-US', options);
        }

        // Get user location
        function getLocation() {
            if (navigator.geolocation) {
                navigator.geolocation.getCurrentPosition(
                    function(position) {
                        // In a real app, you would reverse geocode to get city/country
                        document.getElementById('location').textContent = 
                            `Your Location: Lat ${position.coords.latitude.toFixed(2)}, Long ${position.coords.longitude.toFixed(2)}`;
                    },
                    function(error) {
                        document.getElementById('location').textContent = 
                            "Location access denied. Enable location services for better experience.";
                    }
                );
            } else {
                document.getElementById('location').textContent = 
                    "Geolocation is not supported by this browser.";
            }
        }

        // Update copyright year
        document.getElementById('currentYear').textContent = new Date().getFullYear();

        // Form submission
        document.getElementById('contactForm').addEventListener('submit', function(e) {
            e.preventDefault();
            alert('Thank you for your message! We will get back to you soon.');
            this.reset();
        });

        // Initialize everything when page loads
        document.addEventListener('DOMContentLoaded', function() {
            updateVisitorCount();
            updateDateTime();
            getLocation();
            
            // Update time every second
            setInterval(updateDateTime, 1000);
            
            // Simulate visitor count updates
            setInterval(updateVisitorCount, 30000);
        });