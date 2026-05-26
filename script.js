// State Management
const state = {
    targetText: '',
    userInput: '',
    startTime: null,
    endTime: null,
    errors: 0,
    totalChars: 0,
    correctChars: 0,
    isTyping: false,
    isCompleted: false,
    soundEnabled: true,
    keyboardVisible: true,
    theme: 'light',
    statsInterval: null,
    paragraphIndex: 0
};

// DOM Elements
const elements = {
    textDisplay: document.getElementById('textDisplay'),
    typingInput: document.getElementById('typingInput'),
    paragraphSize: document.getElementById('paragraphSize'),
    generateBtn: document.getElementById('generateBtn'),
    restartBtn: document.getElementById('restartBtn'),
    themeToggle: document.getElementById('themeToggle'),
    soundToggle: document.getElementById('soundToggle'),
    keyboardToggle: document.getElementById('keyboardToggle'),
    keyboard: document.getElementById('keyboard'),
    completionOverlay: document.getElementById('completionOverlay'),
    completionMessage: document.getElementById('completionMessage'),
    completionWPM: document.getElementById('completionWPM'),
    wpm: document.getElementById('wpm'),
    accuracy: document.getElementById('accuracy'),
    time: document.getElementById('time'),
    errors: document.getElementById('errors')
};

