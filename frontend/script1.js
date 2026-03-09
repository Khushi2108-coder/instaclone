document.addEventListener("DOMContentLoaded", () => {

// ✅ SERVER HEALTH CHECK — warns you immediately if backend is not running
(async () => {
  try {
    const res = await fetch("http://localhost:5000/posts");
    if (!res.ok) throw new Error("Bad response: " + res.status);
    // Server is up — remove any existing warning
    const w = document.getElementById("server-warning");
    if (w) w.remove();
  } catch (err) {
    // Show a visible warning banner at the top of the page
    const warning = document.createElement("div");
    warning.id = "server-warning";
    warning.style.cssText = `
      position: fixed; top: 0; left: 0; right: 0; z-index: 99999;
      background: #e74c3c; color: white; text-align: center;
      padding: 10px 16px; font-size: 14px; font-family: sans-serif;
    `;
    warning.innerHTML = `
      ⚠️ <b>Backend server is not running.</b>
      Open a terminal and run:
      <code style="background:rgba(0,0,0,0.3);padding:2px 8px;border-radius:4px;margin:0 4px;">
        cd instabackend/backend &amp;&amp; node server.js
      </code>
      Posts and stories will not save until the server is started.
      <span onclick="this.parentElement.remove()" style="cursor:pointer;margin-left:12px;font-size:18px;">✕</span>
    `;
    document.body.prepend(warning);
  }
})();

const menuItems = [
  { icon: "home", label: "Home" },
  { icon: "search", label: "Search" },
  { icon: "explore", label: "Explore" },
  { icon: "movie", label: "Reels" },
  { icon: "send", label: "Messages" },
  { icon: "favorite", label: "Notifications" },
  { icon: "add_circle", label: "Create" },
  { icon: "insert_chart", label: "Dashboard" },
  { icon: "account_circle", label: "Profile" },
  { icon: "menu", label: "More", dropdown: true }
];


const users = [
  { username: "aman_cse", name: "Aman Singh", profile: "https://via.placeholder.com/40" },
  { username: "john_doe", name: "John Doe", profile: "https://via.placeholder.com/40" },
  { username: "sara_k", name: "Sara Kapoor", profile: "https://via.placeholder.com/40" },
  { username: "neha_01", name: "Neha Sharma", profile: "https://via.placeholder.com/40" },
];

const overlay = document.getElementById("searchOverlay");
const closeBtn = document.getElementById("closeSearchBtn");
const input = document.getElementById("searchInput");
const resultsBox = document.getElementById("searchResults");


function openSearchModule() {
  overlay.style.display = "flex";
  input.focus();
}

function closeSearchModule() {
  overlay.style.display = "none";
  input.value = "";
  resultsBox.innerHTML = '<p class="not-found">Start typing to search...</p>';
}

closeBtn.addEventListener("click", closeSearchModule);


input.addEventListener("input", () => {
  const query = input.value.toLowerCase().trim();
  if (!query) {
    resultsBox.innerHTML = '<p class="not-found">Start typing to search...</p>';
    return;
  }

  const filtered = users.filter(
    (u) =>
      u.username.toLowerCase().includes(query) ||
      u.name.toLowerCase().includes(query)
  );

  if (filtered.length > 0) {
    resultsBox.innerHTML = filtered
      .map(
        (u) => `
        <div class="user-item">
          <img src="${u.profile}" alt="${u.name}" />
          <div>
            <div class="username">${u.name}</div>
            <div class="user-handle">@${u.username}</div>
          </div>
        </div>
      `
      )
      .join("");
  } else {
    resultsBox.innerHTML = '<p class="not-found">User not found 😕</p>';
  }
});

const menuContainer = document.querySelector(".left_bar #menu");

if (menuContainer) {
  menuContainer.innerHTML = menuItems
    .map((item) => {
      if (item.dropdown) {
        return `
        <div class="items more">
          <span class="material-symbols-outlined">${item.icon}</span>${item.label}
          <div class="dropdown">
            <p>Settings</p>
            <p>Saved</p>
            <p>Help</p>
            <a href="login.html"><p>Switch account</p></a>
            <a href="signup.html"><p>New account</p></a>
            <a href="login.html"><p>Log out</p></a>
          </div>
        </div>`;
      } else {
        return `
        <div class="items">
          <span class="material-symbols-outlined">${item.icon}</span>${item.label}
        </div>`;
      }
    })
    .join("");
}


// Optional: Add click interactions for menu items
// =============== MENU CLICK HANDLER (updated) ===============
menuContainer?.addEventListener("click", (e) => {
  const item = e.target.closest(".items");
  if (!item) return;

  const label = item.textContent.trim().toLowerCase(); // get visible label text

  if (label.includes("home")) {
    window.location.href = "index1.html"; // redirect to home page
    return;
  }

  if (label.includes("search")) {
    openSearchModule();
    return;
  }

  if (label.includes("notifications")) {
  openNotificationModule();
  return;
}


  if (label.includes("messages")) {
  openMessageModule();
  return;
}

  
  if (label.includes("create")) {
  openCreatePost();
  return;
}

  if (label.includes("dashboard")) {
    alert("Dashboard coming soon!");
    return;
  }

  if (label.includes("profile")) {
    openProfilePage();
    return;
  }
});

// =================== NOTIFICATION MODULE ===================
const notificationOverlay = document.getElementById("notificationOverlay");
const closeNotificationBtn = document.getElementById("closeNotificationBtn");
const notificationList = document.getElementById("notificationList");

const notifications = [
  {
    name: "John Doe",
    profile: "https://via.placeholder.com/40",
    text: "started following you.",
    time: "2h ago"
  },
  {
    name: "Sara Kapoor",
    profile: "https://via.placeholder.com/40",
    text: "liked your post ❤️",
    time: "5h ago"
  },
  {
    name: "Neha Sharma",
    profile: "https://via.placeholder.com/40",
    text: "commented: 'Nice click!'",
    time: "1d ago"
  },
  {
    name: "Aman Singh",
    profile: "https://via.placeholder.com/40",
    text: "mentioned you in a story.",
    time: "3d ago"
  }
];

function openNotificationModule() {
  notificationOverlay.style.display = "flex";
  loadNotifications();
}

function closeNotificationModule() {
  notificationOverlay.style.display = "none";
  notificationList.innerHTML = "";
}

closeNotificationBtn.addEventListener("click", closeNotificationModule);

function loadNotifications() {
  if (notifications.length === 0) {
    notificationList.innerHTML = "<p class='not-found'>No new notifications 😴</p>";
    return;
  }

  notificationList.innerHTML = notifications
    .map(
      (n) => `
      <div class="notification-item">
        <img src="${n.profile}" alt="${n.name}" />
        <div>
          <div class="notification-text"><b>${n.name}</b> ${n.text}</div>
          <div class="notification-time">${n.time}</div>
        </div>
      </div>
    `
    )
    .join("");
}



// =============== SEARCH BAR FUNCTION ===============
function showSearchBar() {
  // Check if already visible
  let existing = document.querySelector(".searchBox");
  if (existing) {
    existing.remove(); // toggle off if clicked again
    return;
  }

  // Create search bar container
  const searchDiv = document.createElement("div");
  searchDiv.className = "searchBox";
  searchDiv.innerHTML = `
    <input type="text" id="searchInput" placeholder="Search user..." />
    <div class="results"></div>
  `;

  // Insert just below the Search menu item
  const searchItem = [...document.querySelectorAll(".items")]
  .find(i => i.childNodes[1]?.nodeValue?.trim().includes("Search"));
   if (searchItem) {
    searchItem.insertAdjacentElement("afterend", searchDiv);
  } else {
    console.error("Search menu item not found");
    return;
  }


  // Add typing event
  const input = searchDiv.querySelector("#searchInput");
  const resultsDiv = searchDiv.querySelector(".results");

  const dummyUsers = ["aman", "neha", "sid", "ritu", "rahul", "anita"]; // sample data

  input.addEventListener("input", () => {
    const query = input.value.toLowerCase();
    const filtered = dummyUsers.filter(u => u.includes(query));
    resultsDiv.innerHTML = filtered.length
      ? filtered.map(u => `<p>${u}</p>`).join("")
      : "<p>No results</p>";
  });
}


// ================== 2. FETCH & DISPLAY DATA ==================
const proxy = "https://cors-anywhere.herokuapp.com/";

const randomPage = Math.floor(Math.random() * 20) + 1;

Promise.all([
  fetch("https://jsonplaceholder.typicode.com/users").then(r => r.json()),
  fetch(`https://picsum.photos/v2/list?page=${randomPage}&limit=8`).then(r => r.json()),
  fetch("https://jsonplaceholder.typicode.com/posts?_limit=8").then(r => r.json())
])
.then(([usersData, imagesData, captionsData]) => {

  const users = usersData; // direct array

  const posts = users.map((user, i) => ({
    username: user.username,
    userImg: `https://i.pravatar.cc/150?img=${i+1}`, // fake profile pic
    postImg: imagesData[i]?.download_url,
    caption: captionsData[i]?.title,
    time: `${Math.floor(Math.random() * 10) + 1}h`
  }));

  // ✅ Store picsum users globally THEN call loadStories so it has the data
  window._picsumUsers = users;
  loadStories(); // ✅ called here — after _picsumUsers is ready
  renderPosts(posts);
  renderSuggestions(users);
});

// ================== 3. RENDER FUNCTIONS ==================
function renderStories(users) {

const storyContainer = document.querySelector(".story");
const username = localStorage.getItem("username") || "You";

let storiesHTML = `
<div class="items my-story">
<div class="profile add-story">
<div class="img">
<img src="https://i.pravatar.cc/150?img=10">
<span class="add-icon">+</span>
</div>
<p>${username}</p>
</div>
</div>
`;

storiesHTML += users.map((u,i)=>`
<div class="items user-story" data-img="https://picsum.photos/400/600?random=${i}">
<div class="profile">
<div class="img">
<img src="https://i.pravatar.cc/150?img=${i+20}">
</div>
<p>${u.username}</p>
</div>
</div>
`).join("");

storyContainer.innerHTML = storiesHTML;

}

const storyFile = document.getElementById("storyFile");
const storyViewer = document.getElementById("storyViewer");
const storyImage = document.getElementById("storyImage");
const storyUsername = document.getElementById("storyUsername");
const closeStory = document.getElementById("closeStory");

let myStory = null;

document.addEventListener("click", (e) => {

  // ✅ Clicking the + icon → trigger file upload (do NOT open story)
  if (e.target.classList.contains("add-icon")) {
    e.stopPropagation();
    storyFile.click();
    return;
  }

  // ✅ Clicking the profile image → open story (but NOT if + was clicked)
  const storyImg = e.target.closest(".user-story .img, .my-story .img");
  if (storyImg && !e.target.classList.contains("add-icon")) {
    const story = storyImg.closest(".user-story, .my-story");
    const storyId = story.dataset.storyId;
    const img = storyImageMap[storyId] || null;

    if (img) {
      openStory(img, story.querySelector("p").textContent, storyId);
    } else if (storyId === "mine") {
      // No story yet — prompt to add one
      storyFile.click();
    }
  }

});



// ✅ FIXED: UPLOAD STORY — saves to backend and reloads with all stories intact
storyFile.addEventListener("change", () => {
  const file = storyFile.files[0];
  if (!file) return;

  const reader = new FileReader();

  reader.onload = async function (e) {
    const username = localStorage.getItem("username") || "You";

    // ✅ Compress image before sending — raw base64 is too large for the server
    const compressed = await compressImage(e.target.result, 800, 0.7);
    myStory = compressed;

    try {
      const res = await fetch("http://localhost:5000/stories", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, image: compressed })
      });

      // ✅ Check if response is JSON before parsing (catches HTML error pages)
      const contentType = res.headers.get("content-type") || "";
      if (!contentType.includes("application/json")) {
        const text = await res.text();
        console.error("Non-JSON response:", text);
        alert("Server error (status " + res.status + "). Check your terminal for details.");
        return;
      }

      const data = await res.json();

      if (!res.ok) {
        alert("Server error: " + (data.message || res.status));
        return;
      }

      await loadStories();

    } catch (err) {
      console.error("Story save failed:", err);
      alert(
        "❌ Could not save story.\n\n" +
        "Make sure your backend is running:\n" +
        "  cd instabackend/backend\n" +
        "  node server.js\n\n" +
        "Error: " + err.message
      );
    }
  };

  reader.readAsDataURL(file);
  storyFile.value = ""; // reset so same file can be re-selected
});

