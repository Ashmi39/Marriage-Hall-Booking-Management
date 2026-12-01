
/* Marriage Hall Booking: shared helpers + one small controller per page */
const API = '/api/v1/hallbookings';
const $ = (s, r = document) => r.querySelector(s);

/* ---------- API ---------- */
async function api(path = '', opts = {}) {
  const res = await fetch(API + path, {
    headers: { 'Content-Type': 'application/json' },
    ...opts
  });

  if (res.status === 204) return null;

  let data = null;
  try {
    data = await res.json();
  } catch (_) {}

  if (!res.ok) {
    const err = new Error(
      (data && data.message) || `Request failed (${res.status})`
    );
    err.status = res.status;
    err.fields = (data && data.errors) || {};
    throw err;
  }

  return data;
}

const report = (name, params) =>
  api(`/reports/${name}?` + new URLSearchParams(params));

/* ---------- Formatting ---------- */
const esc = v =>
  String(v ?? '').replace(/[&<>"']/g, c => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;'
  }[c]));

const money = n =>
  '₹' + Number(n).toLocaleString('en-IN', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  });

const fmtDate = s => {
  if (!s) return '';
  const [y, m, d] = s.split('-').map(Number);
  return new Date(y, m - 1, d).toLocaleDateString('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric'
  });
};

const statusBadge = s =>
  `<span class="status status-${esc(String(s).toLowerCase())}">${esc(s)}</span>`;

const idPill = id => `<span class="id-pill">#${esc(id)}</span>`;

const todayISO = (offsetDays = 0) => {
  const d = new Date();
  d.setDate(d.getDate() + offsetDays);

  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
};

const qs = new URLSearchParams(location.search);

/* ---------- Hall names ---------- */
const HALL_NAMES = [
  'Sunrise Convention Hall',
  'Royal Wedding Mahal',
  'Maharaja Marriage Hall',
  'Golden Crown Convention Centre',
  'Sai Grand Hall',
  'Sri Lakshmi Mahal',
  'Royal Garden Function Hall',
  'Green Valley Convention Hall',
  'Crystal Palace Wedding Hall',
  'Shree Durga Mahal',
  'Diamond Grand Convention Hall',
  'Anugraha Marriage Hall',
  'Sagar Celebration Hall',
  'Vasantha Mahal',
  'Sunshine Convention Centre',
  'Silver Oak Wedding Hall',
  'Krishna Grand Mahal',
  'Paradise Function Hall',
  'Blue Diamond Convention Centre',
  'Sri Ganesh Wedding Mahal'
];

/* ---------- Alerts ---------- */
function showAlert(host, type, html) {
  host.innerHTML = `
    <div class="alert alert-${type} alert-dismissible fade show" role="alert">
      ${html}
      <button type="button" class="btn-close"
        data-bs-dismiss="alert" aria-label="Close"></button>
    </div>`;

  host.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}

/* ---------- Navbar ---------- */
function renderNav(active) {
  const links = [
    ['index.html', 'home', 'Dashboard'],
    ['bookings.html', 'bookings', 'All bookings'],
    ['add-booking.html', 'add', 'New booking'],
    ['reports.html', 'reports', 'Reports']
  ];

  $('#app-nav').innerHTML = `
    <nav class="site-nav navbar navbar-expand-md">
      <div class="container">
        <a class="brand navbar-brand" href="index.html">
          Marriage Hall Booking Management
        </a>

        <button class="navbar-toggler" type="button"
          data-bs-toggle="collapse" data-bs-target="#navMenu"
          aria-label="Toggle navigation">
          <span class="navbar-toggler-icon"></span>
        </button>

        <div class="collapse navbar-collapse" id="navMenu">
          <ul class="navbar-nav ms-auto gap-1">
            ${links.map(([href, key, label]) => `
              <li class="nav-item">
                <a class="nav-link ${key === active ? 'active' : ''}"
                   href="${href}">${label}</a>
              </li>
            `).join('')}
          </ul>
        </div>
      </div>
    </nav>`;
}

