import { Controller } from "@hotwired/stimulus"

// Connects to data-controller="accordion"
export default class extends Controller {
  static targets = ["content"]

  connect() {
    this.closeBinding = this.closeIfOutside.bind(this)
  }

  toggle(event) {
    // If we click on an action button, don't trigger the accordion.
    if (event.target.closest('a') || event.target.closest('button')) {
      return;
    }

    const isOpen = this.contentTarget.classList.contains("open");

    // Close all other instances first (optional, but good for single-accordion UX)
    document.querySelectorAll('[data-controller="accordion"] .card-details').forEach((el) => {
      el.classList.remove("open")
    });

    if (!isOpen) {
      this.contentTarget.classList.add("open");
      // Delay so the current click doesn't immediately close it
      setTimeout(() => {
        document.addEventListener("click", this.closeBinding);
      }, 10);
    } else {
      this.contentTarget.classList.remove("open");
      document.removeEventListener("click", this.closeBinding);
    }
  }

  closeIfOutside(event) {
    if (!this.element.contains(event.target)) {
      this.contentTarget.classList.remove("open");
      document.removeEventListener("click", this.closeBinding);
    }
  }

  disconnect() {
    document.removeEventListener("click", this.closeBinding);
  }
}