// OPEN STORY
function openStory(img, user, storyId) {
  storyViewer.style.display = "flex";
  storyImage.src = img;
  storyUsername.textContent = user;

  // ✅ Show 3-dot menu only for your own story
  const loggedUser = localStorage.getItem("username") || "";
  const viewerMenu = document.getElementById("storyViewerMenu");
  const viewerDropdown = document.getElementById("storyViewerDropdown");

  if (user === loggedUser && storyId && storyId.startsWith("backend_")) {
    const realId = storyId.replace("backend_", "");
    viewerMenu.style.display = "block";
    viewerMenu.dataset.storyId = realId;
    viewerDropdown.style.display = "none"; // always close dropdown when opening
  } else {
    viewerMenu.style.display = "none";
    viewerDropdown.style.display = "none";
  }

  clearTimeout(window.storyTimer);
  window.storyTimer = setTimeout(() => {
    storyViewer.style.display = "none";
    viewerMenu.style.display = "none";
    viewerDropdown.style.display = "none";
  }, 5000);
}


// closeStory is handled in the story viewer menu section below




// ✅ Compress image using canvas before uploading (reduces base64 size from ~5MB to ~200KB)
function compressImage(dataUrl, maxWidth, quality) {
  return new Promise((resolve) => {
    const img = new Image();
    img.onload = () => {
      const canvas = document.createElement("canvas");
      let width = img.width;
      let height = img.height;

      // Scale down if wider than maxWidth
      if (width > maxWidth) {
        height = Math.round((height * maxWidth) / width);
        width = maxWidth;
      }

      canvas.width = width;
      canvas.height = height;
      const ctx = canvas.getContext("2d");
      ctx.drawImage(img, 0, 0, width, height);
      resolve(canvas.toDataURL("image/jpeg", quality));
    };
    img.src = dataUrl;
  });
}

