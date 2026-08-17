// Ilkin state strukturu
export const initialDashboardState = {
  items: [],
  loading: false,
  error: null,
};

// Action tipleri
export const DASHBOARD_ACTIONS = {
  FETCH_START: 'FETCH_START',
  FETCH_SUCCESS: 'FETCH_SUCCESS',
  ADD_ITEM: 'ADD_ITEM',
  DELETE_ITEM: 'DELETE_ITEM',
  SET_ERROR: 'SET_ERROR',
};

// Pure reducer funksiyasi
export function dashboardReducer(state, action) {
  switch (action.type) {
    case DASHBOARD_ACTIONS.FETCH_START:
      return {
        ...state,
        loading: true,
        error: null,
      };

    case DASHBOARD_ACTIONS.FETCH_SUCCESS:
      return {
        ...state,
        loading: false,
        items: action.payload,
      };

    case DASHBOARD_ACTIONS.ADD_ITEM:
      return {
        ...state,
        items: [action.payload, ...state.items],
      };

    case DASHBOARD_ACTIONS.DELETE_ITEM:
      return {
        ...state,
        items: state.items.filter((item) => item.id !== action.payload),
      };

    case DASHBOARD_ACTIONS.SET_ERROR:
      return {
        ...state,
        loading: false,
        error: action.payload,
      };

    default:
      return state;
  }
}