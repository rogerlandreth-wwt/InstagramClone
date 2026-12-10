# Quick Start Guide: Demographic Survey Feature

## For Developers

### Installation

1. **Install new dependency:**
   ```bash
   cd frontend
   npm install @react-native-picker/picker
   ```

2. **No Firebase configuration changes needed** - the feature uses existing Firestore setup

3. **Start the app:**
   ```bash
   expo start
   ```

### Testing the Feature

#### Test New User Registration

1. **Create a new account:**
   - Open the app
   - Navigate to Register screen
   - Fill in: email, password, name, username
   - Click "Register"

2. **You should see the demographic survey:**
   - Survey screen appears automatically
   - Header shows "Welcome!"
   - No back button (intentional)

3. **Test survey completion:**
   - Fill in Age (e.g., 25)
   - Select Gender from dropdown
   - Enter Location (e.g., "New York, USA")
   - Optionally add Occupation and Interests
   - Click "Complete Survey"
   - Should navigate to main app

4. **Test survey skip:**
   - Register another account
   - Click "Skip for now" on survey
   - Should navigate to main app immediately

#### Test Existing Users

1. **Login with existing account:**
   - Should go directly to main app
   - Survey should NOT appear

2. **If survey appears for existing users:**
   - Run the migration script (see below)

### Migration Script for Existing Users

If you have existing users in your database, run this script in Firebase Console or your backend:

```javascript
// Firebase Console > Firestore > Run in Cloud Functions or Admin SDK

const admin = require('firebase-admin');
const db = admin.firestore();

async function migrateExistingUsers() {
  const usersSnapshot = await db.collection('users').get();
  
  const batch = db.batch();
  let count = 0;
  
  usersSnapshot.forEach(doc => {
    const data = doc.data();
    
    // Only update if flag doesn't exist
    if (!data.hasOwnProperty('demographicsSurveyCompleted')) {
      batch.update(doc.ref, {
        demographicsSurveyCompleted: true
      });
      count++;
    }
  });
  
  await batch.commit();
  console.log(`Migrated ${count} existing users`);
}

migrateExistingUsers();
```

### Viewing Survey Data

#### In Firebase Console

1. Go to Firestore Database
2. Navigate to `users` collection
3. Click on any user document
4. Look for `demographics` object:
   ```
   demographics: {
     age: 25,
     gender: "male",
     location: "New York, USA",
     occupation: "Software Engineer",
     interests: ["Photography", "Travel", "Food"],
     completedAt: Timestamp
   }
   demographicsSurveyCompleted: true
   ```

#### In Admin Panel (Future Enhancement)

You can add a demographics view in the admin panel:

```javascript
// In admin/src/components/User.js

const demographics = userData.demographics;

if (demographics) {
  return (
    <div>
      <h3>Demographics</h3>
      <p>Age: {demographics.age}</p>
      <p>Gender: {demographics.gender}</p>
      <p>Location: {demographics.location}</p>
      <p>Occupation: {demographics.occupation || 'N/A'}</p>
      <p>Interests: {demographics.interests?.join(', ') || 'N/A'}</p>
    </div>
  );
}
```

### Troubleshooting

#### Survey appears every time I log in

**Problem:** `demographicsSurveyCompleted` flag not being set

**Solution:**
1. Check Firebase Console for the user document
2. Verify the flag is set to `true`
3. If not, manually update or run migration script

#### Can't skip the survey

**Problem:** Skip button not working

**Solution:**
1. Check browser/app console for errors
2. Verify Firestore security rules allow user to update their own document
3. Check network tab for failed requests

#### Validation errors not showing

**Problem:** Snackbar not appearing

**Solution:**
1. Verify `react-native-paper` is installed
2. Check that `isValid.boolSnack` state is being set
3. Look for console errors

#### Age validation failing

**Problem:** Valid ages being rejected

**Solution:**
1. Check that age is being parsed as integer: `parseInt(age)`
2. Verify range check: `ageNum >= 13 && ageNum <= 120`
3. Test with different age values

### Customization

#### Add More Fields

Edit `frontend/components/auth/DemographicSurvey.js`:

