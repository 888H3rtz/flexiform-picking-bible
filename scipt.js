// Object containing all the data for our sheds
const shedData = {
    gladiator: {
        title: "Flexiform Gladiator Apex Shed",
        imageUrl: "https://www.flexiform.co.uk/wp-content/uploads/2021/09/6x4-Overlap-Apex-Shed-1-1-430x286.jpg",
        description: "The classic garden shed. Identified by its green colour, horizontal overlap lines, and triangular apex roof.",
        parts: [
            "Base Frame Parts (4x Long & Short metal bars, 4x corner connectors)",
            "Side Panels (2x Green panels with horizontal lines)",
            "Back Panel (1x Green panel with horizontal lines)",
            "Front Panel (1x Green panel with the door hole)",
            "Roof Panels (2x Triangle-shaped green panels)",
            "Door (1x Green door)",
            "Fixing Pack (1x Bag of bolts, screws, washers, and a lock)"
        ]
    },
    sentry: {
        title: "Flexiform Sentry Pent Shed",
        imageUrl: "https://www.flexiform.co.uk/wp-content/uploads/2021/09/10x8-Double-Door-Pent-Shed-1-430x286.jpg",
        description: "A modern shed with a grey finish, vertical lines, and a single slanted (pent) roof panel. Features a black square-tube frame.",
        parts: [
            "Square Tube Frame (Several black metal posts and beams)",
            "Side Panels (2x Grey panels with vertical lines)",
            "Back Panel (1x Grey panel with vertical lines)",
            "Front Panel (1x Grey panel with the door hole)",
            "Roof Panel (1x Large slanted grey panel)",
            "Door (1x or 2x Grey doors)",
            "Fixing Pack (1x Bag of bolts, screws, washers, and a lock)"
        ]
    },
    asgard: {
        title: "Asgard Secure Shed",
        imageUrl: "https://www.asgardsss.co.uk/wp-content/uploads/2021/09/7x5-Metal-Shed-1-430x286.jpg",
        description: "A high-security, heavy-duty shed. Identified by its burgundy red or dark green colour, smooth double-walled panels, and incredibly sturdy feel.",
        parts: [
            "Floor Panel (1x Very heavy metal floor)",
            "Side Wall Sections (2x Heavy smooth panels)",
            "Back Wall Section (1x Heavy smooth panel)",
            "Front Wall Section (1x Heavy panel with door frame)",
            "Roof Panel (1x Very heavy solid metal roof)",
            "Door (1x Very heavy door with built-in locks)",
            "Internal Frame Parts (Metal bars that bolt inside)",
            "Fixing Pack (1x Bag of special bolts and security screws)"
        ]
    },
    vents: {
        title: "Ventilation Panels (Full & Half Vents)",
        imageUrl: "https://www.flexiform.co.uk/wp-content/uploads/2021/09/Ventilation-Panel-430x286.jpg",
        description: "A panel with louvres (slats) for ventilation. Can be full or half height. Used in extensions and add-ons.",
        parts: [
            "Vent Panel (1x Panel with louvres - full or half height)",
            "Base Frame Parts (For the extension size)",
            "Side Panels (2x Panels)",
            "Back Panel (1x Panel)",
            "Roof Panels (Special roof pieces that connect to the main shed)",
            "Fixing Pack (1x Bag of bolts and screws)",
            "NOTE: No Front Panel and No Door are needed for this."
        ]
    }
};

// Function to show the details of a selected shed
function showDetails(shedType) {
    const detailView = document.getElementById('detail-view');
    const detailContent = document.getElementById('detail-content');
    const shed = shedData[shedType];

    // Build the HTML for the detail view
    detailContent.innerHTML = `
        <h2>${shed.title}</h2>
        <img src="${shed.imageUrl}" alt="${shed.title}" style="width: 100%; max-width: 500px; border-radius: 8px; margin: 1rem 0;">
        <p><strong>Description:</strong> ${shed.description}</p>
        <h3>Parts to Pick:</h3>
        <ul class="parts-list">
            ${shed.parts.map(part => `<li>${part}</li>`).join('')}
        </ul>
    `;

    // Hide the gallery and show the detail view
    document.querySelector('.shed-gallery').style.display = 'none';
    detailView.style.display = 'block';
}

// Function to hide details and return to the main gallery
function hideDetails() {
    document.getElementById('detail-view').style.display = 'none';
    document.querySelector('.shed-gallery').style.display = 'grid';
}