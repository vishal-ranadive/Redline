import React from 'react';
import { useSelector } from 'react-redux';
import AppMenuitem from './AppMenuitem';
import type { RootState } from '../../store';
import type { AppMenuItem } from '../../types';

const AppMenu: React.FC = () => {
    const { layoutConfig } = useSelector((state: RootState) => state.layout);

    const model: AppMenuItem[] = [
        {
            label: 'Home',
            items: [{ label: 'Dashboard', icon: 'pi pi-fw pi-home', to: '/dashboard' }]
        },
        {
            label: 'Operations',
            items: [
                { label: 'Franchise', icon: 'pi pi-fw pi-building', to: '/franchise' },
                { label: 'Corporate', icon: 'pi pi-fw pi-building', to: '/corporate' },
                { label: 'Active Incidents', icon: 'pi pi-fw pi-exclamation-triangle', to: '/incidents' },
                { label: 'Personnel', icon: 'pi pi-fw pi-users', to: '/personnel' },
                { label: 'Equipment', icon: 'pi pi-fw pi-wrench', to: '/equipment' },
                { label: 'Stations', icon: 'pi pi-fw pi-building', to: '/stations' }
            ]
        },
        {
            label: 'Resources',
            items: [
                { label: 'Maps', icon: 'pi pi-fw pi-map', to: '/maps' },
                { label: 'Hydrants', icon: 'pi pi-fw pi-tint', to: '/hydrants' },
                { label: 'Preplans', icon: 'pi pi-fw pi-file', to: '/preplans' }
            ]
        },
        {
            label: 'Administration',
            items: [
                { label: 'Reports', icon: 'pi pi-fw pi-chart-bar', to: '/reports' },
                { label: 'Training', icon: 'pi pi-fw pi-book', to: '/training' },
                { label: 'Scheduling', icon: 'pi pi-fw pi-calendar', to: '/scheduling' }
            ]
        },
        {
            label: 'Settings',
            items: [
                { label: 'User Management', icon: 'pi pi-fw pi-user-plus', to: '/users' },
                { label: 'System Settings', icon: 'pi pi-fw pi-cog', to: '/settings' }
            ]
        }
    ];

    return (
        <ul className="layout-menu">
            {model.map((item, i) => {
                return !item?.seperator ? <AppMenuitem item={item} root={true} index={i} key={item.label} /> : <li className="menu-separator"></li>;
            })}
        </ul>
    );
};

export default AppMenu;