# User Onboarding Flow with Demographic Survey

## Visual Flow Diagram

```text
┌─────────────────────────────────────────────────────────────────┐
│                     NEW USER REGISTRATION                       │
└────────────────────────────┬────────────────────────────────────┘
                             │
                             ▼
                    ┌────────────────┐
                    │  Register.js   │
                    │                │
                    │ • Email        │
                    │ • Password     │
                    │ • Name         │
                    │ • Username     │
                    └────────┬───────┘
                             │
                             │ Creates user in Firestore
                             │ demographicsSurveyCompleted: false
                             ▼
                    ┌────────────────┐
                    │   Firebase     │
                    │  Auth Success  │
                    └────────┬───────┘
                             │
                             │ Auth state change detected
                             ▼
                    ┌────────────────┐
                    │    App.js      │
                    │                │
                    │ Checks:        │
                    │ surveyCompleted│
                    │ === false?     │
                    └────────┬───────┘
                             │
                             │ Yes, show survey
                             ▼
        ┌────────────────────────────────────────────┐
        │      DemographicSurvey.js                  │
        │                                            │
        │  Required Fields:                          │
        │  • Age (13-120)                           │
        │  • Gender (dropdown)                       │
        │  • Location (text)                         │
        │                                            │
        │  Optional Fields:                          │
        │  • Occupation                              │
        │  • Interests (comma-separated)             │
        │                                            │
        │  Actions:                                  │
        │  [Complete Survey]  [Skip for now]        │
        └────────┬───────────────────┬───────────────┘
                 │                   │
                 │ Submit            │ Skip
                 ▼                   ▼
        ┌────────────────┐  ┌────────────────┐
        │ Save to        │  │ Mark as        │
        │ Firestore:     │  │ skipped:       │
        │                │  │                │
        │ demographics: {│  │ surveySkipped: │
        │   age,         │  │   true         │
        │   gender,      │  │ surveyCompleted│
        │   location,    │  │   true         │
        │   occupation,  │  │                │
        │   interests[]  │  │                │
        │ }              │  │                │
        │ surveyCompleted│  │                │
        │   true         │  │                │
        └────────┬───────┘  └────────┬───────┘
                 │                   │
                 └───────┬───────────┘
                         │
                         │ Firestore update triggers
                         │ auth state listener
                         ▼
                ┌────────────────┐
                │    App.js      │
                │                │
                │ Detects:       │
                │ surveyCompleted│
                │ === true       │
                └────────┬───────┘
                         │
                         │ Navigate to main app
                         ▼
        ┌────────────────────────────────────────────┐
        │           MAIN APP (Main.js)               │
        │                                            │
        │  Bottom Navigation:                        │
        │  • Feed                                    │
        │  • Search                                  │
        │  • Camera                                  │
        │  • Chat                                    │
        │  • Profile                                 │
        └────────────────────────────────────────────┘
```

## State Transitions

### New User Journey

```text
State 1: Unregistered
   ↓ (User fills registration form)
State 2: Registered, Survey Incomplete
   ↓ (User completes or skips survey)
State 3: Registered, Survey Complete
   ↓ (User can now access main app)
State 4: Active User
```

### Existing User Journey (Before Feature)

```text
State 1: Existing User (no survey flag)
   ↓ (Migration script runs)
State 2: Survey marked as complete
   ↓ (User logs in)
State 3: Direct access to main app (no survey shown)
```

## Data Flow

### Survey Submission Flow

```text
User Input → Validation → Firestore Write → Auth Listener → Navigation

1. User fills form fields
2. Client-side validation:
   - Age: 13-120
   - Gender: selected from dropdown
   - Location: not empty
3. Firestore update:
   - demographics object created
   - demographicsSurveyCompleted set to true
4. Auth state listener in App.js triggered
5. App re-renders with surveyCompleted = true
6. Navigation stack switches to Main app
```

### Skip Flow

```text
User Clicks Skip → Firestore Write → Auth Listener → Navigation

1. User clicks "Skip for now"
2. Firestore update:
   - demographicsSurveyCompleted: true
   - demographicsSurveySkipped: true
3. Auth state listener triggered
4. App navigates to Main
```

## Component Hierarchy

```text
App.js (Root)
├── NavigationContainer
│   └── Stack.Navigator
│       ├── Login Screen (if not logged in)
│       ├── Register Screen (if not logged in)
│       ├── DemographicSurvey Screen (if logged in && !surveyCompleted)
│       └── Main Screen (if logged in && surveyCompleted)
│           ├── Feed Tab
│           ├── Search Tab
│           ├── Camera Tab
│           ├── Chat Tab
│           └── Profile Tab
```

## Conditional Rendering Logic

```javascript
// In App.js render method

if (!loaded) {
  return <SplashScreen />
}

if (!loggedIn) {
  return <AuthStack>  // Login & Register
}

if (!surveyCompleted) {
  return <SurveyStack>  // DemographicSurvey
}

return <MainStack>  // Main app with tabs
```

## Firestore Document Structure

### Before Survey
```json
{
  "uid": "user123",
  "name": "John Doe",
  "email": "john@example.com",
  "username": "johndoe",
  "image": "default",
  "followingCount": 0,
  "followersCount": 0,
  "demographicsSurveyCompleted": false
}
```

### After Survey (Completed)
```json
{
  "uid": "user123",
  "name": "John Doe",
  "email": "john@example.com",
  "username": "johndoe",
  "image": "default",
  "followingCount": 0,
  "followersCount": 0,
  "demographicsSurveyCompleted": true,
  "demographics": {
    "age": 25,
    "gender": "male",
    "location": "New York, USA",
    "occupation": "Software Engineer",
    "interests": ["Photography", "Travel", "Food"],
    "completedAt": "2024-12-10T14:30:00Z"
  }
}
```

### After Survey (Skipped)
```json
{
  "uid": "user123",
  "name": "John Doe",
  "email": "john@example.com",
  "username": "johndoe",
  "image": "default",
  "followingCount": 0,
  "followersCount": 0,
  "demographicsSurveyCompleted": true,
  "demographicsSurveySkipped": true
}
```

## Navigation Prevention

The survey screen uses `headerLeft: null` to prevent users from navigating back:

```javascript
<Stack.Screen 
  name="DemographicSurvey" 
  component={DemographicSurveyScreen}
  options={{ 
    headerShown: true,
    headerTitle: 'Welcome!',
    headerLeft: null,  // No back button
  }} 
/>
```

This ensures users either complete or skip the survey before accessing the main app.

## Error Handling

```text
User Action → Validation → Error Display

Invalid Age (< 13 or > 120)
  → Snackbar: "Please enter a valid age (13-120)"

Missing Required Fields
  → Snackbar: "Please fill out age, gender, and location"

Firestore Error
  → Snackbar: "Error saving survey: [error message]"
```

## Future Enhancement: Edit Demographics

Potential flow for allowing users to edit their demographics later:

```text
Profile Screen
  ↓
Edit Profile Button
  ↓
Edit Demographics Option
  ↓
Pre-filled Survey Form
  ↓
Update Firestore
  ↓
Success Message
```

This would require:
1. New "Edit Demographics" screen
2. Pre-populate form with existing data
3. Update instead of create in Firestore
4. Add to Profile navigation stack
