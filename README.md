# ParaQual Website

A modern, animated Django website for ParaQual.co.uk built with Django 5.2.7 following the MVT (Model-View-Template) architecture pattern.

## Features

- **Modern Design**: Clean, professional design with smooth animations
- **Responsive Layout**: Fully responsive design that works on all devices
- **Animations**: CSS animations and JavaScript interactions for enhanced user experience
- **Static Files**: Properly configured static and media file handling
- **Multiple Pages**: Home, FAQ, Contact, Privacy Policy, and Cookie Policy pages

## Technology Stack

- **Backend**: Django 5.2.7
- **Frontend**: Bootstrap 5.3, Custom CSS, Vanilla JavaScript
- **Fonts**: Inter (Google Fonts)
- **Icons**: Font Awesome 6.4.0
- **Images**: High-quality AVIF format images

## Project Structure

```
ParaQual/
├── paraqual_project/          # Django project settings
├── paraqual/                  # Main Django app
│   ├── templates/            # HTML templates
│   ├── views.py              # View functions
│   ├── urls.py               # URL patterns
│   └── ...
├── static/                   # Static files
│   ├── css/                  # Custom CSS
│   ├── js/                   # JavaScript
│   └── images/               # Static images
├── media/                    # Media files
│   └── images/               # User uploaded images
├── requirements.txt          # Project dependencies
└── manage.py                # Django management script
```

## Installation & Setup

1. **Clone or download the project**

2. **Create and activate virtual environment**:
   ```bash
   python -m venv venv
   # Windows
   venv\Scripts\activate
   # macOS/Linux
   source venv/bin/activate
   ```

3. **Install dependencies**:
   ```bash
   pip install -r requirements.txt
   ```

4. **Run migrations**:
   ```bash
   python manage.py migrate
   ```

5. **Start development server**:
   ```bash
   python manage.py runserver
   ```

6. **Access the website**:
   Open your browser and go to `http://127.0.0.1:8000/`

## Pages

- **Home** (`/`): Main landing page with hero section, features, and call-to-action
- **FAQ** (`/faq/`): Frequently asked questions with accordion interface
- **Contact** (`/contact/`): Contact form and business information
- **Privacy Policy** (`/privacy-policy/`): Privacy policy and data protection information
- **Cookie Policy** (`/cookie-policy/`): Cookie usage and management information

## Design Features

### Animations & Interactions
- Smooth scroll animations using Intersection Observer
- CSS keyframe animations for hero sections
- Hover effects on buttons and cards
- Parallax scrolling effects
- Loading animations and micro-interactions

### Color Scheme
- Primary: #2563eb (Blue)
- Secondary: #64748b (Slate)
- Accent: #f59e0b (Amber)
- Success: #10b981 (Emerald)
- Dark: #1e293b (Slate)

### Typography
- Font Family: Inter (Google Fonts)
- Responsive typography with proper line heights
- Consistent font weights (300, 400, 500, 600, 700)

## Customization

### Adding New Pages
1. Add view function in `paraqual/views.py`
2. Add URL pattern in `paraqual/urls.py`
3. Create template in `paraqual/templates/paraqual/`
4. Update navigation in `base.html`

### Modifying Styles
- Main styles: `static/css/main.css`
- Component-specific styles can be added in template `{% block extra_css %}` sections

### Adding Content
- Update view functions to pass content to templates
- Modify template files to display new content
- Use Django's template inheritance (`{% extends 'paraqual/base.html' %}`)

## Development Notes

- The project uses Django's built-in SQLite database for development
- Static files are configured for both development and production
- Media files are properly configured for file uploads
- All pages are responsive and use Bootstrap 5 grid system

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## Contributing

1. Make changes to the codebase
2. Test thoroughly across different browsers
3. Ensure responsive design works on mobile devices
4. Follow Django best practices for code organization

## License

This project is created for ParaQual.co.uk
