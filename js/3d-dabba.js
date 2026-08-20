/**
 * AVR DABBA - 3D DEEP RED INDIAN CARRIAGE TIFFIN WEBGL VIEWER
 * Authentic deep red enamel tiers with brass locking frame and embossed "AVR DABBA" logo emblem plate.
 */

class AVRDabba3DViewer {
  constructor(canvasContainerId) {
    this.container = document.getElementById(canvasContainerId);
    if (!this.container) return;

    this.scene = null;
    this.camera = null;
    this.renderer = null;
    this.dabbaGroup = null;
    this.tiers = [];
    this.steamParticles = null;
    
    this.isExploded = false;
    this.autoRotate = true;
    this.isDragging = false;
    this.previousMousePosition = { x: 0, y: 0 };

    this.init();
  }

  init() {
    if (typeof THREE === 'undefined') {
      this.renderFallback();
      return;
    }

    const width = this.container.clientWidth || 500;
    const height = this.container.clientHeight || 500;

    this.scene = new THREE.Scene();

    this.camera = new THREE.PerspectiveCamera(38, width / height, 0.1, 1000);
    this.camera.position.set(0, 0.6, 7.8);

    this.renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' });
    this.renderer.setSize(width, height);
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.2;

    this.container.innerHTML = '';
    this.container.appendChild(this.renderer.domElement);

    this.setupLighting();
    this.buildIndianCarriageDabba();
    this.buildSteamParticles();
    this.setupEvents();

    this.animate = this.animate.bind(this);
    requestAnimationFrame(this.animate);
  }

  setupLighting() {
    const ambientLight = new THREE.AmbientLight(0xfff8ee, 1.6);
    this.scene.add(ambientLight);

    const keyLight = new THREE.DirectionalLight(0xffffff, 2.5);
    keyLight.position.set(6, 9, 6);
    keyLight.castShadow = true;
    this.scene.add(keyLight);

    const fillLight = new THREE.DirectionalLight(0xE5983B, 1.4);
    fillLight.position.set(-6, 3, -4);
    this.scene.add(fillLight);

    const rimLight = new THREE.DirectionalLight(0xffffff, 1.8);
    rimLight.position.set(0, -6, 5);
    this.scene.add(rimLight);
  }

  buildIndianCarriageDabba() {
    this.dabbaGroup = new THREE.Group();
    this.scene.add(this.dabbaGroup);

    // Deep Rich Crimson Red Enamel
    const deepRedEnamelMaterial = new THREE.MeshPhysicalMaterial({
      color: 0x8F0D13, // Deep Red
      metalness: 0.12,
      roughness: 0.12,
      clearcoat: 0.95,
      clearcoatRoughness: 0.06
    });

    // Rich Brass / Gold Metallic
    const brassGoldMaterial = new THREE.MeshStandardMaterial({
      color: 0xC8812D,
      metalness: 0.9,
      roughness: 0.2
    });

    const foodRiceMat = new THREE.MeshStandardMaterial({ color: 0xFFFBEB, roughness: 0.9 });
    const foodCurryMat = new THREE.MeshStandardMaterial({ color: 0xC8812D, roughness: 0.6 });
    const foodFruitMat = new THREE.MeshStandardMaterial({ color: 0x15803D, roughness: 0.4 });

    // Tier 1: Bottom Base Tier
    const tier1Group = new THREE.Group();
    tier1Group.userData = { originalY: -1.2, explodedY: -2.0, label: 'Base Tier: Warm Ghee Phulkas & Rice' };

    const tier1Mesh = new THREE.Mesh(new THREE.CylinderGeometry(1.22, 1.22, 1.05, 48), deepRedEnamelMaterial);
    tier1Mesh.castShadow = true;
    tier1Group.add(tier1Mesh);

    const rim1 = new THREE.Mesh(new THREE.TorusGeometry(1.23, 0.05, 16, 48), brassGoldMaterial);
    rim1.rotation.x = Math.PI / 2;
    rim1.position.y = -0.52;
    tier1Group.add(rim1);

    const food1 = new THREE.Mesh(new THREE.CylinderGeometry(1.12, 1.12, 0.15, 32), foodRiceMat);
    food1.position.y = 0.45;
    tier1Group.add(food1);

    tier1Group.position.y = tier1Group.userData.originalY;
    this.dabbaGroup.add(tier1Group);
    this.tiers.push(tier1Group);

    // Tier 2: Middle Tier with "AVR DABBA" Emblem Plate
    const tier2Group = new THREE.Group();
    tier2Group.userData = { originalY: 0.0, explodedY: -0.2, label: 'Mid Tier: Fresh Dal Tadka & Curries' };

    const tier2Mesh = new THREE.Mesh(new THREE.CylinderGeometry(1.22, 1.22, 1.05, 48), deepRedEnamelMaterial);
    tier2Mesh.castShadow = true;
    tier2Group.add(tier2Mesh);

    const rim2 = new THREE.Mesh(new THREE.TorusGeometry(1.23, 0.06, 16, 48), brassGoldMaterial);
    rim2.rotation.x = Math.PI / 2;
    rim2.position.y = 0;
    tier2Group.add(rim2);

    // High-Resolution "AVR DABBA" Brass Plate matching logo colors
    const canvas = document.createElement('canvas');
    canvas.width = 600;
    canvas.height = 240;
    const ctx = canvas.getContext('2d');
    
    // Gold metallic gradient background
    const gradient = ctx.createLinearGradient(0, 0, 600, 240);
    gradient.addColorStop(0, '#F59E0B');
    gradient.addColorStop(0.3, '#FEF3C7');
    gradient.addColorStop(0.7, '#FBBF24');
    gradient.addColorStop(1, '#D97706');
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, 600, 240);