// Meaningful English paragraphs for typing practice
const englishParagraphs = [
    'artificial intelligence is transforming how we work and learn with machine learning algorithms that can process vast amounts of data and make predictions',
    'india is the world largest democracy with over one billion people and a rich cultural heritage spanning thousands of years of history',
    'renewable energy sources like solar and wind power are becoming increasingly important as we work to reduce carbon emissions and combat climate change',
    'the human brain contains approximately one hundred billion neurons that communicate through electrical and chemical signals to create thoughts and memories',
    'quantum computing represents a revolutionary leap in processing power using quantum mechanical phenomena to solve complex problems much faster than classical computers',
    'the internet has connected billions of people worldwide enabling instant communication and access to information that was previously unimaginable',
    'space exploration has advanced significantly with missions to mars and beyond expanding our understanding of the universe and our place within it',
    'climate change is one of the most pressing challenges facing humanity requiring global cooperation and innovative solutions to reduce greenhouse gas emissions',
    'education is fundamental to human development providing knowledge skills and opportunities that enable individuals to reach their full potential in life',
    'technology has revolutionized healthcare with medical devices diagnostic tools and treatments that save millions of lives every year around the world',
    'india space program has achieved remarkable success with missions to mars and the moon demonstrating the country growing technological capabilities',
    'sustainable agriculture practices are essential for feeding the world population while protecting soil health and preserving water resources for future generations',
    'the digital revolution has transformed how we communicate shop work and entertain ourselves creating new industries and changing traditional business models',
    'renewable energy technologies are becoming more affordable and efficient making clean power accessible to communities around the world including rural areas',
    'artificial intelligence and automation are reshaping the job market requiring workers to develop new skills and adapt to rapidly changing workplace demands',
    'india economy has grown significantly over the past decades becoming one of the largest economies in the world with diverse industries and innovation',
    'scientific research continues to expand our knowledge of the natural world from microscopic organisms to distant galaxies revealing the complexity of existence',
    'the internet of things connects everyday devices to the internet creating smart homes cities and systems that improve efficiency and quality of life',
    'renewable energy sources like solar panels and wind turbines are becoming more cost effective making clean energy accessible to more people worldwide',
    'education technology has transformed learning with online courses virtual classrooms and interactive tools that make education more accessible and engaging',
    'india rich biodiversity includes thousands of plant and animal species many of which are found nowhere else on earth requiring conservation efforts',
    'quantum physics has revealed the strange behavior of particles at the smallest scales challenging our understanding of reality and enabling new technologies',
    'global warming is causing sea levels to rise and weather patterns to change affecting ecosystems and human communities around the world',
    'machine learning algorithms can analyze medical images detect diseases and assist doctors in making more accurate diagnoses and treatment decisions',
    'india information technology sector has become a global leader providing software services and digital solutions to companies around the world',
    'sustainable development requires balancing economic growth with environmental protection to ensure resources are available for future generations',
    'the human genome project mapped all human genes providing insights into genetic diseases and opening new possibilities for personalized medicine',
    'renewable energy infrastructure is expanding rapidly with solar farms wind parks and hydroelectric plants generating clean power for millions of homes',
    'artificial intelligence is being used to solve complex problems in fields ranging from healthcare and transportation to finance and scientific research',
    'india startup ecosystem has grown dramatically with innovative companies developing solutions for local and global markets across various industries',
    'virtual reality and augmented reality technologies are creating immersive experiences that transform entertainment education and professional training across many industries',
    'blockchain technology provides secure and transparent ways to record transactions and manage digital assets without relying on central authorities or intermediaries',
    'india manufacturing sector has expanded significantly producing goods for domestic consumption and export markets while creating millions of employment opportunities',
    'genetic engineering and biotechnology are advancing medical treatments and agricultural productivity while raising important ethical questions about scientific boundaries',
    'cloud computing enables businesses and individuals to access powerful computing resources and storage over the internet without maintaining physical infrastructure',
    'india cultural diversity includes hundreds of languages thousands of festivals and countless traditions that reflect the country rich historical heritage',
    'cybersecurity has become critical as more aspects of daily life move online requiring constant vigilance and advanced protection against digital threats',
    'robotics and automation are transforming manufacturing logistics and service industries by performing tasks with precision and efficiency around the clock',
    'india railway network is one of the largest in the world connecting cities and villages across vast distances and serving millions of passengers daily',
    'big data analytics helps organizations make informed decisions by processing and analyzing massive amounts of information to identify patterns and trends',
    'electric vehicles are gaining popularity as battery technology improves and charging infrastructure expands offering cleaner alternatives to traditional transportation',
    'india pharmaceutical industry produces affordable medicines for domestic and international markets making healthcare more accessible to people worldwide',
    'neural networks and deep learning algorithms can recognize patterns in images speech and text enabling applications like facial recognition and language translation',
    'nanotechnology involves manipulating matter at the atomic and molecular scale to create materials and devices with unique properties and applications',
    'india textile industry is one of the oldest and largest in the world producing fabrics and garments for both domestic markets and international export',
    'augmented reality overlays digital information onto the real world through devices like smartphones and smart glasses enhancing our perception of reality',
    'ocean conservation efforts are crucial for protecting marine ecosystems and preserving biodiversity as oceans cover more than seventy percent of earth surface',
    'india film industry known as bollywood produces hundreds of movies annually entertaining audiences worldwide and showcasing the country rich cultural stories',
    'three dimensional printing technology allows manufacturing of complex objects layer by layer revolutionizing prototyping and custom production across industries',
    'india banking sector has modernized significantly with digital payment systems mobile banking and financial inclusion initiatives reaching millions of people',
    'biometric authentication uses unique physical characteristics like fingerprints and facial features to provide secure access to devices and systems',
    'india tourism industry attracts millions of visitors annually showcasing historical monuments diverse landscapes and vibrant cultural experiences across the country',
    'autonomous vehicles use sensors cameras and artificial intelligence to navigate roads without human drivers potentially transforming transportation systems',
    'india agricultural sector employs millions of farmers and produces diverse crops including rice wheat cotton and spices for domestic and global markets',
    'edge computing processes data closer to where it is generated reducing latency and enabling real time applications in internet of things devices',
    'india education system includes thousands of schools colleges and universities providing learning opportunities to millions of students across the nation',
    'precision medicine tailors medical treatment to individual patients based on their genetic makeup lifestyle and environmental factors for better outcomes',
    'india telecommunications network has expanded rapidly with mobile phones and internet connectivity reaching even remote rural areas of the country',
    'smart cities integrate technology and data to improve urban infrastructure transportation energy management and quality of life for residents',
    'india renewable energy capacity has grown substantially with solar and wind power projects contributing to the country clean energy goals',
    'natural language processing enables computers to understand interpret and generate human language powering chatbots and translation services',
    'india defense sector has developed advanced capabilities in aerospace naval systems and missile technology to ensure national security',
    'microservices architecture breaks down applications into smaller independent services that can be developed deployed and scaled independently',
    'india food processing industry transforms agricultural products into packaged foods beverages and value added products for consumers worldwide',
    'quantum cryptography uses principles of quantum mechanics to create unbreakable encryption methods for secure communication and data protection',
    'india steel industry is among the largest globally producing various grades of steel for construction automotive and infrastructure development',
    'distributed ledger technology creates tamper proof records of transactions across multiple computers without requiring a central authority',
    'india ports and shipping infrastructure handles massive volumes of cargo facilitating international trade and economic growth for the nation',
    'computer vision algorithms can identify objects recognize faces and analyze scenes from images and videos with remarkable accuracy',
    'india power sector includes thermal hydroelectric nuclear and renewable energy sources meeting the growing electricity demands of the economy',
    'serverless computing allows developers to build applications without managing servers with cloud providers handling infrastructure automatically',
    'india automotive industry manufactures cars motorcycles and commercial vehicles serving both domestic markets and international export destinations',
    'augmented intelligence combines human expertise with artificial intelligence to enhance decision making and problem solving in various fields',
    'india gems and jewelry sector is renowned worldwide for craftsmanship and exports precious stones gold and diamond jewelry globally',
    'federated learning trains machine learning models across decentralized devices without sharing raw data preserving privacy while improving accuracy',
    'india construction industry builds infrastructure including roads bridges airports and buildings supporting economic development and urbanization',
    'digital twins create virtual replicas of physical systems enabling simulation monitoring and optimization of real world processes and assets',
    'india chemical industry produces diverse products including fertilizers pharmaceuticals petrochemicals and specialty chemicals for various applications',
    'explainable artificial intelligence provides insights into how ai models make decisions increasing transparency and trust in automated systems',
    'india aviation sector connects cities domestically and internationally with modern airports and airlines serving millions of passengers annually',
    'zero trust security model requires verification for every access attempt regardless of location or network assuming no implicit trust',
    'india retail sector includes traditional markets modern shopping malls and ecommerce platforms serving diverse consumer needs across the country',
    'reinforcement learning trains agents through trial and error enabling them to learn optimal strategies for complex decision making tasks',
    'india insurance sector provides coverage for health life property and various risks protecting individuals and businesses from financial losses',
    'containerization packages applications with their dependencies enabling consistent deployment across different computing environments and platforms',
    'india real estate sector includes residential commercial and industrial properties driving construction and urban development across the nation',
    'generative adversarial networks create realistic synthetic data by training two competing neural networks in an adversarial process',
    'india logistics and warehousing sector manages supply chains storing and transporting goods efficiently across the country and internationally',
    'devops practices combine software development and operations to accelerate delivery improve quality and increase collaboration in technology teams',
    'india media and entertainment industry produces content across television radio digital platforms and print reaching diverse audiences nationwide',
    'transfer learning adapts pre trained models to new tasks reducing training time and data requirements for machine learning applications',
    'india hospitality sector includes hotels restaurants and tourism services providing accommodation and dining experiences for travelers and locals',
    'kubernetes orchestrates containerized applications automating deployment scaling and management of software across clusters of computers',
    'india sports industry includes cricket football and various other sports with professional leagues and athletes competing at international levels',
    'conversational artificial intelligence powers chatbots and virtual assistants that can understand context and engage in natural dialogue with users',
    'india energy sector is diversifying with investments in solar wind hydroelectric and nuclear power to meet growing demand sustainably',
    'api first development designs applications around application programming interfaces enabling integration and interoperability between different systems',
    'india healthcare sector includes hospitals clinics and medical facilities providing treatment and care to millions of patients across the country',
    'mosaic artificial intelligence combines multiple ai techniques and models to solve complex problems that require diverse approaches and expertise',
    'india financial services sector includes banks insurance companies and investment firms managing money and providing financial products to customers',
    'observability provides insights into system behavior through metrics logs and traces helping teams understand and troubleshoot complex applications',
    'india petrochemical industry processes crude oil and natural gas into various chemicals and products used in manufacturing and daily life',
    'few shot learning enables machine learning models to learn new tasks with minimal training examples by leveraging prior knowledge and patterns',
    'india cement industry is one of the largest globally producing building materials essential for construction and infrastructure development projects',
    'chaos engineering tests system resilience by intentionally introducing failures to identify weaknesses and improve reliability of applications',
    'india paper industry produces various paper products including writing paper packaging materials and specialty papers for different applications',
    'multimodal artificial intelligence processes and understands information from multiple sources like text images and audio simultaneously',
    'india sugar industry processes sugarcane into sugar and related products serving domestic consumption and export markets around the world',
    'infrastructure as code manages and provisions computing resources through machine readable definition files enabling version control and automation',
    'india leather industry processes animal hides into footwear bags and other leather goods for both domestic and international markets',
    'responsible artificial intelligence ensures ai systems are fair transparent accountable and aligned with human values and ethical principles',
    'india fertilizer industry produces nutrients essential for agriculture helping farmers improve crop yields and support food production nationwide',
    'gitops uses git repositories as the source of truth for infrastructure and application deployment enabling version control and collaboration',
    'india electronics manufacturing sector produces smartphones computers and various electronic devices for domestic and global consumer markets',
    'mlops practices combine machine learning and devops to streamline development deployment and monitoring of machine learning models in production',
    'india pharmaceutical exports include generic medicines and vaccines making healthcare more affordable and accessible to people worldwide',
    'prompt engineering involves crafting effective inputs to guide large language models and ai systems to produce desired outputs and responses',
    'india mining sector extracts minerals and resources including coal iron ore and various metals supporting industrial and economic development',
    'data mesh architecture decentralizes data ownership and access enabling organizations to scale data infrastructure and improve data quality',
    'india fisheries sector includes marine and inland fishing providing protein rich food and employment to millions of people across coastal regions',
    'retrieval augmented generation combines information retrieval with language generation enabling ai systems to provide accurate and contextual responses',
    'india salt industry produces table salt and industrial salt from sea water and salt mines meeting domestic and international market demands',
    'site reliability engineering focuses on creating scalable and reliable software systems through automation monitoring and incident response practices',
    'india rubber industry processes natural and synthetic rubber into tires hoses and various products for automotive and industrial applications',
    'ai governance establishes policies and frameworks to ensure artificial intelligence systems are developed and deployed responsibly and ethically',
    'india coffee industry grows processes and exports coffee beans contributing to the country agricultural exports and providing livelihoods to farmers',
    'continuous integration and continuous deployment automate testing and deployment processes enabling rapid and reliable software delivery to users',
    'india tea industry is one of the largest globally producing various types of tea for domestic consumption and international export markets',
    'large language models process and generate human like text by training on vast amounts of data enabling applications in translation and content creation',
    'india spices industry produces and exports various spices including pepper cardamom and turmeric adding flavor to cuisines worldwide',
    'shift left testing moves testing earlier in the development process identifying and fixing issues before they reach production environments',
    'india tobacco industry processes tobacco leaves into various products while facing increasing regulations and health awareness campaigns globally',
    'ai safety research focuses on ensuring artificial intelligence systems behave as intended and do not cause unintended harmful consequences',
    'india handloom and handicrafts sector preserves traditional weaving and craft techniques creating unique products that reflect cultural heritage',
    'blue green deployment maintains two identical production environments enabling safe updates and quick rollback capabilities for applications',
    'india coir industry processes coconut fiber into ropes mats and other products providing employment in coastal regions of the country',
    'model monitoring tracks machine learning model performance in production detecting drift degradation and issues that require retraining or updates',
    'india jute industry produces natural fiber products including bags and textiles from jute plants supporting sustainable and eco friendly manufacturing',
    'feature stores centralize and manage machine learning features enabling reuse consistency and collaboration across data science teams and projects',
    'india silk industry produces luxurious silk fabrics from silkworms with traditional sericulture practices supporting rural livelihoods and exports',
    'ai explainability techniques help users understand how artificial intelligence models make decisions increasing trust and enabling better human oversight',
    'india cashew industry processes and exports cashew nuts contributing to agricultural exports and providing income to farmers in various states',
    'data versioning tracks changes to datasets enabling reproducibility and collaboration in machine learning projects and data science workflows',
    'india coconut industry produces various products including coconut oil copra and coir from coconut trees supporting agriculture in coastal regions',
    'mlflow provides an open source platform for managing the machine learning lifecycle including experimentation reproducibility and model deployment',
    'india groundnut industry produces peanuts and groundnut oil serving domestic consumption and contributing to the country agricultural economy',
    'model serving infrastructure deploys machine learning models to production environments enabling real time predictions and inference at scale',
    'india onion industry is significant for domestic consumption with production supporting food security and providing income to farmers nationwide'
];

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    initializeTheme();
    initLockPicker();
    generateText();
    setupEventListeners();
    updateUI();
});

