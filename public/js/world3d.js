import * as THREE from "/vendor/three.module.min.js";

const World3D = {
  ready: false,
  mode: "none",
  _raf: 0,
  _reduced: false,
  _mobile: false,

  init() {
    this._reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    this._mobile = window.matchMedia("(max-width: 820px)").matches;
    if (this._reduced || this._mobile) return;

    const canvas = document.getElementById("world3d");
    if (!canvas || typeof THREE === "undefined") return;

    try {
      this.renderer = new THREE.WebGLRenderer({
        canvas,
        antialias: true,
        alpha: true,
        powerPreference: "high-performance",
      });
      this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.6));
      this.renderer.setSize(window.innerWidth, window.innerHeight, false);
      this.renderer.setClearColor(0x000000, 0);

      this.scene = new THREE.Scene();
      this.camera = new THREE.PerspectiveCamera(42, window.innerWidth / window.innerHeight, 0.1, 80);
      this.camera.position.set(0, 0.15, 4.6);

      this.scene.add(new THREE.AmbientLight(0x7aa8c8, 0.55));
      const key = new THREE.DirectionalLight(0x3ed6e8, 1.1);
      key.position.set(2.4, 2.2, 3.2);
      this.scene.add(key);
      const rim = new THREE.DirectionalLight(0x8b6bff, 0.55);
      rim.position.set(-3, 1, -2);
      this.scene.add(rim);

      this.root = new THREE.Group();
      this.scene.add(this.root);
      this._buildGlobe();
      this._buildChaos();
      this._buildPath();

      this.ready = true;
      this._onResize = () => {
        if (!this.ready) return;
        this.camera.aspect = window.innerWidth / window.innerHeight;
        this.camera.updateProjectionMatrix();
        this.renderer.setSize(window.innerWidth, window.innerHeight, false);
      };
      window.addEventListener("resize", this._onResize);
      document.addEventListener("visibilitychange", () => {
        if (document.hidden) this._stop();
        else if (this.mode !== "none") this._start();
      });
    } catch (err) {
      this.ready = false;
    }
  },

  _buildGlobe() {
    this.globe = new THREE.Group();
    const geo = new THREE.SphereGeometry(1.35, 48, 48);
    const mat = new THREE.MeshStandardMaterial({
      color: 0x0b1524,
      roughness: 0.55,
      metalness: 0.25,
      emissive: 0x071018,
    });
    this.globe.add(new THREE.Mesh(geo, mat));
    this.globe.add(
      new THREE.LineSegments(
        new THREE.WireframeGeometry(new THREE.SphereGeometry(1.36, 24, 18)),
        new THREE.LineBasicMaterial({ color: 0x3ed6e8, transparent: true, opacity: 0.18 })
      )
    );

    const pts = [];
    const colors = [];
    for (let i = 0; i < 90; i++) {
      const phi = Math.acos(2 * Math.random() - 1);
      const theta = Math.random() * Math.PI * 2;
      const r = 1.38;
      pts.push(
        r * Math.sin(phi) * Math.cos(theta),
        r * Math.cos(phi),
        r * Math.sin(phi) * Math.sin(theta)
      );
      colors.push(0.24, 0.84, 0.91);
    }
    const pgeo = new THREE.BufferGeometry();
    pgeo.setAttribute("position", new THREE.Float32BufferAttribute(pts, 3));
    pgeo.setAttribute("color", new THREE.Float32BufferAttribute(colors, 3));
    this.globe.add(
      new THREE.Points(
        pgeo,
        new THREE.PointsMaterial({ size: 0.035, vertexColors: true, transparent: true, opacity: 0.9 })
      )
    );
    this.globe.visible = false;
    this.root.add(this.globe);
  },

  _buildChaos() {
    this.chaos = new THREE.Group();
    const geo = new THREE.BoxGeometry(0.18, 0.12, 0.04);
    for (let i = 0; i < 28; i++) {
      const mesh = new THREE.Mesh(
        geo,
        new THREE.MeshStandardMaterial({
          color: i % 3 === 0 ? 0x3ed6e8 : i % 3 === 1 ? 0x8b6bff : 0x4c7cf2,
          roughness: 0.4,
          metalness: 0.2,
          transparent: true,
          opacity: 0.55,
        })
      );
      mesh.userData.seed = Math.random() * Math.PI * 2;
      mesh.position.set((Math.random() - 0.5) * 6, (Math.random() - 0.5) * 3.4, (Math.random() - 0.5) * 3);
      this.chaos.add(mesh);
    }
    this.chaos.visible = false;
    this.root.add(this.chaos);
  },

  _buildPath() {
    this.path = new THREE.Group();
    const curve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-3.2, -0.4, 0),
      new THREE.Vector3(-2.1, 0.3, -0.4),
      new THREE.Vector3(-0.8, 0.1, 0.2),
      new THREE.Vector3(0.2, 0.55, -0.2),
      new THREE.Vector3(1.4, 0.05, 0.35),
      new THREE.Vector3(2.6, 0.4, -0.15),
      new THREE.Vector3(3.4, -0.1, 0),
    ]);
    const tube = new THREE.TubeGeometry(curve, 80, 0.012, 8, false);
    this.path.add(
      new THREE.Mesh(
        tube,
        new THREE.MeshBasicMaterial({ color: 0x3ed6e8, transparent: true, opacity: 0.7 })
      )
    );
    const nodes = curve.getPoints(12);
    nodes.forEach((p) => {
      const n = new THREE.Mesh(
        new THREE.SphereGeometry(0.045, 12, 12),
        new THREE.MeshBasicMaterial({ color: 0x8b6bff })
      );
      n.position.copy(p);
      this.path.add(n);
    });
    this.path.visible = false;
    this.root.add(this.path);
  },

  setMode(mode) {
    this.mode = mode;
    if (!this.ready) return;
    this.globe.visible = mode === "globe";
    this.chaos.visible = mode === "chaos" || mode === "converge";
    this.path.visible = mode === "path";
    this.camera.position.set(0, mode === "path" ? 0.4 : 0.15, mode === "globe" ? 4.2 : 4.8);
    if (mode === "none") this._stop();
    else this._start();
  },

  _start() {
    if (!this.ready || this._raf) return;
    const loop = (t) => {
      this._raf = requestAnimationFrame(loop);
      const s = t * 0.001;
      if (this.globe.visible) this.globe.rotation.y = s * 0.12;
      if (this.chaos.visible) {
        this.chaos.children.forEach((m, i) => {
          const seed = m.userData.seed;
          if (this.mode === "converge") {
            m.position.lerp(new THREE.Vector3(0, 0, 0), 0.012);
            m.rotation.y += 0.01;
          } else {
            m.position.x += Math.sin(s + seed) * 0.002;
            m.position.y += Math.cos(s * 0.8 + seed) * 0.002;
            m.rotation.z = Math.sin(s + i) * 0.4;
          }
        });
      }
      if (this.path.visible) {
        this.path.rotation.y = Math.sin(s * 0.25) * 0.12;
        this.path.position.y = Math.sin(s * 0.4) * 0.06;
      }
      this.root.rotation.y += (this._px || 0) * 0.02;
      this.root.rotation.x += (this._py || 0) * 0.015;
      this.renderer.render(this.scene, this.camera);
    };
    this._raf = requestAnimationFrame(loop);
  },

  _stop() {
    if (this._raf) cancelAnimationFrame(this._raf);
    this._raf = 0;
  },

  tilt(nx, ny) {
    this._px = nx;
    this._py = ny;
  },
};

window.World3D = World3D;
World3D.init();
