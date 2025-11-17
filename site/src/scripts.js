const header = document.querySelector("header");
const mobileSidebar = document.getElementById("mobileSidebar");

let activeElement = null;
let activeButton = null;
let isSibarOpen = false;

header.addEventListener("click", handellHeaderClick);
mobileSidebar.addEventListener("click", handellMobileSidebarClick);
document.addEventListener("click", handellDocumentClick);

function handellDocumentClick(e) {
  e.stopPropagation();
  if (activeElement) {
    closeActiveElement();
  }

  if (isSibarOpen) {
    closeSidebar();
  }
}

function handellMobileSidebarClick(e) {
  e.stopPropagation();
  let elemon = e.target;

  if (elemon.nodeName == "svg") {
    elemon = elemon.parentNode;
  }

  if (
    elemon.id === "mobileSidebarClose" ||
    elemon.id === "blackDocumentOpenSidebar"
  ) {
    closeSidebar(e);
  }

  if (elemon.parentNode.id === "sidebarLinkButtons") {
    sowichCategrySidebar(e);
  }
}

function handellHeaderClick(e) {
  e.stopPropagation();
  let elemon = e.target;

  if (elemon.nodeName == "svg") {
    elemon = elemon.parentNode;
  }

  if (elemon.classList.contains("dropdown-btn")) {
    handelDropdowns(e);
  }

  if (elemon.id === "mobileSidbarBtn") {
    openSidebrmenu(e);
  }
}

// open dropdown on desctop size
function handelDropdowns(e) {
  let btn = e.target;
  let element = e.target.nextElementSibling;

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
}

function closeActiveElement() {
  if (activeElement) {
    activeElement.classList.add("hidden");
    activeButton.classList.remove(
      "border-b-indigo-600",
      "text-indigo-600",
      "border-b",
    );
    activeElement = null;
    activeButton = null;
  }
}

// open mobile sider bar and close that
function openSidebrmenu(e) {
  mobileSidebar.classList.toggle("hidden");
  isSibarOpen = true;
}

function closeSidebar(e) {
  mobileSidebar.classList.toggle("hidden");
}

// sowich between categry menus sidebar
function sowichCategrySidebar(e) {
  const btns = document.getElementById("sidebarLinkButtons");
  const categories = document.getElementById("sidebarCategories");

  const buttons = btns.querySelectorAll("button");
  const categoryDivs = categories.querySelectorAll(
    'div[id^="sidebarLinkCategory"]',
  );

  const clickedButton = e.target.closest("button");
  const buttonIndex = Array.from(buttons).indexOf(clickedButton);

  if (buttonIndex === -1) {
    return;
  }

  buttons.forEach((btn, index) => {
    if (index === buttonIndex) {
      btn.classList.add("border-b-indigo-600", "text-indigo-600");
      btn.classList.remove("border-b-2");
    } else {
      btn.classList.remove("border-b-indigo-600", "text-indigo-600");
      btn.classList.add("border-b-2");
    }
  });

  categoryDivs.forEach((div, index) => {
    if (index === buttonIndex) {
      div.classList.remove("hidden");
    } else {
      div.classList.add("hidden");
    }
  });
}
