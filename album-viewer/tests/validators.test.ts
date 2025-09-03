import {expect} from 'chai';
import {validateAndParseFrenchDate} from '../utils/validators';

// test the validateAndParseFrenchDate function
describe('validateAndParseFrenchDate', () => {
    it('should return a Date object for a valid French date string', () => {
        const dateString = '25/12/2023';
        const result = validateAndParseFrenchDate(dateString);
        expect(result).to.be.instanceOf(Date);
        expect(result?.getFullYear()).to.equal(2023);
        expect(result?.getMonth()).to.equal(11); // Months are zero-based
        expect(result?.getDate()).to.equal(25);
    });

    it('should return null for an invalid date format', () => {
        const dateString = '2023-12-25';
        const result = validateAndParseFrenchDate(dateString);
        expect(result).to.be.null;
    });

    it('should return null for an invalid date (e.g., 31/02/2023)', () => {
        const dateString = '31/02/2023';
        const result = validateAndParseFrenchDate(dateString);      
        expect(result).to.be.null;
    });

    it('should return null for a non-date string', () => {
        const dateString = 'not-a-date';
        const result = validateAndParseFrenchDate(dateString);
        expect(result).to.be.null;
    });

    it('should return null for an empty string', () => {
        const dateString = '';
        const result = validateAndParseFrenchDate(dateString);
        expect(result).to.be.null;
    });
});