    // Gold & Navy Borders
    ctx.strokeStyle = '#8C5212';
    ctx.lineWidth = 12;
    ctx.strokeRect(10, 10, 580, 220);

    ctx.strokeStyle = '#0B2545';
    ctx.lineWidth = 4;
    ctx.strokeRect(20, 20, 560, 200);

    // Text: "AVR" in Navy, "DABBA" in Gold/Red
    ctx.font = 'bold 84px "Times New Roman", Times, Georgia, serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';

    // Draw AVR in Navy
    ctx.fillStyle = '#0B2545';
    ctx.fillText('AVR', 210, 120);

    // Draw DABBA in Rich Gold/Dark Red
    ctx.fillStyle = '#C41E24';
    ctx.fillText('DABBA', 410, 120);

    const logoTexture = new THREE.CanvasTexture(canvas);
    const logoPlate = new THREE.Mesh(
      new THREE.PlaneGeometry(1.25, 0.5),
      new THREE.MeshStandardMaterial({ map: logoTexture, roughness: 0.2, metalness: 0.6 })
    );
    logoPlate.position.set(0, 0, 1.24);
    tier2Group.add(logoPlate);

    const food2 = new THREE.Mesh(new THREE.CylinderGeometry(1.12, 1.12, 0.15, 32), foodCurryMat);
    food2.position.y = 0.45;
    tier2Group.add(food2);

    tier2Group.position.y = tier2Group.userData.originalY;
    this.dabbaGroup.add(tier2Group);
    this.tiers.push(tier2Group);

    // Tier 3: Upper Snack Tier
    const tier3Group = new THREE.Group();
    tier3Group.userData = { originalY: 1.2, explodedY: 1.5, label: 'Top Tier: Fresh Pomegranate & Fruits' };

    const tier3Mesh = new THREE.Mesh(new THREE.CylinderGeometry(1.22, 1.22, 1.05, 48), deepRedEnamelMaterial);
    tier3Mesh.castShadow = true;
    tier3Group.add(tier3Mesh);

    const rim3 = new THREE.Mesh(new THREE.TorusGeometry(1.23, 0.05, 16, 48), brassGoldMaterial);
    rim3.rotation.x = Math.PI / 2;
    rim3.position.y = 0.52;
    tier3Group.add(rim3);

    const food3 = new THREE.Mesh(new THREE.CylinderGeometry(1.12, 1.12, 0.15, 32), foodFruitMat);
    food3.position.y = 0.45;
    tier3Group.add(food3);

    tier3Group.position.y = tier3Group.userData.originalY;
    this.dabbaGroup.add(tier3Group);
    this.tiers.push(tier3Group);

    // Tier 4: Domed Lid & Arched Indian Carriage Handle
    const lidGroup = new THREE.Group();
    lidGroup.userData = { originalY: 2.0, explodedY: 3.2, label: 'Insulated Lid & Carrying Frame' };

