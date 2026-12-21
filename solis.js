document.addEventListener("DOMContentLoaded", () => {
  let bagCount = 0;
  const bagCountElement = document.getElementById("bagCount");
  const bagBtn = document.getElementById("bagBtn");

  function updateBagCounter(amount = 1) {
    bagCount += amount;
    if (bagCountElement) {
      bagCountElement.textContent = bagCount;
    }

    if (bagBtn) {
      bagBtn.style.transform = "scale(1.06)";
      setTimeout(() => {
        bagBtn.style.transform = "scale(1)";
      }, 200);
    }
  }

  const addBundleCard = document.getElementById("addBundleCard");
  if (addBundleCard) {
    addBundleCard.addEventListener("click", () => {
      updateBagCounter(1);
      addBundleCard.style.border = "1px solid #142B22";
      setTimeout(() => {
        addBundleCard.style.border = "none";
      }, 350);
    });
  }

  const filterButtons = document.querySelectorAll(".filter-pill");
  const productItems = document.querySelectorAll(".product-item");

  filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
      filterButtons.forEach((btn) => btn.classList.remove("active"));
      button.classList.add("active");

      const selectedCategory = button.getAttribute("data-filter");

      productItems.forEach((item) => {
        const itemCategory = item.getAttribute("data-category");
        if (selectedCategory === "all" || selectedCategory === itemCategory) {
          item.style.display = "block";
        } else {
          item.style.display = "none";
        }
      });
    });
  });

  const addButtons = document.querySelectorAll(".btn-add-item");
  addButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      updateBagCounter(1);

      const originalText = btn.textContent;
      btn.textContent = "Added ✓";
      btn.style.backgroundColor = "#142B22";
      btn.style.color = "#FFFFFF";

      setTimeout(() => {
        btn.textContent = originalText;
        btn.style.backgroundColor = "";
        btn.style.color = "";
      }, 850);
    });
  });

  const swatchGroups = document.querySelectorAll(".color-swatches");
  swatchGroups.forEach((group) => {
    const dots = group.querySelectorAll(".swatch-dot");
    dots.forEach((dot) => {
      dot.addEventListener("click", () => {
        dots.forEach((d) => d.classList.remove("active"));
        dot.classList.add("active");
      });
    });
  });

  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", function (e) {
      const targetId = this.getAttribute("href");
      if (targetId.length > 1) {
        const targetSection = document.querySelector(targetId);
        if (targetSection) {
          e.preventDefault();
          targetSection.scrollIntoView({
            behavior: "smooth",
            block: "start",
          });
        }
      }
    });
  });

  document.querySelectorAll(".environment-card").forEach((card) => {
    card.addEventListener("click", () => {
      document
        .querySelectorAll(".env-arrow-btn")
        .forEach((btn) => btn.classList.remove("is-active"));

      const arrow = card.querySelector(".env-arrow-btn");
      if (arrow) arrow.classList.add("is-active");
    });
  });

  const newsletterForm = document.getElementById("newsletterForm");
  const newsletterEmail = document.getElementById("newsletterEmail");
  const newsletterMsg = document.getElementById("newsletterMsg");
  const subscribeBtn = document.getElementById("subscribeBtn");

  if (newsletterForm && newsletterEmail && subscribeBtn) {
    newsletterForm.addEventListener("submit", (e) => {
      e.preventDefault();
      if (newsletterEmail.value.trim() !== "") {
        subscribeBtn.textContent = "Subscribed ✓";
        subscribeBtn.style.backgroundColor = "#142B22";
        if (newsletterMsg) {
          newsletterMsg.textContent =
            "Welcome to Studio Dispatch. Check your inbox for your 10% code.";
        }
        newsletterEmail.value = "";

        setTimeout(() => {
          subscribeBtn.textContent = "Subscribe";
          subscribeBtn.style.backgroundColor = "";
        }, 3000);
      }
    });
  }
});
