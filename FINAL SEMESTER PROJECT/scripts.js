document.addEventListener("DOMContentLoaded", () => {
  const socialButtons = document.querySelectorAll(".social-btn");

  
  const contactLinks = {
    whatsapp: "https://wa.me/256709843481?text=Hello%20The%20Lion's%20Den%20Fitness!",
    instagram: "https://instagram.com/liOnsdenfitness",
    twitter: "https://x.com/@Lion'sDenFitness",
    email: "mailto:info@thelionsdenfitness.com"
  };

  socialButtons.forEach((btn) => {
    const tooltip = btn.querySelector(".tooltip");

    // Hover in: lift and pop the icon + reveal tooltip
    btn.addEventListener("mouseenter", () => {
      btn.style.transform = "translateY(-6px) scale(1.15)";
      btn.style.transition = "transform 0.25s ease, box-shadow 0.25s ease";
      if (tooltip) {
        tooltip.style.opacity = "1";
        tooltip.style.visibility = "visible";
      }
    });

    //  Hover out: reset position + hide tooltip
    btn.addEventListener("mouseleave", () => {
      btn.style.transform = "translateY(0) scale(1)";
      if (tooltip) {
        tooltip.style.opacity = "0";
        tooltip.style.visibility = "hidden";
      }
    });

    // Click: bounce animation + open the right platform
    btn.addEventListener("click", (e) => {
      e.preventDefault();

      // Quick press animation
      btn.style.transform = "scale(0.92)";
      setTimeout(() => {
        btn.style.transform = "translateY(-6px) scale(1.15)";
      }, 120);

      // Route based on the button's class
      if (btn.classList.contains("whatsapp")) {
        window.open(contactLinks.whatsapp, "_blank");
      } else if (btn.classList.contains("instagram")) {
        window.open(contactLinks.instagram, "_blank");
      } else if (btn.classList.contains("twitter")) {
        window.open(contactLinks.twitter, "_blank");
      } else if (btn.classList.contains("email")) {
        window.location.href = contactLinks.email;
      }
    });
  });
});

