import React, { useState } from 'react';
import {
  Container,
  Paper,
  Typography,
  Accordion,
  AccordionSummary,
  AccordionDetails,
  Box,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  Divider,
  Card,
  CardContent,
} from '@material-ui/core';
import { makeStyles } from '@material-ui/core/styles';
import ExpandMoreIcon from '@material-ui/icons/ExpandMore';
import PersonIcon from '@material-ui/icons/Person';
import PhotoIcon from '@material-ui/icons/Photo';
import ThumbUpIcon from '@material-ui/icons/ThumbUp';
import ChatIcon from '@material-ui/icons/Chat';
import NotificationsIcon from '@material-ui/icons/Notifications';
import SearchIcon from '@material-ui/icons/Search';
import GroupIcon from '@material-ui/icons/Group';
import CameraAltIcon from '@material-ui/icons/CameraAlt';
import SecurityIcon from '@material-ui/icons/Security';
import HelpIcon from '@material-ui/icons/Help';

const useStyles = makeStyles((theme) => ({
  root: {
    paddingTop: theme.spacing(4),
    paddingBottom: theme.spacing(4),
  },
  header: {
    marginBottom: theme.spacing(4),
    textAlign: 'center',
  },
  title: {
    fontWeight: 'bold',
    marginBottom: theme.spacing(1),
  },
  subtitle: {
    color: theme.palette.text.secondary,
    marginBottom: theme.spacing(3),
  },
  section: {
    marginBottom: theme.spacing(3),
  },
  accordion: {
    marginBottom: theme.spacing(2),
  },
  accordionSummary: {
    backgroundColor: theme.palette.primary.light,
    color: theme.palette.primary.contrastText,
  },
  accordionDetails: {
    flexDirection: 'column',
  },
  featureList: {
    marginTop: theme.spacing(2),
  },
  card: {
    marginTop: theme.spacing(2),
    backgroundColor: theme.palette.background.default,
  },
  stepList: {
    marginLeft: theme.spacing(2),
  },
  icon: {
    marginRight: theme.spacing(1),
  },
}));

