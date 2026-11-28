/* =========================================
   PERFORMANCE-OPTIMIZED MOTION ENGINE
   Keerthivasan R — Software Developer
   ========================================= */
document.addEventListener('DOMContentLoaded', () => {
  // ===== HERO NAME REVEAL =====
  const heroName = document.getElementById('heroName');
  if (heroName) heroName.setAttribute('aria-label', heroName.textContent.trim());

  // ===== LOADING SCREEN (Fast & Non-Blocking) =====
  const loadingScreen = document.getElementById('loadingScreen');
  const dismissLoader = () => {
    if (loadingScreen && !loadingScreen.classList.contains('hidden')) {
      loadingScreen.classList.add('hidden');
      document.body.style.overflow = 'auto';
    }
  };

  if (document.readyState === 'complete') {
    dismissLoader();
  } else {
    window.addEventListener('load', () => {
      setTimeout(dismissLoader, 200);
    }, { once: true });
  }
  // Safety timeout so user is never stuck
  setTimeout(dismissLoader, 2000);

  // ===== NAVBAR SCROLL EFFECT (rAF Debounced) =====
  const navbar = document.getElementById('navbar');
  let navTicking = false;

  window.addEventListener('scroll', () => {
    if (!navTicking) {
      window.requestAnimationFrame(() => {
        if (navbar) {
          if (window.pageYOffset > 80) {
            navbar.classList.add('scrolled');
          } else {
            navbar.classList.remove('scrolled');
          }
        }
        navTicking = false;
      });
      navTicking = true;
    }
  }, { passive: true });

  // ===== MOBILE NAV TOGGLE =====
  const navToggle = document.getElementById('navToggle');
  const navLinks = document.getElementById('navLinks');
  
  if (navToggle && navLinks) {
    navToggle.addEventListener('click', () => {
      navToggle.classList.toggle('active');
      navLinks.classList.toggle('open');
    });

    // Close nav on link click
    navLinks.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        navToggle.classList.remove('active');
        navLinks.classList.remove('open');
      });
    });
  }

  // ===== SMOOTH SCROLL =====
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const targetId = this.getAttribute('href');
      if (targetId && targetId !== '#') {
        const target = document.querySelector(targetId);
        if (target) {
          e.preventDefault();
          const offset = 80;
          const top = target.getBoundingClientRect().top + window.pageYOffset - offset;
          window.scrollTo({ top, behavior: 'smooth' });
        }
      }
    });
  });

  // ===== CURSOR GLOW (GPU Accelerated with translate3d & Idle Pause) =====
  const cursorGlow = document.getElementById('cursorGlow');
  if (cursorGlow && !('ontouchstart' in window)) {
    let mouseX = -100, mouseY = -100;
    let glowX = -100, glowY = -100;
    let isMoving = false;

    document.addEventListener('mousemove', (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      if (!isMoving) {
        isMoving = true;
        requestAnimationFrame(animateCursor);
      }
    }, { passive: true });

    function animateCursor() {
      glowX += (mouseX - glowX) * 0.2;
      glowY += (mouseY - glowY) * 0.2;
      cursorGlow.style.transform = `translate3d(${glowX - 10}px, ${glowY - 10}px, 0)`;

      if (Math.abs(mouseX - glowX) > 0.1 || Math.abs(mouseY - glowY) > 0.1) {
        requestAnimationFrame(animateCursor);
      } else {
        isMoving = false;
      }
    }
  } else if (cursorGlow) {
    cursorGlow.style.display = 'none';
  }

  // ===== SCROLL REVEAL ANIMATIONS (Unobserve after reveal for zero overhead) =====
  const observerOptions = {
    threshold: 0.15,
    rootMargin: '0px 0px -50px 0px'
  };

  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        revealObserver.unobserve(entry.target);
      }
    });
  }, observerOptions);

  document.querySelectorAll('.reveal, .reveal-left, .reveal-right, .stagger-children').forEach(el => {
    revealObserver.observe(el);
  });

  // ===== PARTICLE SYSTEM (Optimized count for silky framerates) =====
  const particlesContainer = document.getElementById('particles');
  if (particlesContainer) {
    const particleCount = 14;
    const fragment = document.createDocumentFragment();

    for (let i = 0; i < particleCount; i++) {
      const particle = document.createElement('div');
      particle.className = 'particle';
      const size = (Math.random() * 3 + 1.5).toFixed(1);
      const x = (Math.random() * 100).toFixed(1);
      const duration = (Math.random() * 12 + 10).toFixed(1);
      const delay = (Math.random() * 8).toFixed(1);
      const opacity = (Math.random() * 0.35 + 0.15).toFixed(2);

      particle.style.cssText = `
        width: ${size}px;
        height: ${size}px;
        left: ${x}%;
        animation-duration: ${duration}s;
        animation-delay: ${delay}s;
        opacity: ${opacity};
      `;
      fragment.appendChild(particle);
    }
    particlesContainer.appendChild(fragment);
  }

  // ===== ACTIVE NAV LINK HIGHLIGHTING (IntersectionObserver — 0 Layout Thrashing) =====
  const sections = document.querySelectorAll('section[id], footer[id]');
  const navAnchors = document.querySelectorAll('.nav-links a');
  
  if (sections.length && navAnchors.length) {
    const navObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const id = entry.target.getAttribute('id');
          navAnchors.forEach(anchor => {
            if (anchor.getAttribute('href') === `#${id}`) {
              anchor.classList.add('active');
            } else {
              anchor.classList.remove('active');
            }
          });
        }
      });
    }, { rootMargin: '-20% 0px -65% 0px' });

    sections.forEach(sec => navObserver.observe(sec));
  }

  // ===== PROJECT CARD HOVER EFFECT (Cached rect, no forced reflow) =====
  document.querySelectorAll('.project-card').forEach(card => {
    let rect = null;

    card.addEventListener('mouseenter', () => {
      rect = card.getBoundingClientRect();
    }, { passive: true });

    card.addEventListener('mousemove', (e) => {
      if (!rect) rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      card.style.background = `
        radial-gradient(circle at ${x}px ${y}px, rgba(212,168,83,0.06) 0%, transparent 50%),
        rgba(10, 14, 26, 0.8)
      `;
    }, { passive: true });

    card.addEventListener('mouseleave', () => {
      rect = null;
      card.style.background = 'rgba(10, 14, 26, 0.8)';
    });
  });

  // ===== TECH ITEM HOVER EFFECT =====
  document.querySelectorAll('.tech-item').forEach(item => {
    item.addEventListener('mouseenter', () => {
      item.style.transform = 'translateY(-5px) scale(1.05)';
    }, { passive: true });
    item.addEventListener('mouseleave', () => {
      item.style.transform = '';
    }, { passive: true });
  });

  // ===== TYPING EFFECT FOR HERO TAGLINE =====
  const tagline = document.querySelector('.hero-tagline');
  if (tagline) {
    const text = tagline.textContent;
    tagline.textContent = '';
    tagline.style.opacity = '1';
    tagline.style.animation = 'none';
    
    let charIndex = 0;
    function typeChar() {
      if (charIndex < text.length) {
        tagline.textContent += text[charIndex];
        charIndex++;
        setTimeout(typeChar, 45);
      }
    }
    setTimeout(typeChar, 600);
  }

  // ===== LOGO CLICK → SCROLL TO TOP =====
  const navLogo = document.getElementById('navLogo');
  if (navLogo) {
    navLogo.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  // ===== JOURNEY TIMELINE DOT ANIMATION =====
  const journeyDots = document.querySelectorAll('.journey-dot');
  if (journeyDots.length) {
    const dotObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.style.transform = 'translateX(-50%) scale(1.3)';
          entry.target.style.boxShadow = '0 0 30px rgba(212,168,83,0.6)';
          setTimeout(() => {
            entry.target.style.transform = 'translateX(-50%) scale(1)';
            entry.target.style.boxShadow = '0 0 20px rgba(212,168,83,0.4)';
          }, 500);
          dotObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.5 });

    journeyDots.forEach(dot => dotObserver.observe(dot));
  }

  // ===== FOOTER WORDS PARALLAX (IntersectionObserver + rAF Throttled) =====
  const footerWords = document.querySelector('.footer-words');
  if (footerWords) {
    const words = footerWords.querySelectorAll('span');
    let isFooterVisible = false;
    let footerTicking = false;

    const footerObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        isFooterVisible = entry.isIntersecting;
      });
    }, { threshold: 0.05 });
    footerObserver.observe(footerWords);

    window.addEventListener('scroll', () => {
      if (isFooterVisible && !footerTicking) {
        requestAnimationFrame(() => {
          const rect = footerWords.getBoundingClientRect();
          if (rect.top < window.innerHeight && rect.bottom > 0) {
            const progress = 1 - (rect.top / window.innerHeight);
            words.forEach((word, i) => {
              const offset = (i - 1.5) * progress * 10;
              word.style.transform = `translateX(${offset}px)`;
            });
          }
          footerTicking = false;
        });
        footerTicking = true;
      }
    }, { passive: true });
  }

  // ===== HERO VIDEO & HIGH-EFFICIENCY TRANSPARENT PORTRAIT ENGINE =====
  function initHeroVideos() {
    const bgVideo = document.getElementById('heroBgVideo');
    const heroBgDiv = document.querySelector('.hero-bg');
    const portraitSource = document.getElementById('heroPortraitSourceVideo');
    const portraitCanvas = document.getElementById('heroPortraitCanvas');
    const portraitWrap = document.querySelector('.hero-portrait-wrap');
    const heroSection = document.getElementById('hero');

    // Background video: transition fallback when video starts playing
    if (bgVideo && heroBgDiv) {
      bgVideo.addEventListener('playing', () => {
        heroBgDiv.classList.add('video-playing');
      }, { once: true });
      bgVideo.play().catch(() => {});
    }

    if (portraitSource && portraitCanvas && portraitWrap) {
      const gl = portraitCanvas.getContext('webgl', {
        alpha: true,
        premultipliedAlpha: false,
        powerPreference: 'high-performance',
        antialias: false
      });

      if (!gl) {
        portraitSource.play().catch(() => {});
        return;
      }

      // Vertex Shader
      const vsSource = `
        attribute vec2 a_pos;
        varying vec2 v_texCoord;
        void main() {
          v_texCoord = vec2((a_pos.x + 1.0) * 0.5, 1.0 - (a_pos.y + 1.0) * 0.5);
          gl_Position = vec4(a_pos, 0.0, 1.0);
        }
      `;

      // Fragment Shader: Hardware-accelerated alpha extraction + color tone ALU
      const fsSource = `
        precision mediump float;
        uniform sampler2D u_video;
        varying vec2 v_texCoord;
        void main() {
          vec2 rgbCoord = vec2(v_texCoord.x, v_texCoord.y * 0.5);
          vec2 alphaCoord = vec2(v_texCoord.x, 0.5 + v_texCoord.y * 0.5);
          vec4 color = texture2D(u_video, rgbCoord);
          float alpha = texture2D(u_video, alphaCoord).r;

          // GPU-native contrast and saturation (replaces expensive CSS filter)
          vec3 rgb = (color.rgb - 0.5) * 1.04 + 0.5;
          float luma = dot(rgb, vec3(0.2126, 0.7152, 0.0722));
          rgb = mix(vec3(luma), rgb, 1.04) * 1.02;

          gl_FragColor = vec4(rgb, alpha);
        }
      `;

      const createShader = (type, src) => {
        const s = gl.createShader(type);
        gl.shaderSource(s, src);
        gl.compileShader(s);
        return s;
      };

      const prog = gl.createProgram();
      gl.attachShader(prog, createShader(gl.VERTEX_SHADER, vsSource));
      gl.attachShader(prog, createShader(gl.FRAGMENT_SHADER, fsSource));
      gl.linkProgram(prog);
      gl.useProgram(prog);

      const posBuffer = gl.createBuffer();
      gl.bindBuffer(gl.ARRAY_BUFFER, posBuffer);
      gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([
        -1, -1,
         1, -1,
        -1,  1,
        -1,  1,
         1, -1,
         1,  1
      ]), gl.STATIC_DRAW);

      const aPos = gl.getAttribLocation(prog, 'a_pos');
      gl.enableVertexAttribArray(aPos);
      gl.vertexAttribPointer(aPos, 2, gl.FLOAT, false, 0, 0);

      const texture = gl.createTexture();
      gl.bindTexture(gl.TEXTURE_2D, texture);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);

      let isVisible = true;
      let hasFadedIn = false;
      let lastRenderTime = -1;
      let animFrameId = null;
      let vfcCallbackId = null;

      // Draw single frame to canvas
      function drawFrame() {
        if (!isVisible || portraitSource.paused || portraitSource.ended || portraitSource.readyState < 2) return;
        gl.bindTexture(gl.TEXTURE_2D, texture);
        gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, portraitSource);
        gl.drawArrays(gl.TRIANGLES, 0, 6);

        if (!hasFadedIn) {
          hasFadedIn = true;
          portraitWrap.classList.add('portrait-video-playing');
        }
      }

      // Video-synced frame loop using requestVideoFrameCallback (24fps exact decode sync)
      function onVideoFrame() {
        if (!isVisible) return;
        drawFrame();
        if ('requestVideoFrameCallback' in portraitSource) {
          vfcCallbackId = portraitSource.requestVideoFrameCallback(onVideoFrame);
        }
      }

      // Fallback loop for older browsers (checks currentTime change to prevent duplicate uploads)
      function fallbackLoop() {
        if (!isVisible) return;
        if (portraitSource.currentTime !== lastRenderTime) {
          lastRenderTime = portraitSource.currentTime;
          drawFrame();
        }
        animFrameId = requestAnimationFrame(fallbackLoop);
      }

      function startPlaybackLoop() {
        if ('requestVideoFrameCallback' in portraitSource) {
          if (!vfcCallbackId) {
            vfcCallbackId = portraitSource.requestVideoFrameCallback(onVideoFrame);
          }
        } else {
          if (!animFrameId) {
            animFrameId = requestAnimationFrame(fallbackLoop);
          }
        }
      }

      function stopPlaybackLoop() {
        if (vfcCallbackId && 'cancelVideoFrameCallback' in portraitSource) {
          portraitSource.cancelVideoFrameCallback(vfcCallbackId);
          vfcCallbackId = null;
        }
        if (animFrameId) {
          cancelAnimationFrame(animFrameId);
          animFrameId = null;
        }
      }

      portraitSource.addEventListener('playing', () => {
        startPlaybackLoop();
      });

      portraitSource.play().then(() => {
        startPlaybackLoop();
      }).catch(() => {});

      // Pause/resume videos and renderer on scroll (ZERO context recreation or memory leaks)
      if ('IntersectionObserver' in window && heroSection) {
        const heroObserver = new IntersectionObserver((entries) => {
          entries.forEach(entry => {
            if (entry.isIntersecting) {
              if (!isVisible) {
                isVisible = true;
                if (bgVideo && bgVideo.paused) bgVideo.play().catch(() => {});
                if (portraitSource && portraitSource.paused) portraitSource.play().catch(() => {});
                startPlaybackLoop();
              }
            } else {
              if (isVisible) {
                isVisible = false;
                if (bgVideo && !bgVideo.paused) bgVideo.pause();
                if (portraitSource && !portraitSource.paused) portraitSource.pause();
                stopPlaybackLoop();
              }
            }
          });
        }, { threshold: 0.05 });
        heroObserver.observe(heroSection);
      }
    }
  }

  initHeroVideos();

  console.log('%c☠️ Welcome to the Grand Line, nakama! ☠️', 
    'color: #d4a853; font-size: 20px; font-family: serif; font-weight: bold; text-shadow: 2px 2px 4px rgba(0,0,0,0.5);');
});
