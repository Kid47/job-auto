import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface AIState {
  resumeOptimization: any;
  generatedEmail: string | null;
  mockInterviewFeedback: any;
  studyPlan: any;
  loading: boolean;
  error: string | null;
}

const initialState: AIState = {
  resumeOptimization: null,
  generatedEmail: null,
  mockInterviewFeedback: null,
  studyPlan: null,
  loading: false,
  error: null,
};

const aiSlice = createSlice({
  name: 'ai',
  initialState,
  reducers: {
    setLoading: (state, action: PayloadAction<boolean>) => {
      state.loading = action.payload;
    },
    setResumeOptimization: (state, action: PayloadAction<any>) => {
      state.resumeOptimization = action.payload;
    },
    setGeneratedEmail: (state, action: PayloadAction<string>) => {
      state.generatedEmail = action.payload;
    },
    setStudyPlan: (state, action: PayloadAction<any>) => {
      state.studyPlan = action.payload;
    },
    setAIError: (state, action: PayloadAction<string>) => {
      state.error = action.payload;
    },
  },
});

export const { setLoading, setResumeOptimization, setGeneratedEmail, setStudyPlan, setAIError } = aiSlice.actions;
export default aiSlice.reducer;
