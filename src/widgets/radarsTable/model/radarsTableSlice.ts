import { PayloadAction } from '@reduxjs/toolkit'
import { createAppSlice } from '@/app/store/createAppSlice'
import { ISelectedRadars, IWebSocket } from '@/shared/webSocket/IWebSocket'
import { generateDistinctColor } from '@/shared/utils/utils'

export interface IRadarsState {
	/** Данные таблицы целей (фоновый поток, id=1) */
	radars: IWebSocket['radarsList']['radars'] | []
	/** Выбранные строки таблицы */
	selectedRadars: ISelectedRadars[]
}

const initialState: IRadarsState = {
	radars: [],
	selectedRadars: [],
}

export const radarsTableSlice = createAppSlice({
	name: 'radarsTable',
	initialState,
	reducers: create => ({
		/** Приём данных таблицы целей (id=1), с сохранением цветов радаров */
		updateRadarsList: create.reducer((state, action: PayloadAction<IWebSocket['radarsList']>) => {
			const payloadRadars = action.payload.radars ?? []
			const currentRadars = state.radars ?? []
			const existingRadarsMap = new Map(currentRadars.map(radar => [radar.id, radar]))

			state.radars = payloadRadars.map(newRadar => {
				const existingRadar = existingRadarsMap.get(newRadar.id)

				return existingRadar?.color
					? { ...newRadar, color: existingRadar.color }
					: {
							...newRadar,
							color: generateDistinctColor(newRadar.id),
						}
			})
		}),
		addSelectedRadars: create.reducer((state, action: PayloadAction<ISelectedRadars[]>) => {
			state.selectedRadars = action.payload
		}),
		/** Очистка данных таблицы (при размонтировании) */
		clearRadarsList: create.reducer(state => {
			state.radars = []
			state.selectedRadars = []
		}),
	}),
	selectors: {
		selectRadarsList: state => state.radars,
		selectSelectedRadars: state => state.selectedRadars,
	},
})

export const { updateRadarsList, addSelectedRadars, clearRadarsList } = radarsTableSlice.actions
export const { selectRadarsList, selectSelectedRadars } = radarsTableSlice.selectors
