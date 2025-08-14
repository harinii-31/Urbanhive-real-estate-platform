// DOM Elements
const showFormButton = document.getElementById('showFormButton');
const propertyFormModal = document.getElementById('propertyFormModal');
const propertyDetailsModal = document.getElementById('propertyDetailsModal');
const scheduleMeetingModal = document.getElementById('scheduleMeetingModal');
const closeBtns = document.querySelectorAll('.close-btn');
const propertyForm = document.getElementById('propertyForm');
const propertyList = document.getElementById('propertyList');
const imageInput = document.getElementById('images');
const imagePreview = document.getElementById('imagePreview');
const resetFiltersBtn = document.getElementById('resetFilters');
const noResultsMessage = document.getElementById('noResultsMessage');
const addAmenityBtn = document.getElementById('addAmenityBtn');
const newAmenityInput = document.getElementById('newAmenity');
const customAmenitiesList = document.getElementById('customAmenitiesList');

// Store custom amenities
let customAmenities = new Set();

// Example Properties Data
const exampleProperties = [
   {
       title: "Luxury 3 BHK Apartment in Bandra",
       location: "Bandra West, Mumbai",
       propertyType: "Apartment",
       bhk: "3 BHK",
       price: "₹2.5 Cr",
       priceValue: 250,
       size: "1800 Sq.Ft.",
       possession: "Ready to Move",
       description: "Luxurious 3 BHK apartment with premium amenities, sea view, and modern interiors.",
       amenities: ["Parking", "Swimming Pool", "Gym", "Security", "Garden", "Power Backup"],
       images: [
           "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267",
           "https://images.unsplash.com/photo-1502005229762-cf1b2da7c5d6",
           "https://images.unsplash.com/photo-1512917774080-9991f1c4c750"
       ]
   },
   {
       title: "Modern 2 BHK in Whitefield",
       location: "Whitefield, Bangalore",
       propertyType: "Apartment",
       bhk: "2 BHK",
       price: "₹85 L",
       priceValue: 85,
       size: "1200 Sq.Ft.",
       possession: "Ready to Move",
       description: "Beautiful 2 BHK apartment in a gated community with modern amenities.",
       amenities: ["Parking", "Gym", "Security", "Power Backup"],
       images: [
           "https://images.unsplash.com/photo-1493809842364-78817add7ffb",
           "https://images.unsplash.com/photo-1484154218962-a197022b5858"
       ]
   }
];

// Store all properties in a mutable array
let properties = [...exampleProperties];

// Initialize Filters Object
const filters = {
   propertyType: [],
   bhk: [],
   budget: [],
   possession: []
};

// Modal Functions
function openModal(modal) {
   modal.style.display = 'block';
   document.body.style.overflow = 'hidden';
}

function closeModal(modal) {
   modal.style.display = 'none';
   document.body.style.overflow = 'auto';
}

// Custom Amenities Handling
function addCustomAmenity() {
   const amenity = newAmenityInput.value.trim();
   if (amenity && !customAmenities.has(amenity)) {
       customAmenities.add(amenity);
       renderCustomAmenities();
       newAmenityInput.value = '';
   }
   newAmenityInput.focus();
}

function removeCustomAmenity(amenity) {
   customAmenities.delete(amenity);
   renderCustomAmenities();
}

function renderCustomAmenities() {
   customAmenitiesList.innerHTML = '';
   customAmenities.forEach(amenity => {
       const amenityTag = document.createElement('div');
       amenityTag.className = 'custom-amenity-tag';
       amenityTag.innerHTML = `
           ${amenity}
           <button type="button" class="remove-amenity" onclick="removeCustomAmenity('${amenity}')">
               <i class="fas fa-times"></i>
           </button>
       `;
       customAmenitiesList.appendChild(amenityTag);
   });
}

// Event Listeners
showFormButton.addEventListener('click', () => openModal(propertyFormModal));

closeBtns.forEach(btn => {
   btn.addEventListener('click', () => closeModal(btn.closest('.modal')));
});

window.addEventListener('click', (e) => {
   if (e.target.classList.contains('modal')) {
       closeModal(e.target);
   }
});

addAmenityBtn.addEventListener('click', addCustomAmenity);

newAmenityInput.addEventListener('keypress', (e) => {
   if (e.key === 'Enter') {
       e.preventDefault();
       addCustomAmenity();
   }
});

// Image Preview Handler
imageInput.addEventListener('change', function(e) {
   const files = Array.from(e.target.files);
   updateImagePreview(files);
});

function updateImagePreview(files) {
   imagePreview.innerHTML = '';
   files.forEach((file, index) => {
       const container = document.createElement('div');
       container.className = 'preview-image-container';
      
       const img = document.createElement('img');
       img.src = URL.createObjectURL(file);
       img.className = 'preview-image';
      
       const removeBtn = document.createElement('button');
       removeBtn.className = 'remove-image';
       removeBtn.innerHTML = '×';
       removeBtn.onclick = () => removeImage(index);
      
       container.appendChild(img);
       container.appendChild(removeBtn);
       imagePreview.appendChild(container);
   });
}

