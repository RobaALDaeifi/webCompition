fetch("json/crops.json")
  .then(response => response.json())
  .then(data => {
    cropsData = data;
    displayCrops(cropsData); // Show crops on page load
  })
  .catch(error => console.error("Error loading crops JSON:", error));
// Function to display crops
function displayCrops(crops) {
    const container = document.getElementById('cropsContainer');
    container.innerHTML = '';
    
    if (crops.length === 0) {
        container.innerHTML = '<p style="grid-column: 1/-1; text-align: center; padding: 40px; color: #666;">No crops match your search criteria. Try adjusting your filters.</p>';
        return;
    }
    
    crops.forEach(crop => {
        const cropCard = document.createElement('div');
        cropCard.className = 'crop-card';
        cropCard.innerHTML = `
            <img src="${crop.image}" alt="${crop.name}" class="crop-image">
            <span class="rarity-badge ${crop.rarity}">${crop.rarity.toUpperCase()}</span>
            <div class="crop-info">
                <span class="crop-type">${crop.type}</span>
                <h3>${crop.name}</h3>
                <p class="crop-description">${crop.description}</p>
                <div class="crop-stats">
                    <span><i class="fas fa-calendar-alt"></i> ${crop.season}</span>
                    <span><i class="fas fa-chart-bar"></i> ${crop.production}</span>
                </div>
            </div>
        `;
        container.appendChild(cropCard);
    });
}


// Filter functionality
function filterCrops() {
    const searchTerm = document.getElementById('searchInput').value.toLowerCase();
    const typeFilter = document.getElementById('typeFilter').value;
    const rarityFilter = document.getElementById('rarityFilter').value;
    
    const filteredCrops = cropsData.filter(crop => {
        const matchesSearch = crop.name.toLowerCase().includes(searchTerm) || 
                             crop.description.toLowerCase().includes(searchTerm);
        const matchesType = typeFilter === 'all' || crop.type === typeFilter;
        const matchesRarity = rarityFilter === 'all' || crop.rarity === rarityFilter;
        
        return matchesSearch && matchesType && matchesRarity;
    });
    
    displayCrops(filteredCrops);
}

// Initialize page
document.addEventListener('DOMContentLoaded', function() {
    // Display all crops initially
    displayCrops(cropsData);
    
    // Add event listeners for filters
    document.getElementById('searchInput').addEventListener('input', filterCrops);
    document.getElementById('typeFilter').addEventListener('change', filterCrops);
    document.getElementById('rarityFilter').addEventListener('change', filterCrops);
    document.getElementById('resetFilters').addEventListener('click', function() {
        document.getElementById('searchInput').value = '';
        document.getElementById('typeFilter').value = 'all';
        document.getElementById('rarityFilter').value = 'all';
        displayCrops(cropsData);
    });
});
let plantsData = [];

// Fetch plants JSON
fetch("json/palnts.json")
  .then(response => response.json())
  .then(data => {
    plantsData = data;
    displayPlants(plantsData); // Show plants on page load
  })
  .catch(error => console.error("Error loading plants JSON:", error));

// Function to display plants
function displayPlants(plants) {
    const container = document.getElementById('plantsContainer');
    container.innerHTML = '';
    
    if (plants.length === 0) {
        container.innerHTML = '<p style="grid-column: 1/-1; text-align: center; padding: 40px; color: #666;">No plants match your search criteria. Try adjusting your filters.</p>';
        return;
    }
    
    plants.forEach(plant => {
        const plantCard = document.createElement('div');
        plantCard.className = 'plant-card';
        plantCard.innerHTML = `
            <img src="${plant.image}" alt="${plant.name}" class="plant-image">
            <span class="rarity-badge ${plant.rarity}">${plant.rarity.toUpperCase()}</span>
            <div class="plant-info">
                <span class="plant-type">${plant.type}</span>
                <h3>${plant.name}</h3>
                <p class="plant-description">${plant.description}</p>
                <div class="plant-stats">
                    <span><i class="fas fa-map-marker-alt"></i> ${plant.habitat}</span>
                    <span><i class="fas fa-info-circle"></i> ${plant.status}</span>
                </div>
            </div>
        `;
        container.appendChild(plantCard);
    });
}

// Filter functionality
function filterPlants() {
    const searchTerm = document.getElementById('searchInput').value.toLowerCase();
    const typeFilter = document.getElementById('typeFilter').value;
    const rarityFilter = document.getElementById('rarityFilter').value;
    
    const filteredPlants = plantsData.filter(plant => {
        const matchesSearch = plant.name.toLowerCase().includes(searchTerm) || 
                             plant.description.toLowerCase().includes(searchTerm);
        const matchesType = typeFilter === 'all' || plant.type === typeFilter;
        const matchesRarity = rarityFilter === 'all' || plant.rarity === rarityFilter;
        
        return matchesSearch && matchesType && matchesRarity;
    });
    
    displayPlants(filteredPlants);
}

// Initialize page
document.addEventListener('DOMContentLoaded', function() {
    // Add event listeners for filters
    document.getElementById('searchInput').addEventListener('input', filterPlants);
    document.getElementById('typeFilter').addEventListener('change', filterPlants);
    document.getElementById('rarityFilter').addEventListener('change', filterPlants);
    document.getElementById('resetFilters').addEventListener('click', function() {
        document.getElementById('searchInput').value = '';
        document.getElementById('typeFilter').value = 'all';
        document.getElementById('rarityFilter').value = 'all';
        displayPlants(plantsData);
    });

    // Initialize chart
    initializeChart();
});

// Chart initialization
function initializeChart() {
    const plantsCtx = document.getElementById('plantsChart').getContext('2d');
    const plantsChart = new Chart(plantsCtx, {
        type: 'doughnut',
        data: {
            labels: ['Common Species', 'Rare Species', 'Endemic Species', 'Threatened Species'],
            datasets: [{
                data: [1800, 400, 100, 200],
                backgroundColor: [
                    'rgba(76, 175, 80, 0.7)',
                    'rgba(255, 152, 0, 0.7)',
                    'rgba(33, 150, 243, 0.7)',
                    'rgba(233, 30, 99, 0.7)'
                ],
                borderColor: [
                    'rgba(76, 175, 80, 1)',
                    'rgba(255, 152, 0, 1)',
                    'rgba(33, 150, 243, 1)',
                    'rgba(233, 30, 99, 1)'
                ],
                borderWidth: 1
            }]
        },
        options: {
            responsive: true,
            plugins: {
                title: {
                    display: true,
                    text: 'Plant Species Distribution in Jordan'
                },
                legend: {
                    position: 'bottom'
                }
            }
        }
    });
}