/* ---------- Table + delete confirmation ---------- */
function bookingRows(list) {
  if (!list.length) {
    return `<tr><td colspan="8" class="empty">No bookings found.</td></tr>`;
  }

  return list.map(b => `
    <tr>
      <td>${idPill(b.bookingId)}</td>
      <td>${esc(b.customerName)}</td>
      <td>${esc(b.hallName)}</td>
      <td>${fmtDate(b.eventDate)}</td>
      <td class="num">${esc(b.hallCapacity)}</td>
      <td class="num">${money(b.rentAmount)}</td>
      <td>${statusBadge(b.bookingStatus)}</td>
      <td class="text-nowrap">
        <a class="btn btn-sm btn-outline-primary"
           href="view-booking.html?id=${b.bookingId}">View</a>

        <a class="btn btn-sm btn-outline-primary"
           href="edit-booking.html?id=${b.bookingId}">Edit</a>

        <button class="btn btn-sm btn-outline-danger"
          data-delete="${b.bookingId}"
          data-name="${esc(b.customerName)}">Cancel</button>
      </td>
    </tr>
  `).join('');
}

const TABLE_HEAD = `
  <thead>
    <tr>
      <th>ID</th>
      <th>Customer</th>
      <th>Hall</th>
      <th>Event date</th>
      <th class="num">Capacity</th>
      <th class="num">Rent</th>
      <th>Status</th>
      <th>Actions</th>
    </tr>
  </thead>`;

function confirmDelete(id, name) {
  return new Promise(resolve => {
    const wrap = document.createElement('div');

    wrap.innerHTML = `
      <div class="modal fade" tabindex="-1">
        <div class="modal-dialog modal-dialog-centered">
          <div class="modal-content">
            <div class="modal-header">
              <h2 class="modal-title fs-5">
                Delete booking #${esc(id)}?
              </h2>
              <button class="btn-close" data-bs-dismiss="modal"
                aria-label="Close"></button>
            </div>

            <div class="modal-body">
              This permanently removes the booking for
              <strong>${esc(name)}</strong>.
              To keep a record, edit it and set the status to
              CANCELLED instead.
            </div>

            <div class="modal-footer">
              <button class="btn btn-light" data-bs-dismiss="modal">
                Keep booking
              </button>
              <button class="btn btn-danger" id="yes">
                Delete booking
              </button>
            </div>
          </div>
        </div>
      </div>`;

    document.body.appendChild(wrap);

    const el = wrap.firstElementChild;
    const modal = new bootstrap.Modal(el);
    let answered = false;

    $('#yes', el).onclick = () => {
      answered = true;
      modal.hide();
    };

    el.addEventListener('hidden.bs.modal', () => {
      wrap.remove();
      resolve(answered);
    });

    modal.show();
  });
}

async function handleDeleteClick(e, onDone, alertHost) {
  const btn = e.target.closest('[data-delete]');
  if (!btn) return;

  if (!(await confirmDelete(btn.dataset.delete, btn.dataset.name))) {
    return;
  }

  try {
    await api('/' + btn.dataset.delete, { method: 'DELETE' });
    onDone(btn.dataset.delete);
  } catch (err) {
    showAlert(alertHost, 'danger', esc(err.message));
  }
}

/* ---------- Page: dashboard ---------- */
async function pageHome() {
  const alerts = $('#alerts');

  try {
    const list = await api();
    const count = s =>
      list.filter(b => b.bookingStatus === s).length;

    $('#stats').innerHTML = [
      ['Total bookings', list.length, ''],
      ['Confirmed', count('CONFIRMED'), 'jade'],
      ['Pending', count('PENDING'), 'amber'],
      ['Cancelled', count('CANCELLED'), 'rose']
    ].map(([l, n, c]) => `
      <div class="col-6 col-lg-3">
        <div class="stat ${c}">
          <div class="n">${n}</div>
          <div>${l}</div>
        </div>
      </div>
    `).join('');

    const today = todayISO();

    const upcoming = list
      .filter(b => b.eventDate >= today &&
        b.bookingStatus !== 'CANCELLED')
      .sort((a, b) => a.eventDate.localeCompare(b.eventDate))
      .slice(0, 5);

    $('#upcoming').innerHTML =
      TABLE_HEAD + `<tbody>${bookingRows(upcoming)}</tbody>`;

    $('#upcoming').onclick = e =>
      handleDeleteClick(e, pageHome, alerts);

  } catch (err) {
    showAlert(
      alerts,
      'danger',
      'Could not load bookings: ' + esc(err.message)
    );
  }
}

