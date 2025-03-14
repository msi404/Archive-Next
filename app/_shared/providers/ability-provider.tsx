'use client'
import {
	createContext,
	useContext,
	useState,
	useEffect,
	type ReactNode
} from 'react'
import { useSelector } from 'react-redux'
import { selectUser } from '@/app/_shared/lib/features/authSlice'

import {
	defineAbilitiesFor,
	type AppAbility
} from '@/app/_shared/config/ability'
const AbilityContext = createContext<AppAbility | null>(null)

export const AbilityProvider = ({ children }: { children: ReactNode }) => {
	const user = useSelector(selectUser)
	const [ability, setAbility] = useState(() => defineAbilitiesFor(user))

	useEffect(() => {
		setAbility(defineAbilitiesFor(user))
	}, [user])

	return (
		<AbilityContext.Provider value={ability}>
			{children}
		</AbilityContext.Provider>
	)
}

export const useAbility = () => {
	const ability = useContext(AbilityContext)
	if (!ability) {
		throw new Error('useAbility must be used within an AbilityProvider')
	}
	return ability
}
