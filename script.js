const logoBtn = document.querySelector(".logo-btn");
const dataDiv = document.querySelector(".data-div");
const formEl = document.querySelector("form");
const uploadDiv = document.querySelector(".upload-div");
const uploadAvatarInput = document.querySelector("#upload-input");
const avatarImg = document.querySelector(".upload-file");
const avatarActionDiv = document.querySelector(".upload-info");
const avatarUploadBtns = document.querySelector(".upload-btns");

const ticketDiv = document.querySelector(".ticket");
const ticketUserName = document.querySelector(".user-full-name");
const ticketUserMail = document.querySelector(".user-email");
const ticketFullName = document.querySelector(".ticket-full-name");
const ticketGitHub = document.querySelector(".ticket-github");
const ticketUserAvatar = document.querySelector(".user-avatar");

// Initialization of the page
function initialization() {
  formEl.reset();
  dataDiv.classList.remove("hidden");
  ticketDiv.classList.add("hidden");
  avatarActionDiv.querySelector("p").classList.remove("hidden");
  avatarActionDiv.querySelector(".upload-btns").classList.add("hidden");

  avatarImg.querySelector("img").classList.remove("hidden");
  avatarImg.style.backgroundImage = "";

  resetValueAvatar();
  uploadDiv.addEventListener("click", focusAndClick);
}

// Logo pressing to reset all
logoBtn.addEventListener("click", () => {
  initialization();
});

// Form submitting?
formEl.addEventListener("submit", (e) => {
  const checkResult = [];
  const formData = new FormData(formEl);
  const data = Object.fromEntries(formData);
  for (const [key, value] of Object.entries(data)) {
    let result = checkInputs(key, value);
    checkResult.push(result);
  }

  e.preventDefault();

  if (checkResult.includes(false)) {
    return;
  } else {
    ticketInserting(data);
  }
});

// Insert info from the form to the ticket div
function ticketInserting(data) {
  dataDiv.classList.add("hidden");
  ticketDiv.classList.remove("hidden");
  const { "upload-input": avatar, "full-name": name, email, github } = data;
  const imgURL = URL.createObjectURL(avatar);

  ticketUserName.textContent = name;
  ticketFullName.textContent = name;
  ticketUserMail.textContent = email;
  ticketGitHub.textContent = github;
  ticketUserAvatar.src = `${imgURL}`;
  formEl.reset();
}

// Check inputs All
function checkInputs(key, value) {
  if (key !== "upload-input") {
    let endOfAnswer;
    const parentEl = document.querySelector(`.${key}`).parentElement;
    const textDiv = parentEl.querySelector(".info-div");
    const textInf = parentEl.querySelector(".info");

    if (key === "full-name") {
      endOfAnswer = "full name";
    } else if (key === "email") {
      endOfAnswer = "email address";
    } else if (key === "github") {
      endOfAnswer = "github username";
    }

    if (value.length === 0) {
      parentEl.classList.add("error");
      textDiv.classList.remove("hidden");
      answer = `Please enter a valid ${endOfAnswer}.`;
      return false;
    } else {
      parentEl.classList.remove("error");
      textDiv.classList.add("hidden");
      return true;
    }
  } else {
    let result = checkUpload(value);
    return result;
  }
}

// Check specific upload input
function checkUpload(file) {
  const imgURL = URL.createObjectURL(file);
  const parentEl = uploadAvatarInput.parentElement.parentElement;
  const textInfo = parentEl.querySelector(".info");

  let answer = "Upload your photo (JPG or PNG, max size: 500KB).";
  const limit = 500000;
  const type = file.type;
  const size = file.size;
  let isOk = true;

  const checkType =
    type === "image/jpeg" || type === "image/jpeg" || type === "image/png";

  if (size === 0) {
    answer = `Can't be empty. Please upload a photo under 500KB.`;
    isOk = false;
  } else if (size > limit) {
    answer = `File too large. Please upload a photo under 500KB.`;
    isOk = false;
  } else if (!checkType) {
    answer = `File wrong format. Please upload a photo as JPG or PNG.`;
    isOk = false;
  }

  if (isOk) {
    updateUploadAvatar(parentEl, textInfo, imgURL, answer);
  } else {
    resetUploadAvatar(parentEl, textInfo, answer);
  }
  return isOk;
}

// Listener click on the whole div for uploading
uploadDiv.addEventListener("click", (e) => {
  focusAndClick(e);
});

// Focus and click the upload input
function focusAndClick(e) {
  const pressedInput =
    e.target.classList.contains("upload-input") ||
    e.target.classList.contains("btn-upload-remove");
  uploadAvatarInput.focus();
  if (pressedInput) return;
  uploadAvatarInput.click();
}

// Listener for changes in the file intput and request of checking input
uploadAvatarInput.addEventListener("change", (e) => {
  const file = e.target.files[0];

  if (file) {
    checkUpload(file);
  }
});

// Update of the img and showing btn on the main div when uploaded
function updateUploadAvatar(parentEl, textInfo, imgURL, answer) {
  uploadDiv.removeEventListener("click", focusAndClick);
  avatarImg.querySelector("img").classList.add("hidden");
  avatarImg.style.backgroundImage = `url('${imgURL}')`;

  avatarActionDiv.querySelector("p").classList.add("hidden");
  avatarActionDiv.querySelector(".upload-btns").classList.remove("hidden");

  parentEl.classList.remove("error");
  textInfo.textContent = answer;
}

// Reset upload div on the main div to the itial state
function resetUploadAvatar(parentEl, textInfo, answer) {
  parentEl.classList.add("error");
  avatarActionDiv.querySelector("p").classList.remove("hidden");
  avatarActionDiv.querySelector(".upload-btns").classList.add("hidden");

  avatarImg.querySelector("img").classList.remove("hidden");
  avatarImg.style.backgroundImage = "";

  textInfo.textContent = answer;
  resetValueAvatar();
  uploadDiv.addEventListener("click", focusAndClick);
}

// Reset value of the input file
function resetValueAvatar() {
  uploadAvatarInput.value = "";
}

// Listener of the btns click when btns are showing
avatarUploadBtns.addEventListener("click", (e) => {
  let listOfClass = e.target.classList;

  if (listOfClass.contains("btn-upload-remove")) {
    const parentEl = uploadAvatarInput.parentElement.parentElement;
    const textInfo = parentEl.querySelector(".info");
    let answer = "Upload your photo (JPG or PNG, max size: 500KB).";

    resetUploadAvatar(parentEl, textInfo, answer);
  } else if (listOfClass.contains("btn-upload-change")) {
    focusAndClick();
  }
});
