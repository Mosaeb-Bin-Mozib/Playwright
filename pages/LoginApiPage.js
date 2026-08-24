export class LoginApi {

    constructor(apiContext) {
        this.apiContext = apiContext;
    }

    // AE-API-007
    // POST /api/verifyLogin
    async login(email, password) {

        return await this.apiContext.post('/api/verifyLogin', {
            form: {
                email: email,
                password: password
            }
        });
    }
}