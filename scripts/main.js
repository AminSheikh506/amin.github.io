const myImage = document.querySelector("img");

myImage.addEventListener("click", () => {
  const mySrc = myImage.getAttribute("src");
  if (mySrc === "images/hehe.gif") {
    myImage.setAttribute("src", "images/ss.png");
  } else {
    myImage.setAttribute("src", "images/hehe.gif");
  }
});
let myButton = document.querySelector("button");
let myHeading = document.querySelector("h1");
function setUserName() {
    const myName = prompt("Please enter your name.");
    localStorage.setItem("name", myName);
    myHeading.textContent = `I have come for your soul, ${myName}`;
  }
  if (!localStorage.getItem("name")) {
    setUserName();
  } else {
    const storedName = localStorage.getItem("name");
    myHeading.textContent = `I have come for your soul, ${storedName}`;
  }
  myButton.addEventListener("click", () => {
    setUserName();
  });

  function setUserName() {
    const myName = prompt("Please enter your name.");
    if (!myName) {
      setUserName();
    } else {
      localStorage.setItem("name", myName);
      myHeading.textContent = `I have come for your soul, ${myName}`;
    }
  }