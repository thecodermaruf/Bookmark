let siteName = document.getElementById("siteName");
let siteUrl = document.getElementById("siteUrl");
let addBtn = document.getElementById("addBtn");
let bookmarkList = document.getElementById("bookmarkList");

let bookmarks = JSON.parse(localStorage.getItem("bookmarks")) || [];

addBtn.addEventListener("click", function () {
  let name = siteName.Value.trim();
  let url = siteUrl.Value.trim();

  if (!name || !url) {
    alert("Submit you data");
    return;
  }

  bookmarks.push({ name, url });

  localStorage.setItem("bookmarks", JSON.stringify(bookmarks));
});
