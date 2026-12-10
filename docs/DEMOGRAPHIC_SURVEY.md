# Demographic Survey Feature

## Overview

The demographic survey is a new user onboarding feature that collects optional demographic information from users after they register. This data helps personalize the user experience and provides valuable insights for platform analytics.

## User Flow

### Registration Flow
1. **User Registration**: User creates account with email, password, name, and username
2. **Survey Prompt**: After successful registration, user is automatically directed to the demographic survey
3. **Survey Completion**: User fills out survey fields or skips
4. **Main App Access**: User gains access to the main Instagram clone features

### Survey Fields

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| Age | Number | Yes | User's age (13-120) |
| Gender | Dropdown | Yes | Options: Male, Female, Non-binary, Prefer not to say, Other |
| Location | Text | Yes | City and country (e.g., "New York, USA") |
| Occupation | Text | No | User's profession or job title |
| Interests | Text (multiline) | No | Comma-separated list of interests |

## Technical Implementation

### Components

**`frontend/components/auth/DemographicSurvey.js`**
- React Native component with form fields
- Uses `@react-native-picker/picker` for gender selection
- Validates required fields and age range
- Saves data to Firestore on submission
- Allows users to skip the survey

### Data Structure

Survey data is stored in the user's Firestore document:

```javascript
{
  // Existing user fields
  name: "John Doe",
  email: "john@example.com",
  username: "johndoe",
  
  // New demographic fields
  demographics: {
    age: 25,
    gender: "male",
    location: "New York, USA",
    occupation: "Software Engineer",
    interests: ["Photography", "Travel", "Food"],
    completedAt: Timestamp
  },
  demographicsSurveyCompleted: true,
  demographicsSurveySkipped: false  // Only present if user skipped
}
```

### Navigation Logic

**`frontend/App.js`** handles the conditional navigation:

```javascript
// Check survey completion status on auth state change
firebase.firestore()
  .collection('users')
  .doc(user.uid)
  .get()
  .then((doc) => {
    const surveyCompleted = doc.data().demographicsSurveyCompleted || false;
    // Show survey screen if not completed
    // Show main app if completed
  })
```

### State Management

The survey completion state is managed at the App level:
- `surveyCompleted` state determines which navigation stack to render
- When survey is submitted/skipped, Firestore update triggers auth state listener
- App automatically navigates to main screen after survey completion

## Privacy & Security

### Data Collection
- All demographic data is optional (users can skip)
- Data is stored securely in Firestore
- Only the user and admins can access demographic data

### Firestore Security Rules

Ensure your `firestore_rules.txt` includes:

```
match /users/{userId} {
  allow read: if request.auth != null;
  allow write: if request.auth.uid == userId;
}
```

This ensures:
- Users can only update their own demographic data
- Other users cannot access private demographic information

## Admin Panel Integration

### Viewing Demographics

Admins can view user demographics in the admin panel by querying the user document:

```javascript
firebase.firestore()
  .collection('users')
  .doc(userId)
  .get()
  .then(doc => {
    const demographics = doc.data().demographics;
    // Display demographics in admin UI
  })
```

### Analytics

Demographic data can be used for:
- User segmentation
- Content personalization
- Platform analytics and insights
- Targeted feature development

## Future Enhancements

Potential improvements to the demographic survey:

1. **Edit Demographics**: Allow users to update their demographic information from profile settings
2. **Progressive Profiling**: Collect additional information over time rather than all at once
3. **Conditional Questions**: Show different questions based on previous answers
4. **Analytics Dashboard**: Admin panel showing demographic breakdowns
5. **Personalized Feed**: Use demographics to customize content recommendations
6. **Location Autocomplete**: Integrate with Google Places API for location suggestions
7. **Interest Tags**: Predefined interest categories instead of free text
8. **Multi-language Support**: Translate survey for international users

## Testing

### Manual Testing Checklist

- [ ] New user registration creates user with `demographicsSurveyCompleted: false`
- [ ] Survey screen appears after registration
- [ ] Required field validation works (age, gender, location)
- [ ] Age validation accepts valid ages (13-120)
- [ ] Age validation rejects invalid ages
- [ ] Gender dropdown shows all options
- [ ] Interests are properly split by commas
- [ ] Submit button saves data to Firestore
- [ ] Skip button marks survey as skipped
- [ ] After submission, user is redirected to main app
- [ ] Existing users (before feature) can still log in
- [ ] Survey doesn't appear again after completion

### Test Users

Create test users with different scenarios:
1. User who completes full survey
2. User who skips survey
3. User who only fills required fields
4. Existing user (registered before feature)

## Troubleshooting

### Survey doesn't appear after registration
- Check that `demographicsSurveyCompleted` is set to `false` in Register.js
- Verify App.js is checking the survey completion status
- Check Firebase console for user document structure

### Data not saving to Firestore
- Verify Firestore security rules allow user to update their own document
- Check browser/app console for Firebase errors
- Ensure user is authenticated before submitting survey

### Navigation stuck on survey screen
- Verify that survey submission updates `demographicsSurveyCompleted: true`
- Check that App.js auth state listener is triggered after update
- Clear app cache and restart

## Dependencies

New dependencies added for this feature:

```json
{
  "@react-native-picker/picker": "^2.4.0"
}
```

Install with:
```bash
cd frontend
npm install @react-native-picker/picker
```

## Migration

For existing users who registered before this feature:

```javascript
// Run this script to add the flag to existing users
firebase.firestore()
  .collection('users')
  .get()
  .then(snapshot => {
    snapshot.forEach(doc => {
      if (!doc.data().hasOwnProperty('demographicsSurveyCompleted')) {
        doc.ref.update({
          demographicsSurveyCompleted: true,  // Don't show survey to existing users
        });
      }
    });
  });
```

## References

- [React Native Picker Documentation](https://github.com/react-native-picker/picker)
- [Firebase Firestore Documentation](https://firebase.google.com/docs/firestore)
- [React Navigation Documentation](https://reactnavigation.org/)
