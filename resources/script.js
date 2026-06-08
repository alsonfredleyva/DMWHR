// Employee data merged from 2025 and 2026 (2026 is latest)
const employees = [
    {
        firstName: "Emmanuel",
        middleName: "Toledo",
        lastName: "Galleto",
        phone: "0915-972-6247",
        email: "dmw10.emmanueltoledo@gmail.com",
        position: "OIC RD",
        nickname: "Maning",
        birthDate: "April 23, 1969",
        address: "La Mirande Crest, Lumbia, CDOC"
    },
    {
        firstName: "Michael Thomas",
        middleName: "Arao",
        lastName: "Sanchez",
        phone: "0915-302-9021",
        email: "michaelarao.cdo@gmail.com",
        position: "OIC ARD",
        nickname: "Mike",
        birthDate: "April 22, 1992",
        address: "Dr 6, 3F, Paladio Bldg, Edrote St., Macasandig, CDOC"
    },
    {
        firstName: "Matt Anthony",
        middleName: "Pareja",
        lastName: "Mulaan",
        phone: "0938-480-3200",
        email: "mattanthonypareja@gmail.com",
        position: "Chief Admin Officer",
        nickname: "Matt",
        birthDate: "March 4, 1987",
        address: "Kauswagan, CDOC"
    },
    {
        firstName: "Marry Gil",
        middleName: "Damasing-Palisbo",
        lastName: "Alfante",
        phone: "0917-839-2199",
        email: "mary.damasing@dmw.gov.ph",
        position: "Chief LEO",
        nickname: "Mary",
        birthDate: "June 13, 1987",
        address: "B11-L53, Lumina, Gran Europa, Lumbia, CDOC"
    },
    {
        firstName: "Anna Liza",
        middleName: "Tiglao",
        lastName: "Vega",
        phone: "0947-033-2146",
        email: "anna.tiglao@dmw.gov.ph",
        position: "Chief LEO",
        nickname: "Liza",
        birthDate: "July 2, 1972",
        address: "Zone 6, Careteras, Bonbon, CDOC"
    },
    {
        firstName: "Francis Andrew",
        middleName: "Paduganan",
        lastName: "Opamin",
        phone: "0916-751-6380",
        email: "dmw10.attyfaop@gmail.com",
        position: "Attorney IV",
        nickname: "Dodie",
        birthDate: "November 13, 1986",
        address: "Xavier Estates, Balulang, CDO"
    },
    {
        firstName: "Hannah Marie",
        middleName: "Maulion",
        lastName: "Arreza",
        phone: "0917-623-9766",
        email: "hannahmariemaulion@gmail.com",
        position: "Supervising Admin Officer",
        nickname: "Hannah",
        birthDate: "July 29, 1996",
        address: "B22-L12 Lessandra, Gran Europa, Lumbia, CDOC"
    },
    {
        firstName: "Caryn Rose",
        middleName: "Salinas",
        lastName: "Escobido",
        phone: "0917-565-6956",
        email: "caryn.salinas@dmw.gov.ph",
        position: "Supervising LEO",
        nickname: "Caryn",
        birthDate: "January 9, 1989",
        address: "44-A, Seriña Street, Carmen, CDO"
    },
    {
        firstName: "Maria Edralyn",
        middleName: "Tenajeros",
        lastName: "Mangayan",
        phone: "0991-329-7203",
        email: "maria.tenajeros@dmw.gov.ph",
        position: "Supervising LEO",
        nickname: "Eda",
        birthDate: "September 5, 1987",
        address: "Zone 1, Sinaloc, El Salvador, Mis.Or"
    },
    {
        firstName: "Sorayda",
        middleName: "Rangiris",
        lastName: "Macato-on",
        phone: "0999-992-9711",
        email: "aydzmrangiris@gmail.com",
        position: "Senior LEO",
        nickname: "Aydz",
        birthDate: "January 9, 1975",
        address: "Hayes St., Nazareth, CDOC"
    },
    {
        firstName: "Mary Claire",
        middleName: "Zalsos",
        lastName: "Patiño",
        phone: "0912-914-2207",
        email: "mary.patino@dmw.gov.ph",
        position: "Senior LEO",
        nickname: "Claire",
        birthDate: "December 9, 1996",
        address: "Lumbia, CDOC"
    },
    {
        firstName: "Gerardo Antonio",
        middleName: "Cano",
        lastName: "Pizarro",
        phone: "0917-153-2308",
        email: "gerardo.cano@dmw.gov.ph",
        position: "Senior LEO",
        nickname: "GA",
        birthDate: "February 8, 1984",
        address: "Palmera Drive, Tibasak, Macasandig, CDOC"
    },
    {
        firstName: "Jermelyn",
        middleName: "Dacula",
        lastName: "Daraman",
        phone: "0935-868-0580",
        email: "jermelyn.dacula@dmw.gov.ph",
        position: "HRMO III",
        nickname: "Jerms",
        birthDate: "June 11, 1997",
        address: "Bulua, CDOC"
    },
    {
        firstName: "Janice",
        middleName: "Beating",
        lastName: "Bodiongan",
        phone: "0963-938-9665",
        email: "jbeatsu@gmail.com",
        position: "Accountant III",
        nickname: "Jan",
        birthDate: "July 2, 1986",
        address: "San Agustin, Agora, Lapasan, CDO"
    },
    {
        firstName: "Alanisah",
        middleName: "Macagaan",
        lastName: "Datu",
        phone: "0935-868-0580",
        email: "alanisah.macagaan@dmw.gov.ph",
        position: "Budget Officer II",
        nickname: "Al",
        birthDate: "April 4, 1984",
        address: "B7-L5, Doña Cecilia St., Sta. Cecilia Village, Gusa, CDOC"
    },
    {
        firstName: "Nashimah",
        middleName: "Guro",
        lastName: "Pitiilan",
        phone: "0963-052-6378",
        email: "guro.pitiilan@dmw.gov.ph",
        position: "Records Officer II",
        nickname: "Nash",
        birthDate: "July 26, 1993",
        address: "Riverside, Macabalan, CDOC"
    },
    {
        firstName: "Pardise",
        middleName: "Mimbantas",
        lastName: "Amerol",
        phone: "0963-936-5336",
        email: "pardise.dmw@gmail.com",
        position: "Supply Officer I",
        nickname: "Pards",
        birthDate: "March 26, 1994",
        address: "B16-L37, Villa Angela Subd., Balulang, CDOC"
    },
    {
        firstName: "Justine Jane",
        middleName: "Montilla",
        lastName: "Maaba",
        phone: "0915-290-2431",
        email: "jjanemontilla@gmail.com",
        position: "LEO III",
        nickname: "Jus",
        birthDate: "June 3, 1995",
        address: "Dr 1, Luna-Tiano St., Brgy 19, CDOC"
    },
    {
        firstName: "Norol-Iman",
        middleName: "Mocali",
        lastName: "Ibrahim",
        phone: "0930-196-1243",
        email: "noroliman.mocali@gmail.com",
        position: "LEO III",
        nickname: "Iman",
        birthDate: "February 14, 1989",
        address: "Macabalan, CDOC"
    },
    {
        firstName: "Alnirah",
        middleName: "Alikan",
        lastName: "Ongca",
        phone: "0997-291-7534",
        email: "alnirahalikan951201@gmail.com",
        position: "LEO III",
        nickname: "Alex",
        birthDate: "December 1, 1994",
        address: "B13-L4, Vamenta Subd. Barra, Opol Mis.Or"
    },
    {
        firstName: "Anna Lorens",
        middleName: "Romagos",
        lastName: "-",
        phone: "0975-908-6547",
        email: "annaromagos5@gmail.com",
        position: "LEO II",
        nickname: "Anna",
        birthDate: "April 17, 1999",
        address: "Zone 2, Menai, Molugan, El Salvador City"
    },
    {
        firstName: "Rovy Marie",
        middleName: "Dagpin",
        lastName: "Capalac",
        phone: "0966-051-1334",
        email: "yvorrdagpin26@gmail.com",
        position: "LEO II",
        nickname: "yvorr",
        birthDate: "February 13, 1997",
        address: "B14-L2, Manuel Vega St, Consoville Subd, Consolacion, CDOC"
    },
    {
        firstName: "Juniel",
        middleName: "Ravelo",
        lastName: "Bangot",
        phone: "0906-611-0227",
        email: "junielravelo1@gmail.com",
        position: "LEO II",
        nickname: "Jun",
        birthDate: "April 22, 1998",
        address: "Purok 13, Tablon, CDOC"
    },
    {
        firstName: "Nassria",
        middleName: "Liwalug",
        lastName: "Adiar",
        phone: "0960-931-5657",
        email: "nassria.liwalug@dmw.gov.ph",
        position: "LEO I",
        nickname: "Neshreen",
        birthDate: "November 11, 2000",
        address: "Not provided"
    },
    {
        firstName: "Nafidah",
        middleName: "Marandang",
        lastName: "Masacal",
        phone: "0965-108-3743",
        email: "nafidah.marandang.dmwrox@gmail.com",
        position: "LEO I",
        nickname: "Fhida",
        birthDate: "October 28, 1999",
        address: "0759 J. Pacana Street, Macabalan, Cagayan de Oro City"
    },
    {
        firstName: "Vince Kenneth",
        middleName: "Ramos",
        lastName: "Miranda",
        phone: "0975-637-9230",
        email: "vinkenramos22@gmail.com",
        position: "LEO I",
        nickname: "Ken",
        birthDate: "April 5, 1997",
        address: "162 Centro Kolambog, Lapasan, CDOC"
    },
    {
        firstName: "Ritchel",
        middleName: "Ramos",
        lastName: "Carrasco",
        phone: "0936-196-7268",
        email: "ritchel.ramos@dmw.gov.ph",
        position: "LEO I",
        nickname: "Ritch",
        birthDate: "October 30, 1996",
        address: "Not provided"
    },
    {
        firstName: "Naila",
        middleName: "Moctar",
        lastName: "Macauyag",
        phone: "0905-312-0581",
        email: "nallia.moctar@dmw.gov.ph",
        position: "LEO I",
        nickname: "Naila",
        birthDate: "September 25, 1996",
        address: "B6-L34, Villa Angela, Balulang, CDOC"
    },
    {
        firstName: "Jumelyn",
        middleName: "Aluyen",
        lastName: "Labadan",
        phone: "0952-470-6944",
        email: "aluyenjumelyn@gmail.com",
        position: "LEO I",
        nickname: "Jums",
        birthDate: "August 25, 2001",
        address: "SBR Compound, Balulang, CDOC"
    },
    {
        firstName: "Vanessa",
        middleName: "Cepeda",
        lastName: "Monteza",
        phone: "0965-400-6441",
        email: "vanesacepeda.work@gmail.com",
        position: "AAIII",
        nickname: "Van",
        birthDate: "June 3, 2001",
        address: "1631 Ayesa Bontong Camaman-an CDO"
    },
    {
        firstName: "Alberto Jr.",
        middleName: "Agua",
        lastName: "Bulawit",
        phone: "0953-385-2750",
        email: "albertoagua2020@gmail.com",
        position: "AA IV",
        nickname: "Bert",
        birthDate: "July 18, 1986",
        address: "#20 Everlasting, Ilaya St. Carmen, CDOC"
    }
];

