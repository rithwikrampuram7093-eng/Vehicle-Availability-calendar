import { Vehicle, Booking } from '../types';

export function generateStandaloneHtml(initialVehicles: Vehicle[], initialBookings: Booking[]): string {
  return `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Vehicle Availability Calendar - Student Project</title>
    <!-- Fonts -->
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&family=JetBrains+Mono:wght@400;500&display=swap" rel="stylesheet">
    <!-- Tailwind CSS CDN -->
    <script src="https://cdn.tailwindcss.com"></script>
    <script>
        tailwind.config = {
            theme: {
                extend: {
                    fontFamily: {
                        sans: ['Inter', 'sans-serif'],
                        mono: ['JetBrains Mono', 'monospace'],
                    }
                }
            }
        }
    </script>
    <style>
        body {
            background-color: #f8fafc;
            font-family: 'Inter', sans-serif;
        }
        /* Custom scrollbar for timeline grid */
        .custom-scrollbar::-webkit-scrollbar {
            height: 6px;
            width: 6px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
            background: #f1f5f9;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
            background: #cbd5e1;
            border-radius: 3px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
            background: #94a3b8;
        }
    </style>
</head>
<body class="text-slate-800 min-h-screen">

    <div class="max-w-7xl mx-auto px-4 py-8">
        <!-- Header -->
        <header class="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8 bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
            <div>
                <div class="flex items-center gap-3">
                    <span class="p-2 bg-blue-50 text-blue-600 rounded-lg">
                        <svg class="w-6 h-6" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                        </svg>
                    </span>
                    <h1 class="text-2xl font-bold text-slate-900 tracking-tight">Fleet Scheduler</h1>
                </div>
                <p class="text-xs text-slate-500 mt-1 font-mono">Student Implementation &bull; Standalone HTML and CSS Package</p>
            </div>
            <div class="flex items-center gap-3">
                <span class="text-xs text-slate-400 font-mono px-3 py-1 bg-slate-50 rounded-full border border-slate-100">Active Database: localStorage</span>
                <button onclick="resetData()" class="px-3 py-1.5 text-xs text-rose-600 bg-rose-50 hover:bg-rose-100 rounded-lg font-medium transition cursor-pointer">
                    Reset Sample Data
                </button>
            </div>
        </header>

        <!-- Stats Section -->
        <div class="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8" id="statsContainer">
            <!-- Dynamic stats inject here -->
        </div>

        <!-- Main Workspace -->
        <div class="grid grid-cols-1 lg:grid-cols-3 gap-8">
            
            <!-- Left Side controls and forms -->
            <div class="space-y-6">
                
                <!-- Quick Calendar Navigation -->
                <div class="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
                    <h2 class="text-lg font-semibold text-slate-900 mb-4 flex items-center gap-2">
                        <span>🗓️</span> Select Date
                    </h2>
                    <input type="date" id="selectedDate" onchange="setDate(this.value)" class="w-full px-4 py-2 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition font-medium text-slate-700">
                    
                    <!-- Quick Presets -->
                    <div class="grid grid-cols-3 gap-2 mt-3 text-xs">
                        <button onclick="setRelativeDate(-1)" class="py-1.5 bg-slate-50 hover:bg-slate-100 rounded-lg text-slate-600 text-center font-medium transition cursor-pointer">Yesterday</button>
                        <button onclick="setRelativeDate(0)" class="py-1.5 bg-blue-50 hover:bg-blue-100 text-blue-600 rounded-lg text-center font-medium transition cursor-pointer">Today</button>
                        <button onclick="setRelativeDate(1)" class="py-1.5 bg-slate-50 hover:bg-slate-100 rounded-lg text-slate-600 text-center font-medium transition cursor-pointer">Tomorrow</button>
                    </div>
                </div>

                <!-- Add Reservation/Maintenance Form -->
                <div class="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
                    <h2 class="text-lg font-semibold text-slate-900 mb-4 flex items-center gap-2">
                        <span>📝</span> Create Entry
                    </h2>
                    
                    <div id="bookingAlert" class="hidden mb-4 p-3 bg-rose-50 text-rose-700 border border-rose-100 rounded-xl text-xs space-y-1">
                        <p class="font-semibold" id="bookingAlertTitle"></p>
                        <p id="bookingAlertDesc"></p>
                    </div>

                    <form id="bookingForm" onsubmit="submitBooking(event)" class="space-y-4">
                        <div>
                            <label class="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1">Target Vehicle</label>
                            <select id="formVehicleId" required class="w-full px-3 py-2 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 text-sm">
                                <!-- Vehicles inject here -->
                            </select>
                        </div>

                        <div>
                            <label class="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1">Type of Entry</label>
                            <div class="grid grid-cols-2 gap-2">
                                <label class="flex items-center justify-center p-2 rounded-xl border border-slate-200 cursor-pointer bg-slate-50 hover:bg-slate-100 transition input-radio-label-1">
                                    <input type="radio" name="entryType" value="booking" checked onchange="toggleFormType('booking')" class="mr-2 accent-blue-600">
                                    <span class="text-xs font-medium">Reservation</span>
                                </label>
                                <label class="flex items-center justify-center p-2 rounded-xl border border-slate-200 cursor-pointer bg-slate-50 hover:bg-slate-100 transition input-radio-label-2">
                                    <input type="radio" name="entryType" value="maintenance" onchange="toggleFormType('maintenance')" class="mr-2 accent-amber-600">
                                    <span class="text-xs font-medium">Maintenance</span>
                                </label>
                            </div>
                        </div>

                        <div>
                            <label id="driverLabel" class="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1">Driver / Staff Member</label>
                            <input type="text" id="formDriverName" required placeholder="e.g. Sarah Connor" class="w-full px-3 py-2 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 text-sm">
                        </div>

                        <div>
                            <label id="purposeLabel" class="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1">Purpose / Task Description</label>
                            <input type="text" id="formPurpose" required placeholder="e.g. Deliver supplies to West Lab" class="w-full px-3 py-2 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 text-sm">
                        </div>

                        <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            <div>
                                <label class="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1">Start Time</label>
                                <input type="datetime-local" id="formStartDate" required class="w-full px-2 py-1.5 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 text-xs text-slate-600">
                            </div>
                            <div>
                                <label class="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1">End Time</label>
                                <input type="datetime-local" id="formEndDate" required class="w-full px-2 py-1.5 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 text-xs text-slate-600">
                            </div>
                        </div>

                        <div>
                            <label class="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1">Optional Notes</label>
                            <textarea id="formNotes" placeholder="Additional details..." rows="2" class="w-full px-3 py-2 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 text-sm"></textarea>
                        </div>

                        <button type="submit" class="w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-2.5 px-4 rounded-xl shadow-sm transition active:scale-[0.98] cursor-pointer text-sm">
                            Add Scheduled Block
                        </button>
                    </form>
                </div>

                <!-- Add Vehicle Form -->
                <div class="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
                    <h2 class="text-lg font-semibold text-slate-900 mb-4 flex items-center gap-2">
                        <span>🚗</span> Add Vehicle to Fleet
                    </h2>
                    <form onsubmit="submitVehicle(event)" class="space-y-4">
                        <div class="grid grid-cols-2 gap-2">
                            <div>
                                <label class="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1">Vehicle Name</label>
                                <input type="text" id="vName" required placeholder="Subaru Outback" class="w-full px-3 py-2 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 text-xs">
                            </div>
                            <div>
                                <label class="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1">Plate Number</label>
                                <input type="text" id="vPlate" required placeholder="OR-40F1" class="w-full px-3 py-2 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 text-xs">
                            </div>
                        </div>

                        <div class="grid grid-cols-2 gap-2">
                            <div>
                                <label class="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1">Type</label>
                                <select id="vType" class="w-full px-3 py-2 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 text-xs">
                                    <option value="Sedan">Sedan</option>
                                    <option value="SUV">SUV</option>
                                    <option value="Truck">Truck</option>
                                    <option value="Electric">Electric</option>
                                    <option value="Van">Van</option>
                                </select>
                            </div>
                            <div>
                                <label class="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1">Badge Color</label>
                                <div class="flex items-center gap-2 mt-1">
                                    <input type="color" id="vColor" value="#3b82f6" class="w-8 h-8 rounded border-none cursor-pointer">
                                    <span class="text-xs text-slate-500 font-mono">Hex Tone</span>
                                </div>
                            </div>
                        </div>

                        <button type="submit" class="w-full bg-slate-800 hover:bg-slate-900 text-white font-medium py-2 px-4 rounded-xl text-xs transition cursor-pointer">
                            Register Vehicle
                        </button>
                    </form>
                </div>

            </div>

            <!-- Right Side Visual displays and Scheduler -->
            <div class="lg:col-span-2 space-y-6">

                <!-- Dynamic Scheduler / Availability Heat timeline -->
                <div class="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
                    <div class="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
                        <div>
                            <h2 class="text-lg font-bold text-slate-900 flex items-center gap-2">
                                <span>⚡</span> Hourly Timeline Visualizer
                            </h2>
                            <p class="text-xs text-slate-500 mt-0.5" id="timelineSubtitle">Visual check for the selected day</p>
                        </div>
                        <div class="flex gap-2">
                            <span class="inline-flex items-center gap-1.5 px-2 py-1 bg-blue-50 text-blue-700 text-xs rounded-full font-medium">
                                <span class="w-2 h-2 rounded-full bg-blue-500"></span> Booked
                            </span>
                            <span class="inline-flex items-center gap-1.5 px-2 py-1 bg-amber-50 text-amber-700 text-xs rounded-full font-medium">
                                <span class="w-2 h-2 rounded-full bg-amber-500"></span> Maintenance
                            </span>
                        </div>
                    </div>

                    <!-- Filter buttons -->
                    <div class="flex flex-wrap gap-1.5 mb-6">
                        <button onclick="setFilter('all')" id="filterBtn-all" class="px-3 py-1 bg-slate-800 text-white text-xs font-semibold rounded-lg transition">All Vehicles</button>
                        <button onclick="setFilter('Sedan')" id="filterBtn-Sedan" class="px-3 py-1 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-medium rounded-lg transition">Sedans</button>
                        <button onclick="setFilter('SUV')" id="filterBtn-SUV" class="px-3 py-1 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-medium rounded-lg transition">SUVs</button>
                        <button onclick="setFilter('Truck')" id="filterBtn-Truck" class="px-3 py-1 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-medium rounded-lg transition">Trucks</button>
                        <button onclick="setFilter('Electric')" id="filterBtn-Electric" class="px-3 py-1 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-medium rounded-lg transition">Electric</button>
                        <button onclick="setFilter('Van')" id="filterBtn-Van" class="px-3 py-1 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-medium rounded-lg transition">Vans</button>
                    </div>

                    <!-- Timeline Board -->
                    <div class="overflow-x-auto custom-scrollbar border border-slate-100 rounded-xl">
                        <div class="min-w-[800px] divide-y divide-slate-100">
                            <!-- Timeline Header hours -->
                            <div class="flex bg-slate-50 text-slate-500 font-mono text-[10px] font-medium py-2.5">
                                <div class="w-1/4 px-4 flex items-center min-w-[180px]">Vehicle Lane</div>
                                <div class="w-3/4 grid grid-cols-12 gap-0.5 divide-x divide-slate-200 px-2">
                                    <div class="text-center">08:00</div>
                                    <div class="text-center">09:00</div>
                                    <div class="text-center">10:00</div>
                                    <div class="text-center">11:00</div>
                                    <div class="text-center">12:00</div>
                                    <div class="text-center">13:00</div>
                                    <div class="text-center">14:00</div>
                                    <div class="text-center">15:00</div>
                                    <div class="text-center">16:00</div>
                                    <div class="text-center">17:00</div>
                                    <div class="text-center">18:00</div>
                                    <div class="text-center">19:00</div>
                                </div>
                            </div>

                            <!-- Vehicle Lanes container -->
                            <div id="lanesContainer" class="divide-y divide-slate-100 bg-white">
                                <!-- Dynamic lanes inject here -->
                            </div>
                        </div>
                    </div>
                    <p class="text-[10px] text-slate-400 font-mono mt-3 text-right">Hours range: 8:00 AM - 8:00 PM (12-Hour Daily Viewframe)</p>
                </div>

                <!-- Comprehensive Booking Registry (List) -->
                <div class="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
                    <div class="flex justify-between items-center mb-4">
                        <div>
                            <h2 class="text-lg font-bold text-slate-900">
                                Upcoming & Active Blocks
                            </h2>
                            <p class="text-xs text-slate-500 mt-0.5">Chronological record of vehicle usage and workshop periods</p>
                        </div>
                        <span id="eventsCountBadge" class="px-2.5 py-1 bg-slate-100 text-slate-700 text-xs font-semibold font-mono rounded-lg">
                            0 Blocks
                        </span>
                    </div>

                    <!-- Entries List -->
                    <div class="space-y-3 max-h-[480px] overflow-y-auto custom-scrollbar pr-2" id="bookingsListContainer">
                        <!-- Dynamic list items inject here -->
                    </div>
                </div>

            </div>
        </div>
    </div>

    <!-- Scripting Context -->
    <script>
        // Sample State Keys
        const STORAGE_KEY_VEHICLES = 'fleet_v_calendar_vehicles';
        const STORAGE_KEY_BOOKINGS = 'fleet_v_calendar_bookings';

        // Base static datasets
        const defaultVehicles = ${JSON.stringify(initialVehicles)};
        const defaultBookings = ${JSON.stringify(initialBookings)};

        let vehicles = [];
        let bookings = [];
        let currentDateStr = "2026-05-29";
        let activeFilter = "all";

        // Initialize state
        function init() {
            const storedV = localStorage.getItem(STORAGE_KEY_VEHICLES);
            const storedB = localStorage.getItem(STORAGE_KEY_BOOKINGS);

            if (storedV) {
                vehicles = JSON.parse(storedV);
            } else {
                vehicles = [...defaultVehicles];
                localStorage.setItem(STORAGE_KEY_VEHICLES, JSON.stringify(vehicles));
            }

            if (storedB) {
                bookings = JSON.parse(storedB);
            } else {
                bookings = [...defaultBookings];
                localStorage.setItem(STORAGE_KEY_BOOKINGS, JSON.stringify(bookings));
            }

            // Set select date DOM node default value
            document.getElementById('selectedDate').value = currentDateStr;
            
            // Set default date input fields in the create form to matching day
            document.getElementById('formStartDate').value = currentDateStr + 'T09:00';
            document.getElementById('formEndDate').value = currentDateStr + 'T12:00';

            render();
        }

        function resetData() {
            if (confirm("Reset application to standard demo database stats? This overrides custom listings.")) {
                localStorage.removeItem(STORAGE_KEY_VEHICLES);
                localStorage.removeItem(STORAGE_KEY_BOOKINGS);
                vehicles = [...defaultVehicles];
                bookings = [...defaultBookings];
                currentDateStr = "2026-05-29";
                document.getElementById('selectedDate').value = currentDateStr;
                render();
            }
        }

        function setDate(val) {
            if (!val) return;
            currentDateStr = val;
            
            // Auto Update form defaults to match chosen day
            const defaultStart = currentDateStr + 'T09:00';
            const defaultEnd = currentDateStr + 'T12:00';
            document.getElementById('formStartDate').value = defaultStart;
            document.getElementById('formEndDate').value = defaultEnd;

            render();
        }

        function setRelativeDate(offset) {
            let base = new Date(currentDateStr + "T12:00:00");
            base.setDate(base.getDate() + offset);
            const formatted = base.toISOString().split('T')[0];
            document.getElementById('selectedDate').value = formatted;
            setDate(formatted);
        }

        function setFilter(type) {
            activeFilter = type;
            const filterTypes = ['all', 'Sedan', 'SUV', 'Truck', 'Electric', 'Van'];
            filterTypes.forEach(t => {
                const btn = document.getElementById('filterBtn-' + t);
                if (t === type) {
                    btn.className = "px-3 py-1 bg-slate-800 text-white text-xs font-semibold rounded-lg transition";
                } else {
                    btn.className = "px-3 py-1 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-medium rounded-lg transition";
                }
            });
            render();
        }

        function toggleFormType(type) {
            const isM = type === 'maintenance';
            document.getElementById('driverLabel').innerText = isM ? "Responsible Technician / Workshop" : "Driver / Staff Member";
            document.getElementById('purposeLabel').innerText = isM ? "Maintenance Description" : "Purpose / Task Description";
            
            const btn1 = document.querySelector('.input-radio-label-1');
            const btn2 = document.querySelector('.input-radio-label-2');
            
            if (isM) {
                btn2.classList.add('border-amber-500', 'bg-amber-50/50');
                btn1.classList.remove('border-blue-500', 'bg-blue-50/50');
            } else {
                btn1.classList.add('border-blue-500', 'bg-blue-50/50');
                btn2.classList.remove('border-amber-500', 'bg-amber-50/50');
            }
        }

        // Overlap Engine (Checks for double bookings)
        function checkDoubleBookingConflict(vehicleId, startStr, endStr, ignoreId = null) {
            const startMs = new Date(startStr).getTime();
            const endMs = new Date(endStr).getTime();

            if (isNaN(startMs) || isNaN(endMs) || startMs >= endMs) {
                return { conflict: true, reason: 'Invalid timeframe inputs' };
            }

            for (const b of bookings) {
                if (b.id === ignoreId) continue;
                if (b.vehicleId !== vehicleId) continue;

                const bStart = new Date(b.startDate).getTime();
                const bEnd = new Date(b.endDate).getTime();

                // Collision criteria: (StartA < EndB) AND (EndA > StartB)
                if (startMs < bEnd && endMs > bStart) {
                    return {
                        conflict: true,
                        reason: 'Schedule Overlap',
                        detail: \`Conflicting block for \${b.driverName} (\${b.type === 'maintenance' ? '🔧 Maintenance' : '🚗 Res' }) in effect from \${formatDisplayTime(b.startDate)} to \${formatDisplayTime(b.endDate)}.\`
                    };
                }
            }
            return { conflict: false };
        }

        function formatDisplayTime(dateTimeStr) {
            const dt = new Date(dateTimeStr);
            if (isNaN(dt.getTime())) return dateTimeStr;
            return dt.toLocaleDateString() + ' ' + dt.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
        }

        // Create booking submission
        function submitBooking(ev) {
            ev.preventDefault();
            
            const alertBox = document.getElementById('bookingAlert');
            alertBox.classList.add('hidden');

            const vehicleId = document.getElementById('formVehicleId').value;
            const type = document.querySelector('input[name="entryType"]:checked').value;
            const driverName = document.getElementById('formDriverName').value.trim();
            const purpose = document.getElementById('formPurpose').value.trim();
            const startDate = document.getElementById('formStartDate').value;
            const endDate = document.getElementById('formEndDate').value;
            const notes = document.getElementById('formNotes').value.trim();

            if (!vehicleId || !driverName || !purpose || !startDate || !endDate) {
                alert("Please fill all mandatory schedule requirements.");
                return;
            }

            // Conflict verify
            const validation = checkDoubleBookingConflict(vehicleId, startDate, endDate);
            if (validation.conflict) {
                document.getElementById('bookingAlertTitle').innerText = validation.reason;
                document.getElementById('bookingAlertDesc').innerText = validation.detail || "Invalid duration or collision event spotted.";
                alertBox.classList.remove('hidden');
                // Scroll up slightly to form
                alertBox.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
                return;
            }

            // Create record
            const newB = {
                id: 'eb_' + Date.now().toString(),
                vehicleId,
                driverName,
                purpose,
                startDate,
                endDate,
                type,
                notes
            };

            bookings.push(newB);
            localStorage.setItem(STORAGE_KEY_BOOKINGS, JSON.stringify(bookings));

            // Clean inputs
            document.getElementById('formDriverName').value = '';
            document.getElementById('formPurpose').value = '';
            document.getElementById('formNotes').value = '';

            render();
            alert("Schedule block registered successfully under zero-conflict rules!");
        }

        // Add Vehicle submission
        function submitVehicle(ev) {
            ev.preventDefault();
            const name = document.getElementById('vName').value.trim();
            const plate = document.getElementById('vPlate').value.trim().toUpperCase();
            const type = document.getElementById('vType').value;
            const color = document.getElementById('vColor').value;

            if (!name || !plate) {
                alert("Please add model name and legal plates.");
                return;
            }

            const newV = {
                id: 'v_' + Date.now().toString(),
                name,
                type,
                plateNumber: plate,
                color
            };

            vehicles.push(newV);
            localStorage.setItem(STORAGE_KEY_VEHICLES, JSON.stringify(vehicles));

            // Clear inputs
            document.getElementById('vName').value = '';
            document.getElementById('vPlate').value = '';

            render();
            alert(\`\${name} successfully registered into active fleet.\`);
        }

        function deleteBooking(id) {
            if (confirm("Delete this scheduled block? This releases the vehicle booking window.")) {
                bookings = bookings.filter(b => b.id !== id);
                localStorage.setItem(STORAGE_KEY_BOOKINGS, JSON.stringify(bookings));
                render();
            }
        }

        function render() {
            // Update active subtitle label
            const displayDate = new Date(currentDateStr + "T12:00:00").toLocaleDateString('en-US', {
                weekday: 'long', year: 'numeric', month: 'long', day: 'numeric'
            });
            document.getElementById('timelineSubtitle').innerText = "Visual timeline mapping out: " + displayDate;

            // Render stats counters
            renderStats();

            // Render selectors
            renderVehicleSelectors();

            // Render Timeline scheduler grid
            renderTimelineGrid();

            // Render bookings chronic ledger list
            renderBookingsLedger();
        }

        function renderStats() {
            const statsContainer = document.getElementById('statsContainer');
            
            // Compute simple real-time states
            const totalF = vehicles.length;
            
            // Bookings that touch today
            const todayStart = new Date(currentDateStr + "T00:00:00").getTime();
            const todayEnd = new Date(currentDateStr + "T23:59:59").getTime();
            
            let todayBookedCount = 0;
            let todayMaintenanceCount = 0;

            bookings.forEach(b => {
                const bStart = new Date(b.startDate).getTime();
                const bEnd = new Date(b.endDate).getTime();
                
                const overlapsToday = bStart <= todayEnd && bEnd >= todayStart;
                if (overlapsToday) {
                    if (b.type === 'booking') todayBookedCount++;
                    if (b.type === 'maintenance') todayMaintenanceCount++;
                }
            });

            const availCount = Math.max(0, totalF - (todayBookedCount + todayMaintenanceCount));
            const activeRate = totalF > 0 ? Math.round((availCount / totalF) * 100) : 100;

            statsContainer.innerHTML = \`
                <!-- Total vehicles -->
                <div class="bg-white p-5 rounded-2xl shadow-sm border border-slate-100 flex items-center justify-between">
                    <div>
                        <p class="text-[10px] uppercase font-bold text-slate-400 tracking-wider">Active Fleet</p>
                        <h3 class="text-2xl font-bold text-slate-900 mt-1 font-mono">\${totalF}</h3>
                        <p class="text-xs text-slate-500 mt-1">Ready transport assets</p>
                    </div>
                    <span class="p-3 bg-slate-50 text-slate-600 rounded-xl text-lg">🗃️</span>
                </div>

                <!-- Today reservations -->
                <div class="bg-white p-5 rounded-2xl shadow-sm border border-slate-100 flex items-center justify-between">
                    <div>
                        <p class="text-[10px] uppercase font-bold text-slate-400 tracking-wider">Booked Today</p>
                        <h3 class="text-2xl font-bold text-blue-600 mt-1 font-mono">\${todayBookedCount}</h3>
                        <p class="text-xs text-slate-500 mt-1">Reservations cataloged</p>
                    </div>
                    <span class="p-3 bg-blue-50 text-blue-600 rounded-xl text-lg">🚗</span>
                </div>

                <!-- Under Service -->
                <div class="bg-white p-5 rounded-2xl shadow-sm border border-slate-100 flex items-center justify-between">
                    <div>
                        <p class="text-[10px] uppercase font-bold text-slate-400 tracking-wider">Workshop Space</p>
                        <h3 class="text-2xl font-bold text-amber-600 mt-1 font-mono">\${todayMaintenanceCount}</h3>
                        <p class="text-xs text-slate-500 mt-1">Blocked for tune-up</p>
                    </div>
                    <span class="p-3 bg-amber-50 text-amber-600 rounded-xl text-lg">🔧</span>
                </div>

                <!-- Real availability -->
                <div class="bg-white p-5 rounded-2xl shadow-sm border border-slate-100 flex items-center justify-between">
                    <div>
                        <p class="text-[10px] uppercase font-bold text-slate-400 tracking-wider">General Availability</p>
                        <h3 class="text-2xl font-bold text-emerald-600 mt-1 font-mono">\${activeRate}%</h3>
                        <p class="text-xs text-slate-500 mt-1">\${availCount} free vehicles today</p>
                    </div>
                    <span class="p-3 bg-emerald-50 text-emerald-600 rounded-xl text-lg">📈</span>
                </div>
            \`;
        }

        function renderVehicleSelectors() {
            const selectEl = document.getElementById('formVehicleId');
            if (!selectEl) return;

            let opts = '';
            vehicles.forEach(v => {
                opts += \`<option value="\${v.id}">\${v.name} [\${v.plateNumber}] - \${v.type}</option>\`;
            });
            selectEl.innerHTML = opts || '<option value="">No Active Vehicles Available</option>';
        }

        function renderTimelineGrid() {
            const container = document.getElementById('lanesContainer');
            if (!container) return;

            // Filter vehicles
            const filteredV = activeFilter === 'all' ? vehicles : vehicles.filter(v => v.type === activeFilter);
            
            if (filteredV.length === 0) {
                container.innerHTML = \`
                    <div class="p-8 text-center text-slate-400 text-xs">
                        No '\${activeFilter}' vehicles currently configured in fleet registry.
                    </div>
                \`;
                return;
            }

            let htmlString = '';

            // Setup working matrix hours: 08:00 to 19:59 (12 hours)
            // Hourly step segments from 8 to 19 inclusive
            const targetDayStartStr = currentDateStr + "T08:00:00";
            const targetDayEndStr = currentDateStr + "T20:00:00";

            filteredV.forEach(v => {
                let cellHtml = '';
                
                // For each of the 12 columns, calculate what is occupying this window
                for (let h = 8; h <= 19; h++) {
                    const startH = h < 10 ? '0' + h : '' + h;
                    const nextH = (h + 1) < 10 ? '0' + (h + 1) : '' + (h + 1);

                    const segStartMs = new Date(\`\${currentDateStr}T\${startH}:00:00\`).getTime();
                    const segEndMs = new Date(\`\${currentDateStr}T\${nextH}:00:00\`).getTime();

                    // Search bookings fitting this block
                    let blockFound = null;

                    for (const b of bookings) {
                        if (b.vehicleId !== v.id) continue;
                        
                        const bStartMs = new Date(b.startDate).getTime();
                        const bEndMs = new Date(b.endDate).getTime();

                        // Collision detection: starts before segment ends, ends after segment begins
                        if (bStartMs < segEndMs && bEndMs > segStartMs) {
                            blockFound = b;
                            break; // prioritize first found collision
                        }
                    }

                    if (blockFound) {
                        const isM = blockFound.type === 'maintenance';
                        const bgColor = isM ? 'bg-amber-500/10 border-amber-500/25 border font-semibold text-amber-800' : 'bg-blue-500/10 border border-blue-500/25 font-semibold text-blue-800';
                        const initials = blockFound.driverName ? blockFound.driverName.split(' ').map(n=>n[0]).join('').substring(0,2).toUpperCase() : 'M';
                        const titleTag = isM ? \`Service Block: \${blockFound.driverName} - \${blockFound.purpose}\` : \`Reservation: \${blockFound.driverName} - \${blockFound.purpose}\`;

                        cellHtml += \`
                            <div class="h-10 \${bgColor} rounded m-0.5 flex flex-col items-center justify-center text-[10px] cursor-help relative group" title="\${titleTag}">
                                <span class="font-bold tracking-tight text-[9px] truncate w-full px-1 text-center">\${initials}</span>
                                
                                <!-- Tooltip helper -->
                                <div class="hidden group-hover:block absolute z-20 top-full left-1/2 transform -translate-x-1/2 mt-1 w-48 bg-slate-900 text-white text-[10px] rounded px-2.5 py-1.5 shadow-xl border outline-none">
                                    <p class="font-bold">\${isM ? '🔧 workshop block' : '🚗 reserved'}</p>
                                    <p class="text-white/80 font-mono mt-0.5">\${blockFound.driverName}</p>
                                    <p class="text-white/60 truncate italic mt-0.5">"\${blockFound.purpose}"</p>
                                </div>
                            </div>
                        \`;
                    } else {
                        cellHtml += \`
                            <div class="h-10 bg-slate-50/45 hover:bg-slate-50 rounded m-0.5 border border-dashed border-slate-100 flex items-center justify-center text-[9px] text-slate-300 transition">
                                <span>Free</span>
                            </div>
                        \`;
                    }
                }

                htmlString += \`
                    <div class="flex items-center min-h-[56px]">
                        <!-- Vehicle ID Column Info -->
                        <div class="w-1/4 px-4 py-3 min-w-[180px]">
                            <div class="flex items-center gap-2">
                                <span class="w-2.5 h-2.5 rounded-full" style="background-color: \${v.color || '#3b82f6'}"></span>
                                <span class="font-semibold text-slate-900 text-xs sm:text-sm tracking-tight">\${v.name}</span>
                            </div>
                            <div class="flex items-center gap-2 mt-0.5">
                                <span class="font-mono text-[10px] text-slate-400 bg-slate-50 px-1 py-0.5 rounded border border-slate-100">\${v.plateNumber}</span>
                                <span class="text-[10px] font-medium text-slate-500 uppercase tracking-wider">\${v.type}</span>
                            </div>
                        </div>

                        <!-- Heat Timeline Lane -->
                        <div class="w-3/4 grid grid-cols-12 gap-0.5 px-2">
                            \${cellHtml}
                        </div>
                    </div>
                \`;
            });

            container.innerHTML = htmlString;
        }

        function renderBookingsLedger() {
            const container = document.getElementById('bookingsListContainer');
            const badge = document.getElementById('eventsCountBadge');
            if (!container) return;

            // Sort chronically
            const sorted = [...bookings].sort((a,b) => new Date(a.startDate).getTime() - new Date(b.startDate).getTime());
            badge.innerText = sorted.length + " Total Blocks";

            if (sorted.length === 0) {
                container.innerHTML = \`
                    <div class="p-8 text-center text-slate-400 text-xs">
                        No upcoming reservations or workshops scheduled yet. Create one on the left workspace panel.
                    </div>
                \`;
                return;
            }

            let s = '';
            sorted.forEach(b => {
                const v = vehicles.find(item => item.id === b.vehicleId);
                const vehicleName = v ? v.name : 'Unknown Vehicle';
                const vColor = v ? v.color : '#cbd5e1';
                
                const isM = b.type === 'maintenance';
                const badgeStyle = isM ? 'bg-amber-50 text-amber-700 border-amber-100' : 'bg-blue-50 text-blue-700 border-blue-100';

                s += \`
                    <div class="bg-white p-4 rounded-xl border border-slate-100 hover:border-slate-200 transition relative group shadow-sm">
                        <div class="flex flex-col sm:flex-row justify-between items-start gap-4">
                            <div>
                                <div class="flex flex-wrap items-center gap-2">
                                    <span class="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold border \${badgeStyle}">
                                        \${isM ? '🔧 Workshop' : '🚗 Reservation'}
                                    </span>
                                    <span class="font-medium text-slate-900 text-sm">\${vehicleName}</span>
                                </div>
                                
                                <div class="mt-2 space-y-1 text-xs">
                                    <p class="text-slate-600"><span class="font-medium text-slate-400 font-mono text-[10px] uppercase">Staff/Tech:</span> \${b.driverName}</p>
                                    <p class="text-slate-600"><span class="font-medium text-slate-400 font-mono text-[10px] uppercase">Task:</span> \${b.purpose}</p>
                                    
                                    <div class="flex items-center gap-1.5 mt-1 text-slate-500 font-mono text-[10px] bg-slate-50 px-2 py-1 rounded inline-block">
                                        <span>⏰ \${formatDisplayTime(b.startDate)}</span>
                                        <span class="text-slate-300">&rarr;</span>
                                        <span>\${formatDisplayTime(b.endDate)}</span>
                                    </div>
                                    
                                    \${b.notes ? \`<p class="text-[11px] text-slate-500 italic mt-1 bg-slate-50/50 p-1.5 rounded font-sans">**Notes:** \${b.notes}</p>\` : ''}
                                </div>
                            </div>
                            
                            <button onclick="deleteBooking('\${b.id}')" class="text-xs text-slate-400 hover:text-rose-600 bg-slate-50 hover:bg-rose-50 p-1.5 rounded-lg transition sm:opacity-0 group-hover:opacity-100 cursor-pointer">
                                Delete Block
                            </button>
                        </div>
                    </div>
                \`;
            });

            container.innerHTML = s;
        }

        // Run boot sequence
        init();
    </script>
</body>
</html>`;
}