// ============================================
// Premium Combination-Lock Wheel Picker
// ============================================
function initLockPicker() {
    const picker = document.getElementById('paragraphLockPicker');
    if (!picker) return;
    const wheel = picker.querySelector('.lock-picker__wheel');
    const items = Array.from(picker.querySelectorAll('.lock-picker__item'));
    const select = elements.paragraphSize;
    if (!wheel || !items.length || !select) return;

    const STEP_DEG = 22;                                                  // angle between items on the cylinder
    const ITEM_HEIGHT = parseFloat(getComputedStyle(picker).getPropertyValue('--lp-item-h')) || 44;
    const RADIUS = ITEM_HEIGHT / (2 * Math.tan((STEP_DEG * Math.PI) / 360));
    const PX_TO_DEG = STEP_DEG / ITEM_HEIGHT;                             // drag-pixels → rotation

    let currentAngle = 0;          // in degrees; 0 = first item selected
    let isDragging = false;
    let dragStartY = 0;
    let dragStartAngle = 0;
    let dragMaxDist = 0;
    let lastMoveY = 0;
    let lastMoveTime = 0;
    let velocity = 0;              // deg/ms
    let momentumRAF = null;
    let lastTickIndex = -1;
    let suppressNextClick = false;
    let activePointerId = null;

    function maxAngle() { return (items.length - 1) * STEP_DEG; }

    function rubberClamp(a) {
        const max = maxAngle();
        if (a < 0) return a * 0.32;
        if (a > max) return max + (a - max) * 0.32;
        return a;
    }

    function render() {
        for (let i = 0; i < items.length; i++) {
            const el = items[i];
            const itemAngle = i * STEP_DEG;
            const rel = itemAngle - currentAngle;          // 0 = front
            const abs = Math.abs(rel);

            if (abs > 88) {
                el.style.opacity = '0';
                el.style.pointerEvents = 'none';
                el.style.transform = `rotateX(${-rel}deg) translateZ(${RADIUS}px)`;
                continue;
            }

            // Each step out: shrink more aggressively, fade faster, blur a touch.
            // Selected item rendered at native scale 1 (no transform-rasterization blur);
            // its visual prominence comes from a larger CSS font-size and bolder weight.
            const isSelected = abs < STEP_DEG * 0.5;
            const opacity = isSelected
                ? 1
                : Math.max(0.10, 0.55 - abs / 80);
            const baseScale = 1 - Math.min(0.42, abs / 95);
            const scale     = isSelected ? 1 : baseScale;
            const blurPx    = isSelected ? 0 : Math.min(1.3, abs / 42);

            el.style.transform = `rotateX(${-rel}deg) translateZ(${RADIUS}px) scale(${scale})`;
            el.style.opacity   = opacity.toFixed(3);
            // Avoid setting filter:blur(0px) on the selected item — even a 0-radius
            // blur promotes the layer and can soften text rendering. Clear it instead.
            el.style.filter    = isSelected ? '' : `blur(${blurPx.toFixed(2)}px)`;
            el.style.pointerEvents = abs < STEP_DEG * 0.55 ? 'auto' : 'none';
            el.style.zIndex    = String(50 - Math.round(abs));
            el.classList.toggle('is-selected', isSelected);
        }
    }

    function selectedIndex() {
        return Math.max(0, Math.min(items.length - 1, Math.round(currentAngle / STEP_DEG)));
    }

    function fireSelectChange() {
        const idx = selectedIndex();
        const value = items[idx].dataset.value;
        if (select.value !== value) {
            select.value = value;
            select.dispatchEvent(new Event('change', { bubbles: true }));
        }
    }

    function commit(animate) {
        const idx = selectedIndex();
        const target = idx * STEP_DEG;
        if (animate) {
            picker.classList.add('is-snapping');
            currentAngle = target;
            render();
            clearTimeout(picker._snapTimer);
            picker._snapTimer = setTimeout(() => picker.classList.remove('is-snapping'), 600);
        } else {
            currentAngle = target;
            render();
        }
        fireSelectChange();
    }

    function tickIfCrossed() {
        const idx = selectedIndex();
        if (lastTickIndex !== -1 && idx !== lastTickIndex) {
            playLockTick();
            picker.classList.remove('is-tick');
            // force reflow so the animation can replay
            void picker.offsetWidth;
            picker.classList.add('is-tick');
        }
        lastTickIndex = idx;
    }

    function setAngle(a) {
        currentAngle = rubberClamp(a);
        render();
        tickIfCrossed();
    }

    function getY(e) {
        if (e.touches && e.touches[0]) return e.touches[0].clientY;
        if (e.changedTouches && e.changedTouches[0]) return e.changedTouches[0].clientY;
        return e.clientY;
    }

    function onPointerDown(e) {
        // ignore non-primary mouse buttons
        if (e.button !== undefined && e.button !== 0) return;
        if (momentumRAF) { cancelAnimationFrame(momentumRAF); momentumRAF = null; }
        picker.classList.remove('is-snapping');

        isDragging = true;
        dragStartY = lastMoveY = getY(e);
        dragStartAngle = currentAngle;
        dragMaxDist = 0;
        lastMoveTime = performance.now();
        velocity = 0;
        suppressNextClick = false;
        picker.classList.add('is-grabbing');

        if (e.pointerId !== undefined) {
            activePointerId = e.pointerId;
            try { picker.setPointerCapture(e.pointerId); } catch (_) {}
        }
    }

    function onPointerMove(e) {
        if (!isDragging) return;
        const y = getY(e);
        const dy = y - dragStartY;
        dragMaxDist = Math.max(dragMaxDist, Math.abs(dy));
        if (dragMaxDist > 4) suppressNextClick = true;

        // Drag DOWN exposes earlier items → currentAngle decreases.
        setAngle(dragStartAngle - dy * PX_TO_DEG);

        const now = performance.now();
        const dt = now - lastMoveTime;
        if (dt > 0) {
            // velocity is in deg/ms; sign matches the direction currentAngle is moving
            const v = -((y - lastMoveY) / dt) * PX_TO_DEG;
            velocity = velocity * 0.4 + v * 0.6;
        }
        lastMoveY = y;
        lastMoveTime = now;
    }

    function onPointerUp(e) {
        if (!isDragging) return;
        isDragging = false;
        picker.classList.remove('is-grabbing');
        if (activePointerId !== null) {
            try { picker.releasePointerCapture(activePointerId); } catch (_) {}
            activePointerId = null;
        }
        // if released within rubber-band region, snap back
        const max = maxAngle();
        if (currentAngle < 0 || currentAngle > max) {
            commit(true);
            return;
        }
        runMomentum();
    }

    function runMomentum() {
        const friction = 0.94;
        const minVel   = 0.0009;       // deg/ms
        const stepMs   = 16;

        function step() {
            velocity *= friction;
            currentAngle = currentAngle + velocity * stepMs;

            // bounce if we shoot past the ends
            const max = maxAngle();
            if (currentAngle < -STEP_DEG * 0.6) { currentAngle = -STEP_DEG * 0.6; velocity = 0; }
            else if (currentAngle > max + STEP_DEG * 0.6) { currentAngle = max + STEP_DEG * 0.6; velocity = 0; }

            render();
            tickIfCrossed();

            if (Math.abs(velocity) > minVel) {
                momentumRAF = requestAnimationFrame(step);
            } else {
                momentumRAF = null;
                commit(true);
            }
        }
        if (Math.abs(velocity) > minVel) {
            momentumRAF = requestAnimationFrame(step);
        } else {
            commit(true);
        }
    }

    function onWheel(e) {
        e.preventDefault();
        if (momentumRAF) { cancelAnimationFrame(momentumRAF); momentumRAF = null; }
        picker.classList.remove('is-snapping');
        // Mouse wheel notch (~100px) ≈ one item step.
        const dy = e.deltaY;
        setAngle(currentAngle + dy * PX_TO_DEG * 0.45);
        clearTimeout(picker._wheelTimer);
        picker._wheelTimer = setTimeout(() => commit(true), 140);
    }

    function onClick(e) {
        if (suppressNextClick) { suppressNextClick = false; return; }
        const item = e.target.closest('.lock-picker__item');
        if (!item) return;
        const idx = items.indexOf(item);
        if (idx < 0) return;
        if (momentumRAF) { cancelAnimationFrame(momentumRAF); momentumRAF = null; }
        picker.classList.add('is-snapping');
        currentAngle = idx * STEP_DEG;
        render();
        playLockTick();
        clearTimeout(picker._snapTimer);
        picker._snapTimer = setTimeout(() => picker.classList.remove('is-snapping'), 600);
        fireSelectChange();
        lastTickIndex = idx;
    }

    function onKeyDown(e) {
        let handled = false;
        let idx = selectedIndex();
        if (e.key === 'ArrowDown' || e.key === 'ArrowRight') { idx = Math.min(items.length - 1, idx + 1); handled = true; }
        else if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') { idx = Math.max(0, idx - 1); handled = true; }
        else if (e.key === 'Home') { idx = 0; handled = true; }
        else if (e.key === 'End') { idx = items.length - 1; handled = true; }
        if (!handled) return;
        e.preventDefault();
        if (momentumRAF) { cancelAnimationFrame(momentumRAF); momentumRAF = null; }
        picker.classList.add('is-snapping');
        currentAngle = idx * STEP_DEG;
        render();
        playLockTick();
        picker.classList.remove('is-tick');
        void picker.offsetWidth;
        picker.classList.add('is-tick');
        clearTimeout(picker._snapTimer);
        picker._snapTimer = setTimeout(() => picker.classList.remove('is-snapping'), 600);
        fireSelectChange();
        lastTickIndex = idx;
    }

    // Sync to the hidden <select>'s starting value
    const initIdx = items.findIndex(i => i.dataset.value === select.value);
    if (initIdx >= 0) {
        currentAngle = initIdx * STEP_DEG;
        lastTickIndex = initIdx;
        items[initIdx].classList.add('is-selected');
    }
    render();

    // Listeners
    if (window.PointerEvent) {
        picker.addEventListener('pointerdown', onPointerDown);
        picker.addEventListener('pointermove', onPointerMove);
        picker.addEventListener('pointerup', onPointerUp);
        picker.addEventListener('pointercancel', onPointerUp);
        picker.addEventListener('lostpointercapture', onPointerUp);
    } else {
        picker.addEventListener('mousedown', onPointerDown);
        window.addEventListener('mousemove', onPointerMove);
        window.addEventListener('mouseup', onPointerUp);
        picker.addEventListener('touchstart', onPointerDown, { passive: false });
        window.addEventListener('touchmove', onPointerMove, { passive: false });
        window.addEventListener('touchend', onPointerUp);
        window.addEventListener('touchcancel', onPointerUp);
    }
    picker.addEventListener('wheel', onWheel, { passive: false });
    picker.addEventListener('click', onClick);
    picker.addEventListener('keydown', onKeyDown);
}

