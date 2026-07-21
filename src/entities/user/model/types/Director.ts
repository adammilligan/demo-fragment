import { IUser } from './UserBase';

export interface IDirector extends IUser {
  activity: {
    id: 'director';
    name: string;
  };
  jobs: string[];
  educational_establishments: string[];
}
