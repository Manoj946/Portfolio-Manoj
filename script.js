/* ==========================================================================
   Manoj S - Developer Portfolio Script
   Particle Canvas, Typing Effect, Interactive Terminal CLI, Backtracking Sudoku Solver,
   Modals, Toast Notifications, and Smooth Navigation
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  // --------------------------------------------------
  // 1. PARTICLE CANVAS BACKGROUND
  // --------------------------------------------------
  const canvas = document.getElementById('bg-canvas');
  if (canvas) {
    const ctx = canvas.getContext('2d');
    let particles = [];

    function resizeCanvas() {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    }
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    class Particle {
      constructor() {
        this.reset();
      }
      reset() {
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height;
        this.size = Math.random() * 2 + 0.5;
        this.speedX = (Math.random() - 0.5) * 0.4;
        this.speedY = (Math.random() - 0.5) * 0.4;
        this.opacity = Math.random() * 0.5 + 0.2;
      }
      update() {
        this.x += this.speedX;
        this.y += this.speedY;

        if (this.x < 0 || this.x > canvas.width || this.y < 0 || this.y > canvas.height) {
          this.reset();
        }
      }
      draw() {
        ctx.fillStyle = `rgba(0, 242, 254, ${this.opacity})`;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    const count = Math.min(Math.floor(window.innerWidth / 15), 80);
    for (let i = 0; i < count; i++) {
      particles.push(new Particle());
    }

    function animateParticles() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      particles.forEach(p => {
        p.update();
        p.draw();
      });
      requestAnimationFrame(animateParticles);
    }
    animateParticles();
  }

  // --------------------------------------------------
  // 2. HERO TYPING EFFECT
  // --------------------------------------------------
  const typingElement = document.getElementById('typing-text');
  if (typingElement) {
    const roles = [
      "DSA & Problem Solving Enthusiast",
      "Spring Boot Architect",
      "Java Backend Engineer",
      "MySQL Database Developer",
      "Full-Stack Software Engineer"
    ];
    let roleIdx = 0;
    let charIdx = 0;
    let isDeleting = false;
    let typingSpeed = 100;

    function typeEffect() {
      const currentRole = roles[roleIdx];

      if (isDeleting) {
        typingElement.textContent = currentRole.substring(0, charIdx - 1);
        charIdx--;
        typingSpeed = 50;
      } else {
        typingElement.textContent = currentRole.substring(0, charIdx + 1);
        charIdx++;
        typingSpeed = 100;
      }

      if (!isDeleting && charIdx === currentRole.length) {
        isDeleting = true;
        typingSpeed = 2000; // Pause at end of text
      } else if (isDeleting && charIdx === 0) {
        isDeleting = false;
        roleIdx = (roleIdx + 1) % roles.length;
        typingSpeed = 500;
      }

      setTimeout(typeEffect, typingSpeed);
    }
    typeEffect();
  }

  // --------------------------------------------------
  // 3. STICKY NAVBAR & MOBILE MENU
  // --------------------------------------------------
  const navbar = document.getElementById('navbar');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  });

  const mobileToggle = document.getElementById('mobile-toggle');
  const navMenu = document.getElementById('nav-menu');

  if (mobileToggle && navMenu) {
    mobileToggle.addEventListener('click', () => {
      navMenu.classList.toggle('active');
      const icon = mobileToggle.querySelector('i');
      if (navMenu.classList.contains('active')) {
        icon.className = 'fa-solid fa-xmark';
      } else {
        icon.className = 'fa-solid fa-bars';
      }
    });

    // Close menu when clicking link
    document.querySelectorAll('.nav-link').forEach(link => {
      link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        if (mobileToggle.querySelector('i')) {
          mobileToggle.querySelector('i').className = 'fa-solid fa-bars';
        }
      });
    });
  }

  // --------------------------------------------------
  // 4. INTERACTIVE CLI TERMINAL DRAWER
  // --------------------------------------------------
  const terminalToggle = document.getElementById('terminal-toggle-btn');
  const terminalClose = document.getElementById('terminal-close');
  const terminalDrawer = document.getElementById('terminal-drawer');
  const terminalInput = document.getElementById('terminal-input');
  const terminalOutput = document.getElementById('terminal-output');

  if (terminalToggle && terminalDrawer) {
    terminalToggle.addEventListener('click', () => {
      terminalDrawer.classList.toggle('open');
      if (terminalDrawer.classList.contains('open')) {
        terminalInput.focus();
      }
    });

    if (terminalClose) {
      terminalClose.addEventListener('click', () => {
        terminalDrawer.classList.remove('open');
      });
    }

    const commandHistory = [];
    let historyIdx = -1;

    terminalInput.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        const cmd = terminalInput.value.trim().toLowerCase();
        if (cmd) {
          commandHistory.push(cmd);
          historyIdx = commandHistory.length;
          executeCommand(cmd);
        }
        terminalInput.value = '';
      }
    });

    function executeCommand(cmd) {
      // Print command entry
      const promptLine = document.createElement('div');
      promptLine.className = 'term-output-line';
      promptLine.innerHTML = `<span class="term-prompt">manoj@dev:~$</span> ${cmd}`;
      terminalOutput.appendChild(promptLine);

      const responseLine = document.createElement('div');
      responseLine.className = 'term-output-line';

      switch (cmd) {
        case 'help':
          responseLine.innerHTML = `
            Available Commands:<br>
            • <span class="term-hl">about</span>    - Learn about Manoj S<br>
            • <span class="term-hl">skills</span>   - List programming stack & tools<br>
            • <span class="term-hl">projects</span> - Summary of key software projects<br>
            • <span class="term-hl">stats</span>    - CGPA, Awards & Metrics<br>
            • <span class="term-hl">contact</span>  - Phone, Email, & Location<br>
            • <span class="term-hl">clear</span>    - Clear terminal screen
          `;
          break;

        case 'about':
          responseLine.innerHTML = `
            <strong>Manoj S</strong> - Software Engineer & Java Developer<br>
            Education: B.E. EEE @ Knowledge Institute of Technology (2023-2027)<br>
            CGPA: 7.97 | Focus: Backend Development, Spring Boot, REST APIs, DBMS & DSA.
          `;
          break;

        case 'skills':
          responseLine.innerHTML = `
            • Programming: Java, MySQL, JavaScript, HTML5, CSS3<br>
            • Frameworks: Spring Boot, REST APIs, JSON, Spring Data JPA, JWT<br>
            • Core CS: Data Structures & Algorithms, OOP, DBMS<br>
            • Tools: Git, GitHub, VS Code, Maven, Figma
          `;
          break;

        case 'projects':
          responseLine.innerHTML = `
            1. <strong>Smart Campus Management System</strong> [Java, Spring Boot, JWT, MySQL]<br>
            2. <strong>SimuFlow-Studio (Mini MatLab)</strong> [Java, C++, Forward Euler Solver]<br>
            3. <strong>Sudoku Solver</strong> [JavaScript, HTML, Backtracking Algorithm]
          `;
          break;

        case 'stats':
          responseLine.innerHTML = `
            • CGPA: 7.97 (Up to VI Sem)<br>
            • 1st Prize: Project Expo 2K'25 ("Digital Wrench")<br>
            • 2nd Prize: Campus Coders League (12-Hour Hackathon)
          `;
          break;

        case 'contact':
          responseLine.innerHTML = `
            • Email: manojkiotianeee@gmail.com<br>
            • Phone: +91 91507 98347<br>
            • Location: Salem, Tamil Nadu, India<br>
            • GitHub: github.com/Manoj946<br>
            • LinkedIn: linkedin.com/in/manoj946
          `;
          break;

        case 'clear':
          terminalOutput.innerHTML = '';
          return;

        default:
          responseLine.innerHTML = `<span style="color:#ef4444;">Command not recognized: '${cmd}'. Type 'help' for options.</span>`;
          break;
      }

      terminalOutput.appendChild(responseLine);
      const termBody = document.getElementById('terminal-body');
      termBody.scrollTop = termBody.scrollHeight;
    }
  }

  // --------------------------------------------------
  // 5. INTERACTIVE SUDOKU SOLVER (BACKTRACKING)
  // --------------------------------------------------
  const sudokuGridEl = document.getElementById('sudoku-grid');
  const sudokuSolveBtn = document.getElementById('sudoku-solve-btn');
  const sudokuSampleBtn = document.getElementById('sudoku-sample-btn');
  const sudokuClearBtn = document.getElementById('sudoku-clear-btn');
  const sudokuStatus = document.getElementById('sudoku-status');

  if (sudokuGridEl) {
    // Generate 81 cells
    for (let i = 0; i < 81; i++) {
      const input = document.createElement('input');
      input.type = 'text';
      input.maxLength = 1;
      input.className = 'sudoku-cell';
      input.dataset.index = i;
      
      // Only allow 1-9
      input.addEventListener('input', (e) => {
        const val = e.target.value;
        if (!/^[1-9]$/.test(val)) {
          e.target.value = '';
        }
        e.target.classList.remove('solved', 'given');
      });

      sudokuGridEl.appendChild(input);
    }

    const samplePuzzle = [
      5,3,0, 0,7,0, 0,0,0,
      6,0,0, 1,9,5, 0,0,0,
      0,9,8, 0,0,0, 0,6,0,

      8,0,0, 0,6,0, 0,0,3,
      4,0,0, 8,0,3, 0,0,1,
      7,0,0, 0,2,0, 0,0,6,

      0,6,0, 0,0,0, 2,8,0,
      0,0,0, 4,1,9, 0,0,5,
      0,0,0, 0,8,0, 0,7,9
    ];

    if (sudokuSampleBtn) {
      sudokuSampleBtn.addEventListener('click', () => {
        const cells = sudokuGridEl.querySelectorAll('.sudoku-cell');
        cells.forEach((cell, idx) => {
          const val = samplePuzzle[idx];
          cell.value = val === 0 ? '' : val;
          cell.classList.remove('solved');
          if (val !== 0) {
            cell.classList.add('given');
          } else {
            cell.classList.remove('given');
          }
        });
        if (sudokuStatus) sudokuStatus.textContent = "Sample 9x9 puzzle loaded. Click 'Solve Puzzle'.";
      });
    }

    if (sudokuClearBtn) {
      sudokuClearBtn.addEventListener('click', () => {
        const cells = sudokuGridEl.querySelectorAll('.sudoku-cell');
        cells.forEach(cell => {
          cell.value = '';
          cell.className = 'sudoku-cell';
        });
        if (sudokuStatus) sudokuStatus.textContent = "Grid cleared.";
      });
    }

    // Backtracking Algorithm Logic
    function getBoardState() {
      const cells = sudokuGridEl.querySelectorAll('.sudoku-cell');
      const board = [];
      for (let r = 0; r < 9; r++) {
        const row = [];
        for (let c = 0; c < 9; c++) {
          const idx = r * 9 + c;
          const val = parseInt(cells[idx].value) || 0;
          row.push(val);
        }
        board.push(row);
      }
      return board;
    }

    function isValid(board, row, col, num) {
      for (let i = 0; i < 9; i++) {
        if (board[row][i] === num || board[i][col] === num) return false;
      }
      const startRow = Math.floor(row / 3) * 3;
      const startCol = Math.floor(col / 3) * 3;
      for (let r = 0; r < 3; r++) {
        for (let c = 0; c < 3; c++) {
          if (board[startRow + r][startCol + c] === num) return false;
        }
      }
      return true;
    }

    function solveSudoku(board) {
      for (let r = 0; r < 9; r++) {
        for (let c = 0; c < 9; c++) {
          if (board[r][c] === 0) {
            for (let num = 1; num <= 9; num++) {
              if (isValid(board, r, c, num)) {
                board[r][c] = num;
                if (solveSudoku(board)) return true;
                board[r][c] = 0;
              }
            }
            return false;
          }
        }
      }
      return true;
    }

    if (sudokuSolveBtn) {
      sudokuSolveBtn.addEventListener('click', () => {
        const board = getBoardState();
        const cells = sudokuGridEl.querySelectorAll('.sudoku-cell');

        if (solveSudoku(board)) {
          for (let r = 0; r < 9; r++) {
            for (let c = 0; c < 9; c++) {
              const idx = r * 9 + c;
              if (!cells[idx].classList.contains('given')) {
                cells[idx].value = board[r][c];
                cells[idx].classList.add('solved');
              }
            }
          }
          if (sudokuStatus) sudokuStatus.textContent = "✨ Solved successfully using Backtracking Algorithm!";
          showToast("Sudoku solved!");
        } else {
          if (sudokuStatus) sudokuStatus.textContent = "❌ No valid solution exists for this configuration.";
          showToast("No valid solution found", "warning");
        }
      });
    }
  }

  // --------------------------------------------------
  // 6. MODALS MANAGEMENT
  // --------------------------------------------------
  const modalOpenBtns = document.querySelectorAll('.open-modal-btn');
  const modalCloseBtns = document.querySelectorAll('.modal-close');
  const sudokuDemoBtn = document.getElementById('open-sudoku-demo');

  modalOpenBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const modalId = btn.dataset.modal;
      const targetModal = document.getElementById(modalId);
      if (targetModal) targetModal.classList.add('active');
    });
  });

  if (sudokuDemoBtn) {
    sudokuDemoBtn.addEventListener('click', () => {
      const sudokuModal = document.getElementById('modal-sudoku');
      if (sudokuModal) sudokuModal.classList.add('active');
    });
  }

  modalCloseBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const modal = btn.closest('.modal-overlay');
      if (modal) modal.classList.remove('active');
    });
  });

  document.querySelectorAll('.modal-overlay').forEach(overlay => {
    overlay.addEventListener('click', (e) => {
      if (e.target === overlay) {
        overlay.classList.remove('active');
      }
    });
  });

  // --------------------------------------------------
  // 7. TOAST NOTIFICATIONS & COPY TO CLIPBOARD
  // --------------------------------------------------
  const toastContainer = document.getElementById('toast-container');

  function showToast(message, type = 'info') {
    if (!toastContainer) return;
    const toast = document.createElement('div');
    toast.className = `toast toast-${type}`;
    toast.innerHTML = `
      <i class="fa-solid ${type === 'warning' ? 'fa-triangle-exclamation text-yellow' : 'fa-circle-check text-cyan'}"></i>
      <span>${message}</span>
    `;
    toastContainer.appendChild(toast);

    setTimeout(() => {
      toast.style.opacity = '0';
      toast.style.transform = 'translateX(100%)';
      setTimeout(() => toast.remove(), 300);
    }, 3000);
  }

  const copyEmailBtn = document.getElementById('quick-copy-email');
  if (copyEmailBtn) {
    copyEmailBtn.addEventListener('click', () => {
      const email = copyEmailBtn.dataset.email || "manojkiotianeee@gmail.com";
      navigator.clipboard.writeText(email).then(() => {
        showToast(`Email copied: ${email}`);
      }).catch(() => {
        showToast("Email: manojkiotianeee@gmail.com");
      });
    });
  }

  // --------------------------------------------------
  // 8. CONTACT FORM SUBMISSION (FORMSUBMIT AJAX)
  // --------------------------------------------------
  const contactForm = document.getElementById('contact-form');
  if (contactForm) {
    contactForm.addEventListener('submit', async (e) => {
      e.preventDefault();

      const submitBtn = contactForm.querySelector('button[type="submit"]');
      const originalBtnHtml = submitBtn ? submitBtn.innerHTML : '';

      const name = document.getElementById('user-name').value.trim();
      const email = document.getElementById('user-email').value.trim();
      const subject = document.getElementById('user-subject').value.trim();
      const message = document.getElementById('user-message').value.trim();
      const honey = contactForm.querySelector('input[name="_honey"]')?.value || '';

      if (honey) {
        return; // Ignore bot submissions
      }

      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.innerHTML = '<span>Sending...</span><i class="fa-solid fa-spinner fa-spin"></i>';
      }

      try {
        const response = await fetch('https://formsubmit.co/ajax/manojkiotianeee@gmail.com', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Accept': 'application/json'
          },
          body: JSON.stringify({
            name,
            email,
            subject,
            message,
            _subject: `Portfolio Contact: ${subject}`,
            _template: 'table',
            _captcha: 'false',
            _honey: honey
          })
        });

        const data = await response.json();

        if (response.ok && (data.success === 'true' || data.success === true)) {
          showToast('Message sent successfully!');
          contactForm.reset();
        } else {
          showToast(data.message || 'Failed to send message. Please try again.', 'warning');
        }
      } catch (err) {
        showToast('Could not send message. Please check your connection or email directly.', 'warning');
      } finally {
        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.innerHTML = originalBtnHtml;
        }
      }
    });
  }
});
