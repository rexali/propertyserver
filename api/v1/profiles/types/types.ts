type ProfileType = {
    id?: number;
    name?: string;
    dateOfBirth?: Date;
    image?: string;
    certificates?:string;
    bio?:string
    document?: string;
    phone?: string;
    address?: string;
    localGovt?: string;
    state?: string;
    country?: string;
    UserId: number,
    createdAt?: Date;
    updatedAt?: Date;
}

export { ProfileType };