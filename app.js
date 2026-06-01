// Attendify Enterprise University ERP System Engine

// 1. FIREBASE CONFIGURATION & INITIALIZATION
const firebaseConfig = {
    apiKey: "MOCK_API_KEY_ATTENDIFY",
    authDomain: "attendify-erp.firebaseapp.com",
    projectId: "attendify-erp",
    storageBucket: "attendify-erp.appspot.com",
    messagingSenderId: "1234567890",
    appId: "1:1234567890:web:abcdef123456"
};

let db = null;
let auth = null;
let isFirebaseConnected = false;

try {
    firebase.initializeApp(firebaseConfig);
    db = firebase.firestore();
    auth = firebase.auth();
    isFirebaseConnected = true;
    console.log("Cloud Firebase initialized successfully.");
} catch (err) {
    console.warn("Firebase config is mock/offline. Activating high-fidelity Offline Local Firestore Emulator.");
}

// 2. MOCK FIREBASE FIRESTORE EMULATOR ENGINE
const localDatabase = {
    // 15+ Student Accounts
    students: [
        { id: "CS2026042", name: "Riya Sharma", email: "riya.sharma@college.edu", dept: "Computer Science", semester: "Sem VI", avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=150", mac: "F4-6A-78-9B-CE-11", deviceSig: "iPhone 15 Pro Max", wifiSsid: "Campus_Secure_5G", avgAttendance: 88.4 },
        { id: "CS2026001", name: "Rahul Sharma", email: "rahul.sharma@college.edu", dept: "Computer Science", semester: "Sem VI", avatar: "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&q=80&w=150", mac: "A1-D4-88-C3-AA-09", deviceSig: "Samsung S24 Ultra", wifiSsid: "Campus_Secure_5G", avgAttendance: 81.2 },
        { id: "CS2026002", name: "Priya Nair", email: "priya.nair@college.edu", dept: "Computer Science", semester: "Sem VI", avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=150", mac: "C2-B8-12-FE-2A-34", deviceSig: "OnePlus 12 Pro", wifiSsid: "Campus_Secure_5G", avgAttendance: 90.5 },
        { id: "CS2026003", name: "Arjun Reddy", email: "arjun.reddy@college.edu", dept: "Computer Science", semester: "Sem VI", avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=150", mac: "D3-A9-BC-44-11-22", deviceSig: "iPhone 15", wifiSsid: "Campus_Secure_5G", avgAttendance: 72.1 },
        { id: "CS2026004", name: "Sneha K", email: "sneha.k@college.edu", dept: "Computer Science", semester: "Sem VI", avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&q=80&w=150", mac: "E4-F8-33-AA-D3-EE", deviceSig: "Google Pixel 8", wifiSsid: "Campus_Secure_5G", avgAttendance: 95.3 },
        { id: "CS2026005", name: "Rohan Patel", email: "rohan.patel@college.edu", dept: "Computer Science", semester: "Sem VI", avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=150", mac: "F5-D2-44-BB-E4-99", deviceSig: "Xiaomi 14 Pro", wifiSsid: "Campus_Secure_5G", avgAttendance: 68.4 },
        { id: "CS2026006", name: "Kavya M", email: "kavya.m@college.edu", dept: "Computer Science", semester: "Sem VI", avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=150", mac: "A6-D9-55-CC-B5-E8", deviceSig: "Samsung Tab S9", wifiSsid: "Campus_Secure_5G", avgAttendance: 87.2 },
        { id: "CS2026007", name: "Aditya Verma", email: "aditya.verma@college.edu", dept: "Computer Science", semester: "Sem VI", avatar: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&q=80&w=150", mac: "B7-C8-66-DD-C6-D7", deviceSig: "iPad Air M2", wifiSsid: "Campus_Secure_5G", avgAttendance: 83.1 },
        { id: "CS2026008", name: "Ananya Singh", email: "ananya.singh@college.edu", dept: "Computer Science", semester: "Sem VI", avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=150", mac: "C8-B7-77-EE-E7-01", deviceSig: "iPhone 14 Pro", wifiSsid: "Campus_Secure_5G", avgAttendance: 91.8 },
        { id: "CS2026009", name: "Kabir Mehta", email: "kabir.mehta@college.edu", dept: "Computer Science", semester: "Sem VI", avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=150", mac: "D9-A6-88-FF-A8-12", deviceSig: "OnePlus Nord 4", wifiSsid: "Campus_Secure_5G", avgAttendance: 64.5 },
        { id: "CS2026010", name: "Zoya Qureshi", email: "zoya.qureshi@college.edu", dept: "Computer Science", semester: "Sem VI", avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=150", mac: "E1-22-99-88-CE-BC", deviceSig: "Nothing Phone 2", wifiSsid: "Campus_Secure_5G", avgAttendance: 72.1 },
        { id: "CS2026011", name: "Devansh Dixit", email: "devansh.d@college.edu", dept: "Computer Science", semester: "Sem VI", avatar: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&q=80&w=150", mac: "F2-33-00-11-22-33", deviceSig: "Samsung S23", wifiSsid: "Campus_Secure_5G", avgAttendance: 93.3 },
        { id: "CS2026012", name: "Ishita Verma", email: "ishita.v@college.edu", dept: "Computer Science", semester: "Sem VI", avatar: "https://images.unsplash.com/photo-1488426862026-3ee34a7d66df?auto=format&fit=crop&q=80&w=150", mac: "A3-44-11-22-33-44", deviceSig: "iPhone 13 Pro", wifiSsid: "Campus_Secure_5G", avgAttendance: 85.0 },
        { id: "CS2026013", name: "Parth Shah", email: "parth.s@college.edu", dept: "Computer Science", semester: "Sem VI", avatar: "https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?auto=format&fit=crop&q=80&w=150", mac: "B4-55-22-33-44-55", deviceSig: "Google Pixel 7a", wifiSsid: "Campus_Secure_5G", avgAttendance: 86.4 },
        { id: "CS2026014", name: "Meera Nair", email: "meera.n@college.edu", dept: "Computer Science", semester: "Sem VI", avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=150", mac: "C5-66-33-44-55-66", deviceSig: "Xiaomi 13 Lite", wifiSsid: "Campus_Secure_5G", avgAttendance: 77.7 },
        { id: "CS2026015", name: "Aditya Kapoor", email: "aditya.k@college.edu", dept: "Computer Science", semester: "Sem VI", avatar: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&q=80&w=150", mac: "D6-77-44-55-66-77", deviceSig: "iPhone 15 Pro", wifiSsid: "Campus_Secure_5G", avgAttendance: 59.2 }
    ],

    // Faculty Accounts
    faculty: [
        { email: "faculty.ai@college.edu", name: "Dr. Aris Thorne", dept: "Computer Science", subject: "CS-302: Artificial Intelligence & ML", room: "Room 402", activeClass: { totalEnrolled: 16 } },
        { email: "faculty.math@college.edu", name: "Prof. Raghavan Rao", dept: "Mathematics", subject: "CS-306: Engineering Mathematics", room: "Room 102", activeClass: { totalEnrolled: 16 } },
        { email: "faculty.python@college.edu", name: "Dr. Devendra Kumar", dept: "Computer Science", subject: "CS-304: Python Programming", room: "Room 305", activeClass: { totalEnrolled: 16 } }
    ],

    // Subjects updating
    subjects: [
        { code: "CS-302", name: "Artificial Intelligence & ML", faculty: "Dr. Aris Thorne", room: "Room 402", total: 12, codeName: "AI" },
        { code: "CS-304", name: "Python Programming", faculty: "Dr. Devendra Kumar", room: "Room 305", total: 11, codeName: "Python" },
        { code: "CS-306", name: "Engineering Mathematics", faculty: "Prof. Raghavan Rao", room: "Room 102", total: 10, codeName: "Mathematics" },
        { code: "CS-308", name: "Computer Communications & Networks", faculty: "Dr. A. Thorne", room: "Lab 2", total: 10, codeName: "Networks" },
        { code: "CS-310", name: "Electrical Engineering", faculty: "Prof. S. Sen", room: "Room 205", total: 9, codeName: "Electrical" }
    ],

    // Mapped attendance log transaction schema
    attendance: [],

    timetable: {
        Mon: [
            { code: 'CS-302', name: 'Artificial Intelligence', time: '09:00 AM - 10:30 AM', room: 'Room 402', status: 'completed' },
            { code: 'CS-308', name: 'Computer Networks', time: '11:00 AM - 12:30 PM', room: 'Lab 2', status: 'completed' },
            { code: 'CS-304', name: 'Python Programming', time: '01:30 PM - 03:00 PM', room: 'Room 305', status: 'upcoming' },
        ],
        Tue: [
            { code: 'CS-310', name: 'Electrical Engineering', time: '10:00 AM - 11:30 AM', room: 'Room 205', status: 'upcoming' },
            { code: 'CS-306', name: 'Engineering Mathematics', time: '12:00 PM - 01:30 PM', room: 'Room 102', status: 'upcoming' },
        ],
        Wed: [
            { code: 'CS-302', name: 'Artificial Intelligence', time: '12:00 PM - 01:30 PM', room: 'Room 402', status: 'active' },
            { code: 'CS-310', name: 'Electrical Engineering', time: '02:00 PM - 03:30 PM', room: 'Room 205', status: 'upcoming' },
        ],
        Thu: [
            { code: 'CS-308', name: 'Computer Networks', time: '09:00 AM - 10:30 AM', room: 'Lab 2', status: 'upcoming' },
            { code: 'CS-304', name: 'Python Programming', time: '11:00 AM - 12:30 PM', room: 'Room 305', status: 'upcoming' },
        ],
        Fri: [
            { code: 'CS-306', name: 'Engineering Mathematics', time: '10:00 AM - 11:30 AM', room: 'Room 102', status: 'upcoming' },
            { code: 'CS-302', name: 'Artificial Intelligence', time: '01:30 PM - 03:00 PM', room: 'Room 402', status: 'upcoming' },
        ]
    },

    roster: [
        { id: 'CS2026042', name: 'Riya Sharma', avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=150', present: false, rssi: 'None (Disconnected)', verified: false, ipSig: 'None', alert: false },
        { id: 'CS2026001', name: 'Rahul Sharma', avatar: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&q=80&w=150', present: true, rssi: 'Strong (-55dBm)', verified: true, ipSig: 'Matched', alert: false },
        { id: 'CS2026002', name: 'Priya Nair', avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=150', present: true, rssi: 'Strong (-52dBm)', verified: true, ipSig: 'Matched', alert: false },
        { id: 'CS2026003', name: 'Arjun Reddy', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=150', present: true, rssi: 'Weak (-78dBm)', verified: true, ipSig: 'Matched', alert: false },
        { id: 'CS2026004', name: 'Sneha K', avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&q=80&w=150', present: true, rssi: 'Strong (-49dBm)', verified: true, ipSig: 'Matched', alert: false },
        { id: 'CS2026005', name: 'Rohan Patel', avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=150', present: true, rssi: 'Strong (-51dBm)', verified: true, ipSig: 'Matched', alert: false },
        { id: 'CS2026006', name: 'Kavya M', avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=150', present: false, rssi: 'None (Disconnected)', verified: false, ipSig: 'None', alert: false },
        { id: 'CS2026007', name: 'Aditya Verma', avatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&q=80&w=150', present: true, rssi: 'Strong (-56dBm)', verified: true, ipSig: 'Matched', alert: false },
        { id: 'CS2026008', name: 'Ananya Singh', avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=150', present: true, rssi: 'Weak (-82dBm)', verified: true, ipSig: 'Matched', alert: false },
        { id: 'CS2026009', name: 'Kabir Mehta', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=150', present: false, rssi: 'None (Disconnected)', verified: false, ipSig: 'None', alert: false },
        { id: 'CS2026010', name: 'Zoya Qureshi', avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=150', present: true, rssi: 'Strong (-53dBm)', verified: true, ipSig: 'Matched', alert: false },
        { id: 'CS2026011', name: 'Devansh Dixit', avatar: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&q=80&w=150', present: true, rssi: 'Strong (-50dBm)', verified: true, ipSig: 'Matched', alert: false },
        { id: 'CS2026012', name: 'Ishita Verma', avatar: 'https://images.unsplash.com/photo-1488426862026-3ee34a7d66df?auto=format&fit=crop&q=80&w=150', present: true, rssi: 'Strong (-55dBm)', verified: true, ipSig: 'Matched', alert: false },
        { id: 'CS2026013', name: 'Parth Shah', avatar: 'https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?auto=format&fit=crop&q=80&w=150', present: true, rssi: 'Weak (-80dBm)', verified: true, ipSig: 'Matched', alert: false },
        { id: 'CS2026014', name: 'Meera Nair', avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=150', present: true, rssi: 'Strong (-53dBm)', verified: true, ipSig: 'Matched', alert: false },
        { id: 'CS2026015', name: 'Aditya Kapoor', avatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&q=80&w=150', present: false, rssi: 'Strong (-53dBm)', verified: false, ipSig: 'Duplicate MAC', alert: true }
    ]
};

// PERSISTENCE SYNC WITH LOCAL STORAGE
function saveToStorage() {
    localStorage.setItem('attendify_erp_store', JSON.stringify(localDatabase));
}

function loadFromStorage() {
    const cached = localStorage.getItem('attendify_erp_store');
    if (cached) {
        try {
            const data = JSON.parse(cached);
            localDatabase.students = data.students || localDatabase.students;
            localDatabase.faculty = data.faculty || localDatabase.faculty;
            localDatabase.subjects = data.subjects || localDatabase.subjects;
            localDatabase.attendance = data.attendance || localDatabase.attendance;
            localDatabase.timetable = data.timetable || localDatabase.timetable;
        } catch (e) {
            console.error("Local Storage database parse failed. Reverting to base constants.");
        }
    } else {
        // Initial setup - populate base student subject ratios
        localDatabase.students.forEach(st => {
            localDatabase.subjects.forEach(sub => {
                // Calculate present lectures based on weighted averages
                const weight = st.avgAttendance / 100;
                const attended = Math.round(sub.total * weight);
                localDatabase.attendance.push({
                    id: `${st.id}_${sub.code}`,
                    studentId: st.id,
                    subjectCode: sub.code,
                    attended: attended,
                    total: sub.total,
                    percent: (attended / sub.total) * 100
                });
            });
        });
        saveToStorage();
    }
}
loadFromStorage();


// 3. SYSTEM STATE CONTROLLER
let erpState = {
    role: 'guest', // guest | student | faculty
    currentScreen: 'auth',
    authTab: 'student', // student | faculty
    directoryRole: 'student', // student | faculty
    
    // Auth Session
    sessionUser: null,
    
    // Proximity flow
    btStep: 0, 
    simulationActive: false,
    activeProxyType: null, // null | 'spoof' | 'unknown' | 'range'
    
    // Roster live monitor
    rosterSearchFilter: '',
    rosterPageIndex: 0,
    rosterPageSize: 8,
    sortCol: null,
    sortAsc: true,
    
    // Timetable
    currentTimetableDay: 'Wed',
    
    // Webcam stream
    webcamStream: null,
    
    // Logs timeline
    logs: [
        { time: '09:04 AM', message: 'Bluetooth beacon operational sync verified.' },
        { time: '09:05 AM', message: 'Connected to WiFi Match: Campus_Secure_5G.' },
        { time: '09:08 AM', message: 'Awaiting classroom proximity telemetry scan.' }
    ]
};


// 4. AUTH PRESETS & DIRECTORIES
function populateAuthDirectory() {
    const list = document.getElementById('directory-students-list');
    const toggleLink = document.getElementById('dir-lbl-toggle');
    const dirTitle = document.getElementById('dir-lbl-title');
    
    list.innerHTML = '';
    
    if (erpState.directoryRole === 'student') {
        dirTitle.textContent = "Demo Students Directory";
        toggleLink.textContent = "View Faculty Presets";
        
        localDatabase.students.forEach(st => {
            list.innerHTML += `
                <div class="directory-row">
                    <div class="directory-row-info">
                        <span class="directory-row-title">${st.name}</span>
                        <span class="directory-row-subtitle">${st.email} • ${st.id}</span>
                    </div>
                    <button class="btn btn-secondary" style="padding: 4px 8px; font-size: 10px;" onclick="fillDirectoryPreset('${st.email}', 'student')">Select</button>
                </div>
            `;
        });
    } else {
        dirTitle.textContent = "Demo Faculty Directory";
        toggleLink.textContent = "View Student Presets";
        
        localDatabase.faculty.forEach(fa => {
            list.innerHTML += `
                <div class="directory-row">
                    <div class="directory-row-info">
                        <span class="directory-row-title">${fa.name}</span>
                        <span class="directory-row-subtitle">${fa.email} • ${fa.subject.split(':')[0]}</span>
                    </div>
                    <button class="btn btn-secondary" style="padding: 4px 8px; font-size: 10px;" onclick="fillDirectoryPreset('${fa.email}', 'faculty')">Select</button>
                </div>
            `;
        });
    }
}

function toggleDirectoryRole() {
    erpState.directoryRole = erpState.directoryRole === 'student' ? 'faculty' : 'student';
    populateAuthDirectory();
}

function filterDirectory() {
    const query = document.getElementById('directory-search-input').value.toLowerCase().trim();
    const rows = document.querySelectorAll('#directory-students-list .directory-row');
    
    rows.forEach(r => {
        const text = r.textContent.toLowerCase();
        if (text.includes(query)) {
            r.style.display = 'flex';
        } else {
            r.style.display = 'none';
        }
    });
}

function fillDirectoryPreset(email, role) {
    setAuthRole(role);
    document.getElementById('auth-email').value = email;
    document.getElementById('auth-password').value = role === 'student' ? 'student123' : 'faculty123';
    
    if (role === 'student') {
        const std = localDatabase.students.find(s => s.email === email);
        document.getElementById('auth-id').value = std ? std.id : '';
    }
}

function filterStudentLedger() {
    const query = document.getElementById('std-ledger-search').value.toLowerCase().trim();
    const rows = document.querySelectorAll('#student-attendance-table-body tr');
    
    rows.forEach(r => {
        const text = r.textContent.toLowerCase();
        if (text.includes(query)) {
            r.style.display = '';
        } else {
            r.style.display = 'none';
        }
    });
}


// 5. LOGIN AND ROUTING LOGIC
function setAuthRole(role) {
    erpState.authTab = role;
    const studentTab = document.getElementById('tab-student');
    const facultyTab = document.getElementById('tab-faculty');
    const labelEmail = document.getElementById('label-email');
    const labelId = document.getElementById('label-id');
    const formIdGroup = document.getElementById('form-id-group');

    if (role === 'student') {
        studentTab.classList.add('active');
        studentTab.style.color = '#fff';
        facultyTab.classList.remove('active');
        facultyTab.style.color = 'var(--slate-700)';
        labelEmail.textContent = 'College Email Address';
        formIdGroup.style.display = 'block';
    } else {
        studentTab.classList.remove('active');
        studentTab.style.color = 'var(--slate-700)';
        facultyTab.classList.add('active');
        facultyTab.style.color = '#fff';
        labelEmail.textContent = 'Faculty Official Email';
        formIdGroup.style.display = 'none';
    }
}

function handleLogin() {
    const emailVal = document.getElementById('auth-email').value.trim();
    const passwordVal = document.getElementById('auth-password').value;

    if (!emailVal || !passwordVal) {
        alert('Please specify college credentials.');
        return;
    }

    // Attempting login
    if (erpState.authTab === 'student') {
        // Validate student password
        if (passwordVal !== 'student123') {
            alert('Security password invalid.');
            return;
        }
        
        const matchedStd = localDatabase.students.find(s => s.email === emailVal);
        if (!matchedStd) {
            alert('Student account not found in paired database directory.');
            return;
        }

        erpState.role = 'student';
        erpState.sessionUser = matchedStd;
        
        setupSidebarMenu();
        setScreen('student-dashboard');
        
        // Update elements
        document.getElementById('sidebar-avatar-img').src = matchedStd.avatar;
        document.getElementById('sidebar-username-lbl').textContent = matchedStd.name;
        document.getElementById('sidebar-user-role-lbl').textContent = `USN ID: ${matchedStd.id}`;
        
        // Controller panel
        document.getElementById('ctrl-sim-role-badge').textContent = 'STUDENT ERP';
        document.getElementById('ctrl-sim-status-desc').textContent = 'Awaiting biometric authorization.';

        document.getElementById('auth-container-wrapper').style.display = 'none';
        document.getElementById('main-erp-wrapper').style.display = 'flex';
        
        addLog(`Authorized session for ${matchedStd.name}. Proximity modules initialized.`);
    } else {
        // Validate faculty password
        if (passwordVal !== 'faculty123') {
            alert('Security password invalid.');
            return;
        }

        const matchedFac = localDatabase.faculty.find(f => f.email === emailVal);
        if (!matchedFac) {
            alert('Faculty account not found in official directory.');
            return;
        }

        erpState.role = 'faculty';
        erpState.sessionUser = matchedFac;
        
        setupSidebarMenu();
        setScreen('faculty-dashboard');

        // Update elements
        document.getElementById('sidebar-avatar-img').src = matchedFac.avatar;
        document.getElementById('sidebar-username-lbl').textContent = matchedFac.name;
        document.getElementById('sidebar-user-role-lbl').textContent = matchedFac.subject.split(':')[0];
        
        // Controller panel
        document.getElementById('ctrl-sim-role-badge').textContent = 'FACULTY CONSOLE';
        document.getElementById('ctrl-sim-status-desc').textContent = `Broadcasting beacon synced in ${matchedFac.room}.`;

        document.getElementById('auth-container-wrapper').style.display = 'none';
        document.getElementById('main-erp-wrapper').style.display = 'flex';
    }
}

function handleLogout() {
    stopWebcamStream();
    erpState.role = 'guest';
    erpState.sessionUser = null;
    document.getElementById('main-erp-wrapper').style.display = 'none';
    document.getElementById('auth-container-wrapper').style.display = 'flex';
    
    // Clear inputs
    document.getElementById('auth-email').value = '';
    document.getElementById('auth-password').value = '';
    const idField = document.getElementById('auth-id');
    if (idField) idField.value = '';

    dismissSecurityAlerts();
    populateAuthDirectory();
}

function setScreen(screenId) {
    erpState.currentScreen = screenId;
    
    const screens = document.querySelectorAll('.screen');
    screens.forEach(s => s.classList.remove('active'));

    const target = document.getElementById(`screen-${screenId}`);
    if (target) target.classList.add('active');

    const items = document.querySelectorAll('.menu-item');
    items.forEach(it => {
        if (it.dataset.screen === screenId) {
            it.classList.add('active');
        } else {
            it.classList.remove('active');
        }
    });

    // Populate data
    if (screenId === 'student-dashboard') {
        document.getElementById('top-title-viewport').textContent = 'Student Proximity Portal';
        renderStudentDashboard();
    } else if (screenId === 'student-attendance') {
        document.getElementById('top-title-viewport').textContent = 'Academic Attendance Ledger';
        renderStudentAttendance();
    } else if (screenId === 'student-timetable') {
        document.getElementById('top-title-viewport').textContent = 'My Lecture Timetable';
        renderStudentTimetable();
    } else if (screenId === 'student-profile') {
        document.getElementById('top-title-viewport').textContent = 'Paired Hardware Profile';
        renderStudentProfile();
    } else if (screenId === 'faculty-dashboard') {
        document.getElementById('top-title-viewport').textContent = 'Faculty Analytics Overview';
        renderFacultyDashboard();
    } else if (screenId === 'faculty-live') {
        document.getElementById('top-title-viewport').textContent = 'Live Classroom Roster Monitor';
        renderFacultyLive();
    } else if (screenId === 'faculty-reports') {
        document.getElementById('top-title-viewport').textContent = 'Ledger Exporter & Defaulters';
        renderFacultyReports();
    }
}

function setupSidebarMenu() {
    const menu = document.getElementById('sidebar-navigation-menu');
    menu.innerHTML = '';

    if (erpState.role === 'student') {
        menu.innerHTML = `
            <div class="menu-section-label">Academic Portal</div>
            <a class="menu-item active" data-screen="student-dashboard" onclick="setScreen('student-dashboard')">
                <svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 0 0 1 1h3m10-11l2 2m-2-2v10a1 1 0 0 1-1 1h-3m-6 0a1 1 0 0 0 1-1v-4a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1v4a1 1 0 0 0 1 1m-6 0h6"/></svg>
                ERP Dashboard
            </a>
            <a class="menu-item" data-screen="student-attendance" onclick="setScreen('student-attendance')">
                <svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M9 19v-6a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h2a2 2 0 0 0 2-2zm0 0V9a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2h-2a2 2 0 0 1-2-2zm9-10v10a2 2 0 0 0 2 2h2a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-2a2 2 0 0 0-2 2z"/></svg>
                Attendance Ledger
            </a>
            <a class="menu-item" data-screen="student-timetable" onclick="setScreen('student-timetable')">
                <svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>
                Weekly Scheduler
            </a>
            <a class="menu-item" data-screen="student-profile" onclick="setScreen('student-profile')">
                <svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
                Security Profile
            </a>
        `;
    } else if (erpState.role === 'faculty') {
        menu.innerHTML = `
            <div class="menu-section-label">Faculty Supervisor</div>
            <a class="menu-item active" data-screen="faculty-dashboard" onclick="setScreen('faculty-dashboard')">
                <svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M4 5a1 1 0 0 1 1-1h14a1 1 0 0 1 1 1v2a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V5zm0 8a1 1 0 0 1 1-1h14a1 1 0 0 1 1 1v2a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1v-2zM4 21a1 1 0 0 1 1-1h14a1 1 0 0 1 1 1v2H5v-2z"/></svg>
                Analytics Overview
            </a>
            <a class="menu-item" data-screen="faculty-live" onclick="setScreen('faculty-live')">
                <svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/></svg>
                Live Roster Monitor
            </a>
            <a class="menu-item" data-screen="faculty-reports" onclick="setScreen('faculty-reports')">
                <svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6M16 13H8M16 17H8M10 9H8"/></svg>
                Ledger Exporter
            </a>
        `;
    }
}


// 6. POPULATE STUDENT DASHBOARDS
function renderStudentDashboard() {
    const std = erpState.sessionUser;
    if (!std) return;

    // Fetch averages
    const stdLedgers = localDatabase.attendance.filter(a => a.studentId === std.id);
    let totalAttended = 0;
    let totalOffered = 0;
    stdLedgers.forEach(l => {
        totalAttended += l.attended;
        totalOffered += l.total;
    });

    const calculatedAvg = (totalAttended / totalOffered) * 100;
    std.avgAttendance = calculatedAvg;

    document.getElementById('std-dash-percentage').textContent = `${calculatedAvg.toFixed(1)}%`;
    document.getElementById('std-dash-present').textContent = totalAttended;
    document.getElementById('std-dash-absent').textContent = totalOffered - totalAttended;

    // Compliance color check
    const percentageDesc = document.getElementById('std-dash-percentage-desc');
    const complianceLbl = document.getElementById('std-dash-status-lbl');
    
    if (calculatedAvg >= 75) {
        percentageDesc.textContent = "● Above safe ERP threshold (75%)";
        percentageDesc.style.color = "#10B981";
        complianceLbl.textContent = "SECURE";
        complianceLbl.style.color = "var(--slate-900)";
    } else {
        percentageDesc.textContent = "● Critical: Below ERP 75% Limit!";
        percentageDesc.style.color = "#EF4444";
        complianceLbl.textContent = "WARNING";
        complianceLbl.style.color = "#EF4444";
    }

    // Schedule list
    const schedContainer = document.getElementById('std-dash-schedule-list');
    schedContainer.innerHTML = '';
    
    const dayClasses = localDatabase.timetable.Wed; // default simulation day
    dayClasses.forEach(lec => {
        let tag = '';
        let activeStyle = '';
        if (lec.status === 'completed') {
            tag = '<span class="badge badge-success">Attended</span>';
        } else if (lec.status === 'active') {
            tag = '<span class="badge badge-info">Ongoing Now</span>';
            activeStyle = 'active-lec';
        } else {
            tag = '<span class="badge badge-secondary" style="background: var(--slate-200); color: var(--slate-800);">Scheduled</span>';
        }

        schedContainer.innerHTML += `
            <div class="timetable-grid ${activeStyle}">
                <div class="timetable-time-block">${lec.time.split(' - ')[0]}</div>
                <div class="timetable-body-block">
                    <div style="display: flex; justify-content: space-between;">
                        <span class="timetable-sub-name">${lec.name}</span>
                        ${tag}
                    </div>
                    <div class="timetable-sub-desc">${lec.code} • ${lec.room} • Faculty Assigned: Dr. Thorne</div>
                </div>
            </div>
        `;
    });

    // Predict attendance compliance mathematically
    const predTitle = document.getElementById('predict-title');
    const predDesc = document.getElementById('predict-desc');
    
    const remainingLectures = 8;
    const currentAttended = totalAttended;
    const currentTotal = totalOffered;
    const targetTotal = currentTotal + remainingLectures;
    const targetAttended = Math.ceil(0.75 * targetTotal);
    const classesNeeded = targetAttended - currentAttended;

    if (calculatedAvg >= 75) {
        if (classesNeeded <= 0) {
            predTitle.textContent = "Predictive Status: SECURE";
            predDesc.textContent = `Excellent consistency. Even if you miss all remaining ${remainingLectures} lectures, your compliance index will remain above 75%. No risk flagged.`;
        } else {
            predTitle.textContent = "Predictive Status: STABLE";
            predDesc.textContent = `To maintain compliance above 75% for the remaining semester, you must attend at least ${classesNeeded} out of the ${remainingLectures} scheduled classes.`;
        }
    } else {
        const potentialMax = ((currentAttended + remainingLectures) / targetTotal) * 100;
        if (potentialMax < 75) {
            predTitle.textContent = "Predictive Status: UNSAFE (Critical)";
            predDesc.textContent = `Critical warning. Even if you attend all remaining ${remainingLectures} lectures, your final rate (${potentialMax.toFixed(1)}%) cannot clear the 75% threshold. Contact ERP Admin.`;
        } else {
            predTitle.textContent = "Predictive Status: AT RISK";
            predDesc.textContent = `Currently at risk. You MUST attend at least ${classesNeeded} of the remaining ${remainingLectures} lectures to recover compliance score above 75%.`;
        }
    }

    // Draw grid canvas scanner
    drawMockScanningCanvas();

    // Sync status strip
    refreshStatusStrip();
    refreshWizardDisplay();
}

function refreshStatusStrip() {
    const stripBt = document.getElementById('strip-bt');
    const stripBeacon = document.getElementById('strip-beacon');
    const stripRssi = document.getElementById('strip-rssi');
    const stripFace = document.getElementById('strip-face');
    const stripFirebase = document.getElementById('strip-firebase');

    // BT Status
    if (erpState.btStep >= 1) {
        stripBt.textContent = "Enabled";
        stripBt.className = "badge badge-success";
    } else {
        stripBt.textContent = "Disabled";
        stripBt.className = "badge badge-danger";
    }

    // Beacon Status
    if (erpState.btStep >= 3) {
        if (erpState.activeProxyType === 'range') {
            stripBeacon.textContent = "Out of range";
            stripBeacon.className = "badge badge-danger";
        } else {
            stripBeacon.textContent = "Room 402 AI";
            stripBeacon.className = "badge badge-success";
        }
    } else if (erpState.btStep === 2) {
        stripBeacon.textContent = "Scanning...";
        stripBeacon.className = "badge badge-warning";
    } else {
        stripBeacon.textContent = "Searching";
        stripBeacon.className = "badge badge-warning";
    }

    // RSSI Strength
    if (erpState.btStep >= 3) {
        if (erpState.activeProxyType === 'range') {
            stripRssi.textContent = "-94dBm (Weak)";
            stripRssi.style.color = "#EF4444";
        } else {
            stripRssi.textContent = "-54dBm (Strong)";
            stripRssi.style.color = "#10B981";
        }
    } else {
        stripRssi.textContent = "N/A";
        stripRssi.style.color = "var(--slate-900)";
    }

    // Face biometric Status
    if (erpState.btStep >= 7) {
        stripFace.textContent = "Verified";
        stripFace.className = "badge badge-success";
    } else if (erpState.btStep === 6) {
        stripFace.textContent = "Scanning...";
        stripFace.className = "badge badge-warning";
    } else {
        stripFace.textContent = "Inactive";
        stripFace.className = "badge badge-warning";
    }
}

function refreshWizardDisplay() {
    const steps = [
        { id: 'step-1', descId: 'desc-step-1', idle: 'Inactive. Awaiting client authorization.', active: 'Activating transceiver...', success: 'Bluetooth Transceiver operational.' },
        { id: 'step-2', descId: 'desc-step-2', idle: 'Inactive. Scanning pending.', active: 'Scanning local spectrum...', success: 'Classroom Beacon Signal matched (Beacon_A42).' },
        { id: 'step-3', descId: 'desc-step-3', idle: 'Inactive. Parse pending.', active: 'Measuring RSSI decibels...', success: 'Signal range confirmed (< 3.0m in Room 402).' },
        { id: 'step-4', descId: 'desc-step-4', idle: 'Inactive. Verification pending.', active: 'Handshake key checking...', success: 'Student Device Signature matching verified (UUID: OK).' },
        { id: 'step-5', descId: 'desc-step-5', idle: 'Inactive. Network pending.', active: 'Matching secure SSID links...', success: 'Connected to WiFi Match (Campus_Secure_5G).' },
        { id: 'step-6', descId: 'desc-step-6', idle: 'Inactive. Scanning biometrics...', active: 'Acquiring facial contours...', success: 'Face verification complete (Confidence: 99.4%).' },
        { id: 'step-7', descId: 'desc-step-7', idle: 'Inactive. Confirming name...', active: 'Parsing identity token...', success: 'Identity Confirmed: Student signature verified.' },
        { id: 'step-8', descId: 'desc-step-8', idle: 'Inactive. Queueing ledger...', active: 'Syncing Cloud schemas...', success: 'Attendance transaction synced. Firebase Updated.' }
    ];

    const wizardBadge = document.getElementById('wizard-flow-badge');

    steps.forEach((st, idx) => {
        const el = document.getElementById(st.id);
        const desc = document.getElementById(st.descId);
        if (!el || !desc) return;
        el.className = 'flow-step';

        const stepNum = idx + 1;
        if (erpState.btStep >= stepNum) {
            el.classList.add('success');
            desc.textContent = st.success;
        } else if (erpState.btStep === stepNum - 1 && erpState.simulationActive) {
            el.classList.add('active');
            desc.textContent = st.active;
        } else {
            desc.textContent = st.idle;
        }
    });

    // Custom alerts overlays
    if (erpState.activeProxyType === 'range' && erpState.btStep === 2) {
        const el = document.getElementById('step-3');
        if (el) el.className = 'flow-step danger';
        document.getElementById('desc-step-3').textContent = 'Signal Mismatch: Beacon RSSI decibels outside valid classroom parameters!';
    }
    if (erpState.activeProxyType === 'unknown' && erpState.btStep === 3) {
        const el = document.getElementById('step-4');
        if (el) el.className = 'flow-step danger';
        document.getElementById('desc-step-4').textContent = 'Signature Mismatch: Unregistered hardware pairing key flagged!';
    }
    if (erpState.activeProxyType === 'spoof' && erpState.btStep === 5) {
        const el = document.getElementById('step-6');
        if (el) el.className = 'flow-step danger';
        document.getElementById('desc-step-6').textContent = 'Face Verification Spoof/Failure: Biometric match confidence index failed!';
    }

    // Badge
    if (erpState.simulationActive) {
        wizardBadge.textContent = 'Syncing...';
        wizardBadge.className = 'badge badge-warning';
    } else if (erpState.btStep === 8) {
        wizardBadge.textContent = 'Sync Locked';
        wizardBadge.className = 'badge badge-success';
    } else {
        wizardBadge.textContent = 'Scan Inactive';
        wizardBadge.className = 'badge badge-info';
    }
}


// 7. WEBCAM INTERFACE & FALLBACK CANVASES
function initializeWebcam() {
    const video = document.getElementById('webcam-feed');
    const canvas = document.getElementById('biometric-fallback-canvas');
    const button = document.getElementById('btn-request-webcam');
    
    if (erpState.webcamStream) {
        stopWebcamStream();
        button.textContent = "Trigger Camera Feed";
        return;
    }

    navigator.mediaDevices.getUserMedia({ video: { width: 200, height: 200 } })
        .then(stream => {
            erpState.webcamStream = stream;
            video.srcObject = stream;
            video.style.display = 'block';
            canvas.style.display = 'none';
            button.textContent = "Disable Camera Feed";
            addLog("System webcam initialized. Active biometric streams synced.");
        })
        .catch(err => {
            console.warn("Physical camera stream not available or blocked. Fallback emulator active.");
            video.style.display = 'none';
            canvas.style.display = 'block';
            alert("Local Webcam Stream Unavailable.\n\nActivating high-fidelity fallback biometrics scanning emulator.");
        });
}

function stopWebcamStream() {
    const video = document.getElementById('webcam-feed');
    const canvas = document.getElementById('biometric-fallback-canvas');
    
    if (erpState.webcamStream) {
        erpState.webcamStream.getTracks().forEach(track => track.stop());
        erpState.webcamStream = null;
    }
    video.srcObject = null;
    video.style.display = 'none';
    canvas.style.display = 'block';
}

// Draw a beautiful circular radar mesh fallback scanner
let mockScanAnim = null;
function drawMockScanningCanvas() {
    const canvas = document.getElementById('biometric-fallback-canvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    
    // adjust buffer size
    canvas.width = 200;
    canvas.height = 200;
    
    let t = 0;
    function draw() {
        if (canvas.style.display === 'none') {
            mockScanAnim = requestAnimationFrame(draw);
            return;
        }

        ctx.clearRect(0,0,200,200);
        
        // Background matrix mesh
        ctx.fillStyle = '#0f172a';
        ctx.fillRect(0,0,200,200);
        
        // Circular crosshair grids
        ctx.strokeStyle = 'rgba(37,99,235,0.15)';
        ctx.lineWidth = 1;
        
        ctx.beginPath(); ctx.arc(100,100,80,0,Math.PI*2); ctx.stroke();
        ctx.beginPath(); ctx.arc(100,100,50,0,Math.PI*2); ctx.stroke();
        ctx.beginPath(); ctx.arc(100,100,20,0,Math.PI*2); ctx.stroke();
        
        ctx.beginPath(); ctx.moveTo(20,100); ctx.lineTo(180,100); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(100,20); ctx.lineTo(100,180); ctx.stroke();
        
        // Draw face outline vector
        ctx.strokeStyle = erpState.btStep === 6 ? '#F59E0B' : (erpState.btStep >= 7 ? '#10B981' : (erpState.activeProxyType === 'spoof' && erpState.btStep === 5 ? '#EF4444' : 'rgba(255,255,255,0.3)'));
        ctx.lineWidth = 2;
        
        // Face head
        ctx.beginPath(); ctx.ellipse(100, 95, 45, 60, 0, 0, Math.PI * 2); ctx.stroke();
        // Eyes
        ctx.beginPath(); ctx.arc(80, 85, 3, 0, Math.PI*2); ctx.stroke();
        ctx.beginPath(); ctx.arc(120, 85, 3, 0, Math.PI*2); ctx.stroke();
        // Nose
        ctx.beginPath(); ctx.moveTo(100,80); ctx.lineTo(100,105); ctx.lineTo(105,105); ctx.stroke();
        // Lips
        ctx.beginPath(); ctx.arc(100, 125, 12, 0, Math.PI); ctx.stroke();
        
        // Scanning laser line
        if (erpState.btStep === 6) {
            let scanY = 100 + Math.sin(t * 0.1) * 80;
            ctx.strokeStyle = '#2563EB';
            ctx.lineWidth = 3;
            ctx.beginPath();
            ctx.moveTo(20, scanY);
            ctx.lineTo(180, scanY);
            ctx.stroke();
            
            // glow
            ctx.fillStyle = 'rgba(37,99,235,0.15)';
            ctx.fillRect(20, scanY - 10, 160, 10);
        }

        t++;
        mockScanAnim = requestAnimationFrame(draw);
    }
    
    if (mockScanAnim) cancelAnimationFrame(mockScanAnim);
    draw();
}


// 8. STUDENT ATTENDANCE LEDGER POPULATOR
function renderStudentAttendance() {
    const std = erpState.sessionUser;
    if (!std) return;

    const tableBody = document.getElementById('student-attendance-table-body');
    tableBody.innerHTML = '';

    const stdLedgers = localDatabase.attendance.filter(a => a.studentId === std.id);
    
    stdLedgers.forEach(l => {
        const sub = localDatabase.subjects.find(s => s.code === l.subjectCode);
        if (!sub) return;

        let badgeColor = 'badge-success';
        if (l.percent < 75) {
            badgeColor = 'badge-danger';
        } else if (l.percent < 85) {
            badgeColor = 'badge-warning';
        }

        tableBody.innerHTML += `
            <tr>
                <td style="font-weight: 700; color: var(--primary);">${l.subjectCode}</td>
                <td style="font-weight: 600;">${sub.name}</td>
                <td>${sub.faculty}</td>
                <td>${l.attended}</td>
                <td>${l.total}</td>
                <td style="font-weight: 700;">
                    <span style="display: flex; align-items: center; gap: 8px;">
                        ${l.percent.toFixed(1)}%
                        <span class="badge ${badgeColor}" style="font-size: 9px; padding: 2px 6px;">${l.percent >= 75 ? 'Compliant' : 'Defaulter'}</span>
                    </span>
                </td>
            </tr>
        `;
    });

    // Sync heatmap
    const heatmap = document.getElementById('student-heatmap-container');
    const headersCount = 7;
    while (heatmap.children.length > headersCount) {
        heatmap.removeChild(heatmap.lastChild);
    }

    const mayGrid = [
        'weekend', 'weekend', 'present', 'present', 'present', 'present', 'present',
        'weekend', 'weekend', 'present', 'absent', 'present', 'present', 'present',
        'weekend', 'weekend', 'present', 'present', 'absent', 'present', 'present',
        'weekend', 'weekend', 'present', 'present', 'present', 'absent', 'present',
        'weekend', 'weekend', 'present'
    ];

    mayGrid.forEach((day, idx) => {
        const block = document.createElement('div');
        block.style.aspectRatio = '1';
        block.style.borderRadius = '3px';
        block.style.position = 'relative';

        const dayNum = idx + 1;
        if (day === 'present') {
            block.style.backgroundColor = '#10B981';
            block.title = `May ${dayNum}: Proximity Sync Marked Present`;
        } else if (day === 'absent') {
            block.style.backgroundColor = '#EF4444';
            block.title = `May ${dayNum}: Absent Defaulter`;
        } else if (day === 'weekend') {
            block.style.backgroundColor = '#E2E8F0';
            block.title = `May ${dayNum}: Weekend`;
        }
        heatmap.appendChild(block);
    });

    // Populate logs table
    const logContainer = document.getElementById('student-hardware-logs');
    logContainer.innerHTML = '';
    erpState.logs.forEach(log => {
        logContainer.innerHTML += `
            <div style="font-size: 11px; padding: 6px 0; border-bottom: 1px solid var(--slate-200); display: flex; justify-content: space-between;">
                <span style="color: var(--slate-700); font-weight: 500;">${log.message}</span>
                <span style="font-family: monospace; color: var(--slate-500);">${log.time}</span>
            </div>
        `;
    });
}

function renderStudentTimetable() {
    const list = document.getElementById('timetable-slots-view');
    list.innerHTML = '';

    const dayClasses = localDatabase.timetable[erpState.currentTimetableDay] || [];
    
    if (dayClasses.length === 0) {
        list.innerHTML = `<div style="text-align: center; color: var(--slate-500); padding: 30px; font-size: 13px;">No classes scheduled for ${erpState.currentTimetableDay}.</div>`;
        return;
    }

    dayClasses.forEach(lec => {
        let activeStyle = '';
        let tag = '';

        if (lec.status === 'active') {
            activeStyle = 'active-lec';
            tag = '<span class="badge badge-info">Lecture Active</span>';
        } else if (lec.status === 'completed') {
            tag = '<span class="badge badge-success">Attended</span>';
        } else {
            tag = '<span class="badge badge-secondary" style="background: var(--slate-200); color: var(--slate-700);">Scheduled</span>';
        }

        const sub = localDatabase.subjects.find(s => s.code === lec.code);
        const faculty = sub ? sub.faculty : 'Dr. Aris Thorne';

        list.innerHTML += `
            <div class="timetable-grid ${activeStyle}" style="margin-bottom: 20px;">
                <div class="timetable-time-block">${lec.time.split(' - ')[0]}<br><span style="font-size: 9px; color: var(--slate-500); font-weight: normal;">1.5 hrs</span></div>
                <div class="timetable-body-block">
                    <div style="display: flex; justify-content: space-between; align-items: center;">
                        <span class="timetable-sub-name">${lec.name}</span>
                        ${tag}
                    </div>
                    <div class="timetable-sub-desc">Course Code: ${lec.code} • Location: ${lec.room} • Faculty Assigned: ${faculty}</div>
                </div>
            </div>
        `;
    });
}

function setTimetableDay(day) {
    erpState.currentTimetableDay = day;
    
    const parent = document.getElementById('timetable-day-selector');
    const buttons = parent.querySelectorAll('button');
    const dayMap = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'];
    
    buttons.forEach((btn, idx) => {
        if (dayMap[idx] === day) {
            btn.className = 'btn btn-primary';
        } else {
            btn.className = 'btn btn-secondary';
        }
    });

    renderStudentTimetable();
}

function renderStudentProfile() {
    const std = erpState.sessionUser;
    if (!std) return;

    document.getElementById('prof-std-avatar').src = std.avatar;
    document.getElementById('prof-std-name').textContent = std.name;
    document.getElementById('prof-std-usn').textContent = `USN ID: ${std.id}`;
    document.getElementById('prof-std-branch').textContent = `Degree: B.Tech ${std.dept} (${std.semester})`;
    document.getElementById('prof-std-email').textContent = std.email;
    document.getElementById('prof-std-mac').textContent = std.mac;
    document.getElementById('prof-std-wifi').textContent = `${std.wifiSsid} Secure Network`;

    const statusLabel = document.getElementById('prof-std-status');
    if (erpState.activeProxyType === 'unknown') {
        statusLabel.textContent = 'UNAUTHORIZED_HARDWARE_ALERT';
        statusLabel.className = 'badge badge-danger';
    } else {
        statusLabel.textContent = 'HARDWARE_LOCKED';
        statusLabel.className = 'badge badge-success';
    }
}


// 8. POPULATE FACULTY DASHBOARD VIEWS
function renderFacultyDashboard() {
    const fac = erpState.sessionUser;
    if (!fac) return;

    document.getElementById('faculty-profile-name').textContent = fac.name;

    // Fetch assigned subject code
    const subCode = fac.subject.split(':')[0].trim();
    document.getElementById('fac-active-subj').textContent = fac.subject;
    document.getElementById('fac-active-room').textContent = `${fac.room} • ${fac.time || '12:00 PM - 01:30 PM'}`;

    // Present calculations
    let presentCount = 0;
    localDatabase.roster.forEach(stu => {
        if (stu.present) presentCount++;
    });

    document.getElementById('fac-dash-present').textContent = `${presentCount} / ${fac.activeClass.totalEnrolled}`;
    const percentRate = (presentCount / fac.activeClass.totalEnrolled) * 100;
    document.getElementById('fac-dash-attendance-rate').textContent = `${percentRate.toFixed(1)}% compliance registered`;

    // Warnings and proxy counts
    let alertsCount = 0;
    localDatabase.roster.forEach(st => {
        if (st.alert) alertsCount++;
    });
    document.getElementById('fac-dash-alerts').textContent = `${alertsCount} Flagged`;
    document.getElementById('fac-dash-alert-desc').textContent = `● Biometric/MAC sharing alerts`;

    // Defaulters alert list (< 75%)
    const defaultersList = document.getElementById('fac-defaulters-warning-list');
    defaultersList.innerHTML = '';

    // Filter students with attendance below 75% on Dr. Thorne's subject (CS-302)
    const subjectRatios = localDatabase.attendance.filter(a => a.subjectCode === subCode);
    let defaulterCounter = 0;

    subjectRatios.forEach(r => {
        if (r.percent < 75) {
            defaulterCounter++;
            const studentInfo = localDatabase.students.find(s => s.id === r.studentId);
            if (!studentInfo) return;

            defaultersList.innerHTML += `
                <div style="display: flex; align-items: center; justify-content: space-between; padding: 8px 0; border-bottom: 1px solid var(--slate-200); font-size: 11.5px;">
                    <div style="display: flex; align-items: center; gap: 8px;">
                        <img src="${studentInfo.avatar}" alt="Avatar" style="width: 24px; height: 24px; border-radius: 50%; object-fit: cover;">
                        <div>
                            <span style="font-weight: 700; color: var(--slate-900);">${studentInfo.name}</span>
                            <span style="display: block; font-size: 9.5px; color: var(--slate-500);">${studentInfo.id}</span>
                        </div>
                    </div>
                    <span class="badge badge-danger" style="font-size: 9.5px; padding: 2px 6px;">${r.percent.toFixed(1)}%</span>
                </div>
            `;
        }
    });

    if (defaulterCounter === 0) {
        defaultersList.innerHTML = `<div style="text-align: center; color: var(--slate-500); font-size: 11px; padding-top: 20px;">No defaulters currently flagged.</div>`;
    }
}

function renderFacultyLive() {
    const fac = erpState.sessionUser;
    if (!fac) return;

    const subCode = fac.subject.split(':')[0].trim();
    document.getElementById('fac-live-title-header').textContent = `Proximity Room Tracker (${fac.subject} • ${fac.room})`;

    const body = document.getElementById('fac-live-roster-table-body');
    body.innerHTML = '';

    // Paginate Roster Table (8 rows per page)
    const rosterStart = erpState.rosterPageIndex * erpState.rosterPageSize;
    const rosterEnd = rosterStart + erpState.rosterPageSize;
    
    // Sort roster first
    let sortedRoster = [...localDatabase.roster];
    if (erpState.sortCol !== null) {
        sortedRoster.sort((a,b) => {
            let valA = a[erpState.sortCol];
            let valB = b[erpState.sortCol];
            if (typeof valA === 'string') {
                return erpState.sortAsc ? valA.localeCompare(valB) : valB.localeCompare(valA);
            } else {
                return erpState.sortAsc ? (valA - valB) : (valB - valA);
            }
        });
    }

    const filteredRoster = sortedRoster.filter(st => {
        const query = erpState.rosterSearchFilter.toLowerCase();
        return st.name.toLowerCase().includes(query) || st.id.toLowerCase().includes(query) || st.rssi.toLowerCase().includes(query);
    });

    const pageSlice = filteredRoster.slice(rosterStart, rosterEnd);

    // Count present
    let presentCount = 0;
    localDatabase.roster.forEach(st => {
        if (st.present) presentCount++;
    });
    
    document.getElementById('fac-live-attendance-count').textContent = `${presentCount} Detected`;
    document.getElementById('fac-dash-present').textContent = `${presentCount} / ${fac.activeClass.totalEnrolled}`;

    pageSlice.forEach(stu => {
        let badgeColor = 'badge-success';
        if (stu.alert) {
            badgeColor = 'badge-danger';
        } else if (stu.rssi === 'None (Disconnected)') {
            badgeColor = 'badge-warning';
        }

        let faceScore = stu.present ? (stu.alert ? '34.2% (Unsafe)' : '98.6% (Verified)') : 'N/A';
        let method = stu.present ? (stu.alert ? 'Handshake Fail' : 'Proximity+Face') : 'None';

        body.innerHTML += `
            <tr style="${stu.alert ? 'background-color: var(--danger-bg);' : ''}">
                <td style="font-family: monospace; font-weight: bold;">${stu.id}</td>
                <td>
                    <div style="display: flex; align-items: center; gap: 8px;">
                        <img src="${stu.avatar}" alt="Avatar" style="width: 24px; height: 24px; border-radius: 50%; object-fit: cover;">
                        <span style="font-weight: 600; ${stu.alert ? 'color: var(--danger-text);' : ''}">${stu.name}</span>
                    </div>
                </td>
                <td style="font-weight: 500;">${stu.rssi}</td>
                <td style="font-family: monospace; font-size: 11px;">${stu.ipSig}</td>
                <td style="font-weight: bold; color: ${stu.alert ? 'var(--danger-text)' : 'var(--slate-900)'}">${faceScore}</td>
                <td><span class="badge ${badgeColor}">${method}</span></td>
                <td>
                    <label class="switch-control">
                        <input type="checkbox" ${stu.present ? 'checked' : ''} onchange="facultyOverrideAttendance('${stu.id}', this)">
                        <span class="switch-slider"></span>
                    </label>
                </td>
            </tr>
        `;
    });

    // Pagination controls text
    const totalPages = Math.ceil(filteredRoster.length / erpState.rosterPageSize);
    document.getElementById('roster-page-info').textContent = `Showing Page ${erpState.rosterPageIndex + 1} of ${totalPages || 1}`;
    
    document.getElementById('roster-prev-btn').disabled = erpState.rosterPageIndex === 0;
    document.getElementById('roster-next-btn').disabled = erpState.rosterPageIndex >= totalPages - 1;
}

function paginateRoster(dir) {
    erpState.rosterPageIndex += dir;
    renderFacultyLive();
}

function sortTable(tableId, colIdx) {
    const colNames = {
        'student-ledger-table': ['subjectCode', 'name', 'faculty', 'attended', 'total', 'percent'],
        'fac-live-roster-table': ['id', 'name', 'rssi', 'ipSig', 'id', 'present'],
        'fac-reports-table': ['studentId', 'studentName', 'subjectCode', 'attended', 'percent']
    };
    
    const cols = colNames[tableId];
    if (!cols) return;

    const col = cols[colIdx];
    if (erpState.sortCol === col) {
        erpState.sortAsc = !erpState.sortAsc;
    } else {
        erpState.sortCol = col;
        erpState.sortAsc = true;
    }

    // Refresh active table headers
    const ths = document.querySelectorAll(`#${tableId} th`);
    ths.forEach((th, idx) => {
        th.className = 'sortable';
        if (idx === colIdx) {
            th.classList.add(erpState.sortAsc ? 'sort-asc' : 'sort-desc');
        }
    });

    if (tableId === 'fac-live-roster-table') {
        renderFacultyLive();
    } else if (tableId === 'fac-reports-table') {
        filterReportsTable();
    }
}

function facultyOverrideAttendance(studentId, el) {
    const student = localDatabase.roster.find(st => st.id === studentId);
    if (student) {
        student.present = el.checked;
        if (student.present) {
            student.rssi = 'Strong (-54dBm)';
            student.ipSig = 'Manual Override';
            student.alert = false;
        } else {
            student.rssi = 'None (Disconnected)';
            student.ipSig = 'None';
        }

        // Sync back student records in localDatabase.attendance
        const facSub = erpState.sessionUser.subject.split(':')[0].trim();
        const stdAtt = localDatabase.attendance.find(a => a.studentId === studentId && a.subjectCode === facSub);
        if (stdAtt) {
            if (student.present) {
                stdAtt.attended = Math.min(stdAtt.total, stdAtt.attended + 1);
            } else {
                stdAtt.attended = Math.max(0, stdAtt.attended - 1);
            }
            stdAtt.percent = (stdAtt.attended / stdAtt.total) * 100;
        }

        saveToStorage();
        renderFacultyLive();
    }
}

function handleStudentSearch() {
    erpState.rosterSearchFilter = document.getElementById('fac-student-search-input').value;
    erpState.rosterPageIndex = 0; // reset page
    renderFacultyLive();
}


// 9. FACULTY REPORTS GENERATION & CSV EXPORTS
function renderFacultyReports() {
    const tableBody = document.getElementById('fac-reports-table-body');
    tableBody.innerHTML = '';
    
    filterReportsTable();
}

function filterReportsTable() {
    const tableBody = document.getElementById('fac-reports-table-body');
    tableBody.innerHTML = '';

    const subjectFilter = document.getElementById('report-filter-subject').value;
    const complianceFilter = document.getElementById('report-filter-compliance').value;
    const searchFilter = document.getElementById('report-filter-search').value.toLowerCase().trim();

    let filteredRecords = [];

    // Loop through attendance ledger
    localDatabase.attendance.forEach(att => {
        // filter by subject
        if (subjectFilter !== 'ALL' && att.subjectCode !== subjectFilter) return;

        // filter by compliance
        if (complianceFilter === 'DEFAULTERS' && att.percent >= 75) return;
        if (complianceFilter === 'COMPLIANT' && att.percent < 75) return;

        // filter by student name search
        const studentInfo = localDatabase.students.find(s => s.id === att.studentId);
        if (!studentInfo) return;
        if (searchFilter && !studentInfo.name.toLowerCase().includes(searchFilter)) return;

        filteredRecords.push({
            studentId: att.studentId,
            studentName: studentInfo.name,
            subjectCode: att.subjectCode,
            attended: att.attended,
            total: att.total,
            percent: att.percent
        });
    });

    // Sort if needed
    if (erpState.sortCol !== null) {
        filteredRecords.sort((a,b) => {
            let valA = a[erpState.sortCol];
            let valB = b[erpState.sortCol];
            if (typeof valA === 'string') {
                return erpState.sortAsc ? valA.localeCompare(valB) : valB.localeCompare(valA);
            } else {
                return erpState.sortAsc ? (valA - valB) : (valB - valA);
            }
        });
    }

    filteredRecords.forEach(r => {
        let badgeColor = 'badge-success';
        if (r.percent < 75) {
            badgeColor = 'badge-danger';
        } else if (r.percent < 85) {
            badgeColor = 'badge-warning';
        }

        tableBody.innerHTML += `
            <tr>
                <td style="font-family: monospace; font-weight: bold;">${r.studentId}</td>
                <td style="font-weight: 600;">${r.studentName}</td>
                <td style="font-weight: 700; color: var(--primary);">${r.subjectCode}</td>
                <td>${r.attended} / ${r.total}</td>
                <td style="font-weight: 700; color: ${r.percent < 75 ? 'var(--danger-text)' : 'var(--slate-900)'};">${r.percent.toFixed(1)}%</td>
                <td>
                    <span class="badge ${badgeColor}">${r.percent >= 75 ? 'Compliant' : 'Defaulter Alert'}</span>
                </td>
            </tr>
        `;
    });
}

function exportCSVReport() {
    const subjectFilter = document.getElementById('report-filter-subject').value;
    const complianceFilter = document.getElementById('report-filter-compliance').value;
    
    let csvContent = "data:text/csv;charset=utf-8,";
    csvContent += "Student Roll,Student Name,Subject Code,Attended lectures,Total Lectures,Compliance Rate,Status\n";

    localDatabase.attendance.forEach(att => {
        if (subjectFilter !== 'ALL' && att.subjectCode !== subjectFilter) return;
        if (complianceFilter === 'DEFAULTERS' && att.percent >= 75) return;
        if (complianceFilter === 'COMPLIANT' && att.percent < 75) return;

        const studentInfo = localDatabase.students.find(s => s.id === att.studentId);
        if (!studentInfo) return;

        const statusStr = att.percent >= 75 ? "COMPLIANT" : "DEFAULTER";
        csvContent += `${att.studentId},${studentInfo.name},${att.subjectCode},${att.attended},${att.total},${att.percent.toFixed(1)}%,${statusStr}\n`;
    });

    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", `ERP_Attendance_Report_${subjectFilter}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
}

// 10. PROXIMITY SIMULATION STATE ENGINE & WORKFLOW

function addLog(message) {
    const now = new Date();
    let hours = now.getHours();
    const minutes = String(now.getMinutes()).padStart(2, '0');
    const ampm = hours >= 12 ? 'PM' : 'AM';
    hours = hours % 12;
    hours = hours ? hours : 12;
    const strTime = `${String(hours).padStart(2, '0')}:${minutes} ${ampm}`;
    
    erpState.logs.push({ time: strTime, message: message });
    if (erpState.logs.length > 30) {
        erpState.logs.shift();
    }
    
    // Refresh student hardware logs list in DOM if it exists
    const logContainer = document.getElementById('student-hardware-logs');
    if (logContainer) {
        logContainer.innerHTML = '';
        [...erpState.logs].reverse().forEach(log => {
            logContainer.innerHTML += `
                <div style="font-size: 11px; padding: 6px 0; border-bottom: 1px solid var(--slate-200); display: flex; justify-content: space-between;">
                    <span style="color: var(--slate-700); font-weight: 500;">${log.message}</span>
                    <span style="font-family: monospace; color: var(--slate-500);">${log.time}</span>
                </div>
            `;
        });
    }
}

function quickLogin(email) {
    const isStudent = email.includes('student') || email.includes('riya.sharma');
    setAuthRole(isStudent ? 'student' : 'faculty');
    document.getElementById('auth-email').value = email;
    document.getElementById('auth-password').value = isStudent ? 'student123' : 'faculty123';
    
    if (isStudent) {
        const std = localDatabase.students.find(s => s.email === email);
        document.getElementById('auth-id').value = std ? std.id : '';
    }
    
    handleLogin();
}

function stepBluetoothEnable() {
    if (erpState.role !== 'student') {
        alert('Please login as a Student to run the Proximity flow.');
        return;
    }
    
    // Reset previous states & dismiss active alerts
    dismissSecurityAlerts();
    resetScannerBoxVisuals();
    
    erpState.btStep = 1;
    addLog("Bluetooth Enabled Successfully");
    
    // Update Bluetooth button
    const btnBt = document.getElementById('btn-flow-bt');
    if (btnBt) {
        btnBt.className = "btn btn-success";
        btnBt.textContent = "Bluetooth: ON";
    }
    
    // Reset other flow buttons visual states in case of previous failures/runs
    const btnScan = document.getElementById('btn-flow-scan');
    if (btnScan) {
        btnScan.className = "btn btn-secondary";
        btnScan.textContent = "Scan Beacon";
    }
    const btnVerify = document.getElementById('btn-flow-verify');
    if (btnVerify) {
        btnVerify.className = "btn btn-secondary";
        btnVerify.textContent = "Verify Device";
    }
    const btnFace = document.getElementById('btn-flow-face');
    if (btnFace) {
        btnFace.className = "btn btn-secondary";
        btnFace.textContent = "Face Match";
    }

    refreshStatusStrip();
    refreshWizardDisplay();
    
    if (erpState.simulationActive) {
        setTimeout(stepScanBeacon, 1500);
    } else {
        // Automatically scan when manually clicking BT as well, per prompt requirements
        erpState.simulationActive = true;
        setTimeout(stepScanBeacon, 1500);
    }
}

function stepScanBeacon() {
    if (erpState.role !== 'student') return;
    if (erpState.btStep < 1) {
        alert('Please enable Bluetooth before scanning for classroom beacons.');
        return;
    }
    
    erpState.btStep = 2;
    addLog("Scanning for Classroom Beacon...");
    
    const btnScan = document.getElementById('btn-flow-scan');
    if (btnScan) {
        btnScan.className = "btn btn-secondary";
        btnScan.textContent = "Scanning...";
    }
    
    refreshStatusStrip();
    refreshWizardDisplay();
    
    setTimeout(() => {
        if (erpState.activeProxyType === 'range') {
            erpState.simulationActive = false;
            addLog("⚠️ Out of Valid Attendance Range (RSSI threshold error)");
            
            if (btnScan) {
                btnScan.className = "btn btn-danger";
                btnScan.textContent = "Scan Failed";
            }
            document.getElementById('alert-proxy-range').classList.add('active');
            refreshStatusStrip();
            refreshWizardDisplay();
            return;
        }
        
        erpState.btStep = 3;
        addLog("Classroom Beacon Detected (Room 402 AI, Beacon_A42, RSSI: -54dBm)");
        
        if (btnScan) {
            btnScan.className = "btn btn-success";
            btnScan.textContent = "Beacon Detected";
        }
        
        refreshStatusStrip();
        refreshWizardDisplay();
        
        if (erpState.simulationActive) {
            setTimeout(stepVerifyDevice, 1500);
        }
    }, 1500);
}

function stepVerifyDevice() {
    if (erpState.role !== 'student') return;
    if (erpState.btStep < 3) {
        alert('Please scan and detect a classroom beacon first.');
        return;
    }
    
    erpState.btStep = 4;
    addLog("Verifying Registered Device...");
    
    const btnVerify = document.getElementById('btn-flow-verify');
    if (btnVerify) {
        btnVerify.className = "btn btn-secondary";
        btnVerify.textContent = "Verifying...";
    }
    
    refreshStatusStrip();
    refreshWizardDisplay();
    
    setTimeout(() => {
        if (erpState.activeProxyType === 'unknown') {
            erpState.simulationActive = false;
            addLog("⚠️ Unauthorized Device Detected (MAC / Pair signature fail)");
            
            if (btnVerify) {
                btnVerify.className = "btn btn-danger";
                btnVerify.textContent = "Verification Failed";
            }
            document.getElementById('alert-proxy-unauthorized').classList.add('active');
            refreshStatusStrip();
            refreshWizardDisplay();
            return;
        }
        
        erpState.btStep = 5;
        const macVal = erpState.sessionUser ? erpState.sessionUser.mac : 'F4-6A-78-9B-CE-11';
        addLog(`Registered Device Verified (Signature: Valid, MAC: ${macVal})`);
        addLog("Classroom Match Confirmed (Room 402 Proximity Sync)");
        
        if (btnVerify) {
            btnVerify.className = "btn btn-success";
            btnVerify.textContent = "Device Verified";
        }
        
        refreshStatusStrip();
        refreshWizardDisplay();
        
        if (erpState.simulationActive) {
            setTimeout(stepFaceVerification, 1500);
        }
    }, 1500);
}

function stepFaceVerification() {
    if (erpState.role !== 'student') return;
    if (erpState.btStep < 5) {
        alert('Please complete device verification stage first.');
        return;
    }
    
    erpState.btStep = 6;
    addLog("Verifying Student Identity...");
    
    const btnFace = document.getElementById('btn-flow-face');
    if (btnFace) {
        btnFace.className = "btn btn-secondary";
        btnFace.textContent = "Matching Face...";
    }
    
    // Visualise scan lines on Webcam feed circular frame
    const scannerBox = document.getElementById('webcam-scanner-box');
    if (scannerBox) {
        scannerBox.className = "face-scanner-box scanning";
    }
    const statusText = document.getElementById('face-scanner-status-text');
    if (statusText) {
        statusText.textContent = "Scanning biometrics...";
    }
    const scanLine = document.getElementById('webcam-scan-line');
    if (scanLine) {
        scanLine.style.display = 'block';
    }
    
    refreshStatusStrip();
    refreshWizardDisplay();
    
    setTimeout(() => {
        if (erpState.activeProxyType === 'spoof') {
            erpState.simulationActive = false;
            erpState.btStep = 5; // revert step progress back
            addLog("⚠️ Face Verification Failed (Confidence index below threshold)");
            
            if (btnFace) {
                btnFace.className = "btn btn-danger";
                btnFace.textContent = "Face Verification Failed";
            }
            
            if (scannerBox) {
                scannerBox.className = "face-scanner-box failed";
            }
            if (statusText) {
                statusText.textContent = "BIOMETRIC MISMATCH (9.2%)";
            }
            if (scanLine) {
                scanLine.style.display = 'none';
            }
            
            document.getElementById('alert-proxy-biometric').classList.add('active');
            refreshStatusStrip();
            refreshWizardDisplay();
            return;
        }
        
        erpState.btStep = 7;
        addLog("Face Verification Successful (Confidence: 99.4%)");
        
        if (btnFace) {
            btnFace.className = "btn btn-success";
            btnFace.textContent = "Face Verified";
        }
        
        if (scannerBox) {
            scannerBox.className = "face-scanner-box success";
        }
        if (statusText) {
            statusText.textContent = "FACE MATCHED (99.4%)";
        }
        if (scanLine) {
            scanLine.style.display = 'none';
        }
        
        refreshStatusStrip();
        refreshWizardDisplay();
        
        // Trigger automated marking attendance finalization
        setTimeout(finalizeAttendanceMarking, 1200);
    }, 2500);
}

function finalizeAttendanceMarking() {
    if (erpState.role !== 'student') return;
    
    erpState.btStep = 8;
    erpState.simulationActive = false;
    
    addLog("Attendance Marked Successfully");
    
    const activeLec = localDatabase.timetable.Wed.find(l => l.status === 'active') || { code: 'CS-302', name: 'Artificial Intelligence' };
    const activeSubCode = activeLec.code;
    const std = erpState.sessionUser;
    
    if (std) {
        // Mark student as present in roster
        const rosterStudent = localDatabase.roster.find(s => s.id === std.id);
        if (rosterStudent) {
            rosterStudent.present = true;
            rosterStudent.rssi = 'Strong (-54dBm)';
            rosterStudent.ipSig = 'Proximity+Face';
            rosterStudent.alert = false;
        }
        
        // Find subject attendance log and increment
        const stdAtt = localDatabase.attendance.find(a => a.studentId === std.id && a.subjectCode === activeSubCode);
        if (stdAtt) {
            stdAtt.attended = Math.min(stdAtt.total, stdAtt.attended + 1);
            stdAtt.percent = (stdAtt.attended / stdAtt.total) * 100;
        }
        
        // Save databases
        saveToStorage();
        
        // Re-render dashboards
        renderStudentDashboard();
        if (erpState.currentScreen === 'student-attendance') {
            renderStudentAttendance();
        }
        
        // Sync to Firebase
        saveAttendanceToFirebase(std.name, activeLec.name, "Present", "Beacon_A42 (Room 402)", "Success (99.4%)");
        
        // Show confirmation alert dialog
        alert(`Proximity Sync Completed Successfully!\n\nAttendance logged for ${std.name} in course ${activeLec.name}.`);
    }
    
    refreshStatusStrip();
    refreshWizardDisplay();
}

function triggerFullAutoFlow() {
    if (erpState.role !== 'student') {
        alert('Please login as Student to trigger automatic proximity attendance.');
        return;
    }
    
    dismissSecurityAlerts();
    resetScannerBoxVisuals();
    
    erpState.btStep = 0;
    erpState.simulationActive = true;
    
    refreshStatusStrip();
    refreshWizardDisplay();
    
    stepBluetoothEnable();
}

function saveAttendanceToFirebase(stdName, sub, status, beacon, face) {
    const record = {
        studentName: stdName,
        studentId: erpState.sessionUser ? erpState.sessionUser.id : 'Unknown',
        subject: sub,
        timestamp: new Date().toISOString(),
        attendanceStatus: status,
        beaconStatus: beacon,
        faceVerificationResult: face
    };

    if (isFirebaseConnected && db) {
        db.collection('attendance').add(record)
            .then(docRef => {
                console.log("Firebase sync locked. Document reference ID:", docRef.id);
                addLog("Cloud Firebase transaction synchronized.");
            })
            .catch(err => {
                console.error("Firebase sync error, fallback in active local cache:", err);
                addLog("Offline transaction stored.");
            });
    } else {
        console.log("Offline Emulator sync transaction locked:", record);
        addLog("Offline transaction stored.");
    }
}
// 12. PROXY DEVIATION FLAGGERS
function triggerProxyAnomalies(type) {
    if (erpState.role !== 'student') {
        alert('Please login as Student to trigger proxy check simulations.');
        return;
    }
    
    if (type === 'spoof') {
        erpState.activeProxyType = 'spoof';
        addLog('Developer Simulator: Injecting BIOMETRIC SPOOF failure threat...');
        alert('Simulation Loaded:\n\nFacial biometric spoof fail active. Start the Proximity flow to see face scanning fail at step 6!');
    } else if (type === 'unknown') {
        erpState.activeProxyType = 'unknown';
        addLog('Developer Simulator: Injecting UNREGISTERED HARDWARE MAC collision...');
        alert('Simulation Loaded:\n\nUnpaired hardware device config active. Start the Proximity flow to see it fail at step 4!');
    } else if (type === 'range') {
        erpState.activeProxyType = 'range';
        addLog('Developer Simulator: Injecting OUT OF RANGE RSSI deviation...');
        alert('Simulation Loaded:\n\nRSSI distance mismatch active. Start the Proximity flow to see beacon scan fail at step 2!');
    }

    erpState.btStep = 0;
    erpState.simulationActive = false;
    dismissSecurityAlerts();
    resetScannerBoxVisuals();
    refreshWizardDisplay();
}

function dismissSecurityAlerts() {
    document.getElementById('alert-proxy-unauthorized').classList.remove('active');
    document.getElementById('alert-proxy-range').classList.remove('active');
    document.getElementById('alert-proxy-biometric').classList.remove('active');
}

function resetScannerBoxVisuals() {
    document.getElementById('webcam-scanner-box').className = "face-scanner-box";
    document.getElementById('face-scanner-status-text').textContent = "Awaiting Proximity Check";
    document.getElementById('webcam-scan-line').style.display = 'none';
}


// 13. FACULTY LIVE EMULATOR TRIGGERS
function triggerNewStudentArrival() {
    if (erpState.role !== 'faculty') {
        alert('Please login as Faculty to trigger arrivals.');
        return;
    }

    // Set Kabir Mehta present
    const kabir = localDatabase.roster.find(s => s.id === 'CS2026009');
    if (kabir) {
        kabir.present = true;
        kabir.rssi = 'Strong (-58dBm)';
        kabir.ipSig = 'Proximity+Face';
        kabir.alert = false;
        
        // Sync ledger
        const sub = localDatabase.attendance.find(a => a.studentId === 'CS2026009' && a.subjectCode === 'CS-302');
        if (sub && sub.attended === 7) {
            sub.attended = 8;
            sub.percent = (8 / sub.total) * 100;
        }

        saveToStorage();
        renderFacultyLive();
        
        // Trigger temporary alert bubble
        const bubble = document.createElement('div');
        bubble.style.cssText = 'position: fixed; top: 20px; right: 20px; background-color: var(--primary); color: #fff; padding: 12px 18px; border-radius: var(--border-radius); box-shadow: var(--shadow-md); z-index: 10000; font-size: 12px; font-weight: 700; animation: scalePop 0.2s ease-out;';
        bubble.innerHTML = `👤 Telemetry Update: Student Kabir Mehta synced Present in Room 402.`;
        document.body.appendChild(bubble);
        setTimeout(() => bubble.remove(), 3500);
    }
}


// 14. RESET
function resetPrototype() {
    stopWebcamStream();
    
    erpState.btStep = 0;
    erpState.simulationActive = false;
    erpState.activeProxyType = null;
    dismissSecurityAlerts();
    resetScannerBoxVisuals();

    // Reset Riya Sharma present
    const riya = localDatabase.roster.find(st => st.id === 'CS2026042');
    if (riya) {
        riya.present = false;
        riya.rssi = 'None (Disconnected)';
        riya.ipSig = 'None';
    }

    // Reset Kabir Mehta present
    const kabir = localDatabase.roster.find(st => st.id === 'CS2026009');
    if (kabir) {
        kabir.present = false;
        kabir.rssi = 'None (Disconnected)';
        kabir.ipSig = 'None';
    }

    // Reset timetable completing status
    localDatabase.timetable.Wed.find(c => c.code === 'CS-302').status = 'active';

    // Clear local storage and reload database values
    localStorage.removeItem('attendify_erp_store');
    loadFromStorage();

    erpState.logs = [
        { time: '09:04 AM', message: 'Bluetooth beacon operational sync verified.' },
        { time: '09:05 AM', message: 'Connected to WiFi Match: Campus_Secure_5G.' },
        { time: '09:08 AM', message: 'Awaiting classroom proximity telemetry scan.' }
    ];

    if (erpState.role === 'student') {
        renderStudentDashboard();
    } else if (erpState.role === 'faculty') {
        renderFacultyDashboard();
    }
    
    alert('System registry reset. Telemetry indexes and attendance registers restored to defaults.');
}

function toggleRoleShortcut() {
    if (erpState.role === 'student') {
        handleLogout();
        quickLogin('faculty.ai@college.edu');
    } else {
        handleLogout();
        quickLogin('riya.sharma@college.edu');
    }
}


// 15. BOOTSTRAPPING SYSTEM INITIALIZATION
window.onload = function() {
    setAuthRole('student');
    populateAuthDirectory();
    
    document.getElementById('auth-container-wrapper').style.display = 'flex';
    document.getElementById('main-erp-wrapper').style.display = 'none';
};
