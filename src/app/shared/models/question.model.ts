export interface Questions {
    id: number;
    text: string;
    options?: string[];
    answer: string | string[];
    explanation?: string;
    type: 'single' | 'multiple' | 'text';
}