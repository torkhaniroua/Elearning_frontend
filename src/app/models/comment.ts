import { Professor } from "./professor";
import { User } from "./user";

export class Comment {
    id: String = "";
    rating: number = 0;
    content: string = '';
    userId: string | undefined;
    professorId: string | undefined;
    courseId: string= '';
    createdAt: string= '';
    user: User | undefined;
    professor: Professor | undefined;
}

