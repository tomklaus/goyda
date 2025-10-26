import React, { useState, useEffect } from 'react';
import type { RegistrationData } from '../../utils/registrationStorage';
import {
  COMMERCIAL_SERVICE_FORMATS,
  COMMERCIAL_ROLE_OPTIONS,
  COMMERCIAL_LOCATION_FORMATS,
  COMMERCIAL_GEOGRAPHY_OPTIONS,
  COMMERCIAL_AVAILABILITY_OPTIONS,
  COMMERCIAL_MIN_NOTICE_OPTIONS,
  COMMERCIAL_MIN_DURATION_OPTIONS,
  COMMERCIAL_CONDITIONS_OPTIONS,
  COMMERCIAL_PROTECTION_OPTIONS,
  COMMERCIAL_PHOTO_CONSENT_OPTIONS,
  COMMERCIAL_PAYMENT_METHODS,
  COMMERCIAL_TRANSPORT_COSTS_OPTIONS,
} from '../../constants/extendedRegistration';

interface RegistrationPage2aProps {
  initialData?: Partial<RegistrationData>;
  onNext: (data: any) => void;
  onBack?: () => void;
}

const RegistrationPage2a: React.FC<RegistrationPage2aProps> = ({
  initialData = {},
  onNext,
  onBack,
}) => {
  const [formData, setFormData] = useState({
    // Block 1: Formats and Role
    formats: initialData.commercialSettings?.formats || [],
    role: initialData.commercialSettings?.role || '',
    
    // Block 2: Location and Availability
    locationFormats: initialData.commercialSettings?.locationFormats || [],
    geography: initialData.commercialSettings?.geography || [],
    availability: initialData.commercialSettings?.availability || [],
    minNoticeTime: initialData.commercialSettings?.minNoticeTime || '',
    minDuration: initialData.commercialSettings?.minDuration || '',
    customDuration: initialData.commercialSettings?.customDuration || '',
    
    // Block 3: Safety, Boundaries, and Conditions
    mandatoryConditions: initialData.commercialSettings?.mandatoryConditions || [],
    protection: initialData.commercialSettings?.protection || [],
    photoConsent: initialData.commercialSettings?.photoConsent || '',
    boundaries: initialData.commercialSettings?.boundaries || '',
    comfortRequirements: initialData.commercialSettings?.comfortRequirements || '',
    
    // Block 4: Financial Terms
    rateHourly: initialData.commercialSettings?.rateHourly || '',
    rateNight: initialData.commercialSettings?.rateNight || '',
    rateCustom: initialData.commercialSettings?.rateCustom || '',
    cancellationFee: initialData.commercialSettings?.cancellationFee || '',
    paymentMethods: initialData.commercialSettings?.paymentMethods || [],
    transportCosts: initialData.commercialSettings?.transportCosts || '',
  });

  const [errors, setErrors] = useState<Record<string, string>>({});

  // Check if outcall is selected for conditional fields
  const hasOutcall = formData.locationFormats.includes('outcall');
  const hasCustomDuration = formData.minDuration === '0';

  const handleCheckboxChange = (field: keyof typeof formData, value: string) => {
    const currentValues = formData[field] as string[];
    const newValues = currentValues.includes(value)
      ? currentValues.filter(v => v !== value)
      : [...currentValues, value];
    
    setFormData({ ...formData, [field]: newValues });
    setErrors({ ...errors, [field]: '' });
  };

  const handleInputChange = (field: keyof typeof formData, value: string) => {
    setFormData({ ...formData, [field]: value });
    setErrors({ ...errors, [field]: '' });
  };

  const validateForm = (): boolean => {
    const newErrors: Record<string, string> = {};

    // Block 1: At least one format and role required
    if (formData.formats.length === 0) {
      newErrors.formats = 'Оберіть хоча б один формат надання послуг';
    }
    if (!formData.role) {
      newErrors.role = 'Оберіть вашу роль';
    }

    // Block 2: At least one location format required
    if (formData.locationFormats.length === 0) {
      newErrors.locationFormats = 'Оберіть хоча б один формат локації';
    }
    // Geography required if outcall selected
    if (hasOutcall && formData.geography.length === 0) {
      newErrors.geography = 'Вкажіть географію виїздів';
    }
    if (formData.availability.length === 0) {
      newErrors.availability = 'Оберіть хоча б один часовий діапазон доступності';
    }
    if (!formData.minNoticeTime) {
      newErrors.minNoticeTime = 'Вкажіть мінімальний час попередження';
    }
    if (!formData.minDuration) {
      newErrors.minDuration = 'Вкажіть мінімальну тривалість зустрічі';
    }
    // Custom duration required if "Інше" selected
    if (hasCustomDuration && !formData.customDuration) {
      newErrors.customDuration = 'Вкажіть вашу мінімальну тривалість';
    }

    // Block 3: At least one condition, protection, and photo consent required
    if (formData.mandatoryConditions.length === 0) {
      newErrors.mandatoryConditions = 'Оберіть хоча б одну обов\'язкову умову';
    }
    if (formData.protection.length === 0) {
      newErrors.protection = 'Вкажіть вашу політику щодо захисту';
    }
    if (!formData.photoConsent) {
      newErrors.photoConsent = 'Вкажіть вашу позицію щодо фото/відео';
    }

    // Block 4: At least one rate and payment method required
    if (!formData.rateHourly && !formData.rateNight && !formData.rateCustom) {
      newErrors.rateHourly = 'Вкажіть хоча б один тип тарифу';
    }
    if (formData.paymentMethods.length === 0) {
      newErrors.paymentMethods = 'Оберіть хоча б один метод оплати';
    }
    // Transport costs required if outcall selected
    if (hasOutcall && !formData.transportCosts) {
      newErrors.transportCosts = 'Вкажіть умови оплати транспортних витрат';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    // Prepare commercial settings object
    const commercialSettings = {
      formats: formData.formats,
      role: formData.role,
      locationFormats: formData.locationFormats,
      geography: formData.geography,
      availability: formData.availability,
      minNoticeTime: parseInt(formData.minNoticeTime),
      minDuration: hasCustomDuration ? parseInt(formData.customDuration) : parseInt(formData.minDuration),
      mandatoryConditions: formData.mandatoryConditions,
      protection: formData.protection,
      photoConsent: formData.photoConsent,
      boundaries: formData.boundaries,
      comfortRequirements: formData.comfortRequirements,
      rateHourly: formData.rateHourly ? parseInt(formData.rateHourly) : null,
      rateNight: formData.rateNight ? parseInt(formData.rateNight) : null,
      rateCustom: formData.rateCustom,
      cancellationFee: formData.cancellationFee ? parseInt(formData.cancellationFee) : null,
      paymentMethods: formData.paymentMethods,
      transportCosts: formData.transportCosts,
    };

    onNext({ commercialSettings });
  };

  return (
    <div className="registration-page registration-page-2a">
      <div className="page-header">
        <h1>Налаштування комерційних послуг</h1>
        <p className="page-subtitle">
          Заповніть інформацію про умови надання послуг
        </p>
      </div>

      <form onSubmit={handleSubmit} className="registration-form">
        {/* Block 1: Formats and Role */}
        <section className="form-section">
          <h2>📋 Формати та роль</h2>
          
          <div className="form-group">
            <label>Формати надання послуг *</label>
            <div className="checkbox-group">
              {COMMERCIAL_SERVICE_FORMATS.map(format => (
                <label key={format.value} className="checkbox-label">
                  <input
                    type="checkbox"
                    checked={formData.formats.includes(format.value)}
                    onChange={() => handleCheckboxChange('formats', format.value)}
                  />
                  <span>{format.label}</span>
                </label>
              ))}
            </div>
            {errors.formats && <span className="error-message">{errors.formats}</span>}
          </div>

          <div className="form-group">
            <label>Ваша роль *</label>
            <div className="radio-group">
              {COMMERCIAL_ROLE_OPTIONS.map(role => (
                <label key={role.value} className="radio-label">
                  <input
                    type="radio"
                    name="role"
                    value={role.value}
                    checked={formData.role === role.value}
                    onChange={(e) => handleInputChange('role', e.target.value)}
                  />
                  <span>{role.label}</span>
                </label>
              ))}
            </div>
            {errors.role && <span className="error-message">{errors.role}</span>}
          </div>
        </section>

        {/* Block 2: Location and Availability */}
        <section className="form-section">
          <h2>📍 Локація та доступність</h2>
          
          <div className="form-group">
            <label>Формати локації *</label>
            <div className="checkbox-group">
              {COMMERCIAL_LOCATION_FORMATS.map(format => (
                <label key={format.value} className="checkbox-label">
                  <input
                    type="checkbox"
                    checked={formData.locationFormats.includes(format.value)}
                    onChange={() => handleCheckboxChange('locationFormats', format.value)}
                  />
                  <span>{format.label}</span>
                </label>
              ))}
            </div>
            {errors.locationFormats && <span className="error-message">{errors.locationFormats}</span>}
          </div>

          {/* Conditional: Geography shown if outcall selected */}
          {hasOutcall && (
            <div className="form-group conditional-field">
              <label>Географія виїздів *</label>
              <div className="checkbox-group">
                {COMMERCIAL_GEOGRAPHY_OPTIONS.map(geo => (
                  <label key={geo.value} className="checkbox-label">
                    <input
                      type="checkbox"
                      checked={formData.geography.includes(geo.value)}
                      onChange={() => handleCheckboxChange('geography', geo.value)}
                    />
                    <span>{geo.label}</span>
                  </label>
                ))}
              </div>
              {errors.geography && <span className="error-message">{errors.geography}</span>}
            </div>
          )}

          <div className="form-group">
            <label>Доступність (графік) *</label>
            <div className="checkbox-group">
              {COMMERCIAL_AVAILABILITY_OPTIONS.map(avail => (
                <label key={avail.value} className="checkbox-label">
                  <input
                    type="checkbox"
                    checked={formData.availability.includes(avail.value)}
                    onChange={() => handleCheckboxChange('availability', avail.value)}
                  />
                  <span>{avail.label}</span>
                </label>
              ))}
            </div>
            {errors.availability && <span className="error-message">{errors.availability}</span>}
          </div>

          <div className="form-group">
            <label>Мінімальний час попередження *</label>
            <select
              value={formData.minNoticeTime}
              onChange={(e) => handleInputChange('minNoticeTime', e.target.value)}
              className="form-select"
            >
              <option value="">Оберіть час</option>
              {COMMERCIAL_MIN_NOTICE_OPTIONS.map(option => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
            {errors.minNoticeTime && <span className="error-message">{errors.minNoticeTime}</span>}
          </div>

          <div className="form-group">
            <label>Мінімальна тривалість зустрічі *</label>
            <select
              value={formData.minDuration}
              onChange={(e) => handleInputChange('minDuration', e.target.value)}
              className="form-select"
            >
              <option value="">Оберіть тривалість</option>
              {COMMERCIAL_MIN_DURATION_OPTIONS.map(option => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
            {errors.minDuration && <span className="error-message">{errors.minDuration}</span>}
          </div>

          {/* Conditional: Custom duration shown if "Інше" selected */}
          {hasCustomDuration && (
            <div className="form-group conditional-field">
              <label>Вкажіть вашу мінімальну тривалість (хвилин) *</label>
              <input
                type="number"
                min="15"
                max="1440"
                value={formData.customDuration}
                onChange={(e) => handleInputChange('customDuration', e.target.value)}
                placeholder="Наприклад: 45"
                className="form-input"
              />
              {errors.customDuration && <span className="error-message">{errors.customDuration}</span>}
            </div>
          )}
        </section>

        {/* Block 3: Safety, Boundaries, and Conditions */}
        <section className="form-section">
          <h2>🛡️ Безпека, межі та умови</h2>
          
          <div className="form-group">
            <label>Обов'язкові умови *</label>
            <div className="checkbox-group">
              {COMMERCIAL_CONDITIONS_OPTIONS.map(condition => (
                <label key={condition.value} className="checkbox-label">
                  <input
                    type="checkbox"
                    checked={formData.mandatoryConditions.includes(condition.value)}
                    onChange={() => handleCheckboxChange('mandatoryConditions', condition.value)}
                  />
                  <span>{condition.label}</span>
                </label>
              ))}
            </div>
            {errors.mandatoryConditions && <span className="error-message">{errors.mandatoryConditions}</span>}
          </div>

          <div className="form-group">
            <label>Захист та здоров'я *</label>
            <div className="checkbox-group">
              {COMMERCIAL_PROTECTION_OPTIONS.map(protection => (
                <label key={protection.value} className="checkbox-label">
                  <input
                    type="checkbox"
                    checked={formData.protection.includes(protection.value)}
                    onChange={() => handleCheckboxChange('protection', protection.value)}
                  />
                  <span>{protection.label}</span>
                </label>
              ))}
            </div>
            {errors.protection && <span className="error-message">{errors.protection}</span>}
          </div>

          <div className="form-group">
            <label>Фото/відео під час зустрічі *</label>
            <div className="radio-group">
              {COMMERCIAL_PHOTO_CONSENT_OPTIONS.map(consent => (
                <label key={consent.value} className="radio-label">
                  <input
                    type="radio"
                    name="photoConsent"
                    value={consent.value}
                    checked={formData.photoConsent === consent.value}
                    onChange={(e) => handleInputChange('photoConsent', e.target.value)}
                  />
                  <span>{consent.label}</span>
                </label>
              ))}
            </div>
            {errors.photoConsent && <span className="error-message">{errors.photoConsent}</span>}
          </div>

          <div className="form-group">
            <label>Ваші межі та заборони (необов'язково)</label>
            <textarea
              value={formData.boundaries}
              onChange={(e) => handleInputChange('boundaries', e.target.value)}
              placeholder="Опишіть, що категорично виключено (наприклад: фістинг, римінг, поцілунки, БДСМ тощо)"
              maxLength={500}
              rows={4}
              className="form-textarea"
            />
            <div className="character-counter">
              {formData.boundaries.length} / 500
            </div>
          </div>

          <div className="form-group">
            <label>Вимоги до комфорту (необов'язково)</label>
            <textarea
              value={formData.comfortRequirements}
              onChange={(e) => handleInputChange('comfortRequirements', e.target.value)}
              placeholder="Додаткові вимоги для зручності та безпеки (наприклад: перевірка документів, наявність душу, окрема кімната)"
              maxLength={500}
              rows={4}
              className="form-textarea"
            />
            <div className="character-counter">
              {formData.comfortRequirements.length} / 500
            </div>
          </div>
        </section>

        {/* Block 4: Financial Terms */}
        <section className="form-section">
          <h2>💰 Фінансові умови</h2>
          
          <div className="form-group">
            <label>Тарифи (заповніть хоча б один) *</label>
            <div className="rates-grid">
              <div className="rate-input-group">
                <label className="rate-label">За годину (₴)</label>
                <input
                  type="number"
                  min="0"
                  value={formData.rateHourly}
                  onChange={(e) => handleInputChange('rateHourly', e.target.value)}
                  placeholder="2000"
                  className="form-input"
                />
              </div>
              <div className="rate-input-group">
                <label className="rate-label">За ніч (₴)</label>
                <input
                  type="number"
                  min="0"
                  value={formData.rateNight}
                  onChange={(e) => handleInputChange('rateNight', e.target.value)}
                  placeholder="5000"
                  className="form-input"
                />
              </div>
            </div>
            <div className="form-group">
              <label className="rate-label">Інші тарифи (необов'язково)</label>
              <input
                type="text"
                value={formData.rateCustom}
                onChange={(e) => handleInputChange('rateCustom', e.target.value)}
                placeholder="Наприклад: за зустріч — 3000₴, за вихідний день — 10000₴"
                maxLength={200}
                className="form-input"
              />
            </div>
            {errors.rateHourly && <span className="error-message">{errors.rateHourly}</span>}
          </div>

          <div className="form-group">
            <label>Штраф за відміну (₴, необов'язково)</label>
            <input
              type="number"
              min="0"
              value={formData.cancellationFee}
              onChange={(e) => handleInputChange('cancellationFee', e.target.value)}
              placeholder="500"
              className="form-input"
            />
            <p className="field-hint">
              Сума, яку клієнт сплачує при відміні зустрічі менш ніж за вказаний час
            </p>
          </div>

          <div className="form-group">
            <label>Методи оплати *</label>
            <div className="checkbox-group">
              {COMMERCIAL_PAYMENT_METHODS.map(method => (
                <label key={method.value} className="checkbox-label">
                  <input
                    type="checkbox"
                    checked={formData.paymentMethods.includes(method.value)}
                    onChange={() => handleCheckboxChange('paymentMethods', method.value)}
                  />
                  <span>{method.label}</span>
                </label>
              ))}
            </div>
            {errors.paymentMethods && <span className="error-message">{errors.paymentMethods}</span>}
          </div>

          {/* Conditional: Transport costs shown if outcall selected */}
          {hasOutcall && (
            <div className="form-group conditional-field">
              <label>Транспортні витрати *</label>
              <div className="radio-group">
                {COMMERCIAL_TRANSPORT_COSTS_OPTIONS.map(cost => (
                  <label key={cost.value} className="radio-label">
                    <input
                      type="radio"
                      name="transportCosts"
                      value={cost.value}
                      checked={formData.transportCosts === cost.value}
                      onChange={(e) => handleInputChange('transportCosts', e.target.value)}
                    />
                    <span>{cost.label}</span>
                  </label>
                ))}
              </div>
              {errors.transportCosts && <span className="error-message">{errors.transportCosts}</span>}
            </div>
          )}
        </section>

        {/* Navigation buttons */}
        <div className="form-actions">
          {onBack && (
            <button type="button" onClick={onBack} className="btn-secondary">
              ← Назад
            </button>
          )}
          <button type="submit" className="btn-primary">
            Далі →
          </button>
        </div>
      </form>
    </div>
  );
};

export default RegistrationPage2a;
