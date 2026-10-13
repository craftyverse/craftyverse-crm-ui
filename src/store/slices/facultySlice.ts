import { facultyApi } from '@/store/api/faculty/faculty.api'
import type { CrmType } from '@craftyverse/types'
import { createSlice } from '@reduxjs/toolkit'

type FacultyState = CrmType.faculty.RetrieveFacultyReply | null

const initialState = (): FacultyState => null

const facultySlice = createSlice({
  name: 'faculty',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder.addMatcher(facultyApi.endpoints.retrieveFaculty.matchFulfilled, (_state, action) => {
      return action.payload
    })
  },
})

export const facultyReducer = facultySlice.reducer
