import React, { forwardRef, useRef, useImperativeHandle } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import { classNames } from 'primereact/utils';
import type { AppTopbarRef } from '../../types';
import type { RootState } from '../../store';
import { onMenuToggle, showProfileSidebar } from '../../store/slices/layoutSlice';
import RedlineLogo from '../../../public/layout/images/redline-logo.png';
const AppTopbar = forwardRef<AppTopbarRef>((props, ref) => {
    const dispatch = useDispatch();
    const { layoutConfig, layoutState } = useSelector((state: RootState) => state.layout);
    
    const menubuttonRef = useRef(null);
    const topbarmenuRef = useRef(null);
    const topbarmenubuttonRef = useRef(null);

    useImperativeHandle(ref, () => ({
        menubutton: menubuttonRef.current,
        topbarmenu: topbarmenuRef.current,
        topbarmenubutton: topbarmenubuttonRef.current
    }));

    return (
        <div className="layout-topbar">

            <div className="layout-topbar-logo">

            <button 
                ref={menubuttonRef} 
                type="button" 
                className="p-link layout-menu-button layout-topbar-button" 
                onClick={() => dispatch(onMenuToggle())}
            >
                <i className="pi pi-bars" />
            </button>
            <Link to="/" className="">
                {/* <img 
                    src={`/images/fire-department-logo-${layoutConfig.colorScheme !== 'light' ? 'white' : 'dark'}.svg`} 
                    width="47.22px" 
                    height={'35px'} 
                    alt="logo" 
                /> */}
                <img 
                    src={RedlineLogo} 
                    width="auto" 
                    height={'50px'} 
                />
            </Link>
            </div>




            {/* <button 
                ref={topbarmenubuttonRef} 
                type="button" 
                className="p-link layout-topbar-menu-button layout-topbar-button" 
                onClick={() => dispatch(showProfileSidebar())}
            >
                <i className="pi pi-ellipsis-v" />
            </button> */}

            <div 
                ref={topbarmenuRef} 
                className={classNames('layout-topbar-menu', { 
                    'layout-topbar-menu-mobile-active': layoutState.profileSidebarVisible 
                })}
            >
                <button type="button" className="p-link layout-topbar-button">
                    <i className="pi pi-calendar"></i>
                    <span>Schedule</span>
                </button>
                <button type="button" className="p-link layout-topbar-button">
                    <i className="pi pi-user"></i>
                    <span>Profile</span>
                </button>
                <Link to="/settings">
                    <button type="button" className="p-link layout-topbar-button">
                        <i className="pi pi-cog"></i>
                        <span>Settings</span>
                    </button>
                </Link>
            </div>
        </div>
    );
});

AppTopbar.displayName = 'AppTopbar';
export default AppTopbar;