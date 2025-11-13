import { Column, Entity, PrimaryGeneratedColumn } from 'typeorm';
import { ITask } from '../../domain/models/task.interfaces';

@Entity('tasks')
export class TaskEntity implements ITask {

    @PrimaryGeneratedColumn()
    id: number;

    @Column({type: 'varchar', length: 255})
    title: string;

    @Column({type: 'text'})
    description: string;

    @Column({type: 'boolean'})
    isCompleted: boolean;

    @Column({type: 'timestamp'})
    datatedAt: Date;
    
}