let currentFilter = 'all';
let filteredEmployees = [...employees];
let currentCalendarMonth = new Date().getMonth();
let currentCalendarYear = new Date().getFullYear();

// Parse birth date and get month and day
function parseBirthDate(dateString) {
    const months = ['January', 'February', 'March', 'April', 'May', 'June',
        'July', 'August', 'September', 'October', 'November', 'December'];
    
    const parts = dateString.split(' ');
    const monthName = parts[0];
    const day = parseInt(parts[1].replace(',', ''));
    const year = parseInt(parts[2]);
    
    const monthIndex = months.indexOf(monthName);
    return {
        month: monthIndex + 1,
        day: day,
        year: year,
        monthName: monthName,
        fullDate: dateString
    };
}

// Calculate age
function getAge(birthDate) {
    const today = new Date();
    const birth = new Date(birthDate.year, birthDate.month - 1, birthDate.day);
    let age = today.getFullYear() - birth.getFullYear();
    const monthDiff = today.getMonth() - (birth.getMonth());
    
    if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birth.getDate())) {
        age--;
    }
    return age;
}

// Get this year's birthday
function getThisYearBirthday(birthDate) {
    const today = new Date();
    const thisYearBirthday = new Date(today.getFullYear(), birthDate.month - 1, birthDate.day);
    return thisYearBirthday;
}

