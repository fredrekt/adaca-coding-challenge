import React from "react";
import { Link } from "react-router-dom";
import { RiHome4Line, RiArrowLeftLine } from "@remixicon/react";
import Button from "../components/Button";

const NotFound: React.FC = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <div className="max-w-md w-full text-center">
        {/* 404 Illustration */}
        <div className="mb-8">
          <div className="text-9xl font-bold text-gray-300 mb-4">404</div>
          <div className="w-24 h-1 bg-blue-500 mx-auto rounded-full"></div>
        </div>

        {/* Error Message */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-4">
            Page Not Found
          </h1>
          <p className="text-lg text-gray-600 mb-2">
            Sorry, we couldn't find the page you're looking for.
          </p>
          <p className="text-sm text-gray-500">
            The page might have been moved, deleted, or you entered the wrong
            URL.
          </p>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button
            onClick={() => window.history.back()}
            variant="ghost"
            className="flex items-center gap-2"
            prefix={<RiArrowLeftLine size={16} />}
          >
            Go Back
          </Button>
          <Link to="/dashboard">
            <Button
              variant="primary"
              className="flex items-center gap-2 w-full sm:w-auto"
              prefix={<RiHome4Line size={16} />}
            >
              Go to Dashboard
            </Button>
          </Link>
        </div>

        {/* Additional Help */}
        <div className="mt-12 text-sm text-gray-500">
          <p>Need help? Contact support or try one of these links:</p>
          <div className="mt-4 space-y-2">
            <Link
              to="/dashboard"
              className="block text-blue-600 hover:text-blue-800 transition-colors"
            >
              Dashboard
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default NotFound;
