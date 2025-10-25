// DOM Elements
const navbar = document.getElementById("navbar")
const menuToggle = document.getElementById("menuToggle")
const mobileMenu = document.getElementById("mobileMenu")
const mobileLinks = document.querySelectorAll(".mobile-link")
const heroBackground = document.querySelector(".hero-background")
const typewriterElement = document.getElementById("typewriter")
const currentYearElement = document.getElementById("currentYear")
const contactForm = document.getElementById("contactForm")


// Set current year in footer
currentYearElement.textContent = new Date().getFullYear()

// Navbar scroll effect
window.addEventListener("scroll", () => {
  if (window.scrollY > 50) {
    navbar.classList.add("scrolled")
  } else {
    navbar.classList.remove("scrolled")
  }


  // Parallax effect for hero background
  const scrollValue = window.scrollY
  if (heroBackground) {
    heroBackground.style.transform = `translateY(${scrollValue * 0.5}px)`
  }
  
}
)

// Mobile menu toggle
menuToggle.addEventListener("click", () => {
  mobileMenu.classList.toggle("active")
  document.body.style.overflow = mobileMenu.classList.contains("active") ? "hidden" : ""
})

// Close mobile menu when clicking a link
mobileLinks.forEach((link) => {
  link.addEventListener("click", () => {
    mobileMenu.classList.remove("active")
    document.body.style.overflow = ""
  })
})

// Typewriter effect
const typeWriter = {
  texts: ["WEB DEVELOPER", "DESIGNER", "CREATOR", "GAME DEVELOPER"],
  currentTextIndex: 0,
  currentCharIndex: 0,
  isDeleting: false,
  typingSpeed: 100,
  deletingSpeed: 50,
  delayBetween: 2000,

  type() {
    const currentText = this.texts[this.currentTextIndex]

    if (this.isDeleting) {
      // Deleting text
      typewriterElement.textContent = currentText.substring(0, this.currentCharIndex - 1)
      this.currentCharIndex--

      if (this.currentCharIndex === 0) {
        this.isDeleting = false
        this.currentTextIndex = (this.currentTextIndex + 1) % this.texts.length
        setTimeout(() => this.type(), 500)
      } else {
        setTimeout(() => this.type(), this.deletingSpeed)
      }
    } else {
      // Typing text
      typewriterElement.textContent = currentText.substring(0, this.currentCharIndex + 1)
      this.currentCharIndex++

      if (this.currentCharIndex === currentText.length) {
        this.isDeleting = true
        setTimeout(() => this.type(), this.delayBetween)
      } else {
        setTimeout(() => this.type(), this.typingSpeed)
      }
    }
  },
}

// Start the typewriter effect
typeWriter.type()

// Form submission (you can customize this to send emails)
if (contactForm) {
  contactForm.addEventListener("submit", (e) => {
    e.preventDefault()

    // Get form values
    const name = document.getElementById("name").value
    const email = document.getElementById("email").value
    const message = document.getElementById("message").value

    // Here you would typically send the form data to a server
    // For now, we'll just log it to the console
    console.log("Form submitted:", { name, email, message })

    // Show success message (you can customize this)
    alert("Thank you for your message! I will get back to you soon.")

    // Reset form
    contactForm.reset()
  })
}

// Smooth scrolling for anchor links
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault()

    const targetId = this.getAttribute("href")
    if (targetId === "#") return

    const targetElement = document.querySelector(targetId)
    if (targetElement) {
      window.scrollTo({
        top: targetElement.offsetTop - 70, // Adjust for navbar height
        behavior: "smooth",
      })
    }
  })
})