// Check if birthday is today
function isBirthdayToday(birthDate) {
    const today = new Date();
    return birthDate.month === today.getMonth() + 1 && birthDate.day === today.getDate();
}

// Check if birthday is this week
function isBirthdayThisWeek(birthDate) {
    const today = new Date();
    const thisYearBirthday = getThisYearBirthday(birthDate);
    
    // Calculate days until next birthday
    let daysUntilBirthday = thisYearBirthday - today;
    if (daysUntilBirthday < 0) {
        // Birthday has passed, check if it's within the next 7 days of next year
        const nextYearBirthday = new Date(today.getFullYear() + 1, birthDate.month - 1, birthDate.day);
        daysUntilBirthday = nextYearBirthday - today;
    }
    
    const daysInMilliseconds = daysUntilBirthday / (1000 * 60 * 60 * 24);
    return daysInMilliseconds >= 0 && daysInMilliseconds <= 7;
}

// Check if birthday is this month
function isBirthdayThisMonth(birthDate) {
    const today = new Date();
    return birthDate.month === today.getMonth() + 1;
}

// Get days until birthday
function getDaysUntilBirthday(birthDate) {
    const today = new Date();
    let thisYearBirthday = getThisYearBirthday(birthDate);
    
    let daysUntil = Math.floor((thisYearBirthday - today) / (1000 * 60 * 60 * 24));
    
    if (daysUntil < 0) {
        const nextYearBirthday = new Date(today.getFullYear() + 1, birthDate.month - 1, birthDate.day);
        daysUntil = Math.floor((nextYearBirthday - today) / (1000 * 60 * 60 * 24));
    }
    
    return daysUntil;
}

