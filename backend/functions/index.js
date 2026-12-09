const functions = require('firebase-functions');
const admin = require('firebase-admin');

admin.initializeApp();
const db = admin.firestore();

/**
 * Validation utilities
 */
const validators = {
  /**
   * Validates that a value is a non-empty string
   * @param {*} value - The value to validate
   * @param {string} fieldName - The name of the field for error messages
   * @returns {Object} { valid: boolean, error?: string }
   */
  isValidId: (value, fieldName = 'ID') => {
    if (!value || typeof value !== 'string' || value.trim().length === 0) {
      return { valid: false, error: `Invalid ${fieldName}: must be a non-empty string` };
    }
    return { valid: true };
  },

  /**
   * Validates that a document exists in Firestore
   * @param {admin.firestore.DocumentReference} docRef - Reference to the document
   * @param {string} docType - Type of document for error messages
   * @returns {Promise<Object>} { exists: boolean, error?: string, data?: any }
   */
  documentExists: async (docRef, docType = 'document') => {
    try {
      const snapshot = await docRef.get();
      if (!snapshot.exists) {
        return { exists: false, error: `${docType} not found` };
      }
      return { exists: true, data: snapshot.data() };
    } catch (error) {
      return { exists: false, error: `Error checking ${docType}: ${error.message}` };
    }
  },

  /**
   * Validates that all required IDs are present and valid
   * @param {Object} params - Object containing ID parameters
   * @returns {Object} { valid: boolean, error?: string }
   */
  validateParams: (params) => {
    for (const [key, value] of Object.entries(params)) {
      const validation = validators.isValidId(value, key);
      if (!validation.valid) {
        return validation;
      }
    }
    return { valid: true };
  }
};

/**
 * Error handler utility
 */
const errorHandler = {
  /**
   * Logs and returns a formatted error
   * @param {string} functionName - Name of the function
   * @param {string} message - Error message
   * @param {Error} error - Original error object
   * @returns {Promise<void>}
   */
  handle: async (functionName, message, error) => {
    const errorLog = {
      function: functionName,
      message,
      error: error?.message || 'Unknown error',
      timestamp: new Date().toISOString()
    };
    functions.logger.error(errorLog);
    throw new functions.https.HttpsError('internal', message);
  }
};

/**
 * Increments the like count for a post
 * Triggered when a like document is created
 */
exports.addLike = functions.firestore
  .document('/posts/{creatorId}/userPosts/{postId}/likes/{userId}')
  .onCreate(async (snap, context) => {
    const { creatorId, postId, userId } = context.params;

    // Validate parameters
    const paramValidation = validators.validateParams({ creatorId, postId, userId });
    if (!paramValidation.valid) {
      functions.logger.error(`addLike validation failed: ${paramValidation.error}`);
      throw new functions.https.HttpsError('invalid-argument', paramValidation.error);
    }

    try {
      const postRef = db
        .collection('posts')
        .doc(creatorId)
        .collection('userPosts')
        .doc(postId);

      // Verify post exists before updating
      const postValidation = await validators.documentExists(postRef, 'Post');
      if (!postValidation.exists) {
        functions.logger.warn(`addLike: Post not found - creatorId: ${creatorId}, postId: ${postId}`);
        throw new functions.https.HttpsError('not-found', postValidation.error);
      }

      // Update like count
      await postRef.update({
        likesCount: admin.firestore.FieldValue.increment(1)
      });

      functions.logger.info(`Like added successfully - postId: ${postId}, userId: ${userId}`);
    } catch (error) {
      if (error.code === 'not-found') {
        throw error;
      }
      await errorHandler.handle('addLike', 'Failed to increment like count', error);
    }
  });

/**
 * Decrements the like count for a post
 * Triggered when a like document is deleted
 */
exports.removeLike = functions.firestore
  .document('/posts/{creatorId}/userPosts/{postId}/likes/{userId}')
  .onDelete(async (snap, context) => {
    const { creatorId, postId, userId } = context.params;

    // Validate parameters
    const paramValidation = validators.validateParams({ creatorId, postId, userId });
    if (!paramValidation.valid) {
      functions.logger.error(`removeLike validation failed: ${paramValidation.error}`);
      throw new functions.https.HttpsError('invalid-argument', paramValidation.error);
    }

    try {
      const postRef = db
        .collection('posts')
        .doc(creatorId)
        .collection('userPosts')
        .doc(postId);

      // Verify post exists before updating
      const postValidation = await validators.documentExists(postRef, 'Post');
      if (!postValidation.exists) {
        functions.logger.warn(`removeLike: Post not found - creatorId: ${creatorId}, postId: ${postId}`);
        throw new functions.https.HttpsError('not-found', postValidation.error);
      }

      // Update like count
      await postRef.update({
        likesCount: admin.firestore.FieldValue.increment(-1)
      });

      functions.logger.info(`Like removed successfully - postId: ${postId}, userId: ${userId}`);
    } catch (error) {
      if (error.code === 'not-found') {
        throw error;
      }
      await errorHandler.handle('removeLike', 'Failed to decrement like count', error);
    }
  });

/**
 * Increments follower and following counts
 * Triggered when a follow relationship is created
 */
