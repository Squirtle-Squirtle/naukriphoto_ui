# NaukriPhoto Frontend Context

This document is the complete handoff for the React/Vite frontend repository.
For backend behavior and APIs, read:

`/Users/abhishek/naukriphoto/Naukriphoto_Project_Context.md`

## Repository

- Absolute path: `/Users/abhishek/Documents/System Design/naukriphoto_ui`
- Git repository: `Squirtle-Squirtle/naukriphoto_ui`
- Purpose: static React application for exam/service catalog browsing and photo resizing

This repository is separate from the backend Git repository. Changes here do not
affect backend Git status.

## Tech Stack

- React 18
- Vite 6
- JavaScript/JSX, no TypeScript
- Tailwind CSS 4
- Lucide React icons
- Plain `fetch` API calls
- XML catalog parsed by browser `DOMParser`

There is no frontend test runner configured in `package.json`.

## Run and Build

Install dependencies:

```bash
npm install
```

Run locally:

```bash
npm run dev -- --host 127.0.0.1 --port 5173
```

Build:

```bash
npm run build
```

The production output is `dist/`, which is a static site.

## Repository Structure

| Path | Responsibility |
|---|---|
| `src/App.jsx` | Main page, selected exam, language/theme state, modal state |
| `src/hooks/useCatalog.js` | Loads and splits the XML catalog |
| `src/services/catalogService.js` | Parses `public/exams.xml`, dimensions, file specs |
| `src/services/imageService.js` | Upload, resize, and exam-request API calls |
| `src/components/ImageResizer.jsx` | File selection, validation, upload, resize, preview, download |
| `src/components/ExamExpanded.jsx` | Exam details and document slots |
| `src/components/DocSlot.jsx` | One document requirement |
| `src/components/ExamRequestModal.jsx` | Missing-exam request form |
| `src/components/Navbar.jsx` | Navigation and language/theme controls |
| `src/components/ExamSidebar.jsx` | Desktop/mobile exam navigation |
| `src/translations.js` | English/Hindi UI strings |
| `public/exams.xml` | Catalog source of truth |
| `public/logos/` | Exam/service logo files |
| `src/styles/` | Tailwind and theme styles |

## Catalog Source of Truth

`public/exams.xml` contains the exam and service catalog. The frontend does not use
hard-coded exam details in components.

Each `entry` contains:

- `id`, `type`, `name`, `fullName`, `category`
- `logo`, `color`, `bg`
- form/exam dates
- `documents/document` nodes

Each document can contain:

- `<label>`
- `<format>` as comma-separated JPG/PNG values
- `<dimensions>` with either:
  - `<px width="" height="">`
  - `<physical width="" height="" unit="cm|mm|inch" dpi="">`
- `<minSizeKB>`
- `<maxSizeKB>`
- optional `<background>` and `<notes>`

`src/services/catalogService.js` is the only file that knows the XML schema.
Most component code consumes the plain parsed objects returned by `loadCatalog()`.

To add an exam or service:

1. Add or copy an `<entry>` in `public/exams.xml`.
2. Give it a unique `id`.
3. Add required document nodes and exact dimensions.
4. Add the referenced logo file under `public/logos/`.
5. Build the frontend.

No component code should be needed unless the XML schema changes.

## Frontend API Configuration

`src/services/imageService.js` reads build-time Vite variables:

- `VITE_IMAGE_SERVICE_URL`, default `http://127.0.0.1:8081`
- `VITE_CONVERSION_SERVICE_URL`, default `http://127.0.0.1:8082`

The current application requires both backend services. It does not fall back to
client-side canvas resizing.

Both backend CORS configurations currently allow:

- `http://localhost:5173`
- `http://127.0.0.1:5173`

## Complete Photo-Resize Flow

1. `App.jsx` renders `ImageResizer`.
2. `ImageResizer` validates the selected file:
   - MIME type must start with `image/`
   - file size must be 10 MB or smaller
3. `uploadImage()` sends multipart `POST /api/images/upload`.
4. image-service validates actual image readability and returns `{ imageId, url }`.
5. `resizeImage()` sends `POST /api/convert/resize` with:
   - `imageId`
   - width and height
   - `unit: "px"`
   - `dpi: 300`
   - output format
   - optional minimum/maximum file sizes
6. conversion-service crops to target aspect ratio, resizes exactly, encodes output,
   and returns `downloadUrl`, dimensions, format, size, and requirements status.
7. `ImageResizer` previews the output.
8. Download is enabled only when `meetsRequirements === true`.

The backend's current behavior is auto-crop to fit. It does not preserve the entire
source photo. The UI label is "Auto-crop to fit".

## API Requests

Upload:

```text
POST ${VITE_IMAGE_SERVICE_URL}/api/images/upload
Content-Type: multipart/form-data
field: file
```

Resize:

```text
POST ${VITE_CONVERSION_SERVICE_URL}/api/convert/resize
Content-Type: application/json
```

Example resize payload:

```json
{
  "imageId": "uuid",
  "width": 350,
  "height": 450,
  "unit": "px",
  "dpi": 300,
  "format": "jpeg",
  "minFileSizeKB": 10,
  "maxFileSizeKB": 50
}
```

Exam request:

```text
POST ${VITE_IMAGE_SERVICE_URL}/api/exam-requests
Content-Type: application/json
```

## UI State and Behavior

### `App.jsx`

- Loads the catalog through `useCatalog`.
- Stores theme and language in `localStorage`.
- Displays popular exams and search results.
- Opens `ExamExpanded` for a selected exam.
- Opens `ImageResizer` in a modal for a selected document requirement.
- Shows `ExamRequestModal` for missing exam requests.

### `ImageResizer.jsx`

- Uses a blob URL for the selected local preview.
- Revokes the blob URL when the preview changes or component unmounts.
- Keeps output and error state separate.
- Maps backend error messages to localized user-facing messages.
- For an exam requirement, dimensions and format are disabled and fixed.
- For the general resizer, width, height, and format are editable.
- Uses `meetsRequirements` to decide whether download is allowed.

### Language and Theme

- Language is stored in `localStorage` as `en` or `hi`.
- Theme is stored in `localStorage` as `light` or `dark`.
- `src/translations.js` contains shared English/Hindi text.
- `ImageResizer` has some local Hindi/English labels.

## Validation

The frontend has no test script. Use:

```bash
npm run build
```

Then manually verify:

1. `public/exams.xml` loads without parser errors.
2. Search and exam selection work.
3. A JPG and PNG upload both work.
4. A tiny 1x1 source can be resized to an extreme target.
5. A large source can be resized to 350x450.
6. JPEG and PNG output both preview.
7. Minimum/maximum file-size status is shown correctly.
8. Download is disabled when requirements are not met.
9. English/Hindi and light/dark modes render correctly.

For backend regression coverage, run:

```bash
cd /Users/abhishek/naukriphoto
mvn test
```

## Troubleshooting

### "We couldn't make your photo"

Check browser network/CORS, image-service on 8081, conversion-service on 8082,
and conversion-service logs.

### Upload succeeds but resize fails

Check image-service metadata and conversion-service `image-service.base-url`.

### Catalog does not load

Check `public/exams.xml` for valid XML and verify `catalog > entry` structure.

### Build succeeds but API calls fail in deployment

Set `VITE_IMAGE_SERVICE_URL` and `VITE_CONVERSION_SERVICE_URL` before
`npm run build`, and configure backend CORS for the deployed frontend origin.

### The UI says the photo is ready but download is disabled

The frontend requires `meetsRequirements === true`. A minimum file-size warning
can produce a valid output file but leave requirements unmet.
