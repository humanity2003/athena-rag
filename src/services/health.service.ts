export class HealthService {
    getHealth(){
        return {
            status: 'ok',
            service: 'Athena RAG',
            version: '1.0.0',
            timestamp: new Date().toISOString()
        };
    }
}