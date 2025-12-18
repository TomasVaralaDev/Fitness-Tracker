const API_URL = "http://localhost:3000/api";
let token = localStorage.getItem('token') || "";
let editingWorkoutId = null;
let summaryChart = null;

// Tarkistetaan heti kun sivu latautuu
window.addEventListener('DOMContentLoaded', () => {
  if (token) {
    document.getElementById('loginSection').classList.add('hidden');
    document.getElementById('workoutSection').classList.remove('hidden');
    fetchWorkoutsAndSummary();
  }
});

async function login() {
  const email = document.getElementById('email').value.trim();
  const password = document.getElementById('password').value.trim();
  const loginButton = document.getElementById('loginButton');

  if (!email || !password) {
    alert("Täytä kaikki kentät!");
    return;
  }

  loginButton.disabled = true;
  loginButton.textContent = "Kirjaudutaan...";

  try {
    const response = await fetch(`${API_URL}/auth/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password }),
    });

    const data = await response.json();

    if (data.token) {
      token = data.token;
      localStorage.setItem('token', token);

      document.getElementById('loginSection').classList.add('hidden');
      document.getElementById('workoutSection').classList.remove('hidden');
      alert("Kirjautuminen onnistui!");

      fetchWorkoutsAndSummary();
    } else {
      alert(data.message || "Kirjautuminen epäonnistui");
    }
  } catch (error) {
    alert("Virhe kirjautumisessa");
  } finally {
    loginButton.disabled = false;
    loginButton.textContent = "Kirjaudu";
  }
}

async function addWorkout() {
  const type = document.getElementById('type').value.trim();
  const duration = document.getElementById('duration').value;
  const distance = document.getElementById('distance').value;
  const calories = document.getElementById('calories').value;
  const addButton = document.getElementById('addButton');

  if (!type || !duration) {
    alert("Täytä pakolliset kentät (laji ja kesto)!");
    return;
  }

  addButton.disabled = true;
  addButton.textContent = editingWorkoutId ? "Päivitetään..." : "Tallennetaan...";

  try {
    let response;
    if (editingWorkoutId) {
      // 🔵 Muokataan olemassa olevaa suoritusta
      response = await fetch(`${API_URL}/workouts/${editingWorkoutId}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${token}`
        },
        body: JSON.stringify({ type, duration, distance, calories }),
      });
    } else {
      // 🟢 Lisätään uusi suoritus
      response = await fetch(`${API_URL}/workouts/`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${token}`
        },
        body: JSON.stringify({ type, duration, distance, calories }),
      });
    }

    const data = await response.json();
    if (response.ok) {
      alert(editingWorkoutId ? "Harjoitus päivitetty!" : "Harjoitus lisätty!");

      // 🔥 Tyhjennetään lomake
      document.getElementById('type').value = "";
      document.getElementById('duration').value = "";
      document.getElementById('distance').value = "";
      document.getElementById('calories').value = "";

      editingWorkoutId = null; // Lopetetaan muokkaustila
      addButton.textContent = "Tallenna harjoitus";

      fetchWorkoutsAndSummary();
    } else {
      alert(data.message || "Virhe tallennuksessa");
    }
  } catch (error) {
    alert("Virhe tallennuksessa");
  } finally {
    addButton.disabled = false;
  }
}



async function fetchWorkoutsAndSummary() {
  await fetchWorkouts();
  await fetchSummary();
}

async function fetchWorkouts() {
  try {
    const response = await fetch(`${API_URL}/workouts/`, {
      method: "GET",
      headers: { "Authorization": `Bearer ${token}` },
    });

    if (response.status === 401) {
      alert("Istuntosi on vanhentunut. Kirjaudutaan ulos.");
      logout();
      return;
    }

    const workouts = await response.json();
    const workoutsList = document.getElementById('workoutsList');
    workoutsList.innerHTML = "";

    workouts.forEach(workout => {
      const li = document.createElement('li');
      li.className = "flex justify-between items-center my-2";

      const textSpan = document.createElement('span');
      textSpan.textContent = `${workout.type} – ${workout.duration} min, ${workout.distance || 0} km, ${workout.calories || 0} kcal`;

      const buttonGroup = document.createElement('div');
      buttonGroup.className = "flex gap-2";

      // 🔵 Muokkaa-nappi (vielä ei toimi)
      const editButton = document.createElement('button');
      editButton.className = "bg-yellow-400 hover:bg-yellow-600 text-white font-bold py-1 px-2 rounded text-sm";
      editButton.textContent = "Muokkaa";
      editButton.onclick = () => {
      editButton.onclick = () => startEditWorkout(workout);
      };

      // 🔴 Poista-nappi
      const deleteButton = document.createElement('button');
      deleteButton.className = "bg-red-500 hover:bg-red-700 text-white font-bold py-1 px-2 rounded text-sm";
      deleteButton.textContent = "Poista";
      deleteButton.onclick = () => deleteWorkout(workout._id);

      buttonGroup.appendChild(editButton);
      buttonGroup.appendChild(deleteButton);

      li.appendChild(textSpan);
      li.appendChild(buttonGroup);

      workoutsList.appendChild(li);
    });
  } catch (error) {
    alert("Virhe harjoitusten hakemisessa");
  }
}