// Create profile card HTML
function createProfileCard(employee) {
    const birthDate = parseBirthDate(employee.birthDate);
    const age = getAge(birthDate);
    const isToday = isBirthdayToday(birthDate);
    const isThisWeek = isBirthdayThisWeek(birthDate);
    const isThisMonth = isBirthdayThisMonth(birthDate);
    const daysUntil = getDaysUntilBirthday(birthDate);
    
    let cardClass = 'profile-card';
    let badge = '';
    
    if (isToday) {
        cardClass += ' today';
        badge = '<span class="highlight-badge badge-today">🎂 TODAY!</span>';
    } else if (isThisWeek) {
        cardClass += ' this-week';
        badge = `<span class="highlight-badge badge-week">📅 In ${daysUntil} days</span>`;
    } else if (isThisMonth) {
        cardClass += ' this-month';
        badge = `<span class="highlight-badge badge-month">📅 This month (${daysUntil} days)</span>`;
    }
    
    const initials = (employee.firstName.charAt(0) + employee.lastName.charAt(0)).toUpperCase();
    
    return `
        <div class="${cardClass}" data-name="${employee.firstName} ${employee.lastName}" data-date="${birthDate.month}/${birthDate.day}">
            <div class="profile-header">
                <div class="profile-avatar">${initials}</div>
                <div class="profile-name">${employee.firstName} ${employee.lastName}</div>
                <div class="profile-nickname">"${employee.nickname}"</div>
                <div class="profile-position">${employee.position}</div>
            </div>
            <div class="profile-info">
                <div class="info-row">
                    <span class="info-icon">🎂</span>
                    <span class="birthday-text">${employee.birthDate}</span>
                </div>
                <div class="info-row">
                    <span class="info-icon">📅</span>
                    <span>${age} years old</span>
                </div>
                <div class="info-row">
                    <span class="info-icon">📍</span>
                    <span>${employee.address}</span>
                </div>
                <div class="info-row contact-row">
                    <span class="info-icon">📱</span>
                    <a href="tel:${employee.phone}">${employee.phone}</a>
                </div>
                <div class="info-row contact-row">
                    <span class="info-icon">📧</span>
                    <a href="mailto:${employee.email}">${employee.email}</a>
                </div>
                ${badge}
            </div>
        </div>
    `;
}

