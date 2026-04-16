import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import { MainLayout } from '@/layouts/MainLayout';
import { HomePage } from '@/pages/HomePage';
import { NotFoundPage } from '@/pages/NotFoundPage';
import { ReturnFilingPage } from '@/pages/ReturnFilingPage';
import { GSTRegistrationPage } from '@/pages/GSTRegistrationPage';
import { CompanyRegistrationPage } from '@/pages/CompanyRegistrationPage';
import { VirtualAccountingPage } from '@/pages/VirtualAccountingPage';
import { ConsultancyPage } from '@/pages/ConsultancyPage';
import { LoanAssistancePage } from '@/pages/LoanAssistancePage';
import { PricingPage } from '@/pages/PricingPage';
import { AboutPage } from '@/pages/AboutPage';
import { ContactPage } from '@/pages/ContactPage';
import { LoginPage } from '@/pages/LoginPage';
import { RegisterPage } from '@/pages/RegisterPage';
import { ServicesPage } from '@/pages/ServicesPage';

const router = createBrowserRouter([
  {
    path: '/',
    element: <MainLayout />,
    children: [
      {
        index: true,
        element: <HomePage />,
      },
      // Service Routes
      {
        path: 'services',
        element: <ServicesPage />,
      },
      {
        path: 'services/return-filing',
        element: <ReturnFilingPage />,
      },
      {
        path: 'services/gst-registration',
        element: <GSTRegistrationPage />,
      },
      {
        path: 'services/company-registration',
        element: <CompanyRegistrationPage />,
      },
      {
        path: 'services/virtual-accounting',
        element: <VirtualAccountingPage />,
      },
      {
        path: 'services/consultancy',
        element: <ConsultancyPage />,
      },
      {
        path: 'services/loan-assistance',
        element: <LoanAssistancePage />,
      },
      
      // Main Pages
      {
        path: 'pricing',
        element: <PricingPage />,
      },
      {
        path: 'about',
        element: <AboutPage />,
      },
      {
        path: 'contact',
        element: <ContactPage />,
      },
      
      // Auth Pages
      {
        path: 'login',
        element: <LoginPage />,
      },
      {
        path: 'register',
        element: <RegisterPage />,
      },
      
      // Catch-all
      {
        path: '*',
        element: <NotFoundPage />,
      },
    ],
  },
]);

export function AppRouter() {
  return <RouterProvider router={router} />;
}
