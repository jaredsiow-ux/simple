# Daily Task Manager

A simple, fast task management web app designed for busy founders to manage strategic decisions and team delegation.

## What It Does

Helps you organize your daily tasks into 3 buckets based on the **Simplified Delegation System**:

1. **🎯 I Must Decide** - Strategic decisions only you can make
2. **👥 Team Decides + Tells Me** - Delegated tasks with Friday update requirement
3. **✅ Team Just Does** - Full autonomy tasks (no check-in needed)

## Features

- **3-Bucket System**: Organize tasks by decision-making authority
- **Team Tracking**: Assign tasks to team members (Aslyn, Amely, Kam, Yu, Yirou, Yana, Alya)
- **Persistent Storage**: All tasks save automatically in your browser
- **Export Function**: Copy your daily task list to clipboard for WhatsApp/email
- **Mobile-Friendly**: Works perfectly on phone
- **Quick Stats**: See at a glance how many decisions you own vs. delegated
- **Move Tasks**: Easily move tasks between buckets as priorities change

## How to Use

### Getting Started

1. **Open the app**: Simply open `index.html` in any web browser
2. **Bookmark it**: Add to your browser bookmarks or phone home screen for quick access

### Daily Workflow

**Morning (5 minutes):**
1. Review tasks from yesterday
2. Add new tasks as they come in
3. Assign to appropriate bucket and team member

**Throughout the day:**
- New task comes in → Ask "Is this mine?" → Add to appropriate bucket
- Tasks save automatically

**Friday (30 minutes):**
- Click "Export Today's Tasks" button
- Share with team for weekly check-in
- Review what team decided in Bucket 2

### Adding Tasks

**Bucket 1 (I Must Decide):**
- Type task → Click "Add"
- No assignment needed (it's yours)

**Bucket 2 & 3 (Team tasks):**
- Type task → Select team member → Click "Add"
- Task appears with team member badge

### Managing Tasks

- **Complete**: Click checkbox to mark done
- **Move**: Use dropdown to move between buckets
- **Delete**: Click × button to remove

### Export Function

Click "Export Today's Tasks" to copy your full task list to clipboard. Perfect for:
- Sending to team on WhatsApp
- Pasting into emails
- Adding to meeting notes

## Tips for Success

1. **Be ruthless with Bucket 1**: Only add things that truly need YOUR decision. Default to delegating.

2. **Assign immediately**: When adding to Bucket 2 or 3, always assign to someone. Don't leave it blank.

3. **Check stats**: If "Your Decisions" is > 5-7 tasks, you're probably holding onto things you could delegate.

4. **Weekly reset**: Sunday evening, review and clean up tasks. Archive completed ones.

5. **Team empowerment**: Don't micromanage Bucket 3. Trust your team to execute.

## Technical Details

- **No server needed**: Runs entirely in your browser
- **No installation**: Just open the HTML file
- **Data storage**: Uses browser localStorage (data stays on your device)
- **Privacy**: Nothing is sent to any server - completely offline-capable

## Access from Anywhere

**On Desktop:**
- Bookmark the file location: `file:///path/to/index.html`

**On Phone:**
1. Host on a simple web server (see below)
2. Access via your local network
3. Add to home screen for app-like experience

## Hosting Options (Optional)

If you want to access from phone while working on desktop:

**Option 1: Simple Python Server**
```bash
python3 -m http.server 8000
```
Then open `http://your-computer-ip:8000` on your phone

**Option 2: Use Vercel/Netlify (Free)**
- Push to GitHub
- Connect to Vercel/Netlify
- Get a permanent URL you can access anywhere

**Option 3: Just sync the file**
- Save to Google Drive/Dropbox
- Open from phone browser

## Customization

Want to customize? Edit these files:

- `index.html` - Structure and content
- `style.css` - Colors, fonts, layout
- `app.js` - Functionality

**Add more team members:**
Edit the `<select>` options in `index.html` (lines 32-40, 65-73)

**Change colors:**
Edit the gradient colors in `style.css` (line 10)

## Troubleshooting

**Tasks disappear when I close the browser:**
- Make sure you're opening the same file/URL each time
- Check browser privacy settings (localStorage might be disabled)

**Can't assign tasks:**
- Make sure you select a team member from dropdown before clicking "Add"

**Export doesn't work:**
- Try on a different browser (clipboard API needs HTTPS for some browsers)
- Fallback: The text will show in an alert you can manually copy

## Your Workflow Example

```
Monday morning:
- 3 tasks in "I Must Decide"
- 8 tasks in "Team Decides + Tells Me"
- 12 tasks in "Team Just Does"

You spend 15 minutes reviewing the 3 strategic decisions.
Team handles the other 20 tasks autonomously.

Friday:
- Export tasks
- 30-minute huddle: Team updates you on Bucket 2
- You've only spent ~1 hour total managing tasks vs. 3-5 hours previously
```

## Support

Questions or issues? Check the code comments in `app.js` for how things work.

---

**Time saved per week: 2-4 hours**
**Mental clarity: Priceless**