// Render all profiles
function renderProfiles(employeeList = employees) {
    const grid = document.getElementById('profilesGrid');
    const noResults = document.getElementById('noResults');
    
    if (employeeList.length === 0) {
        grid.innerHTML = '';
        noResults.style.display = 'block';
        return;
    }
    
    noResults.style.display = 'none';
    grid.innerHTML = employeeList.map(emp => createProfileCard(emp)).join('');
}

// Filter employees based on current filter
function filterEmployees() {
    const today = new Date();
    
    switch(currentFilter) {
        case 'today':
            filteredEmployees = employees.filter(emp => {
                const birthDate = parseBirthDate(emp.birthDate);
                return isBirthdayToday(birthDate);
            });
            break;
        case 'week':
            filteredEmployees = employees.filter(emp => {
                const birthDate = parseBirthDate(emp.birthDate);
                return isBirthdayThisWeek(birthDate);
            });
            break;
        case 'month':
            filteredEmployees = employees.filter(emp => {
                const birthDate = parseBirthDate(emp.birthDate);
                return isBirthdayThisMonth(birthDate);
            }).sort((a, b) => {
                const dateA = parseBirthDate(a.birthDate);
                const dateB = parseBirthDate(b.birthDate);
                return dateA.day - dateB.day;
            });
            break;
        default:
            filteredEmployees = [...employees];
    }
}

// Search functionality
function performSearch() {
    const searchTerm = document.getElementById('searchInput').value.toLowerCase().trim();
    
    if (searchTerm === '') {
        filterEmployees();
        renderProfiles(filteredEmployees);
        return;
    }
    
    let results = filteredEmployees;
    
    results = results.filter(emp => {
        const fullName = `${emp.firstName} ${emp.middleName} ${emp.lastName}`.toLowerCase();
        const nickname = emp.nickname.toLowerCase();
        const birthDate = parseBirthDate(emp.birthDate);
        const dateString = `${String(birthDate.month).padStart(2, '0')}/${String(birthDate.day).padStart(2, '0')}`;
        
        return fullName.includes(searchTerm) || 
               nickname.includes(searchTerm) || 
               dateString.includes(searchTerm);
    });
    
    renderProfiles(results);
}

// Update stats
function updateStats() {
    let todayCount = 0;
    let weekCount = 0;
    let monthCount = 0;
    
    employees.forEach(emp => {
        const birthDate = parseBirthDate(emp.birthDate);
        
        if (isBirthdayToday(birthDate)) todayCount++;
        if (isBirthdayThisWeek(birthDate)) weekCount++;
        if (isBirthdayThisMonth(birthDate)) monthCount++;
    });
    
    document.getElementById('todayCount').textContent = todayCount;
    document.getElementById('weekCount').textContent = weekCount;
    document.getElementById('monthCount').textContent = monthCount;
    document.getElementById('totalCount').textContent = employees.length;
}

