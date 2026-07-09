import { faker } from '@faker-js/faker';

export interface UserCredentials {
    username: string;
    password: string;
}

export interface CheckoutInfo {
    firstName: string;
    lastName: string;
    zipCode: string;
}

export interface UserProfile extends UserCredentials, CheckoutInfo {
    email: string;
}

// SauceDemo ships with fixed test accounts — use these for login tests
export const SauceDemoUsers = {
    STANDARD:    { username: 'standard_user',            password: 'secret_sauce' },
    LOCKED_OUT:  { username: 'locked_out_user',          password: 'secret_sauce' },
    PROBLEM:     { username: 'problem_user',              password: 'secret_sauce' },
    PERFORMANCE: { username: 'performance_glitch_user',  password: 'secret_sauce' },
    ERROR:       { username: 'error_user',                password: 'secret_sauce' },
    VISUAL:      { username: 'visual_user',               password: 'secret_sauce' },
} as const;

export class DataGenerator {

    static userCredentials(): UserCredentials {
        return {
            username: faker.internet.username(),
            password: faker.internet.password({ length: 12, memorable: false }),
        };
    }

    static checkoutInfo(): CheckoutInfo {
        return {
            firstName: faker.person.firstName(),
            lastName:  faker.person.lastName(),
            zipCode:   faker.location.zipCode(),
        };
    }

    static userProfile(): UserProfile {
        const first = faker.person.firstName();
        const last  = faker.person.lastName();
        return {
            firstName: first,
            lastName:  last,
            email:     faker.internet.email({ firstName: first, lastName: last }),
            username:  faker.internet.username({ firstName: first, lastName: last }),
            password:  faker.internet.password({ length: 12, memorable: false }),
            zipCode:   faker.location.zipCode(),
        };
    }
}
