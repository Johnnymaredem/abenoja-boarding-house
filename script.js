
/* =========================================
   ABENOJA BOARDING HOUSE
   Room Availability and Management System
========================================= */

// Application Configuration
const KEY = 'abenojaPrototypeStateV1';

// Initial Room Configuration
const initialRooms = Array.from({ length: 13 }, (_, i) => {
    let n = i + 1;
    let gender = [1, 3, 7].includes(n) ? 'Male' : 'Female';
    let capacity = gender === 'Male' ? 4 : 6;

    return {
        number: n,
        gender,
        beds: Array.from({ length: capacity }, (_, j) => ({
            number: j + 1,
            status: 'Vacant'
        }))
    };
});

// Application State
let state = loadState();
let isAdmin = false;


// =========================================
// DATA STORAGE
// =========================================

// Load Saved Data
function loadState() {
    try {
        let saved = JSON.parse(localStorage.getItem(KEY));

        if (saved && saved.rooms?.length === 13) {
            return saved;
        }
    } catch (e) {
        console.warn('Unable to load saved data.', e);
    }

    return {
        rooms: initialRooms,
        inquiries: []
    };
}

// Save Application Data
function save() {
    // Browser privacy settings or file:// pages may block localStorage.
    // Changes remain in the current tab if storage is unavailable.

    try {
        localStorage.setItem(KEY, JSON.stringify(state));
    } catch (err) {
        console.warn(
            'Browser storage unavailable; changes remain in this tab.',
            err
        );
    }

    renderRooms();

    if (isAdmin) {
        renderAdmin();
    }
}


// =========================================
// ROOM MANAGEMENT
// =========================================

// Calculate Bed Availability
function counts(room) {
    return room.beds.reduce(
        (a, b) => (a[b.status.toLowerCase()]++, a),
        {
            vacant: 0,
            occupied: 0,
            reserved: 0
        }
    );
}

// Display Available Rooms
function renderRooms() {
    let q = document.getElementById('searchRoom').value.toLowerCase();
    let g = document.getElementById('genderFilter').value;
    let a = document.getElementById('availFilter').value;
    let s = document.getElementById('sortFilter').value;

    let arr = state.rooms.filter(r =>
        (!q || ('room ' + r.number).includes(q)) &&
        (g === 'all' || r.gender === g) &&
        (
            a === 'all' ||
            (
                a === 'available'
                    ? counts(r).vacant > 0
                    : counts(r).vacant === 0
            )
        )
    );

    // Sort Rooms
    if (s === 'available') {
        arr.sort(
            (x, y) => counts(y).vacant - counts(x).vacant
        );
    } else {
        arr.sort((x, y) => x.number - y.number);
    }

    document.getElementById('resultCount').textContent =
        arr.length + ' of 13 rooms';

    // Generate Room Cards
    document.getElementById('roomGrid').innerHTML = arr.length
        ? arr.map(r => {
            let c = counts(r);

            return `
                <article class="room">
                    <div class="room-top">
                        <span class="room-no">
                            ROOM ${String(r.number).padStart(2, '0')}
                        </span>

                        <span class="tag ${r.gender.toLowerCase()}">
                            ${r.gender}
                        </span>
                    </div>

                    <h3>Room ${r.number}</h3>

                    <div class="sub">
                        ${r.beds.length} bed spaces · ${c.vacant} vacant
                    </div>

                    <div class="availability">
                        ${r.beds.map(b => `
                            <span
                                class="bed ${b.status.toLowerCase()}"
                                title="${b.status}"
                            >
                                B${b.number}
                            </span>
                        `).join('')}
                    </div>

                    <div class="room-bottom">
                        <div class="price">
                            ₱1,500
                            <small>/ bed / month</small>
                        </div>

                        <button
                            class="btn small"
                            ${c.vacant === 0
                                ? 'disabled style="opacity:.45;cursor:not-allowed"'
                                : ''}
                            onclick="openInquiry(${r.number})"
                        >
                            ${c.vacant ? 'Inquire' : 'Full'}
                        </button>
                    </div>
                </article>
            `;
        }).join('')
        : `
            <div class="empty">
                No rooms match your filters. Try changing your search.
            </div>
        `;
}


// =========================================
// GUEST INQUIRY
// =========================================

// Open Inquiry Form
function openInquiry(n) {
    let r = state.rooms.find(x => x.number === n);
    let vacant = r.beds.filter(b => b.status === 'Vacant');

    if (!vacant.length) return;

    document.getElementById('inquiryRoom').value = n;

    document.getElementById('selectedRoomNote').textContent =
        `Room ${n} · ${r.gender} · ₱1,500 per bed/month. ` +
        'Select a vacant bed below. Final availability will be confirmed by the administrator.';

    document.getElementById('preferredBed').innerHTML =
        vacant.map(b => `
            <option value="${b.number}">
                Bed ${b.number}
            </option>
        `).join('');

    document.getElementById('inquiryForm').reset();

    document.getElementById('inquiryRoom').value = n;

    document.getElementById('preferredBed').innerHTML =
        vacant.map(b => `
            <option value="${b.number}">
                Bed ${b.number}
            </option>
        `).join('');

    document.getElementById('inquiryModal').classList.add('show');
}

