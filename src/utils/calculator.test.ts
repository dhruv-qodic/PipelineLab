import { describe, it, expect } from 'vitest';
import { add, subtract, multiply } from './calculator';

describe('Calculator utilities', () => {
    it('should add two numbers', () => {
        expect(add(2, 3)).toBe(5);
    });

    it('should subtract two numbers', () => {
        expect(subtract(10, 5)).toBe(5);
    });

    it('should multiply two numbers', () => {
        expect(multiply(4, 5)).toBe(20);
    });
});