/* ---------- Page: all bookings ---------- */
async function pageList() {
  const alerts = $('#alerts');
  const body = $('#rows');
  let all = [];

  const draw = () => {
    const q = $('#search').value.trim().toLowerCase();

    const list = q
      ? all.filter(b =>
          [b.bookingId, b.customerName, b.hallName]
            .join(' ')
            .toLowerCase()
            .includes(q))
      : all;

    body.innerHTML = bookingRows(list);
    $('#count').textContent =
      `${list.length} of ${all.length} bookings`;
  };

  const load = async () => {
    try {
      all = await api();
      draw();
    } catch (err) {
      showAlert(
        alerts,
        'danger',
        'Could not load bookings: ' + esc(err.message)
      );
    }
  };

  if (qs.get('msg') === 'deleted') {
    showAlert(
      alerts,
      'success',
      `Booking #${esc(qs.get('id'))} was deleted.`
    );
  }

  $('#search').addEventListener('input', draw);

  body.addEventListener('click', e =>
    handleDeleteClick(e, id => {
      showAlert(
        alerts,
        'success',
        `Booking #${esc(id)} was deleted.`
      );
      load();
    }, alerts)
  );

  load();
}

/* ---------- Pages: add / edit form ---------- */
function formHtml(mode) {
  const hallOptions = HALL_NAMES.map(name =>
    `<option value="${esc(name)}">${esc(name)}</option>`
  ).join('');

  return `
    <form id="bookingForm" novalidate class="row g-3">

      <div class="col-12 d-flex align-items-center gap-3 flex-wrap">
        <div class="id-stub ${mode === 'add' ? 'pending' : ''}"
             aria-live="polite">
          <small>Booking ID</small>
          <strong id="idShown">
            ${mode === 'add' ? 'Assigned on save' : '…'}
          </strong>
        </div>
      </div>

      <div class="col-md-6">
        <label class="form-label" for="customerName">
          Customer name
        </label>
        <input class="form-control" id="customerName"
          name="customerName" maxlength="100" required>
        <div class="invalid-feedback">
          Enter the customer's name.
        </div>
      </div>

      <div class="col-md-6">
        <label class="form-label" for="hallName">
          Hall name
        </label>

        <select class="form-select" id="hallName"
          name="hallName" required>
          <option value="">-- Select Hall Name --</option>
          ${hallOptions}
        </select>

        <div class="invalid-feedback">
          Please select a hall name.
        </div>
      </div>

      <div class="col-md-6">
        <label class="form-label" for="eventDate">
          Event date
        </label>
        <input type="date" class="form-control"
          id="eventDate" name="eventDate"
          ${mode === 'add' ? `min="${todayISO(1)}"` : ''}
          required>
        <div class="invalid-feedback">
          ${mode === 'add' ? 'Pick a future date.' : 'Pick an event date.'}
        </div>
      </div>

      <div class="col-md-6">
        <label class="form-label" for="hallCapacity">
          Hall capacity (guests)
        </label>
        <input type="number" class="form-control"
          id="hallCapacity" name="hallCapacity"
          min="51" step="1" required>
        <div class="invalid-feedback">
          Capacity must be more than 50.
        </div>
      </div>

      <div class="col-md-6">
        <label class="form-label" for="rentAmount">
          Rent amount (₹)
        </label>
        <input type="number" class="form-control"
          id="rentAmount" name="rentAmount"
          min="0.01" step="0.01" required>
        <div class="invalid-feedback">
          Rent must be greater than 0.
        </div>
      </div>

      <div class="col-md-6">
        <label class="form-label" for="bookingStatus">
          Booking status
        </label>
        <select class="form-select" id="bookingStatus"
          name="bookingStatus" required>
          <option value="PENDING">PENDING</option>
          <option value="CONFIRMED">CONFIRMED</option>
          <option value="CANCELLED">CANCELLED</option>
        </select>
      </div>

      <div class="col-12 d-flex gap-2 pt-2">
        <button class="btn btn-gold px-4" type="submit"
          id="saveBtn">
          ${mode === 'add' ? 'Save booking' : 'Save changes'}
        </button>

        <a class="btn btn-light"
          href="${mode === 'add' ? 'bookings.html' : 'view-booking.html?id=' + esc(qs.get('id'))}">
          Discard
        </a>
      </div>

    </form>`;
}

