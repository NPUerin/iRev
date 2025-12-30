# iReview - Customer Feedback Platform

A sleek, modern customer feedback collection and analysis platform with Google Reviews integration.

![iReview](https://img.shields.io/badge/version-1.0.0-blue.svg)

## Features

### 📝 Feedback Collection Form
- **5-Star Rating System** - Interactive star rating with hover effects
- **NPS Score** (Net Promoter Score) - 0-10 scale with color-coded responses
- **Category Selection** - Organize feedback by type (Product, Service, Delivery, etc.)
- **Satisfaction Aspects** - Multi-select checkboxes for specific feedback areas
- **Detailed Feedback** - Text areas for comments and improvement suggestions
- **Contact Permission** - Option for customers to opt-in for follow-up

### 📊 Analytics Dashboard
- **Key Metrics** - Total reviews, average rating, NPS score, positive feedback rate
- **Rating Distribution** - Visual bar chart showing rating breakdown
- **Category Breakdown** - See which areas receive the most feedback
- **Satisfaction Aspects** - Circular progress indicators for each aspect
- **Recent Feedback** - Scrollable list of latest customer feedback

### 🔗 Google Reviews Integration
- After positive feedback (4-5 stars), customers are prompted to leave a Google Review
- Configurable threshold for when to show the Google Review prompt
- Direct link to your Google Business review page

### 💾 Data Management
- **Local Storage** - All data persisted in browser localStorage
- **Export to CSV** - Download feedback data as spreadsheet
- **Export to JSON** - Download raw data for further analysis
- **Clear Data** - Option to reset all feedback data

## Getting Started

1. **Open the project in VS Code**
   ```bash
   cd iReview
   code .
   ```

2. **Run the application**
   - Simply open `index.html` in your web browser
   - Or use VS Code's Live Server extension for hot reload

3. **Configure Google Reviews** (Optional)
   
   Edit `js/app.js` and update the CONFIG object with your Google Place ID:
   ```javascript
   const CONFIG = {
       googlePlaceId: 'YOUR_GOOGLE_PLACE_ID',
       showGoogleReviewForHighRatingsOnly: true,
       minRatingForGoogleReview: 4
   };
   ```

   To find your Google Place ID, visit:
   https://developers.google.com/maps/documentation/places/web-service/place-id

## Project Structure

```
iReview/
├── index.html          # Main HTML file
├── css/
│   └── styles.css      # All styling
├── js/
│   ├── storage.js      # Data persistence module
│   └── app.js          # Main application logic
├── package.json        # Project configuration
└── README.md          # This file
```

## Technologies Used

- **HTML5** - Semantic markup
- **CSS3** - Modern styling with CSS variables, flexbox, grid
- **Vanilla JavaScript** - No dependencies required
- **localStorage** - Browser-based data persistence
- **Font Awesome** - Icons
- **Google Fonts** - Inter font family

## Browser Support

- Chrome (recommended)
- Firefox
- Safari
- Edge

## Customization

### Changing Colors
Edit the CSS variables in `css/styles.css`:
```css
:root {
    --primary: #6366f1;
    --secondary: #10b981;
    --accent: #f59e0b;
    /* ... */
}
```

### Adding Categories
Edit the category options in `index.html` and update the `categoryNames` object in `js/app.js`.

### Modifying Satisfaction Aspects
Update the checkbox inputs in `index.html` and the aspects arrays in both `js/storage.js` and `js/app.js`.

## Future Enhancements

- [ ] Backend integration for server-side storage
- [ ] Email notifications for new feedback
- [ ] Advanced analytics with charts
- [ ] Multi-language support
- [ ] Dark/Light theme toggle
- [ ] Feedback sentiment analysis

## License

ISC License

---

Made with ❤️ for better customer experiences
