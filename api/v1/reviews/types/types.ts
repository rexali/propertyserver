export interface Review {
     id?: number;
     PropertyId:number;
     UserId: number;
     content: string;
     rating: number;
     updatedAt?: Date;
     createdAt?: Date;
}
