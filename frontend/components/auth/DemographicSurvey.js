import firebase from 'firebase';
import React, { useState } from 'react';
import { Button, ScrollView, Text, TextInput, View } from 'react-native';
import { Snackbar } from 'react-native-paper';
import { Picker } from '@react-native-picker/picker';
import { container, form, text } from '../styles';

require('firebase/firestore');

export default function DemographicSurvey(props) {
    const [age, setAge] = useState('');
    const [gender, setGender] = useState('');
    const [location, setLocation] = useState('');
    const [interests, setInterests] = useState('');
    const [occupation, setOccupation] = useState('');
    const [isValid, setIsValid] = useState({ bool: false, boolSnack: false, message: '' });
    const [isSubmitting, setIsSubmitting] = useState(false);

    const onSubmit = () => {
        // Validate required fields
        if (!age || !gender || !location) {
            setIsValid({ 
                bool: true, 
                boolSnack: true, 
                message: "Please fill out age, gender, and location" 
            });
            return;
        }

        // Validate age is a number
        const ageNum = parseInt(age);
        if (isNaN(ageNum) || ageNum < 13 || ageNum > 120) {
            setIsValid({ 
                bool: true, 
                boolSnack: true, 
                message: "Please enter a valid age (13-120)" 
            });
            return;
        }

        setIsSubmitting(true);

        // Save demographic data to Firestore
        firebase.firestore()
            .collection("users")
            .doc(firebase.auth().currentUser.uid)
            .update({
                demographics: {
                    age: ageNum,
                    gender,
                    location,
                    interests: interests.split(',').map(i => i.trim()).filter(i => i.length > 0),
                    occupation,
                    completedAt: firebase.firestore.FieldValue.serverTimestamp()
                },
                demographicsSurveyCompleted: true
            })
            .then(() => {
                setIsSubmitting(false);
                // Navigation will happen automatically when auth state updates
            })
            .catch((error) => {
                setIsSubmitting(false);
                setIsValid({ 
                    bool: true, 
                    boolSnack: true, 
                    message: "Error saving survey: " + error.message 
                });
            });
    };

    const onSkip = () => {
        // Mark survey as skipped
        firebase.firestore()
            .collection("users")
            .doc(firebase.auth().currentUser.uid)
            .update({
                demographicsSurveyCompleted: true,
                demographicsSurveySkipped: true
            })
            .then(() => {
                // Navigation will happen automatically
            })
            .catch((error) => {
                setIsValid({ 
                    bool: true, 
                    boolSnack: true, 
                    message: "Error: " + error.message 
                });
            });
    };

    return (
        <ScrollView style={container.container}>
            <View style={container.formCenter}>
                <Text style={[text.large, text.bold, text.center, { marginBottom: 10 }]}>
                    Tell us about yourself
                </Text>
                <Text style={[text.medium, text.grey, text.center, { marginBottom: 20 }]}>
                    This helps us personalize your experience
                </Text>

                <Text style={[text.bold, { marginBottom: 5 }]}>Age *</Text>
                <TextInput
                    style={form.textInput}
                    placeholder="Enter your age"
                    value={age}
                    keyboardType="numeric"
                    onChangeText={(text) => setAge(text)}
                />

                <Text style={[text.bold, { marginBottom: 5 }]}>Gender *</Text>
                <View style={form.textInput}>
                    <Picker
                        selectedValue={gender}
                        onValueChange={(itemValue) => setGender(itemValue)}
                    >
                        <Picker.Item label="Select gender..." value="" />
                        <Picker.Item label="Male" value="male" />
                        <Picker.Item label="Female" value="female" />
                        <Picker.Item label="Non-binary" value="non-binary" />
                        <Picker.Item label="Prefer not to say" value="prefer-not-to-say" />
                        <Picker.Item label="Other" value="other" />
                    </Picker>
                </View>

                <Text style={[text.bold, { marginBottom: 5 }]}>Location (City, Country) *</Text>
                <TextInput
                    style={form.textInput}
                    placeholder="e.g., New York, USA"
                    value={location}
                    onChangeText={(text) => setLocation(text)}
                />

                <Text style={[text.bold, { marginBottom: 5 }]}>Occupation</Text>
                <TextInput
                    style={form.textInput}
                    placeholder="What do you do?"
                    value={occupation}
                    onChangeText={(text) => setOccupation(text)}
                />

                <Text style={[text.bold, { marginBottom: 5 }]}>Interests</Text>
                <TextInput
                    style={form.textInput}
                    placeholder="e.g., Photography, Travel, Food"
                    value={interests}
                    multiline
                    numberOfLines={3}
                    onChangeText={(text) => setInterests(text)}
                />
                <Text style={[text.small, text.grey, { marginBottom: 15 }]}>
                    Separate multiple interests with commas
                </Text>

                <Button
                    style={form.button}
                    onPress={() => onSubmit()}
                    title={isSubmitting ? "Submitting..." : "Complete Survey"}
                    disabled={isSubmitting}
                />

                <View style={{ marginTop: 15 }}>
                    <Button
                        onPress={() => onSkip()}
                        title="Skip for now"
                        color="grey"
                        disabled={isSubmitting}
                    />
                </View>
            </View>

            <Snackbar
                visible={isValid.boolSnack}
                duration={3000}
                onDismiss={() => { setIsValid({ ...isValid, boolSnack: false }) }}>
                {isValid.message}
            </Snackbar>
        </ScrollView>
    );
}