// Plays sound.mp3 on each lock-picker notch change (drag, wheel, click, keys, momentum).
// Preload once; clone per tick so rapid scrolling can overlap instead of cutting off.
let _lockTickAudio = null;
let _audioUnlocked = false;

const UNLOCK_EVENTS = ['pointerdown', 'pointerup', 'mousedown', 'mouseup',
                       'touchstart', 'touchend', 'keydown', 'click', 'wheel'];

// Browsers block audio until a genuine user-activation event (click/keydown/
// pointerup/touchend...). A mouse-wheel scroll is NOT one of them, so the very
// first wheel notch on a fresh page cannot start sound on its own. We prime the
// audio on ANY gesture and only mark it unlocked once a play() actually resolves —
// so we keep retrying until a real activating gesture lands, then every later
// tick (including wheel scrolls) can play.
function unlockLockTickAudio() {
    if (_audioUnlocked) return;
    try {
        if (!_lockTickAudio) {
            _lockTickAudio = new Audio('sound.mp3');
            _lockTickAudio.preload = 'auto';
        }
        const prime = _lockTickAudio.cloneNode();
        prime.volume = 0;
        prime.play().then(() => {
            prime.pause();
            prime.currentTime = 0;
            _audioUnlocked = true;
            UNLOCK_EVENTS.forEach(evt => window.removeEventListener(evt, unlockLockTickAudio, true));
        }).catch(() => { /* not a real activation yet — keep listening */ });
    } catch (_) { /* ignore */ }
}
UNLOCK_EVENTS.forEach(evt => window.addEventListener(evt, unlockLockTickAudio, true));

