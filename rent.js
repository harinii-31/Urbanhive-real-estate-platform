document.addEventListener('DOMContentLoaded', function() {
    // Initialize tooltips and popovers
    var tooltipTriggerList =
   [].slice.call(document.querySelectorAll('[data-bs-toggle="tooltip"]'));
    var tooltipList = tooltipTriggerList.map(function(tooltipTriggerEl) {
    return new bootstrap.Tooltip(tooltipTriggerEl);
    });
    // Property Data Store
    let properties = [
    {
    id: 1,
    title: "Modern Downtown Apartment",
    price: 1800,
    location: "Chennai",
    type: "Apartment",
    bedrooms: 2,
    bathrooms: 2,
    sqft: 1000,
    image: "apt1.jpg",
    additionalImages: []
    },
    {
    id: 2,
    title: "Spacious Capitol Hill House",
    price: 2500,
    location: "Bangalore",
    type: "House",
    bedrooms: 3,
    bathrooms: 2.5,
    sqft: 1800,
    image: "apt2.jpg",
    additionalImages: []
    },
    {
    id: 3,
    title: "Cozy Belltown Studio",
    price: 1500,
    location: "Mumbai",
 type: "Studio",
 bedrooms: 0,
 bathrooms: 1,
 sqft: 500,
 image: "apt3.jpg",
 additionalImages: []
 }
 ];
 // Search Form Handler
 const searchForm = document.getElementById('propertySearchForm');
 if (searchForm) {
 searchForm.addEventListener('submit', function(e) {
 e.preventDefault();
 const location =
document.getElementById('locationInput').value.toLowerCase();
 const priceRange = document.getElementById('priceRange').value;
 const propertyType = document.getElementById('propertyType').value;
 filterProperties(location, priceRange, propertyType);
 });
 }
 // Filter Properties Function
 function filterProperties(location, priceRange, propertyType) {
 let filteredProperties = properties;
 if (location) {
 filteredProperties = filteredProperties.filter(property =>
 property.location.toLowerCase().includes(location)
 );
 }
 if (priceRange) {
 const [min, max] = priceRange.split('-').map(Number);
 filteredProperties = filteredProperties.filter(property => {
 if (max) {
 return property.price >= min && property.price <= max;
 } else {
 return property.price >= min;
 }
});
}
if (propertyType) {
filteredProperties = filteredProperties.filter(property =>
property.type === propertyType
);
}
displayProperties(filteredProperties);
updateResultsCount(filteredProperties.length);
}
// Display Properties Function
function displayProperties(propertiesToShow) {
const container = document.getElementById('propertyListings');
if (!container) return;
container.innerHTML = '';
propertiesToShow.forEach(property => {
const propertyCard = createPropertyCard(property);
container.appendChild(propertyCard);
});
}
// Create Property Card Function
function createPropertyCard(property) {
const col = document.createElement('div');
col.className = 'col-md-4 mb-4';
col.innerHTML = `
<div class="card" data-location="${property.location.toLowerCase()}"
data-price="₹${property.price}"
 data-type="${property.type}">
<div class="property-image-container">
<span class="price-badge">₹${property.price}/mo</span>
<img src="${property.image}" class="card-img-top"
alt="${property.title}">
</div>
<div class="card-body">
<h5 class="card-title">${property.title}</h5>
<p class="card-text">₹${property.price}/month</p>
<ul class="list-unstyled">
<li><i class="fas fa-bed"></i> ${property.bedrooms}
${property.bedrooms === 1 ? 'Bedroom' : 'Bedrooms'}</li>
 <li><i class="fas fa-bath"></i> ${property.bathrooms}
${property.bathrooms === 1 ? 'Bathroom' : 'Bathrooms'}</li>
 <li><i class="fas fa-ruler-combined"></i> ${property.sqft} sq
ft</li>
 <li><i class="fas fa-map-marker-alt"></i>
${property.location}</li>
 </ul>
 <button class="btn btn-primary view-details w-100"
data-bs-toggle="modal" data-bs-target="#propertyModal"
 data-property-id="${property.id}">View Details</button>
 </div>
 </div>
 `;
 return col;
 }
 // Update Results Count
 function updateResultsCount(count) {
 const resultsCount = document.getElementById('resultsCount');
 if (resultsCount) {
 resultsCount.textContent = `${count} ${count === 1 ? 'Property' :
'Properties'} Found`;
 }
 }
 // Property Modal Handler
 document.addEventListener('click', function(e) {
 if (e.target.classList.contains('view-details')) {
 const propertyId = e.target.getAttribute('data-property-id');
 const property = properties.find(p => p.id === parseInt(propertyId));
 if (property) {
 showPropertyModal(property);
 }
 }
 });
 // Show Property Modal Function with Image Carousel
 function showPropertyModal(property) {
 const modalBody = document.querySelector('#propertyModal .modal-body');
 const carouselItems = [
    `<div class="carousel-item active">
    <img src="${property.image}" class="d-block w-100"
   alt="${property.title}">
    </div>`
    ];
    if (property.additionalImages && property.additionalImages.length > 0) {
    property.additionalImages.forEach(img => {
    carouselItems.push(`
    <div class="carousel-item">
    <img src="${img}" class="d-block w-100"
   alt="${property.title}">
    </div>
    `);
    });
    }
    modalBody.innerHTML = `
    <div id="propertyCarousel" class="carousel slide" data-bs-ride="carousel">
    <div class="carousel-inner">
    ${carouselItems.join('')}
    </div>
    ${carouselItems.length > 1 ? `
    <button class="carousel-control-prev" type="button"
   data-bs-target="#propertyCarousel" data-bs-slide="prev">
    <span class="carousel-control-prev-icon"
   aria-hidden="true"></span>
    <span class="visually-hidden">Previous</span>
    </button>
    <button class="carousel-control-next" type="button"
   data-bs-target="#propertyCarousel" data-bs-slide="next">
    <span class="carousel-control-next-icon"
   aria-hidden="true"></span>
    <span class="visually-hidden">Next</span>
    </button>
    <div class="carousel-indicators">
    ${carouselItems.map((_, index) => `
    <button type="button" data-bs-target="#propertyCarousel"
    data-bs-slide-to="${index}"
    class="${index === 0 ? 'active' : ''}"
    aria-current="${index === 0 ? 'true' : 'false'}"
 aria-label="Slide ${index + 1}">
 </button>
 `).join('')}
 </div>
 ` : ''}
 </div>
 <h4>${property.title}</h4>
<p class="text-success fs-4">₹${property.price}/month</p>
 <div class="property-details">
 <p><i class="fas fa-map-marker-alt"></i> ${property.location}</p>
 <p><i class="fas fa-home"></i> ${property.type}</p>
 <p><i class="fas fa-bed"></i> ${property.bedrooms} Bedrooms</p>
 <p><i class="fas fa-bath"></i> ${property.bathrooms} Bathrooms</p>
 <p><i class="fas fa-ruler-combined"></i> ${property.sqft} sq ft</p>
 </div>
 <div class="contact-card">
 <h4>Contact Property Manager</h4>
 <form id="contactForm">
 <div class="mb-3">
 <input type="text" class="form-control" placeholder="Your Name"
required>
 </div>
 <div class="mb-3">
 <input type="email" class="form-control" placeholder="Your
Email" required>
 </div>
 <div class="mb-3">
 <textarea class="form-control" rows="3" placeholder="Your
Message" required></textarea>
 </div>
 <button type="submit" class="btn btn-primary">Send Message</button>
 </form>
 </div>
 `;
 // Initialize carousel if there are multiple images
 if (carouselItems.length > 1) {
 new bootstrap.Carousel(document.getElementById('propertyCarousel'));
 }
 }
 // Multiple Image Upload Handler
 const propertyImagesInput = document.getElementById('propertyImages');
 const imagePreviewContainer = document.getElementById('imagePreviewContainer');
 let selectedImages = [];
 const maxImages = 5;
 if (propertyImagesInput) {
 propertyImagesInput.addEventListener('change', function(e) {
 const files = Array.from(e.target.files);
 const previewRow =
imagePreviewContainer.querySelector('.image-preview-row');
 previewRow.innerHTML = '';
 if (files.length > maxImages) {
 showToast(`Please select up to ${maxImages} images only`, 'error');
 propertyImagesInput.value = '';
 return;
 }
 selectedImages = [];
 files.forEach((file, index) => {
 if (!file.type.startsWith('image/')) {
 showToast(`File ${file.name} is not an image`, 'error');
 return;
 }
 if (file.size > 5 * 1024 * 1024) {
 showToast(`Image ${file.name} is larger than 5MB`, 'error');
 return;
 }
 const reader = new FileReader();
 reader.onload = function(e) {
 const previewCol = document.createElement('div');
 previewCol.className = 'col-md-4 mb-2';
 previewCol.innerHTML = `
 <div class="image-preview-wrapper position-relative">
 <img src="${e.target.result}" class="img-thumbnail"
alt="Preview">
 <button type="button" class="btn btn-danger btn-sm
position-absolute top-0 end-0 m-1 remove-image" data-index="${index}">
<i class="fas fa-times"></i>
 </button>
 ${index === 0 ? '<span class="badge bg-primaryposition-absolute top-0 start-0 m-1">Main Image</span>' : ''}
 </div>
 `;
 previewRow.appendChild(previewCol);
 selectedImages.push({
 file: file,
 base64: e.target.result
 });
 };
 reader.readAsDataURL(file);
 });
 });
 // Handle remove image button clicks
 imagePreviewContainer.addEventListener('click', function(e) {
 if (e.target.closest('.remove-image')) {
 const button = e.target.closest('.remove-image');
 const index = parseInt(button.dataset.index);
 selectedImages.splice(index, 1);
 button.closest('.col-md-4').remove();
 
 if (selectedImages.length === 0) {
 propertyImagesInput.value = '';
 }
 updatePreviewBadges();
 }
 });
 }
 // Update preview badges
 function updatePreviewBadges() {
 const previews =
imagePreviewContainer.querySelectorAll('.image-preview-wrapper');
 previews.forEach((preview, index) => {
 const existingBadge = preview.querySelector('.badge');
 if (existingBadge) existingBadge.remove();
 
 if (index === 0) {
 const badge = document.createElement('span');
 badge.className = 'badge bg-primary position-absolute top-0 start-0m-1';
 badge.textContent = 'Main Image';
 preview.appendChild(badge);
 }
 });
 }
 // Add Property Form Handler with Multiple Images
 const addPropertyForm = document.getElementById('addPropertyForm');
 const savePropertyBtn = document.getElementById('saveProperty');
 if (addPropertyForm && savePropertyBtn) {
 savePropertyBtn.addEventListener('click', function() {
 if (!addPropertyForm.checkValidity()) {
 addPropertyForm.reportValidity();
 return;
 }
 if (selectedImages.length === 0) {
 showToast('Please select at least one image', 'error');
 return;
 }
 savePropertyBtn.disabled = true;
 savePropertyBtn.innerHTML = '<span class="spinner-border spinner-border-sm"role="status" aria-hidden="true"></span> Saving...';
const newProperty = {
 id: properties.length + 1,
 title: document.getElementById('propertyTitle').value,
 price: parseInt(document.getElementById('propertyPrice').value),
 location: document.getElementById('propertyLocation').value,
 type: document.getElementById('propertyTypeInput').value,
 bedrooms: parseInt(document.getElementById('bedrooms').value),
 bathrooms: parseFloat(document.getElementById('bathrooms').value),
 sqft: parseInt(document.getElementById('squareFeet').value),
 image: selectedImages[0].base64,
 additionalImages: selectedImages.slice(1).map(img => img.base64)
 };
 setTimeout(() => {
    properties.push(newProperty);
 displayProperties(properties);
 updateResultsCount(properties.length);
 showToast('Property added successfully!', 'success');
 addPropertyForm.reset();
 imagePreviewContainer.querySelector('.image-preview-row').innerHTML =
'';
 selectedImages = [];
 const modal =
bootstrap.Modal.getInstance(document.getElementById('addPropertyModal'));
 modal.hide();
 savePropertyBtn.disabled = false;
 savePropertyBtn.innerHTML = 'Save Property';
 }, 1000);
 });
 }
 // Toast Notification Function
 function showToast(message, type = 'success') {
 const toastContainer = document.createElement('div');
 toastContainer.className = 'toast-container';
 
 const toast = document.createElement('div');
 toast.className = `toast show toast-${type}`;
 toast.innerHTML = `
 <div class="toast-body">
 ${message}
 </div>
 `;
 
 toastContainer.appendChild(toast);
 document.body.appendChild(toastContainer);
 
 setTimeout(() => {
 toastContainer.remove();
 }, 3000);
 }
 // Contact Form Handler
 document.addEventListener('submit', function(e) {
    if (e.target.id === 'contactForm') {
        e.preventDefault();
        showToast('Message sent successfully!', 'success');
        e.target.reset();
        }
        });
        // Add styles for image preview
        const style = document.createElement('style');
        style.textContent = `
        .image-preview-wrapper {
        height: 150px;
        overflow: hidden;
        position: relative;
        }
        .image-preview-wrapper img {
        width: 100%;
        height: 100%;
        object-fit: cover;
        }
        .remove-image {
        padding: 0.2rem 0.4rem;
        z-index: 1;
        }
        .carousel-item img {
        height: 400px;
        object-fit: cover;
        }
        @media (max-width: 768px) {
        .carousel-item img {
        height: 300px;
        }
        }
        `;
        document.head.appendChild(style);
        // Initial display of properties
        displayProperties(properties);
        updateResultsCount(properties.length);
       });