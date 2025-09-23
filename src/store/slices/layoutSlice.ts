import { createSlice,  } from '@reduxjs/toolkit';
import type { PayloadAction } from '@reduxjs/toolkit';
import type { LayoutConfig, LayoutState } from '../../types';

// Get saved theme from localStorage or use default
const savedTheme = localStorage.getItem('theme') || 'lara-light-indigo';
const savedColorScheme = localStorage.getItem('colorScheme') || 'light';

const initialLayoutConfig: LayoutConfig = {
    ripple: false,
    inputStyle: 'outlined',
    menuMode: 'static',
    colorScheme: savedColorScheme as 'light' | 'dark',
    theme: savedTheme,
    scale: 14
};

const initialLayoutState: LayoutState = {
    staticMenuDesktopInactive: false,
    overlayMenuActive: false,
    profileSidebarVisible: false,
    configSidebarVisible: false,
    staticMenuMobileActive: false,
    menuHoverActive: false
};

export const layoutSlice = createSlice({
    name: 'layout',
    initialState: {
        layoutConfig: initialLayoutConfig,
        layoutState: initialLayoutState
    },
    reducers: {
        setLayoutConfig: (state, action: PayloadAction<Partial<LayoutConfig>>) => {
            state.layoutConfig = { ...state.layoutConfig, ...action.payload };
        },
        setLayoutState: (state, action: PayloadAction<Partial<LayoutState>>) => {
            state.layoutState = { ...state.layoutState, ...action.payload };
        },
        onMenuToggle: (state) => {
            if (state.layoutConfig.menuMode === 'overlay') {
                state.layoutState.overlayMenuActive = !state.layoutState.overlayMenuActive;
            } else if (window.innerWidth > 991) {
                state.layoutState.staticMenuDesktopInactive = !state.layoutState.staticMenuDesktopInactive;
            } else {
                state.layoutState.staticMenuMobileActive = !state.layoutState.staticMenuMobileActive;
            }
        },
        showProfileSidebar: (state) => {
            state.layoutState.profileSidebarVisible = !state.layoutState.profileSidebarVisible;
        }
    }
});

export const { setLayoutConfig, setLayoutState, onMenuToggle, showProfileSidebar } = layoutSlice.actions;
export default layoutSlice.reducer;