// Dismiss the one-time "Click to enable sound" overlay on the first interaction.
function dismissSoundGate() {
    const gate = document.getElementById('soundGate');
    if (!gate || gate.classList.contains('is-hiding')) return;
    gate.classList.add('is-hiding');
    setTimeout(() => gate.remove(), 400);
}
['pointerdown', 'mousedown', 'touchstart', 'keydown', 'click'].forEach(evt =>
    window.addEventListener(evt, dismissSoundGate, { capture: true, once: false })
);

function playLockTick() {
    try {
        if (!state.soundEnabled) return;
        if (!_lockTickAudio) {
            _lockTickAudio = new Audio('sound.mp3');
            _lockTickAudio.preload = 'auto';
        }
        const tick = _lockTickAudio.cloneNode();
        tick.volume = 0.55;
        tick.play().catch(() => {});
    } catch (_) { /* ignore */ }
}

// Theme Management
function initializeTheme() {
    const savedTheme = localStorage.getItem('theme') || 'light';
    state.theme = savedTheme;
    document.documentElement.setAttribute('data-theme', savedTheme);
    updateThemeIcon();
}

function toggleTheme() {
    state.theme = state.theme === 'light' ? 'dark' : 'light';
    document.documentElement.setAttribute('data-theme', state.theme);
    localStorage.setItem('theme', state.theme);
    updateThemeIcon();
}