async function pageForm(mode) {
  const alerts = $('#alerts');
  $('#formHost').innerHTML = formHtml(mode);

  const form = $('#bookingForm');
  const id = qs.get('id');

  const fields = [
    'customerName',
    'hallName',
    'eventDate',
    'hallCapacity',
    'rentAmount',
    'bookingStatus'
  ];

  if (mode === 'add') {
    try {
      const { nextId } = await api('/next-id');
      const stub = $('.id-stub');
      stub.classList.remove('pending');
      $('#idShown').textContent = '#' + nextId;
    } catch (_) {}
  }

  if (mode === 'edit') {
    if (!id) {
      return showAlert(
        alerts,
        'danger',
        'No booking ID given. Open a booking from the <a href="bookings.html">bookings list</a>.'
      );
    }

    try {
      const b = await api('/' + id);

      $('#idShown').textContent = '#' + b.bookingId;

      // Keep an existing hall name selectable even if it is
      // not currently included in the 20 sample hall names.
      const hallSelect = form.hallName;

      if (
        b.hallName &&
        !Array.from(hallSelect.options).some(
          option => option.value === b.hallName
        )
      ) {
        const oldOption = new Option(b.hallName, b.hallName);
        hallSelect.add(oldOption);
      }

      fields.forEach(f => {
        form[f].value = b[f];
      });

    } catch (err) {
      form.classList.add('d-none');
      return showAlert(alerts, 'danger', esc(err.message));
    }
  }

  form.addEventListener('submit', async e => {
    e.preventDefault();

    form.classList.add('was-validated');

    if (!form.checkValidity()) return;

    const payload = Object.fromEntries(
      fields.map(f => [f, form[f].value.trim()])
    );

    payload.hallCapacity = Number(payload.hallCapacity);
    payload.rentAmount = Number(payload.rentAmount);

    const btn = $('#saveBtn');
    btn.disabled = true;

    try {
      const saved = mode === 'add'
        ? await api('', {
            method: 'POST',
            body: JSON.stringify(payload)
          })
        : await api('/' + id, {
            method: 'PUT',
            body: JSON.stringify(payload)
          });

      location.href =
        `view-booking.html?id=${saved.bookingId}&msg=${mode === 'add' ? 'created' : 'updated'}`;

    } catch (err) {
      const detail = Object.values(err.fields || {})
        .map(m => `<li>${esc(m)}</li>`)
        .join('');

      showAlert(
        alerts,
        'danger',
        `<strong>${esc(err.message)}</strong>${detail ? `<ul class="mb-0 mt-1">${detail}</ul>` : ''}`
      );

      btn.disabled = false;
    }
  });
}

