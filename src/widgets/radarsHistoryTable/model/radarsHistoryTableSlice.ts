import { PayloadAction } from '@reduxjs/toolkit'
import { createAppSlice } from '@/app/store/createAppSlice'
import { ISelectedRadars, IWebSocket } from '@/shared/webSocket/IWebSocket'
import { generateDistinctColor } from '@/shared/utils/utils'

export interface IRadarsHistoryState {
	/** Данные таблицы целей из БД (по запросу, id=4) */
	radars: IWebSocket['radarsList']['radars'] | []
	/** Выбранные строки таблицы */
	selectedRadars: ISelectedRadars[]
}

const initialState: IRadarsHistoryState = {
	radars: [],
	selectedRadars: [],
}

export const radarsHistoryTableSlice = createAppSlice({
	name: 'radarsHistoryTable',
	initialState,
	reducers: create => ({
		/** Приём данных таблицы целей из БД (id=4), с сохранением цветов */
		updateRadarsHistoryList: create.reducer(
			(state, action: PayloadAction<IWebSocket['radarsList']>) => {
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
			},
		),
		addSelectedRadars: create.reducer((state, action: PayloadAction<ISelectedRadars[]>) => {
			state.selectedRadars = action.payload
		}),
		/** Очистка данных таблицы БД (при размонтировании) */
		clearRadarsHistoryList: create.reducer(state => {
			state.radars = []
			state.selectedRadars = []
		}),
	}),
	selectors: {
		selectRadarsHistoryList: state => state.radars,
		selectSelectedRadars: state => state.selectedRadars,
	},
})

export const { updateRadarsHistoryList, addSelectedRadars, clearRadarsHistoryList } =
	radarsHistoryTableSlice.actions
export const { selectRadarsHistoryList, selectSelectedRadars } = radarsHistoryTableSlice.selectors