export default function Support() {
  const classes = useStyles();

  return (
    <Container maxWidth="lg" className={classes.root}>
      <Box className={classes.header}>
        <Typography variant="h3" className={classes.title}>
          <HelpIcon className={classes.icon} />
          InstagramClone Support & User Guide
        </Typography>
        <Typography variant="h6" className={classes.subtitle}>
          Learn how to use all features of the InstagramClone application
        </Typography>
      </Box>

      {/* Authentication Section */}
      <Accordion className={classes.accordion} defaultExpanded>
        <AccordionSummary
          expandIcon={<ExpandMoreIcon />}
          className={classes.accordionSummary}
        >
          <SecurityIcon className={classes.icon} />
          <Typography variant="h6">Authentication & Account Setup</Typography>
        </AccordionSummary>
        <AccordionDetails className={classes.accordionDetails}>
          <Typography variant="body1" paragraph>
            Get started with InstagramClone by creating an account or logging in.
          </Typography>
          <List className={classes.featureList}>
            <ListItem>
              <ListItemIcon><PersonIcon /></ListItemIcon>
              <ListItemText
                primary="Sign Up"
                secondary="Create a new account with your email and password. Choose a unique username that will identify you on the platform."
              />
            </ListItem>
            <ListItem>
              <ListItemIcon><PersonIcon /></ListItemIcon>
              <ListItemText
                primary="Log In"
                secondary="Enter your email and password to access your account. Your session will be saved for future visits."
              />
            </ListItem>
            <ListItem>
              <ListItemIcon><SecurityIcon /></ListItemIcon>
              <ListItemText
                primary="Security"
                secondary="Your password is securely stored using Firebase Authentication. Never share your login credentials with others."
              />
            </ListItem>
          </List>
        </AccordionDetails>
      </Accordion>

      {/* Posts Section */}
      <Accordion className={classes.accordion}>
        <AccordionSummary
          expandIcon={<ExpandMoreIcon />}
          className={classes.accordionSummary}
        >
          <PhotoIcon className={classes.icon} />
          <Typography variant="h6">Creating & Managing Posts</Typography>
        </AccordionSummary>
        <AccordionDetails className={classes.accordionDetails}>
          <Typography variant="body1" paragraph>
            Share your moments with the community by uploading photos and videos.
          </Typography>
          <List className={classes.featureList}>
            <ListItem>
              <ListItemIcon><CameraAltIcon /></ListItemIcon>
              <ListItemText
                primary="Capture Photos"
                secondary="Use the Camera tab to take a new photo with your device camera. Switch between front and back cameras as needed."
              />
            </ListItem>
            <ListItem>
              <ListItemIcon><CameraAltIcon /></ListItemIcon>
              <ListItemText
                primary="Record Videos"
                secondary="Record videos up to 60 seconds long. Videos are automatically compressed and a thumbnail is generated for preview."
              />
            </ListItem>
            <ListItem>
              <ListItemIcon><PhotoIcon /></ListItemIcon>
              <ListItemText
                primary="Pick from Gallery"
                secondary="Select existing photos or videos from your device's media library instead of capturing new ones."
              />
            </ListItem>
            <ListItem>
              <ListItemIcon><PhotoIcon /></ListItemIcon>
              <ListItemText
                primary="Add Captions"
                secondary="Write a caption for your post. Use @username to mention other users in your caption."
              />
            </ListItem>
            <ListItem>
              <ListItemIcon><PhotoIcon /></ListItemIcon>
              <ListItemText
                primary="Upload"
                secondary="Upload your post to the server. The media is stored securely and becomes visible to your followers."
              />
            </ListItem>
          </List>
        </AccordionDetails>
      </Accordion>

      {/* Interactions Section */}
      <Accordion className={classes.accordion}>
        <AccordionSummary
          expandIcon={<ExpandMoreIcon />}
          className={classes.accordionSummary}
        >
          <ThumbUpIcon className={classes.icon} />
          <Typography variant="h6">Liking & Commenting</Typography>
        </AccordionSummary>
        <AccordionDetails className={classes.accordionDetails}>
          <Typography variant="body1" paragraph>
            Engage with posts from other users through likes and comments.
          </Typography>
          <List className={classes.featureList}>
            <ListItem>
              <ListItemIcon><ThumbUpIcon /></ListItemIcon>
              <ListItemText
                primary="Like a Post"
                secondary="Tap the heart icon on any post to like it. The post creator will receive a notification. Tap again to unlike."
              />
            </ListItem>
            <ListItem>
              <ListItemIcon><ChatIcon /></ListItemIcon>
              <ListItemText
                primary="Comment on Posts"
                secondary="Tap the comment icon to add your thoughts. Comments are visible to all users viewing the post."
              />
            </ListItem>
            <ListItem>
              <ListItemIcon><ThumbUpIcon /></ListItemIcon>
              <ListItemText
                primary="View Engagement"
                secondary="See the total number of likes and comments on each post. This helps you understand what content resonates with your audience."
              />
            </ListItem>
            <ListItem>
              <ListItemIcon><NotificationsIcon /></ListItemIcon>
              <ListItemText
                primary="Get Notifications"
                secondary="Receive notifications when someone likes or comments on your posts."
              />
            </ListItem>
          </List>
        </AccordionDetails>
      </Accordion>

      {/* Follow System Section */}
      <Accordion className={classes.accordion}>
        <AccordionSummary
          expandIcon={<ExpandMoreIcon />}
          className={classes.accordionSummary}
        >
          <GroupIcon className={classes.icon} />
          <Typography variant="h6">Follow System & Feed</Typography>
        </AccordionSummary>
        <AccordionDetails className={classes.accordionDetails}>
          <Typography variant="body1" paragraph>
            Build your network by following other users and viewing their content.
          </Typography>
          <List className={classes.featureList}>
            <ListItem>
              <ListItemIcon><GroupIcon /></ListItemIcon>
              <ListItemText
                primary="Follow Users"
                secondary="Visit a user's profile and tap the Follow button to start seeing their posts in your feed."
              />
            </ListItem>
            <ListItem>
              <ListItemIcon><GroupIcon /></ListItemIcon>
              <ListItemText
                primary="Unfollow Users"
                secondary="Stop following a user by tapping the Following button on their profile. You won't see their posts in your feed anymore."
              />
            </ListItem>
            <ListItem>
              <ListItemIcon><PhotoIcon /></ListItemIcon>
              <ListItemText
                primary="View Your Feed"
                secondary="The Feed tab shows posts from all users you follow, sorted by most recent. Pull down to refresh and see new posts."
              />
            </ListItem>
            <ListItem>
              <ListItemIcon><GroupIcon /></ListItemIcon>
              <ListItemText
                primary="Track Followers"
                secondary="View your follower and following counts on your profile. These numbers update automatically when users follow or unfollow you."
              />
            </ListItem>
          </List>
        </AccordionDetails>
      </Accordion>

      {/* Search Section */}
      <Accordion className={classes.accordion}>
        <AccordionSummary
          expandIcon={<ExpandMoreIcon />}
          className={classes.accordionSummary}
        >
          <SearchIcon className={classes.icon} />
          <Typography variant="h6">Searching for Users</Typography>
        </AccordionSummary>
        <AccordionDetails className={classes.accordionDetails}>
          <Typography variant="body1" paragraph>
            Find and discover other users on the platform.
          </Typography>
          <List className={classes.featureList}>
            <ListItem>
              <ListItemIcon><SearchIcon /></ListItemIcon>
              <ListItemText
                primary="Access Search"
                secondary="Tap the Search tab at the bottom of the app to open the search interface."
              />
            </ListItem>
            <ListItem>
              <ListItemIcon><SearchIcon /></ListItemIcon>
              <ListItemText
                primary="Search by Username"
                secondary="Type a username in the search box. Results appear in real-time as you type."
              />
            </ListItem>
            <ListItem>
              <ListItemIcon><PersonIcon /></ListItemIcon>
              <ListItemText
                primary="View Profiles"
                secondary="Tap on a search result to view that user's profile, including their posts and follower information."
              />
            </ListItem>
            <ListItem>
              <ListItemIcon><GroupIcon /></ListItemIcon>
              <ListItemText
                primary="Follow from Search"
                secondary="Follow users directly from the search results or their profile page."
              />
            </ListItem>
          </List>
        </AccordionDetails>
      </Accordion>

      {/* Profiles Section */}
      <Accordion className={classes.accordion}>
        <AccordionSummary
          expandIcon={<ExpandMoreIcon />}
          className={classes.accordionSummary}
        >
          <PersonIcon className={classes.icon} />
          <Typography variant="h6">User Profiles</Typography>
        </AccordionSummary>
        <AccordionDetails className={classes.accordionDetails}>
          <Typography variant="body1" paragraph>
            Manage your profile and view other users' profiles.
          </Typography>
          <List className={classes.featureList}>
            <ListItem>
              <ListItemIcon><PersonIcon /></ListItemIcon>
              <ListItemText
                primary="Your Profile"
                secondary="Tap the Profile tab to view your own profile. See your posts, follower count, and following count."
              />
            </ListItem>
            <ListItem>
              <ListItemIcon><PhotoIcon /></ListItemIcon>
              <ListItemText
                primary="Profile Picture"
                secondary="Set a profile picture that represents you. This image appears on your profile and next to your posts."
              />
            </ListItem>
            <ListItem>
              <ListItemIcon><PersonIcon /></ListItemIcon>
              <ListItemText
                primary="Bio & Information"
                secondary="Add a bio to your profile to tell others about yourself. Include your interests, location, or website."
              />
            </ListItem>
            <ListItem>
              <ListItemIcon><PhotoIcon /></ListItemIcon>
              <ListItemText
                primary="View Your Posts"
                secondary="Your profile displays all posts you've created in a grid format. Tap any post to view it in detail."
              />
            </ListItem>
            <ListItem>
              <ListItemIcon><PersonIcon /></ListItemIcon>
              <ListItemText
                primary="Other Users' Profiles"
                secondary="Visit other users' profiles to see their posts, follower count, and follow/unfollow them."
              />
            </ListItem>
          </List>
        </AccordionDetails>
      </Accordion>

      {/* Chat Section */}
      <Accordion className={classes.accordion}>
        <AccordionSummary
          expandIcon={<ExpandMoreIcon />}
          className={classes.accordionSummary}
        >
          <ChatIcon className={classes.icon} />
          <Typography variant="h6">Direct Messaging & Chat</Typography>
        </AccordionSummary>
        <AccordionDetails className={classes.accordionDetails}>
          <Typography variant="body1" paragraph>
            Connect with other users through real-time direct messages.
          </Typography>
          <List className={classes.featureList}>
            <ListItem>
              <ListItemIcon><ChatIcon /></ListItemIcon>
              <ListItemText
                primary="Access Chat"
                secondary="Tap the Chat tab to view all your conversations. Each conversation shows the last message and timestamp."
              />
            </ListItem>
            <ListItem>
              <ListItemIcon><ChatIcon /></ListItemIcon>
              <ListItemText
                primary="Start a Conversation"
                secondary="Search for a user and tap to start a new direct message conversation with them."
              />
            </ListItem>
            <ListItem>
              <ListItemIcon><ChatIcon /></ListItemIcon>
              <ListItemText
                primary="Send Messages"
                secondary="Type your message and tap send. Messages are delivered instantly and appear in real-time for both users."
              />
            </ListItem>
            <ListItem>
              <ListItemIcon><NotificationsIcon /></ListItemIcon>
              <ListItemText
                primary="Unread Indicators"
                secondary="See a badge on the Chat tab showing how many unread messages you have. Tap a conversation to mark it as read."
              />
            </ListItem>
            <ListItem>
              <ListItemIcon><ChatIcon /></ListItemIcon>
              <ListItemText
                primary="Message History"
                secondary="All messages are saved in your conversation history. Scroll up to view previous messages."
              />
            </ListItem>
          </List>
        </AccordionDetails>
      </Accordion>

      {/* Notifications Section */}
      <Accordion className={classes.accordion}>
        <AccordionSummary
          expandIcon={<ExpandMoreIcon />}
          className={classes.accordionSummary}
        >
          <NotificationsIcon className={classes.icon} />
          <Typography variant="h6">Notifications</Typography>
        </AccordionSummary>
        <AccordionDetails className={classes.accordionDetails}>
          <Typography variant="body1" paragraph>
            Stay updated with push notifications for important events.
          </Typography>
          <List className={classes.featureList}>
            <ListItem>
              <ListItemIcon><NotificationsIcon /></ListItemIcon>
              <ListItemText
                primary="Like Notifications"
                secondary="Receive a notification when someone likes one of your posts."
              />
            </ListItem>
            <ListItem>
              <ListItemIcon><NotificationsIcon /></ListItemIcon>
              <ListItemText
                primary="Comment Notifications"
                secondary="Get notified when someone comments on your posts."
              />
            </ListItem>
            <ListItem>
              <ListItemIcon><NotificationsIcon /></ListItemIcon>
              <ListItemText
                primary="Follow Notifications"
                secondary="Receive a notification when a new user follows you."
              />
            </ListItem>
            <ListItem>
              <ListItemIcon><NotificationsIcon /></ListItemIcon>
              <ListItemText
                primary="Mention Notifications"
                secondary="Get notified when someone mentions you (@username) in a post or comment."
              />
            </ListItem>
            <ListItem>
              <ListItemIcon><NotificationsIcon /></ListItemIcon>
              <ListItemText
                primary="Enable/Disable"
                secondary="Manage notification settings in your device settings to control which notifications you receive."
              />
            </ListItem>
          </List>
        </AccordionDetails>
      </Accordion>

      {/* Tips & Best Practices */}
      <Paper className={classes.section} style={{ padding: '20px' }}>
        <Typography variant="h5" gutterBottom>
          💡 Tips & Best Practices
        </Typography>
        <Divider style={{ marginBottom: '16px' }} />
        <List>
          <ListItem>
            <ListItemText
              primary="Use Engaging Captions"
              secondary="Write interesting captions with relevant hashtags and mentions to increase engagement on your posts."
            />
          </ListItem>
          <ListItem>
            <ListItemText
              primary="Post Consistently"
              secondary="Regular posting helps keep your followers engaged and increases your visibility on the platform."
            />
          </ListItem>
          <ListItem>
            <ListItemText
              primary="Engage with Others"
              secondary="Like and comment on posts from users you follow. This builds community and encourages reciprocal engagement."
            />
          </ListItem>
          <ListItem>
            <ListItemText
              primary="Use Mentions Wisely"
              secondary="Tag relevant users in your posts to increase visibility and create meaningful connections."
            />
          </ListItem>
          <ListItem>
            <ListItemText
              primary="Quality Over Quantity"
              secondary="Focus on posting high-quality photos and videos rather than posting frequently with poor quality content."
            />
          </ListItem>
          <ListItem>
            <ListItemText
              primary="Respond to Messages"
              secondary="Reply to direct messages promptly to build stronger relationships with your followers."
            />
          </ListItem>
        </List>
      </Paper>

      {/* Troubleshooting */}
      <Paper className={classes.section} style={{ padding: '20px' }}>
        <Typography variant="h5" gutterBottom>
          🔧 Troubleshooting
        </Typography>
        <Divider style={{ marginBottom: '16px' }} />
        <List>
          <ListItem>
            <ListItemText
              primary="Can't Log In?"
              secondary="Verify your email and password are correct. If you forgot your password, use the password reset option on the login screen."
            />
          </ListItem>
          <ListItem>
            <ListItemText
              primary="Posts Not Uploading?"
              secondary="Check your internet connection. Ensure you have sufficient storage space and that the media file is not corrupted."
            />
          </ListItem>
          <ListItem>
            <ListItemText
              primary="Not Receiving Notifications?"
              secondary="Check your device notification settings and ensure the app has permission to send notifications."
            />
          </ListItem>
          <ListItem>
            <ListItemText
              primary="Can't Find a User?"
              secondary="Make sure you're searching for the correct username. Usernames are case-sensitive."
            />
          </ListItem>
          <ListItem>
            <ListItemText
              primary="Messages Not Sending?"
              secondary="Verify your internet connection is stable. Try closing and reopening the app."
            />
          </ListItem>
        </List>
      </Paper>

      {/* Contact Support */}
      <Card className={classes.card}>
        <CardContent>
          <Typography variant="h6" gutterBottom>
            Need More Help?
          </Typography>
          <Typography variant="body2" color="textSecondary">
            If you encounter any issues not covered in this guide, please contact our support team or visit our GitHub repository for more information.
          </Typography>
        </CardContent>
      </Card>
    </Container>
  );
}
