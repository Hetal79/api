export type ClaimStatus = 'PENDING' | 'APPROVED' | 'REJECTED';
export interface Claim {
    id: string;
    claimNumber: string;
    memberName: string;
    amount: number;
    status: ClaimStatus;
    createdAt: Date;
}
