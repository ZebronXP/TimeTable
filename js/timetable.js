document.addEventListener("DOMContentLoaded", function () {
  // Load timetable from localStorage if available
  const loadTimetable = () => {
    const savedTimetable = localStorage.getItem("siddhiTimetable");
    if (savedTimetable) {
      document.querySelector("#timetable tbody").innerHTML = savedTimetable;
      // Reattach event listeners to all edit buttons
      document.querySelectorAll(".edit-row-btn").forEach((btn) => {
        btn.addEventListener("click", editRowHandler);
      });
    }
  };

  // Save timetable to localStorage
  const saveTimetable = () => {
    const timetableHTML = document.querySelector("#timetable tbody").innerHTML;
    localStorage.setItem("siddhiTimetable", timetableHTML);
  };

  // Common edit row handler
  const editRowHandler = function () {
    const row = this.closest("tr");
    const cells = row.cells;
    const time = cells[0].textContent;
    const activity = cells[1].textContent;
    const emoji = cells[1].querySelector(".emoji").textContent;
    const activityText = activity.replace(emoji, "").trim();

    document.getElementById("editTime").value = time;
    document.getElementById("editActivity").value = activityText;
    document.getElementById("editEmoji").value = emoji;

    editForm.style.display = "block";
    addForm.style.display = "none";
    currentRow = row;
    editForm.scrollIntoView({ behavior: "smooth" });
  };

  // Initialize
  loadTimetable();

  // Modify all save operations to call saveTimetable()
  document.getElementById("saveEditBtn").addEventListener("click", function () {
    // ... existing code ...
    saveTimetable();
    createConfetti();
  });

  document.getElementById("saveAddBtn").addEventListener("click", function () {
    // ... existing code ...
    saveTimetable();
    createConfetti();
  });

  // Add this to the saveAllChanges function
  function saveAllChanges() {
    // ... existing code ...
    saveTimetable();
    createConfetti();
  }
});

