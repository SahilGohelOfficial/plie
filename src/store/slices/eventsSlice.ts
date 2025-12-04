import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import { eventsApi, EventItem } from '../../services/api';
import { RootState } from '../index';

interface EventsState {
  items: EventItem[];
  isLoading: boolean;
  error: string | null;
}

const initialState: EventsState = {
  items: [],
  isLoading: false,
  error: null,
};

// Async thunk for fetching events
export const fetchEvents = createAsyncThunk(
  'events/fetchEvents',
  async (_, { getState, rejectWithValue }) => {
    try {
      const state = getState() as RootState;
      const token = state.auth.token;
      
      if (!token) {
        throw new Error('No authentication token');
      }
      
      const response = await eventsApi.getEvents(token);
      
      // Map API response to EventItem format
      const mappedEvents: EventItem[] = response.data.events.map(event => ({
        id: `${event.event_id}-${event.event_date_id}`, // Unique ID combining event_id and event_date_id
        title: event.event_name,
        date: event.readable_from_date + (event.readable_to_date ? ` – ${event.readable_to_date}` : ''),
        price: event.event_price_from === 0 && event.event_price_to === 0 
          ? 'Free' 
          : `€${event.event_price_from}${event.event_price_to > event.event_price_from ? ` – €${event.event_price_to}` : ''}`,
        location: `${event.city}, ${event.country}`,
        image: event.event_profile_img,
        tags: [...event.keywords.slice(0, 2), ...event.danceStyles.slice(0, 2).map(ds => ds.ds_name)],
        isFavorite: event.isFavorite === 1,
      }));
      
      return mappedEvents;
    } catch (error: any) {
      console.error('Fetch events error:', error);
      return rejectWithValue(error.response?.data?.message || error.message || 'Failed to fetch events');
    }
  }
);

const eventsSlice = createSlice({
  name: 'events',
  initialState,
  reducers: {
    clearEvents: (state) => {
      state.items = [];
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchEvents.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(fetchEvents.fulfilled, (state, action: PayloadAction<EventItem[]>) => {
        state.isLoading = false;
        state.items = action.payload;
        state.error = null;
      })
      .addCase(fetchEvents.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload as string;
      });
  },
});

export const { clearEvents } = eventsSlice.actions;
export default eventsSlice.reducer;