```javascript
// Add state
const [newField, setNewField] = useState('');

// Add input
<Text style={[text.bold, { marginBottom: 5 }]}>New Field</Text>
<TextInput
  style={form.textInput}
  placeholder="Enter value"
  value={newField}
  onChangeText={(text) => setNewField(text)}
/>

// Add to Firestore save
demographics: {
  age: ageNum,
  gender,
  location,
  occupation,
  interests: interests.split(',').map(i => i.trim()).filter(i => i.length > 0),
  newField,  // Add here
  completedAt: firebase.firestore.FieldValue.serverTimestamp()
}
```

#### Change Required Fields

In `onSubmit()` function:

```javascript
// Make occupation required
if (!age || !gender || !location || !occupation) {
  setIsValid({ 
    bool: true, 
    boolSnack: true, 
    message: "Please fill out all required fields" 
  });
  return;
}
```

#### Modify Gender Options

In the Picker component:

```javascript
<Picker
  selectedValue={gender}
  onValueChange={(itemValue) => setGender(itemValue)}
>
  <Picker.Item label="Select gender..." value="" />
  <Picker.Item label="Male" value="male" />
  <Picker.Item label="Female" value="female" />
  <Picker.Item label="Custom Option" value="custom" />  // Add here
</Picker>
```

#### Change Age Range

In validation:

```javascript
if (isNaN(ageNum) || ageNum < 18 || ageNum < 100) {  // Changed from 13-120
  setIsValid({ 
    bool: true, 
    boolSnack: true, 
    message: "Please enter a valid age (18-100)" 
  });
  return;
}
```

### Security Considerations

#### Firestore Rules

Ensure your `firestore.rules` includes:

```
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /users/{userId} {
      // Users can read their own data
      allow read: if request.auth != null && request.auth.uid == userId;
      
      // Users can update their own data
      allow write: if request.auth != null && request.auth.uid == userId;
      
      // Admins can read all users
      allow read: if request.auth != null && 
                     get(/databases/$(database)/documents/users/$(request.auth.uid)).data.admin == true;
    }
  }
}
```

#### Privacy Best Practices

1. **Don't expose demographics publicly** - only show to user and admins
2. **Allow users to edit** - add edit functionality in profile settings
3. **Allow users to delete** - provide option to clear demographic data
4. **Be transparent** - explain why you're collecting data
5. **Comply with regulations** - GDPR, CCPA, etc.

### Performance Tips

1. **Lazy load survey** - only load component when needed
2. **Cache survey completion status** - avoid repeated Firestore reads
3. **Batch writes** - if collecting multiple data points
4. **Index demographics fields** - if querying by demographics in admin panel

### Next Steps

1. ✅ Feature is installed and working
2. 📊 Add analytics to track survey completion rate
3. 🎨 Customize styling to match your brand
4. 📝 Add more fields based on your needs
5. 🔧 Add edit functionality in profile settings
6. 📈 Build admin dashboard to view demographics
7. 🎯 Use demographics for content personalization

### Documentation

- **Full Documentation:** `docs/DEMOGRAPHIC_SURVEY.md`
- **Implementation Details:** `docs/IMPLEMENTATION_SUMMARY.md`
- **Flow Diagrams:** `docs/ONBOARDING_FLOW.md`

### Support

If you encounter issues:
1. Check the troubleshooting section above
2. Review the full documentation
3. Check Firebase Console for errors
4. Open an issue on GitHub

### Example Use Cases

#### Analytics Query

```javascript
// Get age distribution
const usersSnapshot = await firebase.firestore()
  .collection('users')
  .where('demographicsSurveyCompleted', '==', true)
  .get();

const ageGroups = {
  '13-17': 0,
  '18-24': 0,
  '25-34': 0,
  '35-44': 0,
  '45+': 0
};

usersSnapshot.forEach(doc => {
  const age = doc.data().demographics?.age;
  if (age >= 13 && age <= 17) ageGroups['13-17']++;
  else if (age >= 18 && age <= 24) ageGroups['18-24']++;
  // ... etc
});

console.log('Age Distribution:', ageGroups);
```

#### Personalized Content

```javascript
// Show content based on interests
const currentUser = firebase.auth().currentUser;
const userDoc = await firebase.firestore()
  .collection('users')
  .doc(currentUser.uid)
  .get();

const interests = userDoc.data().demographics?.interests || [];

// Filter posts by interests
const posts = await firebase.firestore()
  .collection('posts')
  .where('tags', 'array-contains-any', interests)
  .get();
```

---

**Ready to go!** 🚀 The demographic survey feature is now fully integrated into your Instagram clone.
