document.addEventListener("DOMContentLoaded", function () {
  // Initialize local storage if empty
  if (!localStorage.getItem("studyResources")) {
    localStorage.setItem(
      "studyResources",
      JSON.stringify({
        videos: [],
        notes: [],
        cheatsheets: []
      })
    );
  }

  // Get resources from local storage
  const resources = JSON.parse(localStorage.getItem("studyResources"));

  // Tab functionality
  const tabBtns = document.querySelectorAll(".tab-btn");
  const tabContents = document.querySelectorAll(".tab-content");

  tabBtns.forEach((btn) => {
    btn.addEventListener("click", function () {
      const tabId = this.getAttribute("data-tab");

      tabBtns.forEach((btn) => btn.classList.remove("active"));
      tabContents.forEach((content) => content.classList.remove("active"));

      this.classList.add("active");
      document.getElementById(tabId).classList.add("active");

      // Load content when tab is clicked
      if (tabId === "videos") loadVideos();
      if (tabId === "notes") loadNotes();
      if (tabId === "cheatsheets") loadCheatsheets();
    });
  });

  // File upload functionality
  const uploadArea = document.getElementById("upload-area");
  const fileInput = document.getElementById("file-input");
  const filePreview = document.getElementById("file-preview");

  uploadArea.addEventListener("click", function () {
    fileInput.click();
  });

  fileInput.addEventListener("change", function () {
    if (this.files.length > 0) {
      showFilePreview(this.files[0]);
    }
  });

  function showFilePreview(file) {
    const reader = new FileReader();
    reader.onload = function (e) {
      filePreview.innerHTML = `
                        <div class="file-preview-item">
                            <i class="fas fa-file-pdf"></i>
                            <span>${file.name}</span>
                            <span>${(file.size / 1024).toFixed(2)} KB</span>
                        </div>
                    `;
      filePreview.style.display = "block";
    };
    reader.readAsDataURL(file);
  }

  // Save video functionality
  document
    .getElementById("save-video-btn")
    .addEventListener("click", function () {
      const title = document.getElementById("video-title").value.trim();
      const url = document.getElementById("video-url").value.trim();
      const subject = document.getElementById("video-subject").value;
      const topic = document.getElementById("video-topic").value.trim();
      const notes = document.getElementById("video-notes").value.trim();

      if (title && url && subject && topic) {
        const videoId = extractYouTubeId(url);
        if (!videoId) {
          alert("Please enter a valid YouTube URL");
          return;
        }

        const newVideo = {
          id: Date.now(),
          title,
          url,
          videoId,
          subject,
          topic,
          notes,
          date: new Date().toISOString()
        };

        resources.videos.unshift(newVideo);
        saveResources();
        addVideoToGrid(newVideo);
        resetVideoForm();
      } else {
        alert("Please fill in all required fields");
      }
    });

  function extractYouTubeId(url) {
    const regExp =
      /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|&v=)([^#&?]*).*/;
    const match = url.match(regExp);
    return match && match[2].length === 11 ? match[2] : null;
  }

  function loadVideos() {
    const videoGrid = document.getElementById("video-grid");
    videoGrid.innerHTML = "";
    resources.videos.forEach((video) => {
      addVideoToGrid(video);
    });
  }

  function addVideoToGrid(video) {
    const videoGrid = document.getElementById("video-grid");

    const videoCard = document.createElement("div");
    videoCard.className = "resource-card highlight";
    videoCard.innerHTML = `
                    <div class="video-thumbnail">
                        <img src="https://i.ytimg.com/vi/${
                          video.videoId
                        }/hqdefault.jpg" alt="${video.title}">
                        <div class="play-icon"><i class="fas fa-play"></i></div>
                    </div>
                    <div class="resource-info">
                        <h3>${video.title}</h3>
                        <div class="resource-meta">
                            <span><i class="fas fa-clock"></i> --:--</span>
                            <span><i class="fas fa-calendar"></i> ${new Date(
                              video.date
                            ).toLocaleDateString()}</span>
                        </div>
                        <div class="resource-tags">
                            <span class="tag">${
                              video.subject.charAt(0).toUpperCase() +
                              video.subject.slice(1)
                            }</span>
                            <span class="tag">${
                              video.topic.split(",")[0]
                            }</span>
                        </div>
                        <div class="actions">
                            <button class="action-btn view-btn" data-id="${
                              video.id
                            }"><i class="fas fa-eye"></i> View</button>
                            <button class="action-btn edit-btn" data-id="${
                              video.id
                            }"><i class="fas fa-edit"></i> Edit</button>
                            <button class="action-btn delete-btn" data-id="${
                              video.id
                            }"><i class="fas fa-trash"></i> Delete</button>
                        </div>
                    </div>
                `;

    videoGrid.prepend(videoCard);

    setTimeout(() => {
      videoCard.classList.remove("highlight");
    }, 100);
  }

  // Save note functionality
  document
    .getElementById("save-note-btn")
    .addEventListener("click", function () {
      const title = document.getElementById("note-title").value.trim();
      const subject = document.getElementById("note-subject").value;
      const topic = document.getElementById("note-topic").value.trim();
      const description = document
        .getElementById("note-description")
        .value.trim();
      const file = fileInput.files[0];

      if (title && subject && topic && file) {
        const newNote = {
          id: Date.now(),
          title,
          subject,
          topic,
          description,
          fileName: file.name,
          fileType: file.name.split(".").pop().toUpperCase(),
          fileSize: (file.size / 1024).toFixed(2),
          date: new Date().toISOString()
        };

        resources.notes.unshift(newNote);
        saveResources();
        addNoteToGrid(newNote);
        resetNoteForm();
      } else {
        alert("Please fill in all required fields and select a file");
      }
    });

  function loadNotes() {
    const notesGrid = document.getElementById("notes-grid");
    notesGrid.innerHTML = "";
    resources.notes.forEach((note) => {
      addNoteToGrid(note);
    });
  }

  function addNoteToGrid(note) {
    const notesGrid = document.getElementById("notes-grid");

    const noteCard = document.createElement("div");
    noteCard.className = "resource-card highlight";
    noteCard.innerHTML = `
                    <div class="resource-info">
                        <h3>${note.title}</h3>
                        <div class="resource-meta">
                            <span><i class="fas fa-file-pdf"></i> ${
                              note.fileType
                            }</span>
                            <span><i class="fas fa-calendar"></i> ${new Date(
                              note.date
                            ).toLocaleDateString()}</span>
                        </div>
                        <div class="resource-tags">
                            <span class="tag">${
                              note.subject.charAt(0).toUpperCase() +
                              note.subject.slice(1)
                            }</span>
                            <span class="tag">${note.topic.split(",")[0]}</span>
                        </div>
                        <p>${note.description || "No description provided."}</p>
                        <div class="actions">
                            <button class="action-btn view-btn" data-id="${
                              note.id
                            }"><i class="fas fa-eye"></i> View</button>
                            <button class="action-btn edit-btn" data-id="${
                              note.id
                            }"><i class="fas fa-edit"></i> Edit</button>
                            <button class="action-btn delete-btn" data-id="${
                              note.id
                            }"><i class="fas fa-trash"></i> Delete</button>
                        </div>
                    </div>
                `;

    notesGrid.prepend(noteCard);

    setTimeout(() => {
      noteCard.classList.remove("highlight");
    }, 100);
  }

  // Save cheat sheet functionality
  document
    .getElementById("save-cheatsheet-btn")
    .addEventListener("click", function () {
      const title = document.getElementById("cheatsheet-title").value.trim();
      const subject = document.getElementById("cheatsheet-subject").value;
      const topic = document.getElementById("cheatsheet-topic").value.trim();
      const content = document
        .getElementById("cheatsheet-content")
        .value.trim();

      if (title && subject && topic && content) {
        const newCheatsheet = {
          id: Date.now(),
          title,
          subject,
          topic,
          content,
          date: new Date().toISOString()
        };

        resources.cheatsheets.unshift(newCheatsheet);
        saveResources();
        addCheatsheetToGrid(newCheatsheet);
        resetCheatsheetForm();
      } else {
        alert("Please fill in all required fields");
      }
    });

  function loadCheatsheets() {
    const cheatsheetGrid = document.getElementById("cheatsheet-grid");
    cheatsheetGrid.innerHTML = "";
    resources.cheatsheets.forEach((cheatsheet) => {
      addCheatsheetToGrid(cheatsheet);
    });
  }

  function addCheatsheetToGrid(cheatsheet) {
    const cheatsheetGrid = document.getElementById("cheatsheet-grid");

    const cheatsheetCard = document.createElement("div");
    cheatsheetCard.className = "cheatsheet-card highlight";
    cheatsheetCard.innerHTML = `
                    <h3>${cheatsheet.title}</h3>
                    <div class="resource-tags">
                        <span class="tag">${
                          cheatsheet.subject.charAt(0).toUpperCase() +
                          cheatsheet.subject.slice(1)
                        }</span>
                        <span class="tag">${
                          cheatsheet.topic.split(",")[0]
                        }</span>
                    </div>
                    <p>${
                      cheatsheet.content.length > 100
                        ? cheatsheet.content.substring(0, 100) + "..."
                        : cheatsheet.content
                    }</p>
                    <div class="actions">
                        <button class="action-btn view-btn" data-id="${
                          cheatsheet.id
                        }"><i class="fas fa-eye"></i> View</button>
                        <button class="action-btn edit-btn" data-id="${
                          cheatsheet.id
                        }"><i class="fas fa-edit"></i> Edit</button>
                        <button class="action-btn delete-btn" data-id="${
                          cheatsheet.id
                        }"><i class="fas fa-trash"></i> Delete</button>
                    </div>
                `;

    cheatsheetGrid.prepend(cheatsheetCard);

    setTimeout(() => {
      cheatsheetCard.classList.remove("highlight");
    }, 100);
  }

  // Helper functions
  function saveResources() {
    localStorage.setItem("studyResources", JSON.stringify(resources));
  }

  function resetVideoForm() {
    document.getElementById("video-title").value = "";
    document.getElementById("video-url").value = "";
    document.getElementById("video-subject").value = "";
    document.getElementById("video-topic").value = "";
    document.getElementById("video-notes").value = "";
  }

  function resetNoteForm() {
    document.getElementById("note-title").value = "";
    document.getElementById("note-subject").value = "";
    document.getElementById("note-topic").value = "";
    document.getElementById("note-description").value = "";
    fileInput.value = "";
    filePreview.innerHTML = "";
    filePreview.style.display = "none";
  }

  function resetCheatsheetForm() {
    document.getElementById("cheatsheet-title").value = "";
    document.getElementById("cheatsheet-subject").value = "";
    document.getElementById("cheatsheet-topic").value = "";
    document.getElementById("cheatsheet-content").value = "";
  }

  // Load initial data
  loadVideos();
  loadNotes();
  loadCheatsheets();

  // Add event delegation for dynamic buttons
  document.addEventListener("click", function (e) {
    // View buttons
    if (e.target.closest(".view-btn")) {
      const id = parseInt(
        e.target.closest(".view-btn").getAttribute("data-id")
      );

      // Find the resource
      let resource;
      if (e.target.closest("#video-grid")) {
        resource = resources.videos.find((v) => v.id === id);
        viewVideo(resource);
      } else if (e.target.closest("#notes-grid")) {
        resource = resources.notes.find((n) => n.id === id);
        viewNote(resource);
      } else if (e.target.closest("#cheatsheet-grid")) {
        resource = resources.cheatsheets.find((c) => c.id === id);
        viewCheatsheet(resource);
      }
    }

    // Delete buttons
    if (e.target.closest(".delete-btn")) {
      if (confirm("Are you sure you want to delete this item?")) {
        const id = parseInt(
          e.target.closest(".delete-btn").getAttribute("data-id")
        );
        const card = e.target.closest(".resource-card, .cheatsheet-card");

        // Remove from appropriate array
        if (e.target.closest("#video-grid")) {
          resources.videos = resources.videos.filter((v) => v.id !== id);
        } else if (e.target.closest("#notes-grid")) {
          resources.notes = resources.notes.filter((n) => n.id !== id);
        } else if (e.target.closest("#cheatsheet-grid")) {
          resources.cheatsheets = resources.cheatsheets.filter(
            (c) => c.id !== id
          );
        }

        saveResources();
        card.style.opacity = "0";
        setTimeout(() => card.remove(), 300);
      }
    }
  });

  // Animate progress bars
  const progressBars = document.querySelectorAll(".progress-fill");
  progressBars.forEach((bar) => {
    setTimeout(() => {
      bar.style.width = bar.parentElement.nextElementSibling.textContent;
    }, 100);
  });
});

function viewVideo(video) {
  const viewer = document.createElement("div");
  viewer.className = "resource-viewer";
  viewer.innerHTML = `
        <div class="viewer-container">
            <div class="viewer-header">
                <h3>${video.title}</h3>
                <button class="close-viewer"><i class="fas fa-times"></i></button>
            </div>
            <div class="video-container">
                <iframe width="100%" height="500" src="https://www.youtube.com/embed/${
                  video.videoId
                }" 
                        frameborder="0" allowfullscreen></iframe>
            </div>
            <div class="viewer-meta">
                <div class="tags">
                    <span class="tag">${video.subject}</span>
                    <span class="tag">${video.topic}</span>
                </div>
                <p><strong>Your Notes:</strong> ${
                  video.notes || "No notes added"
                }</p>
            </div>
        </div>
    `;

  document.body.appendChild(viewer);
  viewer
    .querySelector(".close-viewer")
    .addEventListener("click", () => viewer.remove());
}

function viewNote(note) {
  const viewer = document.createElement("div");
  viewer.className = "resource-viewer";
  viewer.innerHTML = `
        <div class="viewer-container">
            <div class="viewer-header">
                <h3>${note.title}</h3>
                <button class="close-viewer"><i class="fas fa-times"></i></button>
            </div>
            <div class="note-content">
                <div class="file-info">
                    <i class="fas fa-file-pdf"></i>
                    <div>
                        <p><strong>File:</strong> ${note.fileName}</p>
                        <p><strong>Size:</strong> ${note.fileSize} KB</p>
                    </div>
                </div>
                <div class="description">
                    <h4>Description:</h4>
                    <p>${note.description || "No description provided"}</p>
                </div>
                <div class="tags">
                    <span class="tag">${note.subject}</span>
                    <span class="tag">${note.topic}</span>
                </div>
            </div>
            <div class="viewer-actions">
                <button class="download-btn"><i class="fas fa-download"></i> Download</button>
            </div>
        </div>
    `;

  document.body.appendChild(viewer);
  viewer
    .querySelector(".close-viewer")
    .addEventListener("click", () => viewer.remove());

  // In a real app, you would implement actual file download
  viewer.querySelector(".download-btn").addEventListener("click", () => {
    alert("In a complete application, this would download the file");
  });
}

function viewCheatsheet(cheatsheet) {
  const viewer = document.createElement("div");
  viewer.className = "resource-viewer";
  viewer.innerHTML = `
        <div class="viewer-container">
            <div class="viewer-header">
                <h3>${cheatsheet.title}</h3>
                <button class="close-viewer"><i class="fas fa-times"></i></button>
            </div>
            <div class="cheatsheet-content">
                <div class="meta">
                    <div class="tags">
                        <span class="tag">${cheatsheet.subject}</span>
                        <span class="tag">${cheatsheet.topic}</span>
                    </div>
                    <p class="date">Created: ${new Date(
                      cheatsheet.date
                    ).toLocaleDateString()}</p>
                </div>
                <div class="content">
                    ${formatCheatsheetContent(cheatsheet.content)}
                </div>
            </div>
            <div class="viewer-actions">
                <button class="print-btn"><i class="fas fa-print"></i> Print</button>
            </div>
        </div>
    `;

  document.body.appendChild(viewer);
  viewer
    .querySelector(".close-viewer")
    .addEventListener("click", () => viewer.remove());

  viewer.querySelector(".print-btn").addEventListener("click", () => {
    window.print();
  });
}

function formatCheatsheetContent(content) {
  // Simple formatting - in a real app you might use Markdown
  return content
    .split("\n")
    .map((paragraph) => {
      if (paragraph.startsWith("# ")) {
        return `<h4>${paragraph.substring(2)}</h4>`;
      } else if (paragraph.startsWith("- ")) {
        return `<li>${paragraph.substring(2)}</li>`;
      }
      return `<p>${paragraph}</p>`;
    })
    .join("");
}
// Add this to the resources.html script
function updateProgressBars() {
  const totalResources = {
    physics: 38,
    chemistry: 45,
    maths: 50
  };

  const completedResources = {
    physics:
      resources.videos.filter((v) => v.subject === "physics").length +
      resources.notes.filter((n) => n.subject === "physics").length +
      resources.cheatsheets.filter((c) => c.subject === "physics").length,
    chemistry:
      resources.videos.filter((v) => v.subject === "chemistry").length +
      resources.notes.filter((n) => n.subject === "chemistry").length +
      resources.cheatsheets.filter((c) => c.subject === "chemistry").length,
    maths:
      resources.videos.filter((v) => v.subject === "maths").length +
      resources.notes.filter((n) => n.subject === "maths").length +
      resources.cheatsheets.filter((c) => c.subject === "maths").length
  };

  const physicsProgress = Math.min(
    Math.round((completedResources.physics / totalResources.physics) * 100),
    100
  );
  const chemistryProgress = Math.min(
    Math.round((completedResources.chemistry / totalResources.chemistry) * 100),
    100
  );
  const mathsProgress = Math.min(
    Math.round((completedResources.maths / totalResources.maths) * 100),
    100
  );

  document.querySelector(
    ".progress-card:nth-child(1) .progress-fill"
  ).style.width = `${physicsProgress}%`;
  document.querySelector(
    ".progress-card:nth-child(1) .progress-details span:first-child"
  ).textContent = `${completedResources.physics}/${totalResources.physics} Topics`;

  document.querySelector(
    ".progress-card:nth-child(2) .progress-fill"
  ).style.width = `${chemistryProgress}%`;
  document.querySelector(
    ".progress-card:nth-child(2) .progress-details span:first-child"
  ).textContent = `${completedResources.chemistry}/${totalResources.chemistry} Topics`;

  document.querySelector(
    ".progress-card:nth-child(3) .progress-fill"
  ).style.width = `${mathsProgress}%`;
  document.querySelector(
    ".progress-card:nth-child(3) .progress-details span:first-child"
  ).textContent = `${completedResources.maths}/${totalResources.maths} Topics`;
}

// Call this function whenever resources are updated
updateProgressBars();
// Mobile menu toggle
const mobileMenu = document.getElementById("mobile-menu");
const navLinks = document.getElementById("nav-links");

mobileMenu.addEventListener("click", () => {
  mobileMenu.classList.toggle("active");
  navLinks.classList.toggle("active");
});

// Close menu when clicking a link
document.querySelectorAll(".nav-links a").forEach((link) => {
  link.addEventListener("click", () => {
    mobileMenu.classList.remove("active");
    navLinks.classList.remove("active");
  });
});
