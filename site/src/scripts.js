class NavigationManager {
  constructor() {
    this.header = document.querySelector("header");
    this.mobileSidebarBtn = document.getElementById("mobileSidbarBtn");
    this.mobileSidebarClose = document.getElementById("mobileSidebarClose");
    this.mobileSidebar = document.getElementById("mobileSidebar");

    this.activeDropdown = null;
    this.activeDropdownBtn = null;
    this.isSidebarOpen = false;

    this.init();
  }

  init() {
    this.header?.addEventListener("click", (e) => {
      e.stopPropagation();
      this.handleHeaderClick(e);
    });

    this.mobileSidebarClose?.addEventListener("click", (e) => {
      e.stopPropagation();
      this.closeSidebar();
    });

    document.addEventListener("click", (e) => this.handleDocumentClick(e));
  }

  handleHeaderClick(e) {
    const btn = e.target.closest(".dropdown-btn");
    if (btn) {
      this.toggleDropdown(btn);
      return;
    }

    if (e.target.closest(`#${this.mobileSidebarBtn.id}`)) {
      this.toggleSidebar();
      return;
    }
  }

  toggleDropdown(btn) {
    const dropdown = btn.nextElementSibling;

    if (this.activeDropdown && this.activeDropdown !== dropdown) {
      this.closeActiveDropdown();
    }

    const isOpen = !dropdown.classList.contains("hidden");

    if (isOpen) {
      this.closeActiveDropdown();
    } else {
      dropdown.classList.remove("hidden");
      btn.classList.add("border-b-indigo-600", "text-indigo-600", "border-b");
      this.activeDropdown = dropdown;
      this.activeDropdownBtn = btn;
    }
  }

  closeActiveDropdown() {
    if (!this.activeDropdown) return;
    this.activeDropdown.classList.add("hidden");
    this.activeDropdownBtn.classList.remove(
      "border-b-indigo-600",
      "text-indigo-600",
      "border-b",
    );
    this.activeDropdown = null;
    this.activeDropdownBtn = null;
  }

  toggleSidebar() {
    this.mobileSidebar.classList.toggle("hidden");
    this.isSidebarOpen = !this.isSidebarOpen;
  }

  closeSidebar() {
    this.mobileSidebar.classList.add("hidden");
    this.isSidebarOpen = false;
  }
}

new NavigationManager();
