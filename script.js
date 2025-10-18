// Sample data
var items = [
    {
        id: 1,
        type: 'lost',
        category: 'Phone',
        title: 'iPhone 13 Pro',
        description: 'Black iPhone 13 Pro with cracked screen protector. Last seen at the food court.',
        location: 'Downtown Mall',
        coordinates: { lat: 5.6037, lng: -0.1870 },
        date: '2025-10-15',
        contact: { name: 'John Doe', email: 'john@example.com', phone: '+233 20 123 4567' },
        image: 'https://images.unsplash.com/photo-1592286927505-c8dde2d3cc0d?w=400'
    },
    {
        id: 2,
        type: 'found',
        category: 'Pet',
        title: 'Golden Retriever',
        description: 'Friendly golden retriever found wandering near the beach. Wearing blue collar with no tags.',
        location: 'Labadi Beach',
        coordinates: { lat: 5.5500, lng: -0.1500 },
        date: '2025-10-16',
        contact: { name: 'Sarah Smith', email: 'sarah@example.com', phone: '+233 24 987 6543' },
        image: 'https://images.unsplash.com/photo-1633722715463-d30f4f325e24?w=400'
    },
    {
        id: 3,
        type: 'lost',
        category: 'ID',
        title: 'Drivers License',
        description: 'Ghana drivers license. Name starts with K. Lost somewhere between Osu and Labone.',
        location: 'Osu',
        coordinates: { lat: 5.5558, lng: -0.1769 },
        date: '2025-10-17',
        contact: { name: 'Kwame Mensah', email: 'kwame@example.com', phone: '+233 50 234 5678' },
        image: null
    },
    {
        id: 4,
        type: 'found',
        category: 'Wallet',
        title: 'Brown Leather Wallet',
        description: 'Found brown leather wallet containing some cash and cards. Found on park bench.',
        location: 'Legon Botanical Gardens',
        coordinates: { lat: 5.6519, lng: -0.1847 },
        date: '2025-10-18',
        contact: { name: 'Ama Adjei', email: 'ama@example.com', phone: '+233 55 111 2222' },
        image: 'https://images.unsplash.com/photo-1627123424574-724758594e93?w=400'
    }
];

var map;
var marker;

// Render items to the grid
function renderItems(itemsToRender) {
    if (!itemsToRender) {
        itemsToRender = items;
    }
    
    var grid = document.getElementById('itemsGrid');
    var html = '';
    
    for (var i = 0; i < itemsToRender.length; i++) {
        var item = itemsToRender[i];
        var imageHtml = '';
        
        if (item.image) {
            imageHtml = '<img src="' + item.image + '" alt="' + item.title + '" class="item-image">';
        } else {
            imageHtml = '<div class="item-image" style="display: flex; align-items: center; justify-content: center; color: white; font-size: 3em;">📦</div>';
        }
        
        var descPreview = item.description.substring(0, 100) + '...';
        
        html += '<div class="item-card" onclick="showDetail(' + item.id + ')">';
        html += imageHtml;
        html += '<div class="item-content">';
        html += '<span class="item-badge badge-' + item.type + '">' + item.type.toUpperCase() + '</span>';
        html += '<div class="item-title">' + item.title + '</div>';
        html += '<div class="item-description">' + descPreview + '</div>';
        html += '<div class="item-meta">';
        html += '<div class="meta-row">📍 ' + item.location + '</div>';
        html += '<div class="meta-row">📅 ' + item.date + '</div>';
        html += '<div class="meta-row">🏷️ ' + item.category + '</div>';
        html += '</div></div></div>';
    }
    
    grid.innerHTML = html;
}

// Apply filters
function applyFilters() {
    var typeFilter = document.getElementById('typeFilter').value;
    var categoryFilter = document.getElementById('categoryFilter').value;
    var searchText = document.getElementById('searchBox').value.toLowerCase();

    var filtered = [];
    
    for (var i = 0; i < items.length; i++) {
        var item = items[i];
        var matchType = typeFilter === 'all' || item.type === typeFilter;
        var matchCategory = categoryFilter === 'all' || item.category === categoryFilter;
        var matchSearch = !searchText || 
            item.title.toLowerCase().indexOf(searchText) > -1 ||
            item.description.toLowerCase().indexOf(searchText) > -1 ||
            item.location.toLowerCase().indexOf(searchText) > -1;
        
        if (matchType && matchCategory && matchSearch) {
            filtered.push(item);
        }
    }

    renderItems(filtered);
}

