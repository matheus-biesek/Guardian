import { IUsersRepository } from "../interfaces/iusers.repository";

export class SqliteUsersRepository implements IUsersRepository{
    
    createUser(user: any): Promise<any> {
        throw new Error("Method not implemented.");
    }
    findById(id: string): Promise<any> {
        throw new Error("Method not implemented.");
    }
    findbyUsername(username: string): Promise<any> {
        throw new Error("Method not implemented.");
    }
    updateUser(id: string, data: any): Promise<any> {
        throw new Error("Method not implemented.");
    }
    deleteUser(id: string): Promise<any> {
        throw new Error("Method not implemented.");
    }
}