// ✅ Story image map — stores images safely in JS (not in HTML attributes)
const storyImageMap = {};

async function loadStories() {
  const storyContainer = document.querySelector(".story");
  const username = localStorage.getItem("username") || "You";

  // Fetch saved stories from backend
  let backendStories = [];
  try {
    const res = await fetch("http://localhost:5000/stories");
    backendStories = await res.json();
  } catch (err) {
    console.warn("Could not load backend stories:", err);
  }

  // ✅ Check if logged-in user already has a saved story
  const myBackendStory = backendStories.find(s => s.username === username);
  if (myBackendStory) {
    // Store it in the map so clicking "my story" bubble opens it
    storyImageMap["mine"] = myBackendStory.image;
    myStory = myBackendStory.image;
  }

  // ✅ "My story" bubble — single bubble, with + to upload, click img to view
  let html = `
    <div class="items my-story" data-story-id="mine">
      <div class="profile add-story">
        <div class="img">
          <img src="${myStory ? myStory : 'https://i.pravatar.cc/150?img=10'}">
          <span class="add-icon">+</span>
        </div>
        <p>${username}</p>
      </div>
    </div>
  `;

  // ✅ Picsum / API stories
  const picsumUsers = window._picsumUsers || [];
  picsumUsers.forEach((u, i) => {
    const storyId = "picsum_" + i;
    storyImageMap[storyId] = "https://picsum.photos/400/600?random=" + i;
    html += `
      <div class="items user-story" data-story-id="${storyId}">
        <div class="profile">
          <div class="img">
            <img src="https://i.pravatar.cc/150?img=${i + 20}">
          </div>
          <p>${u.username}</p>
        </div>
      </div>
    `;
  });

  // ✅ Backend stories — SKIP logged-in user's own story (shown above as "my story")
  backendStories
    .filter(s => s.username !== username)
    .forEach(s => {
      const storyId = "backend_" + s.id;
      storyImageMap[storyId] = s.image;
      html += `
        <div class="items user-story" data-story-id="${storyId}" style="position:relative;">
          <div class="profile">
            <div class="img">
              <img src="https://i.pravatar.cc/150?u=${s.username}">
            </div>
            <p>${s.username}</p>
          </div>
        </div>
      `;
    });

  storyContainer.innerHTML = html;
}
// ✅ loadStories() is now called inside Promise.all after _picsumUsers is ready — not here



