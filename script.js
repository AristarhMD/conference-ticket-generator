const formEl = document.querySelector("form");
const uploadDiv = document.querySelector(".upload-div");
const uploadAvatarInput = document.querySelector("#upload-input");
const avatarImg = document.querySelector(".upload-file");
const avatarActionDiv = document.querySelector(".upload-info");
const avatarUploadBtns = document.querySelector(".upload-btns");

formEl.addEventListener("submit", (e) => {
  e.preventDefault();
  console.log("form submitted");
});

uploadDiv.addEventListener("click", focusAndClick);

function focusAndClick() {
  console.log("clicked", this);
  uploadAvatarInput.focus();
  uploadAvatarInput.click();
}

uploadAvatarInput.addEventListener("change", (e) => {
  const file = e.target.files[0];
  const imgURL = URL.createObjectURL(file);

  if (file) {
    uploadDiv.removeEventListener("click", focusAndClick, true);
  }

  avatarImg.querySelector("img").classList.add("hidden");
  avatarImg.style.backgroundImage = `url('${imgURL}')`;

  avatarActionDiv.querySelector("p").classList.add("hidden");
  avatarActionDiv.querySelector(".upload-btns").classList.remove("hidden");
});

// avatarUploadBtns.forEach

avatarUploadBtns.addEventListener("click", (e) => {
  let listOfClass = e.target.classList;

  if (listOfClass.contains("btn-upload-remove")) {
    console.log("pressed remove");
  } else if (listOfClass.contains("btn-upload-change")) {
    focusAndClick();
  }
});
