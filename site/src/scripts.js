const header = document.querySelector("header");
let activeElement = null;
let activeButton = null;

header.addEventListener("click", showProduct);

function showProduct(e) {
  if (!e.target.classList.contains("dropdown-btn")) {
    return;
  }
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

document.addEventListener("click", function (e) {
  if (!header.contains(e.target)) {
    closeActiveElement();
  }
});
