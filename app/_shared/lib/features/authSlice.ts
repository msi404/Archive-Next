import { type RootState } from '@/app/_shared/lib/store'
import { createSlice } from '@reduxjs/toolkit'
import {archiveApi} from '@/app/_shared/api'

const userState = {
	id: null,
	email: null,
	role: null,
	name: null,
	token: null,
}

let initialState = userState

if (typeof window !== 'undefined') {
	const storedUser = localStorage.getItem('user')
	if (storedUser) {
		initialState = JSON.parse(storedUser)
	}
}

export const authSlice = createSlice({
	name: 'auth',
	initialState,
	reducers: {
		setUser: (state, { payload }) => {
			{
				if (typeof window !== 'undefined') {
					const user = JSON.parse(localStorage.getItem('user')!)
					Object.assign(user, payload)
					localStorage.setItem('user', JSON.stringify(user))
				}
				Object.assign(state, payload)
			}
		},
		logout: (state) => {
			if (typeof window !== 'undefined') {
				localStorage.removeItem('user')
			}
			Object.assign(state, userState)
		}
	},
	extraReducers: (builder) => {
		builder.addMatcher(
			archiveApi.endpoints.postApiAuthLogin.matchFulfilled,
			(state, { payload }) => {
				if (typeof window !== 'undefined') {
					localStorage.setItem('user', JSON.stringify(payload.result))
				}
				Object.assign(state, payload.result)
			}
		)
	}
})

export const selectToken = (state: RootState) => state.auth.token
export const selectUser = (state: RootState) => state.auth
export const { logout, setUser } = authSlice.actions
export default authSlice.reducer
