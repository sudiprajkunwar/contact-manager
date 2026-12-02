import { UsersService } from './users.service';
export declare class UsersController {
    private readonly usersService;
    constructor(usersService: UsersService);
    getUserDetail(userId: string): Promise<{
        id: string;
        full_name: string | null;
        email: string;
    }>;
}
