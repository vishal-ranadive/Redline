// import React, { useEffect } from 'react';
// import { useDispatch, useSelector } from 'react-redux';
// import { Button } from 'primereact/button';
// import { InputSwitch,  } from 'primereact/inputswitch';
// import type { InputSwitchChangeEvent } from 'primereact/inputswitch';
// import { RadioButton } from 'primereact/radiobutton';
// import type { RadioButtonChangeEvent } from 'primereact/radiobutton';
// import { Sidebar } from 'primereact/sidebar';
// import { classNames } from 'primereact/utils';
// import type { RootState } from '../../store';
// import { setLayoutConfig, setLayoutState } from '../../store/slices/layoutSlice';
// import type { AppConfigProps } from '../../types';

// const AppConfig: React.FC<AppConfigProps> = (props) => {
//     const dispatch = useDispatch();
//     const { layoutConfig, layoutState } = useSelector((state: RootState) => state.layout);
//     const [scales] = React.useState([12, 13, 14, 15, 16]);

//     const onConfigButtonClick = () => {
//         dispatch(setLayoutState({ configSidebarVisible: true }));
//     };

//     const onConfigSidebarHide = () => {
//         dispatch(setLayoutState({ configSidebarVisible: false }));
//     };

//     const changeInputStyle = (e: RadioButtonChangeEvent) => {
//         dispatch(setLayoutConfig({ inputStyle: e.value }));
//     };

//     const changeRipple = (e: InputSwitchChangeEvent) => {
//         dispatch(setLayoutConfig({ ripple: e.value as boolean }));
//     };

//     const changeMenuMode = (e: RadioButtonChangeEvent) => {
//         dispatch(setLayoutConfig({ menuMode: e.value }));
//     };

//     const _changeTheme = (theme: string, colorScheme: string) => {
//         // This would need to be implemented with PrimeReactProvider
//         // For now, we'll just update the config
//         dispatch(setLayoutConfig({ theme, colorScheme }));
//     };

//     const decrementScale = () => {
//         dispatch(setLayoutConfig({ scale: layoutConfig.scale - 1 }));
//     };

//     const incrementScale = () => {
//         dispatch(setLayoutConfig({ scale: layoutConfig.scale + 1 }));
//     };

//     const applyScale = () => {
//         document.documentElement.style.fontSize = layoutConfig.scale + 'px';
//     };

//     useEffect(() => {
//         applyScale();
//     }, [layoutConfig.scale]);

//     return (
//         <>
//             <button className="layout-config-button config-link" type="button" onClick={onConfigButtonClick}>
//                 <i className="pi pi-cog"></i>
//             </button>

//             <Sidebar 
//                 visible={layoutState.configSidebarVisible} 
//                 onHide={onConfigSidebarHide} 
//                 position="right" 
//                 className="layout-config-sidebar w-20rem"
//             >
//                 {!props.simple && (
//                     <>
//                         <h5>Scale</h5>
//                         <div className="flex align-items-center">
//                             <Button 
//                                 icon="pi pi-minus" 
//                                 type="button" 
//                                 onClick={decrementScale} 
//                                 rounded 
//                                 text 
//                                 className="w-2rem h-2rem mr-2" 
//                                 disabled={layoutConfig.scale === scales[0]} 
//                             />
//                             <div className="flex gap-2 align-items-center">
//                                 {scales.map((item) => {
//                                     return (
//                                         <i 
//                                             className={classNames('pi pi-circle-fill', { 
//                                                 'text-primary-500': item === layoutConfig.scale, 
//                                                 'text-300': item !== layoutConfig.scale 
//                                             })} 
//                                             key={item} 
//                                         />
//                                     );
//                                 })}
//                             </div>
//                             <Button 
//                                 icon="pi pi-plus" 
//                                 type="button" 
//                                 onClick={incrementScale} 
//                                 rounded 
//                                 text 
//                                 className="w-2rem h-2rem ml-2" 
//                                 disabled={layoutConfig.scale === scales[scales.length - 1]} 
//                             />
//                         </div>

