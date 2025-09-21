# 🚗⚡ Electric Vehicle Analytics Dashboard

A comprehensive, interactive dashboard for analyzing Washington State's Electric Vehicle population data. Built with React, TypeScript, and Tailwind CSS.

## 🌟 Features

### 📊 Interactive Analytics
- **Real-time Data Filtering**: Filter by model year, vehicle make, and vehicle type
- **Dynamic Statistics**: Key metrics update automatically based on applied filters
- **Visual Insights**: Custom-built charts and visualizations

### 📈 Data Visualizations
- **Pie Chart**: Vehicle type distribution (BEV vs PHEV)
- **Bar Chart**: EV registrations by year timeline
- **County Analysis**: Top counties by EV adoption with BEV percentage
- **Popular Models**: Ranked table of most registered EV models

### 🎯 Key Metrics Dashboard
- Total registered electric vehicles
- Battery Electric Vehicle (BEV) count and percentage
- Plug-in Hybrid Electric Vehicle (PHEV) count and percentage
- Average electric range across all vehicles

### 📱 Responsive Design
- Mobile-first approach with Tailwind CSS
- Optimized for desktop, tablet, and mobile devices
- Smooth animations and hover effects

## 🚀 Getting Started

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn package manager

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd ev-dashboard
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm start
   ```

4. **Open your browser**
   Navigate to `http://localhost:3000` to view the dashboard

### Build for Production
```bash
npm run build
```

## 📁 Project Structure

```
ev-dashboard/
├── public/
│   └── data/
│       └── ev_data.csv          # Electric vehicle dataset
├── src/
│   ├── components/
│   │   ├── Charts.tsx           # Custom chart components
│   │   ├── Dashboard.tsx        # Main dashboard component
│   │   ├── DataTable.tsx        # Interactive data table
│   │   ├── FilterPanel.tsx      # Filter controls
│   │   └── StatsCard.tsx        # Metric display cards
│   ├── types/
│   │   └── index.ts             # TypeScript type definitions
│   ├── utils/
│   │   └── dataProcessor.ts     # Data processing utilities
│   ├── App.tsx                  # Main application component
│   ├── index.css               # Global styles with Tailwind
│   └── index.tsx               # Application entry point
├── tailwind.config.js          # Tailwind CSS configuration
└── package.json               # Project dependencies
```## 🔍 Data Analysis Insights

### Dataset Overview
- **Source**: Washington State Department of Licensing
- **Size**: 50,000+ electric vehicle registrations
- **Scope**: Battery Electric Vehicles (BEV) and Plug-in Hybrid Electric Vehicles (PHEV)
- **Geographic Coverage**: Washington State counties and cities

### Key Findings
- **Tesla Dominance**: Tesla leads the market with Model Y, Model 3, and Model S being top performers
- **BEV vs PHEV**: Battery Electric Vehicles significantly outnumber Plug-in Hybrids
- **Geographic Distribution**: King County (Seattle area) has the highest EV adoption
- **Growth Trend**: Steady increase in EV registrations over recent years

### Analytical Depth
- **Vehicle Type Analysis**: Distribution between BEV and PHEV technologies
- **Temporal Trends**: Year-over-year registration patterns
- **Geographic Insights**: County-level adoption rates and preferences
- **Market Share**: Make and model popularity rankings
- **Range Analysis**: Average electric range capabilities

## 🛠️ Technical Implementation

### Frontend Architecture
- **React 18**: Modern React with functional components and hooks
- **TypeScript**: Type-safe development with comprehensive interfaces
- **Tailwind CSS**: Utility-first CSS framework for responsive design
- **Custom Charts**: SVG-based visualizations without external dependencies

### Data Processing
- **CSV Parsing**: Custom parser for handling large datasets
- **Real-time Filtering**: Efficient data filtering with React useMemo
- **Statistical Calculations**: Dynamic metric computation
- **Performance Optimization**: Chunked data loading for better UX

### Design Principles
- **User-Centric**: Intuitive interface with clear navigation
- **Accessibility**: Semantic HTML and proper contrast ratios
- **Performance**: Optimized rendering and data processing
- **Scalability**: Modular component architecture

## 🎨 Design Features

### Visual Elements
- **Color Scheme**: Professional blue and green palette representing electric/eco themes
- **Typography**: Clean, readable fonts with proper hierarchy
- **Icons**: Emoji-based icons for universal recognition
- **Animations**: Subtle hover effects and loading states

### User Experience
- **Interactive Filtering**: Real-time data updates without page refresh
- **Responsive Layout**: Seamless experience across all device sizes
- **Loading States**: Clear feedback during data processing
- **Error Handling**: Graceful error messages and recovery

## 📊 Dashboard Components

### 1. Filter Panel
- **Year Filter**: Select specific model years (2010-2024)
- **Make Filter**: Filter by vehicle manufacturer
- **Type Filter**: Choose between BEV and PHEV

### 2. Statistics Cards
- **Total EVs**: Overall count of registered vehicles
- **Battery EVs**: BEV count with percentage
- **Plug-in Hybrids**: PHEV count with percentage
- **Average Range**: Mean electric range across all vehicles

### 3. Visualizations
- **Pie Chart**: Vehicle type distribution with percentages
- **Bar Chart**: Yearly registration trends
- **County Chart**: Geographic distribution with progress bars
- **Data Table**: Top models with detailed metrics

## 🚀 Deployment Options

### Netlify (Recommended)
1. Build the project: `npm run build`
2. Deploy the `build` folder to Netlify
3. Configure redirects for single-page application

### Vercel
1. Connect GitHub repository to Vercel
2. Automatic deployment on push to main branch
3. Built-in performance optimizations

### GitHub Pages
1. Install gh-pages: `npm install --save-dev gh-pages`
2. Add deploy script to package.json
3. Deploy with: `npm run deploy`

## 🔧 Customization

### Adding New Metrics
1. Update `types/index.ts` with new interfaces
2. Extend `dataProcessor.ts` with calculation functions
3. Create new components in `components/` directory
4. Integrate into main Dashboard component

### Styling Modifications
- Edit `tailwind.config.js` for theme customization
- Update `index.css` for global styles
- Modify component-specific styles in respective files

### Data Source Changes
- Replace CSV file in `public/data/`
- Update parsing logic in `dataProcessor.ts`
- Adjust type definitions if schema changes

## 📈 Performance Considerations

- **Data Chunking**: Large datasets loaded in manageable chunks
- **Memoization**: React.useMemo for expensive calculations
- **Lazy Loading**: Components loaded on demand
- **Optimized Rendering**: Efficient re-rendering strategies

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📄 License

This project is open source and available under the MIT License.

---

**Built with ❤️ for electric vehicle analytics and sustainable transportation insights.**