
export interface EmployeeProfile {
    id: string;
    name: string;
    role: string;
    function: string;
    scope: string;
    clientResponsibility: boolean;
    teamResponsibility: boolean | string;
    appraisalCycle: string;
    systemVersion: string;
    nextAssessmentDate: string; // ISO date string YYYY-MM-DD
    email: string;
    avatar?: string;
}

export interface GrowthCharterItem {
    year: number;
    level: string;
    designation: string;
    status: 'completed' | 'current' | 'projected';
}
