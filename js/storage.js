/**
 * iReview - Storage Module
 * Handles data persistence using localStorage
 */

const FeedbackStorage = {
    STORAGE_KEY: 'iReview_feedback',
    
    // Initialize storage
    init() {
        if (!localStorage.getItem(this.STORAGE_KEY)) {
            localStorage.setItem(this.STORAGE_KEY, JSON.stringify([]));
        }
    },
    
    // Get all feedback entries
    getAll() {
        this.init();
        return JSON.parse(localStorage.getItem(this.STORAGE_KEY)) || [];
    },
    
    // Add new feedback
    add(feedback) {
        const feedbacks = this.getAll();
        feedback.id = Date.now();
        feedback.timestamp = new Date().toISOString();
        feedbacks.push(feedback);
        localStorage.setItem(this.STORAGE_KEY, JSON.stringify(feedbacks));
        return feedback;
    },
    
    // Get feedback by ID
    getById(id) {
        const feedbacks = this.getAll();
        return feedbacks.find(f => f.id === id);
    },
    
    // Delete feedback by ID
    delete(id) {
        const feedbacks = this.getAll();
        const filtered = feedbacks.filter(f => f.id !== id);
        localStorage.setItem(this.STORAGE_KEY, JSON.stringify(filtered));
    },
    
    // Clear all feedback
    clearAll() {
        localStorage.setItem(this.STORAGE_KEY, JSON.stringify([]));
    },
    
    // Get analytics data
    getAnalytics() {
        const feedbacks = this.getAll();
        
        if (feedbacks.length === 0) {
            return {
                totalReviews: 0,
                avgRating: 0,
                npsScore: 0,
                positiveRate: 0,
                ratingDistribution: { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 },
                categoryBreakdown: {},
                aspectsPercentage: {},
                recentFeedback: []
            };
        }
        
        // Calculate total and average rating
        const totalReviews = feedbacks.length;
        const totalRating = feedbacks.reduce((sum, f) => sum + (parseInt(f.rating) || 0), 0);
        const avgRating = (totalRating / totalReviews).toFixed(1);
        
        // Calculate NPS Score
        const npsResponses = feedbacks.filter(f => f.nps !== null && f.nps !== undefined);
        let promoters = 0, detractors = 0;
        npsResponses.forEach(f => {
            const nps = parseInt(f.nps);
            if (nps >= 9) promoters++;
            else if (nps <= 6) detractors++;
        });
        const npsScore = npsResponses.length > 0 
            ? Math.round(((promoters - detractors) / npsResponses.length) * 100)
            : 0;
        
        // Calculate positive feedback rate (4-5 stars)
        const positiveFeedbacks = feedbacks.filter(f => parseInt(f.rating) >= 4).length;
        const positiveRate = Math.round((positiveFeedbacks / totalReviews) * 100);
        
        // Rating distribution
        const ratingDistribution = { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 };
        feedbacks.forEach(f => {
            const rating = parseInt(f.rating);
            if (rating >= 1 && rating <= 5) {
                ratingDistribution[rating]++;
            }
        });
        
        // Category breakdown
        const categoryBreakdown = {};
        feedbacks.forEach(f => {
            if (f.category) {
                categoryBreakdown[f.category] = (categoryBreakdown[f.category] || 0) + 1;
            }
        });
        
        // Aspects percentage
        const aspectsCount = {
            quality: 0,
            speed: 0,
            value: 0,
            support: 0,
            usability: 0
        };
        feedbacks.forEach(f => {
            if (f.aspects && Array.isArray(f.aspects)) {
                f.aspects.forEach(aspect => {
                    if (aspectsCount.hasOwnProperty(aspect)) {
                        aspectsCount[aspect]++;
                    }
                });
            }
        });
        const aspectsPercentage = {};
        Object.keys(aspectsCount).forEach(key => {
            aspectsPercentage[key] = Math.round((aspectsCount[key] / totalReviews) * 100);
        });
        
        // Recent feedback (last 10)
        const recentFeedback = [...feedbacks]
            .sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp))
            .slice(0, 10);
        
        return {
            totalReviews,
            avgRating,
            npsScore,
            positiveRate,
            ratingDistribution,
            categoryBreakdown,
            aspectsPercentage,
            recentFeedback
        };
    },
    
    // Export to CSV
    exportToCSV() {
        const feedbacks = this.getAll();
        if (feedbacks.length === 0) return null;
        
        const headers = [
            'ID', 'Name', 'Email', 'Rating', 'Category', 'NPS',
            'Aspects', 'Feedback', 'Improvements', 'Contact Permission', 'Timestamp'
        ];
        
        const rows = feedbacks.map(f => [
            f.id,
            f.name,
            f.email,
            f.rating,
            f.category,
            f.nps,
            (f.aspects || []).join('; '),
            (f.feedback || '').replace(/"/g, '""'),
            (f.improvements || '').replace(/"/g, '""'),
            f.contactPermission ? 'Yes' : 'No',
            f.timestamp
        ]);
        
        const csvContent = [
            headers.join(','),
            ...rows.map(row => row.map(cell => `"${cell}"`).join(','))
        ].join('\n');
        
        return csvContent;
    },
    
    // Export to JSON
    exportToJSON() {
        const feedbacks = this.getAll();
        return JSON.stringify(feedbacks, null, 2);
    }
};

// Initialize storage on load
FeedbackStorage.init();
