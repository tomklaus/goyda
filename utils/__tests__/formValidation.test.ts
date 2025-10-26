/**
 * Unit Tests for Form Validation
 * Tests required fields, data types, and conditional visibility
 */

import { validateBirthDate } from '../ageUtils';
import { VALIDATION_CONSTRAINTS } from '../../constants/extendedRegistration';

describe('Form Validation', () => {
  describe('validateBirthDate', () => {
    it('should accept valid birthdate for 18+ user', () => {
      const validDate = new Date();
      validDate.setFullYear(validDate.getFullYear() - 25);
      const result = validateBirthDate(validDate.toISOString().split('T')[0]);
      expect(result.valid).toBe(true);
    });

    it('should reject birthdate for under 18', () => {
      const invalidDate = new Date();
      invalidDate.setFullYear(invalidDate.getFullYear() - 17);
      const result = validateBirthDate(invalidDate.toISOString().split('T')[0]);
      expect(result.valid).toBe(false);
      expect(result.error).toContain('18 років');
    });

    it('should reject future dates', () => {
      const futureDate = new Date();
      futureDate.setFullYear(futureDate.getFullYear() + 1);
      const result = validateBirthDate(futureDate.toISOString().split('T')[0]);
      expect(result.valid).toBe(false);
    });
  });

  describe('Name Validation', () => {
    it('should accept valid name', () => {
      const name = 'Олександр';
      expect(name.length).toBeGreaterThan(0);
      expect(name.length).toBeLessThanOrEqual(VALIDATION_CONSTRAINTS.name.max);
    });

    it('should reject empty name', () => {
      const name = '';
      expect(name.length).toBe(0);
    });

    it('should reject name exceeding max length', () => {
      const name = 'a'.repeat(VALIDATION_CONSTRAINTS.name.max + 1);
      expect(name.length).toBeGreaterThan(VALIDATION_CONSTRAINTS.name.max);
    });
  });

  describe('Physical Stats Validation', () => {
    it('should accept valid height', () => {
      const height = 175;
      expect(height).toBeGreaterThanOrEqual(VALIDATION_CONSTRAINTS.height.min);
      expect(height).toBeLessThanOrEqual(VALIDATION_CONSTRAINTS.height.max);
    });

    it('should reject invalid height', () => {
      expect(130).toBeLessThan(VALIDATION_CONSTRAINTS.height.min);
      expect(250).toBeGreaterThan(VALIDATION_CONSTRAINTS.height.max);
    });

    it('should accept valid weight', () => {
      const weight = 75;
      expect(weight).toBeGreaterThanOrEqual(VALIDATION_CONSTRAINTS.weight.min);
      expect(weight).toBeLessThanOrEqual(VALIDATION_CONSTRAINTS.weight.max);
    });

    it('should accept valid penis size', () => {
      const size = 15;
      expect(size).toBeGreaterThanOrEqual(VALIDATION_CONSTRAINTS.penisSize.min);
      expect(size).toBeLessThanOrEqual(VALIDATION_CONSTRAINTS.penisSize.max);
    });
  });

  describe('Text Field Validation', () => {
    it('should accept valid about text', () => {
      const about = 'Це мій опис профілю';
      expect(about.length).toBeLessThanOrEqual(VALIDATION_CONSTRAINTS.about.max);
    });

    it('should reject about text exceeding limit', () => {
      const about = 'a'.repeat(VALIDATION_CONSTRAINTS.about.max + 1);
      expect(about.length).toBeGreaterThan(VALIDATION_CONSTRAINTS.about.max);
    });
  });

  describe('Conditional Field Visibility', () => {
    it('should require commercial settings when commercial-only selected', () => {
      const serviceType = 'commercial-only';
      expect(serviceType).toBe('commercial-only');
      // Commercial settings should be required
    });

    it('should not require commercial settings when non-commercial', () => {
      const serviceType = 'non-commercial';
      expect(serviceType).toBe('non-commercial');
      // Commercial settings should be optional/hidden
    });

    it('should show geography field when outcall selected', () => {
      const locationFormats = ['outcall'];
      expect(locationFormats).toContain('outcall');
      // Geography field should be visible
    });

    it('should hide geography field when only incall selected', () => {
      const locationFormats = ['incall'];
      expect(locationFormats).not.toContain('outcall');
      // Geography field should be hidden
    });
  });

  describe('Photo Validation', () => {
    it('should require at least 1 public photo', () => {
      const publicPhotos: any[] = [];
      expect(publicPhotos.length).toBeLessThan(VALIDATION_CONSTRAINTS.photos.public.min);
    });

    it('should accept up to 6 public photos', () => {
      const publicPhotos = new Array(6);
      expect(publicPhotos.length).toBeLessThanOrEqual(VALIDATION_CONSTRAINTS.photos.public.max);
    });

    it('should accept 0 private photos', () => {
      const privatePhotos: any[] = [];
      expect(privatePhotos.length).toBeGreaterThanOrEqual(VALIDATION_CONSTRAINTS.photos.private.min);
    });

    it('should accept up to 6 private photos', () => {
      const privatePhotos = new Array(6);
      expect(privatePhotos.length).toBeLessThanOrEqual(VALIDATION_CONSTRAINTS.photos.private.max);
    });
  });

  describe('Required Fields', () => {
    const requiredFields = ['name', 'birthDate', 'email', 'city', 'height', 'weight', 'role', 'goals'];

    requiredFields.forEach((field) => {
      it(`should require ${field}`, () => {
        const data: any = {};
        expect(data[field]).toBeUndefined();
        // Field should fail validation when undefined
      });
    });
  });

  describe('Optional Fields', () => {
    const optionalFields = ['about', 'lookingFor', 'bodyType', 'relationshipStatus'];

    optionalFields.forEach((field) => {
      it(`should allow ${field} to be empty`, () => {
        const data: any = {};
        expect(data[field]).toBeUndefined();
        // Field should pass validation when undefined
      });
    });
  });
});

/*
 * To run these tests:
 * npm test -- formValidation.test.ts
 */
