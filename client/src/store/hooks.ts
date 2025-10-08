import { useDispatch, useSelector } from 'react-redux'
import type { TypedUseSelectorHook } from 'react-redux'
import type { rootStateType, AppDispatch } from './store'

export const useAppSelector: TypedUseSelectorHook<rootStateType> = useSelector
export const useAppDispatch = () => useDispatch<AppDispatch>()
