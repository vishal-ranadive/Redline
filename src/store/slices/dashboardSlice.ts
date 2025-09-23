import { createSlice,  } from '@reduxjs/toolkit';
import type { PayloadAction } from '@reduxjs/toolkit';
import type { DashboardState, Incident, Personnel } from '../../types';

const mockIncidents: Incident[] = [
    {
        id: 'INC-001',
        type: 'Structure Fire',
        location: '123 Main St',
        status: 'Active',
        severity: 'High',
        reportedAt: '2023-05-15T14:30:00Z',
        unitsResponding: 3
    },
    {
        id: 'INC-002',
        type: 'Vehicle Fire',
        location: '456 Oak Ave',
        status: 'Contained',
        severity: 'Medium',
        reportedAt: '2023-05-15T10:15:00Z',
        unitsResponding: 2
    },
    {
        id: 'INC-003',
        type: 'Medical Emergency',
        location: '789 Pine Rd',
        status: 'Extinguished',
        severity: 'Low',
        reportedAt: '2023-05-14T16:45:00Z',
        unitsResponding: 1
    }
];

const mockPersonnel: Personnel[] = [
    {
        id: 'P-001',
        name: 'John Smith',
        rank: 'Captain',
        station: 'Station 1',
        status: 'On Duty',
        lastActivity: '2023-05-15T13:20:00Z'
    },
    {
        id: 'P-002',
        name: 'Jane Doe',
        rank: 'Lieutenant',
        station: 'Station 2',
        status: 'Available',
        lastActivity: '2023-05-15T12:45:00Z'
    },
    {
        id: 'P-003',
        name: 'Mike Johnson',
        rank: 'Firefighter',
        station: 'Station 1',
        status: 'Off Duty',
        lastActivity: '2023-05-14T18:30:00Z'
    }
];

const initialState: DashboardState = {
    incidents: mockIncidents,
    personnel: mockPersonnel,
    stats: {
        activeIncidents: 1,
        personnelOnDuty: 2,
        averageResponseTime: 4.5,
        incidentsThisMonth: 12
    }
};

export const dashboardSlice = createSlice({
    name: 'dashboard',
    initialState,
    reducers: {
        addIncident: (state, action: PayloadAction<Incident>) => {
            state.incidents.push(action.payload);
            state.stats.activeIncidents += action.payload.status === 'Active' ? 1 : 0;
            state.stats.incidentsThisMonth += 1;
        },
        updateIncident: (state, action: PayloadAction<Incident>) => {
            const index = state.incidents.findIndex(inc => inc.id === action.payload.id);
            if (index !== -1) {
                const oldStatus = state.incidents[index].status;
                const newStatus = action.payload.status;
                
                state.incidents[index] = action.payload;
                
                if (oldStatus === 'Active' && newStatus !== 'Active') {
                    state.stats.activeIncidents -= 1;
                } else if (oldStatus !== 'Active' && newStatus === 'Active') {
                    state.stats.activeIncidents += 1;
                }
            }
        },
        updatePersonnel: (state, action: PayloadAction<Personnel>) => {
            const index = state.personnel.findIndex(p => p.id === action.payload.id);
            if (index !== -1) {
                state.personnel[index] = action.payload;
                
                // Update stats if needed
                if (action.payload.status === 'On Duty') {
                    state.stats.personnelOnDuty += 1;
                } else if (state.personnel[index].status === 'On Duty' && action?.payload?.status !== 'On Duty') {
                    state.stats.personnelOnDuty -= 1;
                }
            }
        }
    }
});

export const { addIncident, updateIncident, updatePersonnel } = dashboardSlice.actions;
export default dashboardSlice.reducer;