function renderPosts(posts) {
  const postContainer = document.querySelector(".post");
  posts.forEach(p => {
    postContainer.appendChild(createPostElement(p));
  });
}

function createPostElement(p) {
  const postDiv = document.createElement("div");
  postDiv.className = "main_post";
  // use p.id (backend) or null for picsum posts
  if (p.id) postDiv.dataset.postId = p.id;

  const loggedUser = (localStorage.getItem("username") || "").trim();
  const isOwner = p.username === loggedUser;
  // Debug: uncomment below if dots still don't show
  // console.log("Post owner:", p.username, "| Logged in:", loggedUser, "| isOwner:", isOwner);

  postDiv.innerHTML = `
    <div class="profile">
      <img src="${p.userImg || 'https://i.pravatar.cc/150?img=10'}" />
      <h3>${p.username}</h3> <span>· ${p.time || new Date(p.createdAt||Date.now()).toLocaleDateString()}</span>
      ${isOwner && p.id ? `
        <div class="post-menu-wrap">
          <span class="post-menu-btn material-symbols-outlined">more_horiz</span>
          <div class="post-dropdown" style="display:none;">
            <p class="post-edit-btn" data-id="${p.id}">✏️ Edit caption</p>
            <p class="post-delete-btn" data-id="${p.id}">🗑️ Delete post</p>
          </div>
        </div>` : ''}
    </div>
    <div class="img"><img src="${p.postImg || p.imageUrl}" /></div>
    <div class="engagement">
      <div class="left">
        <span class="material-symbols-outlined like">favorite</span>
        <span class="material-symbols-outlined">comment</span>
        <span class="material-symbols-outlined">send</span>
      </div>
      <div class="right">
        <span class="material-symbols-outlined">bookmark</span>
      </div>
    </div>
    <p class="post-caption"><b>${p.username}</b> <span class="caption-text">${p.caption || ''}</span></p>
  `;
  return postDiv;
}

function renderSuggestions(users) {
  const suggestionContainer = document.querySelector(".suggestion_section");

  // 🔴 DO NOT overwrite the whole container
  const list = document.createElement("div");
  list.className = "suggestion-list";

  list.innerHTML = `
    <div class="suggestion">
      <div class="profile"><p>Suggested for you</p></div>
      <div class="follow see">See All</div>
    </div>
  `;

  users.slice(0, 5).forEach((u, i) => {
    const div = document.createElement("div");
    div.className = "suggestion";

    div.innerHTML = `
      <div class="profile">
        <div class="img">
          <img src="https://i.pravatar.cc/150?img=${i + 20}">
        </div>
        <div>
          <h3>${u.name}</h3>
          <p>${u.username}</p>
        </div>
      </div>
      <div class="follow">Follow</div>
    `;

    list.appendChild(div);
  });

  suggestionContainer.appendChild(list); // ✅ SAFE
}

// ================== 4. LIKE INTERACTION ==================
document.addEventListener("click", (e) => {
  const likeBtn = e.target.closest(".like");
  if (!likeBtn) return;

  // Toggle 'liked' class
  likeBtn.classList.toggle("liked");

  // Apply color and filled effect for Material Symbols
  if (likeBtn.classList.contains("liked")) {
    likeBtn.style.color = "red";
    likeBtn.style.fontVariationSettings = "'FILL' 1"; // ❤️ filled heart
  } else {
    likeBtn.style.color = "";
    likeBtn.style.fontVariationSettings = "'FILL' 0"; // ♡ outline
  }
});

// =================== SAVE (BOOKMARK) INTERACTION ===================
document.addEventListener("click", (e) => {
  const saveBtn = e.target.closest(".material-symbols-outlined");

  // check if clicked element is a bookmark icon
  if (!saveBtn || saveBtn.textContent.trim() !== "bookmark") return;

  // Toggle 'saved' state
  saveBtn.classList.toggle("saved");

  if (saveBtn.classList.contains("saved")) {
    saveBtn.style.color = "white"; // change color to indicate saved
    saveBtn.style.fontVariationSettings = "'FILL' 1"; // filled bookmark
  } else {
    saveBtn.style.color = ""; // revert to normal
    saveBtn.style.fontVariationSettings = "'FILL' 0"; // outline bookmark
  }
});

