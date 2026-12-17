import { createSlice, createAsyncThunk, createEntityAdapter } from '@reduxjs/toolkit'
import { client } from '../../api/client'

const studentsAdapter = createEntityAdapter()
const initialState = studentsAdapter.getInitialState({
  status: 'idle',
})

export const fetchStudents = createAsyncThunk('students/fetchStudents', async () => {
  const response = await client.get('/fakeServer/students')
  return response.data
})

const studentsSlice = createSlice({
  name: 'students',
  initialState,
  reducers: {},
  extraReducers(builder) {
    builder
      .addCase(fetchStudents.pending, (state) => { state.status = 'loading' })
      .addCase(fetchStudents.fulfilled, (state, action) => {
        state.status = 'succeeded'
        studentsAdapter.setAll(state, action.payload)
      })
  },
})

export default studentsSlice.reducer

export const {
  selectAll: selectAllStudents,
  selectById: selectStudentById,
} = studentsAdapter.getSelectors((state) => state.students)
