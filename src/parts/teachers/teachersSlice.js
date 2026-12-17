import { createSlice, createAsyncThunk, createEntityAdapter } from '@reduxjs/toolkit'
import { client } from '../../api/client'

const teachersAdapter = createEntityAdapter()
const initialState = teachersAdapter.getInitialState()

export const fetchTeachers = createAsyncThunk('teachers/fetchTeachers', async () => {
  const response = await client.get('/fakeServer/teachers')
  return response.data
})

const teachersSlice = createSlice({
  name: 'teachers',
  initialState,
  reducers: {},
  extraReducers(builder) {
    builder.addCase(fetchTeachers.fulfilled, teachersAdapter.setAll)
  },
})

export default teachersSlice.reducer

export const {
  selectAll: selectAllTeachers,
  selectById: selectTeacherById,
} = teachersAdapter.getSelectors((state) => state.teachers)