    const domeGeom = new THREE.SphereGeometry(1.22, 48, 24, 0, Math.PI * 2, 0, Math.PI / 3);
    const dome = new THREE.Mesh(domeGeom, deepRedEnamelMaterial);
    dome.position.y = -0.22;
    lidGroup.add(dome);

    const collar = new THREE.Mesh(new THREE.CylinderGeometry(0.4, 0.45, 0.2, 32), brassGoldMaterial);
    collar.position.y = 0.44;
    lidGroup.add(collar);

    // Iconic Arched Top Carriage Handle
    const handleCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-0.6, 0.44, 0),
      new THREE.Vector3(-0.5, 1.05, 0),
      new THREE.Vector3(0, 1.18, 0),
      new THREE.Vector3(0.5, 1.05, 0),
      new THREE.Vector3(0.6, 0.44, 0)
    ]);
    const handleGeom = new THREE.TubeGeometry(handleCurve, 32, 0.08, 16, false);
    const handle = new THREE.Mesh(handleGeom, brassGoldMaterial);
    lidGroup.add(handle);

    // Side Brass Clamping Frame Rods
    const frameL = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.045, 3.6, 16), brassGoldMaterial);
    frameL.position.set(-1.28, -1.3, 0);
    lidGroup.add(frameL);

    const frameR = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.045, 3.6, 16), brassGoldMaterial);
    frameR.position.set(1.28, -1.3, 0);
    lidGroup.add(frameR);

    // Bottom Cross Bar
    const bottomBar = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.045, 2.6, 16), brassGoldMaterial);
    bottomBar.rotation.z = Math.PI / 2;
    bottomBar.position.set(0, -3.1, 0);
    lidGroup.add(bottomBar);

    lidGroup.position.y = lidGroup.userData.originalY;
    this.dabbaGroup.add(lidGroup);
    this.tiers.push(lidGroup);

    // Soft Base Shadow Disc
    const shadowGeo = new THREE.PlaneGeometry(3.6, 3.6);
    const shadowMat = new THREE.MeshBasicMaterial({
      color: 0x060E1A,
      transparent: true,
      opacity: 0.35
    });
    const shadowMesh = new THREE.Mesh(shadowGeo, shadowMat);
    shadowMesh.rotation.x = -Math.PI / 2;
    shadowMesh.position.y = -2.1;
    this.scene.add(shadowMesh);

    this.dabbaGroup.rotation.x = 0.12;
    this.dabbaGroup.rotation.y = -0.35;
  }

  buildSteamParticles() {
    const particleCount = 28;
    const geom = new THREE.BufferGeometry();
    const positions = new Float32Array(particleCount * 3);

    for (let i = 0; i < particleCount; i++) {
      positions[i * 3 + 0] = (Math.random() - 0.5) * 1.2;
      positions[i * 3 + 1] = Math.random() * 2.5 + 1.2;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 1.2;
    }

    geom.setAttribute('position', new THREE.BufferAttribute(positions, 3));

    const pMaterial = new THREE.PointsMaterial({
      color: 0xFFFFFF,
      size: 0.24,
      transparent: true,
      opacity: 0.4,
      blending: THREE.AdditiveBlending
    });

    this.steamParticles = new THREE.Points(geom, pMaterial);
    this.steamParticles.visible = false;
    this.scene.add(this.steamParticles);
  }

  setupEvents() {
    const dom = this.renderer.domElement;

    dom.addEventListener('mousedown', (e) => {
      this.isDragging = true;
      this.autoRotate = false;
      this.previousMousePosition = { x: e.clientX, y: e.clientY };
    });

    window.addEventListener('mouseup', () => {
      this.isDragging = false;
    });

    dom.addEventListener('mousemove', (e) => {
      if (!this.isDragging) return;
      const deltaX = e.clientX - this.previousMousePosition.x;
      const deltaY = e.clientY - this.previousMousePosition.y;

      this.dabbaGroup.rotation.y += deltaX * 0.009;
      this.dabbaGroup.rotation.x += deltaY * 0.009;
      this.dabbaGroup.rotation.x = Math.max(-0.4, Math.min(0.6, this.dabbaGroup.rotation.x));

      this.previousMousePosition = { x: e.clientX, y: e.clientY };
    });

    // Touch
    dom.addEventListener('touchstart', (e) => {
      if (e.touches.length === 1) {
        this.isDragging = true;
        this.autoRotate = false;
        this.previousMousePosition = { x: e.touches[0].clientX, y: e.touches[0].clientY };
      }
    }, { passive: true });

    dom.addEventListener('touchmove', (e) => {
      if (!this.isDragging || e.touches.length !== 1) return;
      const deltaX = e.touches[0].clientX - this.previousMousePosition.x;
      const deltaY = e.touches[0].clientY - this.previousMousePosition.y;

      this.dabbaGroup.rotation.y += deltaX * 0.012;
      this.dabbaGroup.rotation.x += deltaY * 0.012;
      this.dabbaGroup.rotation.x = Math.max(-0.4, Math.min(0.6, this.dabbaGroup.rotation.x));

      this.previousMousePosition = { x: e.touches[0].clientX, y: e.touches[0].clientY };
    }, { passive: true });

    window.addEventListener('touchend', () => {
      this.isDragging = false;
    });

    const resizeObserver = new ResizeObserver(() => {
      if (!this.container || !this.renderer || !this.camera) return;
      const width = this.container.clientWidth;
      const height = this.container.clientHeight;
      if (width > 0 && height > 0) {
        this.camera.aspect = width / height;
        this.camera.updateProjectionMatrix();
        this.renderer.setSize(width, height);
      }
    });
    resizeObserver.observe(this.container);

    const explodeBtn = document.getElementById('btn-explode-3d');
    if (explodeBtn) {
      explodeBtn.addEventListener('click', () => this.toggleExplodedView());
    }

    const rotateToggleBtn = document.getElementById('btn-rotate-3d');
    if (rotateToggleBtn) {
      rotateToggleBtn.addEventListener('click', () => {
        this.autoRotate = !this.autoRotate;
        rotateToggleBtn.classList.toggle('active', this.autoRotate);
      });
    }
  }

  toggleExplodedView() {
    this.isExploded = !this.isExploded;
    if (this.steamParticles) {
      this.steamParticles.visible = this.isExploded;
    }
    const explodeBtn = document.getElementById('btn-explode-3d');
    if (explodeBtn) {
      explodeBtn.innerHTML = this.isExploded ? '<i class="bi bi-shield-lock"></i> Assemble Dabba' : '<i class="bi bi-layers"></i> Open & Inspect Meals (3D)';
    }
  }

  animate() {
    requestAnimationFrame(this.animate);

    if (this.autoRotate && !this.isDragging) {
      this.dabbaGroup.rotation.y += 0.007;
    }

    this.tiers.forEach(tier => {
      const targetY = this.isExploded ? tier.userData.explodedY : tier.userData.originalY;
      tier.position.y += (targetY - tier.position.y) * 0.08;
    });

    if (this.steamParticles && this.steamParticles.visible) {
      const positions = this.steamParticles.geometry.attributes.position.array;
      for (let i = 0; i < positions.length; i += 3) {
        positions[i + 1] += 0.025;
        positions[i] += Math.sin(Date.now() * 0.003 + i) * 0.004;
        if (positions[i + 1] > 3.8) {
          positions[i + 1] = 0.8;
          positions[i] = (Math.random() - 0.5) * 1.0;
        }
      }
      this.steamParticles.geometry.attributes.position.needsUpdate = true;
    }

    this.renderer.render(this.scene, this.camera);
  }

  renderFallback() {
    this.container.innerHTML = `
      <div style="display:flex; flex-direction:column; align-items:center; justify-content:center; height:100%; text-align:center; padding:2rem;">
        <img src="assets/images/logo.jpg" alt="AVR Dabba Mascot" style="width:240px; border-radius:24px; box-shadow:0 12px 30px rgba(11,37,69,0.2); border:4px solid #C8812D; margin-bottom:1rem;" />
        <h4 style="color:#8F0D13; font-weight:800;">AVR DABBA 3D LUNCH BOX</h4>
        <p style="color:#556987; font-size:0.95rem;">Pure Home Food Delivered Fresh to School</p>
      </div>
    `;
  }
}

window.init3DDabba = function(containerId = 'dabba-3d-canvas-container') {
  return new AVRDabba3DViewer(containerId);
};
