export type User = {
    id: string;
    name: string;
};
export declare class UsersService {
    findById(id: string): User;
}
