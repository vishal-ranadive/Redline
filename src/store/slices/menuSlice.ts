import { createSlice } from '@reduxjs/toolkit';
import type {  PayloadAction } from '@reduxjs/toolkit';
import type { MenuState } from '../../types';

const initialState: MenuState = {
    activeMenu: ''
};

export const menuSlice = createSlice({
    name: 'menu',
    initialState,
    reducers: {
        setActiveMenu: (state, action: PayloadAction<string>) => {
            state.activeMenu = action.payload;
        }
    }
});

export const { setActiveMenu } = menuSlice.actions;
export default menuSlice.reducer;