/* ---------- Page: view booking ---------- */
async function pageView() {
  const alerts = $('#alerts');
  const id = qs.get('id');

  if (!id) {
    return showAlert(
      alerts,
      'danger',
      'No booking ID given. Open a booking from the <a href="bookings.html">bookings list</a>.'
    );
  }

  try {
    const b = await api('/' + id);
    const msg = qs.get('msg');

    if (msg === 'created') {
      showAlert(
        alerts,
        'success',
        `<strong>Booking saved.</strong> Your booking ID is <strong>#${esc(b.bookingId)}</strong>. Note it down for future reference.`
      );
    }

    if (msg === 'updated') {
      showAlert(
        alerts,
        'success',
        `Booking <strong>#${esc(b.bookingId)}</strong> was updated.`
      );
    }

    $('#details').innerHTML = `
      <div class="d-flex flex-wrap gap-4 align-items-start">
        <div class="id-stub">
          <small>Booking ID</small>
          <strong>#${esc(b.bookingId)}</strong>
        </div>

        <dl class="details flex-grow-1">
          <dt>Customer</dt>
          <dd>${esc(b.customerName)}</dd>

          <dt>Hall</dt>
          <dd>${esc(b.hallName)}</dd>

          <dt>Event date</dt>
          <dd>${fmtDate(b.eventDate)}</dd>

          <dt>Capacity</dt>
          <dd>${esc(b.hallCapacity)} guests</dd>

          <dt>Rent</dt>
          <dd>${money(b.rentAmount)}</dd>

          <dt>Status</dt>
          <dd>${statusBadge(b.bookingStatus)}</dd>
        </dl>
      </div>

      <div class="d-flex flex-wrap gap-2 mt-4">
        <a class="btn btn-primary"
          href="edit-booking.html?id=${b.bookingId}">
          Edit booking
        </a>

        <button class="btn btn-outline-danger"
          data-delete="${b.bookingId}"
          data-name="${esc(b.customerName)}">
          Delete booking
        </button>

        <a class="btn btn-light" href="bookings.html">
          All bookings
        </a>

        <a class="btn btn-gold ms-md-auto" href="add-booking.html">
          Add another booking
        </a>
      </div>`;

    $('#details').addEventListener('click', e =>
      handleDeleteClick(
        e,
        did => {
          location.href = `bookings.html?msg=deleted&id=${did}`;
        },
        alerts
      )
    );

  } catch (err) {
    showAlert(alerts, 'danger', esc(err.message));
  }
}

/* ---------- Page: reports ---------- */
function pageReports() {
  const alerts = $('#alerts');
  const out = $('#results');
  const title = $('#resultTitle');

  const run = async (label, name, params) => {
    try {
      const list = await report(name, params);

      title.textContent =
        `${label}: ${list.length} booking${list.length === 1 ? '' : 's'}`;

      out.innerHTML =
        TABLE_HEAD + `<tbody>${bookingRows(list)}</tbody>`;

      alerts.innerHTML = '';

    } catch (err) {
      showAlert(alerts, 'danger', esc(err.message));
    }
  };

  const bind = (formId, fn) => {
    $(formId).addEventListener('submit', e => {
      e.preventDefault();

      if (e.target.checkValidity()) {
        fn(e.target);
      }

      e.target.classList.add('was-validated');
    });
  };

  bind('#fDates', f =>
    run(
      'Event dates ' + fmtDate(f.start.value) + ' to ' + fmtDate(f.end.value),
      'dates',
      { start: f.start.value, end: f.end.value }
    )
  );

  bind('#fCapacity', f =>
    run(
      'Capacity of ' + f.minCapacity.value + ' or more',
      'capacity',
      { minCapacity: f.minCapacity.value }
    )
  );

  bind('#fStatus', f =>
    run(
      'Status ' + f.status.value,
      'status',
      { status: f.status.value }
    )
  );

  out.addEventListener('click', e =>
    handleDeleteClick(
      e,
      () => {
        showAlert(
          alerts,
          'success',
          'Booking deleted. Run the report again to refresh.'
        );
      },
      alerts
    )
  );
}

/* ---------- Boot ---------- */
document.addEventListener('DOMContentLoaded', () => {
  const page = document.body.dataset.page;

  renderNav({
    home: 'home',
    list: 'bookings',
    add: 'add',
    edit: 'bookings',
    view: 'bookings',
    reports: 'reports'
  }[page]);

  ({
    home: pageHome,
    list: pageList,
    add: () => pageForm('add'),
    edit: () => pageForm('edit'),
    view: pageView,
    reports: pageReports
  }[page])();
});
