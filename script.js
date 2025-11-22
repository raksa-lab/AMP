document.addEventListener("DOMContentLoaded", () => {
  // Theme Toggle
  const themeToggle = document.getElementById("themeToggle")
  const prefersDarkScheme = window.matchMedia("(prefers-color-scheme: dark)")

  // Check for saved theme preference or use system preference
  const currentTheme = localStorage.getItem("theme")
  if (currentTheme === "dark" || (!currentTheme && prefersDarkScheme.matches)) {
    document.documentElement.setAttribute("data-theme", "dark")
  }

  themeToggle.addEventListener("click", () => {
    let theme = "light"
    if (!document.documentElement.getAttribute("data-theme")) {
      document.documentElement.setAttribute("data-theme", "dark")
      theme = "dark"
    } else {
      document.documentElement.removeAttribute("data-theme")
    }
    localStorage.setItem("theme", theme)
  })

  const mobileMenuBtn = document.querySelector(".mobile-menu-btn")
  const closeMenuBtn = document.querySelector(".close-menu-btn")
  const mobileMenu = document.querySelector(".mobile-menu")

  if (mobileMenuBtn && mobileMenu) {
    mobileMenuBtn.addEventListener("click", () => {
      mobileMenu.classList.add("open")
      document.body.style.overflow = "hidden" // Prevent scrolling
    })

    closeMenuBtn.addEventListener("click", () => {
      mobileMenu.classList.remove("open")
      document.body.style.overflow = ""
    })
  }

  const backToTopBtn = document.querySelector(".back-to-top")

  if (backToTopBtn) {
    window.addEventListener("scroll", () => {
      if (window.scrollY > 300) {
        backToTopBtn.classList.add("visible")
      } else {
        backToTopBtn.classList.remove("visible")
      }
    })

    backToTopBtn.addEventListener("click", () => {
      window.scrollTo({
        top: 0,
        behavior: "smooth",
      })
    })
  }

  const likeBtn = document.querySelector(".like-btn")
  const likeCount = document.querySelector(".like-count")

  if (likeBtn && likeCount) {
    let isLiked = false
    let count = 124 // Initial count

    likeBtn.addEventListener("click", () => {
      isLiked = !isLiked
      likeBtn.classList.toggle("liked")

      if (isLiked) {
        count++
        // Add a little pop animation
        likeBtn.style.transform = "scale(1.1)"
        setTimeout(() => (likeBtn.style.transform = "scale(1)"), 200)
      } else {
        count--
      }

      likeCount.textContent = count
    })
  }

  // Scroll Progress Bar
  const progressBar = document.getElementById("progressBar")

  if (progressBar) {
    window.addEventListener("scroll", () => {
      const winScroll = document.body.scrollTop || document.documentElement.scrollTop
      const height = document.documentElement.scrollHeight - document.documentElement.clientHeight
      const scrolled = (winScroll / height) * 100
      progressBar.style.width = scrolled + "%"
    })
  }

  // Intersection Observer for Scroll Animations
  const observerOptions = {
    root: null,
    rootMargin: "0px",
    threshold: 0.1,
  }

  const observer = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible")
        observer.unobserve(entry.target) // Only animate once
      }
    })
  }, observerOptions)

  // Observe elements with animation classes
  const animatedElements = document.querySelectorAll(".fade-in-up, .reveal-image")
  animatedElements.forEach((el) => observer.observe(el))

  // Sticky Sidebar Logic (Optional enhancement for mobile)
  const sidebar = document.querySelector(".sticky-sidebar")
  if (sidebar && window.innerWidth > 1024) {
    // Ensure sidebar doesn't overlap footer
    const footer = document.querySelector(".site-footer")

    window.addEventListener("scroll", () => {
      const footerRect = footer.getBoundingClientRect()
      const sidebarRect = sidebar.getBoundingClientRect()

      if (footerRect.top < sidebarRect.height + 100) {
        sidebar.style.position = "absolute"
        sidebar.style.bottom = "0"
        sidebar.style.top = "auto"
      } else {
        sidebar.style.position = "" // Revert to CSS sticky
        sidebar.style.bottom = ""
        sidebar.style.top = ""
      }
    })
  }
})
