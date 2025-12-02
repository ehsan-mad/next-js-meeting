# Meeting Scheduler Frontend - Setup Instructions

## Quick Start

### 1. Install Dependencies (Already Done)

Dependencies have been installed:
- react-hook-form
- zod  
- @hookform/resolvers
- date-fns
- lucide-react

### 2. Create Environment File

Create a file named `.env.local` in the project root with:

```env
NEXT_PUBLIC_API_BASE_URL=http://localhost:8000/api
```

### 3. Start Django Backend

In a separate terminal:

```powershell
cd C:\dev\django\Test-projects\meetingscheduler
.\venv\Scripts\Activate.ps1
python manage.py runserver
```

Backend should be running at `http://localhost:8000`

### 4. Start Frontend (Already Running)

The frontend dev server is already running at `http://localhost:3000`

If you need to restart:

```powershell
npm run dev
```

### 5. Access Application

Open your browser to: **http://localhost:3000**

## Features Available

✅ Home page with welcome message
✅ View all meetings
✅ Create new meetings  
✅ View meeting details
✅ Edit meetings
✅ Delete meetings
✅ Add/remove participants
✅ Conflict detection warnings
✅ Export meetings to ICS calendar

## Troubleshooting

### If you see module errors:

1. Clear Next.js cache:
```powershell
Remove-Item -Recurse -Force .next
npm run dev
```

2. Verify all files exist in:
- `app/components/ui/`
- `app/components/meetings/`
- `app/lib/api/`
- `app/lib/utils/`

### If backend connection fails:

1. Check backend is running: `http://localhost:8000/api/meetings/`
2. Verify `.env.local` has correct API URL
3. Check browser console for error messages

## Project Structure

```
app/
├── components/
│   ├── layout/Header.tsx
│   ├── meetings/         # Meeting components
│   └── ui/               # Reusable UI components
├── lib/
│   ├── api/              # API integration
│   └── utils/            # Utilities
├── meetings/             # Meeting pages
│   ├── page.tsx          # List
│   ├── create/page.tsx   # Create
│   ├── [id]/page.tsx     # Detail
│   └── [id]/edit/page.tsx # Edit
├── layout.tsx            # Root layout
└── page.tsx              # Home page
```

## Testing

Once the server is running:

1. Visit http://localhost:3000
2. Click "Create Meeting"
3. Fill in the form and submit
4. View the meeting details
5. Add participants
6. Check for conflicts
7. Export to ICS

## Need Help?

Check the walkthrough document for complete implementation details!