// =================== MESSAGE MODULE ===================
const msgUsers = [
  { username: "aman_cse", name: "Aman Singh", profile: "https://via.placeholder.com/40" },
  { username: "john_doe", name: "John Doe", profile: "https://via.placeholder.com/40" },
  { username: "sara_k", name: "Sara Kapoor", profile: "https://via.placeholder.com/40" },
  { username: "neha_01", name: "Neha Sharma", profile: "https://via.placeholder.com/40" },
];

const messageOverlay = document.getElementById("messageOverlay");
const closeMessageBtn = document.getElementById("closeMessageBtn");
const messageUserInput = document.getElementById("messageUserInput");
const messageUserResults = document.getElementById("messageUserResults");
const chatArea = document.getElementById("chatArea");
const chatHeader = document.getElementById("chatHeader");
const chatMessages = document.getElementById("chatMessages");
const chatInput = document.getElementById("chatInput");
const sendMessageBtn = document.getElementById("sendMessageBtn");

function openMessageModule() {
  messageOverlay.style.display = "flex";
  messageUserInput.focus();
}

function closeMessageModule() {
  messageOverlay.style.display = "none";
  chatArea.style.display = "none";
  messageUserInput.value = "";
  messageUserResults.innerHTML = '<p class="not-found">Start typing a username...</p>';
  chatMessages.innerHTML = "";
}

closeMessageBtn.addEventListener("click", closeMessageModule);

// Search user to chat with
messageUserInput.addEventListener("input", () => {
  const query = messageUserInput.value.toLowerCase().trim();
  if (!query) {
    messageUserResults.innerHTML = '<p class="not-found">Start typing a username...</p>';
    return;
  }

  const filtered = msgUsers.filter(
    (u) =>
      u.username.toLowerCase().includes(query) ||
      u.name.toLowerCase().includes(query)
  );

  if (filtered.length > 0) {
    messageUserResults.innerHTML = filtered
      .map(
        (u) => `
        <div class="user-item" data-username="${u.username}" data-name="${u.name}">
          <img src="${u.profile}" alt="${u.name}" width="40" height="40"/>
          <div>
            <div class="username">${u.name}</div>
            <div class="user-handle">@${u.username}</div>
          </div>
        </div>
      `
      )
      .join("");
  } else {
    messageUserResults.innerHTML = '<p class="not-found">User not found 😕</p>';
  }
});

// Select user to start chat
messageUserResults.addEventListener("click", (e) => {
  const userItem = e.target.closest(".user-item");
  if (!userItem) return;
  const name = userItem.dataset.name;
  chatHeader.textContent = `Chat with ${name}`;
  chatArea.style.display = "block";
  messageUserResults.innerHTML = "";
  messageUserInput.value = name;
});

// Send message
sendMessageBtn.addEventListener("click", () => {
  const msg = chatInput.value.trim();
  if (!msg) return;
  const msgDiv = document.createElement("div");
  msgDiv.className = "chat-message";
  msgDiv.textContent = msg;
  chatMessages.appendChild(msgDiv);
  chatInput.value = "";
  chatMessages.scrollTop = chatMessages.scrollHeight;
});


// ================== 5. MORE DROPDOWN TOGGLE ==================
// ================== 5. MORE DROPDOWN TOGGLE ==================
const moreItem = document.querySelector(".items.more");
const dropdown = moreItem?.querySelector(".dropdown");

if (moreItem && dropdown) {
  moreItem.addEventListener("click", (e) => {
    e.stopPropagation(); // prevent closing instantly
    dropdown.classList.toggle("show");
  });

  // Optional: click outside to close
  document.addEventListener("click", () => {
    dropdown.classList.remove("show");
  });
}
// ================== 6. FOLLOW BUTTON TOGGLE ==================
document.addEventListener("click", (e) => {
  if (e.target.classList.contains("follow")) {
    const btn = e.target;
    
    // Toggle between Follow and Following
    if (btn.textContent.trim() === "Follow") {
      btn.textContent = "Following";
      btn.style.background = "#48555e";
      btn.style.color = "#fff";
    } else {
      btn.textContent = "Follow";
      btn.style.background = "#48555e";
      btn.style.color = "#fff";
    }
  }
});


// ================== SUGGESTION TOGGLE ==================
// ================== SUGGESTION TOGGLE ==================
const panel = document.getElementById("suggestionSection");
const toggle = document.getElementById("suggestionToggle");
const icon = toggle.querySelector("span");

let isHidden = false;

toggle.addEventListener("click", () => {
  isHidden = !isHidden;

  panel.classList.toggle("hidden");
  document.querySelector(".instagram")
          .classList.toggle("panel-closed");

  if (isHidden) {
    icon.textContent = "chevron_left";
  } else {
    icon.textContent = "chevron_right";
  }
});
// ================= CREATE POST MODULE =================

// ================= CREATE POST PANEL =================
const createPanel = document.getElementById("createPanel");
const closeCreatePanel = document.getElementById("closeCreatePanel");
const submitPost = document.getElementById("submitPost");
const postFile = document.getElementById("postFile");
const postCaption = document.getElementById("postCaption");


// OPEN PANEL
function openCreatePost(){
  createPanel.classList.add("active");
}


// CLOSE PANEL
closeCreatePanel.onclick = ()=>{
  createPanel.classList.remove("active");
};



