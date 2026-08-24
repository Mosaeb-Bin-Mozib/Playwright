import { test, expect } from '../../fixtures/loginApi.fixture';
import {printApiLoginResponse} from '../utility/apiLogger';

test.describe('Login API Tests', () => {

    test('AE-API-007 - Verify login with valid credentials', async ({ loginApi }) => {

            const response = await loginApi.login('mosaeb009@gmail.com', '1234');

            const responseBody = await response.text();

            printApiLoginResponse('LOGIN - VALID CREDENTIALS', response, responseBody);

            // Verify status code
            expect(response.status()).toBe(200);

            // Verify response message
            expect(responseBody).toContain('User exists!');
        }
    );

    test('AE-API-008 - Verify login with missing required parameter', async ({ request }) => {

        const response = await request.post('/api/verifyLogin', {
            form: {password: '1234'
                // email intentionally omitted
            }
        });

        // Verify HTTP status
        expect(response.status()).toBe(400);

        // Get response body
        const responseBody = await response.text();
        console.log('Response:', responseBody);

        // Verify a missing email message
        expect(responseBody.toLowerCase()).toContain('email');
    });

    test('AE-API-009 - Verify login with invalid credentials', async ({ request }) => {

        const response = await request.post('/api/verifyLogin', {
            form: {
                email: 'invalid_user@test.com',
                password: 'WrongPassword123'
            }
        });

        // Verify HTTP status
        expect(response.status()).toBe(200);

        // Get response body
        const responseBody = await response.text();
        console.log('Response:', responseBody);

        // Verify error message
        expect(responseBody).toContain('User not found!');
    });


    test('AE-API-010 - Verify user account creation', async ({ request }) => {

        const response = await request.post('/api/createAccount', {
            form: {
                name: 'API Test User',
                email: 'mosaeb009@gmail.com',
                password: '1234',
                title: 'My API Test',
                birth_date: '27',
                birth_month: '10',
                birth_year: '2000',
                firstname: 'Mosaeb',
                lastname: 'Bin Mozib',
                company: 'Synergy It Solution',
                address1: 'Nathullabad Barishal',
                address2: 'South Banashree',
                country: 'Bangladesh',
                zipcode: '1219',
                state: 'Dhaka',
                city: 'Dhaka',
                mobile_number: '01302692330'
            }
        });

        // Verify HTTP status
        expect(response.status()).toBe(201);

        // Get response body
        const responseBody = await response.text();
        console.log('Response:', responseBody);

        // Verify success message
        expect(responseBody).toContain('User created!');
    });

});