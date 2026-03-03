function a() {
  b();
}

function b() {
  console.log("გამარჯობა");
}

a();

function factorial(n) {
  if (n <= 1) {
    return n;
  }
  return n * factorial(n - 1);
}

console.log(factorial(-1));

const section = document.querySelector("section");
const link = document.querySelector("a");

// Check content of section
console.log(section.textContent);
console.log(section.innerText);
console.log(section.innerHTML);

// Manipulate classes and attributes
section.classList.add("red");
section.className = "red";
link.setAttribute("href", "#header");
console.log(link.href);

const input = document.querySelector("input");
input.type = "checkbox";

// Optional attributes
input.placeholder = "eurotiueo";
input.disabled = true;

input.checked = false;
input.hidden = true;
input.src = "image link";
input.alt = "alt text";

function hi() {
  alert("hello");
}

const btn = document.querySelector("#btn");

btn.addEventListener("click", function (event) {
  console.log(event.target);
});

const div = document.querySelector("div");

let para = document.createElement("p");
let para1 = document.createElement("p");
para.textContent = "some text";
para1.textContent = "some text12";

div.appendChild(para);
div.prepend(para);
div.prepend(para1);

div.append("asdasd", para, "textsada");
