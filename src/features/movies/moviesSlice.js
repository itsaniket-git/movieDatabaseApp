/* eslint-disable no-param-reassign */
import {createSlice, createAsyncThunk} from '@reduxjs/toolkit'
import {fetchMovies} from '../../utils/api'

export const getMovies = createAsyncThunk(
  'movies/getMovies',
  async (url, {rejectWithValue}) => {
    try {
      const data = await fetchMovies(url)
      return data
    } catch (error) {
      return rejectWithValue(error.message)
    }
  },
)

const moviesSlice = createSlice({
  name: 'movies',
  initialState: {
    moviesList: [],
    apiStatus: 'idle',
    error: null,
  },
  reducers: {
    clearMovies: state => {
      state.moviesList = []
    },
  },
  extraReducers: builder => {
    builder
      .addCase(getMovies.pending, state => {
        state.apiStatus = 'loading'
        state.error = null
      })
      .addCase(getMovies.fulfilled, (state, action) => {
        state.apiStatus = 'success'
        state.moviesList = action.payload.results
      })
      .addCase(getMovies.rejected, (state, action) => {
        state.apiStatus = 'failure'
        state.error = action.payload
      })
  },
})

export const {clearMovies} = moviesSlice.actions
export default moviesSlice.reducer