// Update highlights
function updateHighlights() {
    const todayEmps = employees.filter(emp => isBirthdayToday(parseBirthDate(emp.birthDate)));
    const weekEmps = employees.filter(emp => {
        const bd = parseBirthDate(emp.birthDate);
        return (isBirthdayThisWeek(bd) && !isBirthdayToday(bd));
    }).sort((a, b) => {
        const daysA = getDaysUntilBirthday(parseBirthDate(a.birthDate));
        const daysB = getDaysUntilBirthday(parseBirthDate(b.birthDate));
        return daysA - daysB;
    });
    
    const monthEmps = employees.filter(emp => {
        const bd = parseBirthDate(emp.birthDate);
        return (isBirthdayThisMonth(bd) && !isBirthdayThisWeek(bd));
    }).sort((a, b) => {
        const dateA = parseBirthDate(a.birthDate);
        const dateB = parseBirthDate(b.birthDate);
        return dateA.day - dateB.day;
    });
    
    // Today's Birthday
    if (todayEmps.length > 0) {
        document.getElementById('todayBirthday').style.display = 'block';
        const content = todayEmps.map(emp => {
            const bd = parseBirthDate(emp.birthDate);
            const age = getAge(bd);
            return `
                <div class="birthday-item">
                    <div class="birthday-name">🎉 ${emp.firstName} ${emp.lastName} <span class="today-badge">TURNING ${age + 1}!</span></div>
                    <div class="birthday-date">${emp.birthDate}</div>
                </div>
            `;
        }).join('');
        document.getElementById('todayContent').innerHTML = content;
    } else {
        document.getElementById('todayBirthday').style.display = 'none';
    }
    
    // Upcoming This Week
    if (weekEmps.length > 0) {
        document.getElementById('upcomingBirthday').style.display = 'block';
        const content = weekEmps.map(emp => {
            const bd = parseBirthDate(emp.birthDate);
            const age = getAge(bd);
            const daysUntil = getDaysUntilBirthday(bd);
            return `
                <div class="birthday-item">
                    <div class="birthday-name">📅 ${emp.firstName} ${emp.lastName}</div>
                    <div class="birthday-date">${emp.birthDate}</div>
                    <div class="birthday-age">In ${daysUntil} day${daysUntil !== 1 ? 's' : ''} - Turning ${age + 1}</div>
                </div>
            `;
        }).join('');
        document.getElementById('upcomingContent').innerHTML = content;
    } else {
        document.getElementById('upcomingBirthday').style.display = 'none';
    }
    
    // This Month
    if (monthEmps.length > 0) {
        document.getElementById('thisMonthBirthday').style.display = 'block';
        const content = monthEmps.map(emp => {
            const bd = parseBirthDate(emp.birthDate);
            const age = getAge(bd);
            return `
                <div class="birthday-item">
                    <div class="birthday-name">${emp.firstName} ${emp.lastName}</div>
                    <div class="birthday-date">${emp.birthDate}</div>
                    <div class="birthday-age">Turning ${age + 1}</div>
                </div>
            `;
        }).join('');
        document.getElementById('monthContent').innerHTML = content;
    } else {
        document.getElementById('thisMonthBirthday').style.display = 'none';
    }
}

