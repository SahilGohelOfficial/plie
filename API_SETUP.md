# API Integration Setup

## ✅ **Complete API Setup**

### **API Endpoints**
- **Login**: `POST http://3.7.81.243/projects/plie-api/public/api/login`
- **Events Listing**: `POST http://3.7.81.243/projects/plie-api/public/api/events-listing`

### **Test Credentials**
- Email: `testpracticaluser001@mailinator.com`
- Password: `Test@123`

---

## **Redux Store Structure**

### **1. Auth Slice** (`src/store/slices/authSlice.ts`)
- Manages user authentication state
- Stores JWT token and user info
- Actions: `loginUser`, `logout`, `clearError`

### **2. Events Slice** (`src/store/slices/eventsSlice.ts`)
- Fetches and manages events from API
- Caches events data
- Actions: `fetchEvents`, `clearEvents`

### **3. Favorites Slice** (`src/store/slices/favoritesSlice.ts`)
- Manages favorite events locally
- Actions: `toggleFavorite`, `clearFavorites`

---

## **How It Works**

### **Login Flow**
1. User enters credentials on LoginScreen
2. Redux action `loginUser` is dispatched
3. API call is made to `/login`
4. On success: Token is stored in Redux
5. RootStackNavigator detects auth state change
6. User is redirected to MainTabs (Events screen)

### **Events Flow**
1. When EventsScreen loads and user is authenticated
2. `fetchEvents` action is dispatched
3. API call to `/events-listing` with Bearer token
4. Events are stored in Redux and displayed
5. Falls back to static data if API fails or not authenticated

---

## **Files Created**

```
src/
├── services/
│   ├── apiClient.ts         # Axios instance with interceptors
│   └── api.ts               # API service functions
├── store/
│   ├── slices/
│   │   ├── authSlice.ts     # Auth state management
│   │   ├── eventsSlice.ts   # Events state management
│   │   └── favoritesSlice.ts# Favorites state management
│   ├── index.ts             # Store configuration
│   └── hooks.ts             # Typed Redux hooks
└── screens/
    └── Login/
        └── LoginScreen.tsx  # Login UI
```

---

## **Usage**

### **Login**
```typescript
import { loginUser } from '../../store/slices/authSlice';

const result = await dispatch(loginUser({ email, password })).unwrap();
```

### **Fetch Events**
```typescript
import { fetchEvents } from '../../store/slices/eventsSlice';

dispatch(fetchEvents());
```

### **Access State**
```typescript
const { token, user, isAuthenticated } = useAppSelector(state => state.auth);
const { items, isLoading, error } = useAppSelector(state => state.events);
const favoriteItems = useAppSelector(state => state.favorites.items);
```

---

## **Features**

✅ JWT Bearer token authentication
✅ Automatic token injection in API requests
✅ Loading states with ActivityIndicator
✅ Error handling with user feedback
✅ Fallback to static data
✅ Redux Toolkit for state management
✅ TypeScript support
✅ Axios interceptors for global config

---

## **Testing**

1. Run the app: `npm run android` or `npm run ios`
2. Login screen will appear first
3. Use pre-filled credentials or enter manually
4. Click "Login" button
5. On success, events will be fetched from API
6. Events screen shows API data (or static fallback)
