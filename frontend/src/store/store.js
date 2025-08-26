import { configureStore } from '@reduxjs/toolkit';
import authReducer from './slices/authSlice';
import feedReducer from './slices/feedSlice';
import sadhanaReducer from './slices/sadhanaSlice';
import familyTreeReducer from './slices/familyTreeSlice';
import userReducer from './slices/userSlice';
import eventReducer from './slices/eventSlice';

export const store = configureStore({
  reducer: {
    auth: authReducer,
    feed: feedReducer,
    sadhana: sadhanaReducer,
    familyTree: familyTreeReducer,
    user: userReducer,
    events: eventReducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: ['persist/PERSIST'],
      },
    }),
});

export default store;