//                         <h5>Menu Type</h5>
//                         <div className="flex">
//                             <div className="field-radiobutton flex-1">
//                                 <RadioButton 
//                                     name="menuMode" 
//                                     value={'static'} 
//                                     checked={layoutConfig.menuMode === 'static'} 
//                                     onChange={(e) => changeMenuMode(e)} 
//                                     inputId="mode1" 
//                                 />
//                                 <label htmlFor="mode1">Static</label>
//                             </div>
//                             <div className="field-radiobutton flex-1">
//                                 <RadioButton 
//                                     name="menuMode" 
//                                     value={'overlay'} 
//                                     checked={layoutConfig.menuMode === 'overlay'} 
//                                     onChange={(e) => changeMenuMode(e)} 
//                                     inputId="mode2" 
//                                 />
//                                 <label htmlFor="mode2">Overlay</label>
//                             </div>
//                         </div>

//                         <h5>Input Style</h5>
//                         <div className="flex">
//                             <div className="field-radiobutton flex-1">
//                                 <RadioButton 
//                                     name="inputStyle" 
//                                     value={'outlined'} 
//                                     checked={layoutConfig.inputStyle === 'outlined'} 
//                                     onChange={(e) => changeInputStyle(e)} 
//                                     inputId="outlined_input" 
//                                 />
//                                 <label htmlFor="outlined_input">Outlined</label>
//                             </div>
//                             <div className="field-radiobutton flex-1">
//                                 <RadioButton 
//                                     name="inputStyle" 
//                                     value={'filled'} 
//                                     checked={layoutConfig.inputStyle === 'filled'} 
//                                     onChange={(e) => changeInputStyle(e)} 
//                                     inputId="filled_input" 
//                                 />
//                                 <label htmlFor="filled_input">Filled</label>
//                             </div>
//                         </div>

//                         <h5>Ripple Effect</h5>
//                         <InputSwitch 
//                             checked={layoutConfig.ripple as boolean} 
//                             onChange={(e) => changeRipple(e)} 
//                         />
//                     </>
//                 )}
                
//                 <h5>Theme Selection</h5>
//                 <div className="grid">
//                     <div className="col-3">
//                         <button 
//                             className="p-link w-2rem h-2rem" 
//                             onClick={() => _changeTheme('lara-light-indigo', 'light')}
//                         >
//                             <div className="w-2rem h-2rem bg-blue-100 border-round flex align-items-center justify-content-center">
//                                 <i className="pi pi-palette text-blue-500" />
//                             </div>
//                             <small className="block mt-1">Lara Light</small>
//                         </button>
//                     </div>
//                     <div className="col-3">
//                         <button 
//                             className="p-link w-2rem h-2rem" 
//                             onClick={() => _changeTheme('lara-dark-indigo', 'dark')}
//                         >
//                             <div className="w-2rem h-2rem bg-gray-900 border-round flex align-items-center justify-content-center">
//                                 <i className="pi pi-palette text-gray-100" />
//                             </div>
//                             <small className="block mt-1">Lara Dark</small>
//                         </button>
//                     </div>
//                 </div>
//             </Sidebar>
//         </>
//     );
// };

// export default AppConfig;



import React, { useEffect, useContext, useRef } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Button } from 'primereact/button';
import { InputSwitch } from 'primereact/inputswitch';
import type { InputSwitchChangeEvent } from 'primereact/inputswitch';
import { RadioButton } from 'primereact/radiobutton';
import type { RadioButtonChangeEvent } from 'primereact/radiobutton';
import { Sidebar } from 'primereact/sidebar';
import { classNames } from 'primereact/utils';
import { PrimeReactContext } from 'primereact/api';
import type { RootState } from '../../store';
import { setLayoutConfig, setLayoutState } from '../../store/slices/layoutSlice';
import type { AppConfigProps } from '../../types';