// ✅ FIXED: CREATE POST — saves to backend AND updates DOM
submitPost.addEventListener("click", () => {

  const file = postFile.files[0];
  const caption = postCaption.value;
  const username = localStorage.getItem("username") || "User";

  if (!file) {
    alert("Please select an image");
    return;
  }

  const reader = new FileReader();

  reader.onload = async function (e) {
    const imageUrl = await compressImage(e.target.result, 1080, 0.8);

    let postId = null;

    // Save to backend
    try {
      const res = await fetch("http://localhost:5000/createPost", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, caption, imageUrl })
      });
      const data = await res.json();
      if (!data.success) {
        alert("Failed to save post: " + data.message);
        return;
      }
      postId = data.post.id; // ✅ grab id here, inside try where data is in scope
    } catch (err) {
      alert("Could not reach server. Is it running?");
      return;
    }

    // ✅ Update DOM — postId is now accessible here
    const newPost = createPostElement({
      id: postId,
      username,
      caption,
      imageUrl,
      createdAt: new Date().toISOString()
    });

    const storySection = document.querySelector(".story");
    if (storySection) {
      storySection.insertAdjacentElement("afterend", newPost);
    }
  };

  reader.readAsDataURL(file);

  createPanel.classList.remove("active");
  postFile.value = "";
  postCaption.value = "";
});

// ✅ Load saved posts from backend on page load
async function loadPostsFromBackend() {
  try {
    const res = await fetch("http://localhost:5000/posts");
    const savedPosts = await res.json();
    if (!savedPosts.length) return;
    const postContainer = document.querySelector(".post");
    savedPosts.forEach(p => {
      postContainer.appendChild(createPostElement(p));
    });
  } catch (err) {
    console.warn("Could not load saved posts:", err);
  }
}
loadPostsFromBackend();

// ================= STORY VIEWER MENU HANDLERS =================

const storyViewerMenuBtn    = document.getElementById("storyViewerMenuBtn");
const storyViewerDropdown   = document.getElementById("storyViewerDropdown");
const storyViewerMenu       = document.getElementById("storyViewerMenu");
const storyViewerUpdateBtn  = document.getElementById("storyViewerUpdate");
const storyViewerDeleteBtn  = document.getElementById("storyViewerDelete");

// Toggle dropdown
storyViewerMenuBtn.addEventListener("click", (e) => {
  e.stopPropagation();
  storyViewerDropdown.style.display =
    storyViewerDropdown.style.display === "block" ? "none" : "block";
});

// Close dropdown when clicking elsewhere inside viewer
storyViewer.addEventListener("click", (e) => {
  if (!e.target.closest("#storyViewerMenu")) {
    storyViewerDropdown.style.display = "none";
  }
});

// CLOSE STORY — also hide menu
document.getElementById("closeStory").onclick = () => {
  storyViewer.style.display = "none";
  storyViewerMenu.style.display = "none";
  storyViewerDropdown.style.display = "none";
};

// DELETE STORY
storyViewerDeleteBtn.addEventListener("click", async () => {
  const id = storyViewerMenu.dataset.storyId;
  if (!id || !confirm("Delete your story?")) return;

  try {
    const res = await fetch(`http://localhost:5000/stories/${id}`, { method: "DELETE" });
    const data = await res.json();
    if (data.success) {
      myStory = null;
      storyImageMap["mine"] = null;
      storyViewer.style.display = "none";
      storyViewerMenu.style.display = "none";
      await loadStories();
    } else {
      alert("Delete failed: " + data.message);
    }
  } catch (err) {
    alert("Server error: " + err.message);
  }
});

// UPDATE STORY — file picker
const storyUpdateInput = document.createElement("input");
storyUpdateInput.type = "file";
storyUpdateInput.accept = "image/*";
storyUpdateInput.style.display = "none";
document.body.appendChild(storyUpdateInput);

storyViewerUpdateBtn.addEventListener("click", () => {
  storyViewerDropdown.style.display = "none";
  storyUpdateInput.click();
});

