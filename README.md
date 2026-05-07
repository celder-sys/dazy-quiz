# Dazy Quiz

Interactive quiz to help women understand why they can't switch off at night, with MailerLite integration for waitlist signups.

## Project Structure

```
dazy-quiz/
├── public/
│   └── index.html
├── src/
│   ├── index.js
│   ├── App.js
│   └── DazyQuiz.jsx
├── netlify/
│   └── functions/
│       └── subscribe.js
├── package.json
├── netlify.toml
└── .gitignore
```

## Setup & Deployment

### 1. Local Setup

```bash
# Clone the repo or download the files
cd dazy-quiz

# Install dependencies
npm install

# Start local dev server
npm start
```

The app will open at `http://localhost:3000` and the serverless function will be available at `http://localhost:8888/.netlify/functions/subscribe` (requires Netlify CLI).

### 2. Environment Variables

Before deploying, set up your MailerLite API credentials in Netlify:

1. In Netlify Dashboard → Site Settings → Build & Deploy → Environment
2. Add these variables:
   - `MAILERLITE_API_KEY`: Your MailerLite API key
   - `MAILERLITE_GROUP_ID`: Your subscriber list Group ID

**How to find these:**
- **API Key**: MailerLite Account → Integrations → API (or Account Settings → API)
- **Group ID**: In your subscriber list URL or list settings

### 3. Deploy to Netlify

**Option A: Connect GitHub**
1. Push your code to GitHub
2. In Netlify, click "New site from Git"
3. Select your repository
4. Netlify will automatically detect `netlify.toml` and deploy
5. Add environment variables before deploying

**Option B: Manual Deploy**
```bash
# Install Netlify CLI
npm install -g netlify-cli

# Deploy
netlify deploy --prod
```

### 4. Verify It Works

After deployment:
1. Go to your Netlify site URL
2. Take the quiz
3. Check MailerLite to confirm subscribers are being added with their quiz result type

## How It Works

1. **Quiz Flow**
   - User enters email and starts quiz
   - Answers 8 questions about evening struggles
   - Gets personalized result (Busy Brain, Scroller, etc.)

2. **Data Collection**
   - When results display, email + quiz result type is sent to MailerLite
   - MailerLite function stores the result in a custom field
   - You can trigger automations based on quiz result type

## Triggering Automations

Once subscribers are in MailerLite with their quiz result:

1. **Option 1: Tag-based Automations**
   - Create automations triggered by tags
   - Tag subscribers based on their `quiz_result` field
   - Example: "Busy Brain" subscribers get specific welcome sequence

2. **Option 2: Custom Field Automations**
   - Use the `quiz_result` custom field directly in automations
   - Set up different email sequences per result type

## Customization

### Change Quiz Questions
Edit `src/DazyQuiz.jsx` → `questions` array

### Change Result Types
Edit `src/DazyQuiz.jsx` → `resultTypes` object

### Change Colors/Styling
Edit the inline `style` objects in `src/DazyQuiz.jsx`

## Troubleshooting

**Quiz not submitting emails:**
- Check Netlify function logs (Functions tab)
- Verify environment variables are set and site is redeployed
- Check MailerLite API key is correct

**Build fails on Netlify:**
- Make sure `netlify.toml` is in the root
- Check that all files are in the correct folders
- Verify `package.json` is present

**Function returns 401:**
- MailerLite API key is wrong
- Re-check your MailerLite account settings

**Function returns 404:**
- Group ID is wrong
- Double-check your subscriber list Group ID

## Support

For MailerLite API issues, see: https://developers.mailerlite.com/docs
For Netlify deployment help: https://docs.netlify.com/
