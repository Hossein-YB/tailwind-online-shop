const header = document.querySelector("header");
const mobileSidebar = document.getElementById("mobileSidebar");
const mobileSidebarBtn = document.getElementById("mobileSidbarBtn");

// State
let activeElement = null;
let activeButton = null;
let isSidebarOpen = !mobileSidebar.classList.contains("hidden");

// Helpers
const unwrapSvgTarget = (target) => {
  if (!target) return null;
  return target.nodeName === "svg" ? target.parentNode : target;
};

const closeActiveElement = () => {
  if (!activeElement || !activeButton) return;
  activeElement.classList.add("hidden");
  activeButton.classList.remove(
    "border-b-indigo-600",
    "text-indigo-600",
    "border-b",
  );
  activeElement = null;
  activeButton = null;
};

const openSidebar = () => {
  mobileSidebar.classList.remove("hidden");
  isSidebarOpen = true;
};

const closeSidebar = () => {
  mobileSidebar.classList.add("hidden");
  isSidebarOpen = false;
};

const toggleSidebar = () => {
  mobileSidebar.classList.toggle("hidden");
  isSidebarOpen = !mobileSidebar.classList.contains("hidden");
};

// Dropdown handling (desktop)
const toggleDropdown = (btn) => {
  if (!btn) return;
  const element = btn.nextElementSibling;
  if (!element) return;

  // close previous if different
  if (activeElement && activeElement !== element) {
    closeActiveElement();
  }

  element.classList.toggle("hidden");
  btn.classList.toggle("border-b-indigo-600");
  btn.classList.toggle("text-indigo-600");
  btn.classList.toggle("border-b");

  if (!element.classList.contains("hidden")) {
    activeElement = element;
    activeButton = btn;
  } else {
    activeElement = null;
    activeButton = null;
  }
};

// Sidebar category switching (mobile)
const switchCategorySidebar = (clickedBtn) => {
  const btnsContainer = document.getElementById("sidebarLinkButtons");
  const categories = document.getElementById("sidebarCategories");
  if (!btnsContainer || !categories) return;

  const buttons = Array.from(btnsContainer.querySelectorAll("button"));
  const categoryDivs = Array.from(
    categories.querySelectorAll('div[id^="sidebarLinkCategory"]'),
  );

  const buttonIndex = buttons.indexOf(clickedBtn);
  if (buttonIndex === -1) return;

  buttons.forEach((btn, idx) => {
    if (idx === buttonIndex) {
      btn.classList.add("border-b-indigo-600", "text-indigo-600");
    } else {
      btn.classList.remove("border-b-indigo-600", "text-indigo-600");
    }
  });

  categoryDivs.forEach((div, idx) => {
    if (idx === buttonIndex) {
      div.classList.remove("hidden");
    } else {
      div.classList.add("hidden");
    }
  });
};

// ====== Event handlers (delegation + robust checks) ======
const handleDocumentClick = (e) => {
  const target = e.target;

  // If click is inside active dropdown (or its button), do nothing for dropdown closing
  const clickedInsideActiveDropdown =
    activeElement &&
    (activeElement.contains(target) ||
      (activeButton && activeButton.contains(target)));

  if (!clickedInsideActiveDropdown) {
    closeActiveElement();
  }

  // If sidebar is open, click outside sidebar and outside sidebar-button should close it
  const clickedInsideSidebar = mobileSidebar.contains(target);
  const clickedSidebarToggleBtn =
    mobileSidebarBtn && mobileSidebarBtn.contains(target);

  if (isSidebarOpen && !clickedInsideSidebar && !clickedSidebarToggleBtn) {
    closeSidebar();
  }
};

const handleHeaderClick = (e) => {
  // stop propagation to avoid duplicate handling if necessary
  e.stopPropagation();
  let target = unwrapSvgTarget(e.target);

  // Dropdown button (uses class "dropdown-btn")
  const dropdownBtn = target.closest(".dropdown-btn");
  if (dropdownBtn && header.contains(dropdownBtn)) {
    toggleDropdown(dropdownBtn);
    return;
  }

  // Mobile sidebar toggle
  const sidebarToggle = target.closest("#mobileSidbarBtn");
  if (sidebarToggle) {
    toggleSidebar();
    return;
  }
};

const handleMobileSidebarClick = (e) => {
  e.stopPropagation();
  let target = unwrapSvgTarget(e.target);

  // Close controls (by id)
  const closeById =
    target.closest("#mobileSidebarClose") ||
    target.closest("#blackDocumentOpenSidebar");
  if (closeById) {
    closeSidebar();
    return;
  }

  // Switch category buttons container
  const clickedButton = target.closest("#sidebarLinkButtons button");
  if (clickedButton) {
    switchCategorySidebar(clickedButton);
    return;
  }
};

// ====== Attach listeners ======
document.addEventListener("click", handleDocumentClick);
header.addEventListener("click", handleHeaderClick);
if (mobileSidebar) {
  mobileSidebar.addEventListener("click", handleMobileSidebarClick);
}
