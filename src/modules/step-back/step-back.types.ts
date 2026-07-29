export interface StepBackRequest {
    question: string;
}

export interface StepBackResponse {
    originalQuestion: string,
    stepBackQuestion: string,
}