exports.addFollower = functions.firestore
  .document('/following/{userId}/userFollowing/{followingId}')
  .onCreate(async (snap, context) => {
    const { userId, followingId } = context.params;

    // Validate parameters
    const paramValidation = validators.validateParams({ userId, followingId });
    if (!paramValidation.valid) {
      functions.logger.error(`addFollower validation failed: ${paramValidation.error}`);
      throw new functions.https.HttpsError('invalid-argument', paramValidation.error);
    }

    // Prevent self-following
    if (userId === followingId) {
      functions.logger.warn(`addFollower: Attempted self-follow - userId: ${userId}`);
      throw new functions.https.HttpsError('invalid-argument', 'Users cannot follow themselves');
    }

    try {
      const followingUserRef = db.collection('users').doc(followingId);
      const followerUserRef = db.collection('users').doc(userId);

      // Verify both users exist
      const followingUserValidation = await validators.documentExists(followingUserRef, 'Following user');
      if (!followingUserValidation.exists) {
        functions.logger.warn(`addFollower: Following user not found - followingId: ${followingId}`);
        throw new functions.https.HttpsError('not-found', followingUserValidation.error);
      }

      const followerUserValidation = await validators.documentExists(followerUserRef, 'Follower user');
      if (!followerUserValidation.exists) {
        functions.logger.warn(`addFollower: Follower user not found - userId: ${userId}`);
        throw new functions.https.HttpsError('not-found', followerUserValidation.error);
      }

      // Update both user documents in a batch
      const batch = db.batch();
      batch.update(followingUserRef, {
        followersCount: admin.firestore.FieldValue.increment(1)
      });
      batch.update(followerUserRef, {
        followingCount: admin.firestore.FieldValue.increment(1)
      });

      await batch.commit();
      functions.logger.info(`Follower added successfully - userId: ${userId}, followingId: ${followingId}`);
    } catch (error) {
      if (error.code === 'not-found' || error.code === 'invalid-argument') {
        throw error;
      }
      await errorHandler.handle('addFollower', 'Failed to update follower counts', error);
    }
  });

/**
 * Decrements follower and following counts
 * Triggered when a follow relationship is deleted
 */
exports.removeFollower = functions.firestore
  .document('/following/{userId}/userFollowing/{followingId}')
  .onDelete(async (snap, context) => {
    const { userId, followingId } = context.params;

    // Validate parameters
    const paramValidation = validators.validateParams({ userId, followingId });
    if (!paramValidation.valid) {
      functions.logger.error(`removeFollower validation failed: ${paramValidation.error}`);
      throw new functions.https.HttpsError('invalid-argument', paramValidation.error);
    }

    try {
      const followingUserRef = db.collection('users').doc(followingId);
      const followerUserRef = db.collection('users').doc(userId);

      // Verify both users exist
      const followingUserValidation = await validators.documentExists(followingUserRef, 'Following user');
      if (!followingUserValidation.exists) {
        functions.logger.warn(`removeFollower: Following user not found - followingId: ${followingId}`);
        throw new functions.https.HttpsError('not-found', followingUserValidation.error);
      }

      const followerUserValidation = await validators.documentExists(followerUserRef, 'Follower user');
      if (!followerUserValidation.exists) {
        functions.logger.warn(`removeFollower: Follower user not found - userId: ${userId}`);
        throw new functions.https.HttpsError('not-found', followerUserValidation.error);
      }

      // Update both user documents in a batch
      const batch = db.batch();
      batch.update(followingUserRef, {
        followersCount: admin.firestore.FieldValue.increment(-1)
      });
      batch.update(followerUserRef, {
        followingCount: admin.firestore.FieldValue.increment(-1)
      });

      await batch.commit();
      functions.logger.info(`Follower removed successfully - userId: ${userId}, followingId: ${followingId}`);
    } catch (error) {
      if (error.code === 'not-found' || error.code === 'invalid-argument') {
        throw error;
      }
      await errorHandler.handle('removeFollower', 'Failed to update follower counts', error);
    }
  });

/**
 * Increments the comment count for a post
 * Triggered when a comment document is created
 */
exports.addComment = functions.firestore
  .document('/posts/{creatorId}/userPosts/{postId}/comments/{userId}')
  .onCreate(async (snap, context) => {
    const { creatorId, postId, userId } = context.params;

    // Validate parameters
    const paramValidation = validators.validateParams({ creatorId, postId, userId });
    if (!paramValidation.valid) {
      functions.logger.error(`addComment validation failed: ${paramValidation.error}`);
      throw new functions.https.HttpsError('invalid-argument', paramValidation.error);
    }

    try {
      const postRef = db
        .collection('posts')
        .doc(creatorId)
        .collection('userPosts')
        .doc(postId);

      // Verify post exists before updating
      const postValidation = await validators.documentExists(postRef, 'Post');
      if (!postValidation.exists) {
        functions.logger.warn(`addComment: Post not found - creatorId: ${creatorId}, postId: ${postId}`);
        throw new functions.https.HttpsError('not-found', postValidation.error);
      }

      // Verify comment data exists
      const commentData = snap.data();
      if (!commentData || Object.keys(commentData).length === 0) {
        functions.logger.warn(`addComment: Empty comment data - postId: ${postId}, userId: ${userId}`);
        throw new functions.https.HttpsError('invalid-argument', 'Comment data is empty');
      }

      // Update comment count
      await postRef.update({
        commentsCount: admin.firestore.FieldValue.increment(1)
      });

      functions.logger.info(`Comment added successfully - postId: ${postId}, userId: ${userId}`);
    } catch (error) {
      if (error.code === 'not-found' || error.code === 'invalid-argument') {
        throw error;
      }
      await errorHandler.handle('addComment', 'Failed to increment comment count', error);
    }
  });
