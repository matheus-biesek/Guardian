export interface IUsersRepository{
    createUser(user : any): Promise<any>;
    findById(id : string): Promise<any>;
    findbyUsername(username: string): Promise<any>;
    updateUser(id: string, data: any): Promise<any>;
    deleteUser(id: string): Promise<any>;
}