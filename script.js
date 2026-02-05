// script.js

document.addEventListener('DOMContentLoaded', () => {
    
    // 1. Scroll Animations using Intersection Observer
    const observerOptions = {
        threshold: 0.1,
        rootMargin: "0px 0px -50px 0px"
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target); // Only animate once
            }
        });
    }, observerOptions);

    // Elements to animate
    const animatedElements = document.querySelectorAll('.card, .benefit-card, .islamic-box, .section-title, .nutri-table, .hero h1, .hero p');
    
    animatedElements.forEach(el => {
        el.classList.add('hidden-el'); // Add initial hidden class
        observer.observe(el);
    });

    // 2. Interactive "Daily Sunnah" or Welcome Message (Simple Alert for interactivity)
    // We won't use an alert as it's annoying, but we can log a welcome.
    console.log("Welcome to 9 Sunnah Foods - Created by Azan & Kashan");

    // 3. Smooth Scroll for internal links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            document.querySelector(this.getAttribute('href')).scrollIntoView({
                behavior: 'smooth'
            });
        });
    });

    // 4. Dynamic Title Change on Blur (Tab switching)
    const originalTitle = document.title;
    window.addEventListener('blur', () => {
        document.title = "Don't forget the Sunnah! ☪";
    });
    window.addEventListener('focus', () => {
        document.title = originalTitle;
    });

});
