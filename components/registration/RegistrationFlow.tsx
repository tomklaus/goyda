import React, { useState, useEffect } from 'react';
import RegistrationPage1 from './RegistrationPage1';
import RegistrationPage2 from './RegistrationPage2';
import RegistrationPage2a from './RegistrationPage2a';
import RegistrationPage3 from './RegistrationPage3';
import RegistrationPage4 from './RegistrationPage4';
import RegistrationPage5 from './RegistrationPage5';
import RegistrationPage6 from './RegistrationPage6';
import RegistrationPage7 from './RegistrationPage7';
import {
  loadRegistrationData,
  saveRegistrationData,
  clearRegistrationData,
  setupAutoSave,
  type RegistrationData,
} from '../../utils/registrationStorage';

interface RegistrationFlowProps {
  onComplete: (userId: string) => void;
}

const RegistrationFlow: React.FC<RegistrationFlowProps> = ({ onComplete }) => {
  const [currentPage, setCurrentPage] = useState(1);
  const [registrationData, setRegistrationData] = useState<RegistrationData>(() => {
    const saved = loadRegistrationData();
    return saved || {};
  });

  // Setup auto-save
  useEffect(() => {
    const cleanup = setupAutoSave(() => ({
      ...registrationData,
      currentPage,
    }));
    return cleanup;
  }, [registrationData, currentPage]);

  // Save current page to localStorage
  useEffect(() => {
    localStorage.setItem('goyda_registration_current_page', currentPage.toString());
  }, [currentPage]);

  const handlePageData = (pageData: Partial<RegistrationData>) => {
    const newData = { ...registrationData, ...pageData };
    setRegistrationData(newData);
    saveRegistrationData(newData);
  };

  const handleNext = (pageData: Partial<RegistrationData>) => {
    handlePageData(pageData);
    
    // Determine next page based on current page and data
    let nextPage = currentPage + 1;
    
    // Skip page 2a if user selected non-commercial
    if (currentPage === 2 && pageData.commercialServiceType === 'non-commercial') {
      nextPage = 3;
    }
    
    // Maximum 7 pages (accounting for conditional 2a)
    if (nextPage <= 7) {
      setCurrentPage(nextPage);
      window.scrollTo(0, 0);
    }
  };

  const handleBack = () => {
    let prevPage = currentPage - 1;
    
    // Skip page 2a when going back if it was skipped
    if (currentPage === 3 && registrationData.commercialServiceType === 'non-commercial') {
      prevPage = 2;
    }
    
    if (prevPage >= 1) {
      setCurrentPage(prevPage);
      window.scrollTo(0, 0);
    }
  };

  const handleSkip = () => {
    setCurrentPage(currentPage + 1);
    window.scrollTo(0, 0);
  };

  const handleEdit = (page: number) => {
    setCurrentPage(page);
    window.scrollTo(0, 0);
  };

  const handleSubmit = async () => {
    try {
      // Generate unique userId
      const userId = `user_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
      
      // TODO: Submit to database via API
      // For now, just simulate success
      console.log('Submitting registration:', { userId, ...registrationData });
      
      // Clear localStorage
      clearRegistrationData();
      
      // Call completion handler
      onComplete(userId);
    } catch (error) {
      console.error('Registration submission failed:', error);
      alert('Помилка при завершенні реєстрації. Спробуйте ще раз.');
    }
  };

  const totalPages = registrationData.commercialServiceType === 'non-commercial' ? 6 : 7;
  const progress = Math.round((currentPage / totalPages) * 100);

  return (
    <div className="registration-flow">
      {/* Progress Bar */}
      <div className="progress-container">
        <div className="progress-bar">
          <div className="progress-fill" style={{ width: `${progress}%` }} />
        </div>
        <div className="progress-text">
          Крок {currentPage} з {totalPages} • {progress}%
        </div>
      </div>

      {/* Page Content */}
      <div className="page-container">
        {currentPage === 1 && (
          <RegistrationPage1
            initialData={registrationData}
            onNext={handleNext}
          />
        )}

        {currentPage === 2 && (
          <RegistrationPage2
            initialData={registrationData}
            onNext={handleNext}
            onBack={handleBack}
          />
        )}

        {currentPage === 2.5 && registrationData.commercialServiceType !== 'non-commercial' && (
          <RegistrationPage2a
            initialData={registrationData}
            onNext={handleNext}
            onBack={handleBack}
          />
        )}

        {currentPage === 3 && (
          <RegistrationPage3
            initialData={registrationData}
            onNext={handleNext}
            onBack={handleBack}
          />
        )}

        {currentPage === 4 && (
          <RegistrationPage4
            initialData={registrationData}
            onNext={handleNext}
            onBack={handleBack}
            onSkip={handleSkip}
          />
        )}

        {currentPage === 5 && (
          <RegistrationPage5
            initialData={registrationData}
            onNext={handleNext}
            onBack={handleBack}
            onSkip={handleSkip}
          />
        )}

        {currentPage === 6 && (
          <RegistrationPage6
            initialData={registrationData}
            onNext={handleNext}
            onBack={handleBack}
            onSkip={handleSkip}
          />
        )}

        {currentPage === 7 && (
          <RegistrationPage7
            registrationData={registrationData}
            onSubmit={handleSubmit}
            onBack={handleBack}
            onEdit={handleEdit}
          />
        )}
      </div>

      <style jsx>{`
        .registration-flow {
          max-width: 800px;
          margin: 0 auto;
          padding: 2rem 1rem;
          min-height: 100vh;
        }

        .progress-container {
          position: sticky;
          top: 0;
          background: white;
          padding: 1rem 0;
          margin-bottom: 2rem;
          z-index: 100;
          border-bottom: 1px solid #e0e0e0;
        }

        .progress-bar {
          width: 100%;
          height: 8px;
          background: #e0e0e0;
          border-radius: 4px;
          overflow: hidden;
          margin-bottom: 0.5rem;
        }

        .progress-fill {
          height: 100%;
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          transition: width 0.3s ease;
        }

        .progress-text {
          text-align: center;
          font-size: 0.875rem;
          color: #666;
          font-weight: 600;
        }

        .page-container {
          animation: fadeIn 0.3s ease;
        }

        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateY(10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @media (max-width: 768px) {
          .registration-flow {
            padding: 1rem 0.5rem;
          }
        }
      `}</style>
    </div>
  );
};

export default RegistrationFlow;
