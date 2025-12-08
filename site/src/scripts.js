// DOM Elements (will be assigned after DOMContentLoaded)
let header = null;
let mobileSidebar = null;
let mobileSidebarBtn = null;
let lgSideFilterDiv = null;

// State
let activeElement = null;
let activeButton = null;
let isSidebarOpen = null;

// Helpers
const unwrapTarget = (target) => {
  if (!target) return null;

  switch (target.nodeName) {
    case "SVG":
    case "SPAN":
    case "PATH":
      return target.parentNode;
    default:
      return target;
  }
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
  if (!mobileSidebar) return;
  mobileSidebar.classList.remove("hidden");
  isSidebarOpen = true;
};

const closeSidebar = () => {
  if (!mobileSidebar) return;
  mobileSidebar.classList.add("hidden");
  isSidebarOpen = false;
};

const toggleSidebar = () => {
  if (!mobileSidebar) return;
  mobileSidebar.classList.toggle("hidden");
  isSidebarOpen = !mobileSidebar.classList.contains("hidden");
};

// Dropdown handling (desktop)
const toggleDropdown = (btn) => {
  if (!btn) return;
  const element = btn.nextElementSibling;
  if (!element) return;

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
    div.classList.toggle("hidden", idx !== buttonIndex);
  });
};

// ====== Event handlers ======
const handleDocumentClick = (e) => {
  const target = e.target;

  // *Dropdown auto-close*
  const clickedInsideActiveDropdown =
    activeElement &&
    (activeElement.contains(target) ||
      (activeButton && activeButton.contains(target)));

  if (!clickedInsideActiveDropdown) {
    closeActiveElement();
  }

  // *Sidebar auto-close*
  if (mobileSidebar) {
    const clickedInsideSidebar = mobileSidebar.contains(target);
    const clickedSidebarToggleBtn =
      mobileSidebarBtn && mobileSidebarBtn.contains(target);

    if (isSidebarOpen && !clickedInsideSidebar && !clickedSidebarToggleBtn) {
      closeSidebar();
    }
  }
};

const handleHeaderClick = (e) => {
  e.stopPropagation();
  let target = unwrapTarget(e.target);

  const dropdownBtn = target.closest(".dropdown-btn");
  if (dropdownBtn && header && header.contains(dropdownBtn)) {
    toggleDropdown(dropdownBtn);
    return;
  }

  const sidebarToggle = target.closest("#mobileSidbarBtn");
  if (sidebarToggle) {
    toggleSidebar();
    return;
  }
};

const handleMobileSidebarClick = (e) => {
  e.stopPropagation();
  let target = unwrapTarget(e.target);

  const closeById =
    target.closest("#mobileSidebarClose") ||
    target.closest("#blackDocumentOpenSidebar");
  if (closeById) {
    closeSidebar();
    return;
  }

  const clickedButton = target.closest("#sidebarLinkButtons button");
  if (clickedButton) {
    switchCategorySidebar(clickedButton);
    return;
  }
};

// Product archive filters
const handelLgSideFilterDiv = (e) => {
  e.stopPropagation();

  let clickTarget = unwrapTarget(e.target);

  if (clickTarget.nodeName == "BUTTON") {
    let childs = clickTarget.children[1].children;
    let divItems = clickTarget.nextElementSibling;
    console.log(childs);
    for (let i = 0; i < childs.length; i++) {
      childs[i].classList.toggle("hidden");
    }
    divItems.classList.toggle("hidden");
  }
};

// product archive dropdown
const handelDropdown = (e) => {
  const wrapper = e.target.closest("[dropdown-button]");
  const current = wrapper?.querySelector("[data-dropdown]");

  if (current) {
    activeElement = current;
    current.classList.toggle("hidden");
  }
};

document.addEventListener("DOMContentLoaded", () => {
  // Assign elements
  header = document.querySelector("header");
  mobileSidebar = document.getElementById("mobileSidebar");
  mobileSidebarBtn = document.getElementById("mobileSidbarBtn");
  lgSideFilterDiv = document.getElementById("LgSideFilterItems");
  dropdownButton = document.querySelectorAll("[dropdown-button]");

  if (header) header.addEventListener("click", handleHeaderClick);

  if (mobileSidebar) {
    mobileSidebar.addEventListener("click", handleMobileSidebarClick);
    isSidebarOpen = !mobileSidebar.classList.contains("hidden");
  }

  if (lgSideFilterDiv)
    lgSideFilterDiv.addEventListener("click", handelLgSideFilterDiv);

  document.addEventListener("click", handleDocumentClick);
  if (dropdownButton) {
    for (let index = 0; index < dropdownButton.length; index++) {
      const element = dropdownButton[index].addEventListener(
        "click",
        handelDropdown,
      );
    }
  }
});