// Calendar functions
function renderCalendar() {
    const year = currentCalendarYear;
    const month = currentCalendarMonth;
    
    // Update title
    const monthNames = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
    document.getElementById('calendarTitle').textContent = `${monthNames[month]} ${year}`;
    
    // Get first day of month and number of days
    const firstDay = new Date(year, month, 1).getDay();
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    const daysInPrevMonth = new Date(year, month, 0).getDate();
    
    const calendarGrid = document.getElementById('calendarGrid');
    calendarGrid.innerHTML = '';
    
    const today = new Date();
    const todayDate = today.getDate();
    const todayMonth = today.getMonth();
    const todayYear = today.getFullYear();
    
    // Previous month days
    for (let i = firstDay - 1; i >= 0; i--) {
        const day = daysInPrevMonth - i;
        const dayEl = createCalendarDay(day, month - 1, year, true);
        calendarGrid.appendChild(dayEl);
    }
    
    // Current month days
    for (let day = 1; day <= daysInMonth; day++) {
        const dayEl = createCalendarDay(day, month, year, false);
        
        // Check if today
        if (day === todayDate && month === todayMonth && year === todayYear) {
            dayEl.classList.add('today');
        }
        
        // Check for birthdays
        const birthdays = getBirthdaysForDay(day, month + 1, year);
        if (birthdays.length > 0) {
            dayEl.classList.add('has-birthday');
            
            // Check if in upcoming week
            const dayDate = new Date(year, month, day);
            const daysUntil = Math.floor((dayDate - today) / (1000 * 60 * 60 * 24));
            if (daysUntil >= 0 && daysUntil <= 7 && day !== todayDate) {
                dayEl.classList.add('upcoming-week');
            }
        }
        
        calendarGrid.appendChild(dayEl);
    }
    
    // Next month days
    const totalCells = calendarGrid.children.length;
    const remainingCells = 42 - totalCells; // 6 weeks * 7 days
    for (let day = 1; day <= remainingCells; day++) {
        const dayEl = createCalendarDay(day, month + 1, year, true);
        calendarGrid.appendChild(dayEl);
    }
}

function createCalendarDay(day, month, year, isOtherMonth) {
    const dayEl = document.createElement('div');
    dayEl.className = 'calendar-day';
    
    if (isOtherMonth) {
        dayEl.classList.add('other-month');
    }
    
    const dayNumber = document.createElement('div');
    dayNumber.className = 'calendar-day-number';
    dayNumber.textContent = day;
    dayEl.appendChild(dayNumber);
    
    // Check if today
    const today = new Date();
    if (day === today.getDate() && month === today.getMonth() && year === today.getFullYear() && !isOtherMonth) {
        const todayBadge = document.createElement('div');
        todayBadge.className = 'calendar-day-today';
        todayBadge.textContent = 'TODAY';
        dayEl.appendChild(todayBadge);
    }
    
    // Add birthdays for this day
    if (!isOtherMonth) {
        const birthdays = getBirthdaysForDay(day, month + 1, year);
        if (birthdays.length > 0) {
            const birthdaysDiv = document.createElement('div');
            birthdaysDiv.className = 'calendar-birthdays';
            
            birthdays.forEach(emp => {
                const item = document.createElement('div');
                item.className = 'calendar-birthday-item';
                
                // Check if upcoming
                const dayDate = new Date(year, month, day);
                const daysUntil = Math.floor((dayDate - today) / (1000 * 60 * 60 * 24));
                if (daysUntil > 0 && daysUntil <= 7) {
                    item.classList.add('upcoming');
                    item.textContent = `🎂 ${emp.firstName}`;
                } else {
                    item.textContent = `${emp.firstName}`;
                }
                
                birthdaysDiv.appendChild(item);
            });
            
            dayEl.appendChild(birthdaysDiv);
        }
    }
    
    return dayEl;
}

function getBirthdaysForDay(day, month, year) {
    return employees.filter(emp => {
        const bd = parseBirthDate(emp.birthDate);
        return bd.day === day && bd.month === month;
    });
}

function previousMonth() {
    currentCalendarMonth--;
    if (currentCalendarMonth < 0) {
        currentCalendarMonth = 11;
        currentCalendarYear--;
    }
    renderCalendar();
}

function nextMonth() {
    currentCalendarMonth++;
    if (currentCalendarMonth > 11) {
        currentCalendarMonth = 0;
        currentCalendarYear++;
    }
    renderCalendar();
}

// Initialize
function init() {
    renderProfiles();
    updateStats();
    updateHighlights();
    renderCalendar();
    
    // Event listeners
    document.getElementById('searchInput').addEventListener('input', performSearch);
    document.getElementById('prevMonth').addEventListener('click', previousMonth);
    document.getElementById('nextMonth').addEventListener('click', nextMonth);
    
    document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
            this.classList.add('active');
            currentFilter = this.dataset.filter;
            filterEmployees();
            performSearch();
        });
    });
}

// Run when DOM is ready
document.addEventListener('DOMContentLoaded', init);