const AppConfig: React.FC<AppConfigProps> = (props) => {
    const dispatch = useDispatch();
    const { layoutConfig, layoutState } = useSelector((state: RootState) => state.layout);
    const { changeTheme } = useContext(PrimeReactContext);
    const [scales] = React.useState([12, 13, 14, 15, 16]);
    const themeLinkRef = useRef<HTMLLinkElement | null>(null);

    // Create or get the theme link element
    useEffect(() => {
        // Try to find existing theme link
        themeLinkRef.current = document.getElementById('theme-css') as HTMLLinkElement;
        
        // If not found, create it
        if (!themeLinkRef.current) {
            themeLinkRef.current = document.createElement('link');
            themeLinkRef.current.id = 'theme-css';
            themeLinkRef.current.rel = 'stylesheet';
            themeLinkRef.current.href = `/themes/${layoutConfig.theme}/theme.css`;
            document.head.appendChild(themeLinkRef.current);
        }
    }, []);

    const onConfigButtonClick = () => {
        dispatch(setLayoutState({ configSidebarVisible: true }));
    };

    const onConfigSidebarHide = () => {
        dispatch(setLayoutState({ configSidebarVisible: false }));
    };

    const changeInputStyle = (e: RadioButtonChangeEvent) => {
        dispatch(setLayoutConfig({ inputStyle: e.value }));
    };

    const changeRipple = (e: InputSwitchChangeEvent) => {
        dispatch(setLayoutConfig({ ripple: e.value as boolean }));
    };

    const changeMenuMode = (e: RadioButtonChangeEvent) => {
        dispatch(setLayoutConfig({ menuMode: e.value }));
    };

    const _changeTheme = (theme: string, colorScheme: string) => {
        // Use a simpler approach - directly change the href of the theme link
        if (themeLinkRef.current) {
            themeLinkRef.current.href = `/themes/${theme}/theme.css`;
            
            // Update the layout config with the new theme
            dispatch(setLayoutConfig({ theme, colorScheme }));
            
            // Update the HTML class for dark/light mode
            if (colorScheme === 'dark') {
                document.documentElement.classList.add('dark');
            } else {
                document.documentElement.classList.remove('dark');
            }
            
            // Store theme preference in localStorage
            localStorage.setItem('theme', theme);
            localStorage.setItem('colorScheme', colorScheme);
        }
    };

    const decrementScale = () => {
        dispatch(setLayoutConfig({ scale: layoutConfig.scale - 1 }));
    };

    const incrementScale = () => {
        dispatch(setLayoutConfig({ scale: layoutConfig.scale + 1 }));
    };

    const applyScale = () => {
        document.documentElement.style.fontSize = layoutConfig.scale + 'px';
    };

    useEffect(() => {
        applyScale();
    }, [layoutConfig.scale]);

    // Available themes in PrimeReact
    const themeOptions = [
        { name: 'Lara Light Indigo', value: 'lara-light-indigo', scheme: 'light' },
        { name: 'Lara Dark Indigo', value: 'lara-dark-indigo', scheme: 'dark' },
        { name: 'Lara Light Blue', value: 'lara-light-blue', scheme: 'light' },
        { name: 'Lara Dark Blue', value: 'lara-dark-blue', scheme: 'dark' },
        { name: 'Lara Light Purple', value: 'lara-light-purple', scheme: 'light' },
        { name: 'Lara Dark Purple', value: 'lara-dark-purple', scheme: 'dark' },
        { name: 'Lara Light Teal', value: 'lara-light-teal', scheme: 'light' },
        { name: 'Lara Dark Teal', value: 'lara-dark-teal', scheme: 'dark' },
    ];

    return (
        <>
            <button className="layout-config-button config-link" type="button" onClick={onConfigButtonClick}>
                <i className="pi pi-cog"></i>
            </button>

            <Sidebar 
                visible={layoutState.configSidebarVisible} 
                onHide={onConfigSidebarHide} 
                position="right" 
                className="layout-config-sidebar w-20rem"
            >
                {!props.simple && (
                    <>
                        <h5>Scale</h5>
                        <div className="flex align-items-center">
                            <Button 
                                icon="pi pi-minus" 
                                type="button" 
                                onClick={decrementScale} 
                                rounded 
                                text 
                                className="w-2rem h-2rem mr-2" 
                                disabled={layoutConfig.scale === scales[0]} 
                            />
                            <div className="flex gap-2 align-items-center">
                                {scales.map((item) => {
                                    return (
                                        <i 
                                            className={classNames('pi pi-circle-fill', { 
                                                'text-primary-500': item === layoutConfig.scale, 
                                                'text-300': item !== layoutConfig.scale 
                                            })} 
                                            key={item} 
                                        />
                                    );
                                })}
                            </div>
                            <Button 
                                icon="pi pi-plus" 
                                type="button" 
                                onClick={incrementScale} 
                                rounded 
                                text 
                                className="w-2rem h-2rem ml-2" 
                                disabled={layoutConfig.scale === scales[scales.length - 1]} 
                            />
                        </div>

                        <h5>Menu Type</h5>
                        <div className="flex">
                            <div className="field-radiobutton flex-1">
                                <RadioButton 
                                    name="menuMode" 
                                    value={'static'} 
                                    checked={layoutConfig.menuMode === 'static'} 
                                    onChange={(e) => changeMenuMode(e)} 
                                    inputId="mode1" 
                                />
                                <label htmlFor="mode1">Static</label>
                            </div>
                            <div className="field-radiobutton flex-1">
                                <RadioButton 
                                    name="menuMode" 
                                    value={'overlay'} 
                                    checked={layoutConfig.menuMode === 'overlay'} 
                                    onChange={(e) => changeMenuMode(e)} 
                                    inputId="mode2" 
                                />
                                <label htmlFor="mode2">Overlay</label>
                            </div>
                        </div>

                        <h5>Input Style</h5>
                        <div className="flex">
                            <div className="field-radiobutton flex-1">
                                <RadioButton 
                                    name="inputStyle" 
                                    value={'outlined'} 
                                    checked={layoutConfig.inputStyle === 'outlined'} 
                                    onChange={(e) => changeInputStyle(e)} 
                                    inputId="outlined_input" 
                                />
                                <label htmlFor="outlined_input">Outlined</label>
                            </div>
                            <div className="field-radiobutton flex-1">
                                <RadioButton 
                                    name="inputStyle" 
                                    value={'filled'} 
                                    checked={layoutConfig.inputStyle === 'filled'} 
                                    onChange={(e) => changeInputStyle(e)} 
                                    inputId="filled_input" 
                                />
                                <label htmlFor="filled_input">Filled</label>
                            </div>
                        </div>

                        <h5>Ripple Effect</h5>
                        <InputSwitch 
                            checked={layoutConfig.ripple as boolean} 
                            onChange={(e) => changeRipple(e)} 
                        />
                    </>
                )}
                
                <h5>Theme Selection</h5>
                <div className="grid">
                    {themeOptions.map((theme) => (
                        <div className="col-4" key={theme.value}>
                            <button 
                                className="p-link w-4rem h-4rem" 
                                onClick={() => _changeTheme(theme.value, theme.scheme)}
                                title={theme.name}
                            >
                                <div className={`w-4rem h-3rem border-2 border-round flex align-items-center justify-content-center ${
                                    layoutConfig.theme === theme.value 
                                        ? 'border-primary' 
                                        : 'border-300'
                                }`}
                                style={{ 
                                    backgroundColor: theme.scheme === 'dark' ? '#1f2937' : '#f3f4f6' 
                                }}
                                >
                                    <i className={`pi pi-palette ${
                                        theme.scheme === 'dark' ? 'text-gray-100' : 'text-gray-700'
                                    }`} />
                                </div>
                                <small className="block mt-1">{theme.name.split(' ')[0]}</small>
                                <small className="block text-500">{theme.name.split(' ')[1]}</small>
                            </button>
                        </div>
                    ))}
                </div>
            </Sidebar>
        </>
    );
};

export default AppConfig;