function updateThemeIcon() {
    elements.themeToggle.textContent = state.theme === 'light' ? '🌙' : '☀️';
}

// Text Generation
function generateText() {
    const size = parseInt(elements.paragraphSize.value);
    
    // Rotate through paragraphs to avoid repetition
    const currentParagraph = englishParagraphs[state.paragraphIndex];
    state.paragraphIndex = (state.paragraphIndex + 1) % englishParagraphs.length;
    
    // Process the current paragraph (keep spaces)
    let processedText = currentParagraph.toLowerCase().replace(/[^a-z\s]/g, '').replace(/\s+/g, ' ').trim();
    
    // If needed, combine multiple paragraphs to reach desired length (rotate through them)
    while (processedText.length < size) {
        const nextParagraph = englishParagraphs[state.paragraphIndex];
        state.paragraphIndex = (state.paragraphIndex + 1) % englishParagraphs.length;
        const processedNext = nextParagraph.toLowerCase().replace(/[^a-z\s]/g, '').replace(/\s+/g, ' ').trim();
        processedText += ' ' + processedNext;
    }
    
    // Trim to exact size, but always end at a word boundary for readability
    if (processedText.length > size) {
        const trimmed = processedText.substring(0, size);
        const lastSpace = trimmed.lastIndexOf(' ');
        if (lastSpace > size * 0.7) {
            // If we're reasonably close to a word boundary, use it (but remove trailing space)
            state.targetText = trimmed.substring(0, lastSpace).trim();
        } else {
            // Find the next space after the size limit
            const nextSpace = processedText.indexOf(' ', size);
            if (nextSpace !== -1 && nextSpace < size + 20) {
                state.targetText = processedText.substring(0, nextSpace).trim();
            } else {
                // Fallback: just trim to size and remove trailing spaces
                state.targetText = trimmed.trim();
            }
        }
    } else {
        state.targetText = processedText.trim();
    }
    
    // Ensure target text doesn't end with a space
    state.targetText = state.targetText.trim();
    
    state.userInput = '';
    state.startTime = null;
    state.endTime = null;
    state.errors = 0;
    state.totalChars = 0;
    state.correctChars = 0;
    state.isTyping = false;
    state.isCompleted = false;
    
    // Stop any existing stats interval
    if (state.statsInterval) {
        clearInterval(state.statsInterval);
        state.statsInterval = null;
    }
    
    // Re-enable input
    elements.typingInput.disabled = false;
    
    displayText();
    elements.typingInput.value = '';
    elements.typingInput.focus();
    updateStats();
    highlightNextKey();
    
    // Start stats update interval
    startStatsInterval();
}

// Display Text
function displayText() {
    // Use document fragment for better performance and to prevent shaking
    const fragment = document.createDocumentFragment();
    const currentIndex = state.userInput.length;
    
    for (let i = 0; i < state.targetText.length; i++) {
        const char = document.createElement('span');
        char.className = 'char';
        
        // Handle spaces specially
        if (state.targetText[i] === ' ') {
            char.innerHTML = '&nbsp;';
            char.classList.add('space');
        } else {
            char.textContent = state.targetText[i];
        }
        
        if (i < currentIndex) {
            if (state.userInput[i] === state.targetText[i]) {
                char.classList.add('correct');
            } else {
                char.classList.add('incorrect');
            }
        } else if (i === currentIndex) {
            char.classList.add('current');
        }
        
        fragment.appendChild(char);
    }
    
    // Replace content in one operation to prevent layout shifts
    elements.textDisplay.innerHTML = '';
    elements.textDisplay.appendChild(fragment);
    
    // Update next key highlight
    highlightNextKey();
}

// Typing Logic
function handleInput(e) {
    // Don't allow input if already completed
    if (state.isCompleted) {
        e.target.value = state.userInput;
        return;
    }
    
    const input = e.target.value.toLowerCase();
    
    // Allow lowercase letters and spaces
    const filteredInput = input.replace(/[^a-z\s]/g, '');
    if (input !== filteredInput) {
        e.target.value = filteredInput;
        return;
    }
    
    const previousLength = state.userInput.length;
    const newLength = filteredInput.length;
    const isNewChar = newLength > previousLength;
    
    if (!state.isTyping && filteredInput.length > 0 && !state.isCompleted) {
        state.isTyping = true;
        state.startTime = Date.now();
        startStatsInterval();
    }
    
    state.userInput = filteredInput;
    
    // Calculate accuracy
    calculateAccuracy();
    
    // Play sound on new character (only for letters, not spaces)
    if (state.soundEnabled && isNewChar && newLength > 0) {
        const lastChar = filteredInput[filteredInput.length - 1];
        if (lastChar !== ' ') {
            playTypewriterSound();
        }
    }
    
    // Highlight keyboard with green/red based on correctness
    if (isNewChar && newLength > 0) {
        const typedChar = filteredInput[filteredInput.length - 1];
        const expectedChar = state.targetText[newLength - 1];
        const isCorrect = typedChar === expectedChar;
        // Flash the key the user pressed (green if it matches expected, red if wrong)
        highlightKey(typedChar, isCorrect);
    } else {
        // Update next key highlight even when not typing new chars
        highlightNextKey();
    }
    
    displayText();
    updateStats();
    
    // Check if completed - must match exactly including all characters and spaces
    if (state.userInput.length === state.targetText.length && 
        state.userInput === state.targetText && 
        !state.isCompleted) {
        completeTyping();
    }
}

