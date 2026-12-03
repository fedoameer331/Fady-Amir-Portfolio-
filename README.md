# UI/UX Designer Portfolio Website

A responsive, accessible, dark-themed portfolio built with **HTML5, CSS3, and Vanilla JavaScript (ES6+)** using a modern Electric Blue glassmorphism design system and central JavaScript data management.

---

## Project Structure

```text
protfolio/
├── index.html
├── project-details.html
├── 404.html
├── README.md
└── assets/
    ├── css/
    │   ├── style.css
    │   └── project-details.css
    ├── js/
    │   ├── data.js
    │   ├── ui-common.js
    │   ├── main.js
    │   ├── project-details.js
    │   └── contact.js
    ├── images/
    │   ├── profile.png
    │   ├── about.png
    │   ├── projects/
    │   ├── certificates/
    │   ├── testimonials/
    │   └── education/
    └── files/
        └── cv.pdf
```

---

## How to Run Locally

Because the site uses standard static HTML/CSS/JS, you can run it with any local HTTP server:

### Option 1: Python (built-in)
```bash
python -m http.server 8000
```
Then open `http://localhost:8000` in your browser.

### Option 2: VS Code Live Server
Open the project folder in VS Code and click **Go Live** with the Live Server extension.

---

## Replacing Images and Your CV

All media files use local paths inside `assets/` and can be replaced without editing HTML:

- **Hero Portrait**: Replace `assets/images/profile.png`
- **About Image**: Replace `assets/images/about.png`
- **Project Previews & Case Study Gallery**: Replace files in `assets/images/projects/` (or update paths in `assets/js/data.js`)
- **Certificates**: Replace files in `assets/images/certificates/`
- **Education Logos**: Replace `assets/images/education/institution-1.png` (or set `logo: ""` in `assets/js/data.js`)
- **Testimonial Avatars**: Add photos to `assets/images/testimonials/`
- **CV / Resume PDF**: Replace `assets/files/cv.pdf` (and optionally update `cvFileName` in `assets/js/data.js`)

---

## Editing Portfolio Content (`assets/js/data.js`)

All repeatable content is managed inside `const portfolioData = { ... }` in `assets/js/data.js`:

- **`profile`**: Update your name, brand mark, hero intro, philosophy, approach, and CV download filename.
- **`statistics`**: Replace `0` values with your real metrics; counters automatically animate from `0` when scrolled into view.
- **`education`**: Add, edit, or remove academic entries.
- **`skills`**: Edit skill labels or categories (`designSkills`, `designTools`, `professionalSkills`).
- **`projects`**: Add unlimited projects. Each entry automatically gets a dedicated case study URL at `project-details.html?project=<slug>`. Any optional case-study field left empty (`""` or `[]`) is omitted automatically on the case study page.
- **`certifications`**: Replace placeholder certificates with your verified credentials.
- **`testimonials`**: Currently `[]` so no fake reviews are shown. Uncomment and copy the template in `assets/js/data.js` to publish real client, colleague, or team member feedback.
- **`services`** & **`bundles`**: Customize service descriptions, deliverables, and bundle features. Bundles intentionally display `"Contact for Pricing"` and pre-select the chosen bundle in the contact form when clicked.
- **`socialLinks`** & **`contactInformation`**: Add your email, LinkedIn, Behance, Dribbble, and WhatsApp number.

> Also remember to update the `<title>`, `<meta name="description">`, and Open Graph (`og:*`) meta tags in `index.html` and `project-details.html` with your real name and live domain.

---

## Configuring EmailJS

1. Create an account at [EmailJS](https://www.emailjs.com/).
2. Connect an Email Service and note your **Service ID**.
3. Create an Email Template with the following template variables:
   - `{{from_name}}`
   - `{{from_email}}`
   - `{{subject}}`
   - `{{service_required}}`
   - `{{selected_bundle}}`
   - `{{budget}}`
   - `{{message}}`
4. Find your **Public Key** under **Account -> General**.
5. Open `assets/js/contact.js` and replace the placeholders in `EMAILJS_CONFIG`:
   ```js
   const EMAILJS_CONFIG = {
     publicKey: "YOUR_EMAILJS_PUBLIC_KEY",
     serviceId: "YOUR_EMAILJS_SERVICE_ID",
     templateId: "YOUR_EMAILJS_TEMPLATE_ID"
   };
   ```

> While placeholders remain unchanged, the form refuses to fake success and clearly informs the user that EmailJS is not configured yet.

---

## Configuring WhatsApp Integration

1. Open `assets/js/data.js`.
2. Set `portfolioData.socialLinks.whatsappNumber` to your international phone number using digits only (country code + number, without `+`, spaces, or dashes), for example:
   ```js
   whatsappNumber: "15551234567"
   ```
3. Clicking **Send via WhatsApp** validates the form fields and opens `https://wa.me/<number>?text=...` with the visitor's inquiry pre-filled and URL-encoded.
