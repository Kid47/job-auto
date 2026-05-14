import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface Job {
  id: string;
  title: string;
  company: string;
  location: string;
  description: string;
  salary: string;
  matchScore: number;
  skills: string[];
  type: string;
  logo?: string;
}

interface JobsState {
  list: Job[];
  currentJob: Job | null;
  loading: boolean;
  error: string | null;
}

const initialState: JobsState = {
  list: [],
  currentJob: null,
  loading: false,
  error: null,
};

const jobsSlice = createSlice({
  name: 'jobs',
  initialState,
  reducers: {
    fetchJobsStart: (state) => {
      state.loading = true;
    },
    fetchJobsSuccess: (state, action: PayloadAction<Job[]>) => {
      state.list = action.payload;
      state.loading = false;
    },
    fetchJobDetailsSuccess: (state, action: PayloadAction<Job>) => {
      state.currentJob = action.payload;
      state.loading = false;
    },
    setJobsError: (state, action: PayloadAction<string>) => {
      state.loading = false;
      state.error = action.payload;
    },
  },
});

export const { fetchJobsStart, fetchJobsSuccess, fetchJobDetailsSuccess, setJobsError } = jobsSlice.actions;
export default jobsSlice.reducer;