storyUpdateInput.addEventListener("change", () => {
  const file = storyUpdateInput.files[0];
  const id = storyViewerMenu.dataset.storyId;
  if (!file || !id) return;

  const reader = new FileReader();
  reader.onload = async function(e) {
    const compressed = await compressImage(e.target.result, 800, 0.7);
    try {
      const res = await fetch(`http://localhost:5000/stories/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ image: compressed })
      });
      const data = await res.json();
      if (data.success) {
        myStory = compressed;
        storyImageMap["mine"] = compressed;
        // Update the image live inside the viewer
        document.getElementById("storyImage").src = compressed;
        await loadStories();
      } else {
        alert("Update failed: " + data.message);
      }
    } catch (err) {
      alert("Server error: " + err.message);
    }
    storyUpdateInput.value = "";
  };
  reader.readAsDataURL(file);
});


// ================= POST CRUD HANDLERS =================

// Toggle 3-dot dropdown
document.addEventListener("click", (e) => {
  // Toggle open
  if (e.target.classList.contains("post-menu-btn")) {
    e.stopPropagation();
    const dropdown = e.target.nextElementSibling;
    const allDropdowns = document.querySelectorAll(".post-dropdown");
    allDropdowns.forEach(d => { if (d !== dropdown) d.style.display = "none"; });
    dropdown.style.display = dropdown.style.display === "block" ? "none" : "block";
    return;
  }
  // Close on outside click
  if (!e.target.closest(".post-menu-wrap")) {
    document.querySelectorAll(".post-dropdown").forEach(d => d.style.display = "none");
  }
});

// DELETE POST
document.addEventListener("click", async (e) => {
  if (!e.target.classList.contains("post-delete-btn")) return;
  const id = e.target.dataset.id;
  if (!confirm("Delete this post?")) return;

  try {
    const res = await fetch(`http://localhost:5000/posts/${id}`, { method: "DELETE" });
    const data = await res.json();
    if (data.success) {
      // Remove from DOM
      const postEl = document.querySelector(`.main_post[data-post-id="${id}"]`);
      if (postEl) postEl.remove();
    } else {
      alert("Delete failed: " + data.message);
    }
  } catch (err) {
    alert("Server error: " + err.message);
  }
});

// EDIT POST CAPTION
document.addEventListener("click", async (e) => {
  if (!e.target.classList.contains("post-edit-btn")) return;
  const id = e.target.dataset.id;
  const postEl = document.querySelector(`.main_post[data-post-id="${id}"]`);
  const captionSpan = postEl?.querySelector(".caption-text");
  const currentCaption = captionSpan?.textContent || "";

  // Inline edit — replace caption text with input
  const input = document.createElement("input");
  input.type = "text";
  input.value = currentCaption;
  input.style.cssText = "background:#1a1a1a;color:#fff;border:1px solid #555;border-radius:6px;padding:4px 8px;width:70%;font-size:14px;";

  const saveBtn = document.createElement("button");
  saveBtn.textContent = "Save";
  saveBtn.style.cssText = "margin-left:8px;background:#0095f6;color:#fff;border:none;border-radius:6px;padding:4px 12px;cursor:pointer;font-size:13px;";

  const cancelBtn = document.createElement("button");
  cancelBtn.textContent = "Cancel";
  cancelBtn.style.cssText = "margin-left:4px;background:#444;color:#fff;border:none;border-radius:6px;padding:4px 12px;cursor:pointer;font-size:13px;";

  const captionP = postEl.querySelector(".post-caption");
  captionP.innerHTML = "";
  captionP.appendChild(input);
  captionP.appendChild(saveBtn);
  captionP.appendChild(cancelBtn);

  // Close the dropdown
  postEl.querySelector(".post-dropdown").style.display = "none";
  input.focus();

  cancelBtn.onclick = () => {
    captionP.innerHTML = `<b>${postEl.querySelector("h3").textContent}</b> <span class="caption-text">${currentCaption}</span>`;
  };

  saveBtn.onclick = async () => {
    const newCaption = input.value.trim();
    try {
      const res = await fetch(`http://localhost:5000/posts/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ caption: newCaption })
      });
      const data = await res.json();
      if (data.success) {
        captionP.innerHTML = `<b>${postEl.querySelector("h3").textContent}</b> <span class="caption-text">${newCaption}</span>`;
      } else {
        alert("Update failed: " + data.message);
        captionP.innerHTML = `<b>${postEl.querySelector("h3").textContent}</b> <span class="caption-text">${currentCaption}</span>`;
      }
    } catch (err) {
      alert("Server error: " + err.message);
    }
  };
});

// ======================================================
//  PROFILE PAGE
// ======================================================

let currentProfileAvatar = null;

// ── Populate DOB dropdowns ──────────────────────────────
function populateDOBDropdowns(savedDay, savedMonth, savedYear) {
  const dayEl   = document.getElementById("editDay");
  const monthEl = document.getElementById("editMonth");
  const yearEl  = document.getElementById("editYear");

  const months = ["January","February","March","April","May","June",
                  "July","August","September","October","November","December"];

  dayEl.innerHTML   = Array.from({length:31},(_,i)=>`<option value="${i+1}">${i+1}</option>`).join("");
  monthEl.innerHTML = months.map((m,i)=>`<option value="${i+1}">${m}</option>`).join("");
  const curYear = new Date().getFullYear();
  yearEl.innerHTML  = Array.from({length:100},(_,i)=>`<option value="${curYear-i}">${curYear-i}</option>`).join("");

  if (savedDay)   dayEl.value   = savedDay;
  if (savedMonth) monthEl.value = savedMonth;
  if (savedYear)  yearEl.value  = savedYear;
}

// ── Open profile page ───────────────────────────────────
async function openProfilePage() {
  const username = (localStorage.getItem("username") || "").trim();
  if (!username) { alert("Please log in first."); return; }

  document.getElementById("profileOverlay").style.display = "block";
  document.body.style.overflow = "hidden";
  document.getElementById("profilePostsGrid").innerHTML = `<p class="no-posts-msg">Loading...</p>`;

  try {
    const [userRes, postsRes] = await Promise.all([
      fetch(`http://localhost:5000/user/${username}`),
      fetch(`http://localhost:5000/posts/user/${username}`)
    ]);
    const userData  = await userRes.json();
    const userPosts = await postsRes.json();

    if (!userData.success) { alert("Could not load profile."); return; }
    const u = userData.user;

    // Avatar
    const avatarSrc = u.avatar || `https://i.pravatar.cc/150?u=${username}`;
    document.getElementById("profileAvatar").src     = avatarSrc;
    document.getElementById("editAvatarPreview").src = avatarSrc;
    currentProfileAvatar = null; // reset — only set if user picks new photo

    // Display info
    document.getElementById("profileUsername").textContent = u.username;
    document.getElementById("profileFullName").textContent = u.fullName || "";
    document.getElementById("profileBio").textContent      = u.bio || "";
    document.getElementById("profileEmail").textContent    = u.emailOrMobile || "";
    document.getElementById("profileJoined").textContent   =
      u.createdAt ? "Joined " + new Date(u.createdAt).toLocaleDateString("en-IN",{month:"long",year:"numeric"}) : "";

    document.getElementById("statPosts").textContent = userPosts.length;

    // Pre-fill edit form with ALL signup fields
    document.getElementById("editFullName").value  = u.fullName || "";
    document.getElementById("editUsername").value  = u.username || "";
    document.getElementById("editEmail").value     = u.emailOrMobile || "";
    document.getElementById("editBio").value       = u.bio || "";
    document.getElementById("editPassword").value  = "";

    // DOB
    const dob = u.dateOfBirth || {};
    populateDOBDropdowns(dob.day, dob.month, dob.year);

    // Posts grid
    const grid = document.getElementById("profilePostsGrid");
    if (!userPosts.length) {
      grid.innerHTML = `<p class="no-posts-msg">No posts yet.</p>`;
    } else {
      grid.innerHTML = "";
      userPosts.forEach(p => {
        const thumb = document.createElement("div");
        thumb.className = "profile-post-thumb";
        thumb.innerHTML = `<img src="${p.imageUrl}" loading="lazy"/><div class="thumb-overlay"></div>`;
        thumb.addEventListener("click", () => openPostLightbox(p));
        grid.appendChild(thumb);
      });
    }
  } catch(err) {
    console.error(err);
    document.getElementById("profilePostsGrid").innerHTML =
      `<p class="no-posts-msg">Could not load. Is server running?</p>`;
  }
}

function closeProfilePage() {
  document.getElementById("profileOverlay").style.display = "none";
  document.body.style.overflow = "";
  document.getElementById("editProfileModal").classList.remove("open");
}

// ── Wire up buttons ──────────────────────────────────────

document.getElementById("closeProfileBtn").onclick = closeProfilePage;

document.getElementById("editProfileBtn").onclick = () => {
  document.getElementById("editProfileModal").classList.add("open");
};

document.getElementById("closeEditProfile").onclick = () => {
  document.getElementById("editProfileModal").classList.remove("open");
};

// Avatar preview when user picks new photo
document.getElementById("editAvatarInput").addEventListener("change", async (e) => {
  const file = e.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = async (ev) => {
    const compressed = await compressImage(ev.target.result, 300, 0.8);
    currentProfileAvatar = compressed;
    document.getElementById("editAvatarPreview").src = compressed;
    document.getElementById("profileAvatar").src     = compressed;
  };
  reader.readAsDataURL(file);
});

// ── Save profile ─────────────────────────────────────────
document.getElementById("saveProfileBtn").onclick = async () => {
  const username = (localStorage.getItem("username") || "").trim();
  const fullName = document.getElementById("editFullName").value.trim();
  const email    = document.getElementById("editEmail").value.trim();
  const bio      = document.getElementById("editBio").value.trim();
  const password = document.getElementById("editPassword").value.trim();
  const day      = document.getElementById("editDay").value;
  const month    = document.getElementById("editMonth").value;
  const year     = document.getElementById("editYear").value;

  const btn = document.getElementById("saveProfileBtn");
  btn.textContent = "Saving...";
  btn.disabled = true;

  const body = {
    fullName,
    emailOrMobile: email,
    bio,
    dateOfBirth: { day, month, year }
  };
  if (password)              body.password = password;
  if (currentProfileAvatar)  body.avatar   = currentProfileAvatar;

  try {
    const res  = await fetch(`http://localhost:5000/user/${username}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body)
    });
    const data = await res.json();

    if (data.success) {
      // Update visible profile immediately
      document.getElementById("profileFullName").textContent = fullName;
      document.getElementById("profileBio").textContent      = bio;
      document.getElementById("profileEmail").textContent    = email;
      document.getElementById("editProfileModal").classList.remove("open");

      btn.textContent = "✓ Saved!";
      btn.style.background = "#2ecc71";
      setTimeout(() => {
        btn.textContent = "Save Changes";
        btn.style.background = "";
        btn.disabled = false;
      }, 1800);
    } else {
      alert("Save failed: " + data.message);
      btn.textContent = "Save Changes";
      btn.disabled = false;
    }
  } catch(err) {
    alert("Server error: " + err.message);
    btn.textContent = "Save Changes";
    btn.disabled = false;
  }
};

// ── Post Lightbox ────────────────────────────────────────
function openPostLightbox(post) {
  document.getElementById("lightboxImg").src              = post.imageUrl;
  document.getElementById("lightboxCaption").textContent  = post.caption || "";
  document.getElementById("postLightbox").style.display   = "flex";
}

// ✅ Close lightbox — cross button
document.getElementById("closeLightbox").onclick = () => {
  document.getElementById("postLightbox").style.display = "none";
};

// ✅ Close lightbox — click outside image
document.getElementById("postLightbox").onclick = (e) => {
  if (e.target === document.getElementById("postLightbox")) {
    document.getElementById("postLightbox").style.display = "none";
  }
};

// ── Click on post profile picture → open profile ─────────
document.addEventListener("click", (e) => {
  if (e.target.closest(".main_post .profile img")) {
    openProfilePage();
  }
});

}); // end DOMContentLoaded