// Handle typing completion
function completeTyping() {
    state.isCompleted = true;
    state.isTyping = false;
    state.endTime = Date.now();
    elements.typingInput.blur();
    elements.typingInput.disabled = true;
    
    // Final stats update
    updateStats();
    
    // Stop stats interval
    if (state.statsInterval) {
        clearInterval(state.statsInterval);
        state.statsInterval = null;
    }
    
    // Get final WPM
    const finalWPM = calculateFinalWPM();
    
    // Show completion overlay
    showCompletionOverlay(finalWPM);
}

// Calculate final WPM
function calculateFinalWPM() {
    if (state.startTime && state.endTime) {
        const timeElapsed = (state.endTime - state.startTime) / 1000 / 60; // minutes
        const wordsTyped = state.correctChars / 5; // standard: 5 chars = 1 word
        return timeElapsed > 0 ? Math.round(wordsTyped / timeElapsed) : 0;
    }
    return 0;
}

// Show completion overlay
function showCompletionOverlay(wpm) {
    // Add blur to background
    document.body.classList.add('overlay-active');
    
    // Show overlay
    elements.completionOverlay.classList.add('show');
    elements.completionMessage.style.display = 'block';
    elements.completionWPM.style.display = 'none';
    elements.completionWPM.textContent = wpm;
    
    // After 1 second, hide "COMPLETED" and show only WPM
    setTimeout(() => {
        elements.completionMessage.style.display = 'none';
        elements.completionWPM.style.display = 'block';
        elements.completionWPM.classList.add('show');
    }, 1000);
    
    // After 2 more seconds (total 3 seconds), restart
    setTimeout(() => {
        hideCompletionOverlay();
        generateText();
    }, 3000);
}

// Hide completion overlay
function hideCompletionOverlay() {
    elements.completionOverlay.classList.remove('show');
    elements.completionMessage.style.display = 'block';
    elements.completionWPM.style.display = 'none';
    elements.completionWPM.classList.remove('show');
    document.body.classList.remove('overlay-active');
}

// Highlight next key to type
function highlightNextKey() {
    // Remove previous next-key highlight
    document.querySelectorAll('.key').forEach(k => {
        k.classList.remove('next-key');
    });
    
    // Highlight next key (skip spaces)
    if (state.userInput.length < state.targetText.length) {
        let nextIndex = state.userInput.length;
        let nextChar = state.targetText[nextIndex];
        
        // Skip spaces and find the next letter
        while (nextChar === ' ' && nextIndex < state.targetText.length - 1) {
            nextIndex++;
            nextChar = state.targetText[nextIndex];
        }
        
        if (nextChar && nextChar !== ' ') {
            const nextKeyElement = document.querySelector(`.key[data-key="${nextChar}"]`);
            if (nextKeyElement) {
                nextKeyElement.classList.add('next-key');
            }
        }
    }
}

function calculateAccuracy() {
    state.totalChars = state.userInput.length;
    state.correctChars = 0;
    state.errors = 0;
    
    for (let i = 0; i < state.userInput.length; i++) {
        if (state.userInput[i] === state.targetText[i]) {
            state.correctChars++;
        } else {
            state.errors++;
        }
    }
}

// Statistics
function updateStats() {
    // Use endTime if completed, otherwise use current time
    const currentTime = state.isCompleted && state.endTime ? state.endTime : Date.now();
    
    // WPM Calculation
    let wpm = 0;
    if (state.startTime && (state.isTyping || state.isCompleted)) {
        const timeElapsed = (currentTime - state.startTime) / 1000 / 60; // minutes
        const wordsTyped = state.correctChars / 5; // standard: 5 chars = 1 word
        wpm = timeElapsed > 0 ? Math.round(wordsTyped / timeElapsed) : 0;
    }
    elements.wpm.textContent = wpm;
    
    // Accuracy
    const accuracy = state.totalChars > 0 
        ? Math.round((state.correctChars / state.totalChars) * 100) 
        : 100;
    elements.accuracy.textContent = accuracy + '%';
    
    // Time
    let timeElapsed = 0;
    if (state.startTime && (state.isTyping || state.isCompleted)) {
        timeElapsed = Math.floor((currentTime - state.startTime) / 1000);
    }
    elements.time.textContent = timeElapsed + 's';
    
    // Errors
    elements.errors.textContent = state.errors;
}

// Start stats update interval
function startStatsInterval() {
    // Clear any existing interval
    if (state.statsInterval) {
        clearInterval(state.statsInterval);
    }
    
    // Start new interval
    state.statsInterval = setInterval(() => {
        if (state.isTyping && !state.isCompleted) {
            updateStats();
        }
    }, 100);
}

// Sound Effects — pool of HTMLAudio clones, each truncated to a short slice
// so clicks track typing speed and stop cleanly when the user stops typing.
// (HTMLAudio is used instead of Web Audio because fetch() is blocked under
// the file:// protocol in Chrome/Edge; new Audio() works in both file:// and http://.)
const TYPE_SOUND_FILE = 'fool.mp3';
const TYPE_SOUND_POOL_SIZE = 12;
const TYPE_SOUND_DURATION_MS = 120;   // baseline truncation; actual duration scales with typing speed
const TYPE_SOUND_IDLE_MS = 200;       // stop everything if no keystroke within this gap
const TYPE_SOUND_VOLUME = 0.55;

