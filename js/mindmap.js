document.addEventListener("DOMContentLoaded", function () {
  // Theme Toggle
  const themeToggle = document.getElementById("themeToggle");
  themeToggle.addEventListener("click", () => {
    document.body.classList.toggle("dark-mode");
    if (document.body.classList.contains("dark-mode")) {
      themeToggle.innerHTML = '<i class="fas fa-sun"></i> Light Mode';
    } else {
      themeToggle.innerHTML = '<i class="fas fa-moon"></i> Dark Mode';
    }
  });

  // Create floating nodes
  const floatingNodes = document.getElementById("floatingNodes");
  for (let i = 0; i < 20; i++) {
    const node = document.createElement("div");
    node.className = "floating-node";
    node.style.left = `${Math.random() * 100}%`;
    node.style.top = `${Math.random() * 100}%`;
    node.style.animationDuration = `${10 + Math.random() * 20}s`;
    floatingNodes.appendChild(node);
  }

  // Initialize Mind Map Canvas
  const stage = new Konva.Stage({
    container: "mindmap",
    width: document.querySelector(".mindmap-container").offsetWidth,
    height: document.querySelector(".mindmap-container").offsetHeight
  });

  const layer = new Konva.Layer();
  stage.add(layer);

  // Improved Sample Mind Map Data with better spacing
  const physicsMap = {
    title: "Physics Concepts",
    nodes: [
      { id: 1, text: "Mechanics", x: 400, y: 150 },
      { id: 2, text: "Thermodynamics", x: 200, y: 250 },
      { id: 3, text: "Electromagnetism", x: 600, y: 250 },
      { id: 4, text: "Optics", x: 400, y: 350 },
      { id: 5, text: "Modern Physics", x: 300, y: 450 },
      { id: 6, text: "Waves", x: 500, y: 450 }
    ],
    links: [
      { from: 1, to: 2 },
      { from: 1, to: 3 },
      { from: 1, to: 4 },
      { from: 4, to: 5 },
      { from: 4, to: 6 }
    ]
  };

  const chemistryMap = {
    title: "Chemistry Concepts",
    nodes: [
      { id: 1, text: "Organic", x: 300, y: 100 },
      { id: 2, text: "Inorganic", x: 200, y: 200 },
      { id: 3, text: "Physical", x: 400, y: 200 }
    ],
    links: [
      { from: 1, to: 2 },
      { from: 1, to: 3 }
    ]
  };

  const mathsMap = {
    title: "Mathematics Concepts",
    nodes: [
      { id: 1, text: "Algebra", x: 300, y: 100 },
      { id: 2, text: "Calculus", x: 200, y: 200 },
      { id: 3, text: "Trigonometry", x: 400, y: 200 }
    ],
    links: [
      { from: 1, to: 2 },
      { from: 1, to: 3 }
    ]
  };

  // Draw Mind Map

  // Improved drawMindMap function
  function drawMindMap(data) {
    layer.destroyChildren();

    // Draw thicker, more visible links
    data.links.forEach((link) => {
      const fromNode = data.nodes.find((n) => n.id === link.from);
      const toNode = data.nodes.find((n) => n.id === link.to);

      const line = new Konva.Line({
        points: [fromNode.x, fromNode.y, toNode.x, toNode.y],
        stroke: document.body.classList.contains("dark-mode")
          ? "rgba(255,255,255,0.7)"
          : "rgba(106, 17, 203, 0.7)",
        strokeWidth: 3,
        lineCap: "round",
        lineJoin: "round",
        shadowColor: "black",
        shadowBlur: 5,
        shadowOpacity: 0.3
      });
      layer.add(line);
    });

    // Draw larger, more visible nodes
    data.nodes.forEach((node) => {
      const group = new Konva.Group({
        x: node.x,
        y: node.y,
        draggable: true,
        id: "node-" + node.id
      });

      const circle = new Konva.Circle({
        radius: 40,
        fill: getRandomGradient(),
        stroke: document.body.classList.contains("dark-mode")
          ? "white"
          : "#333",
        strokeWidth: 2,
        shadowColor: "black",
        shadowBlur: 10,
        shadowOpacity: 0.5
      });

      const text = new Konva.Text({
        text: node.text,
        fontSize: 16,
        fontFamily: "Poppins",
        fill: document.body.classList.contains("dark-mode") ? "white" : "#333",
        width: 120,
        align: "center",
        y: -10,
        x: -60
      });

      group.add(circle);
      group.add(text);
      layer.add(group);

      // Improved hover effects
      group.on("mouseover", function () {
        document.body.style.cursor = "pointer";
        this.scale({ x: 1.1, y: 1.1 });
        layer.draw();
      });

      group.on("mouseout", function () {
        document.body.style.cursor = "default";
        this.scale({ x: 1, y: 1 });
        layer.draw();
      });

      group.on("dragmove", function () {
        updateLinks();
      });
    });

    layer.draw();
  }

  function updateLinks() {
    layer.find("Line").forEach((line) => {
      const fromId = parseInt(
        line.attrs.points[0].toString().match(/node-(\d+)/)[1]
      );
      const toId = parseInt(
        line.attrs.points[1].toString().match(/node-(\d+)/)[1]
      );

      const fromNode = layer.findOne("#node-" + fromId);
      const toNode = layer.findOne("#node-" + toId);

      if (fromNode && toNode) {
        line.points([fromNode.x(), fromNode.y(), toNode.x(), toNode.y()]);
      }
    });
    layer.batchDraw();
  }

  function getRandomGradient() {
    const gradients = [
      ["#6a11cb", "#2575fc"], // Purple to blue
      ["#ff7e5f", "#feb47b"], // Coral to peach
      ["#4CAF50", "#8BC34A"], // Green to light green
      ["#FFC107", "#FF9800"], // Amber to orange
      ["#00c6ff", "#0072ff"], // Light blue to dark blue
      ["#f857a6", "#ff5858"] // Pink to red
    ];

    const [color1, color2] =
      gradients[Math.floor(Math.random() * gradients.length)];
    return `linear-gradient(45deg, ${color1}, ${color2})`;
  }

  // Button Events
  document.getElementById("physicsBtn").addEventListener("click", () => {
    drawMindMap(physicsMap);
  });

  document.getElementById("chemistryBtn").addEventListener("click", () => {
    drawMindMap(chemistryMap);
  });

  document.getElementById("mathsBtn").addEventListener("click", () => {
    drawMindMap(mathsMap);
  });

  document.getElementById("zoomInBtn").addEventListener("click", () => {
    stage.scale({ x: stage.scaleX() * 1.2, y: stage.scaleY() * 1.2 });
    stage.draw();
  });

  document.getElementById("zoomOutBtn").addEventListener("click", () => {
    stage.scale({ x: stage.scaleX() / 1.2, y: stage.scaleY() / 1.2 });
    stage.draw();
  });

  document.getElementById("downloadBtn").addEventListener("click", () => {
    const dataURL = stage.toDataURL();
    const link = document.createElement("a");
    link.download = "mindmap.png";
    link.href = dataURL;
    link.click();
  });

  // Load Physics by default
  drawMindMap(physicsMap);
  stage.scale({ x: 0.8, y: 0.8 });
  stage.position({
    x: (stage.width() - stage.width() * 0.8) / 2,
    y: (stage.height() - stage.height() * 0.8) / 2
  });
});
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