function removeImage(index) {
   const dt = new DataTransfer();
   const input = imageInput;
   const { files } = input;
  
   for (let i = 0; i < files.length; i++) {
       if (index !== i)
           dt.items.add(files[i]);
   }
  
   input.files = dt.files;
   updateImagePreview(Array.from(dt.files));
}

// Form Validation
function validateForm() {
   const requiredFields = [
       'title', 'location', 'propertyType', 'bhk',
       'price', 'size', 'possession', 'description'
   ];

   let isValid = true;
   requiredFields.forEach(field => {
       const input = document.getElementById(field);
       if (!input.value.trim()) {
           isValid = false;
           input.classList.add('invalid');
       } else {
           input.classList.remove('invalid');
       }
   });

   if (imageInput.files.length === 0) {
       isValid = false;
       imageInput.classList.add('invalid');
   } else {
       imageInput.classList.remove('invalid');
   }

   return isValid;
}

// Property Form Submission
propertyForm.addEventListener('submit', async function(e) {
   e.preventDefault();

   if (!validateForm()) {
       showNotification('Please fill in all required fields', 'error');
       return;
   }

   // Get form values
   const newProperty = {
       title: document.getElementById('title').value,
       location: document.getElementById('location').value,
       propertyType: document.getElementById('propertyType').value,
       bhk: document.getElementById('bhk').value,
       price: document.getElementById('price').value,
       priceValue: parseFloat(document.getElementById('price').value.replace(/[^0-9.]/g, '')),
       size: document.getElementById('size').value,
       possession: document.getElementById('possession').value,
       description: document.getElementById('description').value,
       amenities: [
           ...Array.from(document.querySelectorAll('input[name="amenities"]:checked')).map(cb => cb.value),
           ...Array.from(customAmenities)
       ],
       images: []
   };

   // Handle image files
   const imageFiles = document.getElementById('images').files;
   for (let i = 0; i < imageFiles.length; i++) {
       const file = imageFiles[i];
       const imageUrl = URL.createObjectURL(file);
       newProperty.images.push(imageUrl);
   }

   // Add the new property to the properties array
   properties.unshift(newProperty);

   // Refresh property list
   refreshPropertyList();

   // Show success notification
   showNotification('Property added successfully!', 'success');

   // Reset form and close modal
   this.reset();
   imagePreview.innerHTML = '';
   customAmenities.clear();
   renderCustomAmenities();
   closeModal(propertyFormModal);
});

// Create Property Card
function createPropertyCard(data) {
   const propertyCard = document.createElement('div');
   propertyCard.className = 'property-card';
   propertyCard.setAttribute('data-location', data.location);
   propertyCard.setAttribute('data-bhk', data.bhk);
   propertyCard.setAttribute('data-property-type', data.propertyType);
   propertyCard.setAttribute('data-possession', data.possession);
   propertyCard.setAttribute('data-price', data.priceValue);

   propertyCard.innerHTML = `
       <div class="property-image-container">
           <img src="${data.images[0]}" alt="${data.title}" class="property-image">
       </div>
       <div class="property-details">
           <h3>${data.title}</h3>
           <div class="property-info">
               <span><i class="fas fa-rupee-sign"></i> ${data.price}</span>
               <span><i class="fas fa-ruler-combined"></i> ${data.size}</span>
               <span><i class="fas fa-bed"></i> ${data.bhk}</span>
           </div>
           <p class="property-description">${data.description}</p>
           <div class="property-features">
               ${data.amenities.map(amenity =>
                   `<span><i class="fas fa-check"></i> ${amenity}</span>`
               ).join('')}
           </div>
           <div class="property-buttons">
               <button class="contact-btn whatsapp" onclick="contactViaWhatsApp('${data.title}')">
                   <i class="fab fa-whatsapp"></i> WhatsApp
               </button>
               <button class="contact-btn call" onclick="contactOwner('${data.title}')">
                   <i class="fas fa-phone"></i> Call
               </button>
               <button class="contact-btn schedule" onclick="scheduleMeeting('${data.title}')">
                   <i class="fas fa-calendar-alt"></i> Schedule Visit
               </button>
           </div>
       </div>
   `;

   propertyCard.addEventListener('click', (e) => {
       if (!e.target.closest('.property-buttons')) {
           showPropertyDetails(data);
       }
   });

   return propertyCard;
}

// Show Property Details
function showPropertyDetails(data) {
   const detailsContent = document.getElementById('propertyDetailsContent');
  
   detailsContent.innerHTML = `
       <div class="property-details-content">
           <h2>${data.title}</h2>
           <div class="property-images-gallery">
               ${data.images.map(img => `
                   <img src="${img}" alt="Property Image" class="gallery-image">
               `).join('')}
           </div>
           <div class="property-info-detailed">
               <div class="info-section">
                   <h3>Details</h3>
                   <p><i class="fas fa-rupee-sign"></i> Price: ${data.price}</p>
                   <p><i class="fas fa-ruler-combined"></i> Size: ${data.size}</p>
                   <p><i class="fas fa-building"></i> Type: ${data.propertyType}</p>
                   <p><i class="fas fa-bed"></i> Configuration: ${data.bhk}</p>
                   <p><i class="fas fa-key"></i> Possession: ${data.possession}</p>
               </div>
               <div class="amenities-section">
                   <h3>Amenities</h3>
                   <div class="amenities-grid">
                       ${data.amenities.map(amenity => `
                           <span class="amenity-tag">
                               <i class="fas fa-check-circle"></i> ${amenity}
                           </span>
                       `).join('')}
                   </div>
               </div>
               <div class="description-section">
                   <h3>Description</h3>
                   <p>${data.description}</p>
               </div>
           </div>
       </div>
   `;
  
   openModal(propertyDetailsModal);
}