document.addEventListener("DOMContentLoaded", function () {
  const editForm = document.getElementById("editForm");
  const addForm = document.getElementById("addForm");
  const editAllBtn = document.getElementById("editAllBtn");
  const addRowBtn = document.getElementById("addRowBtn");
  const floatingBtn = document.getElementById("floatingBtn");
  let currentRow = null;

  // Edit row functionality
  document.querySelectorAll(".edit-row-btn").forEach((btn) => {
    btn.addEventListener("click", function () {
      const row = this.closest("tr");
      const cells = row.cells;
      const time = cells[0].textContent;
      const activity = cells[1].textContent;

      // Extract emoji and activity text
      const emoji = cells[1].querySelector(".emoji").textContent;
      const activityText = activity.replace(emoji, "").trim();

      document.getElementById("editTime").value = time;
      document.getElementById("editActivity").value = activityText;
      document.getElementById("editEmoji").value = emoji;

      editForm.style.display = "block";
      addForm.style.display = "none";
      currentRow = row;

      // Scroll to form
      editForm.scrollIntoView({ behavior: "smooth" });
    });
  });

  // Save edited row
  document.getElementById("saveEditBtn").addEventListener("click", function () {
    const time = document.getElementById("editTime").value;
    const emoji = document.getElementById("editEmoji").value;
    const activity = document.getElementById("editActivity").value;

    if (time && activity) {
      currentRow.cells[0].textContent = time;
      currentRow.cells[1].innerHTML = `<span class="emoji">${emoji}</span> ${activity}`;
      editForm.style.display = "none";
      createConfetti();
    } else {
      alert("Please fill in all fields");
    }
  });

  // Cancel edit
  document
    .getElementById("cancelEditBtn")
    .addEventListener("click", function () {
      editForm.style.display = "none";
      currentRow = null;
    });

  // Add new row
  addRowBtn.addEventListener("click", function () {
    editForm.style.display = "none";
    addForm.style.display = "block";

    // Clear form
    document.getElementById("newTime").value = "";
    document.getElementById("newActivity").value = "";
    document.getElementById("newEmoji").value = "📘";

    // Scroll to form
    addForm.scrollIntoView({ behavior: "smooth" });
  });

  floatingBtn.addEventListener("click", function () {
    addRowBtn.click();
  });

  // Save new row
  document.getElementById("saveAddBtn").addEventListener("click", function () {
    const time = document.getElementById("newTime").value;
    const emoji = document.getElementById("newEmoji").value;
    const activity = document.getElementById("newActivity").value;

    if (time && activity) {
      const tbody = document.querySelector("#timetable tbody");
      const newRow = document.createElement("tr");

      newRow.innerHTML = `
                        <td>${time}</td>
                        <td class="activity"><span class="emoji">${emoji}</span> ${activity}</td>
                        <td><button class="edit-btn edit-row-btn">Edit</button></td>
                    `;

      tbody.appendChild(newRow);
      addForm.style.display = "none";

      // Add event listener to new edit button
      newRow
        .querySelector(".edit-row-btn")
        .addEventListener("click", function () {
          const row = this.closest("tr");
          const cells = row.cells;
          const time = cells[0].textContent;
          const activity = cells[1].textContent;

          // Extract emoji and activity text
          const emoji = cells[1].querySelector(".emoji").textContent;
          const activityText = activity.replace(emoji, "").trim();

          document.getElementById("editTime").value = time;
          document.getElementById("editActivity").value = activityText;
          document.getElementById("editEmoji").value = emoji;

          editForm.style.display = "block";
          addForm.style.display = "none";
          currentRow = row;

          // Scroll to form
          editForm.scrollIntoView({ behavior: "smooth" });
        });

      createConfetti();
    } else {
      alert("Please fill in all fields");
    }
  });

  // Cancel add
  document
    .getElementById("cancelAddBtn")
    .addEventListener("click", function () {
      addForm.style.display = "none";
    });

  // Edit all functionality
  editAllBtn.addEventListener("click", function () {
    const rows = document.querySelectorAll("#timetable tbody tr");

    rows.forEach((row) => {
      const cells = row.cells;
      const time = cells[0].textContent;
      const activity = cells[1].textContent;

      // Extract emoji and activity text
      const emoji = cells[1].querySelector(".emoji").textContent;
      const activityText = activity.replace(emoji, "").trim();

      cells[0].innerHTML = `<input type="text" value="${time}" class="edit-time">`;
      cells[1].innerHTML = `
                        <select class="edit-emoji">
                            <option value="📘" ${
                              emoji === "📘" ? "selected" : ""
                            }>📘 Book</option>
                            <option value="🎓" ${
                              emoji === "🎓" ? "selected" : ""
                            }>🎓 School</option>
                            <option value="🍽️" ${
                              emoji === "🍽️" ? "selected" : ""
                            }>🍽️ Meal</option>
                            <option value="😴" ${
                              emoji === "😴" ? "selected" : ""
                            }>😴 Sleep</option>
                            <option value="🎯" ${
                              emoji === "🎯" ? "selected" : ""
                            }>🎯 Tuition</option>
                            <option value="🚿" ${
                              emoji === "🚿" ? "selected" : ""
                            }>🚿 Freshen up</option>
                            <option value="☕" ${
                              emoji === "☕" ? "selected" : ""
                            }>☕ Break</option>
                            <option value="📓" ${
                              emoji === "📓" ? "selected" : ""
                            }>📓 Journal</option>
                            <option value="🌅" ${
                              emoji === "🌅" ? "selected" : ""
                            }>🌅 Morning</option>
                        </select>
                        <textarea class="edit-activity">${activityText}</textarea>
                    `;
      cells[2].innerHTML = `
                        <button class="cancel-btn cancel-edit-btn">Cancel</button>
                        <button class="save-btn save-edit-btn">Save</button>
                    `;
    });

    // Change edit all button to save all
    editAllBtn.textContent = "Save All Changes";
    editAllBtn.classList.remove("edit-btn");
    editAllBtn.classList.add("save-btn");
    editAllBtn.id = "saveAllBtn";

    // Add event listener to save all button
    document
      .getElementById("saveAllBtn")
      .addEventListener("click", saveAllChanges);
  });

  function saveAllChanges() {
    const rows = document.querySelectorAll("#timetable tbody tr");

    rows.forEach((row) => {
      const cells = row.cells;
      const time = cells[0].querySelector(".edit-time").value;
      const emoji = cells[1].querySelector(".edit-emoji").value;
      const activity = cells[1].querySelector(".edit-activity").value;

      cells[0].textContent = time;
      cells[1].innerHTML = `<span class="emoji">${emoji}</span> ${activity}`;
      cells[2].innerHTML = `<button class="edit-btn edit-row-btn">Edit</button>`;

      // Reattach event listener to edit button
      cells[2]
        .querySelector(".edit-row-btn")
        .addEventListener("click", function () {
          const row = this.closest("tr");
          const cells = row.cells;
          const time = cells[0].textContent;
          const activity = cells[1].textContent;

          // Extract emoji and activity text
          const emoji = cells[1].querySelector(".emoji").textContent;
          const activityText = activity.replace(emoji, "").trim();

          document.getElementById("editTime").value = time;
          document.getElementById("editActivity").value = activityText;
          document.getElementById("editEmoji").value = emoji;

          editForm.style.display = "block";
          addForm.style.display = "none";
          currentRow = row;

          // Scroll to form
          editForm.scrollIntoView({ behavior: "smooth" });
        });
    });

    // Change save all button back to edit all
    const saveAllBtn = document.getElementById("saveAllBtn");
    saveAllBtn.textContent = "Edit Entire Timetable";
    saveAllBtn.classList.remove("save-btn");
    saveAllBtn.classList.add("edit-btn");
    saveAllBtn.id = "editAllBtn";

    // Reattach event listener to edit all button
    document
      .getElementById("editAllBtn")
      .addEventListener("click", function () {
        const rows = document.querySelectorAll("#timetable tbody tr");

        rows.forEach((row) => {
          const cells = row.cells;
          const time = cells[0].textContent;
          const activity = cells[1].textContent;

          // Extract emoji and activity text
          const emoji = cells[1].querySelector(".emoji").textContent;
          const activityText = activity.replace(emoji, "").trim();

          cells[0].innerHTML = `<input type="text" value="${time}" class="edit-time">`;
          cells[1].innerHTML = `
                            <select class="edit-emoji">
                                <option value="📘" ${
                                  emoji === "📘" ? "selected" : ""
                                }>📘 Book</option>
                                <option value="🎓" ${
                                  emoji === "🎓" ? "selected" : ""
                                }>🎓 School</option>
                                <option value="🍽️" ${
                                  emoji === "🍽️" ? "selected" : ""
                                }>🍽️ Meal</option>
                                <option value="😴" ${
                                  emoji === "😴" ? "selected" : ""
                                }>😴 Sleep</option>
                                <option value="🎯" ${
                                  emoji === "🎯" ? "selected" : ""
                                }>🎯 Tuition</option>
                                <option value="🚿" ${
                                  emoji === "🚿" ? "selected" : ""
                                }>🚿 Freshen up</option>
                                <option value="☕" ${
                                  emoji === "☕" ? "selected" : ""
                                }>☕ Break</option>
                                <option value="📓" ${
                                  emoji === "📓" ? "selected" : ""
                                }>📓 Journal</option>
                                <option value="🌅" ${
                                  emoji === "🌅" ? "selected" : ""
                                }>🌅 Morning</option>
                            </select>
                            <textarea class="edit-activity">${activityText}</textarea>
                        `;
          cells[2].innerHTML = `
                            <button class="cancel-btn cancel-edit-btn">Cancel</button>
                            <button class="save-btn save-edit-btn">Save</button>
                        `;
        });

        // Change edit all button to save all
        editAllBtn.textContent = "Save All Changes";
        editAllBtn.classList.remove("edit-btn");
        editAllBtn.classList.add("save-btn");
        editAllBtn.id = "saveAllBtn";

        // Add event listener to save all button
        document
          .getElementById("saveAllBtn")
          .addEventListener("click", saveAllChanges);
      });

    createConfetti();
  }

  // Create confetti effect
  function createConfetti() {
    for (let i = 0; i < 50; i++) {
      const confetti = document.createElement("div");
      confetti.className = "confetti";
      confetti.style.left = `${Math.random() * 100}vw`;
      confetti.style.backgroundColor = getRandomColor();
      confetti.style.animationDuration = `${Math.random() * 3 + 2}s`;
      document.body.appendChild(confetti);

      // Remove confetti after animation
      setTimeout(() => {
        confetti.remove();
      }, 5000);
    }
  }

  function getRandomColor() {
    const colors = [
      "#6a11cb",
      "#2575fc",
      "#ff7e5f",
      "#feb47b",
      "#4CAF50",
      "#8BC34A",
      "#FFC107",
      "#FF5722"
    ];
    return colors[Math.floor(Math.random() * colors.length)];
  }
});
// Mobile menu toggle (add this to your existing script)
const mobileMenu = document.getElementById("mobile-menu");
const navMenu = document.querySelector(".nav-menu");

mobileMenu.addEventListener("click", function () {
  mobileMenu.classList.toggle("active");
  navMenu.classList.toggle("active");
});

// Close mobile menu when clicking a nav item
document.querySelectorAll(".nav-links").forEach((item) => {
  item.addEventListener("click", () => {
    mobileMenu.classList.remove("active");
    navMenu.classList.remove("active");
  });
});
// Mobile menu toggle
const mobileMenus = document.getElementById("mobile-menu");
const navLinks = document.getElementById("nav-links");

mobileMenus.addEventListener("click", () => {
  mobileMenus.classList.toggle("active");
  navLinks.classList.toggle("active");
});

// Close menu when clicking a link
document.querySelectorAll(".nav-links a").forEach((link) => {
  link.addEventListener("click", () => {
    mobileMenus.classList.remove("active");
    navLinks.classList.remove("active");
  });
});
