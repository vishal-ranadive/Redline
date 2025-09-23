export interface LayoutConfig {
    ripple: boolean;
    inputStyle: string;
    menuMode: string;
    colorScheme: string;
    theme: string;
    scale: number;
}

export interface LayoutState {
    staticMenuDesktopInactive: boolean;
    overlayMenuActive: boolean;
    profileSidebarVisible: boolean;
    configSidebarVisible: boolean;
    staticMenuMobileActive: boolean;
    menuHoverActive: boolean;
}

export interface MenuState {
    activeMenu: string;
}

export interface ChildContainerProps {
    children: React.ReactNode;
}

export interface AppTopbarRef {
    menubutton: HTMLElement | null;
    topbarmenu: HTMLElement | null;
    topbarmenubutton: HTMLElement | null;
}

export interface AppMenuItem {
    label: string;
    icon?: string;
    to?: string;
    url?: string;
    target?: string;
    items?: AppMenuItem[];
    disabled?: boolean;
    visible?: boolean;
    class?: string;
    badge?: string;
    badgeClass?: string;
    replaceUrl?: boolean;
    command?: (options: { originalEvent: React.MouseEvent; item: AppMenuItem }) => void;
    preventExact?: boolean;
    seperator?: boolean;
}

export interface AppMenuItemProps {
    item?: AppMenuItem;
    index?: number;
    className?: string;
    parentKey?: string;
    root?: boolean;
}

export interface AppConfigProps {
    simple?: boolean;
}

export interface Incident {
    id: string;
    type: string;
    location: string;
    status: 'Active' | 'Contained' | 'Extinguished';
    severity: 'Low' | 'Medium' | 'High' | 'Critical';
    reportedAt: string;
    unitsResponding: number;
}

export interface Personnel {
    id: string;
    name: string;
    rank: string;
    station: string;
    status: 'Available' | 'On Duty' | 'Off Duty';
    lastActivity: string;
}

export interface DashboardState {
    incidents: Incident[];
    personnel: Personnel[];
    stats: {
        activeIncidents: number;
        personnelOnDuty: number;
        averageResponseTime: number;
        incidentsThisMonth: number;
    };
}