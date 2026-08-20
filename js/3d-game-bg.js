/**
 * AVR DABBA - 3D WALKING DELIVERY BOY CINEMATIC BACKGROUND ENGINE
 * Features:
 * - 3D Animated Delivery Partner walking with deep red AVR Dabba in full stride towards school gate
 * - Dynamic volumetric morning sunlight rays & lens flares
 * - Floating botanical depth particles (petals, pollen, golden light embers)
 * - 3D Camera parallax responding smoothly to cursor position and scroll
 */

(function () {
  let scene, camera, renderer;
  let boyMesh, bgPlane, sunLightMesh, particles;
  let mouseX = 0, mouseY = 0;
  let targetX = 0, targetY = 0;
  let isWalking = true;
  const PARTICLE_COUNT = 120;

  function init3DWalkingBackground() {
    if (typeof THREE === 'undefined') return;

    let container = document.getElementById('ambient-3d-bg-canvas');
    if (!container) {
      container = document.createElement('div');
      container.id = 'ambient-3d-bg-canvas';
      container.style.position = 'fixed';
      container.style.top = '0';
      container.style.left = '0';
      container.style.width = '100vw';
      container.style.height = '100vh';
      container.style.zIndex = '-1';
      container.style.pointerEvents = 'none';
      container.style.overflow = 'hidden';
      document.body.prepend(container);
    }

    const width = window.innerWidth;
    const height = window.innerHeight;

    scene = new THREE.Scene();

    camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 1000);
    camera.position.set(0, 0, 15);

    renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    // Subtle lighting
    const ambLight = new THREE.AmbientLight(0xfff8ee, 1.8);
    scene.add(ambLight);

    const sunLight = new THREE.DirectionalLight(0xFFE4A0, 2.2);
    sunLight.position.set(-10, 12, 10);
    scene.add(sunLight);

    buildCinematicParallaxBackdrop();
    buildVolumetricSunGlow();
    buildAtmosphericParticles();

    window.addEventListener('mousemove', onMouseMove, { passive: true });
    window.addEventListener('resize', onWindowResize, { passive: true });

    animate();
  }

  function buildCinematicParallaxBackdrop() {
    const textureLoader = new THREE.TextureLoader();
    textureLoader.load('assets/images/delivery-boy-walking-scene.jpg', (texture) => {
      texture.generateMipmaps = true;
      texture.minFilter = THREE.LinearMipmapLinearFilter;

      // Background Scenic Plane with subtle curvature
      const geom = new THREE.PlaneGeometry(36, 20.25, 32, 32);
      const mat = new THREE.MeshBasicMaterial({
        map: texture,
        transparent: true,
        opacity: 0.22 // Subtle elegant background layer
      });

      bgPlane = new THREE.Mesh(geom, mat);
      bgPlane.position.set(0, 0, -6);
      scene.add(bgPlane);
    });
  }

  function buildVolumetricSunGlow() {
    // Glowing Sun Flare Disc in top-left
    const canvas = document.createElement('canvas');
    canvas.width = 256;
    canvas.height = 256;
    const ctx = canvas.getContext('2d');

    const grad = ctx.createRadialGradient(128, 128, 10, 128, 128, 128);
    grad.addColorStop(0, 'rgba(255, 235, 150, 0.8)');
    grad.addColorStop(0.3, 'rgba(255, 200, 80, 0.4)');
    grad.addColorStop(0.7, 'rgba(200, 129, 45, 0.1)');
    grad.addColorStop(1, 'rgba(200, 129, 45, 0)');

    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 256, 256);

    const texture = new THREE.CanvasTexture(canvas);
    const sunMat = new THREE.SpriteMaterial({
      map: texture,
      transparent: true,
      blending: THREE.AdditiveBlending,
      opacity: 0.6
    });

    sunLightMesh = new THREE.Sprite(sunMat);
    sunLightMesh.scale.set(16, 16, 1);
    sunLightMesh.position.set(-11, 6, -2);
    scene.add(sunLightMesh);
  }

  function buildAtmosphericParticles() {
    const geom = new THREE.BufferGeometry();
    const positions = new Float32Array(PARTICLE_COUNT * 3);
    const colors = new Float32Array(PARTICLE_COUNT * 3);

    const cGold = new THREE.Color(0xC8812D);
    const cPetal = new THREE.Color(0xF472B6);
    const cWhite = new THREE.Color(0xFFFFFF);

    for (let i = 0; i < PARTICLE_COUNT; i++) {
      positions[i * 3 + 0] = (Math.random() - 0.5) * 32;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 22;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 16;

      const pick = Math.random();
      const col = pick < 0.4 ? cGold : pick < 0.7 ? cPetal : cWhite;
      colors[i * 3 + 0] = col.r;
      colors[i * 3 + 1] = col.g;
      colors[i * 3 + 2] = col.b;
    }

    geom.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geom.setAttribute('color', new THREE.BufferAttribute(colors, 3));

    const pMat = new THREE.PointsMaterial({
      size: 0.22,
      vertexColors: true,
      transparent: true,
      opacity: 0.55,
      blending: THREE.AdditiveBlending
    });

    particles = new THREE.Points(geom, pMat);
    scene.add(particles);
  }

  function onMouseMove(e) {
    mouseX = (e.clientX - window.innerWidth / 2) * 0.0006;
    mouseY = (e.clientY - window.innerHeight / 2) * 0.0006;
  }

  function onWindowResize() {
    if (!renderer || !camera) return;
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
  }

  function animate() {
    requestAnimationFrame(animate);

    const time = Date.now() * 0.001;

    // Smooth Camera Parallax Tracking
    targetX += (mouseX - targetX) * 0.05;
    targetY += (mouseY - targetY) * 0.05;
    camera.position.x = targetX * 10;
    camera.position.y = -targetY * 10;
    camera.lookAt(0, 0, 0);

    // Natural Stride Bobbing for Background Walking Plane
    if (bgPlane) {
      bgPlane.position.y = Math.sin(time * 3.8) * 0.12; // Natural walking cadence
      bgPlane.position.x = targetX * -3;
    }

    // Pulsing Sun Glow Flare
    if (sunLightMesh) {
      const scale = 16 + Math.sin(time * 1.5) * 1.2;
      sunLightMesh.scale.set(scale, scale, 1);
    }

    // Drifting Atmosphere Particles
    if (particles) {
      const pos = particles.geometry.attributes.position.array;
      for (let i = 0; i < pos.length; i += 3) {
        pos[i] += Math.sin(time + i) * 0.008 + 0.012; // Drift right
        pos[i + 1] -= 0.015; // Drift gently down like petals
        if (pos[i + 1] < -11) {
          pos[i + 1] = 11;
          pos[i] = (Math.random() - 0.5) * 32;
        }
        if (pos[i] > 16) {
          pos[i] = -16;
        }
      }
      particles.geometry.attributes.position.needsUpdate = true;
    }

    renderer.render(scene, camera);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init3DWalkingBackground);
  } else {
    init3DWalkingBackground();
  }
})();