// Submit Guest Inquiry
function submitInquiry(e) {
    e.preventDefault();

    const form = document.getElementById('inquiryForm');

    if (!form.reportValidity()) return;

    const n = Number(
        document.getElementById('inquiryRoom').value
    );

    const b = Number(
        document.getElementById('preferredBed').value
    );

    const r = state.rooms.find(x => x.number === n);
    const bed = r && r.beds.find(x => x.number === b);

    // Check Bed Availability
    if (!bed || bed.status !== 'Vacant') {
        toast(
            'Sorry, that bed is no longer available. Please choose another bed.'
        );

        closeModal('inquiryModal');
        return;
    }

    // Save Inquiry
    state.inquiries.unshift({
        id: Date.now(),
        room: n,
        bed: b,

        name: document.getElementById('guestName').value.trim(),
        phone: document.getElementById('guestPhone').value.trim(),
        message: document.getElementById('guestMessage').value.trim(),

        status: 'New',
        date: new Date().toLocaleString()
    });

    save();

    form.reset();

    closeModal('inquiryModal');

    toast('Your inquiry has been submitted successfully!');
}


// =========================================
// MODAL AND NOTIFICATIONS
// =========================================

// Close Modal
function closeModal(id) {
    document.getElementById(id).classList.remove('show');
}

// Display Toast Notification
function toast(t) {
    let el = document.getElementById('toast');

    el.textContent = t;
    el.classList.add('show');

    setTimeout(() => {
        el.classList.remove('show');
    }, 2600);
}


// =========================================
// PAGE NAVIGATION
// =========================================

// Display Guest Page
function showGuest() {
    document.getElementById('guestPage').classList.remove('hidden');
    document.getElementById('adminPage').classList.add('hidden');

    document.getElementById('guestNav').classList.add('active');
    document.getElementById('adminNav').classList.remove('active');

    renderRooms();
}

// Display Admin Page
function showAdmin() {
    document.getElementById('guestPage').classList.add('hidden');
    document.getElementById('adminPage').classList.remove('hidden');

    document.getElementById('guestNav').classList.remove('active');
    document.getElementById('adminNav').classList.add('active');

    if (isAdmin) {
        renderAdmin();
    }
}


// =========================================
// ADMIN AUTHENTICATION
// =========================================

// Admin Login
function login() {
    if (
        document.getElementById('username').value === 'admin' &&
        document.getElementById('password').value === 'admin123'
    ) {
        isAdmin = true;

        document.getElementById('loginView').classList.add('hidden');
        document.getElementById('adminView').classList.remove('hidden');

        adminTab('overview');
        renderAdmin();

        toast('Welcome, administrator.');
    } else {
        toast('Incorrect username or password.');
    }
}

// Admin Logout
function logout() {
    isAdmin = false;

    document.getElementById('adminView').classList.add('hidden');
    document.getElementById('loginView').classList.remove('hidden');

    document.getElementById('password').value = '';

    toast('You have logged out.');
}


// =========================================
// ADMIN DASHBOARD
// =========================================

// Switch Admin Tabs
function adminTab(t) {
    ['overview', 'rooms', 'inquiries'].forEach(x => {
        document.getElementById(x + 'Tab')
            .classList.toggle('hidden', x !== t);

        document.getElementById(
            'side' + x[0].toUpperCase() + x.slice(1)
        ).classList.toggle('active', x === t);
    });
}

