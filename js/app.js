/**
 * iReview - Main Application
 * Handles UI interactions, form submission, and dashboard
 */

document.addEventListener('DOMContentLoaded', () => {
    // Configuration - Replace with your actual Google Place ID
    const CONFIG = {
        // To get your Place ID, visit: https://developers.google.com/maps/documentation/places/web-service/place-id
        googlePlaceId: 'YOUR_GOOGLE_PLACE_ID',
        // Set to true to show Google Review button only for high ratings (4-5 stars)
        showGoogleReviewForHighRatingsOnly: true,
        minRatingForGoogleReview: 4
    };

    // DOM Elements
    const elements = {
        navLinks: document.querySelectorAll('.nav-link'),
        pages: document.querySelectorAll('.page'),
        feedbackForm: document.getElementById('feedback-form'),
        starRating: document.getElementById('star-rating'),
        ratingText: document.getElementById('rating-text'),
        ratingValue: document.getElementById('rating-value'),
        npsScale: document.getElementById('nps-scale'),
        npsValue: document.getElementById('nps-value'),
        successModal: document.getElementById('success-modal'),
        modalClose: document.getElementById('modal-close'),
        googleReviewBtn: document.getElementById('google-review-btn'),
        googleReviewSection: document.querySelector('.google-review-section'),
        exportCSV: document.getElementById('export-csv'),
        exportJSON: document.getElementById('export-json'),
        clearData: document.getElementById('clear-data')
    };

    // Rating text mapping
    const ratingTexts = {
        1: 'Poor - We\'re sorry to hear that',
        2: 'Fair - We can do better',
        3: 'Good - Thanks for the feedback',
        4: 'Very Good - We\'re glad you liked it',
        5: 'Excellent - Thank you so much!'
    };

    // Category display names
    const categoryNames = {
        product: 'Product Quality',
        service: 'Customer Service',
        delivery: 'Delivery Experience',
        website: 'Website/App',
        pricing: 'Pricing',
        other: 'Other'
    };

    // Initialize the application
    function init() {
        setupNavigation();
        setupStarRating();
        setupNPSScale();
        setupFormSubmission();
        setupModalClose();
        setupExportButtons();
        setupClearData();
        updateDashboard();
    }

    // Navigation between pages
    function setupNavigation() {
        elements.navLinks.forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                const page = link.dataset.page;
                
                // Update active nav link
                elements.navLinks.forEach(l => l.classList.remove('active'));
                link.classList.add('active');
                
                // Show selected page
                elements.pages.forEach(p => p.classList.remove('active'));
                document.getElementById(`${page}-page`).classList.add('active');
                
                // Update dashboard when switching to it
                if (page === 'dashboard') {
                    updateDashboard();
                }
            });
        });
    }

    // Star Rating functionality
    function setupStarRating() {
        const stars = elements.starRating.querySelectorAll('i');
        
        stars.forEach(star => {
            star.addEventListener('mouseenter', () => {
                const rating = parseInt(star.dataset.rating);
                highlightStars(rating);
            });
            
            star.addEventListener('mouseleave', () => {
                const currentRating = parseInt(elements.ratingValue.value) || 0;
                highlightStars(currentRating);
            });
            
            star.addEventListener('click', () => {
                const rating = parseInt(star.dataset.rating);
                elements.ratingValue.value = rating;
                highlightStars(rating);
                elements.ratingText.textContent = ratingTexts[rating];
                elements.ratingText.style.color = rating >= 4 ? '#10b981' : rating >= 3 ? '#f59e0b' : '#ef4444';
            });
        });
    }

    function highlightStars(rating) {
        const stars = elements.starRating.querySelectorAll('i');
        stars.forEach(star => {
            const starRating = parseInt(star.dataset.rating);
            if (starRating <= rating) {
                star.classList.add('active');
            } else {
                star.classList.remove('active');
            }
        });
    }

    // NPS Scale functionality
    function setupNPSScale() {
        const buttons = elements.npsScale.querySelectorAll('.nps-btn');
        
        buttons.forEach(btn => {
            btn.addEventListener('click', () => {
                const value = parseInt(btn.dataset.value);
                elements.npsValue.value = value;
                
                // Remove all active states
                buttons.forEach(b => {
                    b.classList.remove('active', 'detractor', 'passive', 'promoter');
                });
                
                // Add appropriate class based on NPS category
                btn.classList.add('active');
                if (value <= 6) {
                    btn.classList.add('detractor');
                } else if (value <= 8) {
                    btn.classList.add('passive');
                } else {
                    btn.classList.add('promoter');
                }
            });
        });
    }

    // Form submission
    function setupFormSubmission() {
        elements.feedbackForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            // Validate rating
            if (!elements.ratingValue.value) {
                alert('Please select a rating before submitting.');
                return;
            }
            
            // Collect form data
            const formData = new FormData(elements.feedbackForm);
            const feedback = {
                name: formData.get('name'),
                email: formData.get('email'),
                rating: formData.get('rating'),
                category: formData.get('category'),
                nps: formData.get('nps'),
                aspects: formData.getAll('aspects'),
                feedback: formData.get('feedback'),
                improvements: formData.get('improvements'),
                contactPermission: formData.get('contactPermission') === 'on'
            };
            
            // Save to storage
            FeedbackStorage.add(feedback);
            
            // Show success modal
            showSuccessModal(parseInt(feedback.rating));
            
            // Reset form
            elements.feedbackForm.reset();
            resetFormUI();
        });
    }

    function resetFormUI() {
        // Reset stars
        const stars = elements.starRating.querySelectorAll('i');
        stars.forEach(star => star.classList.remove('active'));
        elements.ratingText.textContent = 'Select a rating';
        elements.ratingText.style.color = '';
        
        // Reset NPS
        const npsButtons = elements.npsScale.querySelectorAll('.nps-btn');
        npsButtons.forEach(btn => {
            btn.classList.remove('active', 'detractor', 'passive', 'promoter');
        });
    }

    // Success Modal
    function showSuccessModal(rating) {
        // Update Google Review button
        const googleReviewUrl = `https://search.google.com/local/writereview?placeid=${CONFIG.googlePlaceId}`;
        elements.googleReviewBtn.href = googleReviewUrl;
        
        // Show/hide Google Review section based on rating
        if (CONFIG.showGoogleReviewForHighRatingsOnly && rating < CONFIG.minRatingForGoogleReview) {
            elements.googleReviewSection.style.display = 'none';
        } else {
            elements.googleReviewSection.style.display = 'block';
        }
        
        elements.successModal.classList.add('active');
    }

    function setupModalClose() {
        elements.modalClose.addEventListener('click', () => {
            elements.successModal.classList.remove('active');
        });
        
        // Close on outside click
        elements.successModal.addEventListener('click', (e) => {
            if (e.target === elements.successModal) {
                elements.successModal.classList.remove('active');
            }
        });
    }

    // Dashboard Update
    function updateDashboard() {
        const analytics = FeedbackStorage.getAnalytics();
        
        // Update stat cards
        document.getElementById('total-reviews').textContent = analytics.totalReviews;
        document.getElementById('avg-rating').textContent = analytics.avgRating;
        document.getElementById('nps-score').textContent = analytics.npsScore;
        document.getElementById('positive-rate').textContent = `${analytics.positiveRate}%`;
        
        // Update rating distribution bars
        const maxRating = Math.max(...Object.values(analytics.ratingDistribution), 1);
        for (let i = 1; i <= 5; i++) {
            const count = analytics.ratingDistribution[i] || 0;
            const percentage = (count / maxRating) * 100;
            const bar = document.querySelector(`.bar[data-rating="${i}"]`);
            const countEl = document.querySelector(`.bar-count[data-rating="${i}"]`);
            if (bar) bar.style.width = `${percentage}%`;
            if (countEl) countEl.textContent = count;
        }
        
        // Update category breakdown
        const maxCategory = Math.max(...Object.values(analytics.categoryBreakdown), 1);
        const categories = ['product', 'service', 'delivery', 'website', 'pricing', 'other'];
        categories.forEach(cat => {
            const count = analytics.categoryBreakdown[cat] || 0;
            const percentage = (count / maxCategory) * 100;
            const bar = document.querySelector(`.category-bar[data-category="${cat}"]`);
            const countEl = document.querySelector(`.category-count[data-category="${cat}"]`);
            if (bar) bar.style.width = `${percentage}%`;
            if (countEl) countEl.textContent = count;
        });
        
        // Update aspects circles
        const aspects = ['quality', 'speed', 'value', 'support', 'usability'];
        aspects.forEach(aspect => {
            const percentage = analytics.aspectsPercentage[aspect] || 0;
            const circle = document.querySelector(`.aspect-circle[data-aspect="${aspect}"]`);
            if (circle) {
                circle.style.background = `conic-gradient(#6366f1 ${percentage}%, #334155 ${percentage}%)`;
                circle.querySelector('span').textContent = `${percentage}%`;
            }
        });
        
        // Update recent feedback list
        updateFeedbackList(analytics.recentFeedback);
    }

    function updateFeedbackList(feedbacks) {
        const container = document.getElementById('feedback-list');
        
        if (feedbacks.length === 0) {
            container.innerHTML = '<p class="no-feedback">No feedback yet. Be the first to share!</p>';
            return;
        }
        
        container.innerHTML = feedbacks.map(f => {
            const date = new Date(f.timestamp).toLocaleDateString('en-US', {
                year: 'numeric',
                month: 'short',
                day: 'numeric'
            });
            
            const stars = '★'.repeat(parseInt(f.rating)) + '☆'.repeat(5 - parseInt(f.rating));
            
            return `
                <div class="feedback-item">
                    <div class="feedback-item-header">
                        <span class="feedback-item-name">${escapeHtml(f.name)}</span>
                        <span class="feedback-item-date">${date}</span>
                    </div>
                    <div class="feedback-item-rating">${stars}</div>
                    ${f.category ? `<span class="feedback-item-category">${categoryNames[f.category] || f.category}</span>` : ''}
                    ${f.feedback ? `<p class="feedback-item-text">${escapeHtml(f.feedback)}</p>` : ''}
                </div>
            `;
        }).join('');
    }

    // Export functionality
    function setupExportButtons() {
        elements.exportCSV.addEventListener('click', () => {
            const csv = FeedbackStorage.exportToCSV();
            if (!csv) {
                alert('No feedback data to export.');
                return;
            }
            downloadFile(csv, 'iReview_feedback.csv', 'text/csv');
        });
        
        elements.exportJSON.addEventListener('click', () => {
            const json = FeedbackStorage.exportToJSON();
            if (json === '[]') {
                alert('No feedback data to export.');
                return;
            }
            downloadFile(json, 'iReview_feedback.json', 'application/json');
        });
    }

    function downloadFile(content, filename, type) {
        const blob = new Blob([content], { type });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = filename;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
    }

    // Clear data functionality
    function setupClearData() {
        elements.clearData.addEventListener('click', () => {
            if (confirm('Are you sure you want to delete all feedback data? This action cannot be undone.')) {
                FeedbackStorage.clearAll();
                updateDashboard();
                alert('All feedback data has been cleared.');
            }
        });
    }

    // Utility function to escape HTML
    function escapeHtml(text) {
        const div = document.createElement('div');
        div.textContent = text;
        return div.innerHTML;
    }

    // Initialize the app
    init();
});
