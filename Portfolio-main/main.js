// Toggling Skill Tabs

const tabs = document.querySelectorAll('[data-target]');
const tabContent = document.querySelectorAll('[data-content]');

tabs.forEach(tab => {
    tab.addEventListener('click', () => {
        const target = document.querySelector(tab.dataset.target);

        tabContent.forEach(tabContents => {
            tabContents.classList.remove('skills-active');
        })

        target.classList.add('skills-active');

        tabs.forEach(tab => {
            tab.classList.remove('skills-active');
        })

        tab.classList.add('skills-active');
    })
})

//Mix it up Sorting

let mixerPortfolio = mixitup('.work-container', {
    selectors: {
        target: '.work-card'
    },
    animation: {
        duration: 300
    }
});

// Active link changing

const linkWork = document.querySelectorAll('.work-item');

function activeWork() {
    linkWork.forEach(l => l.classList.remove('active-work'))
    this.classList.add('active-work')
}
linkWork.forEach(l => l.addEventListener('click', activeWork));

//Portfolio Popup

document.addEventListener('click', (e) => {
    if(e.target.classList.contains('work-button')){
        togglePortfolioPopup();
        portfolioItemDetails(e.target.parentElement);
    }
})

function togglePortfolioPopup() {
    document.querySelector('.portfolio-popup').classList.toggle('open');
}

document.querySelector('.portfolio-popup-close').addEventListener('click', togglePortfolioPopup);

function portfolioItemDetails(portfolioItem) {
    document.querySelector('.pp-thumbnail img').src = portfolioItem.querySelector('.work-img').src;
    document.querySelector('.portfolio-popup-subtitle span').innerHTML = portfolioItem.querySelector('.work-title').innerHTML;
    document.querySelector('.portfolio-popup-body').innerHTML = portfolioItem.querySelector('.portfolio-item-details').innerHTML;
}

// (Analytics popup removed) The Analytics work-item links to the Analytics section or opens the report in a new tab.

//Services Popup
const modalViews = document.querySelectorAll('.services-modal');
const modelBtns = document.querySelectorAll('.services-button');
const modalCloses = document.querySelectorAll('.services-modal-close');

let modal = function(modalClick) {
    modalViews[modalClick].classList.add('active-modal');
}

modelBtns.forEach((modelBtn, i) => {
    modelBtn.addEventListener('click', () => {
        modal(i);
    })
})

modalCloses.forEach((modalClose) => {
    modalClose.addEventListener('click', () => {
        modalViews.forEach((modalView) => {
            modalView.classList.remove('active-modal');
        })
    })
})

//Swiper Testimonial

let swiper = new Swiper(".testimonials-container", {
    spaceBetween: 24,
    loop: true,
    grabCursor: true,
    pagination: {
      el: ".swiper-pagination",
      clickable: true,
    },
    breakpoints: {
        576: {
            slidesPerView: 2,
        },
        768: {
            slidesPerView: 2,
            spaceBetween: 48,
        },
    },
});

// Input Animation

const inputs = document.querySelectorAll('.input');

function focusFunc() {
    let parent = this.parentNode;
    parent.classList.add('focus');
}

function blurFunc() {
    let parent = this.parentNode;
    if(this.value == "") {
        parent.classList.remove('focus');
    }
}

inputs.forEach((input) => {
    input.addEventListener('focus', focusFunc);
    input.addEventListener('blur', blurFunc);
})

// Scroll Section Active Link

const sections = document.querySelectorAll('section[id]');

window.addEventListener('scroll', navHighlighter);

function navHighlighter() {
    let scrollY = window.pageYOffset;
    sections.forEach(current => {
        const sectionHeight = current.offsetHeight;
        const sectionTop = current.offsetTop - 50;
        const sectionId = current.getAttribute('id');

        if(scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
            document.querySelector('.nav-menu a[href*=' + sectionId + ']').classList.add('active-link');
        }else {
            document.querySelector('.nav-menu a[href*=' + sectionId + ']').classList.remove('active-link');
        }
    })
}

// Activating Sidebar

const navMenu = document.getElementById('sidebar');
const navToggle = document.getElementById('nav-toggle');
const navClose = document.getElementById('nav-close');

if(navToggle) {
    navToggle.addEventListener('click', () => {
        navMenu.classList.add('show-sidebar');
    })
}

if(navClose) {
    navClose.addEventListener('click', () => {
        navMenu.classList.remove('show-sidebar');
    })
}

// Contact form - send via EmailJS
// To make this work you must sign up at https://www.emailjs.com/, create a service and template,
// then replace the placeholders below with your EmailJS `service_id`, `template_id`, and `user_id`.
// The template should use variables: user_name, user_email, user_phone, message, to_email
document.addEventListener('DOMContentLoaded', () => {
    const contactForm = document.getElementById('contact-form');
    function sendViaMailto(params) {
        const to = 'kimgutierrez073@gmail.com';
        const subject = params.user_name ? `Contact from ${params.user_name}` : 'Contact form message';
        const bodyLines = [];
        bodyLines.push(`Name: ${params.user_name || ''}`);
        bodyLines.push(`Email: ${params.user_email || ''}`);
        bodyLines.push(`Phone: ${params.user_phone || ''}`);
        bodyLines.push('');
        bodyLines.push('Message:');
        bodyLines.push(params.message || '');
        const body = encodeURIComponent(bodyLines.join('\n'));
        // Open the user's mail client with prefilled message
        window.location.href = `mailto:${to}?subject=${encodeURIComponent(subject)}&body=${body}`;
    }

    if (contactForm) {
        contactForm.addEventListener('submit', function (e) {
            e.preventDefault();

            const templateParams = {
                user_name: contactForm.querySelector('input[name="user_name"]').value,
                user_email: contactForm.querySelector('input[name="user_email"]').value,
                user_phone: contactForm.querySelector('input[name="user_phone"]').value,
                message: contactForm.querySelector('textarea[name="message"]').value,
                to_email: 'kimgutierrez073@gmail.com'
            };

            if (typeof emailjs !== 'undefined' && typeof emailjs.send === 'function') {
                // Try sending with EmailJS; if it fails, fallback to mailto
                // NOTE: Replace YOUR_SERVICE_ID/YOUR_TEMPLATE_ID/YOUR_EMAILJS_USER_ID in main.js when you have them
                try {
                    emailjs.send('YOUR_SERVICE_ID', 'YOUR_TEMPLATE_ID', templateParams)
                        .then(function(response) {
                            alert('Message sent — thank you!');
                            contactForm.reset();
                        }, function(error) {
                            console.error('EmailJS error:', error);
                            // fallback
                            sendViaMailto(templateParams);
                        });
                } catch (err) {
                    console.error('EmailJS send exception:', err);
                    sendViaMailto(templateParams);
                }
            } else {
                console.warn('EmailJS not configured — falling back to mail client.');
                sendViaMailto(templateParams);
            }
        });
    }
});