// Open post modal
function openPostModal() {
    document.getElementById('postModal').classList.add('active');
    document.getElementById('itemDate').valueAsDate = new Date();
    
    setTimeout(function() {
        if (!map) {
            map = L.map('map').setView([5.6037, -0.1870], 12);
            L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
                attribution: '© OpenStreetMap contributors'
            }).addTo(map);

            map.on('click', function(e) {
                if (marker) {
                    map.removeLayer(marker);
                }
                marker = L.marker([e.latlng.lat, e.latlng.lng]).addTo(map);
            });
        }
        map.invalidateSize();
    }, 100);
}

// Close post modal
function closePostModal() {
    document.getElementById('postModal').classList.remove('active');
    document.getElementById('postForm').reset();
}

// Show item detail
function showDetail(itemId) {
    var item = null;
    for (var i = 0; i < items.length; i++) {
        if (items[i].id === itemId) {
            item = items[i];
            break;
        }
    }
    
    if (!item) return;

    document.getElementById('detailTitle').textContent = item.title;
    
    var detailBody = document.getElementById('detailBody');
    var html = '';
    
    if (item.image) {
        html += '<img src="' + item.image + '" alt="' + item.title + '" class="detail-image">';
    }
    
    html += '<div class="detail-section">';
    html += '<span class="item-badge badge-' + item.type + '">' + item.type.toUpperCase() + '</span>';
    html += '<span class="item-badge" style="background: #e3f2fd; color: #1976d2; margin-left: 10px;">' + item.category + '</span>';
    html += '</div>';

    html += '<div class="detail-section">';
    html += '<h3>Description</h3>';
    html += '<p>' + item.description + '</p>';
    html += '</div>';

    html += '<div class="detail-section">';
    html += '<h3>Location Details</h3>';
    html += '<p><strong>📍 Location:</strong> ' + item.location + '</p>';
    html += '<p><strong>📅 Date:</strong> ' + item.date + '</p>';
    html += '<div id="detailMap" style="height: 300px; border-radius: 10px; margin-top: 15px;"></div>';
    html += '</div>';

    html += '<div class="contact-form">';
    html += '<h3 style="margin-bottom: 15px;">Contact Owner</h3>';
    html += '<form onsubmit="sendMessage(event, ' + item.id + ')">';
    html += '<div class="form-group"><label>Your Name</label><input type="text" required></div>';
    html += '<div class="form-group"><label>Your Email</label><input type="email" required></div>';
    html += '<div class="form-group"><label>Message</label><textarea required placeholder="I think I found your item..."></textarea></div>';
    html += '<button type="submit" class="btn btn-primary" style="width: 100%;">Send Message</button>';
    html += '</form>';
    html += '<div style="margin-top: 15px; padding-top: 15px; border-top: 2px solid #e0e0e0;">';
    html += '<p><strong>Direct Contact:</strong></p>';
    html += '<p>📧 ' + item.contact.email + '</p>';
    html += '<p>📱 ' + item.contact.phone + '</p>';
    html += '</div></div>';
    
    detailBody.innerHTML = html;
    document.getElementById('detailModal').classList.add('active');

    setTimeout(function() {
        var detailMap = L.map('detailMap').setView([item.coordinates.lat, item.coordinates.lng], 15);
        L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
            attribution: '© OpenStreetMap contributors'
        }).addTo(detailMap);
        L.marker([item.coordinates.lat, item.coordinates.lng]).addTo(detailMap);
    }, 100);
}

// Close detail modal
function closeDetailModal() {
    document.getElementById('detailModal').classList.remove('active');
}

// Handle form submission
function handleSubmit(event) {
    event.preventDefault();
    
    var newItem = {
        id: items.length + 1,
        type: document.getElementById('itemType').value,
        category: document.getElementById('category').value,
        title: document.getElementById('itemTitle').value,
        description: document.getElementById('itemDescription').value,
        location: document.getElementById('itemLocation').value,
        coordinates: marker ? { lat: marker.getLatLng().lat, lng: marker.getLatLng().lng } : { lat: 5.6037, lng: -0.1870 },
        date: document.getElementById('itemDate').value,
        contact: {
            name: document.getElementById('contactName').value,
            email: document.getElementById('contactEmail').value,
            phone: document.getElementById('contactPhone').value
        },
        image: document.getElementById('itemImage').value || null
    };

    items.unshift(newItem);
    renderItems();
    closePostModal();
    alert('Item posted successfully!');
}

// Send message
function sendMessage(event, itemId) {
    event.preventDefault();
    alert('Message sent successfully! The owner will contact you soon.');
    closeDetailModal();
}

// Initialize on page load
renderItems();