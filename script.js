let siteName = document.getElementById("siteName");
let siteUrl = document.getElementById("siteUrl");
let addBtn = document.getElementById("addBtn");
let bookmarkList = document.getElementById("bookmarkList");

let bookmarks = JSON.parse(localStorage.getItem("bookmarks")) || [];

function displayBookmarks() {
  bookmarkList.innerHTML = "";

  bookmarks.forEach((bookmark, index) => {
    bookmarkList.innerHTML += `
      <div class="bookmark">
        <a href="${bookmark.url}" target="_blank">
          ${bookmark.name}
        </a>
        <button class="delete" onclick="deleteBookmark(${index})">
          Delete
        </button>
      </div>
    `;
  });
}

addBtn.addEventListener("click", function () {
  let name = siteName.value.trim();
  let url = siteUrl.value.trim();

  if (!name || !url) {
    alert("সব তথ্য দিন");
    return;
  }

  bookmarks.push({ name, url });

  localStorage.setItem("bookmarks", JSON.stringify(bookmarks));

  siteName.value = "";
  siteUrl.value = "";

  displayBookmarks();
});

function deleteBookmark(index) {
  bookmarks.splice(index, 1);
  localStorage.setItem("bookmarks", JSON.stringify(bookmarks));
  displayBookmarks();
}

displayBookmarks();