// Render Admin Dashboard
function renderAdmin() {
    let all = state.rooms.flatMap(r => r.beds);

    let v = all.filter(b => b.status === 'Vacant').length;
    let o = all.filter(b => b.status === 'Occupied').length;
    let z = all.filter(b => b.status === 'Reserved').length;

    // Dashboard Metrics
    document.getElementById('adminMetrics').innerHTML = [
        ['Total beds', all.length],
        ['Vacant', v],
        ['Occupied', o],
        ['Reserved', z]
    ].map(([a, b]) => `
        <div class="metric">
            <span>${a}</span>
            <strong>${b}</strong>
        </div>
    `).join('');

    // Room Summary Table
    document.getElementById('summaryRows').innerHTML =
        state.rooms.map(r => {
            let c = counts(r);

            return `
                <tr>
                    <td><b>Room ${r.number}</b></td>
                    <td>${r.gender}</td>
                    <td>${r.beds.length}</td>
                    <td>${c.vacant}</td>
                    <td>${c.occupied}</td>
                    <td>${c.reserved}</td>
                </tr>
            `;
        }).join('');

    // Room and Bed Management
    document.getElementById('roomEditors').innerHTML =
        state.rooms.map(r => `
            <div style="padding:13px 0;border-bottom:1px solid var(--line)">

                <div style="
                    display:flex;
                    justify-content:space-between;
                    align-items:center;
                    margin-bottom:9px;
                ">
                    <b>
                        Room ${r.number}
                        <span class="tag ${r.gender.toLowerCase()}">
                            ${r.gender}
                        </span>
                    </b>

                    <span class="muted" style="font-size:11px">
                        ${r.beds.length} beds
                    </span>
                </div>

                <div class="bed-admin">
                    ${r.beds.map(b => `
                        <div class="bed-edit">
                            <b>Bed ${b.number}</b>

                            <select
                                aria-label="Room ${r.number} bed ${b.number} status"
                                onchange="updateBed(${r.number},${b.number},this.value)"
                            >
                                <option ${b.status === 'Vacant' ? 'selected' : ''}>
                                    Vacant
                                </option>

                                <option ${b.status === 'Occupied' ? 'selected' : ''}>
                                    Occupied
                                </option>

                                <option ${b.status === 'Reserved' ? 'selected' : ''}>
                                    Reserved
                                </option>
                            </select>
                        </div>
                    `).join('')}
                </div>
            </div>
        `).join('');

    // Inquiry Count
    document.getElementById('inquiryCount').textContent =
        `(${state.inquiries.length})`;

    // Guest Inquiry List
    document.getElementById('inquiryList').innerHTML =
        state.inquiries.length
            ? state.inquiries.map(i => `
                <div class="inquiry-card">

                    <div style="
                        display:flex;
                        justify-content:space-between;
                        gap:10px;
                    ">
                        <b>${escapeHtml(i.name)}</b>

                        <span
                            class="tag"
                            style="
                                background:${i.status === 'New' ? '#fff2d9' : '#e7f2eb'};
                                color:${i.status === 'New' ? '#986d1e' : '#26734a'};
                            "
                        >
                            ${i.status}
                        </span>
                    </div>

                    <p>
                        Room ${i.room} · Bed ${i.bed} ·
                        ${escapeHtml(i.phone)}
                    </p>

                    <p>
                        ${escapeHtml(i.message || 'No additional message')}
                    </p>

                    <p>${escapeHtml(i.date)}</p>

                    <div style="display:flex;gap:7px;margin-top:9px">
                        <button
                            class="btn small"
                            onclick="updateInquiry(${i.id},'Contacted')"
                        >
                            Mark contacted
                        </button>

                        <button
                            class="btn small danger"
                            onclick="deleteInquiry(${i.id})"
                        >
                            Delete
                        </button>
                    </div>

                </div>
            `).join('')
            : `
                <div class="empty">
                    No inquiries yet. Guest inquiries will appear here.
                </div>
            `;
}


// =========================================
// BED AVAILABILITY UPDATES
// =========================================

// Update Bed Status
function updateBed(n, b, status) {
    let r = state.rooms.find(x => x.number === n);

    r.beds.find(x => x.number === b).status = status;

    save();

    toast(`Room ${n}, Bed ${b} updated to ${status}.`);
}


// =========================================
// GUEST INQUIRY MANAGEMENT
// =========================================

// Update Inquiry Status
function updateInquiry(id, status) {
    let i = state.inquiries.find(x => x.id === id);

    if (i) {
        i.status = status;
    }

    save();

    toast('Inquiry updated.');
}

// Delete Inquiry
function deleteInquiry(id) {
    if (!confirm('Delete this inquiry?')) return;

    state.inquiries = state.inquiries.filter(
        x => x.id !== id
    );

    save();

    toast('Inquiry deleted.');
}


// =========================================
// SECURITY AND DATA HANDLING
// =========================================

// Escape HTML to Prevent HTML Injection
function escapeHtml(s) {
    return String(s).replace(/[&<>"']/g, c => ({
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;',
        "'": '&#39;'
    }[c]));
}


// =========================================
// STORAGE SYNCHRONIZATION
// =========================================

// Listen for Changes in Other Browser Tabs
window.addEventListener('storage', e => {
    if (e.key === KEY) {
        state = loadState();

        renderRooms();

        if (isAdmin) {
            renderAdmin();
        }
    }
});


// =========================================
// INITIALIZATION
// =========================================

// Handle Guest Inquiry Form Submission
document.getElementById('inquiryForm')
    .addEventListener('submit', submitInquiry);

// Display Initial Room Listings
renderRooms();
