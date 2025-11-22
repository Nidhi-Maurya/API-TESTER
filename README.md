# Postman Clone

A fully functional Postman API testing clone built with React 19 and JavaScript, featuring a modern responsive design and comprehensive API testing capabilities.

## Features

### 🚀 Core Functionality
- **HTTP Request Builder**: Support for GET, POST, PUT, DELETE, and PATCH methods
- **Request Management**: Create, edit, delete, and organize API requests
- **Collections**: Group related requests into collections for better organization
- **Response Viewer**: View response status, headers, and body with syntax highlighting
- **Request History**: Track and reuse previously sent requests
- **Environment Variables**: Manage different environments for API testing

### 🎨 User Interface
- **Modern Dark Theme**: Clean, professional dark theme inspired by Postman
- **Fully Responsive**: Optimized for desktop, tablet, and mobile devices
- **Intuitive Layout**: Familiar sidebar navigation with collapsible collections
- **Real-time Updates**: Live response display with status indicators

### 🔧 Technical Features
- **Local Storage**: Persistent data storage for collections, environments, and history
- **CORS Support**: Built-in handling for cross-origin requests
- **JSON Formatting**: Automatic JSON response formatting and validation
- **Copy/Download**: Easy response copying and downloading functionality

## Getting Started

### Prerequisites
- Node.js (version 16 or higher)
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd postman-clone
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and navigate to `http://localhost:3000`

## Usage

### Creating Collections
1. Click the "+" button next to "Collections" in the sidebar
2. Enter a collection name and press "Add"
3. Expand the collection to add requests

### Adding Requests
1. Click the "+" button next to a collection
2. Enter a request name
3. Select HTTP method (GET, POST, PUT, DELETE, PATCH)
4. Enter the URL
5. Add headers if needed
6. Add request body for POST/PUT requests
7. Click "Send" to execute the request

### Managing Environments
- Use the environment selector in the header
- Switch between different environments for testing
- Environment variables can be used in URLs and headers

### Viewing Responses
- Response status and time are displayed in the response header
- Switch between "Body" and "Headers" tabs
- Copy or download response data
- Toggle between formatted and raw JSON view

## Project Structure

```
src/
├── components/
│   ├── Header.jsx          # Top navigation bar
│   ├── Sidebar.jsx         # Collections and history sidebar
│   ├── RequestBuilder.jsx  # HTTP request configuration
│   └── ResponseViewer.jsx  # Response display component
├── App.jsx                 # Main application component
├── App.css                 # Application-specific styles
├── index.css               # Global styles and theme
└── main.jsx               # Application entry point
```

## Technologies Used

- **React 19**: Modern React with latest features
- **Vite**: Fast build tool and development server
- **Lucide React**: Beautiful icon library
- **CSS3**: Modern styling with CSS variables and flexbox
- **Local Storage**: Client-side data persistence

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is open source and available under the [MIT License](LICENSE).

## Acknowledgments

- Inspired by Postman's user interface and functionality
- Built with modern web technologies for optimal performance
- Designed with accessibility and usability in mind


