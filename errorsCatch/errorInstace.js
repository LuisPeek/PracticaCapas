export default class ValidationInstace extends Error{
    constructor(message){
        super(message);
        this.name ="CAPO no me pasaste una Instacia";
    }
}