async function fetchSummary() {
  try {
    const response = await fetch(`${API_URL}/workouts/summary`, {
      method: "GET",
      headers: { "Authorization": `Bearer ${token}` },
    });

    if (response.status === 401) {
      alert("Istuntosi on vanhentunut. Kirjaudutaan ulos.");
      logout();
      return;
    }

    const data = await response.json();

    // Tekstiyhteenveto
    const summary = document.getElementById('summary');
    summary.innerHTML = `
      <div class="bg-gray-100 p-4 rounded">
        <p><strong>Viikko:</strong> ${data.weekly.count} harjoitusta, ${data.weekly.totalDuration} min, ${data.weekly.totalDistance} km, ${data.weekly.totalCalories} kcal</p>
        <p><strong>Kuukausi:</strong> ${data.monthly.count} harjoitusta, ${data.monthly.totalDuration} min, ${data.monthly.totalDistance} km, ${data.monthly.totalCalories} kcal</p>
      </div>
    `;

    // 🔥 Piirretään kaavio
    const ctx = document.getElementById('summaryChart').getContext('2d');

    if (summaryChart) {
      summaryChart.destroy(); // Tuhoaa edellisen kaavion jos olemassa
    }

    summaryChart = new Chart(ctx, {
      type: 'bar',
      data: {
        labels: ['Viikko - Minuutit', 'Viikko - Kilometrit', 'Viikko - Kalorit', 'Kuukausi - Minuutit', 'Kuukausi - Kilometrit', 'Kuukausi - Kalorit'],
        datasets: [{
          label: 'Suoritusdata',
          data: [
            data.weekly.totalDuration,
            data.weekly.totalDistance,
            data.weekly.totalCalories,
            data.monthly.totalDuration,
            data.monthly.totalDistance,
            data.monthly.totalCalories
          ],
          backgroundColor: [
            'rgba(59, 130, 246, 0.6)', // sininen
            'rgba(16, 185, 129, 0.6)', // vihreä
            'rgba(239, 68, 68, 0.6)',  // punainen
            'rgba(59, 130, 246, 0.6)',
            'rgba(16, 185, 129, 0.6)',
            'rgba(239, 68, 68, 0.6)'
          ],
          borderWidth: 1
        }]
      },
      options: {
        responsive: true,
        plugins: {
          legend: { display: false }
        },
        scales: {
          y: {
            beginAtZero: true
          }
        }
      }
    });

  } catch (error) {
    alert("Virhe yhteenvedon hakemisessa");
  }
}

function logout() {
  token = "";
  localStorage.removeItem('token');
  document.getElementById('workoutSection').classList.add('hidden');
  document.getElementById('loginSection').classList.remove('hidden');
  document.getElementById('workoutsList').innerHTML = "";
  document.getElementById('summary').innerHTML = "";
  alert("Olet kirjautunut ulos");
}

async function deleteWorkout(id) {
  if (!confirm("Haluatko varmasti poistaa tämän harjoituksen?")) {
    return;
  }

  try {
    const response = await fetch(`${API_URL}/workouts/${id}`, {
      method: "DELETE",
      headers: {
        "Authorization": `Bearer ${token}`
      }
    });

    if (response.status === 401) {
      alert("Istuntosi on vanhentunut. Kirjaudutaan ulos.");
      logout();
      return;
    }

    if (response.ok) {
      alert("Harjoitus poistettu!");
      fetchWorkoutsAndSummary();
    } else {
      const data = await response.json();
      alert(data.message || "Virhe poistettaessa harjoitusta");
    }
  } catch (error) {
    alert("Virhe poistopyynnössä");
  }
}

function startEditWorkout(workout) {
  document.getElementById('type').value = workout.type;
  document.getElementById('duration').value = workout.duration;
  document.getElementById('distance').value = workout.distance || "";
  document.getElementById('calories').value = workout.calories || "";

  editingWorkoutId = workout._id; // Talletetaan muokattavan harjoituksen id

  document.getElementById('addButton').textContent = "Tallenna muutokset";
}