// Filter Properties
function filterProperties() {
   const searchInput = document.getElementById('locationFilter').value.toLowerCase();
   const propertyCards = document.querySelectorAll('.property-card');
   let found = false;

   propertyCards.forEach(card => {
       const matchesSearch = card.textContent.toLowerCase().includes(searchInput);
       const matchesPropertyType = filters.propertyType.length === 0 ||
           filters.propertyType.includes(card.getAttribute('data-property-type'));
       const matchesBHK = filters.bhk.length === 0 ||
           filters.bhk.includes(card.getAttribute('data-bhk'));
       const matchesPossession = filters.possession.length === 0 ||
           filters.possession.includes(card.getAttribute('data-possession'));
       const price = parseFloat(card.getAttribute('data-price'));
       const matchesBudget = filters.budget.length === 0 ||
           filters.budget.some(range => {
               const [min, max] = range.split('-').map(Number);
               return price >= min && (max ? price <= max : true);
           });

       const isVisible = matchesSearch && matchesPropertyType &&
           matchesBHK && matchesPossession && matchesBudget;

       card.style.display = isVisible ? 'block' : 'none';
       if (isVisible) found = true;
   });

   noResultsMessage.style.display = found ? 'none' : 'block';
}

// Reset Filters
resetFiltersBtn.addEventListener('click', () => {
   document.querySelectorAll('.dropdown-content input[type="checkbox"]').forEach(checkbox => {
       checkbox.checked = false;
   });
   document.getElementById('locationFilter').value = '';
   Object.keys(filters).forEach(key => filters[key] = []);
   filterProperties();
});

// Filter Change Handlers
document.querySelectorAll('.dropdown-content input[type="checkbox"]').forEach(checkbox => {
   checkbox.addEventListener('change', () => {
       const filterType = checkbox.name;
       const value = checkbox.value;
      
       if (checkbox.checked) {
           if (!filters[filterType].includes(value)) {
               filters[filterType].push(value);
           }
       } else {
           const index = filters[filterType].indexOf(value);
           if (index > -1) {
               filters[filterType].splice(index, 1);
           }
       }
      
       filterProperties();
   });
});

// Search Input Handler
document.getElementById('locationFilter').addEventListener('input', filterProperties);

// Contact Functions
function contactViaWhatsApp(propertyTitle) {
   const message = `Hi, I'm interested in your property: ${propertyTitle}`;
   const whatsappUrl = `https://wa.me/?text=${encodeURIComponent(message)}`;
   window.open(whatsappUrl, '_blank');
}

function contactOwner(propertyTitle) {
   showNotification(`Connecting you with the owner of ${propertyTitle}...`, 'info');
}

function scheduleMeeting(propertyTitle) {
   const scheduleMeetingForm = document.getElementById('scheduleMeetingForm');
   scheduleMeetingForm.dataset.propertyTitle = propertyTitle;
   closeModal(propertyDetailsModal);
   openModal(scheduleMeetingModal);
}

// Schedule Meeting Form Handler
document.getElementById('scheduleMeetingForm').addEventListener('submit', function(e) {
   e.preventDefault();
   const propertyTitle = this.dataset.propertyTitle;
   const formData = {
       name: document.getElementById('visitorName').value,
       email: document.getElementById('visitorEmail').value,
       phone: document.getElementById('visitorPhone').value,
       date: document.getElementById('visitDate').value,
       time: document.getElementById('visitTime').value,
       notes: document.getElementById('visitNotes').value
   };

   closeModal(scheduleMeetingModal);
   showNotification(`Viewing scheduled for ${propertyTitle}!`, 'success');
   this.reset();
});

// Notification System
function showNotification(message, type = 'info') {
   const notification = document.createElement('div');
   notification.className = `notification ${type}`;
   notification.innerHTML = `
       <i class="fas fa-${type === 'success' ? 'check-circle' :
                        type === 'error' ? 'exclamation-circle' :
                        'info-circle'}"></i>
       ${message}
   `;
   document.body.appendChild(notification);

   setTimeout(() => {
       notification.remove();
   }, 3000);
}

// Refresh Property List
function refreshPropertyList() {
   propertyList.innerHTML = '';
   properties.forEach(property => {
       const card = createPropertyCard(property);
       propertyList.appendChild(card);
   });
}

// Initialize
document.addEventListener('DOMContentLoaded', () => {
   refreshPropertyList();
   document.getElementById('visitDate').min = new Date().toISOString().split('T')[0];
});

