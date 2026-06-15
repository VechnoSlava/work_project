import { PayloadAction } from '@reduxjs/toolkit'
import { createAppSlice } from '@/app/store/createAppSlice'
import { ISelectedTadId, IWebSocket } from '@/shared/webSocket/IWebSocket'

type SelectedPulseState = ISelectedTadId & {
	source: 'chart' | 'table' | null
}
export interface IRadarsState {
	/** Данные импульсов (id=2): график + таблица */
	tads: IWebSocket['radarTads']['Tads']
	hoveredPulse: {
		id: number | null
		radar: string
	}
	selectedPulse: SelectedPulseState
}
const initialState: IRadarsState = {
	tads: {
		tadChart: [],
		tadTable: [],
	},
	hoveredPulse: {
		id: null,
		radar: '',
	},
	selectedPulse: {
		id: null,
		radar: '',
		source: null,
	},
}

export const radarPulsesSlice = createAppSlice({
	name: 'radarPulses',
	initialState,
	reducers: create => ({
		/** Приём данных импульсов (id=2) */
		updateTads: create.reducer((state, action: PayloadAction<IWebSocket['radarTads']>) => {
			state.tads = action.payload.Tads
		}),
		addSelectedPulse: create.reducer((state, action: PayloadAction<SelectedPulseState>) => {
			state.selectedPulse = action.payload
		}),
		/** Очистка данных импульсов (при размонтировании) */
		clearTads: create.reducer(state => {
			state.tads = { tadChart: [], tadTable: [] }
			state.selectedPulse = { id: null, radar: '', source: null }
		}),
	}),
	selectors: {
		selectTadsChart: state => state.tads.tadChart,
		selectTadsTable: state => state.tads.tadTable,
		selectSelectedPulse: state => state.selectedPulse,
	},
})

export const { updateTads, addSelectedPulse, clearTads } = radarPulsesSlice.actions
export const { selectTadsChart, selectTadsTable, selectSelectedPulse } = radarPulsesSlice.selectors
