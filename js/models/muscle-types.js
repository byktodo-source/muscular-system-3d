// ===== MODELOS 3D: TIPOS DE TEJIDO MUSCULAR =====

function createMuscleTypesModels() {
    const types = {};

    // 1. MÚSCULO ESQUELÉTICO (Estriado, Voluntario)
    types.skeletal = createSkeletalMuscle();

    // 2. MÚSCULO CARDÍACO (Estriado, Involuntario)
    types.cardiac = createCardiacMuscle();

    // 3. MÚSCULO LISO (No estriado, Involuntario)
    types.smooth = createSmoothMuscle();

    return types;
}

function createSkeletalMuscle() {
    const group = new THREE.Group();
    group.name = 'skeletalMuscle';

    const material = new THREE.MeshPhongMaterial({
        color: 0xff6b6b,
        emissive: 0xcc0000,
        shininess: 100
    });

    // Fibra muscular principal
    const fiberGeometry = new THREE.CylinderGeometry(12, 12, 60, 32);
    const fiberMesh = new THREE.Mesh(fiberGeometry, material);
    group.add(fiberMesh);

    // Estrías (bandas A e I)
    const stripeMaterial = new THREE.LineBasicMaterial({ color: 0xffffff, linewidth: 2 });
    for (let i = -20; i <= 20; i += 5) {
        const stripGeo = new THREE.BufferGeometry();
        const stripPoints = [
            new THREE.Vector3(-12, i, 0),
            new THREE.Vector3(12, i, 0)
        ];
        stripGeo.setFromPoints(stripPoints);
        const stripLine = new THREE.Line(stripGeo, stripeMaterial);
        group.add(stripLine);
    }

    // Tendon attachments
    const tendonMat = new THREE.MeshPhongMaterial({ color: 0xccaa88 });

    const topTendonGeo = new THREE.ConeGeometry(13, 8, 32);
    const topTendon = new THREE.Mesh(topTendonGeo, tendonMat);
    topTendon.position.y = 34;
    group.add(topTendon);

    const bottomTendonGeo = new THREE.ConeGeometry(13, 8, 32);
    const bottomTendon = new THREE.Mesh(bottomTendonGeo, tendonMat);
    bottomTendon.position.y = -34;
    bottomTendon.rotation.z = Math.PI;
    group.add(bottomTendon);

    // Etiquetas
    group.userData = {
        type: 'Esquelético',
        control: 'Voluntario',
        appearance: 'Estriado',
        location: 'Unido a huesos',
        function: 'Movimiento voluntario'
    };

    return group;
}

function createCardiacMuscle() {
    const group = new THREE.Group();
    group.name = 'cardiacMuscle';

    const material = new THREE.MeshPhongMaterial({
        color: 0xff1744,
        emissive: 0xc41c3b,
        shininess: 90
    });

    // Fibra ramificada (característica del cardíaco)
    const mainGeometry = new THREE.CylinderGeometry(14, 14, 50, 32);
    const mainMesh = new THREE.Mesh(mainGeometry, material);
    group.add(mainMesh);

    // Ramificaciones
    const branchGeometry = new THREE.CylinderGeometry(8, 8, 30, 16);

    const branch1 = new THREE.Mesh(branchGeometry, material);
    branch1.position.set(10, 10, 0);
    branch1.rotation.z = 0.5;
    group.add(branch1);

    const branch2 = new THREE.Mesh(branchGeometry, material);
    branch2.position.set(-10, -10, 0);
    branch2.rotation.z = 0.5;
    group.add(branch2);

    // Discos intercalares (nexos)
    const discMat = new THREE.MeshPhongMaterial({ color: 0xffeb3b, emissive: 0xffd700 });
    for (let i = -15; i <= 15; i += 10) {
        const discGeo = new THREE.CylinderGeometry(15, 15, 1, 32);
        const disc = new THREE.Mesh(discGeo, discMat);
        disc.position.y = i;
        group.add(disc);
    }

    group.userData = {
        type: 'Cardíaco',
        control: 'Involuntario',
        appearance: 'Estriado',
        location: 'Paredes del corazón',
        function: 'Bombear sangre',
        specialFeature: 'Discos intercalares'
    };

    return group;
}

function createSmoothMuscle() {
    const group = new THREE.Group();
    group.name = 'smoothMuscle';

    const material = new THREE.MeshPhongMaterial({
        color: 0xff9800,
        emissive: 0xf57c00,
        shininess: 50
    });

    // Fibra lisa (sin estrías, forma más suave)
    const fiberGeometry = new THREE.CylinderGeometry(10, 10, 50, 16);
    const fiberMesh = new THREE.Mesh(fiberGeometry, material);
    group.add(fiberMesh);

    // Núcleo visible (smooth muscle tiene núcleo central)
    const nucleusMat = new THREE.MeshPhongMaterial({ color: 0x424242, emissive: 0x212121 });
    const nucleusGeo = new THREE.SphereGeometry(4, 16, 16);
    const nucleus = new THREE.Mesh(nucleusGeo, nucleusMat);
    nucleus.position.y = 0;
    nucleus.position.z = 10;
    group.add(nucleus);

    // Múltiples fibras (capas de células lisas en órganos)
    const layer2Geo = new THREE.CylinderGeometry(8, 8, 48, 16);
    const layer2 = new THREE.Mesh(layer2Geo, material);
    layer2.position.z = 15;
    layer2.opacity = 0.7;
    group.add(layer2);

    group.userData = {
        type: 'Liso',
        control: 'Involuntario',
        appearance: 'No estriado',
        location: 'Órganos huecos',
        function: 'Movimiento peristáltico',
        speed: 'Contracción lenta y sostenida'
    };

    return group;
}