// Reference cadence: 200ms between keystrokes ≈ 60 WPM → playbackRate 1.0.
// Faster typing → shorter interval → higher rate; slower → lower rate.
const TYPE_SOUND_REFERENCE_INTERVAL_MS = 200;
const TYPE_SOUND_MIN_RATE = 0.7;
const TYPE_SOUND_MAX_RATE = 2.5;

const typeSoundPool = [];
let typeSoundPoolIndex = 0;
let typeIdleTimer = null;
let lastKeystrokeTime = 0;
let currentPlaybackRate = 1.0;
const activeStopTimers = new WeakMap();

(function initTypeSoundPool() {
    for (let i = 0; i < TYPE_SOUND_POOL_SIZE; i++) {
        const audio = new Audio(TYPE_SOUND_FILE);
        audio.preload = 'auto';
        audio.volume = TYPE_SOUND_VOLUME;
        typeSoundPool.push(audio);
    }
})();

function stopAllTypeSounds() {
    typeSoundPool.forEach(a => {
        try { a.pause(); a.currentTime = 0; } catch (e) {}
        const t = activeStopTimers.get(a);
        if (t) { clearTimeout(t); activeStopTimers.delete(a); }
    });
}

function playTypewriterSound() {
    const audio = typeSoundPool[typeSoundPoolIndex];
    typeSoundPoolIndex = (typeSoundPoolIndex + 1) % TYPE_SOUND_POOL_SIZE;

    // Match playback speed to typing speed: shorter inter-keystroke interval → faster sound.
    // First keystroke (or after a long idle) plays at the smoothed rate so far, defaulting to 1.0.
    const now = performance.now();
    if (lastKeystrokeTime > 0) {
        const interval = now - lastKeystrokeTime;
        if (interval < 2000) {
            const instantRate = TYPE_SOUND_REFERENCE_INTERVAL_MS / Math.max(interval, 40);
            // Smooth so isolated fast/slow keystrokes don't whiplash the pitch
            currentPlaybackRate = currentPlaybackRate * 0.6 + instantRate * 0.4;
        } else {
            currentPlaybackRate = 1.0;
        }
    }
    lastKeystrokeTime = now;
    const rate = Math.min(TYPE_SOUND_MAX_RATE, Math.max(TYPE_SOUND_MIN_RATE, currentPlaybackRate));

    try {
        // Cancel any pending stop on this slot from a prior cycle
        const pending = activeStopTimers.get(audio);
        if (pending) clearTimeout(pending);

        audio.currentTime = 0;
        audio.playbackRate = rate;
        audio.volume = TYPE_SOUND_VOLUME;
        const p = audio.play();
        if (p && typeof p.catch === 'function') p.catch(() => {});

        // Truncate this clip so it doesn't trail; faster typing → shorter clip so clicks don't pile up.
        const stopAfter = Math.max(40, TYPE_SOUND_DURATION_MS / rate);
        const stopTimer = setTimeout(() => {
            try { audio.pause(); audio.currentTime = 0; } catch (e) {}
            activeStopTimers.delete(audio);
        }, stopAfter);
        activeStopTimers.set(audio, stopTimer);

        // Idle cutoff: kill everything if no further keystroke arrives soon
        if (typeIdleTimer) clearTimeout(typeIdleTimer);
        typeIdleTimer = setTimeout(() => {
            stopAllTypeSounds();
            currentPlaybackRate = 1.0;
            lastKeystrokeTime = 0;
        }, TYPE_SOUND_IDLE_MS);
    } catch (e) { /* ignore */ }
}

// Keyboard Highlighting — green for correct press, red for wrong press
function highlightKey(key, isCorrect) {
    // Clear any prior press classes from all keys
    document.querySelectorAll('.key').forEach(k => {
        k.classList.remove('active', 'correct-press', 'wrong-press');
    });

    // Find the corresponding key element (handles space key too)
    const selector = key === ' '
        ? '.key[data-key=" "]'
        : `.key[data-key="${key}"]`;
    const keyElement = document.querySelector(selector);
    if (!keyElement) return;

    const cls = isCorrect ? 'correct-press' : 'wrong-press';
    keyElement.classList.add(cls);
    setTimeout(() => {
        keyElement.classList.remove(cls);
    }, 220);
}


// Event Listeners
function setupEventListeners() {
    // Typing input
    elements.typingInput.addEventListener('input', handleInput);
    elements.typingInput.addEventListener('keydown', (e) => {
        // Prevent backspace from going back in browser history
        if (e.key === 'Backspace' && e.target.value === '') {
            e.preventDefault();
        }
    });
    
    // Generate button
    elements.generateBtn.addEventListener('click', generateText);
    
    // Restart button
    elements.restartBtn.addEventListener('click', () => {
        generateText();
    });
    
    // Theme toggle
    elements.themeToggle.addEventListener('click', toggleTheme);
    
    // Sound toggle
    elements.soundToggle.addEventListener('change', (e) => {
        state.soundEnabled = e.target.checked;
    });
    
    // Keyboard visibility toggle
    elements.keyboardToggle.addEventListener('change', (e) => {
        state.keyboardVisible = e.target.checked;
        elements.keyboard.style.display = e.target.checked ? 'flex' : 'none';
    });
    
    
    // Paragraph size change
    elements.paragraphSize.addEventListener('change', () => {
        generateText();
    });
    
    // Physical keyboard support
    document.addEventListener('keydown', (e) => {
        // Only handle if typing input is focused or if it's a letter
        if (e.key.length === 1 && /[a-zA-Z]/.test(e.key)) {
            if (document.activeElement !== elements.typingInput) {
                elements.typingInput.focus();
            }
        }
    });
}

// Update UI based on state
function updateUI() {
    elements.keyboard.style.display = state.keyboardVisible ? 'flex' : 'none';
}

